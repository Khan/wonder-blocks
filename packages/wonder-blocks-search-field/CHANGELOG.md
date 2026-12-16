# @khanacademy/wonder-blocks-search-field

## 6.0.3

### Patch Changes

- @khanacademy/wonder-blocks-form@8.0.3

## 6.0.2

### Patch Changes

- Updated dependencies [8b6afd4]
    - @khanacademy/wonder-blocks-core@13.1.1
    - @khanacademy/wonder-blocks-icon-button@13.0.2
    - @khanacademy/wonder-blocks-form@8.0.2
    - @khanacademy/wonder-blocks-icon@7.0.2
    - @khanacademy/wonder-blocks-typography@6.0.2

## 6.0.1

### Patch Changes

- Updated dependencies [e3d0f64]
- Updated dependencies [107031d]
- Updated dependencies [d06a5e6]
    - @khanacademy/wonder-blocks-form@8.0.1
    - @khanacademy/wonder-blocks-core@13.1.0
    - @khanacademy/wonder-blocks-tokens@18.4.0
    - @khanacademy/wonder-blocks-icon@7.0.1
    - @khanacademy/wonder-blocks-icon-button@13.0.1
    - @khanacademy/wonder-blocks-typography@6.0.1

## 6.0.0

### Major Changes

- f52e4cd: Add an `exports` map (`.` and `./css`) and `"sideEffects": ["**/*.css"]` to the package.json. `./css` is the component stylesheet. It's conditional: `import` resolves to `dist/es/index.css` and `require` to `dist/index.css`, the same copy each JS entry already loads, so importing `./css` too doesn't duplicate the CSS.

    **Breaking:** the new `exports` map blocks deep imports such as `@khanacademy/wonder-blocks-core/dist/...`. Import from the package root instead. No deep imports of these packages were found in Khan/frontend or Khan/perseus.

### Minor Changes

- 958a36b: Migrate `SearchField` from Aphrodite to CSS Modules (WB-2332, CSS Modules Phase
  5 / Wave D). The public component API is unchanged — same props, same DOM
  structure, and the same `style` override — so this is an internal styling
  refactor.

    - Styling now lives in `search-field.module.css`. Every rule is nested inside a
      `root` marker class so the container, icon, input and clear-button overrides
      beat the rules `View`, `PhosphorIcon`, `TextField` and `IconButton` ship in
      the same `@layer shared` on specificity rather than stylesheet load order.
    - The search icon's colour (default / error / disabled) is now set by a class
      (the icon masks its glyph with `currentColor`) rather than through the
      `color` prop.
    - The package now ships `dist/index.css` (auto side-effect import). `aphrodite`
      is dropped from `peerDependencies` (the package no longer imports it).

### Patch Changes

- 9652f57: Load each package's CSS after the CSS of the Wonder Blocks packages it depends
  on. The published JS imported its own `index.css` before its dependencies, so
  bundlers emitted, for example, Button's CSS before Typography's. Both sit in
  `@layer shared` with single-class selectors, so the later `BodyText` rule won and
  Button labels lost their own `font-weight`, `line-height` and `font-size`. The CSS
  import now comes after the dependency imports, matching the source order that
  Storybook already uses.
- a1002be: Add `typographyClassNames` to `@khanacademy/wonder-blocks-typography`: a CSS
  Modules counterpart of the Aphrodite `styles` export, with the same keys (for
  example `typographyClassNames.BodyTextMediumMediumWeight`). Each value is the
  class (or pair of classes) that `Heading`, `BodyText` and `BodyMonospace`
  already render with, so it declares exactly the same properties. Pass it
  through the Wonder Blocks `style` prop.

    The Aphrodite `styles` export is unchanged and still exported, as it is still
    consumed outside this repo (including as a spreadable object).

    `TextField`, `TextArea`, `SearchField` and `Tab` now use `typographyClassNames`
    instead of `styles`. Rendered output is unchanged. Unlike the Aphrodite styles,
    the classes are emitted in `@layer shared`, so Aphrodite styles on the same
    element win regardless of their position in the `style` array. That's why:

    - `SearchField` drops `display: flex` from its input reset; the typography
      style that followed it in the array always overrode it to `display: block`,
      so it never applied.

- Updated dependencies [0c6d97d]
- Updated dependencies [185dbbc]
- Updated dependencies [0b6c478]
- Updated dependencies [9652f57]
- Updated dependencies [aa5a8e1]
- Updated dependencies [f52e4cd]
- Updated dependencies [f52e4cd]
- Updated dependencies [647e025]
- Updated dependencies [b66b7b7]
- Updated dependencies [b43cd7b]
- Updated dependencies [3e08381]
- Updated dependencies [dbb8f0f]
- Updated dependencies [7afdf5c]
- Updated dependencies [378e580]
- Updated dependencies [6eb8e6d]
- Updated dependencies [ea22448]
- Updated dependencies [82ae405]
- Updated dependencies [ad52f4b]
- Updated dependencies [9c09ca7]
- Updated dependencies [a1002be]
- Updated dependencies [e4f0a12]
- Updated dependencies [44dac93]
    - @khanacademy/wonder-blocks-tokens@18.3.0
    - @khanacademy/wonder-blocks-core@13.0.0
    - @khanacademy/wonder-blocks-form@8.0.0
    - @khanacademy/wonder-blocks-icon-button@13.0.0
    - @khanacademy/wonder-blocks-icon@7.0.0
    - @khanacademy/wonder-blocks-typography@6.0.0

## 5.2.9

### Patch Changes

- @khanacademy/wonder-blocks-form@7.7.9

## 5.2.8

### Patch Changes

- Updated dependencies [d4df210]
    - @khanacademy/wonder-blocks-tokens@18.2.1
    - @khanacademy/wonder-blocks-form@7.7.8
    - @khanacademy/wonder-blocks-icon@6.0.5
    - @khanacademy/wonder-blocks-icon-button@12.0.4
    - @khanacademy/wonder-blocks-typography@5.0.8

## 5.2.7

### Patch Changes

- Updated dependencies [6f254fe]
    - @khanacademy/wonder-blocks-tokens@18.2.0
    - @khanacademy/wonder-blocks-form@7.7.7
    - @khanacademy/wonder-blocks-icon@6.0.4
    - @khanacademy/wonder-blocks-icon-button@12.0.3
    - @khanacademy/wonder-blocks-typography@5.0.7

## 5.2.6

### Patch Changes

- Updated dependencies [53fee3b]
    - @khanacademy/wonder-blocks-config@0.7.1
    - @khanacademy/wonder-blocks-form@7.7.6

## 5.2.5

### Patch Changes

- Updated dependencies [a2504f1]
- Updated dependencies [63e8d90]
    - @khanacademy/wonder-blocks-config@0.7.0
    - @khanacademy/wonder-blocks-form@7.7.5

## 5.2.4

### Patch Changes

- Updated dependencies [88c9897]
    - @khanacademy/wonder-blocks-config@0.6.0
    - @khanacademy/wonder-blocks-form@7.7.4

## 5.2.3

### Patch Changes

- Updated dependencies [6bd5d0c]
- Updated dependencies [8e11e83]
    - @khanacademy/wonder-blocks-config@0.5.0
    - @khanacademy/wonder-blocks-form@7.7.3

## 5.2.2

### Patch Changes

- Updated dependencies [cbdc909]
    - @khanacademy/wonder-blocks-tokens@18.1.0
    - @khanacademy/wonder-blocks-form@7.7.2
    - @khanacademy/wonder-blocks-icon@6.0.3
    - @khanacademy/wonder-blocks-icon-button@12.0.2
    - @khanacademy/wonder-blocks-typography@5.0.6

## 5.2.1

### Patch Changes

- @khanacademy/wonder-blocks-form@7.7.1

## 5.2.0

### Minor Changes

- 355f6e1: The default `aria-label` for the SearchField clear button now reads a translated string from `WonderBlocksConfigProvider`. The `clearAriaLabel` prop overrides the built-in translation.

### Patch Changes

- Updated dependencies [9ec3189]
- Updated dependencies [9ec3189]
- Updated dependencies [f070142]
- Updated dependencies [355f6e1]
    - @khanacademy/wonder-blocks-form@7.7.0
    - @khanacademy/wonder-blocks-config@0.4.0

## 5.1.85

### Patch Changes

- @khanacademy/wonder-blocks-icon-button@12.0.1
- @khanacademy/wonder-blocks-form@7.6.15

## 5.1.84

### Patch Changes

- Updated dependencies [849def2]
    - @khanacademy/wonder-blocks-icon-button@12.0.0
    - @khanacademy/wonder-blocks-form@7.6.14

## 5.1.83

### Patch Changes

- Updated dependencies [04522d4]
- Updated dependencies [5b4fed3]
    - @khanacademy/wonder-blocks-tokens@18.0.0
    - @khanacademy/wonder-blocks-form@7.6.13
    - @khanacademy/wonder-blocks-icon@6.0.2
    - @khanacademy/wonder-blocks-icon-button@11.5.1
    - @khanacademy/wonder-blocks-typography@5.0.5
    - @khanacademy/wonder-blocks-core@12.5.0

## 5.1.82

### Patch Changes

- Updated dependencies [63dcc94]
- Updated dependencies [5dd4192]
    - @khanacademy/wonder-blocks-core@12.5.0
    - @khanacademy/wonder-blocks-icon-button@11.5.0
    - @khanacademy/wonder-blocks-form@7.6.12
    - @khanacademy/wonder-blocks-icon@6.0.1
    - @khanacademy/wonder-blocks-typography@5.0.4

## 5.1.81

### Patch Changes

- Updated dependencies [a1f5a09]
    - @khanacademy/wonder-blocks-icon@6.0.0
    - @khanacademy/wonder-blocks-form@7.6.11
    - @khanacademy/wonder-blocks-icon-button@11.4.6

## 5.1.80

### Patch Changes

