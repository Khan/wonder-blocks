---
"@khanacademy/wonder-blocks-data": patch
---

Requests made through `useCachedEffect`, `useHydratableEffect` and `Data` now give an `error` result when the handler rejects with no error. Before, the result stayed as `loading`.
