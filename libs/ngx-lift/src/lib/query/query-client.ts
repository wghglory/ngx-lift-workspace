import {
  QueryClientDiagnostics,
  QueryClientOptions,
  QueryDefinition,
  QueryEntryDiagnostics,
  QueryDiagnosticContext,
  QueryFetchOptions,
  QueryKey,
  QueryObserverHandle,
  QueryObserverOptions,
  QueryReadPolicy,
  QueryRecoveryOptions,
  QueryRequestTrigger,
  QuerySnapshot,
  QueryStatus,
  QueryTag,
} from './query.models';
import {onQueryObserverAttached, OwnedQueryObserverOptions, dispatchQuerySnapshot} from './query-observer-registration';
import {serializeQueryKey} from './query-key';
import {QueryTimeoutError} from './query-errors';
import {executeQueryRequest, resolveQueryReadPolicy} from './query-request';

const MAX_TIMER_DELAY = 2_147_483_647;

interface QueryRequest<T> {
  readonly promise: Promise<T>;
  readonly controller: AbortController;
  readonly generation: number;
  attemptCount: number;
}

interface QueryObserver<T> {
  readonly handle: QueryObserverHandle;
  readonly listener: (snapshot: QuerySnapshot<T>) => void;
  options: QueryObserverOptions;
}

interface QueryEntry<T> {
  readonly serializedKey: string;
  readonly key: QueryKey;
  loader: QueryDefinition<T>['loader'];
  readPolicy: QueryReadPolicy;
  failureCount: number;
  failureReason: unknown | null;
  nextRetryAt: number | null;
  staleTime: number;
  gcTime: number;
  cancelOnNoObservers: boolean;
  readonly tagMemberships: Set<string>;
  readonly observers: Set<QueryObserver<T>>;
  readonly requests: Set<QueryRequest<T>>;
  value: T | undefined;
  hasValue: boolean;
  error: unknown | null;
  status: QueryStatus;
  updatedAt: number | null;
  invalidated: boolean;
  generation: number;
  publicationRevision: number;
  pending?: QueryRequest<T>;
  lastAccess: number;
  inactiveSince: number | null;
  pollBaselineAt: number;
  nextPollAt: number | null;
  pollTimer?: ReturnType<typeof setTimeout>;
  gcTimer?: ReturnType<typeof setTimeout>;
  staleTimer?: ReturnType<typeof setTimeout>;
}

/** Shares server data, request lifecycles, invalidation, and scheduling independently of Angular. */
export class QueryClient {
  private readonly entries = new Map<string, QueryEntry<unknown>>();
  private readonly tagIndex = new Map<string, Set<string>>();
  private readonly now: () => number;
  private readonly isVisible: () => boolean;
  private readonly maxEntries: number;
  private readonly unsubscribeVisibility?: () => void;
  private readonly unsubscribeFocus?: () => void;
  private readonly unsubscribeReconnect?: () => void;
  private readonly onDiagnostic: QueryClientOptions['onDiagnostic'];
  private readonly onQueryError: QueryClientOptions['onQueryError'];
  private readonly queryDefaults: QueryReadPolicy;
  private readonly recoveryDefaults: QueryRecoveryOptions;
  private readonly elapsedNow: () => number;
  private accessSequence = 0;
  private destroyed = false;

  constructor(options: QueryClientOptions = {}) {
    this.onDiagnostic = options.onDiagnostic;
    this.onQueryError = options.onQueryError;
    this.queryDefaults = resolveQueryReadPolicy(options.queryDefaults ?? {});
    this.validateObserverOptions(options.queryDefaults ?? {});
    this.recoveryDefaults = {
      refetchOnFocus: options.queryDefaults?.refetchOnFocus ?? false,
      refetchOnReconnect: options.queryDefaults?.refetchOnReconnect ?? false,
    };
    this.elapsedNow = options.elapsedNow ?? (() => globalThis.performance?.now() ?? Date.now());
    this.now = options.now ?? (() => Date.now());
    this.isVisible = options.isVisible ?? (() => true);
    this.maxEntries = options.maxEntries ?? 200;
    if (!Number.isInteger(this.maxEntries) || this.maxEntries < 1) {
      throw new RangeError('maxEntries must be a positive integer.');
    }
    this.unsubscribeVisibility = options.subscribeVisibility?.(() => this.visibilityChanged());
    this.unsubscribeFocus = options.subscribeFocus?.(() => this.recover('focus'));
    this.unsubscribeReconnect = options.subscribeReconnect?.(() => this.recover('reconnect'));
  }

