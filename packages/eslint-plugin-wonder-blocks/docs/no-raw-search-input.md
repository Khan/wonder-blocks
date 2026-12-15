# no-raw-search-input

Disallow raw `<input type="search">` elements and `addStyle("input")`
components in favor of Wonder Blocks `SearchField`.

## Rule Details

This rule flags raw HTML `<input>` elements, and components created via
`addStyle("input")`, that have `type="search"`. Raw search inputs skip the
behavior that Wonder Blocks `SearchField` provides:

- **Search icon**: a consistent magnifying glass icon
- **Clear button**: a button that clears the field and returns focus to it,
  with a translated label for screen readers
- **Focus styles**: correct `:focus-visible` rings that meet WCAG contrast
  requirements across themes
- **Theme support**: colors that adapt to themes and dark mode via
  `semanticColor` tokens

Inputs with a dynamic `type` (for example `type={inputType}`) are not
flagged in this rule, since the type can't be known. Neither are inputs with
spread props (for example `{...props}`) after the `type`, since the spread
might override it.

### Examples of **incorrect** code

```tsx
<input type="search" value={query} onChange={(e) => setQuery(e.target.value)} />
```

```tsx
const StyledInput = addStyle("input");

function MyComponent() {
    return <StyledInput type="search" placeholder="Search" />;
}
```

### Examples of **correct** code

Use `SearchField` for a search input. It includes a search icon and a button to clear the query:

```tsx
import SearchField from "@khanacademy/wonder-blocks-search-field";

<SearchField value={query} onChange={setQuery} placeholder="Search" />
```

Wrap `SearchField` in `LabeledField` when the search input needs a visible label:

```tsx
import {LabeledField} from "@khanacademy/wonder-blocks-labeled-field";
import SearchField from "@khanacademy/wonder-blocks-search-field";

<LabeledField
    label="Search courses"
    field={<SearchField value={query} onChange={setQuery} />}
/>
```
