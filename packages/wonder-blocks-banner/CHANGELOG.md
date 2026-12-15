# @khanacademy/wonder-blocks-banner

## 6.0.2

### Patch Changes

- Updated dependencies [8b6afd4]
    - @khanacademy/wonder-blocks-button@12.0.2
    - @khanacademy/wonder-blocks-core@13.1.1
    - @khanacademy/wonder-blocks-icon-button@13.0.2
    - @khanacademy/wonder-blocks-link@11.0.2
    - @khanacademy/wonder-blocks-icon@7.0.2
    - @khanacademy/wonder-blocks-typography@6.0.2

## 6.0.1

### Patch Changes

- Updated dependencies [107031d]
- Updated dependencies [d06a5e6]
    - @khanacademy/wonder-blocks-core@13.1.0
    - @khanacademy/wonder-blocks-tokens@18.4.0
    - @khanacademy/wonder-blocks-button@12.0.1
    - @khanacademy/wonder-blocks-icon@7.0.1
    - @khanacademy/wonder-blocks-icon-button@13.0.1
    - @khanacademy/wonder-blocks-link@11.0.1
    - @khanacademy/wonder-blocks-typography@6.0.1

## 6.0.0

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

- 6807da2: Migrate `Banner` from Aphrodite to CSS Modules (WB-2333, CSS Modules Phase 5 /
  Wave E). The public component API is unchanged: same props, same DOM
  structure, and the same `styles.root` override.

    - Styling now lives in `banner.module.css`. Theming is unchanged: the
      theme-dependent values still come from the `--wb-c-banner-*` variables that
      `build:css` emits from `src/theme/*`.
    - Every rule is nested under a `.root` marker class on the outer `View`, so
      Banner's overrides of `View`, `PhosphorIcon`, `Link`, `Button` and
      `IconButton` styles win on specificity rather than stylesheet load order.
    - The package now ships `dist/index.css` (auto side-effect import) and exposes
      it via the new `@khanacademy/wonder-blocks-banner/css` subpath. `aphrodite`
      is dropped from `peerDependencies`.

### Patch Changes

- 0c3b48d: Keep the hover/press underline on Banner's link actions after `Link`'s move to
  CSS Modules. Banner's link style overrides `textDecoration` and
  `textUnderlineOffset`; those overrides now apply in every state, so the link
  style restates `Link`'s hover/press values.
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
- Updated dependencies [bfd43de]
- Updated dependencies [e5b3a5e]
- Updated dependencies [b43cd7b]
- Updated dependencies [3e08381]
- Updated dependencies [dbb8f0f]
- Updated dependencies [378e580]
- Updated dependencies [0c3b48d]
- Updated dependencies [6eb8e6d]
- Updated dependencies [ea22448]
- Updated dependencies [82ae405]
- Updated dependencies [ad52f4b]
- Updated dependencies [9c09ca7]
- Updated dependencies [a1002be]
- Updated dependencies [44dac93]
    - @khanacademy/wonder-blocks-tokens@18.3.0
    - @khanacademy/wonder-blocks-core@13.0.0
    - @khanacademy/wonder-blocks-button@12.0.0
    - @khanacademy/wonder-blocks-icon-button@13.0.0
    - @khanacademy/wonder-blocks-icon@7.0.0
    - @khanacademy/wonder-blocks-link@11.0.0
    - @khanacademy/wonder-blocks-typography@6.0.0

## 5.2.4

### Patch Changes

- Updated dependencies [d4df210]
    - @khanacademy/wonder-blocks-tokens@18.2.1
    - @khanacademy/wonder-blocks-button@11.7.15
    - @khanacademy/wonder-blocks-icon@6.0.5
    - @khanacademy/wonder-blocks-icon-button@12.0.4
    - @khanacademy/wonder-blocks-link@10.5.5
    - @khanacademy/wonder-blocks-typography@5.0.8

## 5.2.3

### Patch Changes

- Updated dependencies [6f254fe]
    - @khanacademy/wonder-blocks-tokens@18.2.0
    - @khanacademy/wonder-blocks-button@11.7.14
    - @khanacademy/wonder-blocks-icon@6.0.4
    - @khanacademy/wonder-blocks-icon-button@12.0.3
    - @khanacademy/wonder-blocks-link@10.5.4
    - @khanacademy/wonder-blocks-typography@5.0.7

## 5.2.2

### Patch Changes

- Updated dependencies [53fee3b]
    - @khanacademy/wonder-blocks-config@0.7.1
    - @khanacademy/wonder-blocks-link@10.5.3

## 5.2.1

### Patch Changes

- Updated dependencies [a2504f1]
- Updated dependencies [63e8d90]
    - @khanacademy/wonder-blocks-config@0.7.0
    - @khanacademy/wonder-blocks-link@10.5.2

## 5.2.0

### Minor Changes

- 88c9897: Banner now reads its default strings from `WonderBlocksConfigProvider`. The `dismissAriaLabel` prop overrides the built-in translation for the dismiss button. Note: the kind icon's accessible name changes from the raw `kind` value (e.g. "info") to a capitalized, translated string (e.g. "Info"), and the default dismiss button label changes from "Dismiss banner." to "Dismiss banner".

### Patch Changes

- Updated dependencies [88c9897]
    - @khanacademy/wonder-blocks-config@0.6.0
    - @khanacademy/wonder-blocks-link@10.5.1

## 5.1.18

### Patch Changes

- Updated dependencies [ace2d2b]
    - @khanacademy/wonder-blocks-link@10.5.0

## 5.1.17

### Patch Changes

- Updated dependencies [cbdc909]
    - @khanacademy/wonder-blocks-tokens@18.1.0
    - @khanacademy/wonder-blocks-button@11.7.13
    - @khanacademy/wonder-blocks-icon@6.0.3
    - @khanacademy/wonder-blocks-icon-button@12.0.2
    - @khanacademy/wonder-blocks-link@10.4.2
    - @khanacademy/wonder-blocks-typography@5.0.6

## 5.1.16

### Patch Changes

- Updated dependencies [66bae92]
    - @khanacademy/wonder-blocks-link@10.4.1
    - @khanacademy/wonder-blocks-button@11.7.12
    - @khanacademy/wonder-blocks-icon-button@12.0.1

## 5.1.15

### Patch Changes

- Updated dependencies [849def2]
- Updated dependencies [8ac496e]
    - @khanacademy/wonder-blocks-icon-button@12.0.0
    - @khanacademy/wonder-blocks-link@10.4.0
    - @khanacademy/wonder-blocks-button@11.7.11

## 5.1.14

### Patch Changes

- Updated dependencies [04522d4]
- Updated dependencies [5b4fed3]
    - @khanacademy/wonder-blocks-tokens@18.0.0
    - @khanacademy/wonder-blocks-button@11.7.10
    - @khanacademy/wonder-blocks-icon@6.0.2
    - @khanacademy/wonder-blocks-icon-button@11.5.1
    - @khanacademy/wonder-blocks-link@10.3.12
    - @khanacademy/wonder-blocks-typography@5.0.5
    - @khanacademy/wonder-blocks-core@12.5.0

## 5.1.13

### Patch Changes

- Updated dependencies [63dcc94]
- Updated dependencies [5dd4192]
    - @khanacademy/wonder-blocks-core@12.5.0
    - @khanacademy/wonder-blocks-icon-button@11.5.0
    - @khanacademy/wonder-blocks-button@11.7.9
    - @khanacademy/wonder-blocks-icon@6.0.1
    - @khanacademy/wonder-blocks-link@10.3.11
    - @khanacademy/wonder-blocks-typography@5.0.4

## 5.1.12

### Patch Changes

- Updated dependencies [a1f5a09]
    - @khanacademy/wonder-blocks-icon@6.0.0
    - @khanacademy/wonder-blocks-button@11.7.8
    - @khanacademy/wonder-blocks-icon-button@11.4.6
    - @khanacademy/wonder-blocks-link@10.3.10

## 5.1.11

### Patch Changes

- Updated dependencies [357a19c]
- Updated dependencies [6e4158c]
    - @khanacademy/wonder-blocks-tokens@17.3.0
    - @khanacademy/wonder-blocks-button@11.7.7
    - @khanacademy/wonder-blocks-icon@5.3.23
    - @khanacademy/wonder-blocks-icon-button@11.4.5
    - @khanacademy/wonder-blocks-link@10.3.9
    - @khanacademy/wonder-blocks-typography@5.0.3

## 5.1.10

### Patch Changes

- Updated dependencies [3e7925e]
    - @khanacademy/wonder-blocks-tokens@17.2.0
    - @khanacademy/wonder-blocks-button@11.7.6
    - @khanacademy/wonder-blocks-icon@5.3.22
    - @khanacademy/wonder-blocks-icon-button@11.4.4
    - @khanacademy/wonder-blocks-link@10.3.8
    - @khanacademy/wonder-blocks-typography@5.0.2

## 5.1.9

### Patch Changes

- Updated dependencies [dfcf49b]
    - @khanacademy/wonder-blocks-tokens@17.1.0
    - @khanacademy/wonder-blocks-button@11.7.5
    - @khanacademy/wonder-blocks-icon@5.3.21
    - @khanacademy/wonder-blocks-icon-button@11.4.3
    - @khanacademy/wonder-blocks-link@10.3.7
    - @khanacademy/wonder-blocks-typography@5.0.1

## 5.1.8

### Patch Changes

- Updated dependencies [9d8e5e3]
- Updated dependencies [f1cd1ce]
- Updated dependencies [9d8e5e3]
- Updated dependencies [9d8e5e3]
    - @khanacademy/wonder-blocks-button@11.7.4
    - @khanacademy/wonder-blocks-icon@5.3.20
    - @khanacademy/wonder-blocks-tokens@17.0.0
    - @khanacademy/wonder-blocks-typography@5.0.0
    - @khanacademy/wonder-blocks-icon-button@11.4.2
    - @khanacademy/wonder-blocks-link@10.3.6

## 5.1.7

### Patch Changes

- Updated dependencies [0735aef]
    - @khanacademy/wonder-blocks-tokens@16.8.1
    - @khanacademy/wonder-blocks-button@11.7.3
    - @khanacademy/wonder-blocks-icon@5.3.19
    - @khanacademy/wonder-blocks-icon-button@11.4.1
    - @khanacademy/wonder-blocks-link@10.3.5
    - @khanacademy/wonder-blocks-typography@4.3.9

## 5.1.6

### Patch Changes

- Updated dependencies [48a4552]
    - @khanacademy/wonder-blocks-icon-button@11.4.0

## 5.1.5

### Patch Changes

