import {flushEffects} from '../../test-setup';
import {Observable, of, Subject, throwError} from 'rxjs';
import {take} from 'rxjs/operators';
import {expectTypeOf, vi, beforeEach, afterEach} from 'vitest';

import {AsyncState} from '../models';
import {poll} from './poll.operator';

beforeEach(() => {
  vi.useFakeTimers();
});

afterEach(() => {
  vi.useRealTimers();
});

describe('poll', () => {
  let mockPollingFn: ReturnType<typeof vi.fn<(params: unknown) => Observable<string>>>;
  let mockParamsBuilder: ReturnType<typeof vi.fn<(input: unknown) => {param: string}>>;

  beforeEach(() => {
    mockPollingFn = vi.fn().mockReturnValue(of('Mocked Data'));
    mockParamsBuilder = vi.fn().mockReturnValue({param: 'value'});
  });

  it('should call pollingFn with correct params and return data', async () => {
    const interval = 1000;
    const forceRefresh = of(null);

    poll({interval, pollingFn: mockPollingFn, paramsBuilder: mockParamsBuilder, forceRefresh})
      .pipe(take(2))
      .subscribe((state) => {
        expect(state.status).toBeOneOf(['loading', 'resolved']);
      });

    await flushEffects(interval + 50);
    expect(mockPollingFn).toHaveBeenCalledWith({param: 'value'});
  });

  it('should handle initial trigger emissions', async () => {
    const interval = 1000;
    const forceRefresh = of('trigger');

    poll({interval, pollingFn: mockPollingFn, paramsBuilder: mockParamsBuilder, forceRefresh})
      .pipe(take(2))
      .subscribe((state) => {
        expect(state.status).toBeOneOf(['loading', 'resolved']);
      });

    await flushEffects(interval + 50);
    expect(mockPollingFn).toHaveBeenCalledWith({param: 'value'});
  });

  it('should work without forceRefresh (timer only)', async () => {
    const interval = 100;
    const states: AsyncState<string>[] = [];

    poll({
      interval,
      pollingFn: () => of('Timer Data'),
      initialValue: {status: 'loading', isLoading: true, error: null, data: null},
    })
      .pipe(take(2))
      .subscribe((state) => {
        states.push(state);
      });

    await flushEffects();
    expect(states[0]).toEqual({status: 'loading', isLoading: true, error: null, data: null});

    await flushEffects(interval);
    expect(states[1]).toEqual({status: 'resolved', isLoading: false, error: null, data: 'Timer Data'});
  });

  it('should work without paramsBuilder', async () => {
    const interval = 100;
    const forceRefresh = of({param: 'direct'});
    const states: AsyncState<string>[] = [];

    poll({interval, pollingFn: (params?: {param: string}) => of(`Data: ${params?.param}`), forceRefresh})
      .pipe(take(2))
      .subscribe((state) => {
        states.push(state);
      });

    await flushEffects();
    expect(states[0]).toEqual({status: 'loading', isLoading: true, error: null, data: null});

    await flushEffects(interval);
    expect(states[1]).toEqual({status: 'resolved', isLoading: false, error: null, data: 'Data: direct'});
  });

  it('should handle Promise return values', async () => {
    const interval = 100;
    const forceRefresh = of(null);
    const states: AsyncState<string>[] = [];

    poll({
      interval,
      pollingFn: () => Promise.resolve('Promise Data'),
      forceRefresh,
    })
      .pipe(take(2))
      .subscribe((state) => {
        states.push(state);
      });

    await flushEffects();
    expect(states[0]).toEqual({status: 'loading', isLoading: true, error: null, data: null});

    await flushEffects(interval);
    expect(states[1]).toEqual({status: 'resolved', isLoading: false, error: null, data: 'Promise Data'});
  });

  it('should handle primitive return values', async () => {
    const interval = 100;
    const forceRefresh = of(null);
    const states: AsyncState<string>[] = [];

    poll({
      interval,
      pollingFn: () => 'Primitive Data',
      forceRefresh,
    })
      .pipe(take(2))
      .subscribe((state) => {
        states.push(state);
      });

    await flushEffects();
    expect(states[0]).toEqual({status: 'loading', isLoading: true, error: null, data: null});

    await flushEffects(interval);
    expect(states[1]).toEqual({status: 'resolved', isLoading: false, error: null, data: 'Primitive Data'});
  });

  it('should handle errors', async () => {
    const interval = 100;
    const forceRefresh = of(null);
    const error = new Error('Test error');
    const states: AsyncState<string>[] = [];

    poll({
      interval,
      pollingFn: () => throwError(() => error),
      forceRefresh,
    })
      .pipe(take(2))
      .subscribe((state) => {
        states.push(state);
      });

    await flushEffects();
    expect(states[0]).toEqual({status: 'loading', isLoading: true, error: null, data: null});

    await flushEffects(interval);
    expect(states[1]).toEqual({status: 'error', isLoading: false, error, data: null});
  });

  it('should work with delay option', async () => {
    const interval = 100;
    const delay = 50;
    const states: AsyncState<string>[] = [];

    poll({
      interval,
      delay,
      pollingFn: () => of('Delayed Data'),
      initialValue: {status: 'loading', isLoading: true, error: null, data: null},
    })
      .pipe(take(2))
      .subscribe((state) => {
        states.push(state);
      });

    await flushEffects(delay);
    expect(states[0]).toEqual({status: 'loading', isLoading: true, error: null, data: null});

    await flushEffects(interval);
    expect(states[1]).toEqual({status: 'resolved', isLoading: false, error: null, data: 'Delayed Data'});
  });

  it('should use paramsBuilder when provided', async () => {
    const interval = 100;
    const forceRefresh = of('input');
    const states: AsyncState<string>[] = [];

    poll({
      interval,
      pollingFn: (params: string) => of(`Built: ${params}`),
      forceRefresh,
      paramsBuilder: (input?: string) => `transformed-${input}`,
    })
      .pipe(take(2))
      .subscribe((state) => {
        states.push(state);
      });

    await flushEffects();
    expect(states[0]).toEqual({status: 'loading', isLoading: true, error: null, data: null});

    await flushEffects(interval);
    expect(states[1]).toEqual({status: 'resolved', isLoading: false, error: null, data: 'Built: transformed-input'});
  });

  it('should handle first request without forceRefresh', async () => {
    const interval = 100;
    const states: AsyncState<string>[] = [];

    poll({
      interval,
      pollingFn: () => of('First Request Data'),
    })
      .pipe(take(2))
      .subscribe((state) => {
        states.push(state);
      });

    await flushEffects();
    expect(states[0]).toEqual({status: 'loading', isLoading: true, error: null, data: null});

    await flushEffects(interval);
    expect(states[1]).toEqual({status: 'resolved', isLoading: false, error: null, data: 'First Request Data'});
  });

  it('should handle paramsBuilder with undefined inputByForceRefresh', async () => {
    const interval = 100;
    const forceRefresh = of(null);
    const states: AsyncState<string>[] = [];

    poll({
      interval,
      pollingFn: (params: string) => of(`Params: ${params}`),
      forceRefresh,
      paramsBuilder: () => 'default-params',
    })
      .pipe(take(2))
      .subscribe((state) => {
        states.push(state);
      });

    await flushEffects();
    expect(states[0]).toEqual({status: 'loading', isLoading: true, error: null, data: null});

    await flushEffects(interval);
    expect(states[1]).toEqual({status: 'resolved', isLoading: false, error: null, data: 'Params: default-params'});
  });

  it('should handle timer trigger without forceRefresh and without paramsBuilder', async () => {
    const interval = 100;
    const states: AsyncState<string>[] = [];

    poll({
      interval,
      pollingFn: () => of('Timer: no params'),
      initialValue: {status: 'loading', isLoading: true, error: null, data: null},
    })
      .pipe(take(2))
      .subscribe((state) => {
        states.push(state);
      });

    await flushEffects();
    expect(states[0]).toEqual({status: 'loading', isLoading: true, error: null, data: null});

    await flushEffects(interval);
    expect(states[1]).toEqual({status: 'resolved', isLoading: false, error: null, data: 'Timer: no params'});
  });

  it('should handle manual trigger without paramsBuilder', async () => {
    const interval = 100;
    const forceRefresh = of({id: 123});
    const states: AsyncState<string>[] = [];

    poll({
      interval,
      pollingFn: (params?: {id: number}) => of(`Direct: ${JSON.stringify(params)}`),
      forceRefresh,
    })
      .pipe(take(2))
      .subscribe((state) => {
        states.push(state);
      });

    await flushEffects();
    expect(states[0]).toEqual({status: 'loading', isLoading: true, error: null, data: null});

    await flushEffects(interval);
    expect(states[1]).toEqual({status: 'resolved', isLoading: false, error: null, data: 'Direct: {"id":123}'});
  });

  it.each(['pollingFn', 'paramsBuilder'])(
    'recovers on the next tick after a synchronous %s error',
    async (failingPart) => {
      const error = new Error('Synchronous failure');
      let first = true;
      const states: AsyncState<string>[] = [];
      const outerError = vi.fn();
      const maybeThrow = () => {
        if (first) {
          first = false;
          throw error;
        }
        return 'recovered';
      };
      const subscription = poll({
        interval: 100,
        forceRefresh: new Subject<string>(),
        pollingFn: failingPart === 'pollingFn' ? maybeThrow : (params: string) => params,
        paramsBuilder: failingPart === 'paramsBuilder' ? maybeThrow : () => 'recovered',
      }).subscribe({next: (state) => states.push(state), error: outerError});

      await flushEffects(100);
      expect(states.some((state) => state.status === 'error' && state.error === error)).toBe(true);
      expect(states.at(-1)?.data).toBe('recovered');
      expect(outerError).not.toHaveBeenCalled();
      subscription.unsubscribe();
    },
  );

  it('uses the newest manual parameters on the next timer tick when a request is already running', async () => {
    const trigger = new Subject<string>();
    const firstRequest = new Subject<string>();
    const pollingFn = vi.fn((params?: string) => (params === 'old' ? firstRequest : of(params)));
    const subscription = poll({interval: 100, forceRefresh: trigger, pollingFn}).subscribe();

    trigger.next('old');
    trigger.next('new');
    expect(pollingFn).toHaveBeenCalledTimes(1);
    firstRequest.next('old response');
    firstRequest.complete();
    await flushEffects(100);

    expect(pollingFn).toHaveBeenLastCalledWith('new');
    subscription.unsubscribe();
  });
  it('shares a running request, does not replay, and retains work for remaining subscribers', () => {
    const response = new Subject<string>();
    const teardown = vi.fn();
    const pollingFn = vi.fn(
      () =>
        new Observable<string>((subscriber) => {
          const subscription = response.subscribe(subscriber);
          return () => {
            subscription.unsubscribe();
            teardown();
          };
        }),
    );
    const shared = poll({interval: 100, pollingFn});
    const firstStates: AsyncState<string>[] = [];
    const secondStates: AsyncState<string>[] = [];
    const first = shared.subscribe((state) => firstStates.push(state));
    vi.advanceTimersByTime(0);
    const second = shared.subscribe((state) => secondStates.push(state));
    expect(pollingFn).toHaveBeenCalledTimes(1);
    expect(firstStates.map((state) => state.status)).toEqual(['loading']);
    expect(secondStates).toEqual([]);
    first.unsubscribe();
    expect(teardown).not.toHaveBeenCalled();
    response.next('shared response');
    expect(secondStates.at(-1)?.data).toBe('shared response');
    expect(firstStates).toHaveLength(1);
    second.unsubscribe();
    expect(teardown).toHaveBeenCalledTimes(1);
    expect(vi.getTimerCount()).toBe(0);
    vi.advanceTimersByTime(500);
    expect(pollingFn).toHaveBeenCalledTimes(1);
  });

  it('disconnects manual triggers and active requests on final unsubscribe, then starts fresh', () => {
    const trigger = new Subject<string>();
    const disconnect = vi.fn();
    const connect = vi.fn();
    const refresh = new Observable<string>((subscriber) => {
      connect();
      const subscription = trigger.subscribe(subscriber);
      return () => {
        subscription.unsubscribe();
        disconnect();
      };
    });
    const responses: Subject<string>[] = [];
    const abort = vi.fn();
    const pollingFn = vi.fn(
      () =>
        new Observable<string>((subscriber) => {
          const response = new Subject<string>();
          responses.push(response);
          const subscription = response.subscribe(subscriber);
          return () => {
            subscription.unsubscribe();
            abort();
          };
        }),
    );
    const shared = poll({interval: 100, delay: 20, pollingFn, forceRefresh: refresh});
    const states: AsyncState<string>[] = [];
    const first = shared.subscribe((state) => states.push(state));
    trigger.next('old parameters');
    const second = shared.subscribe();
    expect(connect).toHaveBeenCalledTimes(1);
    first.unsubscribe();
    expect(disconnect).not.toHaveBeenCalled();
    second.unsubscribe();
    expect(disconnect).toHaveBeenCalledTimes(1);
    expect(abort).toHaveBeenCalledTimes(1);
    responses[0].next('late result');
    trigger.next('disconnected parameters');
    vi.advanceTimersByTime(500);
    expect(states.map((state) => state.status)).toEqual(['loading']);
    expect(pollingFn).toHaveBeenCalledTimes(1);
    expect(vi.getTimerCount()).toBe(0);

    const freshStates: AsyncState<string>[] = [];
    const fresh = shared.subscribe((state) => freshStates.push(state));
    expect(connect).toHaveBeenCalledTimes(2);
    expect(freshStates).toEqual([]);
    vi.advanceTimersByTime(19);
    expect(pollingFn).toHaveBeenCalledTimes(1);
    vi.advanceTimersByTime(1);
    expect(pollingFn).toHaveBeenLastCalledWith(undefined);
    expect(freshStates.map((state) => state.status)).toEqual(['loading']);
    responses[1].next('fresh response');
    expect(freshStates.at(-1)?.data).toBe('fresh response');
    fresh.unsubscribe();
    expect(abort).toHaveBeenCalledTimes(2);
    expect(disconnect).toHaveBeenCalledTimes(2);
    expect(vi.getTimerCount()).toBe(0);
  });

  it('types and handles an absent input when a silent forceRefresh source is used', () => {
    const input$ = new Subject<string>();
    const states: AsyncState<string>[] = [];
    const direct = poll({
      interval: 10,
      forceRefresh: input$,
      pollingFn: (input) => {
        expectTypeOf(input).toEqualTypeOf<string | undefined>();
        return of(input?.trim() ?? 'none');
      },
    });
    direct.subscribe((state) => states.push(state));
    vi.advanceTimersByTime(0);
    expect(states.at(-1)?.data).toBe('none');

    const built = poll({
      interval: 10,
      forceRefresh: input$,
      paramsBuilder: (input) => {
        expectTypeOf(input).toEqualTypeOf<string | undefined>();
        return input?.length ?? 0;
      },
      pollingFn: (length) => of(length),
    });
    built.subscribe();
  });
});
