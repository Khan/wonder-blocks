# @khanacademy/wonder-blocks-labeled-field

## 5.0.2

### Patch Changes

- Updated dependencies [8b6afd4]
    - @khanacademy/wonder-blocks-core@13.1.1
    - @khanacademy/wonder-blocks-icon@7.0.2
    - @khanacademy/wonder-blocks-typography@6.0.2

## 5.0.1

### Patch Changes

- Updated dependencies [107031d]
- Updated dependencies [d06a5e6]
    - @khanacademy/wonder-blocks-core@13.1.0
    - @khanacademy/wonder-blocks-tokens@18.4.0
    - @khanacademy/wonder-blocks-icon@7.0.1
    - @khanacademy/wonder-blocks-typography@6.0.1

## 5.0.0

### Major Changes

- 647e025: **Breaking:** this package now styles its components with CSS Modules instead
  of Aphrodite (WB-2120), and its components render unstyled unless its CSS is
  loaded. To set it up:

    - **Load the CSS.** The JS entry imports `dist/index.css` as a side effect, and
      `"sideEffects": ["**/*.css"]` keeps bundlers from dropping it, so standard
      webpack, Vite and Next.js setups need no change. Builds that can't process
      CSS imports (some SSR or Jest setups) need a CSS loader or mock. The
      stylesheet is also exported as `./css` for apps that load it explicitly.
    - **Declare the cascade layer order** before any Wonder Blocks CSS:
      `@layer reset, shared, shared.base, shared.reset, legacy;`. The component
      rules live in `@layer shared`, so unlayered app CSS now beats them
      regardless of specificity. Overrides passed through `style` / `styles`
      props still go through Aphrodite and keep winning.

    `filters`, `icon` and `tabs` also gain an `exports` map, so deep imports such
    as `@khanacademy/wonder-blocks-icon/dist/...` no longer resolve. Import from
    the package root or `./css` instead.

    See the package's other changesets for the precedence edge cases that change
    behavior, and the "Get Started / CSS setup" guide in Storybook.

### Minor Changes

- 87c0fc7: Migrate `LabeledField` from Aphrodite to CSS Modules (WB-2332, CSS Modules
  Phase 5 / Wave D). The public component API is unchanged — same props, same DOM
  structure, and the same `styles.root` / `styles.label` / `styles.contextLabel` /
  `styles.description` / `styles.error` / `styles.readOnlyMessage` /
  `styles.additionalHelperMessage` overrides — so this is an internal styling
  refactor.

    - Styling now lives in `labeled-field.module.css`. Theming (default /
      thunderblocks / syl-dark) is unchanged: the module reads the same
      `--wb-c-labeled-field-*` variables that `build:css` already emits from
      `src/theme/*`, switched on `[data-wb-theme]`.
    - The `error` and `disabled` axes stay in JS as conditional class names — both
      are derived from the field child's props rather than from the element's own
      DOM state — and are composed through the existing `style` prop.
    - Every rule in the module is nested inside a `root` marker class, now applied
      to the outermost element. The component overrides `font-size`, `line-height`,
      `font-weight` and `flex-direction` on `BodyText`, `View` and `PhosphorIcon`,
      which ship single-class rules in the same `@layer shared`; Aphrodite's
      `!important` used to settle that contest, and the compound selector makes the
      outcome depend on specificity instead of stylesheet load order.
    - This is the first Wonder Blocks stylesheet to use CSS nesting, and nothing in
      the build flattens it, so `dist/index.css` now ships native nesting. Every
      nested selector is written with an explicit `&`, which puts the browser floor
      at Chrome 112 / Safari 16.5 / Firefox 117.
    - The package now ships `dist/index.css` (auto side-effect import) and exposes
      it via the new `@khanacademy/wonder-blocks-labeled-field/css` subpath.
    - Packaging fixes that come with the migration: `aphrodite` is dropped from
      `peerDependencies` (the package no longer imports it), and
      `@khanacademy/wonder-blocks-icon` is added to `dependencies` — it was already
      imported for the error and read-only icons but missing from the manifest.

### Patch Changes

- 9652f57: Load each package's CSS after the CSS of the Wonder Blocks packages it depends
  on. The published JS imported its own `index.css` before its dependencies, so
  bundlers emitted, for example, Button's CSS before Typography's. Both sit in
  `@layer shared` with single-class selectors, so the later `BodyText` rule won and
  Button labels lost their own `font-weight`, `line-height` and `font-size`. The CSS
  import now comes after the dependency imports, matching the source order that
  Storybook already uses.
