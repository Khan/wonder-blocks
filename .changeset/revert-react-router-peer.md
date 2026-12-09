---
"@khanacademy/wonder-blocks-button": patch
"@khanacademy/wonder-blocks-clickable": patch
"@khanacademy/wonder-blocks-core": patch
"@khanacademy/wonder-blocks-dropdown": patch
"@khanacademy/wonder-blocks-icon-button": patch
"@khanacademy/wonder-blocks-link": patch
---

Restore the `react-router` peer dependency to `5.3.4`. The previous release declared `7.18.5` by mistake, which doesn't match the `react-router-dom` `5.3.4` peer and gives consumers an unmet peer warning on install.