- Updated dependencies [f13552a]
    - @khanacademy/wonder-blocks-tokens@16.8.0
    - @khanacademy/wonder-blocks-button@11.7.2
    - @khanacademy/wonder-blocks-icon@5.3.18
    - @khanacademy/wonder-blocks-icon-button@11.3.5
    - @khanacademy/wonder-blocks-link@10.3.4
    - @khanacademy/wonder-blocks-typography@4.3.8

## 5.1.4

### Patch Changes

- 0907f64: Banner: Use borderless style for banners in Thunderblocks and syl-dark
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
    - @khanacademy/wonder-blocks-icon-button@11.3.4
    - @khanacademy/wonder-blocks-button@11.7.1
    - @khanacademy/wonder-blocks-link@10.3.3
    - @khanacademy/wonder-blocks-typography@4.3.7

## 5.1.3

### Patch Changes

- Updated dependencies [d69335d]
- Updated dependencies [d69335d]
- Updated dependencies [34d66ac]
    - @khanacademy/wonder-blocks-icon-button@11.3.3
    - @khanacademy/wonder-blocks-button@11.7.0
    - @khanacademy/wonder-blocks-link@10.3.2
    - @khanacademy/wonder-blocks-core@12.4.4

## 5.1.2

### Patch Changes

- Updated dependencies [a676ce6]
    - @khanacademy/wonder-blocks-tokens@16.6.0
    - @khanacademy/wonder-blocks-button@11.6.2
    - @khanacademy/wonder-blocks-icon@5.3.16
    - @khanacademy/wonder-blocks-icon-button@11.3.2
    - @khanacademy/wonder-blocks-link@10.3.1
    - @khanacademy/wonder-blocks-typography@4.3.6

## 5.1.1

### Patch Changes

- Updated dependencies [40cb70f]
- Updated dependencies [40cb70f]
- Updated dependencies [c97ece4]
    - @khanacademy/wonder-blocks-button@11.6.1
    - @khanacademy/wonder-blocks-core@12.4.4
    - @khanacademy/wonder-blocks-link@10.3.0
    - @khanacademy/wonder-blocks-icon@5.3.15
    - @khanacademy/wonder-blocks-icon-button@11.3.1
    - @khanacademy/wonder-blocks-typography@4.3.5

## 5.1.0

### Minor Changes

- 27a211d: Add support for SYL Dark theme

### Patch Changes

- Updated dependencies [44bde5e]
- Updated dependencies [27a211d]
    - @khanacademy/wonder-blocks-tokens@16.5.0
    - @khanacademy/wonder-blocks-icon-button@11.3.0
    - @khanacademy/wonder-blocks-button@11.6.0
    - @khanacademy/wonder-blocks-link@10.2.0
    - @khanacademy/wonder-blocks-icon@5.3.14
    - @khanacademy/wonder-blocks-typography@4.3.4

## 5.0.23

### Patch Changes

- Updated dependencies [245229a]
    - @khanacademy/wonder-blocks-tokens@16.4.1
    - @khanacademy/wonder-blocks-button@11.5.4
    - @khanacademy/wonder-blocks-icon@5.3.13
    - @khanacademy/wonder-blocks-icon-button@11.2.4
    - @khanacademy/wonder-blocks-link@10.1.11
    - @khanacademy/wonder-blocks-typography@4.3.3

## 5.0.22

### Patch Changes

- Updated dependencies [0fadf9f]
- Updated dependencies [c1c74df]
- Updated dependencies [72c5272]
    - @khanacademy/wonder-blocks-link@10.1.10
    - @khanacademy/wonder-blocks-tokens@16.4.0
    - @khanacademy/wonder-blocks-button@11.5.3
    - @khanacademy/wonder-blocks-icon@5.3.12
    - @khanacademy/wonder-blocks-icon-button@11.2.3
    - @khanacademy/wonder-blocks-typography@4.3.2

## 5.0.21

### Patch Changes

- Updated dependencies [40f217b]
    - @khanacademy/wonder-blocks-tokens@16.3.0
    - @khanacademy/wonder-blocks-button@11.5.2
    - @khanacademy/wonder-blocks-icon@5.3.11
    - @khanacademy/wonder-blocks-icon-button@11.2.2
    - @khanacademy/wonder-blocks-link@10.1.9
    - @khanacademy/wonder-blocks-typography@4.3.1

## 5.0.20

### Patch Changes

- Updated dependencies [488728a]
- Updated dependencies [00e6dda]
    - @khanacademy/wonder-blocks-tokens@16.2.0
    - @khanacademy/wonder-blocks-typography@4.3.0
    - @khanacademy/wonder-blocks-button@11.5.1
    - @khanacademy/wonder-blocks-icon@5.3.10
    - @khanacademy/wonder-blocks-icon-button@11.2.1
    - @khanacademy/wonder-blocks-link@10.1.8

## 5.0.19

### Patch Changes

- Updated dependencies [d3d2580]
    - @khanacademy/wonder-blocks-icon-button@11.2.0
    - @khanacademy/wonder-blocks-button@11.5.0

## 5.0.18

### Patch Changes

- Updated dependencies [358eb9b]
    - @khanacademy/wonder-blocks-tokens@16.1.0
    - @khanacademy/wonder-blocks-button@11.4.2
    - @khanacademy/wonder-blocks-icon@5.3.9
    - @khanacademy/wonder-blocks-icon-button@11.1.6
    - @khanacademy/wonder-blocks-link@10.1.7
    - @khanacademy/wonder-blocks-typography@4.2.31

## 5.0.17

### Patch Changes

- Updated dependencies [c75abe9]
- Updated dependencies [c75abe9]
- Updated dependencies [530d692]
    - @khanacademy/wonder-blocks-tokens@16.0.0
    - @khanacademy/wonder-blocks-button@11.4.1
    - @khanacademy/wonder-blocks-icon@5.3.8
    - @khanacademy/wonder-blocks-icon-button@11.1.5
    - @khanacademy/wonder-blocks-link@10.1.6
    - @khanacademy/wonder-blocks-typography@4.2.30

## 5.0.16

### Patch Changes

- Updated dependencies [7c7c3d3]
    - @khanacademy/wonder-blocks-button@11.4.0

## 5.0.15

### Patch Changes

- Updated dependencies [12e04c3]
    - @khanacademy/wonder-blocks-icon-button@11.1.4
    - @khanacademy/wonder-blocks-button@11.3.4
    - @khanacademy/wonder-blocks-link@10.1.5

## 5.0.14

### Patch Changes

- Updated dependencies [a633e23]
- Updated dependencies [61d61a9]
    - @khanacademy/wonder-blocks-link@10.1.4
    - @khanacademy/wonder-blocks-button@11.3.3

## 5.0.13

### Patch Changes

- Updated dependencies [8bb7ada]
    - @khanacademy/wonder-blocks-tokens@15.0.0
    - @khanacademy/wonder-blocks-button@11.3.2
    - @khanacademy/wonder-blocks-icon@5.3.7
    - @khanacademy/wonder-blocks-icon-button@11.1.3
    - @khanacademy/wonder-blocks-link@10.1.3
    - @khanacademy/wonder-blocks-typography@4.2.29

## 5.0.12

### Patch Changes

- Updated dependencies [d6ae5fb]
    - @khanacademy/wonder-blocks-core@12.4.3
    - @khanacademy/wonder-blocks-button@11.3.1
    - @khanacademy/wonder-blocks-icon@5.3.6
    - @khanacademy/wonder-blocks-icon-button@11.1.2
    - @khanacademy/wonder-blocks-link@10.1.2
    - @khanacademy/wonder-blocks-tokens@14.1.3
    - @khanacademy/wonder-blocks-typography@4.2.28

## 5.0.11

### Patch Changes

- Updated dependencies [5e61bf3]
    - @khanacademy/wonder-blocks-button@11.3.0

## 5.0.10

### Patch Changes

- @khanacademy/wonder-blocks-button@11.2.11
- @khanacademy/wonder-blocks-icon-button@11.1.1
- @khanacademy/wonder-blocks-link@10.1.1

## 5.0.9

### Patch Changes

- Updated dependencies [ca1cc9f]
    - @khanacademy/wonder-blocks-link@10.1.0

## 5.0.8

### Patch Changes

- Updated dependencies [d483d86]
    - @khanacademy/wonder-blocks-link@10.0.7

## 5.0.7

### Patch Changes

- Updated dependencies [2f842b1]
- Updated dependencies [59aba89]
    - @khanacademy/wonder-blocks-icon-button@11.1.0

## 5.0.6

### Patch Changes

- Updated dependencies [70d6c08]
    - @khanacademy/wonder-blocks-tokens@14.1.3
    - @khanacademy/wonder-blocks-button@11.2.10
    - @khanacademy/wonder-blocks-icon@5.3.5
    - @khanacademy/wonder-blocks-icon-button@11.0.1
    - @khanacademy/wonder-blocks-link@10.0.6
    - @khanacademy/wonder-blocks-typography@4.2.27

## 5.0.5

### Patch Changes

- Updated dependencies [0fd41cc]
- Updated dependencies [d36860e]
    - @khanacademy/wonder-blocks-icon-button@11.0.0
    - @khanacademy/wonder-blocks-button@11.2.9

## 5.0.4

### Patch Changes

- 8a36c70: Re-publish to publish with Trusted Publishing
- 3e0d137: Re-publishing via Trusted Publishing
- Updated dependencies [8a36c70]
- Updated dependencies [3e0d137]
    - @khanacademy/wonder-blocks-button@11.2.8
    - @khanacademy/wonder-blocks-core@12.4.2
    - @khanacademy/wonder-blocks-icon@5.3.4
    - @khanacademy/wonder-blocks-icon-button@10.5.7
    - @khanacademy/wonder-blocks-link@10.0.5
    - @khanacademy/wonder-blocks-tokens@14.1.2
    - @khanacademy/wonder-blocks-typography@4.2.26

## 5.0.3

### Patch Changes

- Updated dependencies [540371d]
    - @khanacademy/wonder-blocks-tokens@14.1.1
    - @khanacademy/wonder-blocks-button@11.2.7
    - @khanacademy/wonder-blocks-icon@5.3.3
    - @khanacademy/wonder-blocks-icon-button@10.5.6
    - @khanacademy/wonder-blocks-link@10.0.4
    - @khanacademy/wonder-blocks-typography@4.2.25

## 5.0.2

### Patch Changes

- Updated dependencies [272bf31]
    - @khanacademy/wonder-blocks-tokens@14.1.0
    - @khanacademy/wonder-blocks-button@11.2.6
    - @khanacademy/wonder-blocks-icon@5.3.2
    - @khanacademy/wonder-blocks-icon-button@10.5.5
    - @khanacademy/wonder-blocks-link@10.0.3
    - @khanacademy/wonder-blocks-typography@4.2.24

