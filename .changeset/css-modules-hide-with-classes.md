---
"@khanacademy/wonder-blocks-floating": patch
"@khanacademy/wonder-blocks-tooltip": patch
---

Hide `Floating` (while its reference element is out of view) and `Tooltip`'s bubble (until it's positioned) with a CSS class instead of an inline `visibility` style. Since plain style objects now render as the `style` attribute, the inline style made content inaccessible to Testing Library queries in consumer tests: jsdom has no layout, so floating-ui always reports the reference element as hidden there.