- Updated dependencies [357a19c]
- Updated dependencies [6e4158c]
    - @khanacademy/wonder-blocks-tokens@17.3.0
    - @khanacademy/wonder-blocks-form@7.6.10
    - @khanacademy/wonder-blocks-icon@5.3.23
    - @khanacademy/wonder-blocks-icon-button@11.4.5
    - @khanacademy/wonder-blocks-typography@5.0.3

## 5.1.79

### Patch Changes

- Updated dependencies [3e7925e]
    - @khanacademy/wonder-blocks-tokens@17.2.0
    - @khanacademy/wonder-blocks-form@7.6.9
    - @khanacademy/wonder-blocks-icon@5.3.22
    - @khanacademy/wonder-blocks-icon-button@11.4.4
    - @khanacademy/wonder-blocks-typography@5.0.2

## 5.1.78

### Patch Changes

- Updated dependencies [dfcf49b]
    - @khanacademy/wonder-blocks-tokens@17.1.0
    - @khanacademy/wonder-blocks-form@7.6.8
    - @khanacademy/wonder-blocks-icon@5.3.21
    - @khanacademy/wonder-blocks-icon-button@11.4.3
    - @khanacademy/wonder-blocks-typography@5.0.1

## 5.1.77

### Patch Changes

- Updated dependencies [f1cd1ce]
- Updated dependencies [9d8e5e3]
- Updated dependencies [9d8e5e3]
    - @khanacademy/wonder-blocks-icon@5.3.20
    - @khanacademy/wonder-blocks-tokens@17.0.0
    - @khanacademy/wonder-blocks-typography@5.0.0
    - @khanacademy/wonder-blocks-form@7.6.7
    - @khanacademy/wonder-blocks-icon-button@11.4.2

## 5.1.76

### Patch Changes

- Updated dependencies [0735aef]
    - @khanacademy/wonder-blocks-tokens@16.8.1
    - @khanacademy/wonder-blocks-form@7.6.6
    - @khanacademy/wonder-blocks-icon@5.3.19
    - @khanacademy/wonder-blocks-icon-button@11.4.1
    - @khanacademy/wonder-blocks-typography@4.3.9

## 5.1.75

### Patch Changes

- Updated dependencies [48a4552]
    - @khanacademy/wonder-blocks-icon-button@11.4.0

## 5.1.74

### Patch Changes

- Updated dependencies [f13552a]
    - @khanacademy/wonder-blocks-tokens@16.8.0
    - @khanacademy/wonder-blocks-form@7.6.5
    - @khanacademy/wonder-blocks-icon@5.3.18
    - @khanacademy/wonder-blocks-icon-button@11.3.5
    - @khanacademy/wonder-blocks-typography@4.3.8

## 5.1.73

### Patch Changes

- dd15fbf: SearchField: Update token usage for search icon for rest, disabled, and error states.
- Updated dependencies [ddcaaeb]
- Updated dependencies [0907f64]
- Updated dependencies [9773405]
- Updated dependencies [e6c705d]
- Updated dependencies [9773405]
- Updated dependencies [fcf3bb1]
- Updated dependencies [022e775]
- Updated dependencies [e181c15]
- Updated dependencies [c033245]
- Updated dependencies [a2bbc0a]
    - @khanacademy/wonder-blocks-icon@5.3.17
    - @khanacademy/wonder-blocks-tokens@16.7.0
    - @khanacademy/wonder-blocks-icon-button@11.3.4
    - @khanacademy/wonder-blocks-form@7.6.4
    - @khanacademy/wonder-blocks-typography@4.3.7

## 5.1.72

### Patch Changes

- Updated dependencies [d69335d]
- Updated dependencies [34d66ac]
    - @khanacademy/wonder-blocks-icon-button@11.3.3
    - @khanacademy/wonder-blocks-form@7.6.3
    - @khanacademy/wonder-blocks-core@12.4.4

## 5.1.71

### Patch Changes

- Updated dependencies [a676ce6]
    - @khanacademy/wonder-blocks-tokens@16.6.0
    - @khanacademy/wonder-blocks-form@7.6.2
    - @khanacademy/wonder-blocks-icon@5.3.16
    - @khanacademy/wonder-blocks-icon-button@11.3.2
    - @khanacademy/wonder-blocks-typography@4.3.6

## 5.1.70

### Patch Changes

- Updated dependencies [40cb70f]
- Updated dependencies [40cb70f]
    - @khanacademy/wonder-blocks-core@12.4.4
    - @khanacademy/wonder-blocks-form@7.6.1
    - @khanacademy/wonder-blocks-icon@5.3.15
    - @khanacademy/wonder-blocks-icon-button@11.3.1
    - @khanacademy/wonder-blocks-typography@4.3.5

## 5.1.69

### Patch Changes

- Updated dependencies [44bde5e]
- Updated dependencies [27a211d]
    - @khanacademy/wonder-blocks-tokens@16.5.0
    - @khanacademy/wonder-blocks-icon-button@11.3.0
    - @khanacademy/wonder-blocks-form@7.6.0
    - @khanacademy/wonder-blocks-icon@5.3.14
    - @khanacademy/wonder-blocks-typography@4.3.4

## 5.1.68

### Patch Changes

- Updated dependencies [245229a]
    - @khanacademy/wonder-blocks-tokens@16.4.1
    - @khanacademy/wonder-blocks-form@7.5.10
    - @khanacademy/wonder-blocks-icon@5.3.13
    - @khanacademy/wonder-blocks-icon-button@11.2.4
    - @khanacademy/wonder-blocks-typography@4.3.3

## 5.1.67

### Patch Changes

- 0fadf9f: Migrate internal usage of the deprecated `spacing` primitive token to the
  `sizing` token. No public API or visual changes — each `spacing.<name>`
  value maps 1:1 to a `sizing.size_<n>` token with the same rendered value.
  A handful of internal `Strut` usages are replaced with CSS `gap` /
  `margin` (since `sizing.X` is a CSS variable string at runtime, not a
  number). Layout-spec and SVG sites that genuinely need JS numbers use
  hardcoded values that mirror the matching `sizing.size_*` tokens (with
  comments). Prep for removal of the `spacing` export in a future major
  release of `@khanacademy/wonder-blocks-tokens`.
- Updated dependencies [0fadf9f]
- Updated dependencies [c1c74df]
- Updated dependencies [72c5272]
    - @khanacademy/wonder-blocks-form@7.5.9
    - @khanacademy/wonder-blocks-tokens@16.4.0
    - @khanacademy/wonder-blocks-icon@5.3.12
    - @khanacademy/wonder-blocks-icon-button@11.2.3
    - @khanacademy/wonder-blocks-typography@4.3.2

## 5.1.66

### Patch Changes

- Updated dependencies [40f217b]
    - @khanacademy/wonder-blocks-tokens@16.3.0
    - @khanacademy/wonder-blocks-form@7.5.8
    - @khanacademy/wonder-blocks-icon@5.3.11
    - @khanacademy/wonder-blocks-icon-button@11.2.2
    - @khanacademy/wonder-blocks-typography@4.3.1

## 5.1.65

### Patch Changes

- 00e6dda: Updates internal WB typography references to use the new system (Heading and BodyText)
- Updated dependencies [488728a]
- Updated dependencies [00e6dda]
- Updated dependencies [00e6dda]
    - @khanacademy/wonder-blocks-tokens@16.2.0
    - @khanacademy/wonder-blocks-form@7.5.7
    - @khanacademy/wonder-blocks-typography@4.3.0
    - @khanacademy/wonder-blocks-icon@5.3.10
    - @khanacademy/wonder-blocks-icon-button@11.2.1

## 5.1.64

### Patch Changes

- Updated dependencies [d3d2580]
    - @khanacademy/wonder-blocks-icon-button@11.2.0

## 5.1.63

### Patch Changes

- Updated dependencies [358eb9b]
    - @khanacademy/wonder-blocks-tokens@16.1.0
    - @khanacademy/wonder-blocks-form@7.5.6
    - @khanacademy/wonder-blocks-icon@5.3.9
    - @khanacademy/wonder-blocks-icon-button@11.1.6
    - @khanacademy/wonder-blocks-typography@4.2.31

## 5.1.62

### Patch Changes

- Updated dependencies [c75abe9]
- Updated dependencies [c75abe9]
- Updated dependencies [530d692]
    - @khanacademy/wonder-blocks-tokens@16.0.0
    - @khanacademy/wonder-blocks-form@7.5.5
    - @khanacademy/wonder-blocks-icon@5.3.8
    - @khanacademy/wonder-blocks-icon-button@11.1.5
    - @khanacademy/wonder-blocks-typography@4.2.30

## 5.1.61

### Patch Changes

- 12e04c3: Update component documentation for the `disabled` props to include details about `aria-disabled` being set internally to keep an element focusable while in a disabled state
- Updated dependencies [12e04c3]
    - @khanacademy/wonder-blocks-icon-button@11.1.4
    - @khanacademy/wonder-blocks-form@7.5.4

## 5.1.60

### Patch Changes

- Updated dependencies [8bb7ada]
    - @khanacademy/wonder-blocks-tokens@15.0.0
    - @khanacademy/wonder-blocks-form@7.5.3
    - @khanacademy/wonder-blocks-icon@5.3.7
    - @khanacademy/wonder-blocks-icon-button@11.1.3
    - @khanacademy/wonder-blocks-typography@4.2.29

## 5.1.59

### Patch Changes

- Updated dependencies [d6ae5fb]
    - @khanacademy/wonder-blocks-core@12.4.3
    - @khanacademy/wonder-blocks-form@7.5.2
    - @khanacademy/wonder-blocks-icon@5.3.6
    - @khanacademy/wonder-blocks-icon-button@11.1.2
    - @khanacademy/wonder-blocks-tokens@14.1.3
    - @khanacademy/wonder-blocks-typography@4.2.28

## 5.1.58

### Patch Changes

- @khanacademy/wonder-blocks-form@7.5.1
- @khanacademy/wonder-blocks-icon-button@11.1.1

## 5.1.57

### Patch Changes

- Updated dependencies [12169b4]
    - @khanacademy/wonder-blocks-form@7.5.0

## 5.1.56

### Patch Changes

