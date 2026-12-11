---
"@khanacademy/wonder-blocks-floating": minor
---

Add `id`, `role`, `aria-label`, `aria-labelledby` and `aria-describedby` props, applied to the floating element (the root element that renders the background, border and arrow). Setting `role` also wires up the reference element's ARIA attributes with floating-ui's `useRole` (`aria-describedby` for tooltips; `aria-haspopup`, `aria-expanded` and `aria-controls` for dialogs), kept in sync with the floating element's id and open state.
