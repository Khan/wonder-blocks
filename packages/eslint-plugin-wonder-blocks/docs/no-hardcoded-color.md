# no-hardcoded-color

Warn about hardcoded color values in various formats to support theming and dark mode.

## Rule Details

This rule flags hardcoded color values in:

- Object literals, including Aphrodite `StyleSheet.create()` calls, inline
  JSX `style` and `styles` props, and config objects passed to other
  libraries (e.g. chart options)
- Array literals
- SVG presentation attributes used as JSX props (`fill`, `stroke`, `stopColor`, `floodColor`, `lightingColor`)
- The `color` prop on WB components such as `PhosphorIcon`

How a value in an object or array is checked depends on its key:

- **Color-like keys** (CSS color properties such as `backgroundColor`, plus
  any key ending in `color`, `colour` or `colors`, such as `chartColor`):
  every color format below is flagged, including named colors and colors
  inside shorthands like `"1px solid #fff"`. This also applies to the
  elements of an array under one of these keys.
- **Any other key, and array elements**: only values that are entirely a hex
  or functional color (e.g. `"#FEBFB1"`, `"rgba(0, 0, 0, 0.5)"`) are flagged.
  Named colors are not, since words like `"green"` or `"tan"` are common
  non-color values.

Hardcoded colors prevent the UI from adapting to themes (including dark mode) and bypass the Wonder Blocks design system's semantic color layer.

Use semantic color tokens from `@khanacademy/wonder-blocks-tokens` instead, which resolve to the correct value for the active theme at runtime. See the [Semantic Color docs](https://khan.github.io/wonder-blocks/?path=/docs/foundations-using-color--docs) for available tokens.

Detected color formats:

- **Hex**: `#fff`, `#ffffff`, `#ffffffff`
- **RGB / RGBA**: `rgb(255, 0, 0)`, `rgba(0, 0, 0, 0.5)`
- **HSL / HSLA**: `hsl(120, 100%, 50%)`, `hsla(120, 100%, 50%, 0.3)`
- **HWB**: `hwb(194 0% 0%)`
- **CSS Color Level 4 functions**: `color()`, `lab()`, `lch()`, `oklab()`, `oklch()`
- **CSS named colors**: `red`, `blue`, `white`, `black`, `transparent`, etc.

The following CSS keywords are **not** flagged:

| Keyword | Why it's allowed |
|---|---|
| `currentColor` | Inherits the computed `color` value from the nearest ancestor. Valid when that ancestor already uses a `semanticColor` token, so the value participates in theming. |
| `inherit` | Inherits the property value from the parent element. |
| `initial` | Resets the property to its browser default. |
| `unset` | Resets the property as if no value had been set. |

> **Note:** `transparent` is flagged. Use `semanticColor.core.transparent` instead so the value participates in theming.

Examples of **incorrect** code:

```tsx
import {StyleSheet} from "aphrodite";

const styles = StyleSheet.create({
    root: {
        color: "#333333",
        backgroundColor: "rgba(0, 0, 0, 0.5)",
        borderColor: "red",
        backgroundImage: "linear-gradient(180deg, #b8bdc4 0%, #8b93a0 50%, #717883 100%)",
        boxShadow: "0 2px 4px rgba(0, 0, 0, 0.3)",
    },
});
```

```tsx
// Inline style
<div style={{color: "#fff", backgroundColor: "transparent"}} />
```

```tsx
// Style objects defined outside of StyleSheet.create
const styleObject = {
    backgroundColor: "white",
};
<div style={styleObject} />;
```

```tsx
// Config objects and arrays, including non-standard color keys
const chartOptions = {
    chartColor: "#5753FA",
    tooltip: {backgroundColor: "white"},
};
const pattern = {primary: "#FEBFB1", secondary: "#F8551A"};
const palette = ["#fff", "rgb(0, 0, 0)"];
```

```tsx
// SVG presentation attributes
<path fill="#ff0000" />
<circle stroke="blue" />
<path fill="transparent" />
```

```tsx
// PhosphorIcon color prop
<PhosphorIcon icon={someIcon} color="#3C6D4A" />
```

Examples of **correct** code:

```tsx
import {StyleSheet} from "aphrodite";
import {semanticColor} from "@khanacademy/wonder-blocks-tokens";

const styles = StyleSheet.create({
    root: {
        color: semanticColor.core.foreground.primary,
        backgroundColor: semanticColor.core.background.primary,
        borderColor: semanticColor.core.border.neutral.subtle,
        // Use semanticColor.core.transparent instead of the "transparent" keyword
        outlineColor: semanticColor.core.transparent,
    },
});
```

```tsx
// Named colors are only flagged for color-like keys
const config = {status: "green"};
```

```tsx
// CSS custom properties are also allowed
const styles = StyleSheet.create({
    root: {
        color: "var(--wb-color-primary)",
    },
});
```

```tsx
// CSS keywords for resetting or inheriting values are allowed
const styles = StyleSheet.create({
    root: {
        color: "inherit",
    },
});
```

```tsx
// currentColor is allowed — it inherits the computed color from an ancestor
// that already uses a semanticColor token, so it participates in theming.
const styles = StyleSheet.create({
    icon: {
        fill: "currentColor",
    },
});
```

```tsx
// SVG presentation attributes accept currentColor and none
<path fill="currentColor" />
<path fill="none" />
```

```tsx
// fill on <mask>, <clipPath>, and <pattern> elements (and their children)
// controls masking semantics (white = include, black = exclude), not color.
// These are not flagged.
<mask fill="white">
    <use fill="black" xlinkHref="#shape" />
</mask>
```

```tsx
// PhosphorIcon color prop with a semantic token
<PhosphorIcon icon={someIcon} color={semanticColor.core.foreground.primary} />
```
