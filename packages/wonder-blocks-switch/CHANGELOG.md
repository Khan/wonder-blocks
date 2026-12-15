# @khanacademy/wonder-blocks-switch

## 4.0.2

### Patch Changes

- Updated dependencies [8b6afd4]
    - @khanacademy/wonder-blocks-core@13.1.1
    - @khanacademy/wonder-blocks-icon@7.0.2

## 4.0.1

### Patch Changes

- e3d0f64: Pass the `FloatingReferenceAttributeName` attribute along, so these components can be the anchor of a `Tooltip`:

    - `Switch`, `Checkbox`, `Radio` and `Choice` apply it to their root element (their ref keeps pointing at the inner `<input>`), so the tooltip covers the whole control.
    - `DetailCell`, `CompactCell` and `ActionItem` apply it to their root element.
    - `ModalLauncher` passes it to the opener rendered by `children`.

- Updated dependencies [107031d]
- Updated dependencies [d06a5e6]
    - @khanacademy/wonder-blocks-core@13.1.0
    - @khanacademy/wonder-blocks-tokens@18.4.0
    - @khanacademy/wonder-blocks-icon@7.0.1
    - @khanacademy/wonder-blocks-styles@1.0.1

## 4.0.0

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

- 6ee3145: Migrate `Switch` from Aphrodite to CSS Modules (WB-2332, CSS Modules Phase 5 /
  Wave D). The public component API is unchanged — same props and DOM structure —
  so this is an internal styling refactor.

    - Styling now lives in `switch.module.css`. Theming (default / thunderblocks /
      syl-dark) is unchanged: the module reads the same `--wb-c-switch-*` variables
      that `build:css` already emits from `src/theme/*`, switched on
      `[data-wb-theme]`.
    - The per-state `StyleSheet.create` cache (`_generateStyles`) is gone. The
      `checked`, `clickable` (an `onChange` was passed) and `disabled` axes are
      conditional class names composed through the `style` prop.
    - Every rule is nested inside a `root` marker class on the track, so the track's
      `display` beats `View`'s defaults (and the icon's position beats
      `PhosphorIcon`'s) on specificity rather than stylesheet load order.
    - The package now ships `dist/index.css` (auto side-effect import) and exposes
      it via the new `@khanacademy/wonder-blocks-switch/css` subpath. `aphrodite` is
      dropped from `peerDependencies` (the package no longer imports it).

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
- Updated dependencies [82ae405]
- Updated dependencies [ad52f4b]
- Updated dependencies [e4f0a12]
- Updated dependencies [415b002]
- Updated dependencies [44dac93]
    - @khanacademy/wonder-blocks-tokens@18.3.0
    - @khanacademy/wonder-blocks-core@13.0.0
    - @khanacademy/wonder-blocks-icon@7.0.0
    - @khanacademy/wonder-blocks-styles@1.0.0

## 3.4.17

### Patch Changes

- Updated dependencies [d4df210]
    - @khanacademy/wonder-blocks-tokens@18.2.1
    - @khanacademy/wonder-blocks-icon@6.0.5
    - @khanacademy/wonder-blocks-styles@0.4.3

## 3.4.16

### Patch Changes

- Updated dependencies [6f254fe]
    - @khanacademy/wonder-blocks-tokens@18.2.0
    - @khanacademy/wonder-blocks-icon@6.0.4
    - @khanacademy/wonder-blocks-styles@0.4.2

## 3.4.15

### Patch Changes

- Updated dependencies [cbdc909]
    - @khanacademy/wonder-blocks-tokens@18.1.0
    - @khanacademy/wonder-blocks-icon@6.0.3
    - @khanacademy/wonder-blocks-styles@0.4.1

## 3.4.14

### Patch Changes

- Updated dependencies [66bae92]
    - @khanacademy/wonder-blocks-styles@0.4.0

## 3.4.13

### Patch Changes

- Updated dependencies [8ac496e]
    - @khanacademy/wonder-blocks-styles@0.3.0

## 3.4.12

### Patch Changes

- Updated dependencies [04522d4]
- Updated dependencies [5b4fed3]
    - @khanacademy/wonder-blocks-tokens@18.0.0
    - @khanacademy/wonder-blocks-icon@6.0.2
    - @khanacademy/wonder-blocks-styles@0.2.54
    - @khanacademy/wonder-blocks-core@12.5.0

## 3.4.11

### Patch Changes

- Updated dependencies [63dcc94]
    - @khanacademy/wonder-blocks-core@12.5.0
    - @khanacademy/wonder-blocks-icon@6.0.1

## 3.4.10

