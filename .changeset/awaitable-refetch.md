---
"@khanacademy/wonder-blocks-data": minor
---

The refetch function returned by `useCachedEffect` now returns a promise of the result of the request it made, so that callers can wait for a refetch to finish. It also now makes a new request straight away instead of sharing a request that was already inflight and may hold stale data; refetches made synchronously, one after another, still share one request. If requests end out of order, the result of an older request no longer replaces the result of a newer one.

Because refetch now returns a promise, code that returns its result from an effect (`useEffect(() => refetch(), [])`) or passes it straight to `act` in a test (`act(refetch)`) needs to discard the promise or await it.
