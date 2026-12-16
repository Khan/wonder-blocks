# @khanacademy/wonder-blocks-birthday-picker

## 5.0.4

### Patch Changes

- Updated dependencies [f8c5ca4]
    - @khanacademy/wonder-blocks-layout@5.0.3
    - @khanacademy/wonder-blocks-dropdown@12.0.4

## 5.0.3

### Patch Changes

- @khanacademy/wonder-blocks-dropdown@12.0.3

## 5.0.2

### Patch Changes

- Updated dependencies [8b6afd4]
    - @khanacademy/wonder-blocks-core@13.1.1
    - @khanacademy/wonder-blocks-dropdown@12.0.2
    - @khanacademy/wonder-blocks-icon@7.0.2
    - @khanacademy/wonder-blocks-layout@5.0.2
    - @khanacademy/wonder-blocks-typography@6.0.2

## 5.0.1

### Patch Changes

- Updated dependencies [e3d0f64]
- Updated dependencies [107031d]
- Updated dependencies [d06a5e6]
    - @khanacademy/wonder-blocks-dropdown@12.0.1
    - @khanacademy/wonder-blocks-core@13.1.0
    - @khanacademy/wonder-blocks-tokens@18.4.0
    - @khanacademy/wonder-blocks-icon@7.0.1
    - @khanacademy/wonder-blocks-layout@5.0.1
    - @khanacademy/wonder-blocks-typography@6.0.1

## 5.0.0

### Major Changes

- f52e4cd: Add an `exports` map (`.` and `./css`) and `"sideEffects": ["**/*.css"]` to the package.json. `./css` is the component stylesheet. It's conditional: `import` resolves to `dist/es/index.css` and `require` to `dist/index.css`, the same copy each JS entry already loads, so importing `./css` too doesn't duplicate the CSS.

    **Breaking:** the new `exports` map blocks deep imports such as `@khanacademy/wonder-blocks-core/dist/...`. Import from the package root instead. No deep imports of these packages were found in Khan/frontend or Khan/perseus.

### Minor Changes

- cd0be20: Migrate `BirthdayPicker` from Aphrodite to CSS Modules (WB-2335, CSS Modules
  Phase 5 / Wave G). The public component API is unchanged: same props, DOM
  structure, and `style` / `dropdownStyle` overrides.

    - Styling now lives in `birthday-picker.module.css`, including the styles
      passed into each `SingleSelect`. The selects' minimum widths (110px, 167px
      with `monthYearOnly`, 100px for the day) are now classes instead of inline
      style objects.
    - Rules are nested under a marker class on the row and on the error row, so
      they beat `View`, `SingleSelect`'s wrapper and `BodyText` on specificity
      rather than stylesheet load order.
    - The small-screen (`xsOrSmaller`, ≤567px) stacked, full-width layout uses `!important`
      inside its `@media` block. That's the only way a layered rule can outrank
      the consumer's Aphrodite overrides, and it keeps the old behavior: on small
      screens the stacked layout wins over `style` / `dropdownStyle`, and on
      larger screens the consumer's overrides win.
    - **Behavior change (edge case):** a `minWidth` passed in `dropdownStyle` as
      an Aphrodite `StyleSheet` now applies on larger screens. Before, the
      component's own minimum width silently won over it, though a plain-object
      `dropdownStyle` already won.
    - The package now ships `dist/index.css` (auto side-effect import) and marks
      `**/*.css` as `sideEffects`. `aphrodite` is dropped from `peerDependencies`
      (the package no longer imports it).

### Patch Changes

- 0b6c478: Add breakpoint custom media queries for CSS. `@khanacademy/wonder-blocks-tokens/custom-media.css`
  defines one `@custom-media` per `breakpoint.mediaQuery` token (e.g.
  `@media (--wb-breakpoint-mediaQuery-mdOrLarger)`). Expand them at build time by
  adding `@csstools/postcss-global-data` (with
  `files: [require.resolve("@khanacademy/wonder-blocks-tokens/custom-media.css")]`)
  and `postcss-custom-media` to your PostCSS config. `NavigationTabItem` now uses the `mdOrLarger` breakpoint;
  its emitted query changes from `(width >= 682px)` to the equivalent
  `(min-width: 682px)`, matching the Aphrodite token and supporting Safari < 16.4.

    `BirthdayPicker` now stacks its selects at the `xsOrSmaller` breakpoint
    (`max-width: 567px`, previously a hard-coded `max-width: 520px`).

- 9652f57: Load each package's CSS after the CSS of the Wonder Blocks packages it depends
  on. The published JS imported its own `index.css` before its dependencies, so
  bundlers emitted, for example, Button's CSS before Typography's. Both sit in
  `@layer shared` with single-class selectors, so the later `BodyText` rule won and
  Button labels lost their own `font-weight`, `line-height` and `font-size`. The CSS
  import now comes after the dependency imports, matching the source order that
  Storybook already uses.
- Updated dependencies [0c6d97d]
- Updated dependencies [185dbbc]
- Updated dependencies [0b6c478]
- Updated dependencies [9652f57]
- Updated dependencies [aa5a8e1]
- Updated dependencies [f52e4cd]
- Updated dependencies [f52e4cd]
- Updated dependencies [647e025]
- Updated dependencies [b66b7b7]
- Updated dependencies [dbb8f0f]
- Updated dependencies [be9c311]
- Updated dependencies [b8a32c8]
- Updated dependencies [14e0d32]
- Updated dependencies [d5316c4]
- Updated dependencies [bcc10a1]
- Updated dependencies [ea22448]
- Updated dependencies [82ae405]
- Updated dependencies [ad52f4b]
- Updated dependencies [9c09ca7]
- Updated dependencies [a1002be]
- Updated dependencies [b9156f8]
- Updated dependencies [44dac93]
    - @khanacademy/wonder-blocks-tokens@18.3.0
    - @khanacademy/wonder-blocks-core@13.0.0
    - @khanacademy/wonder-blocks-dropdown@12.0.0
    - @khanacademy/wonder-blocks-icon@7.0.0
    - @khanacademy/wonder-blocks-layout@5.0.0
    - @khanacademy/wonder-blocks-typography@6.0.0

## 4.2.10

### Patch Changes

- Updated dependencies [5d07224]
    - @khanacademy/wonder-blocks-layout@4.0.0
    - @khanacademy/wonder-blocks-dropdown@11.0.4

## 4.2.9

### Patch Changes

- Updated dependencies [d4df210]
    - @khanacademy/wonder-blocks-tokens@18.2.1
    - @khanacademy/wonder-blocks-dropdown@11.0.3
    - @khanacademy/wonder-blocks-icon@6.0.5
    - @khanacademy/wonder-blocks-layout@3.2.3
    - @khanacademy/wonder-blocks-typography@5.0.8

## 4.2.8

### Patch Changes

- Updated dependencies [6f254fe]
    - @khanacademy/wonder-blocks-tokens@18.2.0
    - @khanacademy/wonder-blocks-dropdown@11.0.2
    - @khanacademy/wonder-blocks-icon@6.0.4
    - @khanacademy/wonder-blocks-layout@3.2.2
    - @khanacademy/wonder-blocks-typography@5.0.7

## 4.2.7

### Patch Changes

- @khanacademy/wonder-blocks-dropdown@11.0.1

## 4.2.6

### Patch Changes

- Updated dependencies [4e011ea]
    - @khanacademy/wonder-blocks-dropdown@11.0.0

## 4.2.5

### Patch Changes

- Updated dependencies [8739d20]
    - @khanacademy/wonder-blocks-dropdown@10.14.2

## 4.2.4

### Patch Changes

- Updated dependencies [53fee3b]
    - @khanacademy/wonder-blocks-config@0.7.1
    - @khanacademy/wonder-blocks-dropdown@10.14.1

## 4.2.3

### Patch Changes

- Updated dependencies [a2504f1]
- Updated dependencies [a2504f1]
- Updated dependencies [63e8d90]
- Updated dependencies [63e8d90]
    - @khanacademy/wonder-blocks-config@0.7.0
    - @khanacademy/wonder-blocks-dropdown@10.14.0

## 4.2.2

### Patch Changes

- Updated dependencies [88c9897]
    - @khanacademy/wonder-blocks-config@0.6.0
    - @khanacademy/wonder-blocks-dropdown@10.13.7

## 4.2.1

### Patch Changes

- @khanacademy/wonder-blocks-dropdown@10.13.6

## 4.2.0

### Minor Changes

- 6bd5d0c: The default month, day and year placeholders and the error message in BirthdayPicker now read translated strings from `WonderBlocksConfigProvider`. The `labels` prop overrides the built-in translations.

### Patch Changes

- Updated dependencies [6bd5d0c]
- Updated dependencies [8e11e83]
    - @khanacademy/wonder-blocks-config@0.5.0
    - @khanacademy/wonder-blocks-dropdown@10.13.5

## 4.1.73

### Patch Changes

- Updated dependencies [cbdc909]
- Updated dependencies [cbdc909]
    - @khanacademy/wonder-blocks-dropdown@10.13.4
    - @khanacademy/wonder-blocks-tokens@18.1.0
    - @khanacademy/wonder-blocks-icon@6.0.3
    - @khanacademy/wonder-blocks-layout@3.2.1
    - @khanacademy/wonder-blocks-typography@5.0.6

## 4.1.72

### Patch Changes

- Updated dependencies [8b93331]
    - @khanacademy/wonder-blocks-layout@3.2.0
    - @khanacademy/wonder-blocks-dropdown@10.13.3

## 4.1.71

### Patch Changes

- @khanacademy/wonder-blocks-dropdown@10.13.2

## 4.1.70

### Patch Changes

- 0600a87: Convert `BirthdayPicker` from a class component to a functional component
- Updated dependencies [4421914]
    - @khanacademy/wonder-blocks-dropdown@10.13.1

## 4.1.69

### Patch Changes

- Updated dependencies [4aef2da]
    - @khanacademy/wonder-blocks-dropdown@10.13.0

## 4.1.68

### Patch Changes

- @khanacademy/wonder-blocks-dropdown@10.12.7

## 4.1.67

### Patch Changes

- @khanacademy/wonder-blocks-dropdown@10.12.6

## 4.1.66

### Patch Changes

- @khanacademy/wonder-blocks-dropdown@10.12.5

## 4.1.65

### Patch Changes

- Updated dependencies [04522d4]
- Updated dependencies [5b4fed3]
    - @khanacademy/wonder-blocks-tokens@18.0.0
    - @khanacademy/wonder-blocks-dropdown@10.12.4
    - @khanacademy/wonder-blocks-icon@6.0.2
    - @khanacademy/wonder-blocks-layout@3.1.62
    - @khanacademy/wonder-blocks-typography@5.0.5
    - @khanacademy/wonder-blocks-core@12.5.0

