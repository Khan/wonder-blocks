# no-deprecated-wb-api

Disallow deprecated Wonder Blocks components and props.

## Rule Details

This rule reports deprecated Wonder Blocks APIs and says what to use instead.
It doesn't need type information, so it works where
`import/no-deprecated` isn't available (e.g. oxlint).

| API | Package | Replacement |
| --- | --- | --- |
| `Id` | `@khanacademy/wonder-blocks-core` | React's `useId` hook |
| `TextArea`'s `resizeType` prop | `@khanacademy/wonder-blocks-form` | the `autoResize` prop |
| `Popover`'s `autoUpdate` prop | `@khanacademy/wonder-blocks-popover` | remove it (no effect) |
| `Popover`'s `initialFocusDelay` prop | `@khanacademy/wonder-blocks-popover` | remove it (no effect) |

These APIs are only reported with the [`experimental`](#experimental) option:

| API | Package | Replacement |
| --- | --- | --- |
| `Strut` | `@khanacademy/wonder-blocks-layout` | the CSS `gap` property on a parent with a flex layout |
| `Spring` | `@khanacademy/wonder-blocks-layout` | CSS flexbox or grid properties on the parent |
| `LabeledTextField` | `@khanacademy/wonder-blocks-form` | `LabeledField` with `TextField` |
| `Text` | `@khanacademy/wonder-blocks-core` | `BodyText` or `Heading` from `@khanacademy/wonder-blocks-typography` |

Deprecated exports are reported where they're imported or re-exported, and
where they're used through a namespace import (e.g. `core.Id`). Deprecated
props are reported on JSX elements of the component, including aliased and
namespace imports.

Autofix removes props that no longer have any effect.

To deprecate another API, add an entry to `DEPRECATED_EXPORTS` or
`DEPRECATED_PROPS` in the rule's source. Mark it `experimental: true` to
only report it with the `experimental` option.

## Options

```ts
{
    experimental?: boolean  // default: false
}
```

### `experimental`

Also reports a wider set of deprecated components and props that haven't been
addressed across frontend yet. The `experimental` config turns this on:

```js
rules: {
    "@khanacademy/wonder-blocks/no-deprecated-wb-api": [
        "error",
        {experimental: true},
    ],
}
```

## Examples

### Incorrect

```tsx
import {Id} from "@khanacademy/wonder-blocks-core";

<Id>{(id) => <input id={id} />}</Id>;
```

```tsx
import {TextArea} from "@khanacademy/wonder-blocks-form";

<TextArea value={value} onChange={setValue} resizeType="vertical" />;
```

```tsx
import {Popover} from "@khanacademy/wonder-blocks-popover";

<Popover content={content} autoUpdate={true} initialFocusDelay={0}>
    <Button>Open</Button>
</Popover>;
```

With `{experimental: true}`:

```tsx
import {StyleSheet} from "aphrodite";
import {Strut} from "@khanacademy/wonder-blocks-layout";

<View style={styles.actions}>
    <Button>Cancel</Button>
    <Strut size={sizing.size_080} />
    <Button>Save</Button>
</View>;

const styles = StyleSheet.create({
    actions: {
        flexDirection: "row",
    },
});
```

```tsx
import {LabeledTextField} from "@khanacademy/wonder-blocks-form";

<LabeledTextField label="Name" value={value} onChange={setValue} />;
```

### Correct

```tsx
import * as React from "react";

const id = React.useId();
<input id={id} />;
```

```tsx
<TextArea value={value} onChange={setValue} autoResize={true} />;
```

```tsx
<Popover content={content}>
    <Button>Open</Button>
</Popover>;
```

With `{experimental: true}`:

```tsx
import {StyleSheet} from "aphrodite";

<View style={styles.actions}>
    <Button>Cancel</Button>
    <Button>Save</Button>
</View>;

const styles = StyleSheet.create({
    actions: {
        flexDirection: "row",
        gap: sizing.size_080,
    },
});
```

```tsx
import {TextField} from "@khanacademy/wonder-blocks-form";
import {LabeledField} from "@khanacademy/wonder-blocks-labeled-field";

<LabeledField
    label="Name"
    field={<TextField value={value} onChange={setValue} />}
/>;
```
