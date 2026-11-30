import {effect, Injector, signal} from '@angular/core';
import {TestBed} from '@angular/core/testing';
import {defer, Observable, of, Subject, throwError} from 'rxjs';
import {afterEach, beforeEach, describe, expect, it, vi} from 'vitest';

import {mutateResource} from './mutate-resource';
import {QueryClient} from './query-client';
import {QUERY_CLIENT} from './query-client.token';

async function settle(): Promise<void> {
  for (let index = 0; index < 8; index++) {
    await Promise.resolve();
  }
}

describe('mutateResource', () => {
  let client: QueryClient;

  beforeEach(() => {
    client = new QueryClient();
    TestBed.configureTestingModule({providers: [{provide: QUERY_CLIENT, useValue: client}]});
  });

  afterEach(() => {
    TestBed.resetTestingModule();
    client.destroy();
  });

  it.each(['static', 'callback'] as const)('preserves the deprecated %s invalidatesTags option', async (mode) => {
    const tags = [{type: 'Legacy', id: 7}];
    const invalidate = vi.spyOn(client, 'invalidateTags');
    const mapper = vi.fn((result: number, args: number) => [{type: 'Legacy', id: result + args}]);
    const resource = TestBed.runInInjectionContext(() =>
      mutateResource((args: number) => args + 1, {
        invalidatesTags: mode === 'static' ? tags : mapper,
      }),
    );
    await resource.mutate(3);
    expect(invalidate).toHaveBeenCalledExactlyOnceWith(tags);
    if (mode === 'callback') expect(mapper).toHaveBeenCalledExactlyOnceWith(4, 3);
  });

  it.each([false, true])('prefers invalidateTags without invoking the alias (empty: %s)', async (empty) => {
    const tags = empty ? [] : [{type: 'Preferred'}];
    const invalidate = vi.spyOn(client, 'invalidateTags');
    const alias = vi.fn(() => [{type: 'Legacy'}]);
    const resource = TestBed.runInInjectionContext(() =>
      mutateResource(() => 'saved', {invalidateTags: tags, invalidatesTags: alias}),
    );
    await resource.mutate(undefined);
    expect(alias).not.toHaveBeenCalled();
    if (empty) expect(invalidate).not.toHaveBeenCalled();
    else expect(invalidate).toHaveBeenCalledExactlyOnceWith(tags);
  });

  it('does not evaluate the tag mapper after a failed write', async () => {
    const mapper = vi.fn(() => [{type: 'User'}]);
    const resource = TestBed.runInInjectionContext(() =>
      mutateResource(() => throwError(() => new Error('write failed')), {invalidateTags: mapper}),
    );
    await expect(resource.mutate(undefined)).rejects.toThrow('write failed');
    expect(mapper).not.toHaveBeenCalled();
  });

  it('keeps a successful write successful when its invalidation callback fails', async () => {
    const failure = new Error('Tag mapping failed');
    const resource = TestBed.runInInjectionContext(() =>
      mutateResource(() => of('saved'), {
        invalidateTags: () => {
          throw failure;
        },
      }),
    );
    await expect(resource.mutate(undefined)).resolves.toBe('saved');
    expect(resource.status()).toBe('resolved');
    expect(resource.error()).toBeNull();
    expect(resource.invalidationError?.()).toBe(failure);
  });

  it('returns the server result when the client was disposed before invalidation', async () => {
    const result = new Subject<string>();
    const resource = TestBed.runInInjectionContext(() =>
      mutateResource(() => result, {
        invalidateTags: [{type: 'User'}],
      }),
    );
    const saved = resource.mutate(undefined);
    client.destroy();
    result.next('saved');
    await expect(saved).resolves.toBe('saved');
    expect(resource.invalidationError?.()).toBeInstanceOf(Error);
  });

  it('runs only when explicitly invoked and invalidates tags from the successful result and arguments', async () => {
    const mutation = vi.fn((id: number) => of({id}));
    const invalidate = vi.spyOn(client, 'invalidateTags');
    const resource = TestBed.runInInjectionContext(() =>
      mutateResource(mutation, {
        invalidateTags: (result, id) => [{type: 'Binding', id: result.id, scope: `org-${id}`}],
      }),
    );
    await settle();
    expect(mutation).not.toHaveBeenCalled();
    expect(resource.status()).toBe('idle');
    const result = resource.mutate(1);
    expect(resource.isLoading()).toBe(true);
    expect(mutation).toHaveBeenCalledExactlyOnceWith(1);
    expect(await result).toEqual({id: 1});
    expect(invalidate).toHaveBeenCalledWith([{type: 'Binding', id: 1, scope: 'org-1'}]);
    expect(resource.value()).toEqual({id: 1});
    expect(resource.status()).toBe('resolved');
    expect(resource.isLoading()).toBe(false);
  });

  it('assimilates a thenable without catch and invalidates on success', async () => {
    const promise = Promise.resolve(7);
    const thenable: PromiseLike<number> = {then: promise.then.bind(promise)};
    const invalidate = vi.spyOn(client, 'invalidateTags');
    const resource = TestBed.runInInjectionContext(() =>
      mutateResource(() => thenable, {invalidateTags: [{type: 'Thenable'}]}),
    );
    expect(await resource.mutate(undefined)).toBe(7);
    expect(resource.value()).toBe(7);
    expect(resource.status()).toBe('resolved');
    expect(invalidate).toHaveBeenCalledWith([{type: 'Thenable'}]);
  });

  it.each([7, undefined])('accepts a synchronous mutation result: %s', async (result) => {
    const resource = TestBed.runInInjectionContext(() => mutateResource(() => result));
    expect(await resource.mutate(undefined)).toBe(result);
    expect(resource.value()).toBe(result);
    expect(resource.status()).toBe('resolved');
  });

  it('propagates thenable rejection without invalidating', async () => {
    const failure = new Error('thenable failed');
    const invalidate = vi.spyOn(client, 'invalidateTags');
    const thenable: PromiseLike<number> = {
      then: (resolve, reject) => Promise.reject<number>(failure).then(resolve, reject),
    };
    const resource = TestBed.runInInjectionContext(() =>
      mutateResource(() => thenable, {invalidateTags: [{type: 'Thenable'}]}),
    );
    await expect(resource.mutate(undefined)).rejects.toBe(failure);
    expect(resource.error()).toBe(failure);
    expect(resource.status()).toBe('error');
    expect(invalidate).not.toHaveBeenCalled();
  });

  it('joins submissions only with explicit exhaust without applying the second arguments', async () => {
    const source = new Subject<number>();
    const mutation = vi.fn(() => source);
    const resource = TestBed.runInInjectionContext(() =>
      mutateResource<number, number>(mutation, {concurrency: 'exhaust'}),
    );
    const first = resource.mutate(1);
    const duplicate = resource.mutate(2);
    expect(duplicate).toBe(first);
    await settle();
    expect(mutation).toHaveBeenCalledExactlyOnceWith(1);
    source.next(10);
    expect(await duplicate).toBe(10);
    expect(source.observed).toBe(false);
  });

  it.each(['exhaust', 'concat'] as const)(
    'registers pending work before synchronous %s reentry',
    async (concurrency) => {
      const source = new Subject<number>();
      const mutation = vi.fn<(id: number) => Observable<number>>();
      const resource = TestBed.runInInjectionContext(() => mutateResource(mutation, {concurrency}));
      let nested: Promise<number> | undefined;
      const callbackOrder: number[] = [];
      const onSuccess = (_result: number, id: number) => callbackOrder.push(id);
      mutation.mockImplementation((id) => {
        if (id === 1) {
          nested = resource.mutate(2, {onSuccess});
          return source;
        }
        return of(id);
      });
      const first = resource.mutate(1, {onSuccess});
      expect(mutation).toHaveBeenCalledExactlyOnceWith(1);
      expect(nested === first).toBe(concurrency === 'exhaust');
      source.next(10);
      expect(await first).toBe(10);
      expect(await nested).toBe(concurrency === 'exhaust' ? 10 : 2);
      expect(callbackOrder).toEqual([1, 2]);
      expect(mutation.mock.calls).toEqual(concurrency === 'exhaust' ? [[1]] : [[1], [2]]);
      expect(resource.isLoading()).toBe(false);
    },
  );

  it('executes different arguments independently by default and retains the latest submitted result', async () => {
    const firstSource = new Subject<number>();
    const secondSource = new Subject<number>();
    const mutation = vi.fn((id: number) => (id === 1 ? firstSource : secondSource));
    const invalidate = vi.spyOn(client, 'invalidateTags');
    const resource = TestBed.runInInjectionContext(() =>
      mutateResource(mutation, {
        invalidateTags: (_result, id) => [{type: 'Item', id}],
      }),
    );
    const first = resource.mutate(1);
    const second = resource.mutate(2);
    expect(second).not.toBe(first);
    expect(mutation.mock.calls).toEqual([[1], [2]]);
    secondSource.next(20);
    expect(await second).toBe(20);
    expect(resource.value()).toBe(20);
    expect(resource.isLoading()).toBe(true);
    expect(resource.status()).toBe('loading');
    firstSource.next(10);
    expect(await first).toBe(10);
    expect(resource.value()).toBe(20);
    expect(resource.isLoading()).toBe(false);
    expect(resource.status()).toBe('resolved');
    expect(invalidate.mock.calls).toEqual([[[{type: 'Item', id: 2}]], [[{type: 'Item', id: 1}]]]);
  });

  it.each([true, false])(
    'publishes only the latest invocation when an overlapping write fails (older fails: %s)',
    async (olderFails) => {
      const firstSource = new Subject<number>();
      const secondSource = new Subject<number>();
      const failure = new Error('write failed');
      const resource = TestBed.runInInjectionContext(() =>
        mutateResource((id: number) => (id === 1 ? firstSource : secondSource)),
      );
      const first = resource.mutate(1);
      const second = resource.mutate(2);
      const rejected = expect(olderFails ? first : second).rejects.toBe(failure);
      if (olderFails) {
        secondSource.next(20);
        expect(await second).toBe(20);
        firstSource.error(failure);
      } else {
        secondSource.error(failure);
        await rejected;
        expect(resource.status()).toBe('loading');
        expect(resource.isLoading()).toBe(true);
        firstSource.next(10);
        expect(await first).toBe(10);
      }
      await rejected;
      expect(resource.isLoading()).toBe(false);
      expect(resource.error()).toBe(olderFails ? null : failure);
      expect(resource.status()).toBe(olderFails ? 'resolved' : 'error');
      expect(resource.value()).toBe(olderFails ? 20 : undefined);
    },
  );

  it('does not add synchronous deferred transport dependencies to an invoking effect', async () => {
    const context = signal(1);
    const mutation = vi.fn(() => defer(() => of(context())));
    const resource = TestBed.runInInjectionContext(() => mutateResource(mutation));
    TestBed.runInInjectionContext(() => effect(() => void resource.mutate(undefined)));
    TestBed.tick();
    await settle();
    expect(mutation).toHaveBeenCalledTimes(1);
    context.set(2);
    TestBed.tick();
    await settle();
    expect(mutation).toHaveBeenCalledTimes(1);
    expect(resource.value()).toBe(1);
  });

  it('records Observable errors and does not invalidate after a failed write', async () => {
    const failure = new Error('permission denied');
    const invalidate = vi.spyOn(client, 'invalidateTags');
    const resource = TestBed.runInInjectionContext(() =>
      mutateResource(() => throwError(() => failure), {invalidateTags: [{type: 'Bindings'}]}),
    );
    await expect(resource.mutate(undefined)).rejects.toBe(failure);
    expect(resource.error()).toBe(failure);
    expect(resource.status()).toBe('error');
    expect(resource.isLoading()).toBe(false);
    expect(invalidate).not.toHaveBeenCalled();
  });

  it('handles synchronous mutation errors and can retry successfully', async () => {
    const failure = new Error('validation failed');
    const mutation = vi
      .fn<(args: number) => Promise<number>>()
      .mockImplementationOnce(() => {
        throw failure;
      })
      .mockResolvedValue(2);
    const resource = TestBed.runInInjectionContext(() => mutateResource(mutation));
    await expect(resource.mutate(1)).rejects.toBe(failure);
    expect(await resource.mutate(2)).toBe(2);
    expect(resource.error()).toBeNull();
    expect(resource.value()).toBe(2);
  });

  it('serializes every submission with concat and continues the queue after a failure', async () => {
    const firstSource = new Subject<number>();
    const failure = new Error('first write failed');
    const mutation = vi
      .fn<(id: number) => Promise<number> | Subject<number>>()
      .mockReturnValueOnce(firstSource)
      .mockResolvedValueOnce(2);
    const resource = TestBed.runInInjectionContext(() => mutateResource(mutation, {concurrency: 'concat'}));
    const first = resource.mutate(1);
    const rejected = expect(first).rejects.toBe(failure);
    const second = resource.mutate(2);
    await settle();
    expect(mutation).toHaveBeenCalledExactlyOnceWith(1);
    expect(resource.isLoading()).toBe(true);
    firstSource.error(failure);
    await rejected;
    expect(await second).toBe(2);
    expect(mutation.mock.calls).toEqual([[1], [2]]);
    expect(resource.isLoading()).toBe(false);
    expect(resource.status()).toBe('resolved');
    expect(resource.error()).toBeNull();
  });

  it('invalidates an observed query without waiting for the background refetch to finish', async () => {
    let finishReload: ((value: number) => void) | undefined;
    const loader = vi
      .fn<() => Promise<number>>()
      .mockResolvedValueOnce(1)
      .mockImplementationOnce(() => new Promise((resolve) => (finishReload = resolve)));
    const definition = {key: ['bindings'], loader, tags: [{type: 'Bindings'}]};
    const unsubscribe = client.observeQuery(definition, () => undefined);
    await settle();
    const resource = TestBed.runInInjectionContext(() =>
      mutateResource(async () => 'saved', {invalidateTags: [{type: 'Bindings'}]}),
    );
    expect(await resource.mutate(undefined)).toBe('saved');
    await settle();
    expect(loader).toHaveBeenCalledTimes(2);
    expect(resource.isLoading()).toBe(false);
    expect(client.getSnapshot(definition.key)?.status).toBe('reloading');
    finishReload?.(2);
    await settle();
    unsubscribe();
  });

  it('lets a submitted write finish and invalidate after its component injector is destroyed', async () => {
    const componentInjector = Injector.create({providers: [], parent: TestBed.inject(Injector)});
    const source = new Subject<number>();
    const invalidate = vi.spyOn(client, 'invalidateTags');
    const resource = mutateResource(() => source, {
      injector: componentInjector,
      client,
      invalidateTags: [{type: 'Bindings'}],
    });
    const request = resource.mutate(undefined);
    await settle();
    componentInjector.destroy();
    expect(source.observed).toBe(true);
    source.next(1);
    expect(await request).toBe(1);
    expect(invalidate).toHaveBeenCalledWith([{type: 'Bindings'}]);
    expect(resource.value()).toBeUndefined();
    await expect(resource.mutate(undefined)).rejects.toThrow('destroyed');
  });

  it('rejects queued concat submissions after disposal without issuing another server write', async () => {
    const componentInjector = Injector.create({providers: [], parent: TestBed.inject(Injector)});
    const source = new Subject<number>();
    const mutation = vi.fn((id: number) => (id === 1 ? source : of(id)));
    const resource = mutateResource(mutation, {injector: componentInjector, client, concurrency: 'concat'});
    const first = resource.mutate(1);
    const queued = resource.mutate(2);
    const rejected = expect(queued).rejects.toThrow('destroyed');
    expect(mutation).toHaveBeenCalledExactlyOnceWith(1);
    componentInjector.destroy();
    source.next(1);
    expect(await first).toBe(1);
    await rejected;
    expect(mutation).toHaveBeenCalledExactlyOnceWith(1);
    expect(resource.isLoading()).toBe(false);
  });

  describe('per-call outcome callbacks', () => {
    it('runs onSuccess once with the result and the submitted arguments', async () => {
      const onSuccess = vi.fn();
      const onError = vi.fn();
      const resource = TestBed.runInInjectionContext(() => mutateResource((args: {id: number}) => of({id: args.id})));
      const args = {id: 7};
      await expect(resource.mutate(args, {onSuccess, onError})).resolves.toEqual({id: 7});
      expect(onSuccess).toHaveBeenCalledExactlyOnceWith({id: 7}, args);
      expect(onError).not.toHaveBeenCalled();
    });

    it('runs onError once with the failure and the submitted arguments', async () => {
      const onSuccess = vi.fn();
      const onError = vi.fn();
      const resource = TestBed.runInInjectionContext(() =>
        mutateResource((args: {id: number}) => throwError(() => new Error(`write failed: ${args.id}`))),
      );
      const args = {id: 7};
      await expect(resource.mutate(args, {onSuccess, onError})).rejects.toThrow('write failed: 7');
      expect(onError).toHaveBeenCalledTimes(1);
      expect(onError.mock.calls[0][0]).toBeInstanceOf(Error);
      expect(onError.mock.calls[0][1]).toBe(args);
      expect(onSuccess).not.toHaveBeenCalled();
      expect(resource.error()).toBeInstanceOf(Error);
    });

    it('keeps onSuccess on a successful write whose invalidation fails', async () => {
      const onSuccess = vi.fn();
      const onError = vi.fn();
      const resource = TestBed.runInInjectionContext(() =>
        mutateResource((args: number) => of(args + 1), {
          invalidateTags: () => {
            throw new Error('tag mapping failed');
          },
        }),
      );
      await expect(resource.mutate(1, {onSuccess, onError})).resolves.toBe(2);
      expect(resource.invalidationError?.()).toBeInstanceOf(Error);
      expect(onSuccess).toHaveBeenCalledExactlyOnceWith(2, 1);
      expect(onError).not.toHaveBeenCalled();
    });

    it('isolates synchronous and asynchronous callback failures from the settled write', async () => {
      const report = vi.spyOn(console, 'error').mockImplementation(() => undefined);
      try {
        const resource = TestBed.runInInjectionContext(() => mutateResource((args: number) => of(args + 1)));
        const syncFault = new Error('sync callback failed');
        const asyncFault = new Error('async callback failed');
        await expect(
          resource.mutate(1, {
            onSuccess: () => {
              throw syncFault;
            },
          }),
        ).resolves.toBe(2);
        expect(resource.status()).toBe('resolved');
        expect(resource.error()).toBeNull();
        expect(report).toHaveBeenCalledWith('[ngx-lift mutation] callback failed', syncFault);

        await expect(
          resource.mutate(2, {
            onSuccess: () => Promise.reject(asyncFault),
          }),
        ).resolves.toBe(3);
        await settle();
        expect(report).toHaveBeenCalledWith('[ngx-lift mutation] callback failed', asyncFault);
        expect(resource.status()).toBe('resolved');
      } finally {
        report.mockRestore();
      }
    });

    it('gives each exhaust caller its own callbacks without duplicating the write', async () => {
      const source = new Subject<number>();
      const mutation = vi.fn(() => source);
      const resource = TestBed.runInInjectionContext(() => mutateResource(mutation, {concurrency: 'exhaust'}));
      const first = vi.fn();
      const second = vi.fn();
      const a = resource.mutate(1, {onSuccess: first});
      const b = resource.mutate(2, {onSuccess: second});
      expect(b).toBe(a);
      expect(mutation).toHaveBeenCalledTimes(1);
      source.next(9);
      expect(await a).toBe(9);
      await settle();
      expect(first).toHaveBeenCalledExactlyOnceWith(9, 1);
      expect(second).toHaveBeenCalledExactlyOnceWith(9, 2);
    });

    it('runs onError for a queued concat invocation rejected by disposal', async () => {
      const componentInjector = Injector.create({providers: [], parent: TestBed.inject(Injector)});
      const source = new Subject<number>();
      const mutation = vi.fn((id: number) => (id === 1 ? source : of(id)));
      const resource = mutateResource(mutation, {injector: componentInjector, client, concurrency: 'concat'});
      const onSuccess = vi.fn();
      const onError = vi.fn();
      const first = resource.mutate(1);
      const queued = [2, 3].map((id) => resource.mutate(id, {onSuccess, onError}));
      componentInjector.destroy();
      await settle();
      expect(onError.mock.calls).toEqual([
        [expect.objectContaining({message: expect.stringContaining('destroyed')}), 2],
        [expect.objectContaining({message: expect.stringContaining('destroyed')}), 3],
      ]);
      for (const request of queued) await expect(request).rejects.toThrow('destroyed');
      expect(source.observed).toBe(true);
      source.next(1);
      expect(await first).toBe(1);
      expect(mutation).toHaveBeenCalledExactlyOnceWith(1);
      expect(onSuccess).not.toHaveBeenCalled();
    });

    it('does not offer onSettled in the public options', async () => {
      const resource = TestBed.runInInjectionContext(() => mutateResource((args: number) => of(args)));
      // @ts-expect-error onSettled is deliberately not offered; use the returned Promise's finally().
      await expect(resource.mutate(1, {onSettled: () => undefined})).resolves.toBe(1);
    });
  });
});