## 4.1.64

### Patch Changes

- Updated dependencies [63dcc94]
    - @khanacademy/wonder-blocks-core@12.5.0
    - @khanacademy/wonder-blocks-dropdown@10.12.3
    - @khanacademy/wonder-blocks-icon@6.0.1
    - @khanacademy/wonder-blocks-layout@3.1.61
    - @khanacademy/wonder-blocks-typography@5.0.4

## 4.1.63

### Patch Changes

- @khanacademy/wonder-blocks-dropdown@10.12.2

## 4.1.62

### Patch Changes

- Updated dependencies [a1f5a09]
    - @khanacademy/wonder-blocks-icon@6.0.0
    - @khanacademy/wonder-blocks-dropdown@10.12.1

## 4.1.61

### Patch Changes

- Updated dependencies [ded1be1]
- Updated dependencies [b67be5c]
    - @khanacademy/wonder-blocks-dropdown@10.12.0

## 4.1.60

### Patch Changes

- Updated dependencies [357a19c]
- Updated dependencies [6e4158c]
    - @khanacademy/wonder-blocks-tokens@17.3.0
    - @khanacademy/wonder-blocks-dropdown@10.11.8
    - @khanacademy/wonder-blocks-icon@5.3.23
    - @khanacademy/wonder-blocks-layout@3.1.60
    - @khanacademy/wonder-blocks-typography@5.0.3

## 4.1.59

### Patch Changes

- Updated dependencies [3e7925e]
    - @khanacademy/wonder-blocks-tokens@17.2.0
    - @khanacademy/wonder-blocks-dropdown@10.11.7
    - @khanacademy/wonder-blocks-icon@5.3.22
    - @khanacademy/wonder-blocks-layout@3.1.59
    - @khanacademy/wonder-blocks-typography@5.0.2

## 4.1.58

### Patch Changes

- Updated dependencies [dfcf49b]
    - @khanacademy/wonder-blocks-tokens@17.1.0
    - @khanacademy/wonder-blocks-dropdown@10.11.6
    - @khanacademy/wonder-blocks-icon@5.3.21
    - @khanacademy/wonder-blocks-layout@3.1.58
    - @khanacademy/wonder-blocks-typography@5.0.1

## 4.1.57

### Patch Changes

- Updated dependencies [f1cd1ce]
- Updated dependencies [9d8e5e3]
- Updated dependencies [9d8e5e3]
    - @khanacademy/wonder-blocks-icon@5.3.20
    - @khanacademy/wonder-blocks-tokens@17.0.0
    - @khanacademy/wonder-blocks-typography@5.0.0
    - @khanacademy/wonder-blocks-dropdown@10.11.5
    - @khanacademy/wonder-blocks-layout@3.1.57

## 4.1.56

### Patch Changes

- Updated dependencies [77ba389]
    - @khanacademy/wonder-blocks-dropdown@10.11.4

## 4.1.55

### Patch Changes

- Updated dependencies [0735aef]
    - @khanacademy/wonder-blocks-tokens@16.8.1
    - @khanacademy/wonder-blocks-dropdown@10.11.3
    - @khanacademy/wonder-blocks-icon@5.3.19
    - @khanacademy/wonder-blocks-layout@3.1.56
    - @khanacademy/wonder-blocks-typography@4.3.9

## 4.1.54

### Patch Changes

- @khanacademy/wonder-blocks-dropdown@10.11.2

## 4.1.53

### Patch Changes

- Updated dependencies [f13552a]
    - @khanacademy/wonder-blocks-tokens@16.8.0
    - @khanacademy/wonder-blocks-dropdown@10.11.1
    - @khanacademy/wonder-blocks-icon@5.3.18
    - @khanacademy/wonder-blocks-layout@3.1.55
    - @khanacademy/wonder-blocks-typography@4.3.8

## 4.1.52

### Patch Changes

- Updated dependencies [ddcaaeb]
- Updated dependencies [0907f64]
- Updated dependencies [9773405]
- Updated dependencies [e6c705d]
- Updated dependencies [9773405]
- Updated dependencies [5928e1c]
- Updated dependencies [022e775]
- Updated dependencies [e181c15]
- Updated dependencies [022e775]
- Updated dependencies [8413cfe]
- Updated dependencies [c033245]
- Updated dependencies [a2bbc0a]
    - @khanacademy/wonder-blocks-icon@5.3.17
    - @khanacademy/wonder-blocks-tokens@16.7.0
    - @khanacademy/wonder-blocks-dropdown@10.11.0
    - @khanacademy/wonder-blocks-layout@3.1.54
    - @khanacademy/wonder-blocks-typography@4.3.7

## 4.1.51

### Patch Changes

- Updated dependencies [d69335d]
    - @khanacademy/wonder-blocks-dropdown@10.10.0
    - @khanacademy/wonder-blocks-core@12.4.4

## 4.1.50

### Patch Changes

- Updated dependencies [1fdc9db]
- Updated dependencies [a676ce6]
    - @khanacademy/wonder-blocks-dropdown@10.9.2
    - @khanacademy/wonder-blocks-tokens@16.6.0
    - @khanacademy/wonder-blocks-icon@5.3.16
    - @khanacademy/wonder-blocks-layout@3.1.53
    - @khanacademy/wonder-blocks-typography@4.3.6

## 4.1.49

### Patch Changes

- 40cb70f: Add `require-logical-properties-for-rtl` ESLint rule to `eslint-plugin-wonder-blocks` recommended config, and migrate all Wonder Blocks component source files to use CSS logical properties for improved RTL layout support.
- 40cb70f: Enable RTL logical-properties ESLint rule in recommended config
- Updated dependencies [40cb70f]
- Updated dependencies [40cb70f]
    - @khanacademy/wonder-blocks-core@12.4.4
    - @khanacademy/wonder-blocks-dropdown@10.9.1
    - @khanacademy/wonder-blocks-icon@5.3.15
    - @khanacademy/wonder-blocks-layout@3.1.52
    - @khanacademy/wonder-blocks-typography@4.3.5

## 4.1.48

### Patch Changes

- Updated dependencies [44bde5e]
- Updated dependencies [27a211d]
    - @khanacademy/wonder-blocks-tokens@16.5.0
    - @khanacademy/wonder-blocks-dropdown@10.9.0
    - @khanacademy/wonder-blocks-icon@5.3.14
    - @khanacademy/wonder-blocks-layout@3.1.51
    - @khanacademy/wonder-blocks-typography@4.3.4

## 4.1.47

### Patch Changes

- Updated dependencies [245229a]
    - @khanacademy/wonder-blocks-tokens@16.4.1
    - @khanacademy/wonder-blocks-dropdown@10.8.9
    - @khanacademy/wonder-blocks-icon@5.3.13
    - @khanacademy/wonder-blocks-layout@3.1.50
    - @khanacademy/wonder-blocks-typography@4.3.3

## 4.1.46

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
    - @khanacademy/wonder-blocks-layout@3.1.49
    - @khanacademy/wonder-blocks-tokens@16.4.0
    - @khanacademy/wonder-blocks-dropdown@10.8.8
    - @khanacademy/wonder-blocks-icon@5.3.12
    - @khanacademy/wonder-blocks-typography@4.3.2

## 4.1.45

### Patch Changes

- Updated dependencies [40f217b]
    - @khanacademy/wonder-blocks-tokens@16.3.0
    - @khanacademy/wonder-blocks-dropdown@10.8.7
    - @khanacademy/wonder-blocks-icon@5.3.11
    - @khanacademy/wonder-blocks-layout@3.1.48
    - @khanacademy/wonder-blocks-typography@4.3.1

## 4.1.44

### Patch Changes

- @khanacademy/wonder-blocks-dropdown@10.8.6

## 4.1.43

### Patch Changes

- 00e6dda: Updates internal WB typography references to use the new system (Heading and BodyText)
- Updated dependencies [488728a]
- Updated dependencies [00e6dda]
    - @khanacademy/wonder-blocks-tokens@16.2.0
    - @khanacademy/wonder-blocks-typography@4.3.0
    - @khanacademy/wonder-blocks-dropdown@10.8.5
    - @khanacademy/wonder-blocks-icon@5.3.10
    - @khanacademy/wonder-blocks-layout@3.1.47

## 4.1.42

### Patch Changes

- @khanacademy/wonder-blocks-dropdown@10.8.4

## 4.1.41

### Patch Changes

- @khanacademy/wonder-blocks-dropdown@10.8.3

## 4.1.40

### Patch Changes

- Updated dependencies [358eb9b]
    - @khanacademy/wonder-blocks-tokens@16.1.0
    - @khanacademy/wonder-blocks-dropdown@10.8.2
    - @khanacademy/wonder-blocks-icon@5.3.9
    - @khanacademy/wonder-blocks-layout@3.1.46
    - @khanacademy/wonder-blocks-typography@4.2.31

## 4.1.39

### Patch Changes

- Updated dependencies [c75abe9]
- Updated dependencies [c75abe9]
- Updated dependencies [530d692]
    - @khanacademy/wonder-blocks-tokens@16.0.0
    - @khanacademy/wonder-blocks-dropdown@10.8.1
    - @khanacademy/wonder-blocks-icon@5.3.8
    - @khanacademy/wonder-blocks-layout@3.1.45
    - @khanacademy/wonder-blocks-typography@4.2.30

## 4.1.38

### Patch Changes

- Updated dependencies [9abc34a]
- Updated dependencies [a46a842]
- Updated dependencies [e0aaa9e]
    - @khanacademy/wonder-blocks-dropdown@10.8.0

## 4.1.37

### Patch Changes

- 12e04c3: Update component documentation for the `disabled` props to include details about `aria-disabled` being set internally to keep an element focusable while in a disabled state
- Updated dependencies [12e04c3]
    - @khanacademy/wonder-blocks-dropdown@10.7.1

## 4.1.36

### Patch Changes

- Updated dependencies [be1c83f]
    - @khanacademy/wonder-blocks-dropdown@10.7.0

## 4.1.35

### Patch Changes

- 8bb7ada: Updates styles to reflect new core.foreground tokens
- Updated dependencies [8bb7ada]
- Updated dependencies [8bb7ada]
    - @khanacademy/wonder-blocks-tokens@15.0.0
    - @khanacademy/wonder-blocks-dropdown@10.6.7
    - @khanacademy/wonder-blocks-icon@5.3.7
    - @khanacademy/wonder-blocks-layout@3.1.44
    - @khanacademy/wonder-blocks-typography@4.2.29

## 4.1.34

### Patch Changes

