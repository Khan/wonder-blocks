# prefer-wb-typography-component

Disallow raw `<p>` and `<h1>`–`<h6>` elements, `addStyle` versions of them,
and `Text` from `@khanacademy/wonder-blocks-core` in favor of Wonder Blocks
`BodyText` and `Heading`.

## Rule Details

Raw paragraphs and headings usually come with hand-written font styles. They
skip the font tokens and the defaults that `BodyText` and `Heading` from
`@khanacademy/wonder-blocks-typography` provide, so text ends up with sizes,
weights and line heights that don't match the design system or its themes.

This rule flags:

- Raw `<p>` elements. Use `BodyText`, which renders a `<p>` by default.
- Raw `<h1>`–`<h6>` elements. Use `Heading` with the same `tag`. The `tag`
  sets the document outline, and `size` and `weight` set how it looks, so pick
  them separately.
- Components created with `addStyle("p")` or `addStyle("h1")`–`addStyle("h6")`.
- `Text` imported from `@khanacademy/wonder-blocks-core`, including
  `<core.Text>` through a namespace import. It renders unstyled text.

Elements written as member expressions (for example `<Foo.p>`) and `Text`
imported from other modules are not flagged.

### Examples of **incorrect** code

```tsx
<p>Practice makes progress.</p>
```

```tsx
<h2 className="title">Unit 1</h2>
```

```tsx
import {addStyle} from "@khanacademy/wonder-blocks-core";

const StyledHeading = addStyle("h3");

function MyComponent() {
    return <StyledHeading>Lesson 1</StyledHeading>;
}
```

```tsx
import {Text} from "@khanacademy/wonder-blocks-core";

<Text tag="p">Practice makes progress.</Text>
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

```tsx
import {Heading} from "@khanacademy/wonder-blocks-typography";

<Heading tag="h2" size="xlarge">
    Unit 1
</Heading>
```

## When Not To Use It

In code that hasn't moved to Wonder Blocks typography yet, or for content
rendered from other sources (for example Markdown or rich text) that WB
components can't wrap.

## Further Reading

- [BodyText](https://khan.github.io/wonder-blocks/?path=/docs/packages-typography-bodytext-new--docs)
- [Heading](https://khan.github.io/wonder-blocks/?path=/docs/packages-typography-heading-new--docs)
