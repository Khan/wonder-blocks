# no-raw-switch

Disallow raw `<input type="checkbox" role="switch">` elements and
`addStyle("input")` switches in favor of Wonder Blocks `Switch`.

## Rule Details

This rule flags raw HTML `<input type="checkbox" role="switch">` elements, and
components created via `addStyle("input")` that are given
`type="checkbox"` and `role="switch"`. Raw switches skip the behavior that
Wonder Blocks `Switch` provides:

- **On/off styles**: a track and thumb that show the on and off states, with
  an optional icon in the thumb
- **Focus styles**: correct `:focus-visible` rings that meet WCAG contrast
  requirements across themes
- **States**: consistent disabled styles
- **Theme support**: colors that adapt to themes and dark mode via
  `semanticColor` tokens

Give `Switch` an accessible name with `aria-label` or `aria-labelledby`.

These inputs are not flagged in this rule:

- Checkboxes without `role="switch"`
- Elements other than `<input>` (for example `<button role="switch">`), since
  this rule only covers inputs for now
- Inputs with a dynamic `type` or `role` (for example `role={role}`), since
  they can't be known
- Inputs with spread props (for example `{...props}`) after the `type` or
  `role`, since the spread might set them

### Examples of **incorrect** code

```tsx
<input type="checkbox" role="switch" />
```

```tsx
const StyledInput = addStyle("input");

function MyComponent() {
    return <StyledInput type="checkbox" role="switch" />;
}
```

### Examples of **correct** code

Use `Switch` for a setting that turns on or off right away. Give it an
accessible name with `aria-label`, or with `aria-labelledby` when there's a
visible label:

```tsx
import Switch from "@khanacademy/wonder-blocks-switch";

<Switch aria-label="Dark mode" checked={darkMode} onChange={setDarkMode} />
```