- Updated dependencies [2f842b1]
- Updated dependencies [59aba89]
    - @khanacademy/wonder-blocks-icon-button@11.1.0

## 5.1.55

### Patch Changes

- Updated dependencies [70d6c08]
    - @khanacademy/wonder-blocks-tokens@14.1.3
    - @khanacademy/wonder-blocks-form@7.4.6
    - @khanacademy/wonder-blocks-icon@5.3.5
    - @khanacademy/wonder-blocks-icon-button@11.0.1
    - @khanacademy/wonder-blocks-typography@4.2.27

## 5.1.54

### Patch Changes

- Updated dependencies [0fd41cc]
- Updated dependencies [d36860e]
    - @khanacademy/wonder-blocks-icon-button@11.0.0

## 5.1.53

### Patch Changes

- 8a36c70: Re-publish to publish with Trusted Publishing
- 3e0d137: Re-publishing via Trusted Publishing
- Updated dependencies [8a36c70]
- Updated dependencies [3e0d137]
    - @khanacademy/wonder-blocks-core@12.4.2
    - @khanacademy/wonder-blocks-form@7.4.5
    - @khanacademy/wonder-blocks-icon@5.3.4
    - @khanacademy/wonder-blocks-icon-button@10.5.7
    - @khanacademy/wonder-blocks-tokens@14.1.2
    - @khanacademy/wonder-blocks-typography@4.2.26

## 5.1.52

### Patch Changes

- Updated dependencies [540371d]
    - @khanacademy/wonder-blocks-tokens@14.1.1
    - @khanacademy/wonder-blocks-form@7.4.4
    - @khanacademy/wonder-blocks-icon@5.3.3
    - @khanacademy/wonder-blocks-icon-button@10.5.6
    - @khanacademy/wonder-blocks-typography@4.2.25

## 5.1.51

### Patch Changes

- Updated dependencies [272bf31]
    - @khanacademy/wonder-blocks-tokens@14.1.0
    - @khanacademy/wonder-blocks-form@7.4.3
    - @khanacademy/wonder-blocks-icon@5.3.2
    - @khanacademy/wonder-blocks-icon-button@10.5.5
    - @khanacademy/wonder-blocks-typography@4.2.24

## 5.1.50

### Patch Changes

- 6d5c485: Include provenance information when publishing to npmjs
- Updated dependencies [6d5c485]
    - @khanacademy/wonder-blocks-core@12.4.1
    - @khanacademy/wonder-blocks-form@7.4.2
    - @khanacademy/wonder-blocks-icon@5.3.1
    - @khanacademy/wonder-blocks-icon-button@10.5.4
    - @khanacademy/wonder-blocks-tokens@14.0.1
    - @khanacademy/wonder-blocks-typography@4.2.23

## 5.1.49

### Patch Changes

- Updated dependencies [44f77b7]
    - @khanacademy/wonder-blocks-icon@5.3.0
    - @khanacademy/wonder-blocks-form@7.4.1
    - @khanacademy/wonder-blocks-icon-button@10.5.3

## 5.1.48

### Patch Changes

- Updated dependencies [e095f19]
    - @khanacademy/wonder-blocks-form@7.4.0

## 5.1.47

### Patch Changes

- @khanacademy/wonder-blocks-form@7.3.9
- @khanacademy/wonder-blocks-icon-button@10.5.2

## 5.1.46

### Patch Changes

- Updated dependencies [6963849]
- Updated dependencies [f627dca]
    - @khanacademy/wonder-blocks-tokens@14.0.0
    - @khanacademy/wonder-blocks-form@7.3.8
    - @khanacademy/wonder-blocks-icon@5.2.20
    - @khanacademy/wonder-blocks-icon-button@10.5.1
    - @khanacademy/wonder-blocks-typography@4.2.22

## 5.1.45

### Patch Changes

- Updated dependencies [94351f5]
    - @khanacademy/wonder-blocks-icon-button@10.5.0

## 5.1.44

### Patch Changes

- Updated dependencies [ede6085]
- Updated dependencies [a70f274]
    - @khanacademy/wonder-blocks-tokens@13.0.0
    - @khanacademy/wonder-blocks-form@7.3.7
    - @khanacademy/wonder-blocks-icon@5.2.19
    - @khanacademy/wonder-blocks-icon-button@10.4.2
    - @khanacademy/wonder-blocks-typography@4.2.21

## 5.1.43

### Patch Changes

- Updated dependencies [1feec01]
    - @khanacademy/wonder-blocks-tokens@12.2.1
    - @khanacademy/wonder-blocks-icon-button@10.4.1
    - @khanacademy/wonder-blocks-form@7.3.6
    - @khanacademy/wonder-blocks-icon@5.2.18
    - @khanacademy/wonder-blocks-typography@4.2.20

## 5.1.42

### Patch Changes

- Updated dependencies [83620b4]
    - @khanacademy/wonder-blocks-icon-button@10.4.0

## 5.1.41

### Patch Changes

- Updated dependencies [5a02279]
- Updated dependencies [aa6ad92]
- Updated dependencies [aa6ad92]
- Updated dependencies [aa6ad92]
    - @khanacademy/wonder-blocks-tokens@12.2.0
    - @khanacademy/wonder-blocks-form@7.3.5
    - @khanacademy/wonder-blocks-icon@5.2.17
    - @khanacademy/wonder-blocks-icon-button@10.3.18
    - @khanacademy/wonder-blocks-typography@4.2.19

## 5.1.40

### Patch Changes

- Updated dependencies [4aad557]
    - @khanacademy/wonder-blocks-tokens@12.1.0
    - @khanacademy/wonder-blocks-form@7.3.4
    - @khanacademy/wonder-blocks-icon@5.2.16
    - @khanacademy/wonder-blocks-icon-button@10.3.17
    - @khanacademy/wonder-blocks-typography@4.2.18

## 5.1.39

### Patch Changes

- Updated dependencies [1334e74]
    - @khanacademy/wonder-blocks-core@12.4.0
    - @khanacademy/wonder-blocks-form@7.3.3
    - @khanacademy/wonder-blocks-icon@5.2.15
    - @khanacademy/wonder-blocks-icon-button@10.3.16
    - @khanacademy/wonder-blocks-typography@4.2.17

## 5.1.38

### Patch Changes

- Updated dependencies [e559ab0]
- Updated dependencies [98f4272]
- Updated dependencies [b3dd28f]
- Updated dependencies [3c3d8fb]
    - @khanacademy/wonder-blocks-tokens@12.0.2
    - @khanacademy/wonder-blocks-form@7.3.2
    - @khanacademy/wonder-blocks-icon@5.2.14
    - @khanacademy/wonder-blocks-icon-button@10.3.15
    - @khanacademy/wonder-blocks-typography@4.2.16

## 5.1.37

### Patch Changes

- Updated dependencies [9aad939]
    - @khanacademy/wonder-blocks-tokens@12.0.1
    - @khanacademy/wonder-blocks-form@7.3.1
    - @khanacademy/wonder-blocks-icon@5.2.13
    - @khanacademy/wonder-blocks-icon-button@10.3.14
    - @khanacademy/wonder-blocks-typography@4.2.15

## 5.1.36

### Patch Changes

- Updated dependencies [e934f20]
    - @khanacademy/wonder-blocks-form@7.3.0

## 5.1.35

### Patch Changes

- eafcfa3: Replaces `semanticColor.icon` with `semanticColor.core.foreground` tokens
- Updated dependencies [956f8bd]
- Updated dependencies [eafcfa3]
- Updated dependencies [956f8bd]
- Updated dependencies [956f8bd]
- Updated dependencies [eafcfa3]
- Updated dependencies [b42b694]
- Updated dependencies [956f8bd]
    - @khanacademy/wonder-blocks-form@7.2.5
    - @khanacademy/wonder-blocks-tokens@12.0.0
    - @khanacademy/wonder-blocks-icon@5.2.12
    - @khanacademy/wonder-blocks-icon-button@10.3.13
    - @khanacademy/wonder-blocks-typography@4.2.14

## 5.1.34

### Patch Changes

- Updated dependencies [03415d1]
    - @khanacademy/wonder-blocks-tokens@11.4.1
    - @khanacademy/wonder-blocks-form@7.2.4
    - @khanacademy/wonder-blocks-icon@5.2.11
    - @khanacademy/wonder-blocks-icon-button@10.3.12
    - @khanacademy/wonder-blocks-typography@4.2.13

## 5.1.33

### Patch Changes

- Updated dependencies [4d207b1]
    - @khanacademy/wonder-blocks-tokens@11.4.0
    - @khanacademy/wonder-blocks-form@7.2.3
    - @khanacademy/wonder-blocks-icon@5.2.10
    - @khanacademy/wonder-blocks-icon-button@10.3.11
    - @khanacademy/wonder-blocks-typography@4.2.12

## 5.1.32

### Patch Changes

- Updated dependencies [7cd0ebf]
- Updated dependencies [51b6e69]
- Updated dependencies [51b6e69]
    - @khanacademy/wonder-blocks-tokens@11.3.1
    - @khanacademy/wonder-blocks-form@7.2.2
    - @khanacademy/wonder-blocks-icon@5.2.9
    - @khanacademy/wonder-blocks-icon-button@10.3.10
    - @khanacademy/wonder-blocks-typography@4.2.11

## 5.1.31

### Patch Changes

- Updated dependencies [e21e448]
- Updated dependencies [6b05521]
- Updated dependencies [a98fe6c]
- Updated dependencies [e21e448]
- Updated dependencies [dddbe55]
- Updated dependencies [e21e448]
- Updated dependencies [dddbe55]
    - @khanacademy/wonder-blocks-form@7.2.1
    - @khanacademy/wonder-blocks-tokens@11.3.0
    - @khanacademy/wonder-blocks-typography@4.2.10
    - @khanacademy/wonder-blocks-icon@5.2.8
    - @khanacademy/wonder-blocks-icon-button@10.3.9

## 5.1.30

### Patch Changes