### Patch Changes

- Updated dependencies [a1f5a09]
    - @khanacademy/wonder-blocks-icon@6.0.0

## 3.4.9

### Patch Changes

- Updated dependencies [357a19c]
- Updated dependencies [6e4158c]
    - @khanacademy/wonder-blocks-tokens@17.3.0
    - @khanacademy/wonder-blocks-icon@5.3.23
    - @khanacademy/wonder-blocks-styles@0.2.53

## 3.4.8

### Patch Changes

- Updated dependencies [3e7925e]
    - @khanacademy/wonder-blocks-tokens@17.2.0
    - @khanacademy/wonder-blocks-icon@5.3.22
    - @khanacademy/wonder-blocks-styles@0.2.52

## 3.4.7

### Patch Changes

- Updated dependencies [dfcf49b]
    - @khanacademy/wonder-blocks-tokens@17.1.0
    - @khanacademy/wonder-blocks-icon@5.3.21
    - @khanacademy/wonder-blocks-styles@0.2.51

## 3.4.6

### Patch Changes

- Updated dependencies [f1cd1ce]
- Updated dependencies [9d8e5e3]
    - @khanacademy/wonder-blocks-icon@5.3.20
    - @khanacademy/wonder-blocks-tokens@17.0.0
    - @khanacademy/wonder-blocks-styles@0.2.50

## 3.4.5

### Patch Changes

- Updated dependencies [0735aef]
    - @khanacademy/wonder-blocks-tokens@16.8.1
    - @khanacademy/wonder-blocks-icon@5.3.19
    - @khanacademy/wonder-blocks-styles@0.2.49

## 3.4.4

### Patch Changes

- Updated dependencies [f13552a]
    - @khanacademy/wonder-blocks-tokens@16.8.0
    - @khanacademy/wonder-blocks-icon@5.3.18
    - @khanacademy/wonder-blocks-styles@0.2.48

## 3.4.3

### Patch Changes

- be4306d: Update token usage to support SYL Dark. Update disabled styling
- Updated dependencies [ddcaaeb]
- Updated dependencies [0907f64]
- Updated dependencies [9773405]
- Updated dependencies [9773405]
- Updated dependencies [022e775]
- Updated dependencies [e181c15]
- Updated dependencies [c033245]
- Updated dependencies [a2bbc0a]
    - @khanacademy/wonder-blocks-icon@5.3.17
    - @khanacademy/wonder-blocks-tokens@16.7.0
    - @khanacademy/wonder-blocks-styles@0.2.47

## 3.4.2

### Patch Changes

- Updated dependencies [a676ce6]
    - @khanacademy/wonder-blocks-tokens@16.6.0
    - @khanacademy/wonder-blocks-icon@5.3.16
    - @khanacademy/wonder-blocks-styles@0.2.46

## 3.4.1

### Patch Changes

- 40cb70f: Add `require-logical-properties-for-rtl` ESLint rule to `eslint-plugin-wonder-blocks` recommended config, and migrate all Wonder Blocks component source files to use CSS logical properties for improved RTL layout support.
- 40cb70f: Enable RTL logical-properties ESLint rule in recommended config
- Updated dependencies [40cb70f]
- Updated dependencies [40cb70f]
    - @khanacademy/wonder-blocks-core@12.4.4
    - @khanacademy/wonder-blocks-icon@5.3.15

## 3.4.0

### Minor Changes

- 27a211d: Add support for SYL Dark theme

### Patch Changes

- Updated dependencies [44bde5e]
- Updated dependencies [27a211d]
    - @khanacademy/wonder-blocks-tokens@16.5.0
    - @khanacademy/wonder-blocks-theming@4.1.0
    - @khanacademy/wonder-blocks-icon@5.3.14
    - @khanacademy/wonder-blocks-styles@0.2.45

## 3.3.34

### Patch Changes

- Updated dependencies [245229a]
    - @khanacademy/wonder-blocks-tokens@16.4.1
    - @khanacademy/wonder-blocks-icon@5.3.13
    - @khanacademy/wonder-blocks-styles@0.2.44

## 3.3.33

### Patch Changes

- Updated dependencies [c1c74df]
- Updated dependencies [72c5272]
    - @khanacademy/wonder-blocks-tokens@16.4.0
    - @khanacademy/wonder-blocks-icon@5.3.12
    - @khanacademy/wonder-blocks-styles@0.2.43

## 3.3.32

### Patch Changes

- Updated dependencies [40f217b]
    - @khanacademy/wonder-blocks-tokens@16.3.0
    - @khanacademy/wonder-blocks-icon@5.3.11
    - @khanacademy/wonder-blocks-styles@0.2.42

