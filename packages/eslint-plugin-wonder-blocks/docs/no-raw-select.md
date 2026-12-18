# no-raw-select

Disallow raw `<select>` elements and `addStyle("select")` components in favor
of Wonder Blocks `SingleSelect` and `MultiSelect`.

## Rule Details

This rule flags raw HTML `<select>` elements and components created via
`addStyle("select")`. The message suggests `MultiSelect` when the element has
a `multiple` attribute, and `SingleSelect` otherwise.

Raw selects skip the behavior that Wonder Blocks `SingleSelect` and
`MultiSelect` provide:

- **Focus styles**: correct `:focus-visible` rings that meet WCAG contrast
  requirements across themes
- **Keyboard navigation**: arrow keys and type-ahead to move between options
- **Filtering**: `isFilterable` to search long lists of options
- **States**: consistent disabled, error and validation styles
- **Theme support**: colors that adapt to themes and dark mode via
  `semanticColor` tokens

Wrap the select in `LabeledField` to give it a visible label, description
and error message.

### Examples of **incorrect** code

```tsx
<select value={fruit} onChange={(e) => setFruit(e.target.value)}>
    <option value="pear">Pear</option>
    <option value="mango">Mango</option>
</select>
```

```tsx
<select multiple value={fruits} onChange={handleChange}>
    <option value="pear">Pear</option>
    <option value="mango">Mango</option>
</select>
```

```tsx
const StyledSelect = addStyle("select");

function MyComponent() {
    return <StyledSelect />;
}
```

### Examples of **correct** code

Use `SingleSelect` wrapped in `LabeledField` to choose one option:

```tsx
import {OptionItem, SingleSelect} from "@khanacademy/wonder-blocks-dropdown";
import {LabeledField} from "@khanacademy/wonder-blocks-labeled-field";

<LabeledField
    label="Fruit"
    field={
        <SingleSelect
            placeholder="Choose a fruit"
            selectedValue={fruit}
            onChange={setFruit}
        >
            <OptionItem label="Pear" value="pear" />
            <OptionItem label="Mango" value="mango" />
        </SingleSelect>
    }
/>
```

Use `MultiSelect` wrapped in `LabeledField` to choose more than one option:

```tsx
import {MultiSelect, OptionItem} from "@khanacademy/wonder-blocks-dropdown";
import {LabeledField} from "@khanacademy/wonder-blocks-labeled-field";

<LabeledField
    label="Fruits"
    field={
        <MultiSelect selectedValues={fruits} onChange={setFruits}>
            <OptionItem label="Pear" value="pear" />
            <OptionItem label="Mango" value="mango" />
        </MultiSelect>
    }
/>
```