- Updated dependencies [d8716ab]
- Updated dependencies [d8716ab]
    - @khanacademy/wonder-blocks-form@7.2.0
    - @khanacademy/wonder-blocks-tokens@11.2.2
    - @khanacademy/wonder-blocks-icon@5.2.7
    - @khanacademy/wonder-blocks-icon-button@10.3.8
    - @khanacademy/wonder-blocks-typography@4.2.9

## 5.1.29

### Patch Changes

- Updated dependencies [de9435a]
- Updated dependencies [f50aafc]
    - @khanacademy/wonder-blocks-tokens@11.2.1
    - @khanacademy/wonder-blocks-form@7.1.26
    - @khanacademy/wonder-blocks-icon@5.2.6
    - @khanacademy/wonder-blocks-icon-button@10.3.7
    - @khanacademy/wonder-blocks-typography@4.2.8

## 5.1.28

### Patch Changes

- Updated dependencies [e457d8c]
    - @khanacademy/wonder-blocks-tokens@11.2.0
    - @khanacademy/wonder-blocks-form@7.1.25
    - @khanacademy/wonder-blocks-icon@5.2.5
    - @khanacademy/wonder-blocks-icon-button@10.3.6
    - @khanacademy/wonder-blocks-typography@4.2.7

## 5.1.27

### Patch Changes

- Updated dependencies [f26858a]
    - @khanacademy/wonder-blocks-tokens@11.1.1
    - @khanacademy/wonder-blocks-form@7.1.24
    - @khanacademy/wonder-blocks-icon@5.2.4
    - @khanacademy/wonder-blocks-icon-button@10.3.5
    - @khanacademy/wonder-blocks-typography@4.2.6

## 5.1.26

### Patch Changes

- Updated dependencies [705ee01]
    - @khanacademy/wonder-blocks-typography@4.2.5
    - @khanacademy/wonder-blocks-form@7.1.23
    - @khanacademy/wonder-blocks-icon-button@10.3.4

## 5.1.25

### Patch Changes

- Updated dependencies [0f4f771]
    - @khanacademy/wonder-blocks-tokens@11.1.0
    - @khanacademy/wonder-blocks-form@7.1.22
    - @khanacademy/wonder-blocks-icon@5.2.3
    - @khanacademy/wonder-blocks-icon-button@10.3.3
    - @khanacademy/wonder-blocks-typography@4.2.4

## 5.1.24

### Patch Changes

- Updated dependencies [1ac2ba7]
- Updated dependencies [0cb7a69]
- Updated dependencies [cbf58b0]
- Updated dependencies [cbf58b0]
    - @khanacademy/wonder-blocks-tokens@11.0.0
    - @khanacademy/wonder-blocks-icon@5.2.2
    - @khanacademy/wonder-blocks-form@7.1.21
    - @khanacademy/wonder-blocks-icon-button@10.3.2
    - @khanacademy/wonder-blocks-typography@4.2.3

## 5.1.23

### Patch Changes

- Updated dependencies [7811eb1]
    - @khanacademy/wonder-blocks-tokens@10.6.0
    - @khanacademy/wonder-blocks-form@7.1.20
    - @khanacademy/wonder-blocks-icon@5.2.1
    - @khanacademy/wonder-blocks-icon-button@10.3.1
    - @khanacademy/wonder-blocks-typography@4.2.2

## 5.1.22

### Patch Changes

- Updated dependencies [e9498ec]
    - @khanacademy/wonder-blocks-icon-button@10.3.0

## 5.1.21

### Patch Changes

- Updated dependencies [8468d8d]
- Updated dependencies [308696e]
- Updated dependencies [dc34e0c]
- Updated dependencies [2cace08]
- Updated dependencies [f714517]
- Updated dependencies [8468d8d]
    - @khanacademy/wonder-blocks-tokens@10.5.0
    - @khanacademy/wonder-blocks-icon@5.2.0
    - @khanacademy/wonder-blocks-form@7.1.19
    - @khanacademy/wonder-blocks-icon-button@10.2.2
    - @khanacademy/wonder-blocks-typography@4.2.1

## 5.1.20

### Patch Changes

- Updated dependencies [6998d03]
    - @khanacademy/wonder-blocks-typography@4.2.0
    - @khanacademy/wonder-blocks-form@7.1.18
    - @khanacademy/wonder-blocks-icon-button@10.2.1

## 5.1.19

### Patch Changes

- Updated dependencies [fa3e433]
- Updated dependencies [b1ee2b4]
- Updated dependencies [7abcccf]
- Updated dependencies [63ad56e]
- Updated dependencies [9bacc1a]
- Updated dependencies [9bacc1a]
- Updated dependencies [7abcccf]
- Updated dependencies [1c3c335]
- Updated dependencies [689f5d3]
- Updated dependencies [7d2a646]
    - @khanacademy/wonder-blocks-icon-button@10.2.0
    - @khanacademy/wonder-blocks-tokens@10.4.0
    - @khanacademy/wonder-blocks-form@7.1.17
    - @khanacademy/wonder-blocks-typography@4.1.0

## 5.1.18

### Patch Changes

- Updated dependencies [dd76e7c]
- Updated dependencies [dd76e7c]
    - @khanacademy/wonder-blocks-typography@4.0.0
    - @khanacademy/wonder-blocks-tokens@10.3.0
    - @khanacademy/wonder-blocks-core@12.3.0
    - @khanacademy/wonder-blocks-form@7.1.16
    - @khanacademy/wonder-blocks-icon@5.1.4
    - @khanacademy/wonder-blocks-icon-button@10.1.1

## 5.1.17

### Patch Changes

- Updated dependencies [1338494]
- Updated dependencies [2779e43]
- Updated dependencies [1338494]
    - @khanacademy/wonder-blocks-tokens@10.2.1
    - @khanacademy/wonder-blocks-icon-button@10.1.0
    - @khanacademy/wonder-blocks-form@7.1.15
    - @khanacademy/wonder-blocks-typography@3.2.4

## 5.1.16

### Patch Changes

- Updated dependencies [c7d95bf]
- Updated dependencies [668093b]
- Updated dependencies [668093b]
    - @khanacademy/wonder-blocks-tokens@10.2.0
    - @khanacademy/wonder-blocks-icon-button@10.0.0
    - @khanacademy/wonder-blocks-core@12.3.0
    - @khanacademy/wonder-blocks-form@7.1.14
    - @khanacademy/wonder-blocks-icon@5.1.4
    - @khanacademy/wonder-blocks-typography@3.2.3

## 5.1.15

### Patch Changes

- Updated dependencies [abf5496]
- Updated dependencies [a1be4c5]
- Updated dependencies [d00a6f1]
- Updated dependencies [abf5496]
- Updated dependencies [812c167]
    - @khanacademy/wonder-blocks-form@7.1.13
    - @khanacademy/wonder-blocks-tokens@10.1.0
    - @khanacademy/wonder-blocks-icon-button@9.0.7
    - @khanacademy/wonder-blocks-typography@3.2.2

## 5.1.14

### Patch Changes

- Updated dependencies [28fa0c0]
- Updated dependencies [28fa0c0]
- Updated dependencies [c9a0147]
    - @khanacademy/wonder-blocks-core@12.3.0
    - @khanacademy/wonder-blocks-icon-button@9.0.6
    - @khanacademy/wonder-blocks-form@7.1.12
    - @khanacademy/wonder-blocks-icon@5.1.4
    - @khanacademy/wonder-blocks-typography@3.2.1

## 5.1.13

### Patch Changes

- Updated dependencies [b9e4946]
- Updated dependencies [b9e4946]
- Updated dependencies [b9e4946]
    - @khanacademy/wonder-blocks-tokens@10.0.0
    - @khanacademy/wonder-blocks-typography@3.2.0
    - @khanacademy/wonder-blocks-form@7.1.11
    - @khanacademy/wonder-blocks-icon-button@9.0.5
    - @khanacademy/wonder-blocks-core@12.2.1
    - @khanacademy/wonder-blocks-icon@5.1.3

## 5.1.12

### Patch Changes

- @khanacademy/wonder-blocks-icon-button@9.0.4

## 5.1.11

### Patch Changes

- Updated dependencies [2656fd4]
- Updated dependencies [7bbf311]
- Updated dependencies [6018552]
- Updated dependencies [7bbf311]
- Updated dependencies [7bbf311]
- Updated dependencies [7f79943]
    - @khanacademy/wonder-blocks-tokens@9.0.0
    - @khanacademy/wonder-blocks-form@7.1.10
    - @khanacademy/wonder-blocks-icon-button@9.0.3

## 5.1.10

### Patch Changes

- Updated dependencies [e63adea]
- Updated dependencies [e63adea]
- Updated dependencies [72c47d8]
    - @khanacademy/wonder-blocks-tokens@8.0.0
    - @khanacademy/wonder-blocks-icon-button@9.0.2
    - @khanacademy/wonder-blocks-form@7.1.9

## 5.1.9

### Patch Changes

- e8ccf60: Update `borderRadius` styles to use new `border.radius` tokens
- Updated dependencies [e8ccf60]
- Updated dependencies [e8ccf60]
    - @khanacademy/wonder-blocks-icon-button@9.0.1
    - @khanacademy/wonder-blocks-form@7.1.8
    - @khanacademy/wonder-blocks-tokens@7.0.0

## 5.1.8

### Patch Changes

- Updated dependencies [38c926c]
    - @khanacademy/wonder-blocks-icon-button@9.0.0
    - @khanacademy/wonder-blocks-core@12.2.1
    - @khanacademy/wonder-blocks-form@7.1.7

## 5.1.7

### Patch Changes

- Updated dependencies [24bf12f]
    - @khanacademy/wonder-blocks-tokens@6.0.0
    - @khanacademy/wonder-blocks-form@7.1.6
    - @khanacademy/wonder-blocks-icon-button@8.0.1

## 5.1.6

### Patch Changes

- 4846e9c: Update icon buttons to use the new mapping (from `primary` to `tertiary`)
- Updated dependencies [3dc5dac]
- Updated dependencies [4846e9c]
- Updated dependencies [4846e9c]
    - @khanacademy/wonder-blocks-tokens@5.2.0
    - @khanacademy/wonder-blocks-icon-button@8.0.0
    - @khanacademy/wonder-blocks-form@7.1.5