## 3.3.31

### Patch Changes

- Updated dependencies [488728a]
    - @khanacademy/wonder-blocks-tokens@16.2.0
    - @khanacademy/wonder-blocks-icon@5.3.10
    - @khanacademy/wonder-blocks-styles@0.2.41

## 3.3.30

### Patch Changes

- Updated dependencies [358eb9b]
    - @khanacademy/wonder-blocks-tokens@16.1.0
    - @khanacademy/wonder-blocks-icon@5.3.9
    - @khanacademy/wonder-blocks-styles@0.2.40

## 3.3.29

### Patch Changes

- Updated dependencies [c75abe9]
- Updated dependencies [c75abe9]
- Updated dependencies [530d692]
    - @khanacademy/wonder-blocks-tokens@16.0.0
    - @khanacademy/wonder-blocks-icon@5.3.8
    - @khanacademy/wonder-blocks-styles@0.2.39

## 3.3.28

### Patch Changes

- 12e04c3: Update component documentation for the `disabled` props to include details about `aria-disabled` being set internally to keep an element focusable while in a disabled state

## 3.3.27

### Patch Changes

- 8bb7ada: Update color tokens to use semanticColor.core.foreground.instructive changes
- Updated dependencies [8bb7ada]
    - @khanacademy/wonder-blocks-tokens@15.0.0
    - @khanacademy/wonder-blocks-icon@5.3.7
    - @khanacademy/wonder-blocks-styles@0.2.38

## 3.3.26

### Patch Changes

- Updated dependencies [d6ae5fb]
    - @khanacademy/wonder-blocks-core@12.4.3
    - @khanacademy/wonder-blocks-icon@5.3.6
    - @khanacademy/wonder-blocks-styles@0.2.37
    - @khanacademy/wonder-blocks-theming@4.0.2
    - @khanacademy/wonder-blocks-tokens@14.1.3

## 3.3.25

### Patch Changes

- Updated dependencies [70d6c08]
    - @khanacademy/wonder-blocks-tokens@14.1.3
    - @khanacademy/wonder-blocks-icon@5.3.5
    - @khanacademy/wonder-blocks-styles@0.2.37

## 3.3.24

### Patch Changes

- 8a36c70: Re-publish to publish with Trusted Publishing
- 3e0d137: Re-publishing via Trusted Publishing
- Updated dependencies [8a36c70]
- Updated dependencies [3e0d137]
    - @khanacademy/wonder-blocks-core@12.4.2
    - @khanacademy/wonder-blocks-icon@5.3.4
    - @khanacademy/wonder-blocks-styles@0.2.36
    - @khanacademy/wonder-blocks-theming@4.0.2
    - @khanacademy/wonder-blocks-tokens@14.1.2

## 3.3.23

### Patch Changes

- Updated dependencies [540371d]
    - @khanacademy/wonder-blocks-tokens@14.1.1
    - @khanacademy/wonder-blocks-icon@5.3.3
    - @khanacademy/wonder-blocks-styles@0.2.35

## 3.3.22

### Patch Changes

- Updated dependencies [272bf31]
    - @khanacademy/wonder-blocks-tokens@14.1.0
    - @khanacademy/wonder-blocks-icon@5.3.2
    - @khanacademy/wonder-blocks-styles@0.2.34

## 3.3.21

### Patch Changes

- 6d5c485: Include provenance information when publishing to npmjs
- Updated dependencies [6d5c485]
    - @khanacademy/wonder-blocks-core@12.4.1
    - @khanacademy/wonder-blocks-icon@5.3.1
    - @khanacademy/wonder-blocks-styles@0.2.33
    - @khanacademy/wonder-blocks-theming@4.0.1
    - @khanacademy/wonder-blocks-tokens@14.0.1

## 3.3.20

### Patch Changes

- Updated dependencies [44f77b7]
    - @khanacademy/wonder-blocks-icon@5.3.0

## 3.3.19

### Patch Changes

- Updated dependencies [6963849]
- Updated dependencies [f627dca]
    - @khanacademy/wonder-blocks-tokens@14.0.0
    - @khanacademy/wonder-blocks-icon@5.2.20
    - @khanacademy/wonder-blocks-styles@0.2.32

## 3.3.18

### Patch Changes

- Updated dependencies [ede6085]
- Updated dependencies [a70f274]
    - @khanacademy/wonder-blocks-tokens@13.0.0
    - @khanacademy/wonder-blocks-icon@5.2.19
    - @khanacademy/wonder-blocks-styles@0.2.31

