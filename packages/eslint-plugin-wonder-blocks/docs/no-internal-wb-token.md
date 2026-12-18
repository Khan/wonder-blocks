# no-internal-wb-token

Disallow Wonder Blocks tokens that are meant for Wonder Blocks components only.

## Rule Details

Some tokens in `@khanacademy/wonder-blocks-tokens` aren't deprecated, but are
meant for Wonder Blocks components only. Wonder Blocks components use them to
style themselves, so code outside Wonder Blocks should use the component
instead of rebuilding its styles with these tokens.

This rule reports these tokens and says what to use instead. It doesn't need
type information, so it works where type-aware rules aren't available (e.g.
oxlint).

| Token | Use instead |
| --- | --- |
| `semanticColor.action` | A Wonder Blocks component (e.g. `Button`, `IconButton` or `Link`), or `semanticColor.core` tokens |

Internal tokens are reported where they're accessed or destructured,
including through aliased and namespace imports. Type-only uses (e.g.
`keyof typeof semanticColor.action`) aren't reported.

The Wonder Blocks repo doesn't use this rule, since its components are where
these tokens belong.

To mark another group of tokens as internal, add an entry to `INTERNAL_PATHS`
in the rule's source.

## Examples

### Incorrect

Rebuilding a button's styles with `semanticColor.action` tokens:

```tsx
import {StyleSheet} from "aphrodite";
import {semanticColor} from "@khanacademy/wonder-blocks-tokens";

const styles = StyleSheet.create({
    customButton: {
        backgroundColor:
            semanticColor.action.primary.progressive.default.background,
        color: semanticColor.action.primary.progressive.default.foreground,
    },
});
```

### Correct

Use the Wonder Blocks component:

```tsx
import * as React from "react";
import Button from "@khanacademy/wonder-blocks-button";

function SaveButton() {
    return <Button onClick={() => {}}>Save</Button>;
}
```

If no Wonder Blocks component fits, use `semanticColor.core` tokens:

```tsx
import {StyleSheet} from "aphrodite";
import {semanticColor} from "@khanacademy/wonder-blocks-tokens";

const styles = StyleSheet.create({
    highlight: {
        backgroundColor: semanticColor.core.background.instructive.default,
        color: semanticColor.core.foreground.knockout.default,
    },
});
```