## 5.0.1

### Patch Changes

- 6d5c485: Include provenance information when publishing to npmjs
- Updated dependencies [6d5c485]
    - @khanacademy/wonder-blocks-button@11.2.5
    - @khanacademy/wonder-blocks-core@12.4.1
    - @khanacademy/wonder-blocks-icon@5.3.1
    - @khanacademy/wonder-blocks-icon-button@10.5.4
    - @khanacademy/wonder-blocks-link@10.0.2
    - @khanacademy/wonder-blocks-tokens@14.0.1
    - @khanacademy/wonder-blocks-typography@4.2.23

## 5.0.0

### Major Changes

- 28d9ed5: Banner: Remove `layout` prop

## 4.5.2

### Patch Changes

- Updated dependencies [44f77b7]
    - @khanacademy/wonder-blocks-icon@5.3.0
    - @khanacademy/wonder-blocks-button@11.2.4
    - @khanacademy/wonder-blocks-icon-button@10.5.3
    - @khanacademy/wonder-blocks-link@10.0.1

## 4.5.1

### Patch Changes

- Updated dependencies [59e0211]
    - @khanacademy/wonder-blocks-link@10.0.0
    - @khanacademy/wonder-blocks-button@11.2.3
    - @khanacademy/wonder-blocks-icon-button@10.5.2

## 4.5.0

### Minor Changes

- 2805af4: Banner: Make `layout` prop optional so that we can start removing usage of this prop before removing the prop completely. `layout` has been deprecated and is not used in Banner

## 4.4.1

### Patch Changes

- Updated dependencies [6963849]
- Updated dependencies [f627dca]
    - @khanacademy/wonder-blocks-tokens@14.0.0
    - @khanacademy/wonder-blocks-button@11.2.2
    - @khanacademy/wonder-blocks-icon@5.2.20
    - @khanacademy/wonder-blocks-icon-button@10.5.1
    - @khanacademy/wonder-blocks-link@9.2.4
    - @khanacademy/wonder-blocks-typography@4.2.22

## 4.4.0

### Minor Changes

- c62fd64: Banner: Support custom icons

### Patch Changes

- Updated dependencies [94351f5]
    - @khanacademy/wonder-blocks-icon-button@10.5.0

## 4.3.6

### Patch Changes

- Updated dependencies [ede6085]
- Updated dependencies [a70f274]
    - @khanacademy/wonder-blocks-tokens@13.0.0
    - @khanacademy/wonder-blocks-button@11.2.1
    - @khanacademy/wonder-blocks-icon@5.2.19
    - @khanacademy/wonder-blocks-icon-button@10.4.2
    - @khanacademy/wonder-blocks-link@9.2.3
    - @khanacademy/wonder-blocks-typography@4.2.21

## 4.3.5

### Patch Changes

- Updated dependencies [cf878cc]
    - @khanacademy/wonder-blocks-button@11.2.0

## 4.3.4

### Patch Changes

- Updated dependencies [0f3feaa]
    - @khanacademy/wonder-blocks-button@11.1.0

## 4.3.3

### Patch Changes

- Updated dependencies [5b21adb]
- Updated dependencies [1feec01]
    - @khanacademy/wonder-blocks-button@11.0.4
    - @khanacademy/wonder-blocks-tokens@12.2.1
    - @khanacademy/wonder-blocks-icon-button@10.4.1
    - @khanacademy/wonder-blocks-link@9.2.2
    - @khanacademy/wonder-blocks-icon@5.2.18
    - @khanacademy/wonder-blocks-typography@4.2.20

## 4.3.2

### Patch Changes

- Updated dependencies [83620b4]
    - @khanacademy/wonder-blocks-icon-button@10.4.0

## 4.3.1

### Patch Changes

- Updated dependencies [5a02279]
- Updated dependencies [aa6ad92]
- Updated dependencies [aa6ad92]
- Updated dependencies [aa6ad92]
    - @khanacademy/wonder-blocks-tokens@12.2.0
    - @khanacademy/wonder-blocks-link@9.2.1
    - @khanacademy/wonder-blocks-button@11.0.3
    - @khanacademy/wonder-blocks-icon@5.2.17
    - @khanacademy/wonder-blocks-icon-button@10.3.18
    - @khanacademy/wonder-blocks-typography@4.2.19

## 4.3.0

### Minor Changes

- 0e48cb5: Banner: Adds support for hiding the icon by setting the `icon` prop to `none`

### Patch Changes

- 0e1bb54: Banner: Update jsdocs for `text` prop to encourage using the default typography styles provided by the component

## 4.2.16

### Patch Changes

- Updated dependencies [4aad557]
- Updated dependencies [4aad557]
- Updated dependencies [4aad557]
    - @khanacademy/wonder-blocks-link@9.2.0
    - @khanacademy/wonder-blocks-tokens@12.1.0
    - @khanacademy/wonder-blocks-button@11.0.2
    - @khanacademy/wonder-blocks-icon@5.2.16
    - @khanacademy/wonder-blocks-icon-button@10.3.17
    - @khanacademy/wonder-blocks-typography@4.2.18

## 4.2.15

### Patch Changes

- Updated dependencies [1334e74]
    - @khanacademy/wonder-blocks-core@12.4.0
    - @khanacademy/wonder-blocks-button@11.0.1
    - @khanacademy/wonder-blocks-icon@5.2.15
    - @khanacademy/wonder-blocks-icon-button@10.3.16
    - @khanacademy/wonder-blocks-link@9.1.21
    - @khanacademy/wonder-blocks-typography@4.2.17

## 4.2.14

### Patch Changes

- Updated dependencies [e287342]
    - @khanacademy/wonder-blocks-button@11.0.0

## 4.2.13

### Patch Changes

- Updated dependencies [e559ab0]
- Updated dependencies [98f4272]
- Updated dependencies [b3dd28f]
- Updated dependencies [3c3d8fb]
    - @khanacademy/wonder-blocks-tokens@12.0.2
    - @khanacademy/wonder-blocks-button@10.2.17
    - @khanacademy/wonder-blocks-icon@5.2.14
    - @khanacademy/wonder-blocks-icon-button@10.3.15
    - @khanacademy/wonder-blocks-link@9.1.20
    - @khanacademy/wonder-blocks-typography@4.2.16

## 4.2.12

### Patch Changes

- Updated dependencies [5146e82]
- Updated dependencies [cbaaf0a]
    - @khanacademy/wonder-blocks-button@10.2.16

## 4.2.11

### Patch Changes

- Updated dependencies [9aad939]
    - @khanacademy/wonder-blocks-tokens@12.0.1
    - @khanacademy/wonder-blocks-button@10.2.15
    - @khanacademy/wonder-blocks-icon@5.2.13
    - @khanacademy/wonder-blocks-icon-button@10.3.14
    - @khanacademy/wonder-blocks-link@9.1.19
    - @khanacademy/wonder-blocks-typography@4.2.15

## 4.2.10

### Patch Changes

- eafcfa3: Replaces `semanticColor.icon` with `semanticColor.core.foreground` tokens
- Updated dependencies [eafcfa3]
- Updated dependencies [956f8bd]
- Updated dependencies [eafcfa3]
- Updated dependencies [b42b694]
- Updated dependencies [956f8bd]
    - @khanacademy/wonder-blocks-tokens@12.0.0
    - @khanacademy/wonder-blocks-button@10.2.14
    - @khanacademy/wonder-blocks-icon@5.2.12
    - @khanacademy/wonder-blocks-icon-button@10.3.13
    - @khanacademy/wonder-blocks-link@9.1.18
    - @khanacademy/wonder-blocks-typography@4.2.14

## 4.2.9

### Patch Changes

- Updated dependencies [03415d1]
    - @khanacademy/wonder-blocks-tokens@11.4.1
    - @khanacademy/wonder-blocks-button@10.2.13
    - @khanacademy/wonder-blocks-icon@5.2.11
    - @khanacademy/wonder-blocks-icon-button@10.3.12
    - @khanacademy/wonder-blocks-link@9.1.17
    - @khanacademy/wonder-blocks-typography@4.2.13

## 4.2.8

### Patch Changes

- Updated dependencies [4d207b1]
    - @khanacademy/wonder-blocks-tokens@11.4.0
    - @khanacademy/wonder-blocks-button@10.2.12
    - @khanacademy/wonder-blocks-icon@5.2.10
    - @khanacademy/wonder-blocks-icon-button@10.3.11
    - @khanacademy/wonder-blocks-link@9.1.16
    - @khanacademy/wonder-blocks-typography@4.2.12

## 4.2.7

### Patch Changes

- Updated dependencies [7cd0ebf]
- Updated dependencies [51b6e69]
- Updated dependencies [51b6e69]
    - @khanacademy/wonder-blocks-tokens@11.3.1
    - @khanacademy/wonder-blocks-button@10.2.11
    - @khanacademy/wonder-blocks-icon@5.2.9
    - @khanacademy/wonder-blocks-icon-button@10.3.10
    - @khanacademy/wonder-blocks-link@9.1.15
    - @khanacademy/wonder-blocks-typography@4.2.11

## 4.2.6

### Patch Changes

- Updated dependencies [a98fe6c]
- Updated dependencies [e21e448]
- Updated dependencies [e21e448]
- Updated dependencies [dddbe55]
    - @khanacademy/wonder-blocks-tokens@11.3.0
    - @khanacademy/wonder-blocks-typography@4.2.10
    - @khanacademy/wonder-blocks-button@10.2.10
    - @khanacademy/wonder-blocks-icon@5.2.8
    - @khanacademy/wonder-blocks-icon-button@10.3.9
    - @khanacademy/wonder-blocks-link@9.1.14

## 4.2.5

### Patch Changes

- Updated dependencies [d8716ab]
    - @khanacademy/wonder-blocks-tokens@11.2.2
    - @khanacademy/wonder-blocks-button@10.2.9
    - @khanacademy/wonder-blocks-icon@5.2.7
    - @khanacademy/wonder-blocks-icon-button@10.3.8
    - @khanacademy/wonder-blocks-link@9.1.13
    - @khanacademy/wonder-blocks-typography@4.2.9

## 4.2.4

### Patch Changes

- Updated dependencies [de9435a]
- Updated dependencies [f50aafc]
    - @khanacademy/wonder-blocks-tokens@11.2.1
    - @khanacademy/wonder-blocks-button@10.2.8
    - @khanacademy/wonder-blocks-icon@5.2.6
    - @khanacademy/wonder-blocks-icon-button@10.3.7
    - @khanacademy/wonder-blocks-link@9.1.12
    - @khanacademy/wonder-blocks-typography@4.2.8