## 3.3.17

### Patch Changes

- Updated dependencies [1feec01]
    - @khanacademy/wonder-blocks-styles@0.2.30
    - @khanacademy/wonder-blocks-tokens@12.2.1
    - @khanacademy/wonder-blocks-icon@5.2.18

## 3.3.16

### Patch Changes

- aa6ad92: Move away from using `foreground.inverse` and `border.inverse` tokens in favour of the new knockout tokens
- Updated dependencies [5a02279]
- Updated dependencies [aa6ad92]
- Updated dependencies [aa6ad92]
- Updated dependencies [aa6ad92]
    - @khanacademy/wonder-blocks-tokens@12.2.0
    - @khanacademy/wonder-blocks-styles@0.2.29
    - @khanacademy/wonder-blocks-icon@5.2.17

## 3.3.15

### Patch Changes

- Updated dependencies [4aad557]
    - @khanacademy/wonder-blocks-tokens@12.1.0
    - @khanacademy/wonder-blocks-icon@5.2.16
    - @khanacademy/wonder-blocks-styles@0.2.28

## 3.3.14

### Patch Changes

- Updated dependencies [1334e74]
    - @khanacademy/wonder-blocks-core@12.4.0
    - @khanacademy/wonder-blocks-icon@5.2.15

## 3.3.13

### Patch Changes

- Updated dependencies [e559ab0]
- Updated dependencies [98f4272]
- Updated dependencies [b3dd28f]
- Updated dependencies [3c3d8fb]
    - @khanacademy/wonder-blocks-tokens@12.0.2
    - @khanacademy/wonder-blocks-icon@5.2.14
    - @khanacademy/wonder-blocks-styles@0.2.27

## 3.3.12

### Patch Changes

- Updated dependencies [9aad939]
    - @khanacademy/wonder-blocks-tokens@12.0.1
    - @khanacademy/wonder-blocks-icon@5.2.13
    - @khanacademy/wonder-blocks-styles@0.2.26

## 3.3.11

### Patch Changes

- eafcfa3: Replaces `semanticColor.icon` with `semanticColor.core.foreground` tokens
- Updated dependencies [eafcfa3]
- Updated dependencies [0f16c2e]
- Updated dependencies [956f8bd]
- Updated dependencies [956f8bd]
- Updated dependencies [eafcfa3]
- Updated dependencies [b42b694]
- Updated dependencies [956f8bd]
    - @khanacademy/wonder-blocks-tokens@12.0.0
    - @khanacademy/wonder-blocks-theming@4.0.0
    - @khanacademy/wonder-blocks-styles@0.2.25
    - @khanacademy/wonder-blocks-icon@5.2.12

## 3.3.10

### Patch Changes

- Updated dependencies [03415d1]
    - @khanacademy/wonder-blocks-tokens@11.4.1
    - @khanacademy/wonder-blocks-icon@5.2.11
    - @khanacademy/wonder-blocks-styles@0.2.24

## 3.3.9

### Patch Changes

- Updated dependencies [4d207b1]
    - @khanacademy/wonder-blocks-tokens@11.4.0
    - @khanacademy/wonder-blocks-icon@5.2.10
    - @khanacademy/wonder-blocks-styles@0.2.23

## 3.3.8

### Patch Changes

- Updated dependencies [7cd0ebf]
- Updated dependencies [51b6e69]
- Updated dependencies [51b6e69]
    - @khanacademy/wonder-blocks-tokens@11.3.1
    - @khanacademy/wonder-blocks-icon@5.2.9
    - @khanacademy/wonder-blocks-styles@0.2.22

## 3.3.7

### Patch Changes

- Updated dependencies [a98fe6c]
- Updated dependencies [e21e448]
- Updated dependencies [dddbe55]
    - @khanacademy/wonder-blocks-tokens@11.3.0
    - @khanacademy/wonder-blocks-icon@5.2.8
    - @khanacademy/wonder-blocks-styles@0.2.21

## 3.3.6

### Patch Changes

- Updated dependencies [d8716ab]
    - @khanacademy/wonder-blocks-tokens@11.2.2
    - @khanacademy/wonder-blocks-icon@5.2.7
    - @khanacademy/wonder-blocks-styles@0.2.20

## 3.3.5

### Patch Changes

- Updated dependencies [de9435a]
- Updated dependencies [f50aafc]
    - @khanacademy/wonder-blocks-tokens@11.2.1
    - @khanacademy/wonder-blocks-icon@5.2.6
    - @khanacademy/wonder-blocks-styles@0.2.19

## 3.3.4