  /** Read cached fresh data or join/start a shared request; refresh bypasses completed data. */
  fetchQuery<T>(definition: QueryDefinition<T>, options: QueryFetchOptions = {}): Promise<T> {
    const entry = this.ensureEntry(definition);
    // Updating a shared definition can synchronously notify an observer that removes this entry.
    if (!this.isAttached(entry)) return Promise.reject(new DOMException('The query was removed.', 'AbortError'));
    if (!entry.observers.size) {
      entry.inactiveSince = this.now();
      this.clearTimer(entry, 'gcTimer');
    }
    if (entry.pending) {
      return entry.pending.promise;
    }
    if (!options.refresh && !this.isStale(entry)) {
      this.scheduleGc(entry);
      return Promise.resolve(entry.value as T);
    }
    return this.startRequest(entry, options.refresh ?? false);
  }

  /** Publish current state synchronously and attach an observer until its handle is disposed. */
  observeQuery<T>(
    definition: QueryDefinition<T>,
    listener: (snapshot: QuerySnapshot<T>) => void,
    options: QueryObserverOptions = {},
  ): QueryObserverHandle {
    this.validateObserverOptions(options);
    const entry = this.ensureEntry(definition);
    let attached = this.isAttached(entry);
    const unsubscribe = (() => {
      if (!attached) {
        return;
      }
      attached = false;
      entry.observers.delete(observer);
      if (!entry.observers.size) {
        entry.inactiveSince = this.now();
        if (entry.cancelOnNoObservers && entry.requests.size) {
          entry.generation++;
          entry.pending = undefined;
          entry.invalidated = true;
          entry.status = entry.hasValue ? 'resolved' : 'idle';
          this.resetRetryState(entry);
          // An abort listener can start a new request for a replacement observer.
          for (const request of [...entry.requests]) {
            request.controller.abort();
          }
        }
        this.clearTimer(entry, 'staleTimer');
        this.scheduleGc(entry);
        this.enforceCapacity();
      }
      this.schedulePoll(entry);
    }) as QueryObserverHandle;
    unsubscribe.isAttached = () => attached && this.isAttached(entry) && entry.observers.has(observer);
    unsubscribe.updateDefinition = (nextDefinition) => {
      if (!unsubscribe.isAttached()) {
        return;
      }
      if (serializeQueryKey(nextDefinition.key) !== entry.serializedKey) {
        throw new Error('An observer definition update must retain the same query key.');
      }
      this.ensureEntry(nextDefinition);
    };
    unsubscribe.updateOptions = (nextOptions) => {
      this.validateObserverOptions(nextOptions);
      if (!attached || !this.isAttached(entry)) {
        return;
      }
      const previousInterval = this.pollInterval(entry);
      observer.options = nextOptions;
      if (this.pollInterval(entry) !== previousInterval) {
        entry.pollBaselineAt = this.now();
      }
      if (nextOptions.refresh) {
        this.startRequest(entry, true);
      } else {
        this.schedulePoll(entry);
      }
    };
    const observer: QueryObserver<T> = {listener, options, handle: unsubscribe};
    if (!attached) return unsubscribe;
    entry.observers.add(observer);
    entry.inactiveSince = null;
    this.clearTimer(entry, 'gcTimer');
    const ownedOptions: OwnedQueryObserverOptions = options;
    ownedOptions[onQueryObserverAttached]?.(unsubscribe);
    if (unsubscribe.isAttached()) this.notify(entry, observer, this.snapshot(entry));
    // The initial synchronous listener may remove this query or destroy the client.
    if (unsubscribe.isAttached()) {
      if (options.refresh || this.isStale(entry)) {
        this.startRequest(entry, options.refresh ?? false, 'initial');
      } else {
        this.schedulePoll(entry);
        this.scheduleStaleness(entry);
      }
    }
    return unsubscribe;
  }