## 4.2.3

### Patch Changes

- Updated dependencies [e457d8c]
    - @khanacademy/wonder-blocks-tokens@11.2.0
    - @khanacademy/wonder-blocks-button@10.2.7
    - @khanacademy/wonder-blocks-icon@5.2.5
    - @khanacademy/wonder-blocks-icon-button@10.3.6
    - @khanacademy/wonder-blocks-link@9.1.11
    - @khanacademy/wonder-blocks-typography@4.2.7

## 4.2.2

### Patch Changes

- Updated dependencies [f26858a]
    - @khanacademy/wonder-blocks-tokens@11.1.1
    - @khanacademy/wonder-blocks-button@10.2.6
    - @khanacademy/wonder-blocks-icon@5.2.4
    - @khanacademy/wonder-blocks-icon-button@10.3.5
    - @khanacademy/wonder-blocks-link@9.1.10
    - @khanacademy/wonder-blocks-typography@4.2.6

## 4.2.1

### Patch Changes

- Updated dependencies [705ee01]
    - @khanacademy/wonder-blocks-typography@4.2.5
    - @khanacademy/wonder-blocks-button@10.2.5
    - @khanacademy/wonder-blocks-icon-button@10.3.4

## 4.2.0

### Minor Changes

- 61a010a: Add `styles` prop to `Banner` so that the `root` element can be styled
- 0f4f771: Banner updates to support Thunderblocks styling.
    - Note: The `layout` prop no longer changes the border radius. All banners will have a border radius by default. `layout` is deprecated and will be removed in a future release.
    - Padding amd margin within the component is simplified
    - Bold icons are used within the Banner

### Patch Changes

- b0fa809: Update banner styles (use `sizing` instead of `spacing`, use semantic color tokens, set up banner token structure to support theming)
- Updated dependencies [0f4f771]
    - @khanacademy/wonder-blocks-tokens@11.1.0
    - @khanacademy/wonder-blocks-button@10.2.4
    - @khanacademy/wonder-blocks-icon@5.2.3
    - @khanacademy/wonder-blocks-icon-button@10.3.3
    - @khanacademy/wonder-blocks-link@9.1.9
    - @khanacademy/wonder-blocks-typography@4.2.4

## 4.1.26

### Patch Changes

- Updated dependencies [1ac2ba7]
- Updated dependencies [0cb7a69]
- Updated dependencies [cbf58b0]
- Updated dependencies [cbf58b0]
    - @khanacademy/wonder-blocks-tokens@11.0.0
    - @khanacademy/wonder-blocks-icon@5.2.2
    - @khanacademy/wonder-blocks-button@10.2.3
    - @khanacademy/wonder-blocks-icon-button@10.3.2
    - @khanacademy/wonder-blocks-link@9.1.8
    - @khanacademy/wonder-blocks-typography@4.2.3

## 4.1.25

### Patch Changes

- Updated dependencies [7811eb1]
    - @khanacademy/wonder-blocks-tokens@10.6.0
    - @khanacademy/wonder-blocks-button@10.2.2
    - @khanacademy/wonder-blocks-icon@5.2.1
    - @khanacademy/wonder-blocks-icon-button@10.3.1
    - @khanacademy/wonder-blocks-link@9.1.7
    - @khanacademy/wonder-blocks-typography@4.2.2

## 4.1.24

### Patch Changes

- Updated dependencies [52393f6]
    - @khanacademy/wonder-blocks-button@10.2.1

## 4.1.23

### Patch Changes

- Updated dependencies [e9498ec]
- Updated dependencies [cca3595]
    - @khanacademy/wonder-blocks-icon-button@10.3.0
    - @khanacademy/wonder-blocks-button@10.2.0

## 4.1.22

### Patch Changes

- Updated dependencies [8468d8d]
- Updated dependencies [308696e]
- Updated dependencies [dc34e0c]
- Updated dependencies [7c59ffd]
- Updated dependencies [2cace08]
- Updated dependencies [f714517]
- Updated dependencies [8468d8d]
    - @khanacademy/wonder-blocks-tokens@10.5.0
    - @khanacademy/wonder-blocks-icon@5.2.0
    - @khanacademy/wonder-blocks-button@10.1.0
    - @khanacademy/wonder-blocks-icon-button@10.2.2
    - @khanacademy/wonder-blocks-link@9.1.6
    - @khanacademy/wonder-blocks-typography@4.2.1

## 4.1.21

### Patch Changes

- Updated dependencies [6998d03]
    - @khanacademy/wonder-blocks-typography@4.2.0
    - @khanacademy/wonder-blocks-button@10.0.5
    - @khanacademy/wonder-blocks-icon-button@10.2.1

## 4.1.20

### Patch Changes

- Updated dependencies [fa3e433]
- Updated dependencies [b1ee2b4]
- Updated dependencies [7abcccf]
- Updated dependencies [ec3c80c]
- Updated dependencies [63ad56e]
- Updated dependencies [9bacc1a]
- Updated dependencies [1c3c335]
- Updated dependencies [9bacc1a]
- Updated dependencies [7abcccf]
- Updated dependencies [15ac1e6]
- Updated dependencies [1c3c335]
- Updated dependencies [689f5d3]
- Updated dependencies [7d2a646]
    - @khanacademy/wonder-blocks-icon-button@10.2.0
    - @khanacademy/wonder-blocks-tokens@10.4.0
    - @khanacademy/wonder-blocks-button@10.0.4
    - @khanacademy/wonder-blocks-link@9.1.5
    - @khanacademy/wonder-blocks-typography@4.1.0

## 4.1.19

### Patch Changes

- Updated dependencies [dd76e7c]
- Updated dependencies [dd76e7c]
    - @khanacademy/wonder-blocks-typography@4.0.0
    - @khanacademy/wonder-blocks-tokens@10.3.0
    - @khanacademy/wonder-blocks-button@10.0.3
    - @khanacademy/wonder-blocks-core@12.3.0
    - @khanacademy/wonder-blocks-icon@5.1.4
    - @khanacademy/wonder-blocks-icon-button@10.1.1
    - @khanacademy/wonder-blocks-link@9.1.4

## 4.1.18

### Patch Changes

- Updated dependencies [1338494]
- Updated dependencies [2779e43]
- Updated dependencies [1338494]
    - @khanacademy/wonder-blocks-tokens@10.2.1
    - @khanacademy/wonder-blocks-icon-button@10.1.0
    - @khanacademy/wonder-blocks-button@10.0.2
    - @khanacademy/wonder-blocks-link@9.1.3
    - @khanacademy/wonder-blocks-typography@3.2.4

## 4.1.17

### Patch Changes

- 30760f6: change actions prop from Array to ReadonlyArray

## 4.1.16

### Patch Changes

- Updated dependencies [c7d95bf]
- Updated dependencies [668093b]
- Updated dependencies [668093b]
    - @khanacademy/wonder-blocks-tokens@10.2.0
    - @khanacademy/wonder-blocks-icon-button@10.0.0
    - @khanacademy/wonder-blocks-button@10.0.1
    - @khanacademy/wonder-blocks-core@12.3.0
    - @khanacademy/wonder-blocks-icon@5.1.4
    - @khanacademy/wonder-blocks-link@9.1.2
    - @khanacademy/wonder-blocks-typography@3.2.3

## 4.1.15

### Patch Changes

- Updated dependencies [a55481a]
- Updated dependencies [a1be4c5]
- Updated dependencies [d00a6f1]
- Updated dependencies [abf5496]
- Updated dependencies [812c167]
- Updated dependencies [a1be4c5]
- Updated dependencies [812c167]
- Updated dependencies [176a3bd]
    - @khanacademy/wonder-blocks-button@10.0.0
    - @khanacademy/wonder-blocks-tokens@10.1.0
    - @khanacademy/wonder-blocks-icon-button@9.0.7
    - @khanacademy/wonder-blocks-link@9.1.1
    - @khanacademy/wonder-blocks-typography@3.2.2

## 4.1.14

### Patch Changes

- Updated dependencies [28fa0c0]
- Updated dependencies [28fa0c0]
- Updated dependencies [38042e2]
- Updated dependencies [c9a0147]
    - @khanacademy/wonder-blocks-core@12.3.0
    - @khanacademy/wonder-blocks-link@9.1.0
    - @khanacademy/wonder-blocks-icon-button@9.0.6
    - @khanacademy/wonder-blocks-button@9.0.2
    - @khanacademy/wonder-blocks-icon@5.1.4
    - @khanacademy/wonder-blocks-typography@3.2.1

## 4.1.13

### Patch Changes

- Updated dependencies [b9e4946]
- Updated dependencies [b9e4946]
- Updated dependencies [b9e4946]
    - @khanacademy/wonder-blocks-tokens@10.0.0
    - @khanacademy/wonder-blocks-typography@3.2.0
    - @khanacademy/wonder-blocks-button@9.0.1
    - @khanacademy/wonder-blocks-icon-button@9.0.5
    - @khanacademy/wonder-blocks-link@9.0.4
    - @khanacademy/wonder-blocks-core@12.2.1
    - @khanacademy/wonder-blocks-icon@5.1.3

## 4.1.12

### Patch Changes

- Updated dependencies [0b47477]
    - @khanacademy/wonder-blocks-button@9.0.0
    - @khanacademy/wonder-blocks-icon-button@9.0.4

## 4.1.11

### Patch Changes

- Updated dependencies [2656fd4]
- Updated dependencies [6018552]
- Updated dependencies [7bbf311]
- Updated dependencies [7bbf311]
- Updated dependencies [7f79943]
    - @khanacademy/wonder-blocks-tokens@9.0.0
    - @khanacademy/wonder-blocks-icon-button@9.0.3
    - @khanacademy/wonder-blocks-button@8.0.3
    - @khanacademy/wonder-blocks-link@9.0.3

## 4.1.10

### Patch Changes

- Updated dependencies [e63adea]
- Updated dependencies [e63adea]
- Updated dependencies [72c47d8]
    - @khanacademy/wonder-blocks-tokens@8.0.0
    - @khanacademy/wonder-blocks-icon-button@9.0.2
    - @khanacademy/wonder-blocks-button@8.0.2
    - @khanacademy/wonder-blocks-link@9.0.2

## 4.1.9

### Patch Changes

- e8ccf60: Update `borderRadius` styles to use new `border.radius` tokens
- Updated dependencies [e8ccf60]
- Updated dependencies [e8ccf60]
- Updated dependencies [e8ccf60]
- Updated dependencies [e8ccf60]
    - @khanacademy/wonder-blocks-icon-button@9.0.1
    - @khanacademy/wonder-blocks-link@9.0.1
    - @khanacademy/wonder-blocks-tokens@7.0.0
    - @khanacademy/wonder-blocks-button@8.0.1

