---
"@khanacademy/wonder-blocks-tooltip": major
---

Refactor `Tooltip` to use the `wonder-blocks-floating` package (floating-ui) instead of PopperJS.

Breaking / behavior changes:

- `Tooltip` now positions its bubble with floating-ui via the `Floating` component. The `@popperjs/core` and `react-popper` peer dependencies (and the `@khanacademy/wonder-blocks-modal` dependency) have been removed.
- The `TooltipPopper` and `TooltipTail` components and the `PopperElementProps` type are no longer exported. They only existed to support PopperJS-based positioning.
- The bubble chrome (background, border, shadow) and the tail are now rendered by `Floating`, so the tail's markup, size and styling match `Popover`'s.
- The tooltip is positioned with floating-ui's `fixed` strategy and hidden (with `Floating`'s `hidden` class) when its anchor scrolls out of view.
- `autoUpdate` is deprecated and now a no-op: the tooltip always keeps its position in sync with the anchor (floating-ui's `autoUpdate`).
- `viewportPadding` is now applied as the padding of floating-ui's `shift` middleware (prop name unchanged).
- An uncontrolled tooltip stays open while the pointer is over the bubble, its border, its tail, or the gap between the bubble and the anchor. A controlled tooltip (`opened`) only follows `opened`: hovering the bubble doesn't keep it open, and the gap between the bubble and the anchor doesn't catch pointer events.
- `role="tooltip"` and the id that the anchor's `aria-describedby` points at are on `Floating`'s root element (the whole bubble, including its padding, border and tail), so `closest('[role="tooltip"]')` returns the whole bubble. `Floating` adds that id to the anchor's own `aria-describedby` (through floating-ui's `useRole`) while the tooltip is open.