  /** Return current cached state without fetching or extending retention. */
  getSnapshot<T>(key: QueryKey): QuerySnapshot<T> | undefined {
    const entry = this.entries.get(serializeQueryKey(key)) as QueryEntry<T> | undefined;
    return entry ? this.snapshot(entry) : undefined;
  }

  /**
   * Refetch an existing key with its current loader/policy, joining a pending read. Missing keys are not created.
   * Inactive calls restart retention at invocation, consistently with fetchQuery; pending reads remain protected.
   * @typeParam T Caller-asserted result type; an untyped key cannot validate or infer the loader result.
   * @example
   * ```typescript
   * await client.refetchQuery(['users', userId]);
   * ```
   */
  refetchQuery<T = unknown>(key: QueryKey): Promise<T> | undefined {
    this.assertActive();
    const entry = this.entries.get(serializeQueryKey(key)) as QueryEntry<T> | undefined;
    if (!entry) return undefined;
    entry.lastAccess = ++this.accessSequence;
    if (!entry.observers.size) {
      entry.inactiveSince = this.now();
      this.clearTimer(entry, 'gcTimer');
    }
    return this.startRequest(entry, true);
  }

  /** Return a point-in-time snapshot of all cached query entries and their runtime metrics. */
  getEntriesSnapshot(): QueryEntryDiagnostics[] {
    return this.collectEntriesSnapshot(this.now(), this.isVisible());
  }

  private collectEntriesSnapshot(now: number, visible: boolean): QueryEntryDiagnostics[] {
    const list: QueryEntryDiagnostics[] = [];

    for (const entry of this.entries.values()) {
      let remainingGcTime: number | null = null;
      if (
        !entry.observers.size &&
        !entry.requests.size &&
        entry.inactiveSince !== null &&
        Number.isFinite(entry.gcTime)
      ) {
        remainingGcTime = Math.max(0, entry.inactiveSince + entry.gcTime - now);
      }

      let remainingPollDelay: number | null = null;
      if (entry.nextPollAt !== null && entry.observers.size > 0 && !entry.pending && visible) {
        remainingPollDelay = Math.max(0, entry.nextPollAt - now);
      }

      list.push({
        serializedKey: entry.serializedKey,
        key: JSON.parse(entry.serializedKey),
        status: entry.status,
        hasValue: entry.hasValue,
        observerCount: entry.observers.size,
        requestCount: entry.requests.size,
        isPending: entry.pending !== undefined,
        isStale: this.isStale(entry, now),
        failureCount: entry.failureCount,
        nextRetryAt: entry.nextRetryAt,
        staleTime: entry.staleTime,
        gcTime: entry.gcTime,
        updatedAt: entry.updatedAt,
        inactiveSince: entry.inactiveSince,
        remainingGcTime,
        remainingPollDelay,
        tagMemberships: Array.from(entry.tagMemberships),
      });
    }

    return list;
  }

  /** Return aggregate metrics and entry states for developer tools and diagnostic inspection. */
  getDiagnostics(): QueryClientDiagnostics {
    const now = this.now();
    const visible = this.isVisible();
    const entries = this.collectEntriesSnapshot(now, visible);
    let activeEntryCount = 0;
    let pendingRequestCount = 0;
    let totalObserverCount = 0;

    for (const entry of entries) {
      if (entry.observerCount > 0) {
        activeEntryCount++;
      }
      pendingRequestCount += entry.requestCount;
      totalObserverCount += entry.observerCount;
    }

    return {
      entryCount: entries.length,
      activeEntryCount,
      inactiveEntryCount: entries.length - activeEntryCount,
      pendingRequestCount,
      totalObserverCount,
      maxEntries: this.maxEntries,
      isDestroyed: this.destroyed,
      isVisible: visible,
      entries,
    };
  }