## 4.1.8

### Patch Changes

- Updated dependencies [38c926c]
    - @khanacademy/wonder-blocks-icon-button@9.0.0
    - @khanacademy/wonder-blocks-button@8.0.0
    - @khanacademy/wonder-blocks-link@9.0.0
    - @khanacademy/wonder-blocks-core@12.2.1

## 4.1.7

### Patch Changes

- Updated dependencies [24bf12f]
    - @khanacademy/wonder-blocks-tokens@6.0.0
    - @khanacademy/wonder-blocks-button@7.1.6
    - @khanacademy/wonder-blocks-icon-button@8.0.1
    - @khanacademy/wonder-blocks-link@8.0.4

## 4.1.6

### Patch Changes

- 4846e9c: Update icon buttons to use the new mapping (from `primary` to `tertiary`)
- Updated dependencies [3dc5dac]
- Updated dependencies [3dc5dac]
- Updated dependencies [4846e9c]
- Updated dependencies [4846e9c]
    - @khanacademy/wonder-blocks-tokens@5.2.0
    - @khanacademy/wonder-blocks-button@7.1.5
    - @khanacademy/wonder-blocks-icon-button@8.0.0
    - @khanacademy/wonder-blocks-link@8.0.3

## 4.1.5

### Patch Changes

- Updated dependencies [61f7837]
- Updated dependencies [86e1901]
- Updated dependencies [3cacbe7]
- Updated dependencies [4887c59]
    - @khanacademy/wonder-blocks-icon-button@7.0.0

## 4.1.4

### Patch Changes

- 1d7be37: Use pnpm catalog to pin dependency versions across packages
- Updated dependencies [999101f]
- Updated dependencies [1d7be37]
- Updated dependencies [999101f]
    - @khanacademy/wonder-blocks-icon-button@6.1.4
    - @khanacademy/wonder-blocks-typography@3.1.3
    - @khanacademy/wonder-blocks-button@7.1.4
    - @khanacademy/wonder-blocks-core@12.2.1
    - @khanacademy/wonder-blocks-icon@5.1.3
    - @khanacademy/wonder-blocks-link@8.0.2
    - @khanacademy/wonder-blocks-tokens@5.1.1

## 4.1.3

### Patch Changes

- Updated dependencies [507cf2f]
    - @khanacademy/wonder-blocks-tokens@5.1.0
    - @khanacademy/wonder-blocks-button@7.1.3
    - @khanacademy/wonder-blocks-icon-button@6.1.3
    - @khanacademy/wonder-blocks-link@8.0.1

## 4.1.2

### Patch Changes

- 762f749: Remove `kind="primary"` from Link instance"
- 5bd2a95: Internal `Link` refactor to use `semanticColor` tokens intead of `color`. Also moved the link colors to an object to prepare this for an upcoming theme integration"
- Updated dependencies [ed26d66]
- Updated dependencies [5655b9f]
- Updated dependencies [5655b9f]
- Updated dependencies [8f53293]
- Updated dependencies [beb09cd]
- Updated dependencies [5bd2a95]
- Updated dependencies [762f749]
- Updated dependencies [051f0f8]
- Updated dependencies [b6d77dc]
- Updated dependencies [e1b78db]
- Updated dependencies [8f53293]
- Updated dependencies [051f0f8]
- Updated dependencies [ca57826]
    - @khanacademy/wonder-blocks-core@12.2.0
    - @khanacademy/wonder-blocks-tokens@5.0.0
    - @khanacademy/wonder-blocks-icon-button@6.1.2
    - @khanacademy/wonder-blocks-button@7.1.2
    - @khanacademy/wonder-blocks-link@8.0.0
    - @khanacademy/wonder-blocks-icon@5.1.2
    - @khanacademy/wonder-blocks-typography@3.1.2

## 4.1.1

### Patch Changes

- ee8d95a: Rollback rollup version from v4 to v2 to prevent an issue with CJS builds in unit tests
- Updated dependencies [ee8d95a]
    - @khanacademy/wonder-blocks-button@7.1.1
    - @khanacademy/wonder-blocks-core@12.1.1
    - @khanacademy/wonder-blocks-icon@5.1.1
    - @khanacademy/wonder-blocks-icon-button@6.1.1
    - @khanacademy/wonder-blocks-link@7.1.1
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
    - @khanacademy/wonder-blocks-icon-button@6.1.0
    - @khanacademy/wonder-blocks-button@7.1.0
    - @khanacademy/wonder-blocks-core@12.1.0
    - @khanacademy/wonder-blocks-icon@5.1.0
    - @khanacademy/wonder-blocks-link@7.1.0
    - @khanacademy/wonder-blocks-typography@3.1.0
    - @khanacademy/wonder-blocks-tokens@4.2.0

## 4.0.9

### Patch Changes

- Updated dependencies [0199324d]
    - @khanacademy/wonder-blocks-core@12.0.0
    - @khanacademy/wonder-blocks-button@7.0.8
    - @khanacademy/wonder-blocks-icon-button@6.0.9
    - @khanacademy/wonder-blocks-link@7.0.8
    - @khanacademy/wonder-blocks-icon@5.0.6
    - @khanacademy/wonder-blocks-typography@3.0.6

## 4.0.8

### Patch Changes

- 7057fa7c: Replace `color` with `semanticColor` tokens
- Updated dependencies [c1f420ad]
    - @khanacademy/wonder-blocks-icon-button@6.0.8

## 4.0.7

### Patch Changes

- Updated dependencies [8cfaeab0]
- Updated dependencies [c089d35d]
- Updated dependencies [c162abb4]
    - @khanacademy/wonder-blocks-tokens@4.1.0
    - @khanacademy/wonder-blocks-button@7.0.7
    - @khanacademy/wonder-blocks-icon-button@6.0.7
    - @khanacademy/wonder-blocks-link@7.0.7

## 4.0.6

### Patch Changes

- Updated dependencies [0de25cd8]
    - @khanacademy/wonder-blocks-tokens@4.0.0
    - @khanacademy/wonder-blocks-button@7.0.6
    - @khanacademy/wonder-blocks-icon-button@6.0.6
    - @khanacademy/wonder-blocks-link@7.0.6

## 4.0.5

### Patch Changes

- Updated dependencies [0cffa81f]
- Updated dependencies [7516b239]
    - @khanacademy/wonder-blocks-button@7.0.5
    - @khanacademy/wonder-blocks-core@11.1.0
    - @khanacademy/wonder-blocks-icon@5.0.5
    - @khanacademy/wonder-blocks-icon-button@6.0.5
    - @khanacademy/wonder-blocks-link@7.0.5
    - @khanacademy/wonder-blocks-typography@3.0.5

## 4.0.4

### Patch Changes

- 11a0f5c6: No functional changes. Adding prepublishOnly script.
- Updated dependencies [11a0f5c6]
    - @khanacademy/wonder-blocks-icon-button@6.0.4
    - @khanacademy/wonder-blocks-typography@3.0.4
    - @khanacademy/wonder-blocks-button@7.0.4
    - @khanacademy/wonder-blocks-tokens@3.0.1
    - @khanacademy/wonder-blocks-core@11.0.1
    - @khanacademy/wonder-blocks-icon@5.0.4
    - @khanacademy/wonder-blocks-link@7.0.4

## 4.0.3

### Patch Changes

- Updated dependencies [d23c9c5f]
    - @khanacademy/wonder-blocks-core@11.0.0
    - @khanacademy/wonder-blocks-button@7.0.3
    - @khanacademy/wonder-blocks-icon@5.0.3
    - @khanacademy/wonder-blocks-icon-button@6.0.3
    - @khanacademy/wonder-blocks-link@7.0.3
    - @khanacademy/wonder-blocks-typography@3.0.3

## 4.0.2

### Patch Changes

- Updated dependencies [b6009b77]
- Updated dependencies [897686bc]
- Updated dependencies [56d961f1]
    - @khanacademy/wonder-blocks-core@10.0.0
    - @khanacademy/wonder-blocks-button@7.0.2
    - @khanacademy/wonder-blocks-icon@5.0.2
    - @khanacademy/wonder-blocks-icon-button@6.0.2
    - @khanacademy/wonder-blocks-link@7.0.2
    - @khanacademy/wonder-blocks-typography@3.0.2

## 4.0.1

### Patch Changes

- Updated dependencies [f4abd572]
- Updated dependencies [0955be7e]
    - @khanacademy/wonder-blocks-core@9.0.0
    - @khanacademy/wonder-blocks-icon-button@6.0.1
    - @khanacademy/wonder-blocks-button@7.0.1
    - @khanacademy/wonder-blocks-icon@5.0.1
    - @khanacademy/wonder-blocks-link@7.0.1
    - @khanacademy/wonder-blocks-typography@3.0.1

## 4.0.0

### Major Changes

- e6abdd17: Upgrade to React 18

### Patch Changes

- Updated dependencies [e6abdd17]
    - @khanacademy/wonder-blocks-core@8.0.0
    - @khanacademy/wonder-blocks-button@7.0.0
    - @khanacademy/wonder-blocks-icon@5.0.0
    - @khanacademy/wonder-blocks-icon-button@6.0.0
    - @khanacademy/wonder-blocks-link@7.0.0
    - @khanacademy/wonder-blocks-tokens@3.0.0
    - @khanacademy/wonder-blocks-typography@3.0.0

## 3.1.14

### Patch Changes

- Updated dependencies [c1110599]
    - @khanacademy/wonder-blocks-icon@4.2.0
    - @khanacademy/wonder-blocks-button@6.3.12
    - @khanacademy/wonder-blocks-icon-button@5.6.2
    - @khanacademy/wonder-blocks-link@6.1.10

## 3.1.13

### Patch Changes

- Updated dependencies [6999fd39]
    - @khanacademy/wonder-blocks-tokens@2.1.0
    - @khanacademy/wonder-blocks-button@6.3.11
    - @khanacademy/wonder-blocks-icon-button@5.6.1
    - @khanacademy/wonder-blocks-link@6.1.9

## 3.1.12

### Patch Changes

- Updated dependencies [75da0046]
    - @khanacademy/wonder-blocks-icon-button@5.6.0

## 3.1.11

### Patch Changes

- Updated dependencies [3463bde3]
    - @khanacademy/wonder-blocks-icon-button@5.5.0

## 3.1.10

### Patch Changes

