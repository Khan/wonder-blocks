---
"@khanacademy/wonder-blocks-tooltip": major
---

Refactor `Tooltip` to use the `wonder-blocks-floating` package (floating-ui) instead of PopperJS.

Breaking / behavior changes:

- `Tooltip` now positions its bubble with floating-ui via the `Floating` component. The `@popperjs/core` and `react-popper` peer dependencies (and the `@khanacademy/wonder-blocks-modal` dependency) have been removed.
- The `TooltipPopper` and `TooltipTail` components and the `PopperElementProps` type are no longer exported. They only existed to support PopperJS-based positioning.
- The bubble chrome (background, border, shadow) and the tail are now rendered by `Floating`, so the tail's markup, size and styling match `Popover`'s.
- The tooltip is positioned with floating-ui's `fixed` strategy and hidden (`visibility: hidden`) when its anchor scrolls out of view.
- `autoUpdate` is deprecated and now a no-op: the tooltip always keeps its position in sync with the anchor (floating-ui's `autoUpdate`).
- `viewportPadding` is now applied as the padding of floating-ui's `shift` middleware (prop name unchanged).
- An uncontrolled tooltip stays open while the pointer is over the bubble, its border, its tail, or the gap between the bubble and the anchor. A controlled tooltip (`opened`) only follows `opened`: hovering the bubble doesn't keep it open, and the gap between the bubble and the anchor doesn't catch pointer events.
- Tests that render an open tooltip in jsdom may need changes, but only if the test setup inlines or injects Aphrodite styles (e.g. `SNAPSHOT_INLINE_APHRODITE`). jsdom reports zero-size rects, so floating-ui considers the anchor hidden and gives the tooltip `visibility: hidden`, which Testing Library treats as inaccessible. Stub element sizes: `Element.prototype.getBoundingClientRect` and `document.documentElement.clientWidth`/`clientHeight` (e.g. with `jest.spyOn`). Querying with `{hidden: true}` only helps a bare `getByRole("tooltip")`: queries by `name` or `description` still fail, because accessible names skip elements hidden with `visibility: hidden`.
