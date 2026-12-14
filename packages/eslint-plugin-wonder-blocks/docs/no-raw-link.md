# no-raw-link

Disallow raw `<a href>` elements and `addStyle("a")` components in favor of
Wonder Blocks `Link`.

## Rule Details

This rule flags raw HTML `<a>` elements that have an `href`, and components
created via `addStyle("a")` that are given an `href`. Raw links skip the
behavior that Wonder Blocks components provide:

- **Focus styles**: correct `:focus-visible` rings that meet WCAG contrast
  requirements
- **Client-side routing**: React Router navigation when the app has a router
- **External links**: an external link icon and a translated label for screen
  readers when `target="_blank"` is used
- **Theme support**: colors that adapt to themes and dark mode via
  `semanticColor` tokens

Anchors without an `href` (for example `<a id="section">` anchor targets)
aren't links, so they are not flagged.

### Examples of **incorrect** code

```tsx
<a href="/courses">Courses</a>
```

```tsx
<a href="https://example.com" target="_blank" rel="noopener noreferrer">
    Docs
</a>
```

```tsx
const StyledLink = addStyle("a");

function MyComponent() {
    return <StyledLink href="/courses">Courses</StyledLink>;
}
```

### Examples of **correct** code

Use `Link` for text links. The `style` prop accepts Aphrodite styles, so
visual customization doesn't need a raw link.

```tsx
import Link from "@khanacademy/wonder-blocks-link";

<Link href="/courses">Courses</Link>
```

```tsx
import Link from "@khanacademy/wonder-blocks-link";

// Adds the external link icon and a screen reader label
<Link href="https://example.com" target="_blank">
    Docs
</Link>
```

Use `Button` or `IconButton` with `href` for links that look like buttons:

```tsx
import Button from "@khanacademy/wonder-blocks-button";

<Button href="/signup">Sign up</Button>
```

```tsx
import IconButton from "@khanacademy/wonder-blocks-icon-button";
import gearIcon from "@phosphor-icons/core/regular/gear.svg";

<IconButton href="/settings" icon={gearIcon} aria-label="Settings" />
```

Anchor targets without `href` are allowed:

```tsx
<a id="section-1" />
```

## When Not To Use

Disable this rule for files that **implement** Wonder Blocks link primitives
themselves, since they intentionally render a raw `<a>` as the underlying DOM
element.

```ts
/* eslint-disable @khanacademy/wonder-blocks/no-raw-link */
// This file IS the Wonder Blocks Link implementation — it intentionally
// renders a raw <a> as its underlying DOM element.
```
