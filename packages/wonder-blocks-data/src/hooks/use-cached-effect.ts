import * as React from "react";
import {useForceUpdate, useLatestRef} from "@khanacademy/wonder-blocks-core";
import {DataError, DataErrors} from "../util/data-error";

import {RequestFulfillment} from "../util/request-fulfillment";
import {Status} from "../util/status";

import {SharedCache, useSharedCache} from "./use-shared-cache";
import {useRequestInterception} from "./use-request-interception";

import type {Result, ValidCacheData} from "../util/types";

import {FetchPolicy} from "../util/types";

type CachedEffectOptions<TData extends ValidCacheData> = {
    /**
     * The policy to use when determining how to retrieve the request data from
     * cache and network.
     *
     * Inflight requests are shared so that multiple requests for the same
     * resource do not cause multiple fetches while one fetch is already in
     * progress.
     *
     * Network requests update the cache on return, regardless of which policy
     * initiated the request.
     *
     * For fetch policies that use the cache, if the cache does not yet have
     * the data, then a `no-data` status is returned.
     *
     * The `FetchPolicy.NetworkOnly`  and `FetchPolicy.CacheAndNetwork` only
     * fetch the data once and then reuse that result, unless a re-fetch is
     * explicitly triggered via the fetch function in the returned tuple.
     *
     * For `FetchPolicy.NetworkOnly`, the cache is ignored (but the cache
     * is still updated with the fetched value). Until a value is available,
     * a `loading` status is returned for this policy.
     *
     * Defaults to `FetchPolicy.CacheBeforeNetwork`.
     */
    fetchPolicy?: FetchPolicy;
    /**
     * When `true`, the effect will not be executed; otherwise, the effect will
     * be executed.
     *
     * If this is set to `true` while the effect is still pending, the pending
     * effect will be cancelled.
     *
     * Default is `false`.
     */
    skip?: boolean;
    /**
     * When `true`, the effect will not reset the result to the loading status
     * while executing if the requestId changes, instead, returning
     * the existing result from before the change; otherwise, the result will
     * be set to loading status.
     *
     * If the status is loading when the changes are made, it will remain as
     * loading; old pending effects are discarded on changes and as such this
     * value has no effect in that case.
     */
    retainResultOnChange?: boolean;
    /**
     * Callback that is invoked if the result for the given hook has changed.
     *
     * When defined, the hook will invoke this callback whenever it has reason
     * to change the result and will not otherwise affect component rendering
     * directly.
     *
     * When not defined, the hook will ensure the component re-renders to pick
     * up the latest result.
     */
    onResultChanged?: (result: Result<TData>) => void;
    /**
     * Scope to use with the shared cache.
     *
     * When specified, the given scope will be used to isolate this hook's
     * cached results. Otherwise, a shared default scope will be used.
     *
     * Changing this value after the first call is not supported.
     */
    scope?: string;
};

type PendingRequest<TData extends ValidCacheData> = {
    request: Promise<Result<TData>>;
    /**
     * Resolves once this hook has finished with the request.
     *
     * This is the request's result once the hook has dealt with it, or an
     * aborted result if the hook stopped caring about the request.
     */
    outcome: Promise<Result<TData>>;
    /**
     * Whether the request was started by an explicit refetch.
     */
    explicit: boolean;
    /**
     * Stop this hook from using the result of the request.
     */
    cancel(): void;
};

const DefaultScope = "useCachedEffect";

