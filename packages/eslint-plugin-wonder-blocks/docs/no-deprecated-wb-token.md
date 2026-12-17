# no-deprecated-wb-token

Disallow deprecated Wonder Blocks tokens.

## Rule Details

This rule reports deprecated tokens from `@khanacademy/wonder-blocks-tokens`
and says what to use instead. It doesn't need type information, so it works
where `import/no-deprecated` isn't available (e.g. oxlint).

| Token | Replacement |
| --- | --- |
| `color` | `semanticColor` tokens |
| `spacing` | `sizing` tokens |
| `semanticColor.status` | `semanticColor.feedback` tokens |

Deprecated exports are reported where they're imported or re-exported, and
where they're used through a namespace import (e.g. `tokens.spacing`).
Deprecated `semanticColor` groups are reported where they're accessed or
destructured, including through aliased and namespace imports.

To deprecate another token, add an entry to `DEPRECATED_EXPORTS` or
`DEPRECATED_PATHS` in the rule's source.

## Examples

### Incorrect

Using the deprecated `color` tokens:

```tsx
import {StyleSheet} from "aphrodite";
import {color} from "@khanacademy/wonder-blocks-tokens";

const styles = StyleSheet.create({
    card: {
        color: color.offBlack,
    },
});
```

Using the deprecated `spacing` tokens:

```tsx
import {StyleSheet} from "aphrodite";
import {spacing} from "@khanacademy/wonder-blocks-tokens";

const styles = StyleSheet.create({
    card: {
        padding: spacing.medium_16,
    },
});
```

Using the deprecated `semanticColor.status` tokens. `semanticColor` itself
isn't deprecated, only its `status` group:

```tsx
import {StyleSheet} from "aphrodite";
import {semanticColor} from "@khanacademy/wonder-blocks-tokens";

const styles = StyleSheet.create({
    error: {
        backgroundColor: semanticColor.status.critical.background,
    },
});
```

### Correct

Use `semanticColor` tokens instead of `color` for colors:

```tsx
import {StyleSheet} from "aphrodite";
import {semanticColor} from "@khanacademy/wonder-blocks-tokens";

const styles = StyleSheet.create({
    card: {
        color: semanticColor.core.foreground.neutral.strong,
    },
});
```

Use `sizing` tokens instead of `spacing` for spacing:

```tsx
import {StyleSheet} from "aphrodite";
import {sizing} from "@khanacademy/wonder-blocks-tokens";

const styles = StyleSheet.create({
    card: {
        padding: sizing.size_160,
    },
});
```

Use `semanticColor.feedback` tokens instead of `semanticColor.status` for
status colors like errors and warnings:

```tsx
import {StyleSheet} from "aphrodite";
import {semanticColor} from "@khanacademy/wonder-blocks-tokens";

const styles = StyleSheet.create({
    error: {
        backgroundColor: semanticColor.feedback.critical.subtle.background,
    },
});
```
