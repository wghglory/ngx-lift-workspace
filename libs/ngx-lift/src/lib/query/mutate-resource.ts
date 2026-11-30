import {
  assertInInjectionContext,
  computed,
  DestroyRef,
  inject,
  Injector,
  Signal,
  signal,
  untracked,
} from '@angular/core';
import {firstValueFrom, isObservable, Observable} from 'rxjs';

import {QueryTag} from './query.models';
import {QueryClient} from './query-client';
import {QUERY_CLIENT} from './query-client.token';

/** Invalidation and concurrency policy for explicit server writes. */
export interface MutateResourceOptions<TArgs, TResult> {
  /** Tags or a success-only mapper receiving the result and invocation arguments. Takes precedence over the alias. */
  invalidateTags?: readonly QueryTag[] | ((result: TResult, args: TArgs) => readonly QueryTag[]);
  /** @deprecated Use invalidateTags for consistency with QueryClient.invalidateTags. */
  invalidatesTags?: readonly QueryTag[] | ((result: TResult, args: TArgs) => readonly QueryTag[]);
  client?: QueryClient;
  injector?: Injector;
  /** Parallel executes every invocation (default). Exhaust explicitly joins pending work; concat queues it. */
  concurrency?: 'parallel' | 'exhaust' | 'concat';
}

/** Per-invocation outcome callbacks for one explicit write. */
export interface MutateResourceCallOptions<TArgs, TResult, E = Error> {
  /** Runs once after a successful server write, including when cache synchronization later fails. */
  onSuccess?: (result: TResult, args: TArgs) => void;
  /** Runs once when this invocation rejects, including a disposal rejection. */
  onError?: (error: E, args: TArgs) => void;
}

/** Mutation result signals and an explicit Promise-returning write operation. */
export interface MutateResourceRef<TArgs, TResult, E = Error> {
  readonly value: Signal<TResult | undefined>;
  readonly error: Signal<E | null>;
  /**
   * Diagnostic-only post-success cache synchronization failure. Always supplied by `mutateResource`, but optional here
   * so structural test doubles need not provide it. A non-null value still means the server write succeeded; it is not
   * a control-flow signal for submit handlers.
   */
  readonly invalidationError?: Signal<unknown | null>;
  /** Status of the latest accepted invocation, even when an earlier parallel write is still running. */
  readonly status: Signal<'idle' | 'loading' | 'resolved' | 'error'>;
  /** True while any accepted invocation is outstanding, including queued `concat` work. */
  readonly isLoading: Signal<boolean>;
  /**
   * Runs only on explicit invocation. Pass an immutable argument snapshot, especially with concat.
   * Successful writes invalidate without awaiting background refetch. Cache synchronization failures
   * are reported through invalidationError and never reject an already successful write. Optional
   * per-call callbacks observe that invocation; callback faults are isolated from the write outcome.
   */
  mutate(args: TArgs, options?: MutateResourceCallOptions<TArgs, TResult, E>): Promise<TResult>;
}

function reportCallbackFault(error: unknown): void {
  try {
    console.error('[ngx-lift mutation] callback failed', error);
  } catch {
    // Host reporting must never interrupt an already settled write.
  }
}

function invokeCallback(callback: () => unknown): void {
  try {
    const result = callback();
    if (result !== null && (typeof result === 'object' || typeof result === 'function')) {
      void Promise.resolve(result).catch(reportCallbackFault);
    }
  } catch (error) {
    reportCallbackFault(error);
  }
}

/** Observe one invocation without replacing or reclassifying its returned Promise. */
function observeOutcome<TArgs, TResult, E>(
  request: Promise<TResult>,
  args: TArgs,
  options: MutateResourceCallOptions<TArgs, TResult, E> | undefined,
): Promise<TResult> {
  const {onSuccess, onError} = options ?? {};
  if (!onSuccess && !onError) return request;
  void request
    .then(
      (result) => {
        if (onSuccess) invokeCallback(() => onSuccess(result, args));
      },
      (failure: unknown) => {
        if (onError) invokeCallback(() => onError(failure as E, args));
      },
    )
    .catch(reportCallbackFault);
  return request;
}

/**
 * Explicit mutation state; disposal does not pretend to roll back an already submitted server write.
 *
 * @example
 * ```typescript
 * // In an Angular injection context, with HttpClient provided:
 * const http = inject(HttpClient);
 * const save = mutateResource(
 *   (user: User) => http.put<User>(`/api/users/${user.id}`, user),
 *   {invalidateTags: (user) => [{type: 'User', id: user.id}], concurrency: 'exhaust'},
 * );
 * await save.mutate(updatedUser);
 * ```
 */
