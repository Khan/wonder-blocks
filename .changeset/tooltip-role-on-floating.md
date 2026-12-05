---
"@khanacademy/wonder-blocks-tooltip": patch
---

Put `role="tooltip"` and the id referenced by the anchor's `aria-describedby` on the floating element itself, instead of on an element inside it. The element exposed as the tooltip now covers the whole bubble (padding, border and tail), so `closest('[role="tooltip"]')` returns the whole bubble.