- Updated dependencies [d6ae5fb]
    - @khanacademy/wonder-blocks-core@12.4.3
    - @khanacademy/wonder-blocks-dropdown@10.6.6
    - @khanacademy/wonder-blocks-icon@5.3.6
    - @khanacademy/wonder-blocks-layout@3.1.43
    - @khanacademy/wonder-blocks-tokens@14.1.3
    - @khanacademy/wonder-blocks-typography@4.2.28

## 4.1.33

### Patch Changes

- @khanacademy/wonder-blocks-dropdown@10.6.5

## 4.1.32

### Patch Changes

- @khanacademy/wonder-blocks-dropdown@10.6.4

## 4.1.31

### Patch Changes

- @khanacademy/wonder-blocks-dropdown@10.6.3

## 4.1.30

### Patch Changes

- @khanacademy/wonder-blocks-dropdown@10.6.2

## 4.1.29

### Patch Changes

- @khanacademy/wonder-blocks-dropdown@10.6.1

## 4.1.28

### Patch Changes

- Updated dependencies [0530fb2]
    - @khanacademy/wonder-blocks-dropdown@10.6.0

## 4.1.27

### Patch Changes

- Updated dependencies [70d6c08]
- Updated dependencies [6d35175]
    - @khanacademy/wonder-blocks-tokens@14.1.3
    - @khanacademy/wonder-blocks-dropdown@10.5.6
    - @khanacademy/wonder-blocks-icon@5.3.5
    - @khanacademy/wonder-blocks-layout@3.1.42
    - @khanacademy/wonder-blocks-typography@4.2.27

## 4.1.26

### Patch Changes

- @khanacademy/wonder-blocks-dropdown@10.5.5

## 4.1.25

### Patch Changes

- Updated dependencies [415dd5a]
    - @khanacademy/wonder-blocks-dropdown@10.5.4

## 4.1.24

### Patch Changes

- @khanacademy/wonder-blocks-dropdown@10.5.3

## 4.1.23

### Patch Changes

- 8a36c70: Re-publish to publish with Trusted Publishing
- 3e0d137: Re-publishing via Trusted Publishing
- Updated dependencies [8a36c70]
- Updated dependencies [3e0d137]
    - @khanacademy/wonder-blocks-core@12.4.2
    - @khanacademy/wonder-blocks-dropdown@10.5.2
    - @khanacademy/wonder-blocks-icon@5.3.4
    - @khanacademy/wonder-blocks-layout@3.1.41
    - @khanacademy/wonder-blocks-tokens@14.1.2
    - @khanacademy/wonder-blocks-typography@4.2.26

## 4.1.22

### Patch Changes

- Updated dependencies [540371d]
    - @khanacademy/wonder-blocks-tokens@14.1.1
    - @khanacademy/wonder-blocks-dropdown@10.5.1
    - @khanacademy/wonder-blocks-icon@5.3.3
    - @khanacademy/wonder-blocks-layout@3.1.40
    - @khanacademy/wonder-blocks-typography@4.2.25

## 4.1.21

### Patch Changes

- Updated dependencies [a784e6c]
    - @khanacademy/wonder-blocks-dropdown@10.5.0

## 4.1.20

### Patch Changes

- Updated dependencies [272bf31]
    - @khanacademy/wonder-blocks-tokens@14.1.0
    - @khanacademy/wonder-blocks-dropdown@10.4.10
    - @khanacademy/wonder-blocks-icon@5.3.2
    - @khanacademy/wonder-blocks-layout@3.1.39
    - @khanacademy/wonder-blocks-typography@4.2.24

## 4.1.19

### Patch Changes

- @khanacademy/wonder-blocks-dropdown@10.4.9

## 4.1.18

### Patch Changes

- 6d5c485: Include provenance information when publishing to npmjs
- Updated dependencies [6d5c485]
    - @khanacademy/wonder-blocks-core@12.4.1
    - @khanacademy/wonder-blocks-dropdown@10.4.8
    - @khanacademy/wonder-blocks-icon@5.3.1
    - @khanacademy/wonder-blocks-layout@3.1.38
    - @khanacademy/wonder-blocks-tokens@14.0.1
    - @khanacademy/wonder-blocks-typography@4.2.23

## 4.1.17

### Patch Changes

- Updated dependencies [bfeaf57]
    - @khanacademy/wonder-blocks-dropdown@10.4.7

## 4.1.16

### Patch Changes

- @khanacademy/wonder-blocks-dropdown@10.4.6

## 4.1.15

### Patch Changes

- Updated dependencies [44f77b7]
    - @khanacademy/wonder-blocks-icon@5.3.0
    - @khanacademy/wonder-blocks-dropdown@10.4.5

## 4.1.14

### Patch Changes

- Updated dependencies [11eac78]
    - @khanacademy/wonder-blocks-dropdown@10.4.4

## 4.1.13

### Patch Changes

- @khanacademy/wonder-blocks-dropdown@10.4.3

## 4.1.12

### Patch Changes

- Updated dependencies [a558788]
    - @khanacademy/wonder-blocks-dropdown@10.4.2

## 4.1.11

### Patch Changes

- @khanacademy/wonder-blocks-dropdown@10.4.1

## 4.1.10

### Patch Changes

- Updated dependencies [6f24d7d]
    - @khanacademy/wonder-blocks-dropdown@10.4.0

## 4.1.9

### Patch Changes

- Updated dependencies [6963849]
- Updated dependencies [f627dca]
- Updated dependencies [f627dca]
- Updated dependencies [6963849]
    - @khanacademy/wonder-blocks-tokens@14.0.0
    - @khanacademy/wonder-blocks-dropdown@10.3.12
    - @khanacademy/wonder-blocks-icon@5.2.20
    - @khanacademy/wonder-blocks-layout@3.1.37
    - @khanacademy/wonder-blocks-typography@4.2.22

## 4.1.8

### Patch Changes

- @khanacademy/wonder-blocks-dropdown@10.3.11

## 4.1.7

### Patch Changes

- Updated dependencies [ede6085]
- Updated dependencies [a70f274]
    - @khanacademy/wonder-blocks-tokens@13.0.0
    - @khanacademy/wonder-blocks-dropdown@10.3.10
    - @khanacademy/wonder-blocks-icon@5.2.19
    - @khanacademy/wonder-blocks-layout@3.1.36
    - @khanacademy/wonder-blocks-typography@4.2.21

## 4.1.6

### Patch Changes

- @khanacademy/wonder-blocks-dropdown@10.3.9

## 4.1.5

### Patch Changes

- Updated dependencies [1feec01]
    - @khanacademy/wonder-blocks-dropdown@10.3.8
    - @khanacademy/wonder-blocks-tokens@12.2.1
    - @khanacademy/wonder-blocks-icon@5.2.18
    - @khanacademy/wonder-blocks-layout@3.1.35
    - @khanacademy/wonder-blocks-typography@4.2.20

## 4.1.4

### Patch Changes

- @khanacademy/wonder-blocks-dropdown@10.3.7

## 4.1.3

### Patch Changes

- Updated dependencies [5a02279]
- Updated dependencies [aa6ad92]
- Updated dependencies [aa6ad92]
    - @khanacademy/wonder-blocks-tokens@12.2.0
    - @khanacademy/wonder-blocks-dropdown@10.3.6
    - @khanacademy/wonder-blocks-icon@5.2.17
    - @khanacademy/wonder-blocks-layout@3.1.34
    - @khanacademy/wonder-blocks-typography@4.2.19

## 4.1.2

### Patch Changes

- Updated dependencies [4aad557]
    - @khanacademy/wonder-blocks-tokens@12.1.0
    - @khanacademy/wonder-blocks-dropdown@10.3.5
    - @khanacademy/wonder-blocks-icon@5.2.16
    - @khanacademy/wonder-blocks-layout@3.1.33
    - @khanacademy/wonder-blocks-typography@4.2.18

## 4.1.1

### Patch Changes

- Updated dependencies [490a2bd]
    - @khanacademy/wonder-blocks-dropdown@10.3.4

## 4.1.0

### Minor Changes

- c808484: Adds a `locale` prop to `BirthdayPicker` to better support i18n. Defaults to `navigator.language` if not provided

## 4.0.32

### Patch Changes

- Updated dependencies [1334e74]
    - @khanacademy/wonder-blocks-core@12.4.0
    - @khanacademy/wonder-blocks-dropdown@10.3.3
    - @khanacademy/wonder-blocks-icon@5.2.15
    - @khanacademy/wonder-blocks-layout@3.1.32
    - @khanacademy/wonder-blocks-typography@4.2.17

## 4.0.31

### Patch Changes

- @khanacademy/wonder-blocks-dropdown@10.3.2

## 4.0.30

### Patch Changes

- Updated dependencies [e559ab0]
- Updated dependencies [98f4272]
- Updated dependencies [b3dd28f]
- Updated dependencies [3c3d8fb]
    - @khanacademy/wonder-blocks-tokens@12.0.2
    - @khanacademy/wonder-blocks-dropdown@10.3.1
    - @khanacademy/wonder-blocks-icon@5.2.14
    - @khanacademy/wonder-blocks-layout@3.1.31
    - @khanacademy/wonder-blocks-typography@4.2.16

## 4.0.29

### Patch Changes

- Updated dependencies [9aad939]
- Updated dependencies [9aad939]
- Updated dependencies [40c0068]
    - @khanacademy/wonder-blocks-dropdown@10.3.0
    - @khanacademy/wonder-blocks-tokens@12.0.1
    - @khanacademy/wonder-blocks-icon@5.2.13
    - @khanacademy/wonder-blocks-layout@3.1.30
    - @khanacademy/wonder-blocks-typography@4.2.15

## 4.0.28

### Patch Changes

- @khanacademy/wonder-blocks-dropdown@10.2.9

## 4.0.27

### Patch Changes

- eafcfa3: Replaces `semanticColor.icon` with `semanticColor.core.foreground` tokens
- Updated dependencies [eafcfa3]
- Updated dependencies [956f8bd]
- Updated dependencies [956f8bd]
- Updated dependencies [eafcfa3]
- Updated dependencies [b42b694]
- Updated dependencies [956f8bd]
    - @khanacademy/wonder-blocks-tokens@12.0.0
    - @khanacademy/wonder-blocks-dropdown@10.2.8
    - @khanacademy/wonder-blocks-icon@5.2.12
    - @khanacademy/wonder-blocks-layout@3.1.29
    - @khanacademy/wonder-blocks-typography@4.2.14

## 4.0.26

### Patch Changes

- Updated dependencies [03415d1]
    - @khanacademy/wonder-blocks-tokens@11.4.1
    - @khanacademy/wonder-blocks-dropdown@10.2.7
    - @khanacademy/wonder-blocks-icon@5.2.11
    - @khanacademy/wonder-blocks-layout@3.1.28
    - @khanacademy/wonder-blocks-typography@4.2.13

