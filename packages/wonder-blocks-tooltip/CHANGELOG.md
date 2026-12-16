# @khanacademy/wonder-blocks-tooltip

## 5.0.4

### Patch Changes

- Updated dependencies [f8c5ca4]
    - @khanacademy/wonder-blocks-layout@5.0.3
    - @khanacademy/wonder-blocks-modal@9.0.4

## 5.0.3

### Patch Changes

- Updated dependencies [2eaac55]
- Updated dependencies [72ab9fb]
    - @khanacademy/wonder-blocks-modal@9.0.3

## 5.0.2

### Patch Changes

- Updated dependencies [8b6afd4]
    - @khanacademy/wonder-blocks-core@13.1.1
    - @khanacademy/wonder-blocks-layout@5.0.2
    - @khanacademy/wonder-blocks-modal@9.0.2
    - @khanacademy/wonder-blocks-typography@6.0.2

## 5.0.1

### Patch Changes

- Updated dependencies [e3d0f64]
- Updated dependencies [107031d]
- Updated dependencies [d06a5e6]
    - @khanacademy/wonder-blocks-modal@9.0.1
    - @khanacademy/wonder-blocks-core@13.1.0
    - @khanacademy/wonder-blocks-tokens@18.4.0
    - @khanacademy/wonder-blocks-layout@5.0.1
    - @khanacademy/wonder-blocks-typography@6.0.1

## 5.0.0

### Major Changes

- f52e4cd: Add an `exports` map (`.` and `./css`) and `"sideEffects": ["**/*.css"]` to the package.json. `./css` is the component stylesheet. It's conditional: `import` resolves to `dist/es/index.css` and `require` to `dist/index.css`, the same copy each JS entry already loads, so importing `./css` too doesn't duplicate the CSS.

    **Breaking:** the new `exports` map blocks deep imports such as `@khanacademy/wonder-blocks-core/dist/...`. Import from the package root instead. No deep imports of these packages were found in Khan/frontend or Khan/perseus.

### Minor Changes

- d93811b: Migrate `Tooltip` from Aphrodite to CSS Modules (WB-2333, CSS Modules Phase 5 /
  Wave E). The public component API is unchanged: same props, same DOM
  structure, and the same `contentStyle` / `backgroundColor` overrides.

    - Styling now lives in `tooltip-bubble.module.css`,
      `tooltip-content.module.css` and `tooltip-tail.module.css`.
    - `TooltipBubble` and `TooltipContent` nest their rules under a `.root` marker
      class, so their overrides of `View`'s `position`, `flex-direction`, `border`
      and `padding` win on specificity rather than stylesheet load order.
    - Popper's positioning, the legacy `backgroundColor` and `contentStyle` are
      still plain style objects, so they keep their precedence (including
      `backgroundColor` over the `strong` variant's background).
    - The `Offset` and `ContentStyle` types now use `React.CSSProperties` in place
      of Aphrodite's `CSSProperties`, which resolves to the same types for these
      keys.
    - The package now ships `dist/index.css` (auto side-effect import) and declares
      `sideEffects`. `aphrodite` is dropped from `peerDependencies`.

### Patch Changes

- 9652f57: Load each package's CSS after the CSS of the Wonder Blocks packages it depends
  on. The published JS imported its own `index.css` before its dependencies, so
  bundlers emitted, for example, Button's CSS before Typography's. Both sit in
  `@layer shared` with single-class selectors, so the later `BodyText` rule won and
  Button labels lost their own `font-weight`, `line-height` and `font-size`. The CSS
  import now comes after the dependency imports, matching the source order that
  Storybook already uses.
- c7b0d66: Hide `Floating` (while its reference element is out of view) and `Tooltip`'s bubble (until it's positioned) with a CSS class instead of an inline `visibility` style. Since plain style objects now render as the `style` attribute, the inline style made content inaccessible to Testing Library queries in consumer tests: jsdom has no layout, so floating-ui always reports the reference element as hidden there.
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
- Updated dependencies [bcc10a1]
- Updated dependencies [64734d2]
- Updated dependencies [ea22448]
- Updated dependencies [ad52f4b]
- Updated dependencies [9c09ca7]
- Updated dependencies [a1002be]
    - @khanacademy/wonder-blocks-tokens@18.3.0
    - @khanacademy/wonder-blocks-modal@9.0.0
    - @khanacademy/wonder-blocks-core@13.0.0
    - @khanacademy/wonder-blocks-layout@5.0.0
    - @khanacademy/wonder-blocks-typography@6.0.0

## 4.2.18

### Patch Changes

- Updated dependencies [5d07224]
    - @khanacademy/wonder-blocks-layout@4.0.0
    - @khanacademy/wonder-blocks-modal@8.10.7

## 4.2.17

### Patch Changes

- Updated dependencies [d4df210]
    - @khanacademy/wonder-blocks-tokens@18.2.1
    - @khanacademy/wonder-blocks-layout@3.2.3
    - @khanacademy/wonder-blocks-modal@8.10.6
    - @khanacademy/wonder-blocks-typography@5.0.8

## 4.2.16

### Patch Changes

- Updated dependencies [6f254fe]
    - @khanacademy/wonder-blocks-tokens@18.2.0
    - @khanacademy/wonder-blocks-layout@3.2.2
    - @khanacademy/wonder-blocks-modal@8.10.5
    - @khanacademy/wonder-blocks-typography@5.0.7

## 4.2.15

### Patch Changes

- Updated dependencies [f95f310]
    - @khanacademy/wonder-blocks-modal@8.10.4

## 4.2.14

### Patch Changes

- @khanacademy/wonder-blocks-modal@8.10.3

## 4.2.13

### Patch Changes

- @khanacademy/wonder-blocks-modal@8.10.2

## 4.2.12

### Patch Changes

- @khanacademy/wonder-blocks-modal@8.10.1

## 4.2.11

### Patch Changes

- Updated dependencies [8e11e83]
    - @khanacademy/wonder-blocks-modal@8.10.0

## 4.2.10

### Patch Changes

- Updated dependencies [cbdc909]
    - @khanacademy/wonder-blocks-tokens@18.1.0
    - @khanacademy/wonder-blocks-layout@3.2.1
    - @khanacademy/wonder-blocks-modal@8.9.2
    - @khanacademy/wonder-blocks-typography@5.0.6

## 4.2.9

### Patch Changes

- Updated dependencies [8b93331]
    - @khanacademy/wonder-blocks-layout@3.2.0
    - @khanacademy/wonder-blocks-modal@8.9.1

## 4.2.8

### Patch Changes

- Updated dependencies [c56e31b]
    - @khanacademy/wonder-blocks-modal@8.9.0

## 4.2.7

### Patch Changes

- @khanacademy/wonder-blocks-modal@8.8.4

## 4.2.6

### Patch Changes

- @khanacademy/wonder-blocks-modal@8.8.3

## 4.2.5

### Patch Changes

- Updated dependencies [04522d4]
- Updated dependencies [5b4fed3]
    - @khanacademy/wonder-blocks-tokens@18.0.0
    - @khanacademy/wonder-blocks-layout@3.1.62
    - @khanacademy/wonder-blocks-modal@8.8.2
    - @khanacademy/wonder-blocks-typography@5.0.5
    - @khanacademy/wonder-blocks-core@12.5.0

## 4.2.4

### Patch Changes

- Updated dependencies [63dcc94]
    - @khanacademy/wonder-blocks-core@12.5.0
    - @khanacademy/wonder-blocks-modal@8.8.1
    - @khanacademy/wonder-blocks-layout@3.1.61
    - @khanacademy/wonder-blocks-typography@5.0.4

## 4.2.3

### Patch Changes

- Updated dependencies [e11b241]
    - @khanacademy/wonder-blocks-modal@8.8.0

## 4.2.2

### Patch Changes

- @khanacademy/wonder-blocks-modal@8.7.12

## 4.2.1

### Patch Changes

- Updated dependencies [357a19c]
- Updated dependencies [6e4158c]
    - @khanacademy/wonder-blocks-tokens@17.3.0
    - @khanacademy/wonder-blocks-layout@3.1.60
    - @khanacademy/wonder-blocks-modal@8.7.11
    - @khanacademy/wonder-blocks-typography@5.0.3

## 4.2.0

### Minor Changes

