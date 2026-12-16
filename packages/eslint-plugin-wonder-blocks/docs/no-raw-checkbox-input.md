# no-raw-checkbox-input

Disallow raw `<input type="checkbox">` elements and `addStyle("input")`
checkboxes in favor of Wonder Blocks `Checkbox` and `CheckboxGroup`.

## Rule Details

This rule flags raw HTML `<input type="checkbox">` elements, and components
created via `addStyle("input")` that are given `type="checkbox"`. Raw
checkboxes skip the behavior that Wonder Blocks components provide:

- **Labels**: a clickable `label` and `description` that are associated with
  the checkbox
- **Focus styles**: correct `:focus-visible` rings that meet WCAG contrast
  requirements across themes
- **States**: consistent checked, indeterminate, disabled and error styles
- **Theme support**: colors that adapt to themes and dark mode via
  `semanticColor` tokens

Use `Checkbox` for a single checkbox, and `CheckboxGroup` with `Choice`
options for a group of related checkboxes.

These inputs are not flagged in this rule:

- Checkboxes with `role="switch"`, which are switches
- Inputs with a dynamic `type` or `role` (for example `type={inputType}`),
  since they can't be known
- Inputs with spread props (for example `{...props}`) after the `type`, since
  the spread might set the type

### Examples of **incorrect** code

```tsx
<input
    type="checkbox"
    checked={checked}
    onChange={(e) => setChecked(e.target.checked)}
/>
```

```tsx
const StyledInput = addStyle("input");

function MyComponent() {
    return <StyledInput type="checkbox" />;
}
```

### Examples of **correct** code

Use `Checkbox` for a single checkbox. Its `label` is clickable and associated
with the checkbox:

```tsx
import {Checkbox} from "@khanacademy/wonder-blocks-form";

<Checkbox label="Remember me" checked={checked} onChange={setChecked} />
```

Use `CheckboxGroup` with a `Choice` for each option when people can pick more
than one option from a group. It labels the group with a `fieldset` and
`legend`:

```tsx
import {CheckboxGroup, Choice} from "@khanacademy/wonder-blocks-form";

<CheckboxGroup
    groupName="fruits"
    label="Fruits"
    selectedValues={selectedValues}
    onChange={setSelectedValues}
>
    <Choice label="Apple" value="apple" />
    <Choice label="Banana" value="banana" />
</CheckboxGroup>
```