- f52e4cd: List the `types` condition first in the `.` export of the package.json (where it wasn't already), so TypeScript picks it before `import`/`require`. Make the `./css` export conditional: `import` now resolves to `dist/es/index.css`, the copy the ESM entry already loads, so importing `./css` alongside the components no longer loads the CSS twice. `require` still resolves to `dist/index.css`.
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
- Updated dependencies [ea22448]
- Updated dependencies [82ae405]
- Updated dependencies [ad52f4b]
- Updated dependencies [a1002be]
- Updated dependencies [44dac93]
    - @khanacademy/wonder-blocks-tokens@18.3.0
    - @khanacademy/wonder-blocks-core@13.0.0
    - @khanacademy/wonder-blocks-icon@7.0.0
    - @khanacademy/wonder-blocks-typography@6.0.0

## 4.3.9

### Patch Changes

- Updated dependencies [5d07224]
    - @khanacademy/wonder-blocks-layout@4.0.0

## 4.3.8

### Patch Changes

- Updated dependencies [d4df210]
    - @khanacademy/wonder-blocks-tokens@18.2.1
    - @khanacademy/wonder-blocks-layout@3.2.3
    - @khanacademy/wonder-blocks-typography@5.0.8

## 4.3.7

### Patch Changes

- Updated dependencies [6f254fe]
    - @khanacademy/wonder-blocks-tokens@18.2.0
    - @khanacademy/wonder-blocks-layout@3.2.2
    - @khanacademy/wonder-blocks-typography@5.0.7

## 4.3.6

### Patch Changes

- Updated dependencies [53fee3b]
    - @khanacademy/wonder-blocks-config@0.7.1

## 4.3.5

### Patch Changes

- Updated dependencies [a2504f1]
- Updated dependencies [63e8d90]
    - @khanacademy/wonder-blocks-config@0.7.0

## 4.3.4

### Patch Changes

- Updated dependencies [88c9897]
    - @khanacademy/wonder-blocks-config@0.6.0

## 4.3.3

### Patch Changes

- Updated dependencies [6bd5d0c]
- Updated dependencies [8e11e83]
    - @khanacademy/wonder-blocks-config@0.5.0

## 4.3.2

### Patch Changes

- Updated dependencies [cbdc909]
    - @khanacademy/wonder-blocks-tokens@18.1.0
    - @khanacademy/wonder-blocks-layout@3.2.1
    - @khanacademy/wonder-blocks-typography@5.0.6

## 4.3.1

### Patch Changes

- Updated dependencies [8b93331]
    - @khanacademy/wonder-blocks-layout@3.2.0

## 4.3.0

### Minor Changes

- f070142: The default `aria-label` for the LabeledField error icon now reads a translated string from `WonderBlocksConfigProvider`. The `labels.errorIconAriaLabel` prop overrides the built-in translation.

### Patch Changes

- Updated dependencies [9ec3189]
- Updated dependencies [f070142]
- Updated dependencies [355f6e1]
    - @khanacademy/wonder-blocks-config@0.4.0

## 4.2.0

### Minor Changes

- bd6275f: LabeledField: use id and testId on the root element of the component

## 4.1.11

### Patch Changes

- Updated dependencies [04522d4]
- Updated dependencies [5b4fed3]
    - @khanacademy/wonder-blocks-tokens@18.0.0
    - @khanacademy/wonder-blocks-layout@3.1.62
    - @khanacademy/wonder-blocks-typography@5.0.5
    - @khanacademy/wonder-blocks-core@12.5.0

## 4.1.10

### Patch Changes

- Updated dependencies [63dcc94]
    - @khanacademy/wonder-blocks-core@12.5.0
    - @khanacademy/wonder-blocks-layout@3.1.61
    - @khanacademy/wonder-blocks-typography@5.0.4

## 4.1.9

### Patch Changes

- Updated dependencies [357a19c]
- Updated dependencies [6e4158c]
    - @khanacademy/wonder-blocks-tokens@17.3.0
    - @khanacademy/wonder-blocks-layout@3.1.60
    - @khanacademy/wonder-blocks-typography@5.0.3

## 4.1.8

### Patch Changes

- Updated dependencies [3e7925e]
    - @khanacademy/wonder-blocks-tokens@17.2.0
    - @khanacademy/wonder-blocks-layout@3.1.59
    - @khanacademy/wonder-blocks-typography@5.0.2

## 4.1.7

### Patch Changes

- Updated dependencies [dfcf49b]
    - @khanacademy/wonder-blocks-tokens@17.1.0
    - @khanacademy/wonder-blocks-layout@3.1.58
    - @khanacademy/wonder-blocks-typography@5.0.1

## 4.1.6

### Patch Changes

- Updated dependencies [9d8e5e3]
- Updated dependencies [9d8e5e3]
    - @khanacademy/wonder-blocks-tokens@17.0.0
    - @khanacademy/wonder-blocks-typography@5.0.0
    - @khanacademy/wonder-blocks-layout@3.1.57

## 4.1.5

### Patch Changes

- Updated dependencies [0735aef]
    - @khanacademy/wonder-blocks-tokens@16.8.1
    - @khanacademy/wonder-blocks-layout@3.1.56
    - @khanacademy/wonder-blocks-typography@4.3.9

## 4.1.4

### Patch Changes

- Updated dependencies [f13552a]
    - @khanacademy/wonder-blocks-tokens@16.8.0
    - @khanacademy/wonder-blocks-layout@3.1.55
    - @khanacademy/wonder-blocks-typography@4.3.8

## 4.1.3

### Patch Changes

- Updated dependencies [0907f64]
- Updated dependencies [9773405]
- Updated dependencies [9773405]
- Updated dependencies [022e775]
- Updated dependencies [e181c15]
- Updated dependencies [c033245]
- Updated dependencies [a2bbc0a]
    - @khanacademy/wonder-blocks-tokens@16.7.0
    - @khanacademy/wonder-blocks-layout@3.1.54
    - @khanacademy/wonder-blocks-typography@4.3.7

## 4.1.2

### Patch Changes

- Updated dependencies [a676ce6]
    - @khanacademy/wonder-blocks-tokens@16.6.0
    - @khanacademy/wonder-blocks-layout@3.1.53
    - @khanacademy/wonder-blocks-typography@4.3.6

## 4.1.1

### Patch Changes

- 40cb70f: Add `require-logical-properties-for-rtl` ESLint rule to `eslint-plugin-wonder-blocks` recommended config, and migrate all Wonder Blocks component source files to use CSS logical properties for improved RTL layout support.
- 40cb70f: Enable RTL logical-properties ESLint rule in recommended config
- Updated dependencies [40cb70f]
- Updated dependencies [40cb70f]
    - @khanacademy/wonder-blocks-core@12.4.4
    - @khanacademy/wonder-blocks-layout@3.1.52
    - @khanacademy/wonder-blocks-typography@4.3.5

## 4.1.0

### Minor Changes

- 27a211d: Add support for SYL Dark theme

### Patch Changes

- Updated dependencies [44bde5e]
- Updated dependencies [27a211d]
    - @khanacademy/wonder-blocks-tokens@16.5.0
    - @khanacademy/wonder-blocks-layout@3.1.51
    - @khanacademy/wonder-blocks-typography@4.3.4

## 4.0.20

### Patch Changes

- Updated dependencies [245229a]
    - @khanacademy/wonder-blocks-tokens@16.4.1
    - @khanacademy/wonder-blocks-layout@3.1.50
    - @khanacademy/wonder-blocks-typography@4.3.3

## 4.0.19

### Patch Changes

- Updated dependencies [0fadf9f]
- Updated dependencies [c1c74df]
- Updated dependencies [72c5272]
    - @khanacademy/wonder-blocks-layout@3.1.49
    - @khanacademy/wonder-blocks-tokens@16.4.0
    - @khanacademy/wonder-blocks-typography@4.3.2

## 4.0.18

### Patch Changes

- Updated dependencies [40f217b]
    - @khanacademy/wonder-blocks-tokens@16.3.0
    - @khanacademy/wonder-blocks-layout@3.1.48
    - @khanacademy/wonder-blocks-typography@4.3.1

## 4.0.17

### Patch Changes

- Updated dependencies [488728a]
- Updated dependencies [00e6dda]
    - @khanacademy/wonder-blocks-tokens@16.2.0
    - @khanacademy/wonder-blocks-typography@4.3.0
    - @khanacademy/wonder-blocks-layout@3.1.47

## 4.0.16

### Patch Changes

- Updated dependencies [358eb9b]
    - @khanacademy/wonder-blocks-tokens@16.1.0
    - @khanacademy/wonder-blocks-layout@3.1.46
    - @khanacademy/wonder-blocks-typography@4.2.31

## 4.0.15

### Patch Changes

- Updated dependencies [c75abe9]
- Updated dependencies [c75abe9]
- Updated dependencies [530d692]
    - @khanacademy/wonder-blocks-tokens@16.0.0
    - @khanacademy/wonder-blocks-layout@3.1.45
    - @khanacademy/wonder-blocks-typography@4.2.30

## 4.0.14

### Patch Changes

- 8bb7ada: Updates styles to reflect new core.foreground tokens
- Updated dependencies [8bb7ada]
    - @khanacademy/wonder-blocks-tokens@15.0.0
    - @khanacademy/wonder-blocks-layout@3.1.44
    - @khanacademy/wonder-blocks-typography@4.2.29

## 4.0.13

### Patch Changes

- Updated dependencies [d6ae5fb]
    - @khanacademy/wonder-blocks-core@12.4.3
    - @khanacademy/wonder-blocks-layout@3.1.43
    - @khanacademy/wonder-blocks-tokens@14.1.3
    - @khanacademy/wonder-blocks-typography@4.2.28

## 4.0.12

### Patch Changes

- 0530fb2: LabeledField: Fix passing down readOnly prop so it is a boolean

## 4.0.11

### Patch Changes

- Updated dependencies [70d6c08]
    - @khanacademy/wonder-blocks-tokens@14.1.3
    - @khanacademy/wonder-blocks-layout@3.1.42
    - @khanacademy/wonder-blocks-typography@4.2.27

## 4.0.10

### Patch Changes

- 8a36c70: Re-publish to publish with Trusted Publishing
- 3e0d137: Re-publishing via Trusted Publishing
- Updated dependencies [8a36c70]
- Updated dependencies [3e0d137]
    - @khanacademy/wonder-blocks-core@12.4.2
    - @khanacademy/wonder-blocks-layout@3.1.41
    - @khanacademy/wonder-blocks-tokens@14.1.2
    - @khanacademy/wonder-blocks-typography@4.2.26

## 4.0.9

### Patch Changes

- Updated dependencies [540371d]
    - @khanacademy/wonder-blocks-tokens@14.1.1
    - @khanacademy/wonder-blocks-layout@3.1.40
    - @khanacademy/wonder-blocks-typography@4.2.25

## 4.0.8

### Patch Changes

- Updated dependencies [272bf31]
    - @khanacademy/wonder-blocks-tokens@14.1.0
    - @khanacademy/wonder-blocks-layout@3.1.39
    - @khanacademy/wonder-blocks-typography@4.2.24

## 4.0.7

### Patch Changes

- 6d5c485: Include provenance information when publishing to npmjs
- Updated dependencies [6d5c485]
    - @khanacademy/wonder-blocks-core@12.4.1
    - @khanacademy/wonder-blocks-layout@3.1.38
    - @khanacademy/wonder-blocks-tokens@14.0.1
    - @khanacademy/wonder-blocks-typography@4.2.23

## 4.0.6

### Patch Changes

- Updated dependencies [6963849]
- Updated dependencies [f627dca]
    - @khanacademy/wonder-blocks-tokens@14.0.0
    - @khanacademy/wonder-blocks-layout@3.1.37
    - @khanacademy/wonder-blocks-typography@4.2.22

## 4.0.5

### Patch Changes

- Updated dependencies [ede6085]
- Updated dependencies [a70f274]
    - @khanacademy/wonder-blocks-tokens@13.0.0
    - @khanacademy/wonder-blocks-layout@3.1.36
    - @khanacademy/wonder-blocks-typography@4.2.21

## 4.0.4

### Patch Changes

- Updated dependencies [1feec01]
    - @khanacademy/wonder-blocks-tokens@12.2.1
    - @khanacademy/wonder-blocks-layout@3.1.35
    - @khanacademy/wonder-blocks-typography@4.2.20

## 4.0.3

### Patch Changes

- Updated dependencies [5a02279]
- Updated dependencies [aa6ad92]
- Updated dependencies [aa6ad92]
    - @khanacademy/wonder-blocks-tokens@12.2.0
    - @khanacademy/wonder-blocks-layout@3.1.34
    - @khanacademy/wonder-blocks-typography@4.2.19

## 4.0.2

### Patch Changes

- Updated dependencies [4aad557]
    - @khanacademy/wonder-blocks-tokens@12.1.0
    - @khanacademy/wonder-blocks-layout@3.1.33
    - @khanacademy/wonder-blocks-typography@4.2.18

## 4.0.1

### Patch Changes

- Updated dependencies [1334e74]
    - @khanacademy/wonder-blocks-core@12.4.0
    - @khanacademy/wonder-blocks-layout@3.1.32
    - @khanacademy/wonder-blocks-typography@4.2.17

## 4.0.0

### Major Changes

- 3c3d8fb: LabeledField: Remove `required` prop. The upcoming `contextLabel` prop should be used instead for visual labels indicating if a field is required or optional. Field components will need to have their `required` prop set explicitly

### Minor Changes

- 98f4272: LabeledField: Add `contextLabel` prop
- b3dd28f: LabeledField: Adds `additionalHelperMessage` prop

### Patch Changes

- 311220d: LabeledField: Minor styling updates to handle text wrapping scenarios
- e559ab0: LabeledField: Update spacing
- Updated dependencies [e559ab0]
- Updated dependencies [98f4272]
- Updated dependencies [b3dd28f]
- Updated dependencies [3c3d8fb]
    - @khanacademy/wonder-blocks-tokens@12.0.2
    - @khanacademy/wonder-blocks-layout@3.1.31
    - @khanacademy/wonder-blocks-typography@4.2.16

## 3.2.2

### Patch Changes

- Updated dependencies [9aad939]
    - @khanacademy/wonder-blocks-tokens@12.0.1
    - @khanacademy/wonder-blocks-layout@3.1.30
    - @khanacademy/wonder-blocks-typography@4.2.15

## 3.2.1

### Patch Changes

- Updated dependencies [eafcfa3]
- Updated dependencies [956f8bd]
- Updated dependencies [eafcfa3]
- Updated dependencies [b42b694]
- Updated dependencies [956f8bd]
    - @khanacademy/wonder-blocks-tokens@12.0.0
    - @khanacademy/wonder-blocks-layout@3.1.29
    - @khanacademy/wonder-blocks-typography@4.2.14

## 3.2.0

### Minor Changes

- 03415d1: `LabeledField`: Adds `readOnlyMessage` prop for helpful text related to why a field is read only. Also updates disabled styling for the description and the spacing between the error icon and text for TB.

### Patch Changes

- Updated dependencies [03415d1]
    - @khanacademy/wonder-blocks-tokens@11.4.1
    - @khanacademy/wonder-blocks-layout@3.1.28
    - @khanacademy/wonder-blocks-typography@4.2.13

## 3.1.2

### Patch Changes

- Updated dependencies [4d207b1]
    - @khanacademy/wonder-blocks-tokens@11.4.0
    - @khanacademy/wonder-blocks-layout@3.1.27
    - @khanacademy/wonder-blocks-typography@4.2.12

## 3.1.1

### Patch Changes

- Updated dependencies [7cd0ebf]
- Updated dependencies [51b6e69]
- Updated dependencies [51b6e69]
    - @khanacademy/wonder-blocks-tokens@11.3.1
    - @khanacademy/wonder-blocks-layout@3.1.26
    - @khanacademy/wonder-blocks-typography@4.2.11

## 3.1.0

### Minor Changes

- dddbe55: Support thunderblocks theming in LabeledField component. Includes themed styles for the label if the field is disabled

### Patch Changes

- 6b05521: Update semantic color token, typography and sizing usage
- a98fe6c: LabeledField: Show the error icon with the error message in the TB theme
- Updated dependencies [a98fe6c]
- Updated dependencies [e21e448]
- Updated dependencies [e21e448]
- Updated dependencies [dddbe55]
    - @khanacademy/wonder-blocks-tokens@11.3.0
    - @khanacademy/wonder-blocks-typography@4.2.10
    - @khanacademy/wonder-blocks-layout@3.1.25

## 3.0.22

### Patch Changes

- Updated dependencies [d8716ab]
    - @khanacademy/wonder-blocks-tokens@11.2.2
    - @khanacademy/wonder-blocks-layout@3.1.24
    - @khanacademy/wonder-blocks-typography@4.2.9

## 3.0.21

### Patch Changes

- Updated dependencies [de9435a]
- Updated dependencies [f50aafc]
    - @khanacademy/wonder-blocks-tokens@11.2.1
    - @khanacademy/wonder-blocks-layout@3.1.23
    - @khanacademy/wonder-blocks-typography@4.2.8

## 3.0.20

### Patch Changes

- Updated dependencies [e457d8c]
    - @khanacademy/wonder-blocks-tokens@11.2.0
    - @khanacademy/wonder-blocks-layout@3.1.22
    - @khanacademy/wonder-blocks-typography@4.2.7

## 3.0.19

### Patch Changes

- Updated dependencies [f26858a]
    - @khanacademy/wonder-blocks-tokens@11.1.1
    - @khanacademy/wonder-blocks-layout@3.1.21
    - @khanacademy/wonder-blocks-typography@4.2.6

## 3.0.18

### Patch Changes

- Updated dependencies [705ee01]
    - @khanacademy/wonder-blocks-typography@4.2.5

## 3.0.17

### Patch Changes

- Updated dependencies [0f4f771]
    - @khanacademy/wonder-blocks-tokens@11.1.0
    - @khanacademy/wonder-blocks-layout@3.1.20
    - @khanacademy/wonder-blocks-typography@4.2.4

## 3.0.16

### Patch Changes

- Updated dependencies [1ac2ba7]
- Updated dependencies [0cb7a69]
- Updated dependencies [cbf58b0]
    - @khanacademy/wonder-blocks-tokens@11.0.0
    - @khanacademy/wonder-blocks-layout@3.1.19
    - @khanacademy/wonder-blocks-typography@4.2.3

## 3.0.15

### Patch Changes

- Updated dependencies [7811eb1]
    - @khanacademy/wonder-blocks-tokens@10.6.0
    - @khanacademy/wonder-blocks-layout@3.1.18
    - @khanacademy/wonder-blocks-typography@4.2.2

## 3.0.14

### Patch Changes

- Updated dependencies [8468d8d]
    - @khanacademy/wonder-blocks-tokens@10.5.0
    - @khanacademy/wonder-blocks-layout@3.1.17
    - @khanacademy/wonder-blocks-typography@4.2.1

## 3.0.13

### Patch Changes

- Updated dependencies [6998d03]
    - @khanacademy/wonder-blocks-typography@4.2.0

## 3.0.12

### Patch Changes

- Updated dependencies [b1ee2b4]
- Updated dependencies [7abcccf]
- Updated dependencies [9bacc1a]
- Updated dependencies [9bacc1a]
- Updated dependencies [1c3c335]
- Updated dependencies [689f5d3]
- Updated dependencies [7d2a646]
    - @khanacademy/wonder-blocks-tokens@10.4.0
    - @khanacademy/wonder-blocks-typography@4.1.0
    - @khanacademy/wonder-blocks-layout@3.1.16

## 3.0.11

### Patch Changes

- Updated dependencies [dd76e7c]
- Updated dependencies [dd76e7c]
    - @khanacademy/wonder-blocks-typography@4.0.0
    - @khanacademy/wonder-blocks-tokens@10.3.0
    - @khanacademy/wonder-blocks-core@12.3.0
    - @khanacademy/wonder-blocks-layout@3.1.15

## 3.0.10

### Patch Changes

- Updated dependencies [1338494]
    - @khanacademy/wonder-blocks-tokens@10.2.1
    - @khanacademy/wonder-blocks-layout@3.1.14
    - @khanacademy/wonder-blocks-typography@3.2.4

## 3.0.9

### Patch Changes

- Updated dependencies [c7d95bf]
- Updated dependencies [668093b]
    - @khanacademy/wonder-blocks-tokens@10.2.0
    - @khanacademy/wonder-blocks-core@12.3.0
    - @khanacademy/wonder-blocks-layout@3.1.13
    - @khanacademy/wonder-blocks-typography@3.2.3

## 3.0.8

### Patch Changes

- Updated dependencies [a1be4c5]
- Updated dependencies [d00a6f1]
- Updated dependencies [abf5496]
- Updated dependencies [812c167]
    - @khanacademy/wonder-blocks-tokens@10.1.0
    - @khanacademy/wonder-blocks-layout@3.1.12
    - @khanacademy/wonder-blocks-typography@3.2.2

## 3.0.7

### Patch Changes

- Updated dependencies [28fa0c0]
- Updated dependencies [28fa0c0]
    - @khanacademy/wonder-blocks-core@12.3.0
    - @khanacademy/wonder-blocks-layout@3.1.11
    - @khanacademy/wonder-blocks-typography@3.2.1

## 3.0.6

### Patch Changes

- Updated dependencies [b9e4946]
- Updated dependencies [b9e4946]
    - @khanacademy/wonder-blocks-tokens@10.0.0
    - @khanacademy/wonder-blocks-typography@3.2.0
    - @khanacademy/wonder-blocks-layout@3.1.10
    - @khanacademy/wonder-blocks-core@12.2.1

## 3.0.5

### Patch Changes

- Updated dependencies [2656fd4]
- Updated dependencies [6018552]
- Updated dependencies [7bbf311]
- Updated dependencies [7f79943]
    - @khanacademy/wonder-blocks-tokens@9.0.0
    - @khanacademy/wonder-blocks-layout@3.1.9

## 3.0.4

### Patch Changes

- Updated dependencies [e63adea]
    - @khanacademy/wonder-blocks-tokens@8.0.0
    - @khanacademy/wonder-blocks-layout@3.1.8

## 3.0.3

### Patch Changes

- Updated dependencies [e8ccf60]
    - @khanacademy/wonder-blocks-tokens@7.0.0
    - @khanacademy/wonder-blocks-layout@3.1.7

## 3.0.2

### Patch Changes

- 24bf12f: Update sizing tokens used internally to Base 10 to handle browser minimum size issues
- Updated dependencies [24bf12f]
    - @khanacademy/wonder-blocks-tokens@6.0.0
    - @khanacademy/wonder-blocks-layout@3.1.6

## 3.0.1

### Patch Changes

- Updated dependencies [3dc5dac]
    - @khanacademy/wonder-blocks-tokens@5.2.0
    - @khanacademy/wonder-blocks-layout@3.1.5

## 3.0.0

### Major Changes

- 415f758: Remove `style` prop in favour of `styles` prop. Styling can be applied to the root instead using the `styles` prop

### Minor Changes

- 415f758: LabeledField

    - Add `styles` prop to support custom stying for the label, description, and error elements
    - Use CSS padding instead of `<Strut>` for spacing
    - Migrated to `sizing` tokens instead of `spacing`

### Patch Changes

- 1d7be37: Use pnpm catalog to pin dependency versions across packages
- Updated dependencies [1d7be37]
- Updated dependencies [999101f]
    - @khanacademy/wonder-blocks-typography@3.1.3
    - @khanacademy/wonder-blocks-layout@3.1.4
    - @khanacademy/wonder-blocks-core@12.2.1
    - @khanacademy/wonder-blocks-tokens@5.1.1

## 2.1.3

### Patch Changes

- Updated dependencies [507cf2f]
    - @khanacademy/wonder-blocks-tokens@5.1.0
    - @khanacademy/wonder-blocks-layout@3.1.3

## 2.1.2

### Patch Changes

- Updated dependencies [ed26d66]
- Updated dependencies [5655b9f]
- Updated dependencies [5655b9f]
- Updated dependencies [8f53293]
- Updated dependencies [051f0f8]
- Updated dependencies [e1b78db]
- Updated dependencies [051f0f8]
    - @khanacademy/wonder-blocks-core@12.2.0
    - @khanacademy/wonder-blocks-tokens@5.0.0
    - @khanacademy/wonder-blocks-layout@3.1.2
    - @khanacademy/wonder-blocks-typography@3.1.2

## 2.1.1

### Patch Changes

- ee8d95a: Rollback rollup version from v4 to v2 to prevent an issue with CJS builds in unit tests
- Updated dependencies [ee8d95a]
    - @khanacademy/wonder-blocks-core@12.1.1
    - @khanacademy/wonder-blocks-layout@3.1.1
    - @khanacademy/wonder-blocks-tokens@4.2.1
    - @khanacademy/wonder-blocks-typography@3.1.1

## 2.1.0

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
    - @khanacademy/wonder-blocks-tokens@4.2.0

## 2.0.2

### Patch Changes

- Updated dependencies [0199324d]
    - @khanacademy/wonder-blocks-core@12.0.0
    - @khanacademy/wonder-blocks-layout@3.0.8
    - @khanacademy/wonder-blocks-typography@3.0.6

## 2.0.1

### Patch Changes

- Updated dependencies [8cfaeab0]
- Updated dependencies [c162abb4]
    - @khanacademy/wonder-blocks-tokens@4.1.0
    - @khanacademy/wonder-blocks-layout@3.0.7

## 2.0.0

### Major Changes

- 8d26588f: Remove `light` variant/prop from `LabeledField` as it is no longer needed/recommended.

### Patch Changes

- Updated dependencies [0de25cd8]
    - @khanacademy/wonder-blocks-tokens@4.0.0
    - @khanacademy/wonder-blocks-layout@3.0.6

## 1.1.1

### Patch Changes

- dce7d780: Make labeled-field package public

## 1.1.0

### Minor Changes

- 0869c5ee: - Update `LabeledField` styling to use semantic tokens to match Figma specs
    - Add error icon to the error message. This addresses accessibility issues related to color being the only way to communicate information
    - Add a labels prop so that a translated label for the error icon can be passed in
    - Handle long text overflow with and without word breaks
- dea7c71e: LabeledField: Wire up attributes for elements and apply attributes to the field element

### Patch Changes

- fd29f864: LabeledField: Refactor from class component to function component
- ed8fb7bd: Makes sure custom required messages passed into `LabeledField` or the `field` prop are displayed
- d9bc865b: Set required, error and light props for LabeledField and field component if it is set on either LabeledField or field component
- d9bc865b: Use `errorMessage` prop instead of `error` prop for consistency (`error` prop is used for boolean props in form field components).
- d9bc865b: LabeledField: Let `required` prop be a boolean or string so it can be passed down to the field prop
- daf459a1: Sets up the initial implementation for LabeledField based on the internal FieldHeading component in the form package

## 1.0.5

### Patch Changes

- Updated dependencies [7516b239]
    - @khanacademy/wonder-blocks-core@11.1.0
    - @khanacademy/wonder-blocks-layout@3.0.5
    - @khanacademy/wonder-blocks-typography@3.0.5

## 1.0.4

### Patch Changes

- 11a0f5c6: No functional changes. Adding prepublishOnly script.
- Updated dependencies [11a0f5c6]
    - @khanacademy/wonder-blocks-typography@3.0.4
    - @khanacademy/wonder-blocks-layout@3.0.4
    - @khanacademy/wonder-blocks-tokens@3.0.1
    - @khanacademy/wonder-blocks-core@11.0.1

## 1.0.3

### Patch Changes

- Updated dependencies [d23c9c5f]
    - @khanacademy/wonder-blocks-core@11.0.0
    - @khanacademy/wonder-blocks-layout@3.0.3
    - @khanacademy/wonder-blocks-typography@3.0.3

## 1.0.2

### Patch Changes

- Updated dependencies [b6009b77]
- Updated dependencies [897686bc]
- Updated dependencies [56d961f1]
    - @khanacademy/wonder-blocks-core@10.0.0
    - @khanacademy/wonder-blocks-layout@3.0.2
    - @khanacademy/wonder-blocks-typography@3.0.2

## 1.0.1

### Patch Changes

- Updated dependencies [f4abd572]
    - @khanacademy/wonder-blocks-core@9.0.0
    - @khanacademy/wonder-blocks-layout@3.0.1
    - @khanacademy/wonder-blocks-typography@3.0.1

## 1.0.0

### Major Changes

- e6abdd17: Upgrade to React 18

### Patch Changes

- Updated dependencies [e6abdd17]
    - @khanacademy/wonder-blocks-core@8.0.0
    - @khanacademy/wonder-blocks-layout@3.0.0
    - @khanacademy/wonder-blocks-tokens@3.0.0
    - @khanacademy/wonder-blocks-typography@3.0.0

## 0.1.21

### Patch Changes

- Updated dependencies [6999fd39]
    - @khanacademy/wonder-blocks-tokens@2.1.0
    - @khanacademy/wonder-blocks-layout@2.2.2

## 0.1.20

### Patch Changes

- 02a1b298: Make sure we don't package tsconfig and tsbuildinfo files
- Updated dependencies [02a1b298]
    - @khanacademy/wonder-blocks-core@7.0.1
    - @khanacademy/wonder-blocks-layout@2.2.1
    - @khanacademy/wonder-blocks-tokens@2.0.1
    - @khanacademy/wonder-blocks-typography@2.1.16

## 0.1.19

### Patch Changes

- Updated dependencies [07f7f407]
    - @khanacademy/wonder-blocks-core@7.0.0
    - @khanacademy/wonder-blocks-layout@2.2.0
    - @khanacademy/wonder-blocks-typography@2.1.15

## 0.1.18

### Patch Changes

- Updated dependencies [f17dc1ee]
- Updated dependencies [991eb43f]
    - @khanacademy/wonder-blocks-tokens@2.0.0
    - @khanacademy/wonder-blocks-layout@2.1.3

## 0.1.17

### Patch Changes

- 559e82d5: Update to build tooling, generating smaller output
- Updated dependencies [559e82d5]
    - @khanacademy/wonder-blocks-core@6.4.3
    - @khanacademy/wonder-blocks-layout@2.1.2
    - @khanacademy/wonder-blocks-tokens@1.3.1
    - @khanacademy/wonder-blocks-typography@2.1.14

## 0.1.16

### Patch Changes

- Updated dependencies [eab37b8b]
    - @khanacademy/wonder-blocks-core@6.4.2
    - @khanacademy/wonder-blocks-layout@2.1.1
    - @khanacademy/wonder-blocks-typography@2.1.13

## 0.1.15

### Patch Changes

- Updated dependencies [47a758b6]
    - @khanacademy/wonder-blocks-layout@2.1.0

## 0.1.14

### Patch Changes

- Updated dependencies [5dfac06e]
    - @khanacademy/wonder-blocks-core@6.4.1
    - @khanacademy/wonder-blocks-layout@2.0.33
    - @khanacademy/wonder-blocks-typography@2.1.12

## 0.1.13

### Patch Changes

- Updated dependencies [9bfeead9]
    - @khanacademy/wonder-blocks-tokens@1.3.0
    - @khanacademy/wonder-blocks-layout@2.0.32

## 0.1.12

### Patch Changes

- Updated dependencies [58075352]
    - @khanacademy/wonder-blocks-core@6.4.0
    - @khanacademy/wonder-blocks-layout@2.0.31
    - @khanacademy/wonder-blocks-typography@2.1.11

## 0.1.11

### Patch Changes

- Updated dependencies [874081aa]
- Updated dependencies [874081aa]
- Updated dependencies [a9bf603a]
    - @khanacademy/wonder-blocks-tokens@1.2.0
    - @khanacademy/wonder-blocks-layout@2.0.30

## 0.1.10

### Patch Changes

- Updated dependencies [c39bfd29]
    - @khanacademy/wonder-blocks-layout@2.0.29

## 0.1.9

### Patch Changes

- Updated dependencies [4cfb4977]
    - @khanacademy/wonder-blocks-tokens@1.1.0
    - @khanacademy/wonder-blocks-layout@2.0.28

## 0.1.8

### Patch Changes

- Updated dependencies [e83f8991]
    - @khanacademy/wonder-blocks-tokens@1.0.0
    - @khanacademy/wonder-blocks-layout@2.0.27

## 0.1.7

### Patch Changes

- 60aba5b8: Update internal spacing references (from wb-spacing to wb-tokens)
- 7c51f377: Migrate wb-color imports to use tokens.color
- Updated dependencies [60aba5b8]
- Updated dependencies [7cd7f6cc]
- Updated dependencies [7c51f377]
    - @khanacademy/wonder-blocks-layout@2.0.26
    - @khanacademy/wonder-blocks-tokens@0.2.0

## 0.1.6

### Patch Changes

- Updated dependencies [6df21f71]
    - @khanacademy/wonder-blocks-core@6.3.1
    - @khanacademy/wonder-blocks-layout@2.0.25
    - @khanacademy/wonder-blocks-typography@2.1.10

## 0.1.5

### Patch Changes

- Updated dependencies [7055ca94]
    - @khanacademy/wonder-blocks-core@6.3.0
    - @khanacademy/wonder-blocks-layout@2.0.24
    - @khanacademy/wonder-blocks-typography@2.1.9

## 0.1.4

### Patch Changes

- Updated dependencies [b6fbd635]
    - @khanacademy/wonder-blocks-layout@2.0.23

## 0.1.3

### Patch Changes

- Updated dependencies [48d3c7e9]
    - @khanacademy/wonder-blocks-color@3.0.0

## 0.1.2

### Patch Changes

- Updated dependencies [4b97b9a2]
    - @khanacademy/wonder-blocks-core@6.2.0
    - @khanacademy/wonder-blocks-layout@2.0.22
    - @khanacademy/wonder-blocks-typography@2.1.8

## 0.1.1

### Patch Changes

- Updated dependencies [2871f0a9]
    - @khanacademy/wonder-blocks-core@6.1.1
    - @khanacademy/wonder-blocks-layout@2.0.21
    - @khanacademy/wonder-blocks-typography@2.1.7

## 0.1.0

### Minor Changes

- db74f86f: Add skeleton for new labeled field package

### Patch Changes

- Updated dependencies [efb59c29]
- Updated dependencies [8bc40ed2]
    - @khanacademy/wonder-blocks-core@6.1.0
    - @khanacademy/wonder-blocks-layout@2.0.20
    - @khanacademy/wonder-blocks-typography@2.1.6