## 4.0.25

### Patch Changes

- Updated dependencies [4d207b1]
    - @khanacademy/wonder-blocks-tokens@11.4.0
    - @khanacademy/wonder-blocks-dropdown@10.2.6
    - @khanacademy/wonder-blocks-icon@5.2.10
    - @khanacademy/wonder-blocks-layout@3.1.27
    - @khanacademy/wonder-blocks-typography@4.2.12

## 4.0.24

### Patch Changes

- Updated dependencies [7cd0ebf]
- Updated dependencies [51b6e69]
- Updated dependencies [51b6e69]
    - @khanacademy/wonder-blocks-tokens@11.3.1
    - @khanacademy/wonder-blocks-dropdown@10.2.5
    - @khanacademy/wonder-blocks-icon@5.2.9
    - @khanacademy/wonder-blocks-layout@3.1.26
    - @khanacademy/wonder-blocks-typography@4.2.11

## 4.0.23

### Patch Changes

- Updated dependencies [dddbe55]
- Updated dependencies [a98fe6c]
- Updated dependencies [e21e448]
- Updated dependencies [e21e448]
- Updated dependencies [6b05521]
- Updated dependencies [dddbe55]
    - @khanacademy/wonder-blocks-dropdown@10.2.4
    - @khanacademy/wonder-blocks-tokens@11.3.0
    - @khanacademy/wonder-blocks-typography@4.2.10
    - @khanacademy/wonder-blocks-icon@5.2.8
    - @khanacademy/wonder-blocks-layout@3.1.25

## 4.0.22

### Patch Changes

- Updated dependencies [d8716ab]
    - @khanacademy/wonder-blocks-tokens@11.2.2
    - @khanacademy/wonder-blocks-dropdown@10.2.3
    - @khanacademy/wonder-blocks-icon@5.2.7
    - @khanacademy/wonder-blocks-layout@3.1.24
    - @khanacademy/wonder-blocks-typography@4.2.9

## 4.0.21

### Patch Changes

- @khanacademy/wonder-blocks-dropdown@10.2.2

## 4.0.20

### Patch Changes

- Updated dependencies [e926edc]
    - @khanacademy/wonder-blocks-dropdown@10.2.1

## 4.0.19

### Patch Changes

- Updated dependencies [31f0410]
- Updated dependencies [de9435a]
- Updated dependencies [de9435a]
- Updated dependencies [88c633a]
- Updated dependencies [f50aafc]
- Updated dependencies [f50aafc]
    - @khanacademy/wonder-blocks-dropdown@10.2.0
    - @khanacademy/wonder-blocks-tokens@11.2.1
    - @khanacademy/wonder-blocks-icon@5.2.6
    - @khanacademy/wonder-blocks-layout@3.1.23
    - @khanacademy/wonder-blocks-typography@4.2.8

## 4.0.18

### Patch Changes

- Updated dependencies [e457d8c]
    - @khanacademy/wonder-blocks-tokens@11.2.0
    - @khanacademy/wonder-blocks-dropdown@10.1.13
    - @khanacademy/wonder-blocks-icon@5.2.5
    - @khanacademy/wonder-blocks-layout@3.1.22
    - @khanacademy/wonder-blocks-typography@4.2.7

## 4.0.17

### Patch Changes

- Updated dependencies [f26858a]
    - @khanacademy/wonder-blocks-tokens@11.1.1
    - @khanacademy/wonder-blocks-dropdown@10.1.12
    - @khanacademy/wonder-blocks-icon@5.2.4
    - @khanacademy/wonder-blocks-layout@3.1.21
    - @khanacademy/wonder-blocks-typography@4.2.6

## 4.0.16

### Patch Changes

- Updated dependencies [705ee01]
    - @khanacademy/wonder-blocks-typography@4.2.5
    - @khanacademy/wonder-blocks-dropdown@10.1.11

## 4.0.15

### Patch Changes

- Updated dependencies [0f4f771]
    - @khanacademy/wonder-blocks-tokens@11.1.0
    - @khanacademy/wonder-blocks-dropdown@10.1.10
    - @khanacademy/wonder-blocks-icon@5.2.3
    - @khanacademy/wonder-blocks-layout@3.1.20
    - @khanacademy/wonder-blocks-typography@4.2.4

## 4.0.14

### Patch Changes

- Updated dependencies [1ac2ba7]
- Updated dependencies [0cb7a69]
- Updated dependencies [1ac2ba7]
- Updated dependencies [cbf58b0]
- Updated dependencies [cbf58b0]
    - @khanacademy/wonder-blocks-tokens@11.0.0
    - @khanacademy/wonder-blocks-dropdown@10.1.9
    - @khanacademy/wonder-blocks-icon@5.2.2
    - @khanacademy/wonder-blocks-layout@3.1.19
    - @khanacademy/wonder-blocks-typography@4.2.3

## 4.0.13

### Patch Changes

- Updated dependencies [7811eb1]
    - @khanacademy/wonder-blocks-tokens@10.6.0
    - @khanacademy/wonder-blocks-dropdown@10.1.8
    - @khanacademy/wonder-blocks-icon@5.2.1
    - @khanacademy/wonder-blocks-layout@3.1.18
    - @khanacademy/wonder-blocks-typography@4.2.2

## 4.0.12

### Patch Changes

- @khanacademy/wonder-blocks-dropdown@10.1.7

## 4.0.11

### Patch Changes

- Updated dependencies [8468d8d]
- Updated dependencies [308696e]
- Updated dependencies [dc34e0c]
- Updated dependencies [2cace08]
- Updated dependencies [f714517]
- Updated dependencies [8468d8d]
    - @khanacademy/wonder-blocks-tokens@10.5.0
    - @khanacademy/wonder-blocks-icon@5.2.0
    - @khanacademy/wonder-blocks-dropdown@10.1.6
    - @khanacademy/wonder-blocks-layout@3.1.17
    - @khanacademy/wonder-blocks-typography@4.2.1

## 4.0.10

### Patch Changes

- Updated dependencies [6998d03]
    - @khanacademy/wonder-blocks-typography@4.2.0
    - @khanacademy/wonder-blocks-dropdown@10.1.5

## 4.0.9

### Patch Changes

- Updated dependencies [b1ee2b4]
- Updated dependencies [7abcccf]
- Updated dependencies [9bacc1a]
- Updated dependencies [9bacc1a]
- Updated dependencies [7abcccf]
- Updated dependencies [1c3c335]
- Updated dependencies [689f5d3]
- Updated dependencies [7d2a646]
    - @khanacademy/wonder-blocks-tokens@10.4.0
    - @khanacademy/wonder-blocks-dropdown@10.1.4
    - @khanacademy/wonder-blocks-typography@4.1.0
    - @khanacademy/wonder-blocks-layout@3.1.16

## 4.0.8

### Patch Changes

- Updated dependencies [dd76e7c]
- Updated dependencies [dd76e7c]
    - @khanacademy/wonder-blocks-typography@4.0.0
    - @khanacademy/wonder-blocks-tokens@10.3.0
    - @khanacademy/wonder-blocks-core@12.3.0
    - @khanacademy/wonder-blocks-dropdown@10.1.3
    - @khanacademy/wonder-blocks-icon@5.1.4
    - @khanacademy/wonder-blocks-layout@3.1.15

## 4.0.7

### Patch Changes

- Updated dependencies [1338494]
    - @khanacademy/wonder-blocks-tokens@10.2.1
    - @khanacademy/wonder-blocks-dropdown@10.1.2
    - @khanacademy/wonder-blocks-layout@3.1.14
    - @khanacademy/wonder-blocks-typography@3.2.4

## 4.0.6

### Patch Changes

- Updated dependencies [c7d95bf]
- Updated dependencies [668093b]
- Updated dependencies [668093b]
    - @khanacademy/wonder-blocks-tokens@10.2.0
    - @khanacademy/wonder-blocks-dropdown@10.1.1
    - @khanacademy/wonder-blocks-core@12.3.0
    - @khanacademy/wonder-blocks-icon@5.1.4
    - @khanacademy/wonder-blocks-layout@3.1.13
    - @khanacademy/wonder-blocks-typography@3.2.3

## 4.0.5

### Patch Changes

- Updated dependencies [abf5496]
- Updated dependencies [96048b6]
- Updated dependencies [a1be4c5]
- Updated dependencies [d00a6f1]
- Updated dependencies [abf5496]
- Updated dependencies [812c167]
    - @khanacademy/wonder-blocks-dropdown@10.1.0
    - @khanacademy/wonder-blocks-tokens@10.1.0
    - @khanacademy/wonder-blocks-layout@3.1.12
    - @khanacademy/wonder-blocks-typography@3.2.2

## 4.0.4

### Patch Changes

- Updated dependencies [28fa0c0]
- Updated dependencies [28fa0c0]
- Updated dependencies [c9a0147]
    - @khanacademy/wonder-blocks-core@12.3.0
    - @khanacademy/wonder-blocks-dropdown@10.0.6
    - @khanacademy/wonder-blocks-icon@5.1.4
    - @khanacademy/wonder-blocks-layout@3.1.11
    - @khanacademy/wonder-blocks-typography@3.2.1

## 4.0.3

### Patch Changes

- Updated dependencies [b9e4946]
- Updated dependencies [b9e4946]
    - @khanacademy/wonder-blocks-tokens@10.0.0
    - @khanacademy/wonder-blocks-typography@3.2.0
    - @khanacademy/wonder-blocks-dropdown@10.0.5
    - @khanacademy/wonder-blocks-layout@3.1.10
    - @khanacademy/wonder-blocks-core@12.2.1
    - @khanacademy/wonder-blocks-icon@5.1.3

## 4.0.2

### Patch Changes

- @khanacademy/wonder-blocks-dropdown@10.0.4

## 4.0.1

### Patch Changes

- Updated dependencies [2656fd4]
- Updated dependencies [6018552]
- Updated dependencies [7bbf311]
- Updated dependencies [7f79943]
    - @khanacademy/wonder-blocks-tokens@9.0.0
    - @khanacademy/wonder-blocks-dropdown@10.0.3
    - @khanacademy/wonder-blocks-layout@3.1.9

## 4.0.0

### Major Changes

- 422505e: Removed moment.js and replaced it with Temporal polyfill

## 3.3.10

### Patch Changes

- Updated dependencies [e63adea]
- Updated dependencies [e63adea]
    - @khanacademy/wonder-blocks-tokens@8.0.0
    - @khanacademy/wonder-blocks-dropdown@10.0.2
    - @khanacademy/wonder-blocks-layout@3.1.8

## 3.3.9

### Patch Changes