- b2bf6d3: Add a `variant` prop to `Tooltip` to support a new `strong` variant. The `strong` variant renders the tooltip with an inverse/knockout ("black") background and light ("white") text. It defaults to `subtle`, which is the existing tooltip styling.

## 4.1.85

### Patch Changes

- Updated dependencies [3e7925e]
    - @khanacademy/wonder-blocks-tokens@17.2.0
    - @khanacademy/wonder-blocks-layout@3.1.59
    - @khanacademy/wonder-blocks-modal@8.7.10
    - @khanacademy/wonder-blocks-typography@5.0.2

## 4.1.84

### Patch Changes

- Updated dependencies [dfcf49b]
    - @khanacademy/wonder-blocks-tokens@17.1.0
    - @khanacademy/wonder-blocks-layout@3.1.58
    - @khanacademy/wonder-blocks-modal@8.7.9
    - @khanacademy/wonder-blocks-typography@5.0.1

## 4.1.83

### Patch Changes

- Updated dependencies [9d8e5e3]
- Updated dependencies [9d8e5e3]
    - @khanacademy/wonder-blocks-tokens@17.0.0
    - @khanacademy/wonder-blocks-typography@5.0.0
    - @khanacademy/wonder-blocks-layout@3.1.57
    - @khanacademy/wonder-blocks-modal@8.7.8

## 4.1.82

### Patch Changes

- Updated dependencies [0735aef]
    - @khanacademy/wonder-blocks-tokens@16.8.1
    - @khanacademy/wonder-blocks-layout@3.1.56
    - @khanacademy/wonder-blocks-modal@8.7.7
    - @khanacademy/wonder-blocks-typography@4.3.9

## 4.1.81

### Patch Changes

- @khanacademy/wonder-blocks-modal@8.7.6

## 4.1.80

### Patch Changes

- Updated dependencies [f13552a]
    - @khanacademy/wonder-blocks-tokens@16.8.0
    - @khanacademy/wonder-blocks-layout@3.1.55
    - @khanacademy/wonder-blocks-modal@8.7.5
    - @khanacademy/wonder-blocks-typography@4.3.8

## 4.1.79

### Patch Changes

- b1fff24: Tooltip: Use semantic color tokens for the tooltip tail when a background color is not passed in
- Updated dependencies [c033245]
- Updated dependencies [0907f64]
- Updated dependencies [9773405]
- Updated dependencies [9773405]
- Updated dependencies [022e775]
- Updated dependencies [e181c15]
- Updated dependencies [29ae44b]
- Updated dependencies [c033245]
- Updated dependencies [a2bbc0a]
    - @khanacademy/wonder-blocks-modal@8.7.4
    - @khanacademy/wonder-blocks-tokens@16.7.0
    - @khanacademy/wonder-blocks-layout@3.1.54
    - @khanacademy/wonder-blocks-typography@4.3.7

## 4.1.78

### Patch Changes

- @khanacademy/wonder-blocks-modal@8.7.3
- @khanacademy/wonder-blocks-core@12.4.4

## 4.1.77

### Patch Changes

- Updated dependencies [a676ce6]
    - @khanacademy/wonder-blocks-tokens@16.6.0
    - @khanacademy/wonder-blocks-layout@3.1.53
    - @khanacademy/wonder-blocks-modal@8.7.2
    - @khanacademy/wonder-blocks-typography@4.3.6

## 4.1.76

### Patch Changes

- 40cb70f: Add `require-logical-properties-for-rtl` ESLint rule to `eslint-plugin-wonder-blocks` recommended config, and migrate all Wonder Blocks component source files to use CSS logical properties for improved RTL layout support.
- 40cb70f: Enable RTL logical-properties ESLint rule in recommended config
- Updated dependencies [40cb70f]
- Updated dependencies [40cb70f]
    - @khanacademy/wonder-blocks-core@12.4.4
    - @khanacademy/wonder-blocks-modal@8.7.1
    - @khanacademy/wonder-blocks-layout@3.1.52
    - @khanacademy/wonder-blocks-typography@4.3.5

## 4.1.75

### Patch Changes

- Updated dependencies [44bde5e]
- Updated dependencies [27a211d]
    - @khanacademy/wonder-blocks-tokens@16.5.0
    - @khanacademy/wonder-blocks-modal@8.7.0
    - @khanacademy/wonder-blocks-layout@3.1.51
    - @khanacademy/wonder-blocks-typography@4.3.4

## 4.1.74

### Patch Changes

- Updated dependencies [245229a]
    - @khanacademy/wonder-blocks-tokens@16.4.1
    - @khanacademy/wonder-blocks-modal@8.6.5
    - @khanacademy/wonder-blocks-layout@3.1.50
    - @khanacademy/wonder-blocks-typography@4.3.3

## 4.1.73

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
    - @khanacademy/wonder-blocks-modal@8.6.4
    - @khanacademy/wonder-blocks-typography@4.3.2

## 4.1.72

### Patch Changes

- Updated dependencies [40f217b]
    - @khanacademy/wonder-blocks-tokens@16.3.0
    - @khanacademy/wonder-blocks-layout@3.1.48
    - @khanacademy/wonder-blocks-modal@8.6.3
    - @khanacademy/wonder-blocks-typography@4.3.1

## 4.1.71

### Patch Changes

- 00e6dda: Updates internal WB typography references to use the new system (Heading and BodyText)
- Updated dependencies [488728a]
- Updated dependencies [00e6dda]
    - @khanacademy/wonder-blocks-tokens@16.2.0
    - @khanacademy/wonder-blocks-typography@4.3.0
    - @khanacademy/wonder-blocks-layout@3.1.47
    - @khanacademy/wonder-blocks-modal@8.6.2

## 4.1.70

### Patch Changes

- @khanacademy/wonder-blocks-modal@8.6.1

## 4.1.69

### Patch Changes

- Updated dependencies [cd3884c]
    - @khanacademy/wonder-blocks-modal@8.6.0

## 4.1.68

### Patch Changes

- Updated dependencies [358eb9b]
    - @khanacademy/wonder-blocks-tokens@16.1.0
    - @khanacademy/wonder-blocks-layout@3.1.46
    - @khanacademy/wonder-blocks-modal@8.5.17
    - @khanacademy/wonder-blocks-typography@4.2.31

## 4.1.67

### Patch Changes

- Updated dependencies [c75abe9]
- Updated dependencies [c75abe9]
- Updated dependencies [530d692]
    - @khanacademy/wonder-blocks-tokens@16.0.0
    - @khanacademy/wonder-blocks-layout@3.1.45
    - @khanacademy/wonder-blocks-modal@8.5.16
    - @khanacademy/wonder-blocks-typography@4.2.30

## 4.1.66

### Patch Changes

- @khanacademy/wonder-blocks-modal@8.5.15

## 4.1.65

### Patch Changes

- Updated dependencies [8bb7ada]
    - @khanacademy/wonder-blocks-tokens@15.0.0
    - @khanacademy/wonder-blocks-layout@3.1.44
    - @khanacademy/wonder-blocks-modal@8.5.14
    - @khanacademy/wonder-blocks-typography@4.2.29

## 4.1.64

### Patch Changes

- Updated dependencies [d6ae5fb]
    - @khanacademy/wonder-blocks-core@12.4.3
    - @khanacademy/wonder-blocks-layout@3.1.43
    - @khanacademy/wonder-blocks-modal@8.5.13
    - @khanacademy/wonder-blocks-tokens@14.1.3
    - @khanacademy/wonder-blocks-typography@4.2.28

## 4.1.63

### Patch Changes

- Updated dependencies [673432c]
    - @khanacademy/wonder-blocks-modal@8.5.12

## 4.1.62

### Patch Changes

- Updated dependencies [f6457be]
    - @khanacademy/wonder-blocks-modal@8.5.11

## 4.1.61

### Patch Changes

- @khanacademy/wonder-blocks-modal@8.5.10

## 4.1.60

### Patch Changes

- Updated dependencies [70d6c08]
    - @khanacademy/wonder-blocks-tokens@14.1.3
    - @khanacademy/wonder-blocks-layout@3.1.42
    - @khanacademy/wonder-blocks-modal@8.5.9
    - @khanacademy/wonder-blocks-typography@4.2.27

## 4.1.59

### Patch Changes

- @khanacademy/wonder-blocks-modal@8.5.8

