---
"@khanacademy/wonder-blocks-data": minor
---

The refetch function returned by `useCachedEffect` now returns a promise of the refetched result, so that callers can wait for a refetch to finish. It also now always makes a request that starts after it was called, instead of sharing a request that was already inflight and may hold stale data. A handler that throws, or that rejects with no error, now gives an `error` result instead of an unhandled error.