  /** An omitted id matches every entity id of this type within the same scope. */
  invalidateTags(tags: readonly QueryTag[]): void {
    this.assertActive();
    const affectedKeys = new Set<string>();
    for (const tag of tags) {
      for (const key of this.tagIndex.get(this.tagMembership(tag)) ?? []) {
        affectedKeys.add(key);
      }
    }
    const affectedEntries = [...affectedKeys]
      .map((key) => this.entries.get(key))
      .filter((entry): entry is QueryEntry<unknown> => entry !== undefined);
    // Detach every affected dependency before any observer or loader can read it again.
    for (const entry of affectedEntries) {
      entry.generation++;
      entry.invalidated = true;
      // Older callers can finish, but their results no longer belong to this query generation.
      entry.pending = undefined;
      entry.status = entry.hasValue ? 'resolved' : 'idle';
      this.resetRetryState(entry);
      this.clearTimer(entry, 'pollTimer');
      this.clearTimer(entry, 'staleTimer');
    }
    for (const entry of affectedEntries) {
      if (this.isAttached(entry)) {
        this.publish(entry);
      }
    }
    for (const entry of affectedEntries) {
      if (this.isAttached(entry) && entry.observers.size) {
        this.startRequest(entry, true, 'invalidation');
      }
    }
  }

  /** Explicit removal aborts transport and clears observers; it never triggers old-scope reloads. */
  removeQueries(predicate?: (key: QueryKey) => boolean): void {
    for (const entry of [...this.entries.values()]) {
      if (!predicate || predicate(entry.key)) {
        this.removeEntry(entry);
      }
    }
  }

  /** Abort all requests, clear cache and scheduling, and reject future reads. */
  destroy(): void {
    if (this.destroyed) {
      return;
    }
    this.destroyed = true;
    for (const unsubscribe of [this.unsubscribeVisibility, this.unsubscribeFocus, this.unsubscribeReconnect]) {
      if (unsubscribe) this.invokeCallback(unsubscribe, (error) => this.reportToHost(error));
    }
    this.removeQueries();
  }

  private ensureEntry<T>(definition: QueryDefinition<T>): QueryEntry<T> {
    this.assertActive();
    const serializedKey = serializeQueryKey(definition.key);
    const staleTime = definition.staleTime ?? 0;
    const gcTime = definition.gcTime ?? 300_000;
    const cancelOnNoObservers = definition.cancelOnNoObservers ?? false;
    const readPolicy = resolveQueryReadPolicy(definition, this.queryDefaults);
    this.validateDuration(staleTime, 'staleTime');
    this.validateDuration(gcTime, 'gcTime');
    for (const tag of definition.tags ?? []) {
      this.tagMembership(tag);
    }
    let entry = this.entries.get(serializedKey) as QueryEntry<T> | undefined;
    let publishStaleness = false;
    if (entry) {
      const hadFreshObservers = entry.staleTimer !== undefined || !this.isStale(entry);
      // Meet every reader's freshness/retention needs; shared transport is cancelled only when all opt in.
      entry.staleTime = Math.min(entry.staleTime, staleTime);
      entry.gcTime = Math.max(entry.gcTime, gcTime);
      entry.cancelOnNoObservers = entry.cancelOnNoObservers && cancelOnNoObservers;
      entry.loader = definition.loader;
      entry.readPolicy = readPolicy;
      entry.lastAccess = ++this.accessSequence;
      publishStaleness = hadFreshObservers && this.isStale(entry);
      this.scheduleStaleness(entry);
    } else {
      entry = {
        serializedKey,
        // Capture a key snapshot so caller mutations cannot alter removal predicates.
        key: JSON.parse(serializedKey),
        loader: definition.loader,
        readPolicy,
        failureCount: 0,
        failureReason: null,
        nextRetryAt: null,
        staleTime,
        gcTime,
        cancelOnNoObservers,
        tagMemberships: new Set(),
        observers: new Set(),
        requests: new Set(),
        value: undefined,
        hasValue: false,
        error: null,
        status: 'idle',
        updatedAt: null,
        invalidated: true,
        generation: 0,
        publicationRevision: 0,
        lastAccess: ++this.accessSequence,
        inactiveSince: this.now(),
        pollBaselineAt: this.now(),
        nextPollAt: null,
      };
      this.entries.set(serializedKey, entry as QueryEntry<unknown>);
    }
    for (const tag of definition.tags ?? []) {
      this.registerTag(entry, tag);
    }
    if (publishStaleness) this.publish(entry);
    return entry;
  }