## 4.1.58

### Patch Changes

- Updated dependencies [8b713e2]
    - @khanacademy/wonder-blocks-modal@8.5.7

## 4.1.57

### Patch Changes

- Updated dependencies [40d1eb2]
    - @khanacademy/wonder-blocks-modal@8.5.6

## 4.1.56

### Patch Changes

- 8a36c70: Re-publish to publish with Trusted Publishing
- 3e0d137: Re-publishing via Trusted Publishing
- Updated dependencies [8a36c70]
- Updated dependencies [3e0d137]
    - @khanacademy/wonder-blocks-core@12.4.2
    - @khanacademy/wonder-blocks-layout@3.1.41
    - @khanacademy/wonder-blocks-modal@8.5.5
    - @khanacademy/wonder-blocks-tokens@14.1.2
    - @khanacademy/wonder-blocks-typography@4.2.26

## 4.1.55

### Patch Changes

- Updated dependencies [540371d]
    - @khanacademy/wonder-blocks-tokens@14.1.1
    - @khanacademy/wonder-blocks-layout@3.1.40
    - @khanacademy/wonder-blocks-modal@8.5.4
    - @khanacademy/wonder-blocks-typography@4.2.25

## 4.1.54

### Patch Changes

- Updated dependencies [272bf31]
    - @khanacademy/wonder-blocks-tokens@14.1.0
    - @khanacademy/wonder-blocks-layout@3.1.39
    - @khanacademy/wonder-blocks-modal@8.5.3
    - @khanacademy/wonder-blocks-typography@4.2.24

## 4.1.53

### Patch Changes

- Updated dependencies [8ea7b98]
    - @khanacademy/wonder-blocks-modal@8.5.2

## 4.1.52

### Patch Changes

- 6d5c485: Include provenance information when publishing to npmjs
- Updated dependencies [6d5c485]
    - @khanacademy/wonder-blocks-core@12.4.1
    - @khanacademy/wonder-blocks-layout@3.1.38
    - @khanacademy/wonder-blocks-modal@8.5.1
    - @khanacademy/wonder-blocks-tokens@14.0.1
    - @khanacademy/wonder-blocks-typography@4.2.23

## 4.1.51

### Patch Changes

- Updated dependencies [9a989a4]
- Updated dependencies [1d94230]
    - @khanacademy/wonder-blocks-modal@8.5.0

## 4.1.50

### Patch Changes

- @khanacademy/wonder-blocks-modal@8.4.6

## 4.1.49

### Patch Changes

- Updated dependencies [aa67854]
    - @khanacademy/wonder-blocks-modal@8.4.5

## 4.1.48

### Patch Changes

- @khanacademy/wonder-blocks-modal@8.4.4

## 4.1.47

### Patch Changes

- 6963849: Updates boxShadow to use `core.shadow.transparent.low` instead of a primitive `color` token.
- f627dca: Updates boxShadow to use `boxShadow` tokens.
- Updated dependencies [6963849]
- Updated dependencies [f627dca]
- Updated dependencies [6963849]
- Updated dependencies [f627dca]
    - @khanacademy/wonder-blocks-tokens@14.0.0
    - @khanacademy/wonder-blocks-modal@8.4.3
    - @khanacademy/wonder-blocks-layout@3.1.37
    - @khanacademy/wonder-blocks-typography@4.2.22

## 4.1.46

### Patch Changes

- @khanacademy/wonder-blocks-modal@8.4.2

## 4.1.45

### Patch Changes

- Updated dependencies [ede6085]
- Updated dependencies [a70f274]
    - @khanacademy/wonder-blocks-tokens@13.0.0
    - @khanacademy/wonder-blocks-layout@3.1.36
    - @khanacademy/wonder-blocks-modal@8.4.1
    - @khanacademy/wonder-blocks-typography@4.2.21

## 4.1.44

### Patch Changes

- Updated dependencies [45655a7]
    - @khanacademy/wonder-blocks-modal@8.4.0

## 4.1.43

### Patch Changes

- 1feec01: Replace use of `surface` tokens in components in favour of `background` tokens
- Updated dependencies [1feec01]
    - @khanacademy/wonder-blocks-tokens@12.2.1
    - @khanacademy/wonder-blocks-modal@8.3.1
    - @khanacademy/wonder-blocks-layout@3.1.35
    - @khanacademy/wonder-blocks-typography@4.2.20

## 4.1.42

### Patch Changes

- Updated dependencies [f32064b]
- Updated dependencies [f32064b]
    - @khanacademy/wonder-blocks-modal@8.3.0

## 4.1.41

### Patch Changes

- Updated dependencies [5a02279]
- Updated dependencies [aa6ad92]
- Updated dependencies [aa6ad92]
    - @khanacademy/wonder-blocks-tokens@12.2.0
    - @khanacademy/wonder-blocks-layout@3.1.34
    - @khanacademy/wonder-blocks-modal@8.2.3
    - @khanacademy/wonder-blocks-typography@4.2.19

## 4.1.40

### Patch Changes

- Updated dependencies [4aad557]
    - @khanacademy/wonder-blocks-tokens@12.1.0
    - @khanacademy/wonder-blocks-layout@3.1.33
    - @khanacademy/wonder-blocks-modal@8.2.2
    - @khanacademy/wonder-blocks-typography@4.2.18

## 4.1.39

### Patch Changes

- Updated dependencies [1334e74]
    - @khanacademy/wonder-blocks-core@12.4.0
    - @khanacademy/wonder-blocks-layout@3.1.32
    - @khanacademy/wonder-blocks-modal@8.2.1
    - @khanacademy/wonder-blocks-typography@4.2.17

## 4.1.38

### Patch Changes

- Updated dependencies [72e9eed]
    - @khanacademy/wonder-blocks-modal@8.2.0

## 4.1.37

### Patch Changes

- Updated dependencies [e559ab0]
- Updated dependencies [98f4272]
- Updated dependencies [b3dd28f]
- Updated dependencies [3c3d8fb]
    - @khanacademy/wonder-blocks-tokens@12.0.2
    - @khanacademy/wonder-blocks-layout@3.1.31
    - @khanacademy/wonder-blocks-modal@8.1.9
    - @khanacademy/wonder-blocks-typography@4.2.16

## 4.1.36

### Patch Changes

- Updated dependencies [9aad939]
    - @khanacademy/wonder-blocks-tokens@12.0.1
    - @khanacademy/wonder-blocks-layout@3.1.30
    - @khanacademy/wonder-blocks-modal@8.1.8
    - @khanacademy/wonder-blocks-typography@4.2.15

## 4.1.35

### Patch Changes

- Updated dependencies [eafcfa3]
- Updated dependencies [fc6e4b7]
- Updated dependencies [956f8bd]
- Updated dependencies [eafcfa3]
- Updated dependencies [b42b694]
- Updated dependencies [956f8bd]
    - @khanacademy/wonder-blocks-tokens@12.0.0
    - @khanacademy/wonder-blocks-modal@8.1.7
    - @khanacademy/wonder-blocks-layout@3.1.29
    - @khanacademy/wonder-blocks-typography@4.2.14

## 4.1.34

### Patch Changes

- Updated dependencies [03415d1]
    - @khanacademy/wonder-blocks-tokens@11.4.1
    - @khanacademy/wonder-blocks-layout@3.1.28
    - @khanacademy/wonder-blocks-modal@8.1.6
    - @khanacademy/wonder-blocks-typography@4.2.13

## 4.1.33

### Patch Changes

- Updated dependencies [4d207b1]
    - @khanacademy/wonder-blocks-tokens@11.4.0
    - @khanacademy/wonder-blocks-layout@3.1.27
    - @khanacademy/wonder-blocks-modal@8.1.5
    - @khanacademy/wonder-blocks-typography@4.2.12

## 4.1.32

### Patch Changes

- Updated dependencies [7cd0ebf]
- Updated dependencies [51b6e69]
- Updated dependencies [51b6e69]
    - @khanacademy/wonder-blocks-tokens@11.3.1
    - @khanacademy/wonder-blocks-layout@3.1.26
    - @khanacademy/wonder-blocks-modal@8.1.4
    - @khanacademy/wonder-blocks-typography@4.2.11

## 4.1.31

### Patch Changes

