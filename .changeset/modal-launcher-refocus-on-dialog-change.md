---
"@khanacademy/wonder-blocks-modal": patch
---

ModalLauncher: Move focus into the new dialog when the dialog's component type or `key` changes while the modal is open (e.g. in a multi-step flow), unless the new dialog already focused an element itself (e.g. with `autoFocus`). Steps that use the same dialog component should each have a different `key`.
