# no-raw-heading

Disallow raw `<h1>`–`<h6>` elements and `addStyle` versions of them in favor
of Wonder Blocks `Heading`.

## Rule Details

Raw headings usually come with hand-written font styles. They skip the font
tokens and the defaults that `Heading` from
`@khanacademy/wonder-blocks-typography` provides, so headings end up with
sizes, weights and line heights that don't match the design system or its
themes.

This rule flags:

- Raw `<h1>`–`<h6>` elements
- Components created with `addStyle("h1")`–`addStyle("h6")`

Use `Heading` with the same `tag`. The `tag` sets the document outline, and
`size` and `weight` set how it looks, so pick them separately.

Elements written as member expressions (for example `<Foo.h1>`) are not
flagged.

### Examples of **incorrect** code

A raw heading element:

```tsx
<h2 className="title">Unit 1</h2>
```

A component created with `addStyle` for a heading element:

```tsx
import {addStyle} from "@khanacademy/wonder-blocks-core";

const StyledHeading = addStyle("h3");

function MyComponent() {
    return <StyledHeading>Lesson 1</StyledHeading>;
}
```

### Examples of **correct** code

`Heading` with the same `tag` and a `size`:

```tsx
import {Heading} from "@khanacademy/wonder-blocks-typography";

<Heading tag="h2" size="xlarge">
    Unit 1
</Heading>
```

`Heading` with a `size` and `weight` picked separately from the `tag`:

```tsx
import {Heading} from "@khanacademy/wonder-blocks-typography";

<Heading tag="h3" size="medium" weight="semi">
    Lesson 1
</Heading>
```

## Further Reading

- [Heading](https://khan.github.io/wonder-blocks/?path=/docs/packages-typography-heading-new--docs)
