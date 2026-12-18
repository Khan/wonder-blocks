import type {Result, ValidCacheData} from "./types";

import {DataError, DataErrors} from "./data-error";

type RequestCache = {
    [id: string]: Promise<Result<any>>;
};

type FulfillOptions<TData extends ValidCacheData> = {
    handler: () => Promise<TData>;
    hydrate?: boolean;
    /**
     * When `true`, an inflight request is not shared unless it was started
     * in the current tick; a new request is made instead.
     *
     * Use this when the data may have changed since an inflight request
     * started. The new request becomes the one that later calls share.
     */
    fresh?: boolean;
};

let _default: RequestFulfillment;

/**
 * This fulfills a request, making sure that in-flight requests are shared.
 */
export class RequestFulfillment {
    static get Default(): RequestFulfillment {
        if (!_default) {
            _default = new RequestFulfillment();
        }
        return _default;
    }

    /**
     * The most recently started request for each ID, while it is inflight.
     */
    _requests: RequestCache = {};

    /**
     * The IDs that have had a request started in the current tick.
     */
    _startedThisTick: Set<string> = new Set();

    /**
     * The order of the last request started.
     *
     * This is never reset, so that the order of two requests can always be
     * compared, whatever happened between them.
     */
    _lastOrder: number = 0;

    /**
     * The order of the newest request to have its result used, for each ID.
     *
     * This is not cleared when requests are aborted or caches are purged. A
     * request that started before those things could still end after them,
     * and its result must not replace one from a newer request.
     */
    _newestUsed: {[id: string]: number} = {};

    /**
     * The order that each request we made was started in.
     *
     * A request with a higher number started later.
     */
    _orders: WeakMap<Promise<Result<any>>, number> = new WeakMap();

    /**
     * Get a promise of a request for a given handler and options.
     *
     * This will return an inflight request if one exists, otherwise it will
     * make a new request. Inflight requests are deleted once they resolve.
     *
     * With the `fresh` option, an inflight request is only returned if it
     * started in the current tick, so that calls made in the same tick share
     * one request; otherwise, a new request is made.
     */
    fulfill: <TData extends ValidCacheData>(
        id: string,
        options: FulfillOptions<TData>,
    ) => Promise<Result<TData>> = <TData extends ValidCacheData>(
        id: string,
        {handler, hydrate = true, fresh = false}: FulfillOptions<TData>,
    ): Promise<Result<TData>> => {
        /**
         * If we have an inflight request that will do, we'll provide that.
         */
        const inflight = this._requests[id];
        if (inflight && (!fresh || this._startedThisTick.has(id))) {
            return inflight;
        }

        /**
         * We don't have an inflight request, so let's set one up.
         */
        // A handler that throws gives an error result, just like one that
        // rejects. We don't wrap the call in a new promise to get that, as
        // the extra ticks that takes would delay every result.
        let handled: Promise<TData>;
        try {
            handled = handler();
        } catch (error) {
            handled = Promise.reject(error);
        }
        const request = handled
            .then((data: TData): Result<TData> => ({
                status: "success",
                data,
            }))
            .catch((error?: string | Error | null): Result<TData> => {
                const actualError =
                    typeof error === "string" || error == null
                        ? new DataError("Request failed", DataErrors.Unknown, {
                              metadata: {
                                  unexpectedError: error,
                              },
                          })
                        : error;

                // Return aborted result if the request was aborted.
                // The only way to detect this reliably, it seems, is to
                // check the error name and see if it's "AbortError" (this
                // is also what Apollo does).
                // Even then, it's reliant on the handler supporting aborts.
                // TODO(somewhatabstract, FEI-4276): Add first class abort
                // support to the handler API.
                if (actualError.name === "AbortError") {
                    return {
                        status: "aborted",
                    };
                }
                return {
                    status: "error",
                    error: actualError,
                };
            })
            .finally(() => {
                // A newer request may be tracked under this ID by now; that
                // one is not ours to remove.
                if (this._requests[id] === request) {
                    delete this._requests[id];
                }
            });
        this._orders.set(request, ++this._lastOrder);

        // Store the request in our cache.
        this._requests[id] = request;

        // Note that this ID has a request from this tick, until the tick ends.
        if (this._startedThisTick.size === 0) {
            // We use a promise rather than `queueMicrotask`, as fake timers
            // in tests can replace the latter.
            // eslint-disable-next-line promise/catch-or-return
            Promise.resolve().then(() => this._startedThisTick.clear());
        }
        this._startedThisTick.add(id);

        return request;
    };

    /**
     * Note that the result of a request is about to be used for its ID.
     *
     * Call this before using the result of a request as the current data for
     * its ID, and only use it if this returns `true`. That way, the result of
     * a request that ends late never replaces the result of a newer request.
     *
     * @param id The ID of the request.
     * @param request The promise that `fulfill` returned for the request.
     * @returns `true` if no newer request has had its result used for this
     * ID; otherwise, `false`.
     */
    claimResult: (id: string, request: Promise<Result<any>>) => boolean = (
        id,
        request,
    ) => {
        const order = this._orders.get(request);
        if (order == null) {
            // We didn't make this request, so we can't say where it comes in
            // the order.
            return true;
        }
        // Everything that shares a request uses its result, so a request
        // with the same order as the newest one is fine.
        if (order < (this._newestUsed[id] ?? 0)) {
            return false;
        }
        this._newestUsed[id] = order;
        return true;
    };

    /**
     * Abort an inflight request.
     *
     * NOTE: Currently, this does not perform an actual abort. It merely
     * removes the request from being tracked.
     */
    abort: (id: string) => void = (id) => {
        // TODO(somewhatabstract, FEI-4276): Add first class abort
        // support to the handler API.
        // For now, we will just clear the request out of the list.
        // When abort is implemented, the `finally` in the `fulfill` method
        // would handle the deletion.
        delete this._requests[id];
    };

    /**
     * Abort all inflight requests.
     *
     * NOTE: Currently, this does not perform actual aborts. It merely
     * removes the requests from our tracking.
     */
    abortAll: () => void = (): void => {
        Object.keys(this._requests).forEach((id) => this.abort(id));
    };
}
