---
"@khanacademy/wonder-blocks-data": patch
---

Requests made through `useCachedEffect`, `useHydratableEffect` and `Data` now give an `error` result when the handler throws instead of returning a promise, or rejects with no error. Before, a thrown error escaped to the caller, and a rejection with no error left the result as `loading`.