- Updated dependencies [a98fe6c]
- Updated dependencies [e21e448]
- Updated dependencies [e21e448]
- Updated dependencies [dddbe55]
    - @khanacademy/wonder-blocks-tokens@11.3.0
    - @khanacademy/wonder-blocks-typography@4.2.10
    - @khanacademy/wonder-blocks-layout@3.1.25
    - @khanacademy/wonder-blocks-modal@8.1.3

## 4.1.30

### Patch Changes

- Updated dependencies [d8716ab]
    - @khanacademy/wonder-blocks-tokens@11.2.2
    - @khanacademy/wonder-blocks-layout@3.1.24
    - @khanacademy/wonder-blocks-modal@8.1.2
    - @khanacademy/wonder-blocks-typography@4.2.9

## 4.1.29

### Patch Changes

- Updated dependencies [de9435a]
- Updated dependencies [f50aafc]
    - @khanacademy/wonder-blocks-tokens@11.2.1
    - @khanacademy/wonder-blocks-layout@3.1.23
    - @khanacademy/wonder-blocks-modal@8.1.1
    - @khanacademy/wonder-blocks-typography@4.2.8

## 4.1.28

### Patch Changes

- Updated dependencies [e457d8c]
- Updated dependencies [e457d8c]
    - @khanacademy/wonder-blocks-modal@8.1.0
    - @khanacademy/wonder-blocks-tokens@11.2.0
    - @khanacademy/wonder-blocks-layout@3.1.22
    - @khanacademy/wonder-blocks-typography@4.2.7

## 4.1.27

### Patch Changes

- Updated dependencies [f26858a]
    - @khanacademy/wonder-blocks-tokens@11.1.1
    - @khanacademy/wonder-blocks-layout@3.1.21
    - @khanacademy/wonder-blocks-modal@8.0.1
    - @khanacademy/wonder-blocks-typography@4.2.6

## 4.1.26

### Patch Changes

- Updated dependencies [705ee01]
- Updated dependencies [9ef528a]
- Updated dependencies [038f9a9]
    - @khanacademy/wonder-blocks-typography@4.2.5
    - @khanacademy/wonder-blocks-modal@8.0.0

## 4.1.25

### Patch Changes

- Updated dependencies [0f4f771]
    - @khanacademy/wonder-blocks-tokens@11.1.0
    - @khanacademy/wonder-blocks-layout@3.1.20
    - @khanacademy/wonder-blocks-modal@7.1.25
    - @khanacademy/wonder-blocks-typography@4.2.4

## 4.1.24

### Patch Changes

- Updated dependencies [1ac2ba7]
- Updated dependencies [0cb7a69]
- Updated dependencies [cbf58b0]
    - @khanacademy/wonder-blocks-tokens@11.0.0
    - @khanacademy/wonder-blocks-layout@3.1.19
    - @khanacademy/wonder-blocks-modal@7.1.24
    - @khanacademy/wonder-blocks-typography@4.2.3

## 4.1.23

### Patch Changes

- Updated dependencies [7811eb1]
    - @khanacademy/wonder-blocks-tokens@10.6.0
    - @khanacademy/wonder-blocks-layout@3.1.18
    - @khanacademy/wonder-blocks-modal@7.1.23
    - @khanacademy/wonder-blocks-typography@4.2.2

## 4.1.22

### Patch Changes

- @khanacademy/wonder-blocks-modal@7.1.22

## 4.1.21

### Patch Changes

- Updated dependencies [8468d8d]
    - @khanacademy/wonder-blocks-tokens@10.5.0
    - @khanacademy/wonder-blocks-layout@3.1.17
    - @khanacademy/wonder-blocks-modal@7.1.21
    - @khanacademy/wonder-blocks-typography@4.2.1

## 4.1.20

### Patch Changes

- Updated dependencies [6998d03]
    - @khanacademy/wonder-blocks-typography@4.2.0
    - @khanacademy/wonder-blocks-modal@7.1.20

## 4.1.19

### Patch Changes

- 9bacc1a: Replaces all existing `semanticColor.border` references to use `semanticColor.core.border`
- 7abcccf: Replace call sites to use `core.background` instead of `action`.
- Updated dependencies [b1ee2b4]
- Updated dependencies [7abcccf]
- Updated dependencies [9bacc1a]
- Updated dependencies [9bacc1a]
- Updated dependencies [7abcccf]
- Updated dependencies [1c3c335]
- Updated dependencies [689f5d3]
- Updated dependencies [7d2a646]
    - @khanacademy/wonder-blocks-tokens@10.4.0
    - @khanacademy/wonder-blocks-modal@7.1.19
    - @khanacademy/wonder-blocks-typography@4.1.0
    - @khanacademy/wonder-blocks-layout@3.1.16

## 4.1.18

### Patch Changes

- Updated dependencies [dd76e7c]
- Updated dependencies [dd76e7c]
    - @khanacademy/wonder-blocks-typography@4.0.0
    - @khanacademy/wonder-blocks-tokens@10.3.0
    - @khanacademy/wonder-blocks-core@12.3.0
    - @khanacademy/wonder-blocks-layout@3.1.15
    - @khanacademy/wonder-blocks-modal@7.1.18

## 4.1.17

### Patch Changes

- Updated dependencies [1338494]
    - @khanacademy/wonder-blocks-tokens@10.2.1
    - @khanacademy/wonder-blocks-layout@3.1.14
    - @khanacademy/wonder-blocks-modal@7.1.17
    - @khanacademy/wonder-blocks-typography@3.2.4

## 4.1.16

### Patch Changes

- Updated dependencies [c7d95bf]
- Updated dependencies [668093b]
    - @khanacademy/wonder-blocks-tokens@10.2.0
    - @khanacademy/wonder-blocks-core@12.3.0
    - @khanacademy/wonder-blocks-layout@3.1.13
    - @khanacademy/wonder-blocks-modal@7.1.16
    - @khanacademy/wonder-blocks-typography@3.2.3

## 4.1.15

### Patch Changes

- Updated dependencies [a1be4c5]
- Updated dependencies [d00a6f1]
- Updated dependencies [abf5496]
- Updated dependencies [812c167]
    - @khanacademy/wonder-blocks-tokens@10.1.0
    - @khanacademy/wonder-blocks-layout@3.1.12
    - @khanacademy/wonder-blocks-modal@7.1.15
    - @khanacademy/wonder-blocks-typography@3.2.2

## 4.1.14

### Patch Changes

- Updated dependencies [28fa0c0]
- Updated dependencies [28fa0c0]
    - @khanacademy/wonder-blocks-core@12.3.0
    - @khanacademy/wonder-blocks-layout@3.1.11
    - @khanacademy/wonder-blocks-modal@7.1.14
    - @khanacademy/wonder-blocks-typography@3.2.1

## 4.1.13

### Patch Changes

- 9bb3cf2: Fix tooltips so that they are read out by screen readers
- Updated dependencies [b9e4946]
- Updated dependencies [b9e4946]
    - @khanacademy/wonder-blocks-tokens@10.0.0
    - @khanacademy/wonder-blocks-typography@3.2.0
    - @khanacademy/wonder-blocks-layout@3.1.10
    - @khanacademy/wonder-blocks-modal@7.1.13
    - @khanacademy/wonder-blocks-core@12.2.1

## 4.1.12

### Patch Changes

- @khanacademy/wonder-blocks-modal@7.1.12

## 4.1.11

### Patch Changes

- Updated dependencies [2656fd4]
- Updated dependencies [6018552]
- Updated dependencies [7bbf311]
- Updated dependencies [7f79943]
    - @khanacademy/wonder-blocks-tokens@9.0.0
    - @khanacademy/wonder-blocks-layout@3.1.9
    - @khanacademy/wonder-blocks-modal@7.1.11

## 4.1.10

### Patch Changes

- Updated dependencies [e63adea]
    - @khanacademy/wonder-blocks-tokens@8.0.0
    - @khanacademy/wonder-blocks-layout@3.1.8
    - @khanacademy/wonder-blocks-modal@7.1.10

## 4.1.9

### Patch Changes

- e8ccf60: Update `borderRadius` styles to use new `border.radius` tokens
- Updated dependencies [e8ccf60]
- Updated dependencies [e8ccf60]
    - @khanacademy/wonder-blocks-modal@7.1.9
    - @khanacademy/wonder-blocks-tokens@7.0.0
    - @khanacademy/wonder-blocks-layout@3.1.7

