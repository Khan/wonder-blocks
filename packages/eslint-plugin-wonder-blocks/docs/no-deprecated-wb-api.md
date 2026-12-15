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

Deprecated exports are reported where they're imported or re-exported, and
where they're used through a namespace import (e.g. `core.Id`). Deprecated
props are reported on JSX elements of the component, including aliased and
namespace imports.

Autofix removes props that no longer have any effect.

To deprecate another API, add an entry to `DEPRECATED_EXPORTS` or
`DEPRECATED_PROPS` in the rule's source.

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