### Patch Changes

- Updated dependencies [e457d8c]
    - @khanacademy/wonder-blocks-tokens@11.2.0
    - @khanacademy/wonder-blocks-icon@5.2.5
    - @khanacademy/wonder-blocks-styles@0.2.18

## 3.3.3

### Patch Changes

- Updated dependencies [f26858a]
    - @khanacademy/wonder-blocks-tokens@11.1.1
    - @khanacademy/wonder-blocks-icon@5.2.4
    - @khanacademy/wonder-blocks-styles@0.2.17

## 3.3.2

### Patch Changes

- Updated dependencies [0f4f771]
    - @khanacademy/wonder-blocks-tokens@11.1.0
    - @khanacademy/wonder-blocks-icon@5.2.3
    - @khanacademy/wonder-blocks-styles@0.2.16

## 3.3.1

### Patch Changes

- Updated dependencies [1ac2ba7]
- Updated dependencies [0cb7a69]
- Updated dependencies [cbf58b0]
- Updated dependencies [cbf58b0]
    - @khanacademy/wonder-blocks-tokens@11.0.0
    - @khanacademy/wonder-blocks-icon@5.2.2
    - @khanacademy/wonder-blocks-styles@0.2.15

## 3.3.0

### Minor Changes

- e8fc6e4: Add support for Thunderblocks theming

### Patch Changes

- Updated dependencies [7811eb1]
    - @khanacademy/wonder-blocks-tokens@10.6.0
    - @khanacademy/wonder-blocks-icon@5.2.1
    - @khanacademy/wonder-blocks-styles@0.2.14

## 3.2.10

### Patch Changes

- Updated dependencies [8468d8d]
- Updated dependencies [308696e]
- Updated dependencies [dc34e0c]
- Updated dependencies [2cace08]
- Updated dependencies [f714517]
- Updated dependencies [8468d8d]
    - @khanacademy/wonder-blocks-tokens@10.5.0
    - @khanacademy/wonder-blocks-icon@5.2.0
    - @khanacademy/wonder-blocks-styles@0.2.13

## 3.2.9

### Patch Changes

- 7abcccf: Replace call sites to use `core.background` instead of `action`.
- Updated dependencies [b1ee2b4]
- Updated dependencies [7abcccf]
- Updated dependencies [9bacc1a]
- Updated dependencies [9bacc1a]
- Updated dependencies [7abcccf]
- Updated dependencies [1c3c335]
- Updated dependencies [689f5d3]
    - @khanacademy/wonder-blocks-tokens@10.4.0
    - @khanacademy/wonder-blocks-styles@0.2.12

## 3.2.8

### Patch Changes

- Updated dependencies [dd76e7c]
    - @khanacademy/wonder-blocks-tokens@10.3.0
    - @khanacademy/wonder-blocks-core@12.3.0
    - @khanacademy/wonder-blocks-icon@5.1.4
    - @khanacademy/wonder-blocks-styles@0.2.11
    - @khanacademy/wonder-blocks-theming@3.4.0

## 3.2.7

### Patch Changes

- Updated dependencies [1338494]
    - @khanacademy/wonder-blocks-tokens@10.2.1
    - @khanacademy/wonder-blocks-styles@0.2.10

## 3.2.6

### Patch Changes

- Updated dependencies [c7d95bf]
- Updated dependencies [668093b]
    - @khanacademy/wonder-blocks-theming@3.4.0
    - @khanacademy/wonder-blocks-tokens@10.2.0
    - @khanacademy/wonder-blocks-core@12.3.0
    - @khanacademy/wonder-blocks-icon@5.1.4
    - @khanacademy/wonder-blocks-styles@0.2.9

## 3.2.5

### Patch Changes

- Updated dependencies [a1be4c5]
- Updated dependencies [d00a6f1]
- Updated dependencies [abf5496]
- Updated dependencies [812c167]
    - @khanacademy/wonder-blocks-tokens@10.1.0
    - @khanacademy/wonder-blocks-styles@0.2.8

## 3.2.4

### Patch Changes

- Updated dependencies [28fa0c0]
- Updated dependencies [28fa0c0]
    - @khanacademy/wonder-blocks-core@12.3.0
    - @khanacademy/wonder-blocks-icon@5.1.4

## 3.2.3

### Patch Changes

- Updated dependencies [b9e4946]
    - @khanacademy/wonder-blocks-tokens@10.0.0
    - @khanacademy/wonder-blocks-styles@0.2.7
    - @khanacademy/wonder-blocks-core@12.2.1
    - @khanacademy/wonder-blocks-icon@5.1.3
    - @khanacademy/wonder-blocks-theming@3.3.0