  private startRequest<T>(entry: QueryEntry<T>, refresh: boolean, trigger: QueryRequestTrigger = 'manual'): Promise<T> {
    if (entry.pending) {
      return entry.pending.promise;
    }
    const controller = new AbortController();
    const startedAt = this.elapsedNow();
    const loader = entry.loader;
    const policy = entry.readPolicy;
    let transportCallbacks:
      {resolve: (value: T | PromiseLike<T>) => void; reject: (error: unknown) => void} | undefined;
    const transport = new Promise<T>((resolve, reject) => {
      transportCallbacks = {resolve, reject};
    });
    if (!transportCallbacks) throw new Error('Promise executor did not initialize transport callbacks.');
    const {resolve: resolveTransport, reject: rejectTransport} = transportCallbacks;
    const onAbort = () => rejectTransport(controller.signal.reason);
    controller.signal.addEventListener('abort', onAbort, {once: true});
    const failedTransport = (error: unknown): never => {
      controller.signal.removeEventListener('abort', onAbort);
      entry.requests.delete(request);
      if (this.isCurrent(entry, request)) {
        entry.pending = undefined;
        entry.error = error;
        entry.status = 'error';
        entry.invalidated = true;
        entry.failureReason = error;
        entry.nextRetryAt = null;
        entry.pollBaselineAt = this.now();
        this.publish(entry);
        this.schedulePoll(entry);
        if (
          this.isAttached(entry) &&
          entry.generation === request.generation &&
          (!controller.signal.aborted || error instanceof QueryTimeoutError)
        ) {
          this.invokeCallback(
            () =>
              this.onQueryError?.(error, {
                key: entry.key,
                attemptCount: request.attemptCount,
                hasValue: entry.hasValue,
                trigger,
              }),
            (reportingError) => this.reportDiagnostic(reportingError, {key: entry.key, phase: 'error-reporter'}),
          );
        }
      }
      this.scheduleGc(entry);
      this.enforceCapacity();
      throw error;
    };
    const promise: Promise<T> = transport.then((value) => {
      if (typeof policy.deadlineMs === 'number' && this.elapsedNow() - startedAt >= policy.deadlineMs) {
        const timeout = new QueryTimeoutError(policy.deadlineMs);
        controller.abort(timeout);
        return failedTransport(timeout);
      }
      controller.signal.removeEventListener('abort', onAbort);
      entry.requests.delete(request);
      if (this.isCurrent(entry, request)) {
        entry.pending = undefined;
        entry.value = value;
        entry.hasValue = true;
        entry.error = null;
        entry.status = 'resolved';
        entry.updatedAt = this.now();
        entry.invalidated = false;
        this.resetRetryState(entry);
        entry.pollBaselineAt = this.now();
        this.publish(entry);
        this.scheduleStaleness(entry);
        this.schedulePoll(entry);
      }
      this.scheduleGc(entry);
      this.enforceCapacity();
      return value;
    }, failedTransport);
    const request: QueryRequest<T> = {promise, controller, generation: entry.generation, attemptCount: 0};
    entry.requests.add(request);
    entry.pending = request;
    entry.error = null;
    this.resetRetryState(entry);
    entry.status = entry.hasValue ? 'reloading' : 'loading';
    this.clearTimer(entry, 'pollTimer');
    this.clearTimer(entry, 'gcTimer');
    // Background observers have no Promise consumer. Preserve rejection for explicit callers.
    void promise.catch(() => undefined);
    this.publish(entry);
    // Install pending state first, then preserve HttpClient's synchronous dispatch semantics.
    try {
      controller.signal.throwIfAborted();
      executeQueryRequest({
        key: entry.key,
        loader,
        policy,
        refresh,
        controller,
        now: this.now,
        elapsedNow: this.elapsedNow,
        startedAt,
        onProgress: (state, attempt) => {
          request.attemptCount = attempt;
          if (!this.isCurrent(entry, request)) return;
          const schedulingChanged = entry.nextRetryAt !== state.nextRetryAt;
          Object.assign(entry, state);
          if (schedulingChanged) this.publish(entry);
        },
        onDiagnostic: (error) => this.reportDiagnostic(error, {key: entry.key, phase: 'retry-policy'}),
      }).then(resolveTransport, rejectTransport);
    } catch (error) {
      rejectTransport(error);
    }
    this.enforceCapacity();
    return promise;
  }

