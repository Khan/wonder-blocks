---
"@khanacademy/wonder-blocks-dropdown": minor
---

Position the dropdown menus (`SingleSelect`, `MultiSelect`, `ActionMenu` and `Combobox`) with `Floating` (floating-ui) instead of PopperJS. The menu now follows the opener when it moves (e.g. after a layout shift). `react-popper` and `@popperjs/core` are no longer peer dependencies. The `auto` placements in `ActionMenu`'s `alignment` are placed below the opener (or above it when there's no room).
