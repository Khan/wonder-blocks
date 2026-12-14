---
"@khanacademy/wonder-blocks-layout": patch
---

`ScrollableView`: only apply `aria-label`/`aria-labelledby` while the view is focusable (its content overflows) or has a `role`. This stops a `Popover`'s name from being repeated on its content container when the content fits.