- Updated dependencies [e8ccf60]
- Updated dependencies [e8ccf60]
    - @khanacademy/wonder-blocks-dropdown@10.0.1
    - @khanacademy/wonder-blocks-tokens@7.0.0
    - @khanacademy/wonder-blocks-layout@3.1.7

## 3.3.8

### Patch Changes

- Updated dependencies [38c926c]
    - @khanacademy/wonder-blocks-dropdown@10.0.0
    - @khanacademy/wonder-blocks-core@12.2.1

## 3.3.7

### Patch Changes

- Updated dependencies [24bf12f]
    - @khanacademy/wonder-blocks-tokens@6.0.0
    - @khanacademy/wonder-blocks-dropdown@9.2.3
    - @khanacademy/wonder-blocks-layout@3.1.6

## 3.3.6

### Patch Changes

- Updated dependencies [3dc5dac]
- Updated dependencies [3dc5dac]
- Updated dependencies [4846e9c]
    - @khanacademy/wonder-blocks-tokens@5.2.0
    - @khanacademy/wonder-blocks-dropdown@9.2.2
    - @khanacademy/wonder-blocks-layout@3.1.5

## 3.3.5

### Patch Changes

- @khanacademy/wonder-blocks-dropdown@9.2.1

## 3.3.4

### Patch Changes

- Updated dependencies [af828a5]
    - @khanacademy/wonder-blocks-dropdown@9.2.0

## 3.3.3

### Patch Changes

- 1d7be37: Use pnpm catalog to pin dependency versions across packages
- Updated dependencies [1d7be37]
- Updated dependencies [999101f]
    - @khanacademy/wonder-blocks-typography@3.1.3
    - @khanacademy/wonder-blocks-dropdown@9.1.5
    - @khanacademy/wonder-blocks-layout@3.1.4
    - @khanacademy/wonder-blocks-core@12.2.1
    - @khanacademy/wonder-blocks-icon@5.1.3
    - @khanacademy/wonder-blocks-tokens@5.1.1

## 3.3.2

### Patch Changes

- Updated dependencies [887d581]
    - @khanacademy/wonder-blocks-dropdown@9.1.4

## 3.3.1

### Patch Changes

- Updated dependencies [507cf2f]
    - @khanacademy/wonder-blocks-tokens@5.1.0
    - @khanacademy/wonder-blocks-dropdown@9.1.3
    - @khanacademy/wonder-blocks-layout@3.1.3

## 3.3.0

### Minor Changes

- 3ef7032: Updated BirthdayPicker to use last day of month when monthYearOnly is true

## 3.2.2

### Patch Changes

- 7d3f67e: Revert BirthdayPicker to use again the first day of the month when `monthYearOnly` is set
- Updated dependencies [ed26d66]
- Updated dependencies [5655b9f]
- Updated dependencies [5655b9f]
- Updated dependencies [8f53293]
- Updated dependencies [a42d9f3]
- Updated dependencies [7bb37a2]
- Updated dependencies [051f0f8]
- Updated dependencies [4ab523b]
- Updated dependencies [e1b78db]
- Updated dependencies [8f53293]
- Updated dependencies [051f0f8]
    - @khanacademy/wonder-blocks-core@12.2.0
    - @khanacademy/wonder-blocks-tokens@5.0.0
    - @khanacademy/wonder-blocks-dropdown@9.1.2
    - @khanacademy/wonder-blocks-icon@5.1.2
    - @khanacademy/wonder-blocks-layout@3.1.2
    - @khanacademy/wonder-blocks-typography@3.1.2

## 3.2.1

### Patch Changes

- ee8d95a: Rollback rollup version from v4 to v2 to prevent an issue with CJS builds in unit tests
- Updated dependencies [ee8d95a]
    - @khanacademy/wonder-blocks-core@12.1.1
    - @khanacademy/wonder-blocks-dropdown@9.1.1
    - @khanacademy/wonder-blocks-icon@5.1.1
    - @khanacademy/wonder-blocks-layout@3.1.1
    - @khanacademy/wonder-blocks-tokens@4.2.1
    - @khanacademy/wonder-blocks-typography@3.1.1

## 3.2.0

### Minor Changes

- f03298f: Tooling:

    - Switching to `pnpm`.
    - Upgrading `rollup` to v4 and `@babel/runtime` to match the current webapp version.

### Patch Changes

- bb2a026: pnpm: Switch to workspace protocol to handle dependency versions with changesets on monorepo setup"
- Updated dependencies [969864b]
- Updated dependencies [bb2a026]
- Updated dependencies [e8e3b4a]
- Updated dependencies [f03298f]
    - @khanacademy/wonder-blocks-dropdown@9.1.0
    - @khanacademy/wonder-blocks-core@12.1.0
    - @khanacademy/wonder-blocks-icon@5.1.0
    - @khanacademy/wonder-blocks-typography@3.1.0
    - @khanacademy/wonder-blocks-layout@3.1.0
    - @khanacademy/wonder-blocks-tokens@4.2.0

## 3.1.0

### Minor Changes

- 26258733: Exposes aria-label attributes on each field with values from the labels prop.

## 3.0.14

### Patch Changes

- Updated dependencies [0199324d]
- Updated dependencies [1a18e98a]
    - @khanacademy/wonder-blocks-dropdown@9.0.0
    - @khanacademy/wonder-blocks-core@12.0.0
    - @khanacademy/wonder-blocks-icon@5.0.6
    - @khanacademy/wonder-blocks-layout@3.0.8
    - @khanacademy/wonder-blocks-typography@3.0.6

## 3.0.13

### Patch Changes

- 7057fa7c: Replace `color` with `semanticColor` tokens
    - @khanacademy/wonder-blocks-dropdown@8.0.2

## 3.0.12

### Patch Changes

- Updated dependencies [8cfaeab0]
- Updated dependencies [c162abb4]
    - @khanacademy/wonder-blocks-tokens@4.1.0
    - @khanacademy/wonder-blocks-dropdown@8.0.1
    - @khanacademy/wonder-blocks-layout@3.0.7

## 3.0.11

### Patch Changes

- Updated dependencies [0de25cd8]
- Updated dependencies [c774f7da]
- Updated dependencies [d8d41dc9]
    - @khanacademy/wonder-blocks-tokens@4.0.0
    - @khanacademy/wonder-blocks-dropdown@8.0.0
    - @khanacademy/wonder-blocks-layout@3.0.6

## 3.0.10

### Patch Changes

- Updated dependencies [b2df9d32]
    - @khanacademy/wonder-blocks-dropdown@7.0.6

## 3.0.9

### Patch Changes

- Updated dependencies [7516b239]
    - @khanacademy/wonder-blocks-core@11.1.0
    - @khanacademy/wonder-blocks-dropdown@7.0.5
    - @khanacademy/wonder-blocks-icon@5.0.5
    - @khanacademy/wonder-blocks-layout@3.0.5
    - @khanacademy/wonder-blocks-typography@3.0.5

## 3.0.8

### Patch Changes

- 11a0f5c6: No functional changes. Adding prepublishOnly script.
- Updated dependencies [11a0f5c6]
    - @khanacademy/wonder-blocks-typography@3.0.4
    - @khanacademy/wonder-blocks-dropdown@7.0.4
    - @khanacademy/wonder-blocks-layout@3.0.4
    - @khanacademy/wonder-blocks-tokens@3.0.1
    - @khanacademy/wonder-blocks-core@11.0.1
    - @khanacademy/wonder-blocks-icon@5.0.4

## 3.0.7

### Patch Changes

- @khanacademy/wonder-blocks-dropdown@7.0.3

## 3.0.6

### Patch Changes

- @khanacademy/wonder-blocks-dropdown@7.0.2

## 3.0.5

### Patch Changes

- Updated dependencies [d23c9c5f]
    - @khanacademy/wonder-blocks-core@11.0.0
    - @khanacademy/wonder-blocks-dropdown@7.0.1
    - @khanacademy/wonder-blocks-icon@5.0.3
    - @khanacademy/wonder-blocks-layout@3.0.3
    - @khanacademy/wonder-blocks-typography@3.0.3

## 3.0.4

### Patch Changes

- Updated dependencies [b6009b77]
- Updated dependencies [897686bc]
- Updated dependencies [56d961f1]
    - @khanacademy/wonder-blocks-core@10.0.0
    - @khanacademy/wonder-blocks-dropdown@7.0.0
    - @khanacademy/wonder-blocks-icon@5.0.2
    - @khanacademy/wonder-blocks-layout@3.0.2
    - @khanacademy/wonder-blocks-typography@3.0.2

## 3.0.3

### Patch Changes

- Updated dependencies [2a9c2fa8]
    - @khanacademy/wonder-blocks-dropdown@6.1.2

## 3.0.2

### Patch Changes

- Updated dependencies [f4abd572]
    - @khanacademy/wonder-blocks-core@9.0.0
    - @khanacademy/wonder-blocks-dropdown@6.1.1
    - @khanacademy/wonder-blocks-icon@5.0.1
    - @khanacademy/wonder-blocks-layout@3.0.1
    - @khanacademy/wonder-blocks-typography@3.0.1

## 3.0.1

### Patch Changes

- Updated dependencies [71e70869]
- Updated dependencies [c7178e13]
- Updated dependencies [71e70869]
- Updated dependencies [bc4da9ec]
    - @khanacademy/wonder-blocks-dropdown@6.1.0

## 3.0.0

### Major Changes

- e6abdd17: Upgrade to React 18

### Patch Changes

- Updated dependencies [e6abdd17]
    - @khanacademy/wonder-blocks-dropdown@6.0.0
    - @khanacademy/wonder-blocks-core@8.0.0
    - @khanacademy/wonder-blocks-icon@5.0.0
    - @khanacademy/wonder-blocks-layout@3.0.0
    - @khanacademy/wonder-blocks-tokens@3.0.0
    - @khanacademy/wonder-blocks-typography@3.0.0

## 2.0.93

### Patch Changes

- Updated dependencies [c8b5b2e2]
    - @khanacademy/wonder-blocks-dropdown@5.8.1

## 2.0.92

### Patch Changes

- Updated dependencies [2b8424ca]
    - @khanacademy/wonder-blocks-dropdown@5.8.0

## 2.0.91

### Patch Changes

- Updated dependencies [c512e76e]
    - @khanacademy/wonder-blocks-dropdown@5.7.0

## 2.0.90

### Patch Changes

- @khanacademy/wonder-blocks-dropdown@5.6.3

## 2.0.89

### Patch Changes

- Updated dependencies [c1110599]
    - @khanacademy/wonder-blocks-icon@4.2.0
    - @khanacademy/wonder-blocks-dropdown@5.6.2

## 2.0.88

### Patch Changes

- Updated dependencies [6999fd39]
    - @khanacademy/wonder-blocks-tokens@2.1.0
    - @khanacademy/wonder-blocks-dropdown@5.6.1
    - @khanacademy/wonder-blocks-layout@2.2.2