- 02a1b298: Make sure we don't package tsconfig and tsbuildinfo files
- Updated dependencies [02a1b298]
    - @khanacademy/wonder-blocks-button@6.3.10
    - @khanacademy/wonder-blocks-core@7.0.1
    - @khanacademy/wonder-blocks-icon@4.1.5
    - @khanacademy/wonder-blocks-icon-button@5.4.1
    - @khanacademy/wonder-blocks-link@6.1.8
    - @khanacademy/wonder-blocks-tokens@2.0.1
    - @khanacademy/wonder-blocks-typography@2.1.16

## 3.1.9

### Patch Changes

- Updated dependencies [ea506e85]
    - @khanacademy/wonder-blocks-icon-button@5.4.0

## 3.1.8

### Patch Changes

- Updated dependencies [07f7f407]
    - @khanacademy/wonder-blocks-core@7.0.0
    - @khanacademy/wonder-blocks-button@6.3.9
    - @khanacademy/wonder-blocks-icon@4.1.4
    - @khanacademy/wonder-blocks-icon-button@5.3.5
    - @khanacademy/wonder-blocks-link@6.1.7
    - @khanacademy/wonder-blocks-typography@2.1.15

## 3.1.7

### Patch Changes

- Updated dependencies [efa99094]
    - @khanacademy/wonder-blocks-button@6.3.8

## 3.1.6

### Patch Changes

- Updated dependencies [f17dc1ee]
- Updated dependencies [991eb43f]
- Updated dependencies [f17dc1ee]
- Updated dependencies [4d346dc8]
    - @khanacademy/wonder-blocks-tokens@2.0.0
    - @khanacademy/wonder-blocks-link@6.1.6
    - @khanacademy/wonder-blocks-button@6.3.7
    - @khanacademy/wonder-blocks-icon-button@5.3.4

## 3.1.5

### Patch Changes

- 559e82d5: Update to build tooling, generating smaller output
- Updated dependencies [559e82d5]
    - @khanacademy/wonder-blocks-button@6.3.6
    - @khanacademy/wonder-blocks-core@6.4.3
    - @khanacademy/wonder-blocks-icon@4.1.3
    - @khanacademy/wonder-blocks-icon-button@5.3.3
    - @khanacademy/wonder-blocks-link@6.1.5
    - @khanacademy/wonder-blocks-tokens@1.3.1
    - @khanacademy/wonder-blocks-typography@2.1.14

## 3.1.4

### Patch Changes

- Updated dependencies [eab37b8b]
    - @khanacademy/wonder-blocks-core@6.4.2
    - @khanacademy/wonder-blocks-button@6.3.5
    - @khanacademy/wonder-blocks-icon@4.1.2
    - @khanacademy/wonder-blocks-icon-button@5.3.2
    - @khanacademy/wonder-blocks-link@6.1.4
    - @khanacademy/wonder-blocks-typography@2.1.13

## 3.1.3

### Patch Changes

- a44e87b6: Banner: Fix styling issue where buttons are cropped when used as a custom action
- Updated dependencies [04a25ff7]
    - @khanacademy/wonder-blocks-button@6.3.4

## 3.1.2

### Patch Changes

- @khanacademy/wonder-blocks-button@6.3.3
- @khanacademy/wonder-blocks-icon-button@5.3.1
- @khanacademy/wonder-blocks-link@6.1.3

## 3.1.1

### Patch Changes

- Updated dependencies [16e1635a]
    - @khanacademy/wonder-blocks-icon-button@5.3.0

## 3.1.0

### Minor Changes

- 9eecfc56: Adds optional `icon` prop for the `Banner` component. An icon asset (either imported from Phosphor or a imported custom icon) can be used. If not provided, default icons are used to represent the `kind` prop.

## 3.0.43

### Patch Changes

- Updated dependencies [5dfac06e]
    - @khanacademy/wonder-blocks-core@6.4.1
    - @khanacademy/wonder-blocks-button@6.3.2
    - @khanacademy/wonder-blocks-icon@4.1.1
    - @khanacademy/wonder-blocks-icon-button@5.2.2
    - @khanacademy/wonder-blocks-link@6.1.2
    - @khanacademy/wonder-blocks-typography@2.1.12

## 3.0.42

### Patch Changes

- Updated dependencies [9bfeead9]
    - @khanacademy/wonder-blocks-tokens@1.3.0
    - @khanacademy/wonder-blocks-button@6.3.1
    - @khanacademy/wonder-blocks-icon-button@5.2.1
    - @khanacademy/wonder-blocks-link@6.1.1

## 3.0.41

### Patch Changes

- Updated dependencies [58075352]
    - @khanacademy/wonder-blocks-icon-button@5.2.0
    - @khanacademy/wonder-blocks-button@6.3.0
    - @khanacademy/wonder-blocks-core@6.4.0
    - @khanacademy/wonder-blocks-icon@4.1.0
    - @khanacademy/wonder-blocks-link@6.1.0
    - @khanacademy/wonder-blocks-typography@2.1.11

## 3.0.40

### Patch Changes

- Updated dependencies [874081aa]
- Updated dependencies [874081aa]
- Updated dependencies [a9bf603a]
    - @khanacademy/wonder-blocks-tokens@1.2.0
    - @khanacademy/wonder-blocks-link@6.0.11
    - @khanacademy/wonder-blocks-button@6.2.11
    - @khanacademy/wonder-blocks-icon-button@5.1.14

## 3.0.39

### Patch Changes

- @khanacademy/wonder-blocks-button@6.2.10
- @khanacademy/wonder-blocks-icon-button@5.1.13
- @khanacademy/wonder-blocks-link@6.0.10

## 3.0.38

### Patch Changes

- Updated dependencies [4cfb4977]
    - @khanacademy/wonder-blocks-tokens@1.1.0
    - @khanacademy/wonder-blocks-button@6.2.9
    - @khanacademy/wonder-blocks-icon-button@5.1.12
    - @khanacademy/wonder-blocks-link@6.0.9

## 3.0.37

### Patch Changes

- @khanacademy/wonder-blocks-button@6.2.8
- @khanacademy/wonder-blocks-icon-button@5.1.11
- @khanacademy/wonder-blocks-link@6.0.8

## 3.0.36

### Patch Changes

- Updated dependencies [e83f8991]
    - @khanacademy/wonder-blocks-tokens@1.0.0
    - @khanacademy/wonder-blocks-button@6.2.7
    - @khanacademy/wonder-blocks-icon-button@5.1.10
    - @khanacademy/wonder-blocks-link@6.0.7

## 3.0.35

### Patch Changes

- 60aba5b8: Update internal spacing references (from wb-spacing to wb-tokens)
- 7c51f377: Migrate wb-color imports to use tokens.color
- Updated dependencies [60aba5b8]
- Updated dependencies [7cd7f6cc]
- Updated dependencies [7c51f377]
- Updated dependencies [7cd7f6cc]
- Updated dependencies [7c51f377]
    - @khanacademy/wonder-blocks-button@6.2.6
    - @khanacademy/wonder-blocks-link@6.0.6
    - @khanacademy/wonder-blocks-tokens@0.2.0
    - @khanacademy/wonder-blocks-icon-button@5.1.9

## 3.0.34

### Patch Changes

- @khanacademy/wonder-blocks-icon-button@5.1.8

## 3.0.33

### Patch Changes

- 23ab9f8c: Added `role="img"` docs to PhosphorIcon. Fixed a11y issue to banners by adding the img role to the icons in each banner"
- Updated dependencies [23ab9f8c]
- Updated dependencies [6df21f71]
    - @khanacademy/wonder-blocks-icon@4.0.1
    - @khanacademy/wonder-blocks-core@6.3.1
    - @khanacademy/wonder-blocks-button@6.2.5
    - @khanacademy/wonder-blocks-icon-button@5.1.7
    - @khanacademy/wonder-blocks-link@6.0.5
    - @khanacademy/wonder-blocks-typography@2.1.10

## 3.0.32

### Patch Changes

- Updated dependencies [9092363d]
    - @khanacademy/wonder-blocks-icon-button@5.1.6

## 3.0.31

### Patch Changes

- Updated dependencies [171e3b01]
    - @khanacademy/wonder-blocks-icon@4.0.0
    - @khanacademy/wonder-blocks-button@6.2.4
    - @khanacademy/wonder-blocks-icon-button@5.1.5
    - @khanacademy/wonder-blocks-link@6.0.4

## 3.0.30

### Patch Changes

- 96f675d2: Modified Banner props to accept any icon weight in its type
- Updated dependencies [96f675d2]
    - @khanacademy/wonder-blocks-icon@3.0.0
    - @khanacademy/wonder-blocks-button@6.2.3
    - @khanacademy/wonder-blocks-icon-button@5.1.4
    - @khanacademy/wonder-blocks-link@6.0.3

## 3.0.29

### Patch Changes

- Updated dependencies [01593e2b]
    - @khanacademy/wonder-blocks-button@6.2.2
    - @khanacademy/wonder-blocks-icon-button@5.1.3

## 3.0.28

### Patch Changes

- @khanacademy/wonder-blocks-button@6.2.1
- @khanacademy/wonder-blocks-icon-button@5.1.2
- @khanacademy/wonder-blocks-link@6.0.2

## 3.0.27

### Patch Changes

- Updated dependencies [a70a929b]
    - @khanacademy/wonder-blocks-button@6.2.0
    - @khanacademy/wonder-blocks-icon-button@5.1.1
    - @khanacademy/wonder-blocks-link@6.0.1

## 3.0.26

### Patch Changes

- Updated dependencies [d73f6988]
    - @khanacademy/wonder-blocks-button@6.1.0

## 3.0.25

### Patch Changes

- Updated dependencies [ae97aeb6]
- Updated dependencies [22ccc5a9]
- Updated dependencies [3f854fe8]
- Updated dependencies [d65b6000]
- Updated dependencies [0d875501]
    - @khanacademy/wonder-blocks-icon-button@5.1.0
    - @khanacademy/wonder-blocks-button@6.0.1
    - @khanacademy/wonder-blocks-link@6.0.0

## 3.0.24

### Patch Changes

- 9489dde8: Add PhosphorIcon support to Banners
- Updated dependencies [7055ca94]
- Updated dependencies [f620da39]
    - @khanacademy/wonder-blocks-core@6.3.0
    - @khanacademy/wonder-blocks-button@6.0.0
    - @khanacademy/wonder-blocks-icon@2.2.1
    - @khanacademy/wonder-blocks-icon-button@5.0.1
    - @khanacademy/wonder-blocks-link@5.0.10
    - @khanacademy/wonder-blocks-typography@2.1.9

## 3.0.23

### Patch Changes

- Updated dependencies [473ecfa4]
    - @khanacademy/wonder-blocks-button@5.0.0

## 3.0.22

### Patch Changes

