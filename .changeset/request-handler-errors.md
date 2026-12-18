---
"@khanacademy/wonder-blocks-data": patch
---

Requests made through `useCachedEffect`, `useHydratableEffect` and `Data` now give an `error` result in two cases that a rejected request already covered:

- The handler throws instead of returning a promise. Before, the error was thrown from the component's effect, or from the refetch function.
- The handler rejects with `null` or `undefined`. Before, the result stayed as `loading`.

As with any other `error` result, it is cached, so the request is not made again until something refetches it.
