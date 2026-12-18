# no-raw-label

Disallow raw `<label>` elements, `addStyle("label")` components and
`tag="label"` in favor of Wonder Blocks `LabeledField`.

## Rule Details

Hand-made labels usually only connect the label text to the field. They miss
what `LabeledField` from `@khanacademy/wonder-blocks-labeled-field` provides:

- **Accessible names and descriptions**: the label, description and error
  message are all connected to the field (`aria-describedby`,
  `aria-invalid`), with ids generated for you
- **Error announcements**: error messages are rendered in a way screen
  readers announce
- **Consistent layout and styling**: spacing, typography and the required
  indicator match the rest of Wonder Blocks

This rule flags:

- Raw `<label>` elements
- Components created with `addStyle("label")`
- Any element with `tag="label"`, such as `<View tag="label">` or
  `<BodyText tag="label">`

`Checkbox` and `Choice` don't need `LabeledField`. Use their own `label` prop
instead.

`Switch` has no `label` prop. Wrap it in `LabeledField`, or give it an
`aria-label`. The inline pattern of `<BodyText tag="label">` next to a
`Switch` is flagged too, so disable the rule on that line if you need it.

Dynamic tags (`tag={tag}`) and tags followed by spread props aren't flagged,
since the final value can't be known.

### Examples of **incorrect** code

A raw `<label>` linked to a field with `htmlFor`:

```tsx
<label htmlFor="name">Name</label>
<TextField id="name" value={name} onChange={setName} />
```

A raw `<label>` wrapping its field:

```tsx
<label>
    <input type="checkbox" /> Remember me
</label>
```

A component created with `addStyle("label")`:

```tsx
import {addStyle} from "@khanacademy/wonder-blocks-core";

const StyledLabel = addStyle("label");

function MyComponent() {
    return <StyledLabel htmlFor="name">Name</StyledLabel>;
}
```

A Wonder Blocks component rendered as a label with `tag="label"`:

```tsx
<BodyText tag="label" htmlFor="name">
    Name
</BodyText>
```

### Examples of **correct** code

`LabeledField` wrapping the field:

```tsx
import {LabeledField} from "@khanacademy/wonder-blocks-labeled-field";
import {TextField} from "@khanacademy/wonder-blocks-form";

<LabeledField
    label="Name"
    field={<TextField value={name} onChange={setName} />}
/>
```

`Checkbox` with its own `label` prop:

```tsx
import {Checkbox} from "@khanacademy/wonder-blocks-form";

<Checkbox label="Remember me" checked={checked} onChange={setChecked} />
```

## Further Reading

- [LabeledField](https://khan.github.io/wonder-blocks/?path=/docs/packages-labeledfield--docs)
