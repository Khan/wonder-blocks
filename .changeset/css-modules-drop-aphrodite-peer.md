---
"@khanacademy/wonder-blocks-button": patch
"@khanacademy/wonder-blocks-cell": patch
"@khanacademy/wonder-blocks-clickable": patch
"@khanacademy/wonder-blocks-dropdown": patch
"@khanacademy/wonder-blocks-icon": patch
"@khanacademy/wonder-blocks-icon-button": patch
"@khanacademy/wonder-blocks-layout": patch
---

Drop `aphrodite` from `peerDependencies`. These packages no longer import it
since their move to CSS Modules. Aphrodite styles passed through `style` props
still work: `@khanacademy/wonder-blocks-core`, which processes them, keeps
`aphrodite` as a peer dependency.
