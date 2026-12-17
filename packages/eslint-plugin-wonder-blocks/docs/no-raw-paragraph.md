# no-raw-paragraph

Disallow raw `<p>` elements and `addStyle("p")` components in favor of Wonder
Blocks `BodyText`.

## Rule Details

Raw paragraphs usually come with hand-written font styles. They skip the font
tokens and the defaults that `BodyText` from
`@khanacademy/wonder-blocks-typography` provides, so text ends up with sizes,
weights and line heights that don't match the design system or its themes.

This rule flags:

- Raw `<p>` elements
- Components created with `addStyle("p")`

Use `BodyText`, which renders a `<p>` by default. Use its `tag` prop for other
elements, like `tag="span"` for inline text.

Elements written as member expressions (for example `<Foo.p>`) are not
flagged.

### Examples of **incorrect** code

```tsx
<p>Practice makes progress.</p>
```

```tsx
import {addStyle} from "@khanacademy/wonder-blocks-core";

const Intro = addStyle("p");

function MyComponent() {
    return <Intro>Practice makes progress.</Intro>;
}
```

### Examples of **correct** code

```tsx
import {BodyText} from "@khanacademy/wonder-blocks-typography";

<BodyText>Practice makes progress.</BodyText>
```

```tsx
import {BodyText} from "@khanacademy/wonder-blocks-typography";

<BodyText size="small" tag="span">
    Updated today
</BodyText>
```

## When Not To Use It

In code that hasn't moved to Wonder Blocks typography yet, or for content
rendered from other sources (for example Markdown or rich text) that WB
components can't wrap.

## Further Reading

- [BodyText](https://khan.github.io/wonder-blocks/?path=/docs/packages-typography-bodytext-new--docs)