## 5.1.5

### Patch Changes

- Updated dependencies [61f7837]
- Updated dependencies [86e1901]
- Updated dependencies [3cacbe7]
- Updated dependencies [4887c59]
    - @khanacademy/wonder-blocks-icon-button@7.0.0

## 5.1.4

### Patch Changes

- 1d7be37: Use pnpm catalog to pin dependency versions across packages
- Updated dependencies [999101f]
- Updated dependencies [1d7be37]
- Updated dependencies [999101f]
    - @khanacademy/wonder-blocks-icon-button@6.1.4
    - @khanacademy/wonder-blocks-typography@3.1.3
    - @khanacademy/wonder-blocks-core@12.2.1
    - @khanacademy/wonder-blocks-form@7.1.4
    - @khanacademy/wonder-blocks-icon@5.1.3
    - @khanacademy/wonder-blocks-tokens@5.1.1

## 5.1.3

### Patch Changes

- Updated dependencies [507cf2f]
    - @khanacademy/wonder-blocks-tokens@5.1.0
    - @khanacademy/wonder-blocks-form@7.1.3
    - @khanacademy/wonder-blocks-icon-button@6.1.3

## 5.1.2

### Patch Changes

- 7bb37a2: Update component docs to include labelling guidelines
- 051f0f8: Rework action.disabled tokens to include properties per kind (border, background, foreground).
- Updated dependencies [ed26d66]
- Updated dependencies [5655b9f]
- Updated dependencies [5655b9f]
- Updated dependencies [8f53293]
- Updated dependencies [7bb37a2]
- Updated dependencies [051f0f8]
- Updated dependencies [e1b78db]
- Updated dependencies [8f53293]
- Updated dependencies [051f0f8]
- Updated dependencies [7bb37a2]
    - @khanacademy/wonder-blocks-core@12.2.0
    - @khanacademy/wonder-blocks-tokens@5.0.0
    - @khanacademy/wonder-blocks-icon-button@6.1.2
    - @khanacademy/wonder-blocks-form@7.1.2
    - @khanacademy/wonder-blocks-icon@5.1.2
    - @khanacademy/wonder-blocks-typography@3.1.2

## 5.1.1

### Patch Changes

- ee8d95a: Rollback rollup version from v4 to v2 to prevent an issue with CJS builds in unit tests
- Updated dependencies [ee8d95a]
    - @khanacademy/wonder-blocks-core@12.1.1
    - @khanacademy/wonder-blocks-form@7.1.1
    - @khanacademy/wonder-blocks-icon@5.1.1
    - @khanacademy/wonder-blocks-icon-button@6.1.1
    - @khanacademy/wonder-blocks-tokens@4.2.1
    - @khanacademy/wonder-blocks-typography@3.1.1

## 5.1.0

### Minor Changes

- f03298f: Tooling:

    - Switching to `pnpm`.
    - Upgrading `rollup` to v4 and `@babel/runtime` to match the current webapp version.

### Patch Changes

- bb2a026: pnpm: Switch to workspace protocol to handle dependency versions with changesets on monorepo setup"
- Updated dependencies [969864b]
- Updated dependencies [bb2a026]
- Updated dependencies [f03298f]
    - @khanacademy/wonder-blocks-icon-button@6.1.0
    - @khanacademy/wonder-blocks-core@12.1.0
    - @khanacademy/wonder-blocks-form@7.1.0
    - @khanacademy/wonder-blocks-icon@5.1.0
    - @khanacademy/wonder-blocks-typography@3.1.0
    - @khanacademy/wonder-blocks-tokens@4.2.0

## 5.0.3

### Patch Changes

- Updated dependencies [0199324d]
    - @khanacademy/wonder-blocks-core@12.0.0
    - @khanacademy/wonder-blocks-form@7.0.2
    - @khanacademy/wonder-blocks-icon-button@6.0.9
    - @khanacademy/wonder-blocks-icon@5.0.6
    - @khanacademy/wonder-blocks-typography@3.0.6

## 5.0.2

### Patch Changes

- Updated dependencies [c1f420ad]
    - @khanacademy/wonder-blocks-icon-button@6.0.8

## 5.0.1

### Patch Changes

- Updated dependencies [8cfaeab0]
- Updated dependencies [c162abb4]
- Updated dependencies [c162abb4]
- Updated dependencies [8cfaeab0]
    - @khanacademy/wonder-blocks-tokens@4.1.0
    - @khanacademy/wonder-blocks-form@7.0.1
    - @khanacademy/wonder-blocks-icon-button@6.0.7

## 5.0.0

### Major Changes

- 8d26588f: Remove `light` variant from SearchField as it is no longer needed/used.

### Patch Changes

- Updated dependencies [0de25cd8]
- Updated dependencies [8d26588f]
    - @khanacademy/wonder-blocks-tokens@4.0.0
    - @khanacademy/wonder-blocks-form@7.0.0
    - @khanacademy/wonder-blocks-icon-button@6.0.6

## 4.0.6

### Patch Changes

- Updated dependencies [d9bc865b]
- Updated dependencies [d9bc865b]
    - @khanacademy/wonder-blocks-form@6.0.6

## 4.0.5

### Patch Changes

- Updated dependencies [7516b239]
    - @khanacademy/wonder-blocks-core@11.1.0
    - @khanacademy/wonder-blocks-form@6.0.5
    - @khanacademy/wonder-blocks-icon@5.0.5
    - @khanacademy/wonder-blocks-icon-button@6.0.5
    - @khanacademy/wonder-blocks-typography@3.0.5

## 4.0.4

### Patch Changes

- 11a0f5c6: No functional changes. Adding prepublishOnly script.
- Updated dependencies [11a0f5c6]
    - @khanacademy/wonder-blocks-icon-button@6.0.4
    - @khanacademy/wonder-blocks-typography@3.0.4
    - @khanacademy/wonder-blocks-tokens@3.0.1
    - @khanacademy/wonder-blocks-core@11.0.1
    - @khanacademy/wonder-blocks-form@6.0.4
    - @khanacademy/wonder-blocks-icon@5.0.4

## 4.0.3

### Patch Changes

- Updated dependencies [53b41970]
    - @khanacademy/wonder-blocks-form@6.0.3

## 4.0.2

### Patch Changes

- Updated dependencies [361cb52b]
    - @khanacademy/wonder-blocks-form@6.0.2

## 4.0.1

### Patch Changes

- Updated dependencies [d23c9c5f]
    - @khanacademy/wonder-blocks-core@11.0.0
    - @khanacademy/wonder-blocks-form@6.0.1
    - @khanacademy/wonder-blocks-icon@5.0.3
    - @khanacademy/wonder-blocks-icon-button@6.0.3
    - @khanacademy/wonder-blocks-typography@3.0.3

## 4.0.0

### Major Changes

- 56d961f1: - Migrate Wonder Blocks components off old id providers and onto new `Id` component

### Patch Changes

- b6009b77: Deprecate the ID provider and unique ID utilities
- Updated dependencies [b6009b77]
- Updated dependencies [897686bc]
- Updated dependencies [56d961f1]
    - @khanacademy/wonder-blocks-core@10.0.0
    - @khanacademy/wonder-blocks-form@6.0.0
    - @khanacademy/wonder-blocks-icon@5.0.2
    - @khanacademy/wonder-blocks-icon-button@6.0.2
    - @khanacademy/wonder-blocks-typography@3.0.2

## 3.1.2

### Patch Changes

- Updated dependencies [2a9c2fa8]
    - @khanacademy/wonder-blocks-form@5.0.2

## 3.1.1

### Patch Changes

- Updated dependencies [f4abd572]
- Updated dependencies [0955be7e]
    - @khanacademy/wonder-blocks-core@9.0.0
    - @khanacademy/wonder-blocks-icon-button@6.0.1
    - @khanacademy/wonder-blocks-form@5.0.1
    - @khanacademy/wonder-blocks-icon@5.0.1
    - @khanacademy/wonder-blocks-typography@3.0.1

## 3.1.0

### Minor Changes

- e9a119a8: # SearchField

    - Adds `error`, `instantValidation`, `validate`, and `onValidate` props to be consistent with form components.
    - Refine magnifying glass icon styling to make it match Figma more (smaller, bold icon, spacing, update disabled state)
    - Hide the clear button if the SearchField is disabled

### Patch Changes

- 257b6bc3: SearchField: Remove "-field" that was automatically appended to the id.

## 3.0.0

### Major Changes

- e6abdd17: Upgrade to React 18

### Patch Changes

- Updated dependencies [e6abdd17]
    - @khanacademy/wonder-blocks-core@8.0.0
    - @khanacademy/wonder-blocks-form@5.0.0
    - @khanacademy/wonder-blocks-icon@5.0.0
    - @khanacademy/wonder-blocks-icon-button@6.0.0
    - @khanacademy/wonder-blocks-tokens@3.0.0
    - @khanacademy/wonder-blocks-typography@3.0.0

## 2.3.6

### Patch Changes

- Updated dependencies [9ed7bd5b]
- Updated dependencies [cdcfe1ba]
- Updated dependencies [21f6779a]
- Updated dependencies [486c6a80]
    - @khanacademy/wonder-blocks-form@4.11.0

## 2.3.5

### Patch Changes

- Updated dependencies [c1110599]
    - @khanacademy/wonder-blocks-icon@4.2.0
    - @khanacademy/wonder-blocks-form@4.10.3
    - @khanacademy/wonder-blocks-icon-button@5.6.2

## 2.3.4

### Patch Changes

- Updated dependencies [6999fd39]
    - @khanacademy/wonder-blocks-tokens@2.1.0
    - @khanacademy/wonder-blocks-form@4.10.2
    - @khanacademy/wonder-blocks-icon-button@5.6.1

## 2.3.3

### Patch Changes