  private isCurrent<T>(entry: QueryEntry<T>, request: QueryRequest<T>): boolean {
    return this.isAttached(entry) && entry.pending === request && entry.generation === request.generation;
  }

  private isAttached<T>(entry: QueryEntry<T>): boolean {
    return !this.destroyed && this.entries.get(entry.serializedKey) === entry;
  }

  private isStale<T>(entry: QueryEntry<T>, now?: number): boolean {
    return (
      !entry.hasValue ||
      entry.invalidated ||
      (entry.updatedAt !== null && (now ?? this.now()) - entry.updatedAt >= entry.staleTime)
    );
  }

  private snapshot<T>(entry: QueryEntry<T>): QuerySnapshot<T> {
    return {
      value: entry.value,
      hasValue: entry.hasValue,
      error: entry.error,
      status: entry.status,
      updatedAt: entry.updatedAt,
      isStale: this.isStale(entry),
      failureCount: entry.failureCount,
      failureReason: entry.failureReason,
      nextRetryAt: entry.nextRetryAt,
    };
  }

  private publish<T>(entry: QueryEntry<T>): void {
    const revision = ++entry.publicationRevision;
    const snapshot = this.snapshot(entry);
    for (const observer of [...entry.observers]) {
      // Listeners may publish newer state or detach peers before this loop continues.
      if (entry.publicationRevision !== revision) break;
      if (!entry.observers.has(observer)) continue;
      this.notify(entry, observer, snapshot);
    }
  }

  private notify<T>(entry: QueryEntry<T>, observer: QueryObserver<T>, snapshot: QuerySnapshot<T>): void {
    this.invokeCallback(
      () => dispatchQuerySnapshot(this, entry, observer.handle, () => observer.listener(snapshot)),
      (error) => this.reportDiagnostic(error, {key: entry.key, phase: 'observer'}),
    );
  }

  private reportDiagnostic(error: unknown, context: QueryDiagnosticContext): void {
    this.invokeCallback(
      () => (this.onDiagnostic ? this.onDiagnostic(error, context) : this.reportToHost(error)),
      (error) => this.reportToHost(error),
    );
  }

  private invokeCallback(callback: () => unknown, failed: (error: unknown) => void): void {
    try {
      const result = callback();
      if (result !== null && (typeof result === 'object' || typeof result === 'function')) {
        void Promise.resolve(result).catch(failed);
      }
    } catch (error) {
      failed(error);
    }
  }