## 4.1.8

### Patch Changes

- @khanacademy/wonder-blocks-core@12.2.1
- @khanacademy/wonder-blocks-modal@7.1.8

## 4.1.7

### Patch Changes

- Updated dependencies [24bf12f]
    - @khanacademy/wonder-blocks-tokens@6.0.0
    - @khanacademy/wonder-blocks-layout@3.1.6
    - @khanacademy/wonder-blocks-modal@7.1.7

## 4.1.6

### Patch Changes

- Updated dependencies [3dc5dac]
- Updated dependencies [4846e9c]
    - @khanacademy/wonder-blocks-tokens@5.2.0
    - @khanacademy/wonder-blocks-modal@7.1.6
    - @khanacademy/wonder-blocks-layout@3.1.5

## 4.1.5

### Patch Changes

- Updated dependencies [4887c59]
- Updated dependencies [86e1901]
- Updated dependencies [61f7837]
    - @khanacademy/wonder-blocks-modal@7.1.5

## 4.1.4

### Patch Changes

- 1d7be37: Use pnpm catalog to pin dependency versions across packages
- Updated dependencies [1d7be37]
- Updated dependencies [999101f]
    - @khanacademy/wonder-blocks-typography@3.1.3
    - @khanacademy/wonder-blocks-layout@3.1.4
    - @khanacademy/wonder-blocks-modal@7.1.4
    - @khanacademy/wonder-blocks-core@12.2.1
    - @khanacademy/wonder-blocks-tokens@5.1.1

## 4.1.3

### Patch Changes

- Updated dependencies [507cf2f]
    - @khanacademy/wonder-blocks-tokens@5.1.0
    - @khanacademy/wonder-blocks-layout@3.1.3
    - @khanacademy/wonder-blocks-modal@7.1.3

## 4.1.2

### Patch Changes

- fff5da0: Migrate to semanticColor tokens
- Updated dependencies [ed26d66]
- Updated dependencies [5655b9f]
- Updated dependencies [5655b9f]
- Updated dependencies [8f53293]
- Updated dependencies [6d37702]
- Updated dependencies [051f0f8]
- Updated dependencies [e1b78db]
- Updated dependencies [051f0f8]
    - @khanacademy/wonder-blocks-core@12.2.0
    - @khanacademy/wonder-blocks-tokens@5.0.0
    - @khanacademy/wonder-blocks-modal@7.1.2
    - @khanacademy/wonder-blocks-layout@3.1.2
    - @khanacademy/wonder-blocks-typography@3.1.2

## 4.1.1

### Patch Changes

- ee8d95a: Rollback rollup version from v4 to v2 to prevent an issue with CJS builds in unit tests
- Updated dependencies [ee8d95a]
    - @khanacademy/wonder-blocks-core@12.1.1
    - @khanacademy/wonder-blocks-layout@3.1.1
    - @khanacademy/wonder-blocks-modal@7.1.1
    - @khanacademy/wonder-blocks-tokens@4.2.1
    - @khanacademy/wonder-blocks-typography@3.1.1

## 4.1.0

### Minor Changes

- f03298f: Tooling:

    - Switching to `pnpm`.
    - Upgrading `rollup` to v4 and `@babel/runtime` to match the current webapp version.

### Patch Changes

- bb2a026: pnpm: Switch to workspace protocol to handle dependency versions with changesets on monorepo setup"
- Updated dependencies [969864b]
- Updated dependencies [bb2a026]
- Updated dependencies [f03298f]
    - @khanacademy/wonder-blocks-core@12.1.0
    - @khanacademy/wonder-blocks-typography@3.1.0
    - @khanacademy/wonder-blocks-layout@3.1.0
    - @khanacademy/wonder-blocks-modal@7.1.0
    - @khanacademy/wonder-blocks-tokens@4.2.0

## 4.0.7

### Patch Changes

- Updated dependencies [0199324d]
    - @khanacademy/wonder-blocks-core@12.0.0
    - @khanacademy/wonder-blocks-layout@3.0.8
    - @khanacademy/wonder-blocks-modal@7.0.7
    - @khanacademy/wonder-blocks-typography@3.0.6

## 4.0.6

### Patch Changes

- @khanacademy/wonder-blocks-modal@7.0.6

## 4.0.5

### Patch Changes

- Updated dependencies [8cfaeab0]
- Updated dependencies [c162abb4]
    - @khanacademy/wonder-blocks-tokens@4.1.0
    - @khanacademy/wonder-blocks-layout@3.0.7
    - @khanacademy/wonder-blocks-modal@7.0.5

## 4.0.4

### Patch Changes

- Updated dependencies [0de25cd8]
    - @khanacademy/wonder-blocks-tokens@4.0.0
    - @khanacademy/wonder-blocks-layout@3.0.6
    - @khanacademy/wonder-blocks-modal@7.0.4

## 4.0.3

### Patch Changes

- Updated dependencies [7516b239]
    - @khanacademy/wonder-blocks-core@11.1.0
    - @khanacademy/wonder-blocks-layout@3.0.5
    - @khanacademy/wonder-blocks-modal@7.0.3
    - @khanacademy/wonder-blocks-typography@3.0.5

## 4.0.2

### Patch Changes

- 11a0f5c6: No functional changes. Adding prepublishOnly script.
- Updated dependencies [11a0f5c6]
    - @khanacademy/wonder-blocks-typography@3.0.4
    - @khanacademy/wonder-blocks-layout@3.0.4
    - @khanacademy/wonder-blocks-tokens@3.0.1
    - @khanacademy/wonder-blocks-modal@7.0.2
    - @khanacademy/wonder-blocks-core@11.0.1

## 4.0.1

### Patch Changes

- Updated dependencies [d23c9c5f]
    - @khanacademy/wonder-blocks-core@11.0.0
    - @khanacademy/wonder-blocks-layout@3.0.3
    - @khanacademy/wonder-blocks-modal@7.0.1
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
    - @khanacademy/wonder-blocks-modal@7.0.0
    - @khanacademy/wonder-blocks-layout@3.0.2
    - @khanacademy/wonder-blocks-typography@3.0.2

## 3.0.1

### Patch Changes

- Updated dependencies [f4abd572]
- Updated dependencies [0955be7e]
    - @khanacademy/wonder-blocks-core@9.0.0
    - @khanacademy/wonder-blocks-modal@6.0.1
    - @khanacademy/wonder-blocks-layout@3.0.1
    - @khanacademy/wonder-blocks-typography@3.0.1

## 3.0.0

### Major Changes

- e6abdd17: Upgrade to React 18

### Patch Changes

- Updated dependencies [e6abdd17]
    - @khanacademy/wonder-blocks-core@8.0.0
    - @khanacademy/wonder-blocks-layout@3.0.0
    - @khanacademy/wonder-blocks-modal@6.0.0
    - @khanacademy/wonder-blocks-tokens@3.0.0
    - @khanacademy/wonder-blocks-typography@3.0.0

## 2.5.5

### Patch Changes

- Updated dependencies [b5cad0b1]
    - @khanacademy/wonder-blocks-modal@5.1.17

## 2.5.4

### Patch Changes

- @khanacademy/wonder-blocks-modal@5.1.16

## 2.5.3

### Patch Changes

- Updated dependencies [6999fd39]
    - @khanacademy/wonder-blocks-tokens@2.1.0
    - @khanacademy/wonder-blocks-layout@2.2.2
    - @khanacademy/wonder-blocks-modal@5.1.15

## 2.5.2

### Patch Changes

- @khanacademy/wonder-blocks-modal@5.1.14

## 2.5.1

### Patch Changes

- @khanacademy/wonder-blocks-modal@5.1.13

## 2.5.0

### Minor Changes

- badad6ee: Adds a `viewportPadding` prop to provide spacing between the popper and the viewport edges. If this prop is not provided, default spacing is applied.

### Patch Changes

- fcab789b: Only show the `TooltipPopper` contents once the popper has positioned itself. This fixes the issue where Tooltips are initially rendered in the top left corner for a brief moment before moving to the correct position (which was causing a flickering effect).

## 2.4.3

### Patch Changes