/**
 * Hook to execute and cache an async operation on the client.
 *
 * This hook executes the given handler on the client if there is no
 * cached result to use.
 *
 * Results are cached so they can be shared between equivalent invocations.
 * In-flight requests are also shared, so that concurrent calls will
 * behave as one might exect. Cache updates invoked by one hook instance
 * do not trigger renders in components that use the same requestID; however,
 * that should not matter since concurrent requests will share the same
 * in-flight request, and subsequent renders will grab from the cache.
 *
 * Once the request has been tried once and a non-loading response has been
 * cached, the request will not be made again, unless the returned refetch
 * function is called.
 *
 * The refetch function makes a new request straight away, even if a request
 * is already inflight, so its data is never older than the call. Refetches of
 * the same request that are made synchronously, one after another, share one
 * request. The promise it
 * returns resolves with the result of the request that the call made, once
 * the hook has dealt with that result and asked for a re-render (or called
 * `onResultChanged`). Other calls to refetch do not change what a call
 * resolves with. It never rejects: a failed request resolves with an error
 * result. It resolves with an aborted result if the hook stops caring about
 * the request first (the `requestId` or `fetchPolicy` changes, or the
 * component unmounts).
 *
 * Only the result of the newest request is kept. If a request ends after a
 * newer request for the same `requestId` and `scope` has had its result
 * cached, its result is not cached, and the hook gives the cached result
 * instead.
 *
 * @returns The current result, and a function to refetch it.
 * @throws {DataError} From the refetch function, if the fetch policy is
 * `FetchPolicy.CacheOnly`.
 * @throws From the refetch function, whatever the handler throws, if the
 * handler throws instead of returning a promise.
 */
