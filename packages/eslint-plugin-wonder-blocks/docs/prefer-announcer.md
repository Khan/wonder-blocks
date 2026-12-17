# prefer-announcer

Disallow conditionally rendered live regions (`aria-live`, `role="alert"`,
`role="status"` or `role="log"`), which mount with their content and often
aren't announced. Use `announceMessage` from Wonder Blocks Announcer, or keep
the live region rendered.

## Rule Details

Screen readers watch live regions for changes. A live region has to be in the
page before its content changes for the change to be announced. When a live
region is rendered conditionally, it mounts at the same time as its content,
so screen readers often don't announce it at all.

This rule flags live regions that are rendered conditionally in the same
expression:

- On the right side of `&&`, `||` or `??`
- In either branch of a ternary (`? :`)
- Returned from a `.map(...)` callback
- Nested inside an element that's rendered in one of these ways

A live region is an element with `aria-live` (other than `"off"`), or with
`role="alert"`, `role="status"` or `role="log"`. The rule checks every element,
including Wonder Blocks components like `View` and `BodyText` that pass these
attributes through to the DOM.

There are two ways to fix it:

- **Keep the live region rendered** and change only its content, for example
  a wrapper around a conditional error message
- **Use `announceMessage`** from `@khanacademy/wonder-blocks-announcer`. It
  sends messages to live regions that are always in the page, debounces them,
  works around Safari/VoiceOver timing issues, and announces from inside Wonder
  Blocks modals

These are not flagged:

- Live regions that are always rendered, even if their content is conditional
- `aria-live="off"`, which turns announcements off, including for live region
  roles (for example a chat log with `role="log" aria-live="off"`)
- Other roles, like `role="region"`
- Dynamic values (for example `role={role}`), since they can't be known
- Attributes with spread props (for example `{...props}`) after them, since
  the spread might override them

This rule can't see every case where a live region mounts with its content.
For example, it doesn't follow early returns
(`if (error) return <View role="alert">...`) or components whose root is a
live region, like an `ErrorMessage` component that's rendered conditionally.

### Examples of **incorrect** code

```tsx
{error && <View role="alert">{error}</View>}
```

```tsx
{isLoading ? <div role="status">Loading…</div> : <Results />}
```

```tsx
{items.map((item) => (
    <div key={item.id} aria-live="polite">
        {item.message}
    </div>
))}
```

### Examples of **correct** code

Keep the live region rendered, and change only what's inside it:

```tsx
<View aria-live="polite">
    {error && <BodyText>{error}</BodyText>}
</View>
```

```tsx
<View role="status">{count} results</View>
```

Or call `announceMessage` when something changes that screen reader users need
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
