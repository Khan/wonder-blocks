---
"@khanacademy/wonder-blocks-core": patch
---

Revert "processStyleList: use the style attribute for plain objects when no
Aphrodite stylesheet is present" (#3284). Plain style objects passed through
`style` are wrapped in a generated Aphrodite class again, instead of being
applied as a `style` attribute.
