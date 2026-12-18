import type {Result, ValidCacheData} from "./types";

import {DataError, DataErrors} from "./data-error";

type RequestCache = {
    [id: string]: Promise<Result<any>>;
};

type FulfillOptions<TData extends ValidCacheData> = {
    handler: () => Promise<TData>;
    hydrate?: boolean;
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

    _requests: RequestCache = {};

    /**
     * Requests waiting to start once the inflight request for their ID ends.
     */
    _queuedRequests: RequestCache = {};

    /**
     * Get a promise of a request for a given handler and options.
     *
     * This will return an inflight request if one exists, otherwise it will
     * make a new request. Inflight requests are deleted once they resolve.
     */
    fulfill: <TData extends ValidCacheData>(
        id: string,
        options: FulfillOptions<TData>,
    ) => Promise<Result<TData>> = <TData extends ValidCacheData>(
        id: string,
        {handler, hydrate = true}: FulfillOptions<TData>,
    ): Promise<Result<TData>> => {
        /**
         * If we have an inflight request, we'll provide that.
         */
        const inflight = this._requests[id];
        if (inflight) {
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
            .then(
                (data: TData): Result<TData> => ({
                    status: "success",
                    data,
                }),
            )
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
                // If the request was aborted, a newer request may be tracked
                // under this ID by now; that one is not ours to remove.
                if (this._requests[id] === request) {
                    delete this._requests[id];
                }
            });

        // Store the request in our cache.
        this._requests[id] = request;

        return request;
    };

    /**
     * Get a promise of a request that starts no earlier than this call.
     *
     * Use this when the data may have changed since an inflight request
     * started, so sharing that request could return stale data.
     *
     * If there is no inflight request, this makes a new request, just like
     * `fulfill`. If there is one, the new request starts once the inflight
     * request ends, so that responses can never arrive out of order. Calls
     * made while waiting for the same inflight request share one new request.
     *
     * @param id The ID of the request.
     * @param options The handler and options for making the request.
     * @returns A promise of the result of a request that started after this
     * call was made.
     */
    refulfill: <TData extends ValidCacheData>(
        id: string,
        options: FulfillOptions<TData>,
    ) => Promise<Result<TData>> = <TData extends ValidCacheData>(
        id: string,
        options: FulfillOptions<TData>,
    ): Promise<Result<TData>> => {
        const inflight = this._requests[id];
        if (!inflight) {
            return this.fulfill(id, options);
        }

        const queued = this._queuedRequests[id];
        if (queued) {
            return queued;
        }

        const startRequest = (): Promise<Result<TData>> | Result<TData> => {
            if (this._queuedRequests[id] !== request) {
                // We were aborted while waiting.
                return {status: "aborted"};
            }
            delete this._queuedRequests[id];
            // If something else has started a request since the inflight
            // one ended, this shares it; it still started after this call.
            return this.fulfill(id, options);
        };
        // However the inflight request ended, we start the new one.
        const request: Promise<Result<TData>> = inflight.then(
            startRequest,
            startRequest,
        );
        this._queuedRequests[id] = request;
        return request;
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
        delete this._queuedRequests[id];
    };

    /**
     * Abort all inflight requests.
     *
     * NOTE: Currently, this does not perform actual aborts. It merely
     * removes the requests from our tracking.
     */
    abortAll: () => void = (): void => {
        [
            ...Object.keys(this._requests),
            ...Object.keys(this._queuedRequests),
        ].forEach((id) => this.abort(id));
    };
}
