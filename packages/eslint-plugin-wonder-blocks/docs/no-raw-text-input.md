# no-raw-text-input

Disallow raw text `<input>` elements and `addStyle("input")` components in
favor of Wonder Blocks `TextField`.

## Rule Details

This rule flags raw HTML `<input>` elements, and components created via
`addStyle("input")`, when they are text inputs that `TextField` can replace:

- no `type` (the browser default, `text`)
- `type="text"`
- `type="password"`
- `type="email"`
- `type="tel"`
- `type="number"`

Raw text inputs skip the behavior that Wonder Blocks `TextField` provides:

- **Focus styles**: correct `:focus-visible` rings that meet WCAG contrast
  requirements across themes
- **Validation**: `validate`, `onValidate` and `instantValidation` for
  showing error messages
- **States**: consistent disabled (focusable `aria-disabled`), read-only and
  error styles
- **Theme support**: colors that adapt to themes and dark mode via
  `semanticColor` tokens

Wrap `TextField` in `LabeledField` to give it a visible label, description
and error message.

These inputs are not flagged in this rule:

- Types that other Wonder Blocks components or rules cover, such as `search`,
  `checkbox` and `radio`
- Types that Wonder Blocks has no component for, such as `hidden`, `file`,
  `range`, `color`, `url` and date/time types
- Inputs with a dynamic `type` (for example `type={inputType}`), since the
  type can't be known
- Inputs with spread props (for example `{...props}`) after the `type`, or
  without a `type`, since the spread might set the type

### Examples of **incorrect** code

```tsx
<input value={name} onChange={(e) => setName(e.target.value)} />
```

```tsx
<input type="email" value={email} onChange={handleChange} />
```

```tsx
const StyledInput = addStyle("input");

function MyComponent() {
    return <StyledInput type="password" />;
}
```

### Examples of **correct** code

Use `TextField` wrapped in `LabeledField` for a text input with a visible label:

```tsx
import {TextField} from "@khanacademy/wonder-blocks-form";
import {LabeledField} from "@khanacademy/wonder-blocks-labeled-field";

<LabeledField
    label="Name"
    field={<TextField value={name} onChange={setName} />}
/>
```

Set `type` on `TextField` for other text input types, such as `email`:

```tsx
import {TextField} from "@khanacademy/wonder-blocks-form";
import {LabeledField} from "@khanacademy/wonder-blocks-labeled-field";

<LabeledField
    label="Email"
    field={<TextField type="email" value={email} onChange={setEmail} />}
/>
```

Input types that `TextField` doesn't replace are allowed. For example, hidden
fields:

```tsx
<input type="hidden" name="hiddenField" value={value} />
```

And file inputs:

```tsx
<input type="file" accept="image/*" onChange={handleFileChange} />
```