  private resetRetryState<T>(entry: QueryEntry<T>): void {
    entry.failureCount = 0;
    entry.failureReason = null;
    entry.nextRetryAt = null;
  }

  private reportToHost(error: unknown): void {
    try {
      console.error('[ngx-lift query] callback failed', error);
    } catch {
      // Host reporting must never interrupt shared request settlement or disposal.
    }
  }

  private registerTag<T>(entry: QueryEntry<T>, tag: QueryTag): void {
    const memberships = [this.tagMembership({type: tag.type, scope: tag.scope})];
    if (tag.id !== undefined) {
      memberships.push(this.tagMembership(tag));
    }
    for (const membership of memberships) {
      if (entry.tagMemberships.has(membership)) {
        continue;
      }
      entry.tagMemberships.add(membership);
      let keys = this.tagIndex.get(membership);
      if (!keys) {
        keys = new Set();
        this.tagIndex.set(membership, keys);
      }
      keys.add(entry.serializedKey);
    }
  }

  private tagMembership(tag: QueryTag): string {
    if (
      typeof tag.type !== 'string' ||
      (tag.scope !== undefined && typeof tag.scope !== 'string') ||
      (tag.id !== undefined && typeof tag.id !== 'string' && (typeof tag.id !== 'number' || !Number.isFinite(tag.id)))
    ) {
      throw new TypeError('Query tags require a string type, an optional string scope, and an optional finite id.');
    }
    return JSON.stringify([tag.type, tag.scope ?? null, tag.id ?? null]);
  }

  private pollInterval<T>(entry: QueryEntry<T>): number | undefined {
    let interval: number | undefined;
    for (const observer of entry.observers) {
      if (observer.options.pollInterval !== undefined) {
        interval = Math.min(interval ?? Infinity, observer.options.pollInterval);
      }
    }
    return interval;
  }

  private schedulePoll<T>(entry: QueryEntry<T>): void {
    this.clearTimer(entry, 'pollTimer');
    const interval = this.pollInterval(entry);
    if (!this.isAttached(entry) || interval === undefined) {
      entry.nextPollAt = null;
      return;
    }
    entry.nextPollAt = entry.pollBaselineAt + interval;
    if (entry.pending || !this.isVisible()) {
      return;
    }
    entry.pollTimer = setTimeout(
      () => {
        entry.pollTimer = undefined;
        if (this.isAttached(entry) && entry.observers.size && this.isVisible()) {
          if (entry.nextPollAt !== null && entry.nextPollAt > this.now()) {
            this.schedulePoll(entry);
          } else {
            this.startRequest(entry, true, 'poll');
          }
        }
      },
      this.timerDelay(entry.nextPollAt - this.now()),
    );
  }

  private visibilityChanged(): void {
    for (const entry of this.entries.values()) {
      if (!this.isVisible()) {
        this.clearTimer(entry, 'pollTimer');
      } else if (entry.nextPollAt !== null && entry.nextPollAt <= this.now() && entry.observers.size) {
        this.startRequest(entry, true, 'poll');
      } else {
        this.schedulePoll(entry);
      }
    }
    if (this.isVisible()) this.recover('focus');
  }

  private recover(trigger: 'focus' | 'reconnect'): void {
    if (this.destroyed || (trigger === 'focus' && !this.isVisible())) return;
    const option = trigger === 'focus' ? 'refetchOnFocus' : 'refetchOnReconnect';
    for (const entry of [...this.entries.values()]) {
      if (!this.isAttached(entry) || entry.pending || !this.isStale(entry)) continue;
      if ([...entry.observers].some((observer) => observer.options[option] ?? this.recoveryDefaults[option])) {
        this.startRequest(entry, true, trigger);
      }
    }
  }