## 3.2.2

### Patch Changes

- Updated dependencies [0b47477]
    - @khanacademy/wonder-blocks-styles@0.2.6

## 3.2.1

### Patch Changes

- Updated dependencies [2656fd4]
- Updated dependencies [6018552]
- Updated dependencies [7bbf311]
- Updated dependencies [7f79943]
- Updated dependencies [7bbf311]
- Updated dependencies [7f79943]
    - @khanacademy/wonder-blocks-tokens@9.0.0
    - @khanacademy/wonder-blocks-theming@3.3.0
    - @khanacademy/wonder-blocks-styles@0.2.5

## 3.2.0

### Minor Changes

- fab761d: - Removes `khanmigo` theme as it is no longer used.
    - Adds `className` prop to `Switch` component to allow custom styling of the switch in Storybook (Chromatic), and to prepare for a future CSS modules integration.
    - Modifies the focus outline to use the global `focusStyles.focus` style from `wonder-blocks-styles`.

## 3.1.8

### Patch Changes

- Updated dependencies [e63adea]
    - @khanacademy/wonder-blocks-tokens@8.0.0

## 3.1.7

### Patch Changes

- e8ccf60: Update `borderRadius` styles to use new `border.radius` tokens
- Updated dependencies [e8ccf60]
    - @khanacademy/wonder-blocks-tokens@7.0.0

## 3.1.6

### Patch Changes

- Updated dependencies [24bf12f]
    - @khanacademy/wonder-blocks-tokens@6.0.0

## 3.1.5

### Patch Changes

- Updated dependencies [3dc5dac]
    - @khanacademy/wonder-blocks-tokens@5.2.0

## 3.1.4

### Patch Changes

- 1d7be37: Use pnpm catalog to pin dependency versions across packages
- Updated dependencies [1d7be37]
- Updated dependencies [999101f]
    - @khanacademy/wonder-blocks-theming@3.2.1
    - @khanacademy/wonder-blocks-core@12.2.1
    - @khanacademy/wonder-blocks-icon@5.1.3
    - @khanacademy/wonder-blocks-tokens@5.1.1

## 3.1.3

### Patch Changes

- Updated dependencies [507cf2f]
    - @khanacademy/wonder-blocks-tokens@5.1.0

## 3.1.2

### Patch Changes

- 5655b9f: Switch to use `focus.outer` semanticColor token
- 8f53293: Rename action tokens: `filled` -> `primary`, `outlined` -> `secondary`.
- 051f0f8: Rework action.disabled tokens to include properties per kind (border, background, foreground).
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
    - @khanacademy/wonder-blocks-theming@3.2.0
    - @khanacademy/wonder-blocks-icon@5.1.2

## 3.1.1

### Patch Changes

- ee8d95a: Rollback rollup version from v4 to v2 to prevent an issue with CJS builds in unit tests
- Updated dependencies [ee8d95a]
    - @khanacademy/wonder-blocks-core@12.1.1
    - @khanacademy/wonder-blocks-icon@5.1.1
    - @khanacademy/wonder-blocks-theming@3.1.1
    - @khanacademy/wonder-blocks-tokens@4.2.1

## 3.1.0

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
    - @khanacademy/wonder-blocks-icon@5.1.0
    - @khanacademy/wonder-blocks-theming@3.1.0
    - @khanacademy/wonder-blocks-tokens@4.2.0

## 3.0.7

### Patch Changes

- Updated dependencies [0199324d]
    - @khanacademy/wonder-blocks-core@12.0.0
    - @khanacademy/wonder-blocks-icon@5.0.6

## 3.0.6

### Patch Changes

- 645fc67b: Migrate the Switch component to use `semanticColor` tokens instead of `color`. This will prepare the component for supporting a more global theming approach in the future.

## 3.0.5

### Patch Changes

- Updated dependencies [8cfaeab0]
- Updated dependencies [c162abb4]
    - @khanacademy/wonder-blocks-tokens@4.1.0

## 3.0.4

### Patch Changes

- Updated dependencies [0de25cd8]
    - @khanacademy/wonder-blocks-tokens@4.0.0

## 3.0.3

### Patch Changes

- Updated dependencies [7516b239]
    - @khanacademy/wonder-blocks-core@11.1.0
    - @khanacademy/wonder-blocks-icon@5.0.5

## 3.0.2

### Patch Changes

