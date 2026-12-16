# no-raw-radio-input

Disallow raw `<input type="radio">` elements and `addStyle("input")` radios in
favor of Wonder Blocks `RadioGroup`.

## Rule Details

This rule flags raw HTML `<input type="radio">` elements, and components
created via `addStyle("input")` that are given `type="radio"`. Raw radio
buttons skip the behavior that Wonder Blocks `RadioGroup` provides:

- **Labels**: a `fieldset` and `legend` for the group's `label`, plus a
  clickable `label` and `description` for each option
- **Focus styles**: correct `:focus-visible` rings that meet WCAG contrast
  requirements across themes
- **States**: consistent checked, disabled and error styles, with an error
  message for the group
- **Theme support**: colors that adapt to themes and dark mode via
  `semanticColor` tokens

Use `RadioGroup` with a `Choice` for each option.

These inputs are not flagged in this rule:

- Inputs with a dynamic `type` (for example `type={inputType}`), since the
  type can't be known
- Inputs with spread props (for example `{...props}`) after the `type`, since
  the spread might set the type

### Examples of **incorrect** code

```tsx
<label>
    <input
        type="radio"
        name="size"
        value="small"
        checked={size === "small"}
        onChange={(e) => setSize(e.target.value)}
    />
    Small
</label>
```

```tsx
const StyledInput = addStyle("input");

function MyComponent() {
    return <StyledInput type="radio" name="size" value="small" />;
}
```

### Examples of **correct** code

Use `RadioGroup` with a `Choice` for each option when people pick one option
from a group. It labels the group with a `fieldset` and `legend`, and gives
each option a clickable `label`:

```tsx
import {Choice, RadioGroup} from "@khanacademy/wonder-blocks-form";

<RadioGroup
    groupName="size"
    label="Size"
    selectedValue={size}
    onChange={setSize}
>
    <Choice label="Small" value="small" />
    <Choice label="Large" value="large" />
</RadioGroup>
```
