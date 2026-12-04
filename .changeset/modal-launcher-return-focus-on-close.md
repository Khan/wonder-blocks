---
"@khanacademy/wonder-blocks-modal": minor
---

ModalLauncher, DrawerLauncher: Return focus when a controlled modal is closed by setting `opened` to `false`, not only through `closeModal`, Escape or the backdrop. Focus is only returned if it was lost, so focus that moved into another modal or to an element the parent focused is left alone