- cc6b1950: Switch internal `IconButton` instances to use phosphor.
- Updated dependencies [cc6b1950]
    - @khanacademy/wonder-blocks-icon-button@5.0.0

## 3.0.21

### Patch Changes

- Updated dependencies [ea0e7c02]
    - @khanacademy/wonder-blocks-icon@2.2.0
    - @khanacademy/wonder-blocks-button@4.2.5
    - @khanacademy/wonder-blocks-icon-button@4.2.2
    - @khanacademy/wonder-blocks-link@5.0.9

## 3.0.20

### Patch Changes

- Updated dependencies [48d3c7e9]
    - @khanacademy/wonder-blocks-color@3.0.0
    - @khanacademy/wonder-blocks-button@4.2.4
    - @khanacademy/wonder-blocks-icon-button@4.2.1
    - @khanacademy/wonder-blocks-link@5.0.8

## 3.0.19

### Patch Changes

- Updated dependencies [fb704043]
    - @khanacademy/wonder-blocks-icon-button@4.2.0
    - @khanacademy/wonder-blocks-button@4.2.3
    - @khanacademy/wonder-blocks-link@5.0.7

## 3.0.18

### Patch Changes

- Updated dependencies [1644f651]
    - @khanacademy/wonder-blocks-button@4.2.2

## 3.0.17

### Patch Changes

- Updated dependencies [a194f5e2]
    - @khanacademy/wonder-blocks-button@4.2.1

## 3.0.16

### Patch Changes

- Updated dependencies [5725703a]
    - @khanacademy/wonder-blocks-button@4.2.0

## 3.0.15

### Patch Changes

- Updated dependencies [4b97b9a2]
    - @khanacademy/wonder-blocks-core@6.2.0
    - @khanacademy/wonder-blocks-button@4.1.9
    - @khanacademy/wonder-blocks-icon@2.1.6
    - @khanacademy/wonder-blocks-icon-button@4.1.9
    - @khanacademy/wonder-blocks-link@5.0.6
    - @khanacademy/wonder-blocks-typography@2.1.8

## 3.0.14

### Patch Changes

- Updated dependencies [2871f0a9]
    - @khanacademy/wonder-blocks-core@6.1.1
    - @khanacademy/wonder-blocks-button@4.1.8
    - @khanacademy/wonder-blocks-icon@2.1.5
    - @khanacademy/wonder-blocks-icon-button@4.1.8
    - @khanacademy/wonder-blocks-link@5.0.5
    - @khanacademy/wonder-blocks-typography@2.1.7

## 3.0.13

### Patch Changes

- Updated dependencies [efb59c29]
- Updated dependencies [8bc40ed2]
    - @khanacademy/wonder-blocks-core@6.1.0
    - @khanacademy/wonder-blocks-button@4.1.7
    - @khanacademy/wonder-blocks-icon@2.1.4
    - @khanacademy/wonder-blocks-icon-button@4.1.7
    - @khanacademy/wonder-blocks-link@5.0.4
    - @khanacademy/wonder-blocks-typography@2.1.6

## 3.0.12

### Patch Changes

- Updated dependencies [f19da46e]
    - @khanacademy/wonder-blocks-core@6.0.2
    - @khanacademy/wonder-blocks-button@4.1.6
    - @khanacademy/wonder-blocks-icon@2.1.3
    - @khanacademy/wonder-blocks-icon-button@4.1.6
    - @khanacademy/wonder-blocks-link@5.0.3
    - @khanacademy/wonder-blocks-typography@2.1.5

## 3.0.11

### Patch Changes

- Updated dependencies [1920feb8]
    - @khanacademy/wonder-blocks-core@6.0.1
    - @khanacademy/wonder-blocks-button@4.1.5
    - @khanacademy/wonder-blocks-icon-button@4.1.5
    - @khanacademy/wonder-blocks-link@5.0.2
    - @khanacademy/wonder-blocks-icon@2.1.2
    - @khanacademy/wonder-blocks-typography@2.1.4

## 3.0.10

### Patch Changes

- @khanacademy/wonder-blocks-button@4.1.4
- @khanacademy/wonder-blocks-icon-button@4.1.4
- @khanacademy/wonder-blocks-link@5.0.1

## 3.0.9

### Patch Changes

- Updated dependencies [674a1e5c]
- Updated dependencies [674a1e5c]
- Updated dependencies [674a1e5c]
    - @khanacademy/wonder-blocks-core@6.0.0
    - @khanacademy/wonder-blocks-link@5.0.0
    - @khanacademy/wonder-blocks-button@4.1.3
    - @khanacademy/wonder-blocks-icon-button@4.1.3
    - @khanacademy/wonder-blocks-icon@2.1.1
    - @khanacademy/wonder-blocks-typography@2.1.3

## 3.0.8

### Patch Changes

- Updated dependencies [ec6a33a4]
- Updated dependencies [1344436f]
    - @khanacademy/wonder-blocks-icon@2.1.0
    - @khanacademy/wonder-blocks-link@4.4.0
    - @khanacademy/wonder-blocks-core@5.4.0
    - @khanacademy/wonder-blocks-button@4.1.2
    - @khanacademy/wonder-blocks-icon-button@4.1.2
    - @khanacademy/wonder-blocks-typography@2.1.2

## 3.0.7

### Patch Changes

- Updated dependencies [9f3752d4]
    - @khanacademy/wonder-blocks-icon-button@4.1.1
    - @khanacademy/wonder-blocks-typography@2.1.1
    - @khanacademy/wonder-blocks-button@4.1.1
    - @khanacademy/wonder-blocks-core@5.3.1
    - @khanacademy/wonder-blocks-link@4.3.1
    - @khanacademy/wonder-blocks-icon@2.0.15

## 3.0.6

### Patch Changes

- Updated dependencies [0423a440]
- Updated dependencies [c37b99aa]
- Updated dependencies [afd5a801]
- Updated dependencies [c31cdaac]
- Updated dependencies [0992ff2b]
- Updated dependencies [13c48aa0]
- Updated dependencies [cade62f3]
- Updated dependencies [c4cef3e6]
- Updated dependencies [4c900085]
    - @khanacademy/wonder-blocks-typography@2.1.0
    - @khanacademy/wonder-blocks-core@5.3.0
    - @khanacademy/wonder-blocks-link@4.3.0
    - @khanacademy/wonder-blocks-icon-button@4.1.0
    - @khanacademy/wonder-blocks-button@4.1.0
    - @khanacademy/wonder-blocks-icon@2.0.14

## 3.0.5

### Patch Changes

- 6b0a6b6f: Fix the banner text overflow so that long text line wraps

## 3.0.4

### Patch Changes

- Updated dependencies [e0265198]
- Updated dependencies [b88a4959]
- Updated dependencies [0f21caaa]
    - @khanacademy/wonder-blocks-button@4.0.14
    - @khanacademy/wonder-blocks-link@4.2.8
    - @khanacademy/wonder-blocks-icon-button@4.0.14

## 3.0.3

### Patch Changes

- Updated dependencies [d4c412b5]
    - @khanacademy/wonder-blocks-core@5.2.3
    - @khanacademy/wonder-blocks-button@4.0.13
    - @khanacademy/wonder-blocks-icon@2.0.13
    - @khanacademy/wonder-blocks-icon-button@4.0.13
    - @khanacademy/wonder-blocks-link@4.2.7
    - @khanacademy/wonder-blocks-typography@2.0.13

## 3.0.2

### Patch Changes

- Updated dependencies [3446b69a]
- Updated dependencies [64a188e3]
    - @khanacademy/wonder-blocks-button@4.0.12
    - @khanacademy/wonder-blocks-core@5.2.2
    - @khanacademy/wonder-blocks-icon@2.0.12
    - @khanacademy/wonder-blocks-icon-button@4.0.12
    - @khanacademy/wonder-blocks-link@4.2.6
    - @khanacademy/wonder-blocks-typography@2.0.12

## 3.0.1

### Patch Changes

- Updated dependencies [5a1ea891]
- Updated dependencies [df9a10aa]
    - @khanacademy/wonder-blocks-core@5.2.1
    - @khanacademy/wonder-blocks-button@4.0.11
    - @khanacademy/wonder-blocks-icon@2.0.11
    - @khanacademy/wonder-blocks-icon-button@4.0.11
    - @khanacademy/wonder-blocks-link@4.2.5
    - @khanacademy/wonder-blocks-typography@2.0.11

## 3.0.0

### Major Changes

- fa70c895: Update ActionTrigger types so that all of them have a .type property

### Patch Changes

- fa70c895: Remove all TypeScript error suppressions on JSX attributes
- Updated dependencies [fa70c895]
- Updated dependencies [19ab0408]
- Updated dependencies [fa70c895]
    - @khanacademy/wonder-blocks-core@5.2.0
    - @khanacademy/wonder-blocks-link@4.2.4
    - @khanacademy/wonder-blocks-button@4.0.10
    - @khanacademy/wonder-blocks-icon@2.0.10
    - @khanacademy/wonder-blocks-icon-button@4.0.10
    - @khanacademy/wonder-blocks-typography@2.0.10

## 2.0.13

### Patch Changes

- Updated dependencies [7e30a174]
    - @khanacademy/wonder-blocks-link@4.2.3

## 2.0.12

### Patch Changes

- Updated dependencies [cf4aca8d]
    - @khanacademy/wonder-blocks-link@4.2.2

## 2.0.11

### Patch Changes

- Updated dependencies [6a026e35]
    - @khanacademy/wonder-blocks-link@4.2.1

## 2.0.10

### Patch Changes

- Updated dependencies [3686db61]
- Updated dependencies [ef08a547]
    - @khanacademy/wonder-blocks-link@4.2.0

## 2.0.9

### Patch Changes

- a6164ed0: Don't use React.FC<> for functional components
- Updated dependencies [ba1a0362]
- Updated dependencies [b1ea80f0]
- Updated dependencies [3c400719]
- Updated dependencies [a6164ed0]
    - @khanacademy/wonder-blocks-link@4.1.0
    - @khanacademy/wonder-blocks-core@5.1.0
    - @khanacademy/wonder-blocks-button@4.0.9
    - @khanacademy/wonder-blocks-icon@2.0.9
    - @khanacademy/wonder-blocks-icon-button@4.0.9
    - @khanacademy/wonder-blocks-typography@2.0.9

## 2.0.8

### Patch Changes

- @khanacademy/wonder-blocks-button@4.0.8
- @khanacademy/wonder-blocks-icon@2.0.8
- @khanacademy/wonder-blocks-icon-button@4.0.8
- @khanacademy/wonder-blocks-link@4.0.8
- @khanacademy/wonder-blocks-typography@2.0.8