- 11a0f5c6: No functional changes. Adding prepublishOnly script.
- Updated dependencies [11a0f5c6]
    - @khanacademy/wonder-blocks-theming@3.0.1
    - @khanacademy/wonder-blocks-tokens@3.0.1
    - @khanacademy/wonder-blocks-core@11.0.1
    - @khanacademy/wonder-blocks-icon@5.0.4

## 3.0.1

### Patch Changes

- Updated dependencies [d23c9c5f]
    - @khanacademy/wonder-blocks-core@11.0.0
    - @khanacademy/wonder-blocks-icon@5.0.3

## 3.0.0

### Major Changes

- 56d961f1: - Migrate Wonder Blocks components off old id providers and onto new `Id` component

### Patch Changes

- b6009b77: Deprecate the ID provider and unique ID utilities
- Updated dependencies [b6009b77]
- Updated dependencies [897686bc]
- Updated dependencies [56d961f1]
    - @khanacademy/wonder-blocks-core@10.0.0
    - @khanacademy/wonder-blocks-icon@5.0.2

## 2.0.1

### Patch Changes

- Updated dependencies [f4abd572]
    - @khanacademy/wonder-blocks-core@9.0.0
    - @khanacademy/wonder-blocks-icon@5.0.1

## 2.0.0

### Major Changes

- e6abdd17: Upgrade to React 18

### Patch Changes

- Updated dependencies [e6abdd17]
    - @khanacademy/wonder-blocks-theming@3.0.0
    - @khanacademy/wonder-blocks-core@8.0.0
    - @khanacademy/wonder-blocks-icon@5.0.0
    - @khanacademy/wonder-blocks-tokens@3.0.0

## 1.1.24

### Patch Changes

- Updated dependencies [c1110599]
    - @khanacademy/wonder-blocks-icon@4.2.0

## 1.1.23

### Patch Changes

- Updated dependencies [6999fd39]
    - @khanacademy/wonder-blocks-tokens@2.1.0

## 1.1.22

### Patch Changes

- 02a1b298: Make sure we don't package tsconfig and tsbuildinfo files
- Updated dependencies [02a1b298]
    - @khanacademy/wonder-blocks-core@7.0.1
    - @khanacademy/wonder-blocks-icon@4.1.5
    - @khanacademy/wonder-blocks-theming@2.0.4
    - @khanacademy/wonder-blocks-tokens@2.0.1

## 1.1.21

### Patch Changes

- Updated dependencies [07f7f407]
    - @khanacademy/wonder-blocks-core@7.0.0
    - @khanacademy/wonder-blocks-icon@4.1.4

## 1.1.20

### Patch Changes

- Updated dependencies [f17dc1ee]
- Updated dependencies [991eb43f]
    - @khanacademy/wonder-blocks-tokens@2.0.0

## 1.1.19

### Patch Changes

- 559e82d5: Update to build tooling, generating smaller output
- Updated dependencies [559e82d5]
    - @khanacademy/wonder-blocks-core@6.4.3
    - @khanacademy/wonder-blocks-icon@4.1.3
    - @khanacademy/wonder-blocks-theming@2.0.3
    - @khanacademy/wonder-blocks-tokens@1.3.1

## 1.1.18

### Patch Changes

- Updated dependencies [eab37b8b]
    - @khanacademy/wonder-blocks-core@6.4.2
    - @khanacademy/wonder-blocks-icon@4.1.2

## 1.1.17

### Patch Changes

- Updated dependencies [5dfac06e]
    - @khanacademy/wonder-blocks-core@6.4.1
    - @khanacademy/wonder-blocks-icon@4.1.1

## 1.1.16

### Patch Changes

- Updated dependencies [9bfeead9]
    - @khanacademy/wonder-blocks-tokens@1.3.0

## 1.1.15

### Patch Changes

- Updated dependencies [58075352]
    - @khanacademy/wonder-blocks-core@6.4.0
    - @khanacademy/wonder-blocks-icon@4.1.0

## 1.1.14

### Patch Changes

- 874081aa: Remove wonder-blocks-color dependency in favor of wonder-blocks-tokens
- Updated dependencies [874081aa]
- Updated dependencies [874081aa]
- Updated dependencies [a9bf603a]
    - @khanacademy/wonder-blocks-theming@2.0.2
    - @khanacademy/wonder-blocks-tokens@1.2.0

## 1.1.13

### Patch Changes

- 7ed54137: Update khanmigo theme to match design specs
- Updated dependencies [4cfb4977]
    - @khanacademy/wonder-blocks-tokens@1.1.0

## 1.1.12

### Patch Changes

- Updated dependencies [e83f8991]
- Updated dependencies [e83f8991]
    - @khanacademy/wonder-blocks-tokens@1.0.0
    - @khanacademy/wonder-blocks-theming@2.0.1

