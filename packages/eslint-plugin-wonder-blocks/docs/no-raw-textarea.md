# no-raw-textarea

Disallow raw `<textarea>` elements and `addStyle("textarea")` components in
favor of Wonder Blocks `TextArea`.

## Rule Details

This rule flags raw HTML `<textarea>` elements and components created via
`addStyle("textarea")`. Raw textareas skip the behavior that Wonder Blocks
`TextArea` provides:

- **Focus styles**: correct `:focus-visible` rings that meet WCAG contrast
  requirements across themes
- **Validation**: `validate`, `onValidate`, `instantValidation` and
  `required` for showing error messages
- **States**: consistent disabled (focusable `aria-disabled`), read-only and
  error styles
- **Auto-resizing**: `autoResize` and `maxRows` to grow with the content
- **Theme support**: colors that adapt to themes and dark mode via
  `semanticColor` tokens

Wrap `TextArea` in `LabeledField` to give it a visible label, description
and error message.

### Examples of **incorrect** code

```tsx
<textarea value={notes} onChange={(e) => setNotes(e.target.value)} />
```

```tsx
const StyledTextarea = addStyle("textarea");

function MyComponent() {
    return <StyledTextarea rows={4} />;
}
```

### Examples of **correct** code

Use `TextArea` wrapped in `LabeledField` for a multi-line text input with a
visible label:

```tsx
import {TextArea} from "@khanacademy/wonder-blocks-form";
import {LabeledField} from "@khanacademy/wonder-blocks-labeled-field";

<LabeledField
    label="Notes"
    field={<TextArea value={notes} onChange={setNotes} />}
/>
```

Use `autoResize` with `maxRows` to grow the `TextArea` with its content, up to a
maximum number of rows:

```tsx
import {TextArea} from "@khanacademy/wonder-blocks-form";

<TextArea value={notes} onChange={setNotes} autoResize={true} maxRows={8} />
```