## 2.0.87

### Patch Changes

- a32b0779: Add responsive default to BirthdayPicker

## 2.0.86

### Patch Changes

- Updated dependencies [0b3a28a7]
    - @khanacademy/wonder-blocks-dropdown@5.6.0

## 2.0.85

### Patch Changes

- @khanacademy/wonder-blocks-dropdown@5.5.6

## 2.0.84

### Patch Changes

- @khanacademy/wonder-blocks-dropdown@5.5.5

## 2.0.83

### Patch Changes

- @khanacademy/wonder-blocks-dropdown@5.5.4

## 2.0.82

### Patch Changes

- @khanacademy/wonder-blocks-dropdown@5.5.3

## 2.0.81

### Patch Changes

- Updated dependencies [1e097c20]
    - @khanacademy/wonder-blocks-dropdown@5.5.2

## 2.0.80

### Patch Changes

- 02a1b298: Make sure we don't package tsconfig and tsbuildinfo files
- Updated dependencies [02a1b298]
    - @khanacademy/wonder-blocks-core@7.0.1
    - @khanacademy/wonder-blocks-dropdown@5.5.1
    - @khanacademy/wonder-blocks-icon@4.1.5
    - @khanacademy/wonder-blocks-layout@2.2.1
    - @khanacademy/wonder-blocks-tokens@2.0.1
    - @khanacademy/wonder-blocks-typography@2.1.16

## 2.0.79

### Patch Changes

- Updated dependencies [5fb863d0]
- Updated dependencies [ea506e85]
- Updated dependencies [2ad690b3]
- Updated dependencies [b89e828c]
- Updated dependencies [326954dd]
    - @khanacademy/wonder-blocks-dropdown@5.5.0

## 2.0.78

### Patch Changes

- Updated dependencies [07f7f407]
    - @khanacademy/wonder-blocks-core@7.0.0
    - @khanacademy/wonder-blocks-layout@2.2.0
    - @khanacademy/wonder-blocks-dropdown@5.4.6
    - @khanacademy/wonder-blocks-icon@4.1.4
    - @khanacademy/wonder-blocks-typography@2.1.15

## 2.0.77

### Patch Changes

- Updated dependencies [f17dc1ee]
- Updated dependencies [991eb43f]
    - @khanacademy/wonder-blocks-tokens@2.0.0
    - @khanacademy/wonder-blocks-dropdown@5.4.5
    - @khanacademy/wonder-blocks-layout@2.1.3

## 2.0.76

### Patch Changes

- aef9a246: Added style and dropdownStyle props to BirthdayPicker

## 2.0.75

### Patch Changes

- @khanacademy/wonder-blocks-dropdown@5.4.4

## 2.0.74

### Patch Changes

- @khanacademy/wonder-blocks-dropdown@5.4.3

## 2.0.73

### Patch Changes

- 559e82d5: Update to build tooling, generating smaller output
- Updated dependencies [559e82d5]
    - @khanacademy/wonder-blocks-core@6.4.3
    - @khanacademy/wonder-blocks-dropdown@5.4.2
    - @khanacademy/wonder-blocks-icon@4.1.3
    - @khanacademy/wonder-blocks-layout@2.1.2
    - @khanacademy/wonder-blocks-tokens@1.3.1
    - @khanacademy/wonder-blocks-typography@2.1.14

## 2.0.72

### Patch Changes

- Updated dependencies [eab37b8b]
    - @khanacademy/wonder-blocks-core@6.4.2
    - @khanacademy/wonder-blocks-dropdown@5.4.1
    - @khanacademy/wonder-blocks-icon@4.1.2
    - @khanacademy/wonder-blocks-layout@2.1.1
    - @khanacademy/wonder-blocks-typography@2.1.13

## 2.0.71

### Patch Changes

- Updated dependencies [4e82c4c2]
- Updated dependencies [f099cf87]
    - @khanacademy/wonder-blocks-dropdown@5.4.0

## 2.0.70

### Patch Changes

- Updated dependencies [c8b273f0]
    - @khanacademy/wonder-blocks-dropdown@5.3.9

## 2.0.69

### Patch Changes

- Updated dependencies [cb95286d]
    - @khanacademy/wonder-blocks-dropdown@5.3.8

## 2.0.68

### Patch Changes

- Updated dependencies [f7ff9a77]
    - @khanacademy/wonder-blocks-dropdown@5.3.7

## 2.0.67

### Patch Changes

- Updated dependencies [47a758b6]
- Updated dependencies [cc2d8e86]
- Updated dependencies [13f49f85]
    - @khanacademy/wonder-blocks-layout@2.1.0
    - @khanacademy/wonder-blocks-dropdown@5.3.6

## 2.0.66

### Patch Changes

- @khanacademy/wonder-blocks-dropdown@5.3.5

## 2.0.65

### Patch Changes

- @khanacademy/wonder-blocks-dropdown@5.3.4

## 2.0.64

### Patch Changes

- Updated dependencies [c3a8fa80]
    - @khanacademy/wonder-blocks-dropdown@5.3.3

## 2.0.63

### Patch Changes

- @khanacademy/wonder-blocks-dropdown@5.3.2

## 2.0.62

### Patch Changes

- Updated dependencies [5dfac06e]
    - @khanacademy/wonder-blocks-core@6.4.1
    - @khanacademy/wonder-blocks-dropdown@5.3.1
    - @khanacademy/wonder-blocks-icon@4.1.1
    - @khanacademy/wonder-blocks-layout@2.0.33
    - @khanacademy/wonder-blocks-typography@2.1.12

## 2.0.61

### Patch Changes

- Updated dependencies [7030948a]
    - @khanacademy/wonder-blocks-dropdown@5.3.0

## 2.0.60

### Patch Changes

- Updated dependencies [9bfeead9]
    - @khanacademy/wonder-blocks-tokens@1.3.0
    - @khanacademy/wonder-blocks-dropdown@5.2.1
    - @khanacademy/wonder-blocks-layout@2.0.32

## 2.0.59

### Patch Changes

- Updated dependencies [58075352]
    - @khanacademy/wonder-blocks-dropdown@5.2.0
    - @khanacademy/wonder-blocks-core@6.4.0
    - @khanacademy/wonder-blocks-icon@4.1.0
    - @khanacademy/wonder-blocks-layout@2.0.31
    - @khanacademy/wonder-blocks-typography@2.1.11

## 2.0.58

### Patch Changes

- 0b7f791f: Fix year dropdown width to avoid truncating the text when the user zooms in
    - @khanacademy/wonder-blocks-dropdown@5.1.11

## 2.0.57

### Patch Changes

- Updated dependencies [874081aa]
- Updated dependencies [874081aa]
- Updated dependencies [a9bf603a]
    - @khanacademy/wonder-blocks-dropdown@5.1.10
    - @khanacademy/wonder-blocks-tokens@1.2.0
    - @khanacademy/wonder-blocks-layout@2.0.30

## 2.0.56

### Patch Changes

- 1002cf17: Changing the default export name to fix an issue with StoryBook v8
- Updated dependencies [c39bfd29]
    - @khanacademy/wonder-blocks-layout@2.0.29
    - @khanacademy/wonder-blocks-dropdown@5.1.9

## 2.0.55

### Patch Changes

- @khanacademy/wonder-blocks-dropdown@5.1.8

## 2.0.54

### Patch Changes

- Updated dependencies [aca7ad76]
- Updated dependencies [4cfb4977]
- Updated dependencies [f0e82953]
    - @khanacademy/wonder-blocks-dropdown@5.1.7
    - @khanacademy/wonder-blocks-tokens@1.1.0
    - @khanacademy/wonder-blocks-layout@2.0.28

## 2.0.53

### Patch Changes

- @khanacademy/wonder-blocks-dropdown@5.1.6

## 2.0.52

### Patch Changes

- Updated dependencies [e83f8991]
    - @khanacademy/wonder-blocks-tokens@1.0.0
    - @khanacademy/wonder-blocks-dropdown@5.1.5
    - @khanacademy/wonder-blocks-layout@2.0.27

## 2.0.51

### Patch Changes

- 60aba5b8: Update internal spacing references (from wb-spacing to wb-tokens)
- 7c51f377: Migrate wb-color imports to use tokens.color
- Updated dependencies [60aba5b8]
- Updated dependencies [7cd7f6cc]
- Updated dependencies [7c51f377]
- Updated dependencies [7cd7f6cc]
- Updated dependencies [7c51f377]
    - @khanacademy/wonder-blocks-dropdown@5.1.4
    - @khanacademy/wonder-blocks-layout@2.0.26
    - @khanacademy/wonder-blocks-tokens@0.2.0

## 2.0.50

### Patch Changes

- @khanacademy/wonder-blocks-dropdown@5.1.3

## 2.0.49

### Patch Changes

- @khanacademy/wonder-blocks-dropdown@5.1.2

## 2.0.48

### Patch Changes

- Updated dependencies [0221ea14]
    - @khanacademy/wonder-blocks-dropdown@5.1.1

## 2.0.47

### Patch Changes

- Updated dependencies [c01f6864]
    - @khanacademy/wonder-blocks-dropdown@5.1.0

## 2.0.46

### Patch Changes

- Updated dependencies [0aaf4e6e]
    - @khanacademy/wonder-blocks-dropdown@5.0.2

## 2.0.45

### Patch Changes

- Updated dependencies [5d34b4b4]
    - @khanacademy/wonder-blocks-dropdown@5.0.1

## 2.0.44

### Patch Changes

- Updated dependencies [70e846cb]
- Updated dependencies [23ab9f8c]
- Updated dependencies [56a896c6]
- Updated dependencies [6df21f71]
    - @khanacademy/wonder-blocks-dropdown@5.0.0
    - @khanacademy/wonder-blocks-icon@4.0.1
    - @khanacademy/wonder-blocks-core@6.3.1
    - @khanacademy/wonder-blocks-layout@2.0.25
    - @khanacademy/wonder-blocks-typography@2.1.10

## 2.0.43

### Patch Changes

- Updated dependencies [860d9ef9]
    - @khanacademy/wonder-blocks-dropdown@4.0.0

## 2.0.42

### Patch Changes

- Updated dependencies [171e3b01]
    - @khanacademy/wonder-blocks-icon@4.0.0
    - @khanacademy/wonder-blocks-dropdown@3.1.10

## 2.0.41

### Patch Changes

- Updated dependencies [96f675d2]
    - @khanacademy/wonder-blocks-icon@3.0.0
    - @khanacademy/wonder-blocks-dropdown@3.1.9

## 2.0.40

### Patch Changes

- @khanacademy/wonder-blocks-dropdown@3.1.8

## 2.0.39