export function mutateResource<TArgs, TResult, E = Error>(
  mutation: (args: TArgs) => Observable<TResult> | PromiseLike<TResult> | TResult,
  options: MutateResourceOptions<TArgs, TResult> = {},
): MutateResourceRef<TArgs, TResult, E> {
  if (!options.injector) {
    assertInInjectionContext(mutateResource);
  }
  const injector = options.injector ?? inject(Injector);
  const client = options.client ?? injector.get(QUERY_CLIENT);
  const value = signal<TResult | undefined>(undefined);
  const error = signal<E | null>(null);
  const invalidationError = signal<unknown | null>(null);
  const settledStatus = signal<'idle' | 'resolved' | 'error'>('idle');
  const outstanding = signal(0);
  const latestPending = signal(false);
  const queued = new Map<number, {start: () => void; reject: (failure: Error) => void}>();
  const startQueued = (invocation: number) => {
    const entry = queued.get(invocation);
    if (!entry) return;
    queued.delete(invocation);
    entry.start();
  };
  let pending: Promise<TResult> | undefined;
  let latestInvocation = 0;
  let destroyed = false;
  injector.get(DestroyRef).onDestroy(() => {
    destroyed = true;
    for (const entry of queued.values()) entry.reject(new Error('Mutation resource has been destroyed'));
    queued.clear();
    pending = undefined;
    outstanding.set(0);
    latestPending.set(false);
  });

  const execute = async (args: TArgs, invocation: number): Promise<TResult> => {
    if (destroyed) {
      throw new Error('Mutation resource has been destroyed');
    }
    try {
      const resultPromise = untracked(() => {
        const source = mutation(args);
        return isObservable(source) ? firstValueFrom(source) : Promise.resolve(source);
      });
      // Mark synchronous Observable failures handled before Promise assimilation in Zone.js.
      void resultPromise.catch(() => undefined);
      const result = await resultPromise;
      try {
        const mapping = options.invalidateTags ?? options.invalidatesTags;
        const tags = typeof mapping === 'function' ? mapping(result, args) : mapping;
        if (tags?.length) client.invalidateTags(tags);
      } catch (failure) {
        // Never classify a completed server write as failed or encourage retrying it.
        if (!destroyed && invocation === latestInvocation) invalidationError.set(failure);
      }
      if (!destroyed && invocation === latestInvocation) {
        value.set(result);
        error.set(null);
        settledStatus.set('resolved');
      }
      return result;
    } catch (failure) {
      if (!destroyed && invocation === latestInvocation) {
        error.set(failure as E);
        settledStatus.set('error');
      }
      throw failure;
    }
  };

  return {
    value: value.asReadonly(),
    error: error.asReadonly(),
    invalidationError: invalidationError.asReadonly(),
    status: computed(() => (latestPending() ? 'loading' : settledStatus())),
    isLoading: computed(() => outstanding() > 0),
    mutate: (args, callOptions) => {
      if (destroyed) {
        const rejected = Promise.reject<TResult>(new Error('Mutation resource has been destroyed'));
        void rejected.catch(() => undefined);
        return observeOutcome(rejected, args, callOptions);
      }
      if (pending && options.concurrency === 'exhaust') {
        return observeOutcome(pending, args, callOptions);
      }
      outstanding.update((count) => count + 1);
      latestPending.set(true);
      error.set(null);
      invalidationError.set(null);
      const preceding = pending;
      const invocation = ++latestInvocation;
      let callbacks:
        {resolve: (value: TResult | PromiseLike<TResult>) => void; reject: (failure: unknown) => void} | undefined;
      const request = new Promise<TResult>((resolve, reject) => {
        callbacks = {resolve, reject};
      });
      if (!callbacks) throw new Error('Mutation request callbacks were not initialized');
      const {resolve, reject} = callbacks;
      const finish = () => {
        if (!destroyed) {
          outstanding.update((count) => count - 1);
          if (invocation === latestInvocation) latestPending.set(false);
        }
        if (pending === request) pending = undefined;
      };
      const start = () => {
        void execute(args, invocation).then(
          (result) => {
            finish();
            resolve(result);
          },
          (failure) => {
            finish();
            reject(failure);
          },
        );
      };
      // Register the initiating caller before synchronous transport callbacks can join the request.
      pending = request;
      observeOutcome(request, args, callOptions);
      // Event handlers may ignore this Promise, while awaiting callers still receive its rejection.
      void request.catch(() => undefined);
      if (options.concurrency === 'concat' && preceding) {
        queued.set(invocation, {start, reject});
        // A stalled predecessor only retains the id once disposal releases the queued invocation.
        const next = startQueued.bind(undefined, invocation);
        void preceding.then(next, next);
      } else {
        start();
      }
      return request;
    },
  };
}
