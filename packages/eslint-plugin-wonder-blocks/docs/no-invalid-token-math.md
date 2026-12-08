# no-invalid-token-math

Disallow math on Wonder Blocks tokens, which are CSS variable strings.

## Rule Details

The theme tokens from `@khanacademy/wonder-blocks-tokens` (`sizing`, `border`,
`font`, `boxShadow`, `semanticColor` and `graphicsPalette`) are CSS custom
property strings like `var(--wb-sizing-size_080)`, not numbers. Treating them
as numbers produces invalid CSS, and the browser silently drops the style:

- `-sizing.size_080` is `NaN` (Aphrodite outputs `NaNpx`).
- `` `${sizing.size_040}px` `` is `var(--wb-sizing-size_040)px`.
- `sizing.size_040 + sizing.size_040` is `var(...)var(...)`.
- `sizing.size_080 * 2` is `NaN`.

This rule reports:

1. **Negation**, e.g. `-sizing.size_080`. Autofix:
   `` `calc(-1 * ${sizing.size_080})` ``.
2. **A unit after a token**, e.g. `` `${sizing.size_080}px` `` or
   `sizing.size_080 + "px"`. The token already includes its unit. Autofix:
   remove the unit.
3. **Math operators** (`+ - * / %`) on a token and another token or a number.
   When the result is a valid CSS length, autofix converts it to `calc()`, e.g.
   `sizing.size_080 * 2` becomes `` `calc(${sizing.size_080} * 2)` ``. There's
   no autofix when the conversion isn't safe, such as `sizing.size_080 + 2`
   (the number has no unit) or `sizing.size_080 * scale` (the rule can't tell
   what `scale` is).

TypeScript already reports `*`, `/` and `%` on a token, but not negation,
units or `+`, which are the most common mistakes.

String concatenation with `+` isn't reported, e.g.
`"1px solid " + semanticColor.core.border.neutral.default`.

The deprecated `spacing` tokens are plain numbers, so math on them isn't
reported. Migrate them to `sizing` and use `calc()` where math is needed.

The rule only reports tokens imported from `@khanacademy/wonder-blocks-tokens`
and doesn't need type information.

## Examples

### Incorrect

```tsx
import {sizing} from "@khanacademy/wonder-blocks-tokens";

const styles = StyleSheet.create({
    container: {
        marginBlock: -sizing.size_080,
        padding: `${sizing.size_040}px ${sizing.size_080}px`,
        width: sizing.size_080 * 2,
        height: sizing.size_160 + sizing.size_080,
    },
});
```

### Correct

```tsx
import {sizing} from "@khanacademy/wonder-blocks-tokens";

const styles = StyleSheet.create({
    container: {
        marginBlock: `calc(-1 * ${sizing.size_080})`,
        padding: `${sizing.size_040} ${sizing.size_080}`,
        width: `calc(${sizing.size_080} * 2)`,
        height: `calc(${sizing.size_160} + ${sizing.size_080})`,
    },
});
```
