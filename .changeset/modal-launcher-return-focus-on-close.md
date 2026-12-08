---
"@khanacademy/wonder-blocks-modal": patch
---

ModalLauncher, DrawerLauncher: Return focus when a controlled modal is closed by setting `opened` to `false`, not only through `closeModal`, Escape or the backdrop. Focus is only returned if it was lost, so focus that already moved to another element is left alone

DrawerLauncher: Also return focus to the element that opened the drawer when it mounts with `opened` set to `true`