### Patch Changes

- @khanacademy/wonder-blocks-dropdown@3.1.7

## 2.0.38

### Patch Changes

- c8e9ce34: Add PhosphorIcon support (replace Icon)
- Updated dependencies [af26c590]
    - @khanacademy/wonder-blocks-dropdown@3.1.6

## 2.0.37

### Patch Changes

- @khanacademy/wonder-blocks-dropdown@3.1.5

## 2.0.36

### Patch Changes

- Updated dependencies [7055ca94]
    - @khanacademy/wonder-blocks-core@6.3.0
    - @khanacademy/wonder-blocks-dropdown@3.1.4
    - @khanacademy/wonder-blocks-icon@2.2.1
    - @khanacademy/wonder-blocks-layout@2.0.24
    - @khanacademy/wonder-blocks-typography@2.1.9

## 2.0.35

### Patch Changes

- Updated dependencies [b6fbd635]
    - @khanacademy/wonder-blocks-layout@2.0.23
    - @khanacademy/wonder-blocks-dropdown@3.1.3

## 2.0.34

### Patch Changes

- Updated dependencies [ea0e7c02]
    - @khanacademy/wonder-blocks-icon@2.2.0
    - @khanacademy/wonder-blocks-dropdown@3.1.2

## 2.0.33

### Patch Changes

- Updated dependencies [48d3c7e9]
    - @khanacademy/wonder-blocks-color@3.0.0
    - @khanacademy/wonder-blocks-dropdown@3.1.1

## 2.0.32

### Patch Changes

- 6c7a3a13: Add visual error state to the day, month and year dropdowns

## 2.0.31

### Patch Changes

- Updated dependencies [d1a5796a]
    - @khanacademy/wonder-blocks-dropdown@3.1.0

## 2.0.30

### Patch Changes

- @khanacademy/wonder-blocks-dropdown@3.0.29

## 2.0.29

### Patch Changes

- @khanacademy/wonder-blocks-dropdown@3.0.28

## 2.0.28

### Patch Changes

- Updated dependencies [4b97b9a2]
    - @khanacademy/wonder-blocks-core@6.2.0
    - @khanacademy/wonder-blocks-dropdown@3.0.27
    - @khanacademy/wonder-blocks-icon@2.1.6
    - @khanacademy/wonder-blocks-layout@2.0.22
    - @khanacademy/wonder-blocks-typography@2.1.8

## 2.0.27

### Patch Changes

- Updated dependencies [2871f0a9]
    - @khanacademy/wonder-blocks-core@6.1.1
    - @khanacademy/wonder-blocks-dropdown@3.0.26
    - @khanacademy/wonder-blocks-icon@2.1.5
    - @khanacademy/wonder-blocks-layout@2.0.21
    - @khanacademy/wonder-blocks-typography@2.1.7

## 2.0.26

### Patch Changes

- Updated dependencies [efb59c29]
- Updated dependencies [8bc40ed2]
    - @khanacademy/wonder-blocks-core@6.1.0
    - @khanacademy/wonder-blocks-dropdown@3.0.25
    - @khanacademy/wonder-blocks-icon@2.1.4
    - @khanacademy/wonder-blocks-layout@2.0.20
    - @khanacademy/wonder-blocks-typography@2.1.6

## 2.0.25

### Patch Changes

- Updated dependencies [f19da46e]
    - @khanacademy/wonder-blocks-core@6.0.2
    - @khanacademy/wonder-blocks-dropdown@3.0.24
    - @khanacademy/wonder-blocks-icon@2.1.3
    - @khanacademy/wonder-blocks-layout@2.0.19
    - @khanacademy/wonder-blocks-typography@2.1.5

## 2.0.24

### Patch Changes

- Updated dependencies [1920feb8]
    - @khanacademy/wonder-blocks-core@6.0.1
    - @khanacademy/wonder-blocks-dropdown@3.0.23
    - @khanacademy/wonder-blocks-icon@2.1.2
    - @khanacademy/wonder-blocks-layout@2.0.18
    - @khanacademy/wonder-blocks-typography@2.1.4

## 2.0.23

### Patch Changes

- @khanacademy/wonder-blocks-dropdown@3.0.22

## 2.0.22

### Patch Changes

- Updated dependencies [674a1e5c]
- Updated dependencies [674a1e5c]
    - @khanacademy/wonder-blocks-core@6.0.0
    - @khanacademy/wonder-blocks-dropdown@3.0.21
    - @khanacademy/wonder-blocks-icon@2.1.1
    - @khanacademy/wonder-blocks-layout@2.0.17
    - @khanacademy/wonder-blocks-typography@2.1.3

## 2.0.21

### Patch Changes

- Updated dependencies [ec6a33a4]
- Updated dependencies [1344436f]
    - @khanacademy/wonder-blocks-icon@2.1.0
    - @khanacademy/wonder-blocks-core@5.4.0
    - @khanacademy/wonder-blocks-dropdown@3.0.20
    - @khanacademy/wonder-blocks-layout@2.0.16
    - @khanacademy/wonder-blocks-typography@2.1.2

## 2.0.20

### Patch Changes

- Updated dependencies [9f3752d4]
    - @khanacademy/wonder-blocks-typography@2.1.1
    - @khanacademy/wonder-blocks-core@5.3.1
    - @khanacademy/wonder-blocks-dropdown@3.0.19
    - @khanacademy/wonder-blocks-icon@2.0.15
    - @khanacademy/wonder-blocks-layout@2.0.15

## 2.0.19

### Patch Changes

- Updated dependencies [0423a440]
- Updated dependencies [c37b99aa]
- Updated dependencies [afd5a801]
- Updated dependencies [13c48aa0]
- Updated dependencies [cade62f3]
- Updated dependencies [c4cef3e6]
- Updated dependencies [4c900085]
    - @khanacademy/wonder-blocks-typography@2.1.0
    - @khanacademy/wonder-blocks-core@5.3.0
    - @khanacademy/wonder-blocks-dropdown@3.0.18
    - @khanacademy/wonder-blocks-icon@2.0.14
    - @khanacademy/wonder-blocks-layout@2.0.14

## 2.0.18

### Patch Changes

- @khanacademy/wonder-blocks-dropdown@3.0.17

## 2.0.17

### Patch Changes

- Updated dependencies [d4c412b5]
    - @khanacademy/wonder-blocks-core@5.2.3
    - @khanacademy/wonder-blocks-dropdown@3.0.16
    - @khanacademy/wonder-blocks-icon@2.0.13
    - @khanacademy/wonder-blocks-layout@2.0.13
    - @khanacademy/wonder-blocks-typography@2.0.13

## 2.0.16

### Patch Changes

- Updated dependencies [64a188e3]
    - @khanacademy/wonder-blocks-core@5.2.2
    - @khanacademy/wonder-blocks-dropdown@3.0.15
    - @khanacademy/wonder-blocks-icon@2.0.12
    - @khanacademy/wonder-blocks-layout@2.0.12
    - @khanacademy/wonder-blocks-typography@2.0.12

## 2.0.15

### Patch Changes

- @khanacademy/wonder-blocks-dropdown@3.0.14

## 2.0.14

### Patch Changes

- Updated dependencies [5a1ea891]
- Updated dependencies [df9a10aa]
    - @khanacademy/wonder-blocks-layout@2.0.11
    - @khanacademy/wonder-blocks-core@5.2.1
    - @khanacademy/wonder-blocks-dropdown@3.0.13
    - @khanacademy/wonder-blocks-icon@2.0.11
    - @khanacademy/wonder-blocks-typography@2.0.11

## 2.0.13

### Patch Changes

- @khanacademy/wonder-blocks-dropdown@3.0.12

## 2.0.12

### Patch Changes

- fa70c895: Remove all TypeScript error suppressions on JSX attributes
- Updated dependencies [fa70c895]
- Updated dependencies [19ab0408]
- Updated dependencies [fa70c895]
    - @khanacademy/wonder-blocks-core@5.2.0
    - @khanacademy/wonder-blocks-dropdown@3.0.11
    - @khanacademy/wonder-blocks-icon@2.0.10
    - @khanacademy/wonder-blocks-layout@2.0.10
    - @khanacademy/wonder-blocks-typography@2.0.10

## 2.0.11

### Patch Changes

- @khanacademy/wonder-blocks-dropdown@3.0.10

## 2.0.10

### Patch Changes

- Updated dependencies [3c400719]
- Updated dependencies [a6164ed0]
    - @khanacademy/wonder-blocks-core@5.1.0
    - @khanacademy/wonder-blocks-dropdown@3.0.9
    - @khanacademy/wonder-blocks-icon@2.0.9
    - @khanacademy/wonder-blocks-layout@2.0.9
    - @khanacademy/wonder-blocks-typography@2.0.9

## 2.0.9

### Patch Changes

- e89b05f0: Don't use named imports when importing 'moment' since it doesn't work with vite

## 2.0.8

### Patch Changes

- @khanacademy/wonder-blocks-dropdown@3.0.8
- @khanacademy/wonder-blocks-icon@2.0.8
- @khanacademy/wonder-blocks-layout@2.0.8
- @khanacademy/wonder-blocks-typography@2.0.8

## 2.0.7

### Patch Changes

- @khanacademy/wonder-blocks-dropdown@3.0.7
- @khanacademy/wonder-blocks-icon@2.0.7
- @khanacademy/wonder-blocks-layout@2.0.7
- @khanacademy/wonder-blocks-typography@2.0.7

## 2.0.6

### Patch Changes

- c20f48f3: Don't transpile classes when building bundles
- Updated dependencies [c20f48f3]
    - @khanacademy/wonder-blocks-core@5.0.4
    - @khanacademy/wonder-blocks-dropdown@3.0.6
    - @khanacademy/wonder-blocks-icon@2.0.6
    - @khanacademy/wonder-blocks-layout@2.0.6
    - @khanacademy/wonder-blocks-typography@2.0.6

## 2.0.5

### Patch Changes

- @khanacademy/wonder-blocks-dropdown@3.0.5
- @khanacademy/wonder-blocks-icon@2.0.5
- @khanacademy/wonder-blocks-layout@2.0.5
- @khanacademy/wonder-blocks-typography@2.0.5

## 2.0.4

### Patch Changes

- @khanacademy/wonder-blocks-dropdown@3.0.4
- @khanacademy/wonder-blocks-icon@2.0.4
- @khanacademy/wonder-blocks-layout@2.0.4
- @khanacademy/wonder-blocks-typography@2.0.4

## 2.0.3

### Patch Changes

- Updated dependencies [b281e2eb]
    - @khanacademy/wonder-blocks-core@5.0.3
    - @khanacademy/wonder-blocks-dropdown@3.0.3
    - @khanacademy/wonder-blocks-icon@2.0.3
    - @khanacademy/wonder-blocks-layout@2.0.3
    - @khanacademy/wonder-blocks-typography@2.0.3