export const useCachedEffect = <TData extends ValidCacheData>(
    requestId: string,
    handler: () => Promise<TData>,
    options: CachedEffectOptions<TData> = {} as Partial<
        CachedEffectOptions<TData>
    >,
): [Result<TData>, () => Promise<Result<TData>>] => {
    const {
        fetchPolicy = FetchPolicy.CacheBeforeNetwork,
        skip: hardSkip = false,
        retainResultOnChange = false,
        onResultChanged,
        scope = DefaultScope,
    } = options;

    // Plug in to the request interception framework for code that wants
    // to use that.
    const interceptedHandler = useRequestInterception(requestId, handler);

    // Instead of using state, which would be local to just this hook instance,
    // we use a shared in-memory cache.
    const [mostRecentResult, setMostRecentResult] = useSharedCache<
        Result<TData>
    >( // The key of the cached item
        requestId, // The scope of the cached items
        // No default value. We don't want the loading status there; to ensure
        // that all calls when the request is in-flight will update once that
        // request is done, we want the cache to be empty until that point.
        scope,
    );
    const forceUpdate = useForceUpdate();
    // We keep the latest onResultChanged callback in a ref so that the
    // fetch function below can invoke the most recently supplied callback
    // without the callback's identity invalidating the memoized fetch
    // function (which would cancel inflight requests and, for network-based
    // fetch policies, trigger an endless refetch loop when callers pass an
    // unmemoized callback).
    const onResultChangedRef = useLatestRef(onResultChanged);
    // For the NetworkOnly fetch policy, we ignore the cached value.
    // So we need somewhere else to store the network value.
    const networkResultRef = React.useRef<Result<TData> | null>();

    // The requests we are waiting on. There can be more than one, as each
    // refetch makes its own request.
    const pendingRequestsRef = React.useRef(new Set<PendingRequest<TData>>());
    // The most recently made of those requests.
    const currentRequestRef = React.useRef<PendingRequest<TData> | null>(null);
    // Each set of fetch functions we make is numbered. We note the number of
    // the set from the latest render to be committed, so that functions from
    // before then can tell that they are out of date. A render that is thrown
    // away never gets noted, so it cannot put the current functions out of
    // date.
    const lastGenerationRef = React.useRef(0);
    const committedGenerationRef = React.useRef(0);

    // Set up the functions that will do the fetching.
    const [fetchRequest, refetch, generation] = React.useMemo(() => {
        // We aren't using useCallback here because we need to make sure that
        // if we are rememo-izing, we cancel any inflight request for the old
        // callback.
        [...pendingRequestsRef.current].forEach((pending) => pending.cancel());
        networkResultRef.current = null;

        const generation = ++lastGenerationRef.current;

        // The last result we told our caller about, so that we don't tell
        // them about the same one twice.
        let lastNotifiedResult: Result<TData> | null = null;

        const fetchFn = (explicit: boolean): Promise<Result<TData>> => {
            if (fetchPolicy === FetchPolicy.CacheOnly) {
                throw new DataError(
                    "Cannot fetch with CacheOnly policy",
                    DataErrors.NotAllowed,
                );
            }

            if (committedGenerationRef.current > generation) {
                // This function is from before the request changed; the hook
                // no longer cares.
                return Promise.resolve(Status.aborted<TData>());
            }

            const currentRequest = currentRequestRef.current;
            if (!explicit && currentRequest != null) {
                // We are already waiting on a request, and it is at least as
                // recent as the one we would share here, so stick with it.
                return currentRequest.outcome;
            }

            // We use our request fulfillment here so that in-flight
            // requests are shared. In order to ensure that we don't share
            // in-flight requests for different scopes, we add the scope to the
            // requestId.
            // We do this as a courtesy to simplify usage in sandboxed
            // uses like storybook where we want each story to perform their
            // own requests from scratch and not share inflight requests across
            // stories.
            // Since this only occurs here, nothing else will care about this
            // change except the request tracking.
            const fulfillmentId = `${requestId}|${scope}`;
            // An explicit refetch means the caller has reason to think the
            // data has changed, so an inflight request may be stale. In that
            // case, we need a fresh request.
            const request = RequestFulfillment.Default.fulfill(fulfillmentId, {
                handler: interceptedHandler,
                fresh: explicit,
            });

            if (currentRequest != null && request === currentRequest.request) {
                // We're already waiting on this request. If it is now also
                // serving an explicit refetch, it has to be treated as one.
                currentRequest.explicit ||= explicit;
                return currentRequest.outcome;
            }

            // Clear the last network result.
            networkResultRef.current = null;

            let resolveOutcome: (outcome: Result<TData>) => void = () => {};
            const outcome = new Promise<Result<TData>>((resolve) => {
                resolveOutcome = resolve;
            });

            // TODO(somewhatabstract, FEI-4276):
            // Until our RequestFulfillment API supports cancelling/aborting, we
            // will have to do it.
            let cancel = false;

            const pending: PendingRequest<TData> = {
                request,
                outcome,
                explicit,
                cancel() {
                    cancel = true;
                    stopTracking();
                    // We resolve now rather than when the request ends, so
                    // that nothing is left waiting on a request we have
                    // given up on.
                    resolveOutcome(Status.aborted<TData>());
                    RequestFulfillment.Default.abort(requestId);
                },
            };
            const stopTracking = () => {
                pendingRequestsRef.current.delete(pending);
                if (currentRequestRef.current === pending) {
                    currentRequestRef.current = null;
                }
            };

            const applyResult = (result: Result<TData>) => {
                try {
                    let currentResult = result;
                    if (
                        RequestFulfillment.Default.claimResult(
                            fulfillmentId,
                            request,
                        )
                    ) {
                        // Now we need to update the cache.
                        setMostRecentResult(result);
                    } else {
                        // A newer request, from this hook or another, has
                        // already had its result cached. Only the newest
                        // result matters, so we leave the cache alone and
                        // give the cached result instead.
                        const cachedResult = SharedCache.get(
                            scope,
                            requestId,
                        ) as Result<TData> | null | undefined;
                        if (cachedResult != null) {
                            currentResult = cachedResult;
                        } else if (onResultChangedRef.current == null) {
                            // The cache has been cleared since the newer
                            // result was cached, and our result is from
                            // before that. We leave ourselves without a
                            // result and rerender, so that we fetch again,
                            // just as we would on any render after the cache
                            // is cleared.
                            networkResultRef.current = null;
                            forceUpdate();
                            return;
                        }
                        // Otherwise, our caller is tracking the result
                        // themselves, and ours is the best we have for them.
                    }
                    networkResultRef.current = currentResult;

                    // Now we notify or force a rerender, unless our caller
                    // already knows about this result.
                    if (currentResult !== lastNotifiedResult) {
                        lastNotifiedResult = currentResult;

                        const onResultChanged = onResultChangedRef.current;
                        if (onResultChanged != null) {
                            // If we have a callback, call it to let our caller
                            // know we got a result.
                            onResultChanged(currentResult);
                        } else {
                            // If there's no callback, and this is using cache
                            // in some capacity, just force a rerender.
                            forceUpdate();
                        }
                    }
                } finally {
                    // Anything awaiting this request gets its result, even
                    // if a newer result was applied first. Callers get what
                    // they asked for; only the cache has to be the newest.
                    resolveOutcome(result);
                }
            };

            // NOTE: Our request fulfillment handles the error cases here.
            // Catching shouldn't serve a purpose.
            // eslint-disable-next-line promise/catch-or-return
            request.then((result) => {
                if (cancel) {
                    // We don't modify our result if the request was cancelled
                    // as it means that this hook no longer cares about that old
                    // request.
                    return null;
                }
                stopTracking();
                applyResult(result);
                return null;
            });

            pendingRequestsRef.current.add(pending);
            currentRequestRef.current = pending;
            return outcome;
        };

        // Now we can return the new fetch functions; one for the hook to
        // use, and one for callers to trigger an explicit refetch.
        return [
            () => {
                // The outcome never rejects, and the hook has no use for it.
                void fetchFn(false);
            },
            () => fetchFn(true),
            generation,
        ] as const;

        // We deliberately ignore the handler here because we want folks to use
        // interceptor functions inline in props for simplicity. This is OK
        // since changing the handler without changing the requestId doesn't
        // really make sense - the same requestId should be handled the same as
        // each other.
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [requestId, forceUpdate, setMostRecentResult, fetchPolicy]);

    // Calculate if we want to fetch the result or not.
    // If this is true, we will do a new fetch, cancelling the previous fetch
    // if there is one inflight.
    const shouldFetch = React.useMemo(() => {
        if (hardSkip) {
            // We don't fetch if we've been told to hard skip.
            return false;
        }

        switch (fetchPolicy) {
            case FetchPolicy.CacheOnly:
                // Don't want to do a network request if we're only
                // interested in the cache.
                return false;

            case FetchPolicy.CacheBeforeNetwork:
                // If we don't have a cached value then we need to fetch.
                return mostRecentResult == null;

            case FetchPolicy.CacheAndNetwork:
            case FetchPolicy.NetworkOnly:
                // We don't care about the cache. If we don't have a network
                // result, then we need to fetch one.
                return networkResultRef.current == null;
        }
    }, [mostRecentResult, fetchPolicy, hardSkip]);

    React.useEffect(() => {
        if (!shouldFetch) {
            return;
        }
        fetchRequest();
        const pendingRequests = pendingRequestsRef.current;
        return () => {
            // An explicit refetch was asked for by the caller rather than by
            // this effect, so it is not ours to cancel.
            [...pendingRequests]
                .filter((pending) => !pending.explicit)
                .forEach((pending) => pending.cancel());
        };
    }, [shouldFetch, fetchRequest]);

    // Note which fetch functions are current, now that the render that made
    // them has been committed.
    React.useEffect(() => {
        committedGenerationRef.current = Math.max(
            committedGenerationRef.current,
            generation,
        );
    }, [generation]);

    // Nothing should update once we have unmounted, so cancel whatever is
    // still inflight, including explicit refetches.
    React.useEffect(() => {
        const pendingRequests = pendingRequestsRef.current;
        return () => {
            [...pendingRequests].forEach((pending) => pending.cancel());
        };
    }, []);

    // We track the last result we returned in order to support the
    // "retainResultOnChange" option. To begin, the last result is no-data.
    const lastResultAgnosticOfIdRef = React.useRef<Result<TData>>(
        Status.noData<TData>(),
    );
    // The default return value is:
    // - The last result we returned if we're retaining results on change.
    // - The no-data state if shouldFetch is false, and therefore there is no
    //   in-flight request.
    // - Otherwise, the loading state (we can assume there's an inflight
    //   request if skip is not true).
    const loadingResult = retainResultOnChange
        ? lastResultAgnosticOfIdRef.current
        : shouldFetch
          ? Status.loading<TData>()
          : Status.noData<TData>();

    // Loading and no-data are transient states, so we only use them here;
    // they're not something we cache.
    const result: Result<TData> =
        (fetchPolicy === FetchPolicy.NetworkOnly
            ? networkResultRef.current
            : mostRecentResult) ?? loadingResult;
    lastResultAgnosticOfIdRef.current = result;

    // We return the result and a function for triggering a refetch.
    return [result, refetch];
};