- Updated dependencies [8c861955]
- Updated dependencies [0b3a28a7]
    - @khanacademy/wonder-blocks-form@4.10.1

## 2.3.2

### Patch Changes

- Updated dependencies [7a98815b]
    - @khanacademy/wonder-blocks-form@4.10.0

## 2.3.1

### Patch Changes

- Updated dependencies [75da0046]
    - @khanacademy/wonder-blocks-icon-button@5.6.0

## 2.3.0

### Minor Changes

- 659a031d: Add onKeyUp prop to the `SearchField` component

### Patch Changes

- Updated dependencies [3463bde3]
    - @khanacademy/wonder-blocks-icon-button@5.5.0

## 2.2.27

### Patch Changes

- Updated dependencies [61dc4448]
- Updated dependencies [2dfd5eb6]
    - @khanacademy/wonder-blocks-form@4.9.4

## 2.2.26

### Patch Changes

- 02a1b298: Make sure we don't package tsconfig and tsbuildinfo files
- Updated dependencies [02a1b298]
    - @khanacademy/wonder-blocks-core@7.0.1
    - @khanacademy/wonder-blocks-form@4.9.3
    - @khanacademy/wonder-blocks-icon@4.1.5
    - @khanacademy/wonder-blocks-icon-button@5.4.1
    - @khanacademy/wonder-blocks-tokens@2.0.1
    - @khanacademy/wonder-blocks-typography@2.1.16

## 2.2.25

### Patch Changes

- Updated dependencies [9ec147a9]
- Updated dependencies [ea506e85]
    - @khanacademy/wonder-blocks-form@4.9.2
    - @khanacademy/wonder-blocks-icon-button@5.4.0

## 2.2.24

### Patch Changes

- Updated dependencies [982f6808]
- Updated dependencies [17f9a337]
- Updated dependencies [07f7f407]
    - @khanacademy/wonder-blocks-form@4.9.1
    - @khanacademy/wonder-blocks-core@7.0.0
    - @khanacademy/wonder-blocks-icon@4.1.4
    - @khanacademy/wonder-blocks-icon-button@5.3.5
    - @khanacademy/wonder-blocks-typography@2.1.15

## 2.2.23

### Patch Changes

- Updated dependencies [f17dc1ee]
- Updated dependencies [991eb43f]
- Updated dependencies [f7390d9d]
- Updated dependencies [f7390d9d]
    - @khanacademy/wonder-blocks-tokens@2.0.0
    - @khanacademy/wonder-blocks-form@4.9.0
    - @khanacademy/wonder-blocks-icon-button@5.3.4

## 2.2.22

### Patch Changes

- Updated dependencies [8ab0b734]
    - @khanacademy/wonder-blocks-form@4.8.1

## 2.2.21

### Patch Changes

- Updated dependencies [4215976f]
    - @khanacademy/wonder-blocks-form@4.8.0

## 2.2.20

### Patch Changes

- 559e82d5: Update to build tooling, generating smaller output
- Updated dependencies [559e82d5]
    - @khanacademy/wonder-blocks-core@6.4.3
    - @khanacademy/wonder-blocks-form@4.7.5
    - @khanacademy/wonder-blocks-icon@4.1.3
    - @khanacademy/wonder-blocks-icon-button@5.3.3
    - @khanacademy/wonder-blocks-tokens@1.3.1
    - @khanacademy/wonder-blocks-typography@2.1.14

## 2.2.19

### Patch Changes

- Updated dependencies [eab37b8b]
    - @khanacademy/wonder-blocks-core@6.4.2
    - @khanacademy/wonder-blocks-form@4.7.4
    - @khanacademy/wonder-blocks-icon@4.1.2
    - @khanacademy/wonder-blocks-icon-button@5.3.2
    - @khanacademy/wonder-blocks-typography@2.1.13

## 2.2.18

### Patch Changes

- @khanacademy/wonder-blocks-form@4.7.3
- @khanacademy/wonder-blocks-icon-button@5.3.1

## 2.2.17

### Patch Changes

- Updated dependencies [c8b273f0]
    - @khanacademy/wonder-blocks-form@4.7.2

## 2.2.16

### Patch Changes

- Updated dependencies [16e1635a]
    - @khanacademy/wonder-blocks-icon-button@5.3.0

## 2.2.15

### Patch Changes

- @khanacademy/wonder-blocks-form@4.7.1

## 2.2.14

### Patch Changes

- 01fce89e: Make `id` prop optional in `TextField`.
- Updated dependencies [01fce89e]
    - @khanacademy/wonder-blocks-form@4.7.0

## 2.2.13

### Patch Changes

- Updated dependencies [8fda4a73]
    - @khanacademy/wonder-blocks-form@4.6.2

## 2.2.12

### Patch Changes

- Updated dependencies [29563c0d]
    - @khanacademy/wonder-blocks-form@4.6.1

## 2.2.11

### Patch Changes

- Updated dependencies [5dfac06e]
- Updated dependencies [96515513]
    - @khanacademy/wonder-blocks-core@6.4.1
    - @khanacademy/wonder-blocks-form@4.6.0
    - @khanacademy/wonder-blocks-icon@4.1.1
    - @khanacademy/wonder-blocks-icon-button@5.2.2
    - @khanacademy/wonder-blocks-typography@2.1.12

## 2.2.10

### Patch Changes

- Updated dependencies [9bfeead9]
    - @khanacademy/wonder-blocks-tokens@1.3.0
    - @khanacademy/wonder-blocks-form@4.5.1
    - @khanacademy/wonder-blocks-icon-button@5.2.1

## 2.2.9

### Patch Changes

- Updated dependencies [58075352]
    - @khanacademy/wonder-blocks-icon-button@5.2.0
    - @khanacademy/wonder-blocks-core@6.4.0
    - @khanacademy/wonder-blocks-form@4.5.0
    - @khanacademy/wonder-blocks-icon@4.1.0
    - @khanacademy/wonder-blocks-typography@2.1.11

## 2.2.8

### Patch Changes

- Updated dependencies [41aa4074]
    - @khanacademy/wonder-blocks-form@4.4.8

## 2.2.7

### Patch Changes

- Updated dependencies [874081aa]
- Updated dependencies [874081aa]
- Updated dependencies [a9bf603a]
    - @khanacademy/wonder-blocks-tokens@1.2.0
    - @khanacademy/wonder-blocks-form@4.4.7
    - @khanacademy/wonder-blocks-icon-button@5.1.14

## 2.2.6

### Patch Changes

- @khanacademy/wonder-blocks-form@4.4.6

## 2.2.5

### Patch Changes

- @khanacademy/wonder-blocks-form@4.4.5
- @khanacademy/wonder-blocks-icon-button@5.1.13

## 2.2.4

### Patch Changes

- Updated dependencies [4cfb4977]
    - @khanacademy/wonder-blocks-tokens@1.1.0
    - @khanacademy/wonder-blocks-form@4.4.4
    - @khanacademy/wonder-blocks-icon-button@5.1.12

## 2.2.3

### Patch Changes

- @khanacademy/wonder-blocks-form@4.4.3
- @khanacademy/wonder-blocks-icon-button@5.1.11

## 2.2.2

### Patch Changes

- Updated dependencies [e83f8991]
    - @khanacademy/wonder-blocks-tokens@1.0.0
    - @khanacademy/wonder-blocks-form@4.4.2
    - @khanacademy/wonder-blocks-icon-button@5.1.10

## 2.2.1

### Patch Changes

- 60aba5b8: Update internal spacing references (from wb-spacing to wb-tokens)
- 7c51f377: Migrate wb-color imports to use tokens.color
- Updated dependencies [60aba5b8]
- Updated dependencies [7cd7f6cc]
- Updated dependencies [7c51f377]
- Updated dependencies [7cd7f6cc]
- Updated dependencies [7c51f377]
    - @khanacademy/wonder-blocks-form@4.4.1
    - @khanacademy/wonder-blocks-tokens@0.2.0
    - @khanacademy/wonder-blocks-icon-button@5.1.9

## 2.2.0

### Minor Changes

- 0c329565: `name` prop has been added to SearchField and TextField

### Patch Changes

- Updated dependencies [0c329565]
    - @khanacademy/wonder-blocks-form@4.4.0

## 2.1.27

### Patch Changes

- @khanacademy/wonder-blocks-icon-button@5.1.8

## 2.1.26

### Patch Changes

- Updated dependencies [23ab9f8c]
- Updated dependencies [6df21f71]
    - @khanacademy/wonder-blocks-icon@4.0.1
    - @khanacademy/wonder-blocks-core@6.3.1
    - @khanacademy/wonder-blocks-form@4.3.19
    - @khanacademy/wonder-blocks-icon-button@5.1.7
    - @khanacademy/wonder-blocks-typography@2.1.10

## 2.1.25

### Patch Changes

- Updated dependencies [9092363d]
    - @khanacademy/wonder-blocks-icon-button@5.1.6

## 2.1.24

### Patch Changes

- Updated dependencies [171e3b01]
    - @khanacademy/wonder-blocks-icon@4.0.0
    - @khanacademy/wonder-blocks-form@4.3.18
    - @khanacademy/wonder-blocks-icon-button@5.1.5

## 2.1.23

### Patch Changes

- Updated dependencies [96f675d2]
    - @khanacademy/wonder-blocks-icon@3.0.0
    - @khanacademy/wonder-blocks-form@4.3.17
    - @khanacademy/wonder-blocks-icon-button@5.1.4

## 2.1.22

### Patch Changes

- @khanacademy/wonder-blocks-icon-button@5.1.3

## 2.1.21

### Patch Changes

- @khanacademy/wonder-blocks-form@4.3.16
- @khanacademy/wonder-blocks-icon-button@5.1.2

## 2.1.20

### Patch Changes

- c8e9ce34: Add PhosphorIcon support (replace Icon)
- Updated dependencies [c8e9ce34]
    - @khanacademy/wonder-blocks-form@4.3.15
    - @khanacademy/wonder-blocks-icon-button@5.1.1

## 2.1.19

### Patch Changes