- 02a1b298: Make sure we don't package tsconfig and tsbuildinfo files
- Updated dependencies [02a1b298]
    - @khanacademy/wonder-blocks-core@7.0.1
    - @khanacademy/wonder-blocks-layout@2.2.1
    - @khanacademy/wonder-blocks-modal@5.1.12
    - @khanacademy/wonder-blocks-tokens@2.0.1
    - @khanacademy/wonder-blocks-typography@2.1.16

## 2.4.2

### Patch Changes

- @khanacademy/wonder-blocks-modal@5.1.11

## 2.4.1

### Patch Changes

- Updated dependencies [07f7f407]
    - @khanacademy/wonder-blocks-core@7.0.0
    - @khanacademy/wonder-blocks-layout@2.2.0
    - @khanacademy/wonder-blocks-modal@5.1.10
    - @khanacademy/wonder-blocks-typography@2.1.15

## 2.4.0

### Minor Changes

- 79b9fdb1: Update tooltip implementation of Popper to:

    - Ensure that the popper doesn't disappear when the referenced element is not in view in very small screen sizes. This ensures customers can interact with the popper in extra small screen sizes or +400% zoom without the popper randomly disappearing.
    - Addition of an optional property to set what the root boundary is for the popper behavior. This is set to "viewport" by default, causing the popper to be positioned based on the user's viewport. If set to "document", it will position itself based on where there is available room within the document body

## 2.3.9

### Patch Changes

- Updated dependencies [f17dc1ee]
- Updated dependencies [991eb43f]
    - @khanacademy/wonder-blocks-tokens@2.0.0
    - @khanacademy/wonder-blocks-layout@2.1.3
    - @khanacademy/wonder-blocks-modal@5.1.9

## 2.3.8

### Patch Changes

- be540444: Fix tooltip bug where it sometimes flickers and stays hidden when the anchor is hovered over in Firefox

## 2.3.7

### Patch Changes

- 559e82d5: Update to build tooling, generating smaller output
- Updated dependencies [559e82d5]
    - @khanacademy/wonder-blocks-core@6.4.3
    - @khanacademy/wonder-blocks-layout@2.1.2
    - @khanacademy/wonder-blocks-modal@5.1.8
    - @khanacademy/wonder-blocks-tokens@1.3.1
    - @khanacademy/wonder-blocks-typography@2.1.14

## 2.3.6

### Patch Changes

- Updated dependencies [eab37b8b]
    - @khanacademy/wonder-blocks-core@6.4.2
    - @khanacademy/wonder-blocks-layout@2.1.1
    - @khanacademy/wonder-blocks-modal@5.1.7
    - @khanacademy/wonder-blocks-typography@2.1.13

## 2.3.5

### Patch Changes

- @khanacademy/wonder-blocks-modal@5.1.6

## 2.3.4

### Patch Changes

- @khanacademy/wonder-blocks-modal@5.1.5

## 2.3.3

### Patch Changes

- Updated dependencies [47a758b6]
    - @khanacademy/wonder-blocks-layout@2.1.0
    - @khanacademy/wonder-blocks-modal@5.1.4

## 2.3.2

### Patch Changes

- Updated dependencies [5dfac06e]
    - @khanacademy/wonder-blocks-core@6.4.1
    - @khanacademy/wonder-blocks-layout@2.0.33
    - @khanacademy/wonder-blocks-modal@5.1.3
    - @khanacademy/wonder-blocks-typography@2.1.12

## 2.3.1

### Patch Changes

- @khanacademy/wonder-blocks-modal@5.1.2

## 2.3.0

### Minor Changes

- d2d84ca2: Removing unusable strings from union in Popover's `placement` prop

### Patch Changes

- Updated dependencies [9bfeead9]
    - @khanacademy/wonder-blocks-tokens@1.3.0
    - @khanacademy/wonder-blocks-layout@2.0.32
    - @khanacademy/wonder-blocks-modal@5.1.1

## 2.2.1

### Patch Changes

- Updated dependencies [58075352]
    - @khanacademy/wonder-blocks-modal@5.1.0
    - @khanacademy/wonder-blocks-core@6.4.0
    - @khanacademy/wonder-blocks-layout@2.0.31
    - @khanacademy/wonder-blocks-typography@2.1.11

## 2.2.0

### Minor Changes

- 98ab6820: Add autoUpdate prop to update the tooltip position when the trigger element changes

### Patch Changes

- Updated dependencies [1b741a83]
    - @khanacademy/wonder-blocks-modal@5.0.0

## 2.1.32

### Patch Changes

- Updated dependencies [874081aa]
- Updated dependencies [874081aa]
- Updated dependencies [a9bf603a]
    - @khanacademy/wonder-blocks-tokens@1.2.0
    - @khanacademy/wonder-blocks-modal@4.2.8
    - @khanacademy/wonder-blocks-layout@2.0.30

## 2.1.31

### Patch Changes

- Updated dependencies [c39bfd29]
    - @khanacademy/wonder-blocks-layout@2.0.29
    - @khanacademy/wonder-blocks-modal@4.2.7

## 2.1.30

### Patch Changes

- @khanacademy/wonder-blocks-modal@4.2.6

## 2.1.29

### Patch Changes

- Updated dependencies [4cfb4977]
    - @khanacademy/wonder-blocks-tokens@1.1.0
    - @khanacademy/wonder-blocks-layout@2.0.28
    - @khanacademy/wonder-blocks-modal@4.2.5

## 2.1.28

### Patch Changes

- @khanacademy/wonder-blocks-modal@4.2.4

## 2.1.27

### Patch Changes

- Updated dependencies [e83f8991]
    - @khanacademy/wonder-blocks-tokens@1.0.0
    - @khanacademy/wonder-blocks-layout@2.0.27
    - @khanacademy/wonder-blocks-modal@4.2.3

## 2.1.26

### Patch Changes

- 60aba5b8: Update internal spacing references (from wb-spacing to wb-tokens)
- 7c51f377: Migrate wb-color imports to use tokens.color
- Updated dependencies [60aba5b8]
- Updated dependencies [7cd7f6cc]
- Updated dependencies [7c51f377]
- Updated dependencies [7cd7f6cc]
- Updated dependencies [7c51f377]
    - @khanacademy/wonder-blocks-layout@2.0.26
    - @khanacademy/wonder-blocks-modal@4.2.2
    - @khanacademy/wonder-blocks-tokens@0.2.0

## 2.1.25

### Patch Changes

- @khanacademy/wonder-blocks-modal@4.2.1

## 2.1.24

### Patch Changes

- Updated dependencies [b7bae8f2]
- Updated dependencies [09c61d25]
    - @khanacademy/wonder-blocks-modal@4.2.0

## 2.1.23

### Patch Changes

- Updated dependencies [1b21747a]
    - @khanacademy/wonder-blocks-modal@4.1.0

## 2.1.22

### Patch Changes

- Updated dependencies [6df21f71]
    - @khanacademy/wonder-blocks-core@6.3.1
    - @khanacademy/wonder-blocks-layout@2.0.25
    - @khanacademy/wonder-blocks-modal@4.0.39
    - @khanacademy/wonder-blocks-typography@2.1.10

## 2.1.21

### Patch Changes

- @khanacademy/wonder-blocks-modal@4.0.38

## 2.1.20

### Patch Changes

- @khanacademy/wonder-blocks-modal@4.0.37

## 2.1.19

### Patch Changes

- @khanacademy/wonder-blocks-modal@4.0.36

## 2.1.18

### Patch Changes

- @khanacademy/wonder-blocks-modal@4.0.35

## 2.1.17

### Patch Changes

- @khanacademy/wonder-blocks-modal@4.0.34

## 2.1.16

### Patch Changes

- @khanacademy/wonder-blocks-modal@4.0.33

## 2.1.15

### Patch Changes

- @khanacademy/wonder-blocks-modal@4.0.32

## 2.1.14

### Patch Changes

- Updated dependencies [7055ca94]
    - @khanacademy/wonder-blocks-core@6.3.0
    - @khanacademy/wonder-blocks-layout@2.0.24
    - @khanacademy/wonder-blocks-modal@4.0.31
    - @khanacademy/wonder-blocks-typography@2.1.9

## 2.1.13

### Patch Changes

- Updated dependencies [b6fbd635]
- Updated dependencies [cc6b1950]
    - @khanacademy/wonder-blocks-layout@2.0.23
    - @khanacademy/wonder-blocks-modal@4.0.30

## 2.1.12