## 2.0.7

### Patch Changes

- @khanacademy/wonder-blocks-button@4.0.7
- @khanacademy/wonder-blocks-icon@2.0.7
- @khanacademy/wonder-blocks-icon-button@4.0.7
- @khanacademy/wonder-blocks-link@4.0.7
- @khanacademy/wonder-blocks-typography@2.0.7

## 2.0.6

### Patch Changes

- c20f48f3: Don't transpile classes when building bundles
- Updated dependencies [c20f48f3]
    - @khanacademy/wonder-blocks-button@4.0.6
    - @khanacademy/wonder-blocks-core@5.0.4
    - @khanacademy/wonder-blocks-icon@2.0.6
    - @khanacademy/wonder-blocks-icon-button@4.0.6
    - @khanacademy/wonder-blocks-link@4.0.6
    - @khanacademy/wonder-blocks-typography@2.0.6

## 2.0.5

### Patch Changes

- @khanacademy/wonder-blocks-button@4.0.5
- @khanacademy/wonder-blocks-icon@2.0.5
- @khanacademy/wonder-blocks-icon-button@4.0.5
- @khanacademy/wonder-blocks-link@4.0.5
- @khanacademy/wonder-blocks-typography@2.0.5

## 2.0.4

### Patch Changes

- @khanacademy/wonder-blocks-button@4.0.4
- @khanacademy/wonder-blocks-icon@2.0.4
- @khanacademy/wonder-blocks-icon-button@4.0.4
- @khanacademy/wonder-blocks-link@4.0.4
- @khanacademy/wonder-blocks-typography@2.0.4

## 2.0.3

### Patch Changes

- Updated dependencies [b281e2eb]
    - @khanacademy/wonder-blocks-core@5.0.3
    - @khanacademy/wonder-blocks-button@4.0.3
    - @khanacademy/wonder-blocks-icon@2.0.3
    - @khanacademy/wonder-blocks-icon-button@4.0.3
    - @khanacademy/wonder-blocks-link@4.0.3
    - @khanacademy/wonder-blocks-typography@2.0.3

## 2.0.2

### Patch Changes

- Updated dependencies [21ce20c7]
    - @khanacademy/wonder-blocks-core@5.0.2
    - @khanacademy/wonder-blocks-button@4.0.2
    - @khanacademy/wonder-blocks-icon@2.0.2
    - @khanacademy/wonder-blocks-icon-button@4.0.2
    - @khanacademy/wonder-blocks-link@4.0.2
    - @khanacademy/wonder-blocks-typography@2.0.2

## 2.0.1

### Patch Changes

- d4c2b18c: Fix a variety of issues with Flow types generated by flowgen
- Updated dependencies [ccb6fe00]
- Updated dependencies [d4c2b18c]
    - @khanacademy/wonder-blocks-button@4.0.1
    - @khanacademy/wonder-blocks-core@5.0.1
    - @khanacademy/wonder-blocks-icon@2.0.1
    - @khanacademy/wonder-blocks-icon-button@4.0.1
    - @khanacademy/wonder-blocks-link@4.0.1
    - @khanacademy/wonder-blocks-typography@2.0.1
    - @khanacademy/wonder-blocks-color@2.0.1
    - @khanacademy/wonder-blocks-spacing@4.0.1

## 2.0.0

### Major Changes

- 1ca4d7e3: Fix minor issue with generate Flow types (this is a major bump b/c I forgot to do one after doing the TS conversion)

### Patch Changes

- Updated dependencies [1ca4d7e3]
    - @khanacademy/wonder-blocks-button@4.0.0
    - @khanacademy/wonder-blocks-color@2.0.0
    - @khanacademy/wonder-blocks-core@5.0.0
    - @khanacademy/wonder-blocks-icon@2.0.0
    - @khanacademy/wonder-blocks-icon-button@4.0.0
    - @khanacademy/wonder-blocks-link@4.0.0
    - @khanacademy/wonder-blocks-spacing@4.0.0
    - @khanacademy/wonder-blocks-typography@2.0.0

## 1.2.10

### Patch Changes

- b5ba5568: Ensure that flow lib defs use React.ElementConfig<> isntead of JSX.LibraryManagedAttributes<>
- Updated dependencies [b5ba5568]
    - @khanacademy/wonder-blocks-button@3.0.17
    - @khanacademy/wonder-blocks-color@1.2.3
    - @khanacademy/wonder-blocks-core@4.9.1
    - @khanacademy/wonder-blocks-icon@1.2.40
    - @khanacademy/wonder-blocks-icon-button@3.4.24
    - @khanacademy/wonder-blocks-link@3.9.4
    - @khanacademy/wonder-blocks-spacing@3.0.7
    - @khanacademy/wonder-blocks-typography@1.1.41

## 1.2.9

### Patch Changes

- Updated dependencies [779b031d]
- Updated dependencies [2c0ad5ca]
    - @khanacademy/wonder-blocks-core@4.9.0
    - @khanacademy/wonder-blocks-link@3.9.3
    - @khanacademy/wonder-blocks-button@3.0.16
    - @khanacademy/wonder-blocks-icon@1.2.39
    - @khanacademy/wonder-blocks-icon-button@3.4.23
    - @khanacademy/wonder-blocks-typography@1.1.40

## 1.2.8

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
    - @khanacademy/wonder-blocks-button@3.0.15
    - @khanacademy/wonder-blocks-color@1.2.2
    - @khanacademy/wonder-blocks-core@4.8.0
    - @khanacademy/wonder-blocks-icon@1.2.38
    - @khanacademy/wonder-blocks-icon-button@3.4.22
    - @khanacademy/wonder-blocks-link@3.9.2
    - @khanacademy/wonder-blocks-spacing@3.0.6
    - @khanacademy/wonder-blocks-typography@1.1.39

## 1.2.7

### Patch Changes

- 91cb727c: Remove file extensions from imports
- 91cb727c: Replace .defaultProps on functional component with corresponding defaults when destructuring props
- Updated dependencies [91cb727c]
- Updated dependencies [91cb727c]
- Updated dependencies [91cb727c]
- Updated dependencies [91cb727c]
    - @khanacademy/wonder-blocks-icon@1.2.37
    - @khanacademy/wonder-blocks-button@3.0.14
    - @khanacademy/wonder-blocks-color@1.2.1
    - @khanacademy/wonder-blocks-core@4.7.0
    - @khanacademy/wonder-blocks-icon-button@3.4.21
    - @khanacademy/wonder-blocks-link@3.9.1
    - @khanacademy/wonder-blocks-typography@1.1.38

## 1.2.6

### Patch Changes

- Updated dependencies [1a5624d4]
- Updated dependencies [48aceaad]
- Updated dependencies [4fa99654]
    - @khanacademy/wonder-blocks-icon@1.2.36
    - @khanacademy/wonder-blocks-link@3.9.0
    - @khanacademy/wonder-blocks-button@3.0.13
    - @khanacademy/wonder-blocks-icon-button@3.4.20

## 1.2.5

### Patch Changes

- Updated dependencies [496119f2]
    - @khanacademy/wonder-blocks-core@4.6.2
    - @khanacademy/wonder-blocks-button@3.0.12
    - @khanacademy/wonder-blocks-icon@1.2.35
    - @khanacademy/wonder-blocks-icon-button@3.4.19
    - @khanacademy/wonder-blocks-link@3.8.17
    - @khanacademy/wonder-blocks-typography@1.1.37

## 1.2.4

### Patch Changes

- @khanacademy/wonder-blocks-button@3.0.11
- @khanacademy/wonder-blocks-core@4.6.1
- @khanacademy/wonder-blocks-icon@1.2.34
- @khanacademy/wonder-blocks-icon-button@3.4.18
- @khanacademy/wonder-blocks-link@3.8.16
- @khanacademy/wonder-blocks-typography@1.1.36

## 1.2.3

### Patch Changes

- Updated dependencies [b561425a]
- Updated dependencies [a566e232]
- Updated dependencies [d2b21a6e]
    - @khanacademy/wonder-blocks-core@4.6.0
    - @khanacademy/wonder-blocks-button@3.0.10
    - @khanacademy/wonder-blocks-icon@1.2.33
    - @khanacademy/wonder-blocks-icon-button@3.4.17
    - @khanacademy/wonder-blocks-link@3.8.15
    - @khanacademy/wonder-blocks-typography@1.1.35

## 1.2.2

### Patch Changes

- @khanacademy/wonder-blocks-button@3.0.9
- @khanacademy/wonder-blocks-icon-button@3.4.16
- @khanacademy/wonder-blocks-link@3.8.14

## 1.2.1

### Patch Changes

- Updated dependencies [8e3d9439]
    - @khanacademy/wonder-blocks-button@3.0.8

## 1.2.0

### Minor Changes

- b9b24953: Allow for custom actions in Banner

## 1.1.1

### Patch Changes

- Updated dependencies [ceb111df]
    - @khanacademy/wonder-blocks-button@3.0.7
    - @khanacademy/wonder-blocks-icon-button@3.4.15
    - @khanacademy/wonder-blocks-link@3.8.13

## 1.1.0

### Minor Changes

- 87572f0a: Add ariaLabel prop

### Patch Changes

- 150021e2: Fix border
- d3da219c: Add dependency to WB link

## 1.0.1

### Patch Changes

- Updated dependencies [175a2dd2]
    - @khanacademy/wonder-blocks-core@4.5.0
    - @khanacademy/wonder-blocks-button@3.0.6
    - @khanacademy/wonder-blocks-icon@1.2.32
    - @khanacademy/wonder-blocks-icon-button@3.4.14
    - @khanacademy/wonder-blocks-typography@1.1.34

## 1.0.0

### Major Changes

- 98829fdc: Wonder Blocks Banner V1

### Minor Changes

- 98829fdc: Make actions small (14px)
- 98829fdc: Use WB Icon instead of img
- 98829fdc: Add accessibility support to Banner
- 98829fdc: Create the base implementation for banner
- 98829fdc: Make `layout` prop required

### Patch Changes

- @khanacademy/wonder-blocks-button@3.0.5
- @khanacademy/wonder-blocks-icon-button@3.4.13

### Patch Changes

- @khanacademy/wonder-blocks-button@3.0.5
- @khanacademy/wonder-blocks-icon-button@3.4.13

## 0.1.1

### Patch Changes

- Updated dependencies [3bae2aba]
    - @khanacademy/wonder-blocks-icon@1.2.31
    - @khanacademy/wonder-blocks-button@3.0.4
    - @khanacademy/wonder-blocks-icon-button@3.4.12

## 0.1.0

### Minor Changes

- abf70dfa: Adds the `wonder-blocks-banner` package