- Updated dependencies [ae97aeb6]
- Updated dependencies [22ccc5a9]
- Updated dependencies [0d875501]
    - @khanacademy/wonder-blocks-icon-button@5.1.0

## 2.1.18

### Patch Changes

- Updated dependencies [7055ca94]
    - @khanacademy/wonder-blocks-core@6.3.0
    - @khanacademy/wonder-blocks-form@4.3.14
    - @khanacademy/wonder-blocks-icon@2.2.1
    - @khanacademy/wonder-blocks-icon-button@5.0.1
    - @khanacademy/wonder-blocks-typography@2.1.9

## 2.1.17

### Patch Changes

- cc6b1950: Switch internal `IconButton` instances to use phosphor.
- Updated dependencies [cc6b1950]
    - @khanacademy/wonder-blocks-icon-button@5.0.0
    - @khanacademy/wonder-blocks-form@4.3.13

## 2.1.16

### Patch Changes

- Updated dependencies [ea0e7c02]
    - @khanacademy/wonder-blocks-icon@2.2.0
    - @khanacademy/wonder-blocks-form@4.3.12
    - @khanacademy/wonder-blocks-icon-button@4.2.2

## 2.1.15

### Patch Changes

- Updated dependencies [48d3c7e9]
    - @khanacademy/wonder-blocks-color@3.0.0
    - @khanacademy/wonder-blocks-form@4.3.11
    - @khanacademy/wonder-blocks-icon-button@4.2.1

## 2.1.14

### Patch Changes

- Updated dependencies [fb704043]
    - @khanacademy/wonder-blocks-icon-button@4.2.0
    - @khanacademy/wonder-blocks-form@4.3.10

## 2.1.13

### Patch Changes

- Updated dependencies [4b97b9a2]
    - @khanacademy/wonder-blocks-core@6.2.0
    - @khanacademy/wonder-blocks-form@4.3.9
    - @khanacademy/wonder-blocks-icon@2.1.6
    - @khanacademy/wonder-blocks-icon-button@4.1.9
    - @khanacademy/wonder-blocks-typography@2.1.8

## 2.1.12

### Patch Changes

- Updated dependencies [2871f0a9]
    - @khanacademy/wonder-blocks-core@6.1.1
    - @khanacademy/wonder-blocks-form@4.3.8
    - @khanacademy/wonder-blocks-icon@2.1.5
    - @khanacademy/wonder-blocks-icon-button@4.1.8
    - @khanacademy/wonder-blocks-typography@2.1.7

## 2.1.11

### Patch Changes

- Updated dependencies [efb59c29]
- Updated dependencies [8bc40ed2]
    - @khanacademy/wonder-blocks-core@6.1.0
    - @khanacademy/wonder-blocks-form@4.3.7
    - @khanacademy/wonder-blocks-icon@2.1.4
    - @khanacademy/wonder-blocks-icon-button@4.1.7
    - @khanacademy/wonder-blocks-typography@2.1.6

## 2.1.10

### Patch Changes

- Updated dependencies [f19da46e]
    - @khanacademy/wonder-blocks-core@6.0.2
    - @khanacademy/wonder-blocks-form@4.3.6
    - @khanacademy/wonder-blocks-icon@2.1.3
    - @khanacademy/wonder-blocks-icon-button@4.1.6
    - @khanacademy/wonder-blocks-typography@2.1.5

## 2.1.9

### Patch Changes

- Updated dependencies [1920feb8]
    - @khanacademy/wonder-blocks-core@6.0.1
    - @khanacademy/wonder-blocks-form@4.3.5
    - @khanacademy/wonder-blocks-icon-button@4.1.5
    - @khanacademy/wonder-blocks-icon@2.1.2
    - @khanacademy/wonder-blocks-typography@2.1.4

## 2.1.8

### Patch Changes

- @khanacademy/wonder-blocks-form@4.3.4
- @khanacademy/wonder-blocks-icon-button@4.1.4

## 2.1.7

### Patch Changes

- Updated dependencies [674a1e5c]
- Updated dependencies [674a1e5c]
    - @khanacademy/wonder-blocks-core@6.0.0
    - @khanacademy/wonder-blocks-form@4.3.3
    - @khanacademy/wonder-blocks-icon-button@4.1.3
    - @khanacademy/wonder-blocks-icon@2.1.1
    - @khanacademy/wonder-blocks-typography@2.1.3

## 2.1.6

### Patch Changes

- Updated dependencies [4f8133ed]
- Updated dependencies [ec6a33a4]
- Updated dependencies [1344436f]
    - @khanacademy/wonder-blocks-form@4.3.2
    - @khanacademy/wonder-blocks-icon@2.1.0
    - @khanacademy/wonder-blocks-core@5.4.0
    - @khanacademy/wonder-blocks-icon-button@4.1.2
    - @khanacademy/wonder-blocks-typography@2.1.2

## 2.1.5

### Patch Changes

- Updated dependencies [9f3752d4]
    - @khanacademy/wonder-blocks-icon-button@4.1.1
    - @khanacademy/wonder-blocks-typography@2.1.1
    - @khanacademy/wonder-blocks-core@5.3.1
    - @khanacademy/wonder-blocks-form@4.3.1
    - @khanacademy/wonder-blocks-icon@2.0.15

## 2.1.4

### Patch Changes

- Updated dependencies [b05c5344]
- Updated dependencies [0423a440]
- Updated dependencies [f84dfb23]
- Updated dependencies [c37b99aa]
- Updated dependencies [afd5a801]
- Updated dependencies [0992ff2b]
- Updated dependencies [13c48aa0]
- Updated dependencies [cade62f3]
- Updated dependencies [c4cef3e6]
- Updated dependencies [13f9de9c]
- Updated dependencies [a5116f0b]
- Updated dependencies [4c900085]
    - @khanacademy/wonder-blocks-form@4.3.0
    - @khanacademy/wonder-blocks-typography@2.1.0
    - @khanacademy/wonder-blocks-core@5.3.0
    - @khanacademy/wonder-blocks-icon-button@4.1.0
    - @khanacademy/wonder-blocks-icon@2.0.14

## 2.1.3

### Patch Changes

- @khanacademy/wonder-blocks-form@4.2.3
- @khanacademy/wonder-blocks-icon-button@4.0.14

## 2.1.2

### Patch Changes

- Updated dependencies [d4c412b5]
    - @khanacademy/wonder-blocks-core@5.2.3
    - @khanacademy/wonder-blocks-form@4.2.2
    - @khanacademy/wonder-blocks-icon@2.0.13
    - @khanacademy/wonder-blocks-icon-button@4.0.13
    - @khanacademy/wonder-blocks-typography@2.0.13

## 2.1.1

### Patch Changes

- Updated dependencies [64a188e3]
    - @khanacademy/wonder-blocks-core@5.2.2
    - @khanacademy/wonder-blocks-form@4.2.1
    - @khanacademy/wonder-blocks-icon@2.0.12
    - @khanacademy/wonder-blocks-icon-button@4.0.12
    - @khanacademy/wonder-blocks-typography@2.0.12

## 2.1.0

### Minor Changes

- 3f86013b: Add autocomplete prop to SearchField and TextField

### Patch Changes

- Updated dependencies [3f86013b]
    - @khanacademy/wonder-blocks-form@4.2.0

## 2.0.13

### Patch Changes

- Updated dependencies [5a1ea891]
- Updated dependencies [df9a10aa]
    - @khanacademy/wonder-blocks-core@5.2.1
    - @khanacademy/wonder-blocks-form@4.1.3
    - @khanacademy/wonder-blocks-icon@2.0.11
    - @khanacademy/wonder-blocks-icon-button@4.0.11
    - @khanacademy/wonder-blocks-typography@2.0.11

## 2.0.12

### Patch Changes

- Updated dependencies [43f6328d]
    - @khanacademy/wonder-blocks-form@4.1.2

## 2.0.11

### Patch Changes

- Updated dependencies [fa70c895]
- Updated dependencies [19ab0408]
- Updated dependencies [fa70c895]
    - @khanacademy/wonder-blocks-core@5.2.0
    - @khanacademy/wonder-blocks-form@4.1.1
    - @khanacademy/wonder-blocks-icon@2.0.10
    - @khanacademy/wonder-blocks-icon-button@4.0.10
    - @khanacademy/wonder-blocks-typography@2.0.10

## 2.0.10

### Patch Changes

- Updated dependencies [ffe3758d]
    - @khanacademy/wonder-blocks-form@4.1.0

## 2.0.9

### Patch Changes

- Updated dependencies [d0f0ce7e]
- Updated dependencies [1269f6e0]
- Updated dependencies [3c400719]
- Updated dependencies [a6164ed0]
- Updated dependencies [f71343d6]
    - @khanacademy/wonder-blocks-form@4.0.9
    - @khanacademy/wonder-blocks-core@5.1.0
    - @khanacademy/wonder-blocks-icon@2.0.9
    - @khanacademy/wonder-blocks-icon-button@4.0.9
    - @khanacademy/wonder-blocks-typography@2.0.9

## 2.0.8

### Patch Changes

- @khanacademy/wonder-blocks-form@4.0.8
- @khanacademy/wonder-blocks-icon@2.0.8
- @khanacademy/wonder-blocks-icon-button@4.0.8
- @khanacademy/wonder-blocks-typography@2.0.8

## 2.0.7

### Patch Changes

- @khanacademy/wonder-blocks-form@4.0.7
- @khanacademy/wonder-blocks-icon@2.0.7
- @khanacademy/wonder-blocks-icon-button@4.0.7
- @khanacademy/wonder-blocks-typography@2.0.7

## 2.0.6

### Patch Changes

- c20f48f3: Don't transpile classes when building bundles
- Updated dependencies [c20f48f3]
    - @khanacademy/wonder-blocks-core@5.0.4
    - @khanacademy/wonder-blocks-form@4.0.6
    - @khanacademy/wonder-blocks-icon@2.0.6
    - @khanacademy/wonder-blocks-icon-button@4.0.6
    - @khanacademy/wonder-blocks-typography@2.0.6

## 2.0.5