### Patch Changes

- @khanacademy/wonder-blocks-modal@4.0.29

## 2.1.11

### Patch Changes

- Updated dependencies [48d3c7e9]
    - @khanacademy/wonder-blocks-color@3.0.0
    - @khanacademy/wonder-blocks-modal@4.0.28

## 2.1.10

### Patch Changes

- @khanacademy/wonder-blocks-modal@4.0.27

## 2.1.9

### Patch Changes

- @khanacademy/wonder-blocks-modal@4.0.26

## 2.1.8

### Patch Changes

- Updated dependencies [4b97b9a2]
    - @khanacademy/wonder-blocks-core@6.2.0
    - @khanacademy/wonder-blocks-layout@2.0.22
    - @khanacademy/wonder-blocks-modal@4.0.25
    - @khanacademy/wonder-blocks-typography@2.1.8

## 2.1.7

### Patch Changes

- Updated dependencies [2871f0a9]
    - @khanacademy/wonder-blocks-core@6.1.1
    - @khanacademy/wonder-blocks-layout@2.0.21
    - @khanacademy/wonder-blocks-modal@4.0.24
    - @khanacademy/wonder-blocks-typography@2.1.7

## 2.1.6

### Patch Changes

- Updated dependencies [efb59c29]
- Updated dependencies [8bc40ed2]
    - @khanacademy/wonder-blocks-core@6.1.0
    - @khanacademy/wonder-blocks-layout@2.0.20
    - @khanacademy/wonder-blocks-modal@4.0.23
    - @khanacademy/wonder-blocks-typography@2.1.6

## 2.1.5

### Patch Changes

- Updated dependencies [f19da46e]
    - @khanacademy/wonder-blocks-core@6.0.2
    - @khanacademy/wonder-blocks-layout@2.0.19
    - @khanacademy/wonder-blocks-modal@4.0.22
    - @khanacademy/wonder-blocks-typography@2.1.5

## 2.1.4

### Patch Changes

- Updated dependencies [1920feb8]
    - @khanacademy/wonder-blocks-core@6.0.1
    - @khanacademy/wonder-blocks-layout@2.0.18
    - @khanacademy/wonder-blocks-modal@4.0.21
    - @khanacademy/wonder-blocks-typography@2.1.4

## 2.1.3

### Patch Changes

- @khanacademy/wonder-blocks-modal@4.0.20

## 2.1.2

### Patch Changes

- Updated dependencies [674a1e5c]
- Updated dependencies [674a1e5c]
    - @khanacademy/wonder-blocks-modal@4.0.19
    - @khanacademy/wonder-blocks-core@6.0.0
    - @khanacademy/wonder-blocks-layout@2.0.17
    - @khanacademy/wonder-blocks-typography@2.1.3

## 2.1.1

### Patch Changes

- Updated dependencies [1344436f]
    - @khanacademy/wonder-blocks-core@5.4.0
    - @khanacademy/wonder-blocks-modal@4.0.18
    - @khanacademy/wonder-blocks-layout@2.0.16
    - @khanacademy/wonder-blocks-typography@2.1.2

## 2.1.0

### Minor Changes

- 9f3752d4: Added custom styling for background color, text color, and padding to Tooltip

### Patch Changes

- Updated dependencies [9f3752d4]
    - @khanacademy/wonder-blocks-typography@2.1.1
    - @khanacademy/wonder-blocks-core@5.3.1
    - @khanacademy/wonder-blocks-modal@4.0.17
    - @khanacademy/wonder-blocks-layout@2.0.15

## 2.0.16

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
    - @khanacademy/wonder-blocks-modal@4.0.16
    - @khanacademy/wonder-blocks-layout@2.0.14

## 2.0.15

### Patch Changes

- @khanacademy/wonder-blocks-modal@4.0.15

## 2.0.14

### Patch Changes

- Updated dependencies [d4c412b5]
    - @khanacademy/wonder-blocks-core@5.2.3
    - @khanacademy/wonder-blocks-layout@2.0.13
    - @khanacademy/wonder-blocks-modal@4.0.14
    - @khanacademy/wonder-blocks-typography@2.0.13

## 2.0.13

### Patch Changes

- Updated dependencies [64a188e3]
    - @khanacademy/wonder-blocks-core@5.2.2
    - @khanacademy/wonder-blocks-layout@2.0.12
    - @khanacademy/wonder-blocks-modal@4.0.13
    - @khanacademy/wonder-blocks-typography@2.0.12

## 2.0.12

### Patch Changes

- 86f58e6b: Allow the popover tail to be optional. This is a non-breaking change as it defaults to being visible as before. The TooltipTail export of wonder-blocks-tooltip is modified to support this, but it is a minor change that does not impact the primary API and hence is a patch update. While the Popover change is similar, it has a direct impact to primary uses and so is a minor update.
- df9a10aa: Update state and props to be readonly in components using getDerivedStateFromProps()
- Updated dependencies [5a1ea891]
- Updated dependencies [df9a10aa]
    - @khanacademy/wonder-blocks-layout@2.0.11
    - @khanacademy/wonder-blocks-modal@4.0.12
    - @khanacademy/wonder-blocks-core@5.2.1
    - @khanacademy/wonder-blocks-typography@2.0.11

## 2.0.11

### Patch Changes

- fa70c895: Remove all TypeScript error suppressions on JSX attributes
- Updated dependencies [fa70c895]
- Updated dependencies [19ab0408]
- Updated dependencies [fa70c895]
    - @khanacademy/wonder-blocks-core@5.2.0
    - @khanacademy/wonder-blocks-modal@4.0.11
    - @khanacademy/wonder-blocks-layout@2.0.10
    - @khanacademy/wonder-blocks-typography@2.0.10

## 2.0.10

### Patch Changes

- @khanacademy/wonder-blocks-modal@4.0.10

## 2.0.9

### Patch Changes

- Updated dependencies [3c400719]
- Updated dependencies [a6164ed0]
    - @khanacademy/wonder-blocks-core@5.1.0
    - @khanacademy/wonder-blocks-modal@4.0.9
    - @khanacademy/wonder-blocks-layout@2.0.9
    - @khanacademy/wonder-blocks-typography@2.0.9

## 2.0.8

### Patch Changes

- @khanacademy/wonder-blocks-layout@2.0.8
- @khanacademy/wonder-blocks-modal@4.0.8
- @khanacademy/wonder-blocks-typography@2.0.8

## 2.0.7

### Patch Changes

- @khanacademy/wonder-blocks-layout@2.0.7
- @khanacademy/wonder-blocks-modal@4.0.7
- @khanacademy/wonder-blocks-typography@2.0.7

## 2.0.6

### Patch Changes

- c20f48f3: Don't transpile classes when building bundles
- Updated dependencies [c20f48f3]
    - @khanacademy/wonder-blocks-core@5.0.4
    - @khanacademy/wonder-blocks-layout@2.0.6
    - @khanacademy/wonder-blocks-modal@4.0.6
    - @khanacademy/wonder-blocks-typography@2.0.6

## 2.0.5

### Patch Changes

- @khanacademy/wonder-blocks-layout@2.0.5
- @khanacademy/wonder-blocks-modal@4.0.5
- @khanacademy/wonder-blocks-typography@2.0.5

## 2.0.4

### Patch Changes

- @khanacademy/wonder-blocks-layout@2.0.4
- @khanacademy/wonder-blocks-modal@4.0.4
- @khanacademy/wonder-blocks-typography@2.0.4

## 2.0.3

### Patch Changes

- Updated dependencies [b281e2eb]
    - @khanacademy/wonder-blocks-core@5.0.3
    - @khanacademy/wonder-blocks-layout@2.0.3
    - @khanacademy/wonder-blocks-modal@4.0.3
    - @khanacademy/wonder-blocks-typography@2.0.3

## 2.0.2

### Patch Changes

- Updated dependencies [21ce20c7]
    - @khanacademy/wonder-blocks-core@5.0.2
    - @khanacademy/wonder-blocks-layout@2.0.2
    - @khanacademy/wonder-blocks-modal@4.0.2
    - @khanacademy/wonder-blocks-typography@2.0.2

## 2.0.1

### Patch Changes

