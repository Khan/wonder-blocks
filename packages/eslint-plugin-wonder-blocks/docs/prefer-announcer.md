# prefer-announcer

Disallow hand-made live regions (`aria-live`, `role="alert"`, `role="status"`
or `role="log"`) in favor of `announceMessage` from Wonder Blocks Announcer.

## Rule Details

This rule flags elements that are made into live regions with `aria-live`, or
with `role="alert"`, `role="status"` or `role="log"`. Hand-made live regions
behave inconsistently across screen readers. For example, a live region that
mounts at the same time as its content is often not announced at all.

`announceMessage` from `@khanacademy/wonder-blocks-announcer` handles this for
you:

- **Reliable announcements**: messages go to live regions that are already in
  the page, so screen readers announce them
- **Timing**: messages are debounced, and the first one is delayed to work
  around Safari/VoiceOver timing issues
- **Modals**: when a Wonder Blocks modal is open, messages are announced from
  inside the modal so screen readers can hear them

The rule checks every element, including Wonder Blocks components like `View`
and `BodyText` that pass these attributes through to the DOM.

These are not flagged:

- `aria-live="off"`, since it isn't a live region
- Other roles, like `role="region"`
- Dynamic values (for example `role={role}`), since they can't be known
- Attributes with spread props (for example `{...props}`) after them, since
  the spread might override them

### Examples of **incorrect** code

```tsx
<div aria-live="polite">{statusMessage}</div>
```

```tsx
<View role="alert">{errorMessage}</View>
```

```tsx
<div role="status">Saved</div>
```

### Examples of **correct** code

Call `announceMessage` when something changes that screen reader users need
to hear about:

```tsx
import {announceMessage} from "@khanacademy/wonder-blocks-announcer";

const handleSave = async () => {
    await save();
    announceMessage({message: "Saved"});
};
```

Use `level: "assertive"` for urgent messages, like errors, that should
interrupt the screen reader:

```tsx
announceMessage({message: "Couldn't save. Try again.", level: "assertive"});
```

For a form field's error message, use `LabeledField`'s `errorMessage` prop,
which already announces the error:

```tsx
import {LabeledField} from "@khanacademy/wonder-blocks-labeled-field";
import {TextField} from "@khanacademy/wonder-blocks-form";

<LabeledField
    label="Email"
    errorMessage={errorMessage}
    field={<TextField value={email} onChange={setEmail} />}
/>
```
