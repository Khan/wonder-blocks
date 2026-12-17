---
"@khanacademy/eslint-plugin-wonder-blocks": minor
---

Add `prefer-announcer` lint rule to the `experimental` config. It flags live regions (`aria-live`, `role="alert"`, `role="status"` or `role="log"`) that are rendered conditionally, which mount with their content and often aren't announced, and suggests `announceMessage` from Wonder Blocks Announcer or keeping the live region rendered.