### Patch Changes

- @khanacademy/wonder-blocks-form@4.0.5
- @khanacademy/wonder-blocks-icon@2.0.5
- @khanacademy/wonder-blocks-icon-button@4.0.5
- @khanacademy/wonder-blocks-typography@2.0.5

## 2.0.4

### Patch Changes

- @khanacademy/wonder-blocks-form@4.0.4
- @khanacademy/wonder-blocks-icon@2.0.4
- @khanacademy/wonder-blocks-icon-button@4.0.4
- @khanacademy/wonder-blocks-typography@2.0.4

## 2.0.3

### Patch Changes

- Updated dependencies [b281e2eb]
    - @khanacademy/wonder-blocks-core@5.0.3
    - @khanacademy/wonder-blocks-form@4.0.3
    - @khanacademy/wonder-blocks-icon@2.0.3
    - @khanacademy/wonder-blocks-icon-button@4.0.3
    - @khanacademy/wonder-blocks-typography@2.0.3

## 2.0.2

### Patch Changes

- Updated dependencies [21ce20c7]
    - @khanacademy/wonder-blocks-core@5.0.2
    - @khanacademy/wonder-blocks-form@4.0.2
    - @khanacademy/wonder-blocks-icon@2.0.2
    - @khanacademy/wonder-blocks-icon-button@4.0.2
    - @khanacademy/wonder-blocks-typography@2.0.2

## 2.0.1

### Patch Changes

- d4c2b18c: Fix a variety of issues with Flow types generated by flowgen
- Updated dependencies [ccb6fe00]
- Updated dependencies [d4c2b18c]
    - @khanacademy/wonder-blocks-core@5.0.1
    - @khanacademy/wonder-blocks-form@4.0.1
    - @khanacademy/wonder-blocks-icon@2.0.1
    - @khanacademy/wonder-blocks-icon-button@4.0.1
    - @khanacademy/wonder-blocks-typography@2.0.1
    - @khanacademy/wonder-blocks-color@2.0.1
    - @khanacademy/wonder-blocks-spacing@4.0.1

## 2.0.0

### Major Changes

- 1ca4d7e3: Fix minor issue with generate Flow types (this is a major bump b/c I forgot to do one after doing the TS conversion)

### Patch Changes

- Updated dependencies [1ca4d7e3]
    - @khanacademy/wonder-blocks-color@2.0.0
    - @khanacademy/wonder-blocks-core@5.0.0
    - @khanacademy/wonder-blocks-form@4.0.0
    - @khanacademy/wonder-blocks-icon@2.0.0
    - @khanacademy/wonder-blocks-icon-button@4.0.0
    - @khanacademy/wonder-blocks-spacing@4.0.0
    - @khanacademy/wonder-blocks-typography@2.0.0

## 1.0.22

### Patch Changes

- b5ba5568: Ensure that flow lib defs use React.ElementConfig<> isntead of JSX.LibraryManagedAttributes<>
- Updated dependencies [b5ba5568]
    - @khanacademy/wonder-blocks-color@1.2.3
    - @khanacademy/wonder-blocks-core@4.9.1
    - @khanacademy/wonder-blocks-form@3.1.14
    - @khanacademy/wonder-blocks-icon@1.2.40
    - @khanacademy/wonder-blocks-icon-button@3.4.24
    - @khanacademy/wonder-blocks-spacing@3.0.7
    - @khanacademy/wonder-blocks-typography@1.1.41

## 1.0.21

### Patch Changes

- Updated dependencies [779b031d]
    - @khanacademy/wonder-blocks-core@4.9.0
    - @khanacademy/wonder-blocks-form@3.1.13
    - @khanacademy/wonder-blocks-icon@1.2.39
    - @khanacademy/wonder-blocks-icon-button@3.4.23
    - @khanacademy/wonder-blocks-typography@1.1.40

## 1.0.20

### Patch Changes

- d816af08: Update build and test configs use TypeScript
- 3891f544: Update babel config to include plugins that Storybook needed
- 0d28bb1c: Configured TypeScript
- 3d05f764: Fix HOCs and other type errors
- c2ec4902: Update eslint configuration, fix lint
- 2983c05b: Include 'types' field in package.json
- 77ff6a66: Generate Flow types from TypeScript types
- ec8d4b7f: Fix miscellaneous TypeScript errors
- Updated dependencies [d816af08]
- Updated dependencies [3891f544]
- Updated dependencies [3813715d]
- Updated dependencies [0d28bb1c]
- Updated dependencies [873f4a14]
- Updated dependencies [3d05f764]
- Updated dependencies [c2ec4902]
- Updated dependencies [2983c05b]
- Updated dependencies [77ff6a66]
- Updated dependencies [ec8d4b7f]
    - @khanacademy/wonder-blocks-color@1.2.2
    - @khanacademy/wonder-blocks-core@4.8.0
    - @khanacademy/wonder-blocks-form@3.1.12
    - @khanacademy/wonder-blocks-icon@1.2.38
    - @khanacademy/wonder-blocks-icon-button@3.4.22
    - @khanacademy/wonder-blocks-spacing@3.0.6
    - @khanacademy/wonder-blocks-typography@1.1.39

## 1.0.19

### Patch Changes

- 91cb727c: Remove file extensions from imports
- Updated dependencies [91cb727c]
- Updated dependencies [91cb727c]
- Updated dependencies [91cb727c]
    - @khanacademy/wonder-blocks-icon@1.2.37
    - @khanacademy/wonder-blocks-color@1.2.1
    - @khanacademy/wonder-blocks-core@4.7.0
    - @khanacademy/wonder-blocks-form@3.1.11
    - @khanacademy/wonder-blocks-icon-button@3.4.21
    - @khanacademy/wonder-blocks-typography@1.1.38

## 1.0.18

### Patch Changes

- Updated dependencies [1a5624d4]
    - @khanacademy/wonder-blocks-icon@1.2.36
    - @khanacademy/wonder-blocks-form@3.1.10
    - @khanacademy/wonder-blocks-icon-button@3.4.20

## 1.0.17

### Patch Changes

- 496119f2: Cleanup WB interdependencies
- Updated dependencies [496119f2]
    - @khanacademy/wonder-blocks-core@4.6.2
    - @khanacademy/wonder-blocks-form@3.1.9
    - @khanacademy/wonder-blocks-icon@1.2.35
    - @khanacademy/wonder-blocks-icon-button@3.4.19
    - @khanacademy/wonder-blocks-typography@1.1.37

## 1.0.16

### Patch Changes

- @khanacademy/wonder-blocks-core@4.6.1
- @khanacademy/wonder-blocks-icon@1.2.34
- @khanacademy/wonder-blocks-icon-button@3.4.18
- @khanacademy/wonder-blocks-typography@1.1.36

## 1.0.15

### Patch Changes

- Updated dependencies [b561425a]
- Updated dependencies [a566e232]
- Updated dependencies [d2b21a6e]
    - @khanacademy/wonder-blocks-core@4.6.0
    - @khanacademy/wonder-blocks-icon@1.2.33
    - @khanacademy/wonder-blocks-icon-button@3.4.17
    - @khanacademy/wonder-blocks-typography@1.1.35

## 1.0.14

### Patch Changes

- @khanacademy/wonder-blocks-icon-button@3.4.16

## 1.0.13

### Patch Changes

- Updated dependencies [ceb111df]
    - @khanacademy/wonder-blocks-icon-button@3.4.15

## 1.0.12

### Patch Changes

- Updated dependencies [175a2dd2]
    - @khanacademy/wonder-blocks-core@4.5.0
    - @khanacademy/wonder-blocks-icon@1.2.32
    - @khanacademy/wonder-blocks-icon-button@3.4.14
    - @khanacademy/wonder-blocks-typography@1.1.34

## 1.0.11

### Patch Changes

- @khanacademy/wonder-blocks-icon-button@3.4.13

## 1.0.10

### Patch Changes

- Updated dependencies [3bae2aba]
    - @khanacademy/wonder-blocks-icon@1.2.31
    - @khanacademy/wonder-blocks-icon-button@3.4.12

## 1.0.9

### Patch Changes

- Updated dependencies [6ee20af9]
    - @khanacademy/wonder-blocks-core@4.4.0
    - @khanacademy/wonder-blocks-icon@1.2.30
    - @khanacademy/wonder-blocks-icon-button@3.4.11
    - @khanacademy/wonder-blocks-typography@1.1.33

## 1.0.8

### Patch Changes

- Updated dependencies [34c7aacb]
    - @khanacademy/wonder-blocks-color@1.2.0
    - @khanacademy/wonder-blocks-icon-button@3.4.10

## 1.0.7

### Patch Changes

- @khanacademy/wonder-blocks-icon-button@3.4.9

## 1.0.6

### Patch Changes

- Updated dependencies [83486dba]
    - @khanacademy/wonder-blocks-icon@1.2.29
    - @khanacademy/wonder-blocks-icon-button@3.4.8

## 1.0.5

### Patch Changes

- Updated dependencies [5f4a4297]
- Updated dependencies [2b96fd59]
    - @khanacademy/wonder-blocks-core@4.3.2
    - @khanacademy/wonder-blocks-icon@1.2.28
    - @khanacademy/wonder-blocks-icon-button@3.4.7
    - @khanacademy/wonder-blocks-typography@1.1.32

## 1.0.4

### Patch Changes

- b3960766: Made SearchField not anonymous

## 1.0.3

### Patch Changes

- @khanacademy/wonder-blocks-core@4.3.1
- @khanacademy/wonder-blocks-icon@1.2.27
- @khanacademy/wonder-blocks-icon-button@3.4.6
- @khanacademy/wonder-blocks-typography@1.1.31

## 1.0.2

### Patch Changes

- 9ecc853d: Wrap the field in a UniqueIDProvider

## 1.0.1

### Patch Changes

- 9f8ca907: Added forwardRef so it can be used by dropdown

## 1.0.0

### Major Changes

- 2d9198ff: Create SearchField component

### Minor Changes

- 80aebdc2: Adds `wonder-blocks-search-field` package