## 2.0.2

### Patch Changes

- Updated dependencies [21ce20c7]
    - @khanacademy/wonder-blocks-core@5.0.2
    - @khanacademy/wonder-blocks-dropdown@3.0.2
    - @khanacademy/wonder-blocks-icon@2.0.2
    - @khanacademy/wonder-blocks-layout@2.0.2
    - @khanacademy/wonder-blocks-typography@2.0.2

## 2.0.1

### Patch Changes

- ccb6fe00: Miscellaneous TS type fixes
- d4c2b18c: Fix a variety of issues with Flow types generated by flowgen
- Updated dependencies [ccb6fe00]
- Updated dependencies [d4c2b18c]
    - @khanacademy/wonder-blocks-core@5.0.1
    - @khanacademy/wonder-blocks-dropdown@3.0.1
    - @khanacademy/wonder-blocks-icon@2.0.1
    - @khanacademy/wonder-blocks-layout@2.0.1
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
    - @khanacademy/wonder-blocks-dropdown@3.0.0
    - @khanacademy/wonder-blocks-icon@2.0.0
    - @khanacademy/wonder-blocks-layout@2.0.0
    - @khanacademy/wonder-blocks-spacing@4.0.0
    - @khanacademy/wonder-blocks-typography@2.0.0

## 1.2.34

### Patch Changes

- b5ba5568: Ensure that flow lib defs use React.ElementConfig<> isntead of JSX.LibraryManagedAttributes<>
- Updated dependencies [b5ba5568]
    - @khanacademy/wonder-blocks-color@1.2.3
    - @khanacademy/wonder-blocks-core@4.9.1
    - @khanacademy/wonder-blocks-dropdown@2.10.10
    - @khanacademy/wonder-blocks-icon@1.2.40
    - @khanacademy/wonder-blocks-layout@1.4.19
    - @khanacademy/wonder-blocks-spacing@3.0.7
    - @khanacademy/wonder-blocks-typography@1.1.41

## 1.2.33

### Patch Changes

- Updated dependencies [779b031d]
    - @khanacademy/wonder-blocks-core@4.9.0
    - @khanacademy/wonder-blocks-dropdown@2.10.9
    - @khanacademy/wonder-blocks-icon@1.2.39
    - @khanacademy/wonder-blocks-layout@1.4.18
    - @khanacademy/wonder-blocks-typography@1.1.40

## 1.2.32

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
    - @khanacademy/wonder-blocks-dropdown@2.10.8
    - @khanacademy/wonder-blocks-icon@1.2.38
    - @khanacademy/wonder-blocks-layout@1.4.17
    - @khanacademy/wonder-blocks-spacing@3.0.6
    - @khanacademy/wonder-blocks-typography@1.1.39

## 1.2.31

### Patch Changes

- 91cb727c: Remove file extensions from imports
- Updated dependencies [91cb727c]
- Updated dependencies [91cb727c]
- Updated dependencies [91cb727c]
    - @khanacademy/wonder-blocks-icon@1.2.37
    - @khanacademy/wonder-blocks-color@1.2.1
    - @khanacademy/wonder-blocks-core@4.7.0
    - @khanacademy/wonder-blocks-dropdown@2.10.7
    - @khanacademy/wonder-blocks-layout@1.4.16
    - @khanacademy/wonder-blocks-typography@1.1.38

## 1.2.30

### Patch Changes

- Updated dependencies [1a5624d4]
    - @khanacademy/wonder-blocks-icon@1.2.36
    - @khanacademy/wonder-blocks-dropdown@2.10.6

## 1.2.29

### Patch Changes

- Updated dependencies [496119f2]
    - @khanacademy/wonder-blocks-core@4.6.2
    - @khanacademy/wonder-blocks-dropdown@2.10.5
    - @khanacademy/wonder-blocks-icon@1.2.35
    - @khanacademy/wonder-blocks-layout@1.4.15
    - @khanacademy/wonder-blocks-typography@1.1.37

## 1.2.28

### Patch Changes

- @khanacademy/wonder-blocks-core@4.6.1
- @khanacademy/wonder-blocks-dropdown@2.10.4
- @khanacademy/wonder-blocks-icon@1.2.34
- @khanacademy/wonder-blocks-layout@1.4.14
- @khanacademy/wonder-blocks-typography@1.1.36

## 1.2.27

### Patch Changes

- Updated dependencies [b561425a]
- Updated dependencies [a566e232]
- Updated dependencies [d2b21a6e]
    - @khanacademy/wonder-blocks-core@4.6.0
    - @khanacademy/wonder-blocks-dropdown@2.10.3
    - @khanacademy/wonder-blocks-icon@1.2.33
    - @khanacademy/wonder-blocks-layout@1.4.13
    - @khanacademy/wonder-blocks-typography@1.1.35

## 1.2.26

### Patch Changes

- @khanacademy/wonder-blocks-dropdown@2.10.2

## 1.2.25

### Patch Changes

- Updated dependencies [29d57cdc]
    - @khanacademy/wonder-blocks-dropdown@2.10.1

## 1.2.24

## 1.2.23

### Patch Changes

- Updated dependencies [0e773ce6]
    - @khanacademy/wonder-blocks-dropdown@2.10.0

## 1.2.22

### Patch Changes

- Updated dependencies [ceb111df]
    - @khanacademy/wonder-blocks-dropdown@2.9.5

## 1.2.21

### Patch Changes

- @khanacademy/wonder-blocks-dropdown@2.9.4

## 1.2.20

### Patch Changes

- @khanacademy/wonder-blocks-dropdown@2.9.3

## 1.2.19

### Patch Changes

- Updated dependencies [175a2dd2]
    - @khanacademy/wonder-blocks-core@4.5.0
    - @khanacademy/wonder-blocks-dropdown@2.9.2
    - @khanacademy/wonder-blocks-icon@1.2.32
    - @khanacademy/wonder-blocks-layout@1.4.12
    - @khanacademy/wonder-blocks-typography@1.1.34

## 1.2.18

### Patch Changes

- @khanacademy/wonder-blocks-dropdown@2.9.1

## 1.2.17

### Patch Changes

- Updated dependencies [3bae2aba]
- Updated dependencies [3bae2aba]
    - @khanacademy/wonder-blocks-dropdown@2.9.0
    - @khanacademy/wonder-blocks-icon@1.2.31

## 1.2.16

### Patch Changes

- Updated dependencies [6ee20af9]
    - @khanacademy/wonder-blocks-core@4.4.0
    - @khanacademy/wonder-blocks-dropdown@2.8.3
    - @khanacademy/wonder-blocks-icon@1.2.30
    - @khanacademy/wonder-blocks-layout@1.4.11
    - @khanacademy/wonder-blocks-typography@1.1.33

## 1.2.15

### Patch Changes

- @khanacademy/wonder-blocks-dropdown@2.8.2

## 1.2.14

### Patch Changes

- Updated dependencies [34c7aacb]
    - @khanacademy/wonder-blocks-color@1.2.0
    - @khanacademy/wonder-blocks-dropdown@2.8.1

## 1.2.13

### Patch Changes

- ee6fc773: Added keyboard support to search items when the dropdown is focused, included "Enter" as a key to trigger actions with the "option" role
- Updated dependencies [ee6fc773]
    - @khanacademy/wonder-blocks-dropdown@2.8.0

## 1.2.12

### Patch Changes

- Updated dependencies [3007ecd7]
    - @khanacademy/wonder-blocks-dropdown@2.7.6

## 1.2.11

### Patch Changes

- @khanacademy/wonder-blocks-dropdown@2.7.5

## 1.2.10

### Patch Changes

- Updated dependencies [83486dba]
    - @khanacademy/wonder-blocks-icon@1.2.29
    - @khanacademy/wonder-blocks-dropdown@2.7.4

## 1.2.9

### Patch Changes

- Updated dependencies [d0a76cf5]
    - @khanacademy/wonder-blocks-dropdown@2.7.3

## 1.2.8

### Patch Changes

- Updated dependencies [5f4a4297]
- Updated dependencies [2b96fd59]
    - @khanacademy/wonder-blocks-core@4.3.2
    - @khanacademy/wonder-blocks-dropdown@2.7.2
    - @khanacademy/wonder-blocks-icon@1.2.28
    - @khanacademy/wonder-blocks-layout@1.4.10
    - @khanacademy/wonder-blocks-typography@1.1.32

## 1.2.7

### Patch Changes

- Updated dependencies [9c2580e6]
    - @khanacademy/wonder-blocks-dropdown@2.7.1

## 1.2.6

### Patch Changes

- Updated dependencies [b3960766]
    - @khanacademy/wonder-blocks-dropdown@2.7.0

## 1.2.5

### Patch Changes

- Updated dependencies [0b94d616]
    - @khanacademy/wonder-blocks-dropdown@2.6.10

## 1.2.4

### Patch Changes

- @khanacademy/wonder-blocks-core@4.3.1
- @khanacademy/wonder-blocks-dropdown@2.6.9
- @khanacademy/wonder-blocks-icon@1.2.27
- @khanacademy/wonder-blocks-layout@1.4.9
- @khanacademy/wonder-blocks-typography@1.1.31

## 1.2.3

### Patch Changes

- Updated dependencies [f36d2f21]
    - @khanacademy/wonder-blocks-dropdown@2.6.8

## 1.2.2

### Patch Changes

- @khanacademy/wonder-blocks-dropdown@2.6.7

## 1.2.1

### Patch Changes

- Updated dependencies [246a921d]
    - @khanacademy/wonder-blocks-core@4.3.0
    - @khanacademy/wonder-blocks-dropdown@2.6.6
    - @khanacademy/wonder-blocks-icon@1.2.26
    - @khanacademy/wonder-blocks-layout@1.4.8
    - @khanacademy/wonder-blocks-typography@1.1.30

## 1.2.0

### Minor Changes

- 5536d12e: Add `monthYearOnly` prop to hide the `day` field from the UI. Passes the first day of the selected month for this case.

### Patch Changes

- @khanacademy/wonder-blocks-dropdown@2.6.5

## 1.1.0

### Minor Changes

- 17fa61fd: Add `disabled` prop

### Patch Changes

- Updated dependencies [77e7523c]
    - @khanacademy/wonder-blocks-dropdown@2.6.4

## 1.0.0

### Major Changes

- 11c87db3: - Added `wonder-blocks-birthday-picker`.
    - Dropdown: Updated some styles from `backgroundColor` to `background` to avoid some warnings on unit tests.

### Patch Changes

- Updated dependencies [11c87db3]
    - @khanacademy/wonder-blocks-dropdown@2.6.3
