---
"@khanacademy/wonder-blocks-core": patch
---

Don't put a style object in the `style` attribute when it mixes a CSS shorthand
with one of its longhands (for example `padding` with `paddingTop`, or `border`
with `borderColor`). React updates `style` properties one at a time, so on
rerender it could apply the wrong value and logged "Updating a style property
during rerender … when a conflicting property is set". These objects now go
into a generated class, as they did before the `style` attribute was used for
plain objects. The check covers the common shorthands: margin, padding, border
and its side and property variants, borderRadius, outline, gap, flex, flexFlow,
background, font, overflow, textDecoration and transition.