  private scheduleStaleness<T>(entry: QueryEntry<T>): void {
    this.clearTimer(entry, 'staleTimer');
    if (!entry.observers.size || entry.updatedAt === null || this.isStale(entry) || !Number.isFinite(entry.staleTime)) {
      return;
    }
    entry.staleTimer = setTimeout(
      () => {
        entry.staleTimer = undefined;
        if (this.isAttached(entry)) {
          if (this.isStale(entry)) {
            this.publish(entry);
          } else {
            this.scheduleStaleness(entry);
          }
        }
      },
      this.timerDelay(entry.updatedAt + entry.staleTime - this.now()),
    );
  }

  private scheduleGc<T>(entry: QueryEntry<T>): void {
    this.clearTimer(entry, 'gcTimer');
    if (
      !this.isAttached(entry) ||
      entry.observers.size ||
      entry.requests.size ||
      entry.inactiveSince === null ||
      !Number.isFinite(entry.gcTime)
    ) {
      return;
    }
    const remaining = entry.inactiveSince + entry.gcTime - this.now();
    entry.gcTimer = setTimeout(() => {
      entry.gcTimer = undefined;
      if (entry.inactiveSince !== null && entry.inactiveSince + entry.gcTime > this.now()) {
        this.scheduleGc(entry);
      } else {
        this.removeEntry(entry);
      }
    }, this.timerDelay(remaining));
  }

  private enforceCapacity(): void {
    if (this.entries.size <= this.maxEntries) {
      return;
    }
    const removable = [...this.entries.values()]
      .filter((entry) => !entry.observers.size && !entry.requests.size)
      .sort((a, b) => a.lastAccess - b.lastAccess);
    for (const entry of removable) {
      if (this.entries.size <= this.maxEntries) {
        break;
      }
      this.removeEntry(entry);
    }
  }

  private removeEntry<T>(entry: QueryEntry<T>): void {
    if (this.entries.get(entry.serializedKey) !== entry) {
      return;
    }
    this.entries.delete(entry.serializedKey);
    entry.generation++;
    this.clearTimer(entry, 'pollTimer');
    this.clearTimer(entry, 'gcTimer');
    this.clearTimer(entry, 'staleTimer');
    // Transport teardown can recreate this key and register fresh tag memberships.
    for (const membership of entry.tagMemberships) {
      const keys = this.tagIndex.get(membership);
      keys?.delete(entry.serializedKey);
      if (!keys?.size) {
        this.tagIndex.delete(membership);
      }
    }
    for (const request of entry.requests) {
      request.controller.abort();
    }
    entry.value = undefined;
    entry.hasValue = false;
    entry.error = null;
    this.resetRetryState(entry);
    entry.status = 'idle';
    entry.updatedAt = null;
    entry.invalidated = true;
    entry.pending = undefined;
    this.publish(entry);
    entry.observers.clear();
  }

  private clearTimer<T>(entry: QueryEntry<T>, property: 'pollTimer' | 'gcTimer' | 'staleTimer'): void {
    if (entry[property] !== undefined) {
      clearTimeout(entry[property]);
      entry[property] = undefined;
    }
  }

  private validateObserverOptions(options: QueryObserverOptions): void {
    if (options.pollInterval !== undefined && (!Number.isFinite(options.pollInterval) || options.pollInterval <= 0)) {
      throw new RangeError('pollInterval must be a positive finite duration.');
    }
    for (const flag of [options.refetchOnFocus, options.refetchOnReconnect]) {
      if (flag !== undefined && typeof flag !== 'boolean')
        throw new TypeError('Query recovery options must be booleans.');
    }
  }

  /** Native timers overflow above this limit; recheck deadlines at each bounded segment. */
  private timerDelay(remaining: number): number {
    return Math.min(MAX_TIMER_DELAY, Math.max(0, remaining));
  }

  private validateDuration(value: number, name: string): void {
    if (typeof value !== 'number' || Number.isNaN(value) || value < 0) {
      throw new RangeError(`${name} must be a nonnegative duration or Infinity.`);
    }
  }

  private assertActive(): void {
    if (this.destroyed) {
      throw new Error('The query client has been destroyed.');
    }
  }
}
