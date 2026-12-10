---
"@khanacademy/wonder-blocks-popover": patch
---

Put `role="dialog"`, its id and its labels on the floating element itself (so the dialog covers the whole popover, including its tail), and let `Floating` set the anchor's ARIA attributes. The anchor now also gets `aria-haspopup="dialog"`, and only gets `aria-controls` while the popover is open.
