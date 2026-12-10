# no-invalid-token-modifications

Disallow math, unit or hex suffixes and number conversion on Wonder Blocks tokens, which are CSS variable strings.

## Rule Details

The theme tokens from `@khanacademy/wonder-blocks-tokens` (`sizing`, `border`,
`font`, `boxShadow`, `semanticColor` and `graphicsPalette`) are CSS custom
property strings like `var(--wb-sizing-size_080)`, not numbers. Treating them
as numbers produces invalid CSS, and the browser silently drops the style:

- `-sizing.size_080` is `NaN` (Aphrodite outputs `NaNpx`).
- `` `${sizing.size_040}px` `` is `var(--wb-sizing-size_040)px`.
- `sizing.size_040 + sizing.size_040` is `var(...)var(...)`.
- `sizing.size_080 * 2` and `Number(sizing.size_080)` are `NaN`.
- `` `${semanticColor.core.border.neutral.default}80` `` is `var(...)80`, not a
  translucent color.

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
4. **A hex alpha after a color token**, e.g.
   `` `${semanticColor.core.border.neutral.default}80` ``. Color tokens aren't
   hex values. Use `color-mix()` to change a color's opacity, e.g.
   `` `color-mix(in srgb, ${semanticColor.core.border.neutral.default} 50%, transparent)` ``.
   No autofix.
5. **Converting a token to a number** with `Number()`, `parseInt()` or
   `parseFloat()`, which returns `NaN`. Use `calc()` for math instead. No
   autofix.

TypeScript already reports `-`, `*`, `/` and `%` between a token and a
number, but not negation, units, `+` or number conversion, which are the most
common mistakes.

String concatenation with `+` isn't reported, e.g.
`"1px solid " + semanticColor.core.border.neutral.default`.

The deprecated `spacing` tokens are plain numbers, so math on them isn't
reported. Migrate them to `sizing` and use `calc()` where math is needed.

The rule only reports tokens imported from `@khanacademy/wonder-blocks-tokens`
and doesn't need type information.

## Examples

### Incorrect

```tsx
import {semanticColor, sizing} from "@khanacademy/wonder-blocks-tokens";

const styles = StyleSheet.create({
    container: {
        marginBlock: -sizing.size_080,
        padding: `${sizing.size_040}px ${sizing.size_080}px`,
        width: sizing.size_080 * 2,
        height: sizing.size_160 + sizing.size_080,
        minWidth: Number(sizing.size_080) * 2,
        borderColor: `${semanticColor.core.border.neutral.default}80`,
    },
});
```

### Correct

```tsx
import {semanticColor, sizing} from "@khanacademy/wonder-blocks-tokens";

const styles = StyleSheet.create({
    container: {
        marginBlock: `calc(-1 * ${sizing.size_080})`,
        padding: `${sizing.size_040} ${sizing.size_080}`,
        width: `calc(${sizing.size_080} * 2)`,
        height: `calc(${sizing.size_160} + ${sizing.size_080})`,
        minWidth: `calc(${sizing.size_080} * 2)`,
        borderColor: `color-mix(in srgb, ${semanticColor.core.border.neutral.default} 50%, transparent)`,
    },
});
```