## 1.1.11

### Patch Changes

- 60aba5b8: Update internal spacing references (from wb-spacing to wb-tokens)
- 7cd7f6cc: Replace theming.tokens with wb-tokens and update callsites to use the new export
- Updated dependencies [7cd7f6cc]
- Updated dependencies [60aba5b8]
- Updated dependencies [7cd7f6cc]
- Updated dependencies [7c51f377]
    - @khanacademy/wonder-blocks-theming@2.0.0
    - @khanacademy/wonder-blocks-tokens@0.2.0

## 1.1.10

### Patch Changes

- Updated dependencies [80592e75]
    - @khanacademy/wonder-blocks-theming@1.3.0

## 1.1.9

### Patch Changes

- Updated dependencies [23ab9f8c]
- Updated dependencies [6df21f71]
    - @khanacademy/wonder-blocks-icon@4.0.1
    - @khanacademy/wonder-blocks-core@6.3.1

## 1.1.8

### Patch Changes

- Updated dependencies [171e3b01]
    - @khanacademy/wonder-blocks-icon@4.0.0

## 1.1.7

### Patch Changes

- Updated dependencies [96f675d2]
    - @khanacademy/wonder-blocks-icon@3.0.0

## 1.1.6

### Patch Changes

- Updated dependencies [edcfbe14]
    - @khanacademy/wonder-blocks-theming@1.2.1

## 1.1.5

### Patch Changes

- 3f854fe8: Export supported themes list, change WB components to use these new exports
- Updated dependencies [3f854fe8]
    - @khanacademy/wonder-blocks-theming@1.2.0

## 1.1.4

### Patch Changes

- 45a30427: Add PhosphorIcon support to `Switch`
- Updated dependencies [7055ca94]
    - @khanacademy/wonder-blocks-core@6.3.0
    - @khanacademy/wonder-blocks-icon@2.2.1

## 1.1.3

### Patch Changes

- Updated dependencies [ea0e7c02]
    - @khanacademy/wonder-blocks-icon@2.2.0

## 1.1.2

### Patch Changes

- 65148738: Add `not-allowed` cursor to disabled+hover
    - @khanacademy/wonder-blocks-theming@1.1.1

## 1.1.1

### Patch Changes

- 1f263385: Use `aria-disabled` instead of `disabled` for enabling focus on Screen Readers.

## 1.1.0

### Minor Changes

- fc6cec0b: Add theming to Switch and new color tokens for theming

### Patch Changes

- Updated dependencies [5725703a]
- Updated dependencies [fc6cec0b]
    - @khanacademy/wonder-blocks-theming@1.1.0

## 1.0.6

### Patch Changes

- Updated dependencies [4b97b9a2]
    - @khanacademy/wonder-blocks-core@6.2.0
    - @khanacademy/wonder-blocks-icon@2.1.6

## 1.0.5

### Patch Changes

- Updated dependencies [2871f0a9]
    - @khanacademy/wonder-blocks-core@6.1.1
    - @khanacademy/wonder-blocks-icon@2.1.5

## 1.0.4

### Patch Changes

- Updated dependencies [efb59c29]
- Updated dependencies [8bc40ed2]
    - @khanacademy/wonder-blocks-core@6.1.0
    - @khanacademy/wonder-blocks-icon@2.1.4

## 1.0.3

### Patch Changes

- Updated dependencies [f19da46e]
    - @khanacademy/wonder-blocks-core@6.0.2
    - @khanacademy/wonder-blocks-icon@2.1.3

## 1.0.2

### Patch Changes

- d00f17c0: Fix style generation

## 1.0.1

### Patch Changes

- Updated dependencies [1920feb8]
    - @khanacademy/wonder-blocks-core@6.0.1
    - @khanacademy/wonder-blocks-icon@2.1.2

## 1.0.0

### Major Changes

- 8c77f29d: Create new Switch component and add 'switch' role to ClickableRole

### Patch Changes

- Updated dependencies [674a1e5c]
- Updated dependencies [674a1e5c]
    - @khanacademy/wonder-blocks-core@6.0.0
    - @khanacademy/wonder-blocks-icon@2.1.1

## 0.1.0

### Minor Changes

- 0f10ca37: Adds `wonder-blocks-switch` package

### Patch Changes

- Updated dependencies [1344436f]
    - @khanacademy/wonder-blocks-core@5.4.0
    - @khanacademy/wonder-blocks-clickable@3.1.3
    - @khanacademy/wonder-blocks-typography@2.1.2