- ccb6fe00: Miscellaneous TS type fixes
- d4c2b18c: Fix a variety of issues with Flow types generated by flowgen
- Updated dependencies [ccb6fe00]
- Updated dependencies [d4c2b18c]
    - @khanacademy/wonder-blocks-core@5.0.1
    - @khanacademy/wonder-blocks-layout@2.0.1
    - @khanacademy/wonder-blocks-modal@4.0.1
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
    - @khanacademy/wonder-blocks-layout@2.0.0
    - @khanacademy/wonder-blocks-modal@4.0.0
    - @khanacademy/wonder-blocks-spacing@4.0.0
    - @khanacademy/wonder-blocks-typography@2.0.0

## 1.4.9

### Patch Changes

- b5ba5568: Ensure that flow lib defs use React.ElementConfig<> isntead of JSX.LibraryManagedAttributes<>
- Updated dependencies [b5ba5568]
    - @khanacademy/wonder-blocks-color@1.2.3
    - @khanacademy/wonder-blocks-core@4.9.1
    - @khanacademy/wonder-blocks-layout@1.4.19
    - @khanacademy/wonder-blocks-modal@3.0.10
    - @khanacademy/wonder-blocks-spacing@3.0.7
    - @khanacademy/wonder-blocks-typography@1.1.41

## 1.4.8

### Patch Changes

- Updated dependencies [779b031d]
    - @khanacademy/wonder-blocks-core@4.9.0
    - @khanacademy/wonder-blocks-layout@1.4.18
    - @khanacademy/wonder-blocks-modal@3.0.9
    - @khanacademy/wonder-blocks-typography@1.1.40

## 1.4.7

### Patch Changes

- d816af08: Update build and test configs use TypeScript
- 3891f544: Update babel config to include plugins that Storybook needed
- 0d28bb1c: Configured TypeScript
- 3d05f764: Fix HOCs and other type errors
- c2ec4902: Update eslint configuration, fix lint
- 2983c05b: Include 'types' field in package.json
- 77ff6a66: Generate Flow types from TypeScript types
- 873f4a14: Tweak 'Offset' type to use React.CSSProperties
- ec8d4b7f: Fix miscellaneous TypeScript errors
- Updated dependencies [d816af08]
- Updated dependencies [3891f544]
- Updated dependencies [0d28bb1c]
- Updated dependencies [873f4a14]
- Updated dependencies [3d05f764]
- Updated dependencies [c2ec4902]
- Updated dependencies [2983c05b]
- Updated dependencies [77ff6a66]
- Updated dependencies [ec8d4b7f]
    - @khanacademy/wonder-blocks-color@1.2.2
    - @khanacademy/wonder-blocks-core@4.8.0
    - @khanacademy/wonder-blocks-layout@1.4.17
    - @khanacademy/wonder-blocks-modal@3.0.8
    - @khanacademy/wonder-blocks-spacing@3.0.6
    - @khanacademy/wonder-blocks-typography@1.1.39

## 1.4.6

### Patch Changes

- 91cb727c: Remove file extensions from imports
- Updated dependencies [91cb727c]
- Updated dependencies [91cb727c]
- Updated dependencies [91cb727c]
    - @khanacademy/wonder-blocks-color@1.2.1
    - @khanacademy/wonder-blocks-core@4.7.0
    - @khanacademy/wonder-blocks-layout@1.4.16
    - @khanacademy/wonder-blocks-modal@3.0.7
    - @khanacademy/wonder-blocks-typography@1.1.38

## 1.4.5

### Patch Changes

- @khanacademy/wonder-blocks-modal@3.0.6

## 1.4.4

### Patch Changes

- Updated dependencies [496119f2]
    - @khanacademy/wonder-blocks-core@4.6.2
    - @khanacademy/wonder-blocks-modal@3.0.5
    - @khanacademy/wonder-blocks-layout@1.4.15
    - @khanacademy/wonder-blocks-typography@1.1.37

## 1.4.3

### Patch Changes

- @khanacademy/wonder-blocks-core@4.6.1
- @khanacademy/wonder-blocks-layout@1.4.14
- @khanacademy/wonder-blocks-modal@3.0.4
- @khanacademy/wonder-blocks-typography@1.1.36

## 1.4.2

### Patch Changes

- 5712eb36: Remove an unused function in TooltipTail: `_minDistanceFromCorners`
- Updated dependencies [b561425a]
- Updated dependencies [a566e232]
- Updated dependencies [d2b21a6e]
    - @khanacademy/wonder-blocks-core@4.6.0
    - @khanacademy/wonder-blocks-layout@1.4.13
    - @khanacademy/wonder-blocks-modal@3.0.3
    - @khanacademy/wonder-blocks-typography@1.1.35

## 1.4.1

### Patch Changes

- @khanacademy/wonder-blocks-modal@3.0.2

## 1.4.0

### Minor Changes

- b784d7a8: Allow Tooltip to be open/closed by its parent (controlled)

## 1.3.23

### Patch Changes

- @khanacademy/wonder-blocks-modal@3.0.1

## 1.3.22

### Patch Changes

- Updated dependencies [13cdc7fe]
    - @khanacademy/wonder-blocks-modal@3.0.0

## 1.3.21

### Patch Changes

- Updated dependencies [f3bcc1a9]
    - @khanacademy/wonder-blocks-modal@2.3.11

## 1.3.20

### Patch Changes

- Updated dependencies [175a2dd2]
    - @khanacademy/wonder-blocks-core@4.5.0
    - @khanacademy/wonder-blocks-layout@1.4.12
    - @khanacademy/wonder-blocks-modal@2.3.10
    - @khanacademy/wonder-blocks-typography@1.1.34

## 1.3.19

### Patch Changes

- @khanacademy/wonder-blocks-modal@2.3.9

## 1.3.18

### Patch Changes

- @khanacademy/wonder-blocks-modal@2.3.8

## 1.3.17

### Patch Changes

- Updated dependencies [6ee20af9]
    - @khanacademy/wonder-blocks-core@4.4.0
    - @khanacademy/wonder-blocks-layout@1.4.11
    - @khanacademy/wonder-blocks-modal@2.3.7
    - @khanacademy/wonder-blocks-typography@1.1.33

## 1.3.16

### Patch Changes

- e9364406: hide tooltip-tail from screen readers
- Updated dependencies [2546b126]
    - @khanacademy/wonder-blocks-modal@2.3.6

## 1.3.15

### Patch Changes

- Updated dependencies [34c7aacb]
    - @khanacademy/wonder-blocks-color@1.2.0
    - @khanacademy/wonder-blocks-modal@2.3.5

## 1.3.14

### Patch Changes

- @khanacademy/wonder-blocks-modal@2.3.4

## 1.3.13

### Patch Changes

- @khanacademy/wonder-blocks-modal@2.3.3

## 1.3.12

### Patch Changes

- Updated dependencies [5f4a4297]
- Updated dependencies [2b96fd59]
    - @khanacademy/wonder-blocks-core@4.3.2
    - @khanacademy/wonder-blocks-layout@1.4.10
    - @khanacademy/wonder-blocks-modal@2.3.2
    - @khanacademy/wonder-blocks-typography@1.1.32

## 1.3.11

### Patch Changes

- @khanacademy/wonder-blocks-core@4.3.1
- @khanacademy/wonder-blocks-layout@1.4.9
- @khanacademy/wonder-blocks-modal@2.3.1
- @khanacademy/wonder-blocks-typography@1.1.31

## 1.3.10

### Patch Changes

- Updated dependencies [7eaf74bd]
    - @khanacademy/wonder-blocks-modal@2.3.0

## 1.3.9

### Patch Changes

- Updated dependencies [246a921d]
    - @khanacademy/wonder-blocks-core@4.3.0
    - @khanacademy/wonder-blocks-layout@1.4.8
    - @khanacademy/wonder-blocks-modal@2.2.3
    - @khanacademy/wonder-blocks-typography@1.1.30

## 1.3.8

### Patch Changes

- @khanacademy/wonder-blocks-modal@2.2.2

## 1.3.7

### Patch Changes

- @khanacademy/wonder-blocks-core@4.2.1
- @khanacademy/wonder-blocks-layout@1.4.7
- @khanacademy/wonder-blocks-modal@2.2.1
- @khanacademy/wonder-blocks-typography@1.1.29

## 1.3.6

### Patch Changes

- Updated dependencies [e7bbf149]
    - @khanacademy/wonder-blocks-modal@2.2.0
