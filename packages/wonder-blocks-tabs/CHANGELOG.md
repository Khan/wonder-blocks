# @khanacademy/wonder-blocks-tabs

## 2.0.4

### Patch Changes

- @khanacademy/wonder-blocks-dropdown@12.0.4

## 2.0.3

### Patch Changes

- @khanacademy/wonder-blocks-dropdown@12.0.3

## 2.0.2

### Patch Changes

- Updated dependencies [8b6afd4]
    - @khanacademy/wonder-blocks-button@12.0.2
    - @khanacademy/wonder-blocks-core@13.1.1
    - @khanacademy/wonder-blocks-dropdown@12.0.2
    - @khanacademy/wonder-blocks-link@11.0.2
    - @khanacademy/wonder-blocks-icon@7.0.2
    - @khanacademy/wonder-blocks-typography@6.0.2

## 2.0.1

### Patch Changes

- Updated dependencies [e3d0f64]
- Updated dependencies [107031d]
- Updated dependencies [d06a5e6]
    - @khanacademy/wonder-blocks-dropdown@12.0.1
    - @khanacademy/wonder-blocks-core@13.1.0
    - @khanacademy/wonder-blocks-tokens@18.4.0
    - @khanacademy/wonder-blocks-button@12.0.1
    - @khanacademy/wonder-blocks-icon@7.0.1
    - @khanacademy/wonder-blocks-link@11.0.1
    - @khanacademy/wonder-blocks-typography@6.0.1
    - @khanacademy/wonder-blocks-styles@1.0.1

## 2.0.0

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

- c8d0485: Migrate `TabsDropdown` and `NavigationTabsDropdown` (the dropdown layouts of
  `ResponsiveTabs` and `ResponsiveNavigationTabs`) from Aphrodite to CSS Modules
  (WB-2618, CSS Modules Phase 5 / Wave J). The public component API is
  unchanged: same props, same DOM structure, and the same `styles.*` overrides.

    - Styling now lives in colocated `*.module.css` files. The overrides of
      `ActionMenu`'s wrapper, the `Button` opener and its label are nested under a
      `.root` marker class on each component's root element, so they win over the
      dropdown, button and core rules on specificity rather than stylesheet load
      order.
    - `wonder-blocks-tabs` no longer uses Aphrodite, so `aphrodite` is dropped from
      its `peerDependencies`. The package now declares CSS `sideEffects` and
      exposes its stylesheet as `@khanacademy/wonder-blocks-tabs/css`.

- fb6a044: Migrate `Tabs`, `Tab`, `Tablist`, `TabPanel`, `NavigationTabs`,
  `NavigationTabItem`, `ResponsiveTabs` and `ResponsiveNavigationTabs` from
  Aphrodite to CSS Modules (WB-2334, CSS Modules Phase 5 / Wave F). The public
  component API is unchanged — same props, same DOM structure, and the same
  `style` / `styles.*` overrides.

    - Styling now lives in colocated `*.module.css` files. The fade-in between the
      tabs and dropdown layouts is now a CSS `@keyframes` animation scoped to the
      module.
    - `Tab` qualifies its rules with a `root` marker class so they outrank the
      typography classes on the same button (`display`, `margin`).
    - `NavigationTabItem` styles its child link with rules nested inside the list
      item, so they outrank `Link`'s own CSS Modules rules on specificity. The link
      rule now declares the BodyText medium typography itself instead of applying
      the Aphrodite `styles.BodyTextMediumMediumWeight` from
      `wonder-blocks-typography`.
    - **Behavior change for `style` / `styles.tab` overrides:** as with `Link`, a
      consumer override of a property the tab changes on hover / press (most
      commonly `color`) now applies in every state, rather than being replaced
      by the built-in hover / press colour.
    - The package now ships `dist/index.css` (auto side-effect import).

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
- f52e4cd: List the `types` condition first in the `.` export of the package.json (where it wasn't already), so TypeScript picks it before `import`/`require`. Make the `./css` export conditional: `import` now resolves to `dist/es/index.css`, the copy the ESM entry already loads, so importing `./css` alongside the components no longer loads the CSS twice. `require` still resolves to `dist/index.css`.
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

- e4f0a12: Declare `@khanacademy/wonder-blocks-styles` as a direct dependency in `wonder-blocks-card`, `wonder-blocks-form`, and `wonder-blocks-tabs`. These packages were already importing `focusStyles` from the styles package but were resolving it transitively through the workspace symlink — once `wonder-blocks-styles` gained an explicit `exports` map, Rollup tried to load its `dist/es/index.js` instead of externalizing the import. Making the dep declaration explicit fixes the build and matches what npm-installed consumers actually need at runtime.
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
- Updated dependencies [dbb8f0f]
- Updated dependencies [be9c311]
- Updated dependencies [b8a32c8]
- Updated dependencies [14e0d32]
- Updated dependencies [d5316c4]
- Updated dependencies [0c3b48d]
- Updated dependencies [ea22448]
- Updated dependencies [82ae405]
- Updated dependencies [ad52f4b]
- Updated dependencies [9c09ca7]
- Updated dependencies [a1002be]
- Updated dependencies [b9156f8]
- Updated dependencies [e4f0a12]
- Updated dependencies [415b002]
- Updated dependencies [44dac93]
    - @khanacademy/wonder-blocks-tokens@18.3.0
    - @khanacademy/wonder-blocks-core@13.0.0
    - @khanacademy/wonder-blocks-button@12.0.0
    - @khanacademy/wonder-blocks-dropdown@12.0.0
    - @khanacademy/wonder-blocks-icon@7.0.0
    - @khanacademy/wonder-blocks-link@11.0.0
    - @khanacademy/wonder-blocks-typography@6.0.0
    - @khanacademy/wonder-blocks-styles@1.0.0

## 1.0.14

### Patch Changes

- @khanacademy/wonder-blocks-dropdown@11.0.4

## 1.0.13

### Patch Changes

- Updated dependencies [d4df210]
    - @khanacademy/wonder-blocks-tokens@18.2.1
    - @khanacademy/wonder-blocks-button@11.7.15
    - @khanacademy/wonder-blocks-dropdown@11.0.3
    - @khanacademy/wonder-blocks-icon@6.0.5
    - @khanacademy/wonder-blocks-link@10.5.5
    - @khanacademy/wonder-blocks-typography@5.0.8

## 1.0.12

### Patch Changes

- Updated dependencies [6f254fe]
    - @khanacademy/wonder-blocks-tokens@18.2.0
    - @khanacademy/wonder-blocks-button@11.7.14
    - @khanacademy/wonder-blocks-dropdown@11.0.2
    - @khanacademy/wonder-blocks-icon@6.0.4
    - @khanacademy/wonder-blocks-link@10.5.4
    - @khanacademy/wonder-blocks-typography@5.0.7

## 1.0.11

### Patch Changes

- @khanacademy/wonder-blocks-dropdown@11.0.1

## 1.0.10

### Patch Changes

- Updated dependencies [4e011ea]
    - @khanacademy/wonder-blocks-dropdown@11.0.0

## 1.0.9

### Patch Changes

- Updated dependencies [8739d20]
    - @khanacademy/wonder-blocks-dropdown@10.14.2

## 1.0.8

### Patch Changes

- Updated dependencies [53fee3b]
    - @khanacademy/wonder-blocks-config@0.7.1
    - @khanacademy/wonder-blocks-dropdown@10.14.1
    - @khanacademy/wonder-blocks-link@10.5.3

## 1.0.7

### Patch Changes

- Updated dependencies [a2504f1]
- Updated dependencies [a2504f1]
- Updated dependencies [63e8d90]
- Updated dependencies [63e8d90]
    - @khanacademy/wonder-blocks-config@0.7.0
    - @khanacademy/wonder-blocks-dropdown@10.14.0
    - @khanacademy/wonder-blocks-link@10.5.2

## 1.0.6

### Patch Changes

- Updated dependencies [88c9897]
    - @khanacademy/wonder-blocks-config@0.6.0
    - @khanacademy/wonder-blocks-link@10.5.1
    - @khanacademy/wonder-blocks-dropdown@10.13.7

## 1.0.5

### Patch Changes

- Updated dependencies [ace2d2b]
    - @khanacademy/wonder-blocks-link@10.5.0
    - @khanacademy/wonder-blocks-dropdown@10.13.6

## 1.0.4

### Patch Changes

- Updated dependencies [6bd5d0c]
- Updated dependencies [8e11e83]
    - @khanacademy/wonder-blocks-config@0.5.0
    - @khanacademy/wonder-blocks-dropdown@10.13.5

## 1.0.3

### Patch Changes

- Updated dependencies [cbdc909]
- Updated dependencies [cbdc909]
    - @khanacademy/wonder-blocks-dropdown@10.13.4
    - @khanacademy/wonder-blocks-tokens@18.1.0
    - @khanacademy/wonder-blocks-button@11.7.13
    - @khanacademy/wonder-blocks-icon@6.0.3
    - @khanacademy/wonder-blocks-link@10.4.2
    - @khanacademy/wonder-blocks-typography@5.0.6

## 1.0.2

### Patch Changes

- @khanacademy/wonder-blocks-dropdown@10.13.3

## 1.0.1

### Patch Changes

- Updated dependencies [9ec3189]
- Updated dependencies [f070142]
- Updated dependencies [355f6e1]
    - @khanacademy/wonder-blocks-config@0.4.0
    - @khanacademy/wonder-blocks-dropdown@10.13.2

## 1.0.0

### Major Changes

- d70c2ea: Releasing the first major version of the tabs components. Note: There are no changes from the last released version. The major version change is so we can release a 1.0.0 version for semver checks.

## 0.6.0

### Minor Changes

- f7eef63: Breadcrumbs' default `aria-label` and the TabsDropdown and NavigationTabsDropdown default opener label now read translated strings from `WonderBlocksConfigProvider`. The `aria-label` and `labels.defaultOpenerLabel` props override the built-in translations.

### Patch Changes

- Updated dependencies [f7eef63]
    - @khanacademy/wonder-blocks-config@0.3.0

## 0.5.36

### Patch Changes

- Updated dependencies [4421914]
    - @khanacademy/wonder-blocks-dropdown@10.13.1

## 0.5.35

### Patch Changes

- Updated dependencies [4aef2da]
    - @khanacademy/wonder-blocks-dropdown@10.13.0

## 0.5.34

### Patch Changes

- @khanacademy/wonder-blocks-dropdown@10.12.7

## 0.5.33

### Patch Changes

- Updated dependencies [66bae92]
    - @khanacademy/wonder-blocks-link@10.4.1
    - @khanacademy/wonder-blocks-button@11.7.12
    - @khanacademy/wonder-blocks-dropdown@10.12.6

## 0.5.32

### Patch Changes

- Updated dependencies [8ac496e]
    - @khanacademy/wonder-blocks-link@10.4.0
    - @khanacademy/wonder-blocks-dropdown@10.12.5
    - @khanacademy/wonder-blocks-button@11.7.11

## 0.5.31

### Patch Changes

- Updated dependencies [04522d4]
- Updated dependencies [5b4fed3]
    - @khanacademy/wonder-blocks-tokens@18.0.0
    - @khanacademy/wonder-blocks-button@11.7.10
    - @khanacademy/wonder-blocks-dropdown@10.12.4
    - @khanacademy/wonder-blocks-icon@6.0.2
    - @khanacademy/wonder-blocks-link@10.3.12
    - @khanacademy/wonder-blocks-typography@5.0.5
    - @khanacademy/wonder-blocks-core@12.5.0

## 0.5.30

### Patch Changes

- Updated dependencies [63dcc94]
    - @khanacademy/wonder-blocks-core@12.5.0
    - @khanacademy/wonder-blocks-button@11.7.9
    - @khanacademy/wonder-blocks-dropdown@10.12.3
    - @khanacademy/wonder-blocks-icon@6.0.1
    - @khanacademy/wonder-blocks-link@10.3.11
    - @khanacademy/wonder-blocks-typography@5.0.4

## 0.5.29

### Patch Changes

- @khanacademy/wonder-blocks-dropdown@10.12.2

## 0.5.28

### Patch Changes

- Updated dependencies [a1f5a09]
    - @khanacademy/wonder-blocks-icon@6.0.0
    - @khanacademy/wonder-blocks-button@11.7.8
    - @khanacademy/wonder-blocks-dropdown@10.12.1
    - @khanacademy/wonder-blocks-link@10.3.10

## 0.5.27

### Patch Changes

- Updated dependencies [ded1be1]
- Updated dependencies [b67be5c]
    - @khanacademy/wonder-blocks-dropdown@10.12.0

## 0.5.26

### Patch Changes

- Updated dependencies [357a19c]
- Updated dependencies [6e4158c]
    - @khanacademy/wonder-blocks-tokens@17.3.0
    - @khanacademy/wonder-blocks-button@11.7.7
    - @khanacademy/wonder-blocks-dropdown@10.11.8
    - @khanacademy/wonder-blocks-icon@5.3.23
    - @khanacademy/wonder-blocks-link@10.3.9
    - @khanacademy/wonder-blocks-typography@5.0.3

## 0.5.25

### Patch Changes

- Updated dependencies [3e7925e]
    - @khanacademy/wonder-blocks-tokens@17.2.0
    - @khanacademy/wonder-blocks-button@11.7.6
    - @khanacademy/wonder-blocks-dropdown@10.11.7
    - @khanacademy/wonder-blocks-icon@5.3.22
    - @khanacademy/wonder-blocks-link@10.3.8
    - @khanacademy/wonder-blocks-typography@5.0.2

## 0.5.24

### Patch Changes

- Updated dependencies [dfcf49b]
    - @khanacademy/wonder-blocks-tokens@17.1.0
    - @khanacademy/wonder-blocks-button@11.7.5
    - @khanacademy/wonder-blocks-dropdown@10.11.6
    - @khanacademy/wonder-blocks-icon@5.3.21
    - @khanacademy/wonder-blocks-link@10.3.7
    - @khanacademy/wonder-blocks-typography@5.0.1

## 0.5.23

### Patch Changes

- Updated dependencies [9d8e5e3]
- Updated dependencies [f1cd1ce]
- Updated dependencies [9d8e5e3]
- Updated dependencies [9d8e5e3]
    - @khanacademy/wonder-blocks-button@11.7.4
    - @khanacademy/wonder-blocks-icon@5.3.20
    - @khanacademy/wonder-blocks-tokens@17.0.0
    - @khanacademy/wonder-blocks-typography@5.0.0
    - @khanacademy/wonder-blocks-dropdown@10.11.5
    - @khanacademy/wonder-blocks-link@10.3.6

## 0.5.22

### Patch Changes

- Updated dependencies [77ba389]
    - @khanacademy/wonder-blocks-dropdown@10.11.4

## 0.5.21

### Patch Changes

- Updated dependencies [0735aef]
    - @khanacademy/wonder-blocks-tokens@16.8.1
    - @khanacademy/wonder-blocks-button@11.7.3
    - @khanacademy/wonder-blocks-dropdown@10.11.3
    - @khanacademy/wonder-blocks-icon@5.3.19
    - @khanacademy/wonder-blocks-link@10.3.5
    - @khanacademy/wonder-blocks-typography@4.3.9

## 0.5.20

### Patch Changes

- @khanacademy/wonder-blocks-dropdown@10.11.2

## 0.5.19

### Patch Changes

- Updated dependencies [f13552a]
    - @khanacademy/wonder-blocks-tokens@16.8.0
    - @khanacademy/wonder-blocks-button@11.7.2
    - @khanacademy/wonder-blocks-dropdown@10.11.1
    - @khanacademy/wonder-blocks-icon@5.3.18
    - @khanacademy/wonder-blocks-link@10.3.4
    - @khanacademy/wonder-blocks-typography@4.3.8

## 0.5.18

### Patch Changes

- 36b936a: Tabs components: Update token usage to align with design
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
    - @khanacademy/wonder-blocks-button@11.7.1
    - @khanacademy/wonder-blocks-link@10.3.3
    - @khanacademy/wonder-blocks-typography@4.3.7

## 0.5.17

### Patch Changes

- d69335d: Disables no-raw-button lint rule for internal button usage
- Updated dependencies [d69335d]
- Updated dependencies [d69335d]
    - @khanacademy/wonder-blocks-dropdown@10.10.0
    - @khanacademy/wonder-blocks-button@11.7.0
    - @khanacademy/wonder-blocks-link@10.3.2
    - @khanacademy/wonder-blocks-core@12.4.4

## 0.5.16

### Patch Changes

- Updated dependencies [1fdc9db]
- Updated dependencies [a676ce6]
    - @khanacademy/wonder-blocks-dropdown@10.9.2
    - @khanacademy/wonder-blocks-tokens@16.6.0
    - @khanacademy/wonder-blocks-button@11.6.2
    - @khanacademy/wonder-blocks-icon@5.3.16
    - @khanacademy/wonder-blocks-link@10.3.1
    - @khanacademy/wonder-blocks-typography@4.3.6

## 0.5.15

### Patch Changes

- 40cb70f: Add `require-logical-properties-for-rtl` ESLint rule to `eslint-plugin-wonder-blocks` recommended config, and migrate all Wonder Blocks component source files to use CSS logical properties for improved RTL layout support.
- 40cb70f: Enable RTL logical-properties ESLint rule in recommended config
- Updated dependencies [40cb70f]
- Updated dependencies [40cb70f]
- Updated dependencies [c97ece4]
    - @khanacademy/wonder-blocks-button@11.6.1
    - @khanacademy/wonder-blocks-core@12.4.4
    - @khanacademy/wonder-blocks-dropdown@10.9.1
    - @khanacademy/wonder-blocks-link@10.3.0
    - @khanacademy/wonder-blocks-icon@5.3.15
    - @khanacademy/wonder-blocks-typography@4.3.5

## 0.5.14

### Patch Changes

- Updated dependencies [44bde5e]
- Updated dependencies [27a211d]
    - @khanacademy/wonder-blocks-tokens@16.5.0
    - @khanacademy/wonder-blocks-dropdown@10.9.0
    - @khanacademy/wonder-blocks-button@11.6.0
    - @khanacademy/wonder-blocks-link@10.2.0
    - @khanacademy/wonder-blocks-icon@5.3.14
    - @khanacademy/wonder-blocks-typography@4.3.4

## 0.5.13

### Patch Changes

- Updated dependencies [245229a]
    - @khanacademy/wonder-blocks-tokens@16.4.1
    - @khanacademy/wonder-blocks-dropdown@10.8.9
    - @khanacademy/wonder-blocks-button@11.5.4
    - @khanacademy/wonder-blocks-icon@5.3.13
    - @khanacademy/wonder-blocks-link@10.1.11
    - @khanacademy/wonder-blocks-typography@4.3.3

## 0.5.12

### Patch Changes

- Updated dependencies [0fadf9f]
- Updated dependencies [c1c74df]
- Updated dependencies [72c5272]
    - @khanacademy/wonder-blocks-link@10.1.10
    - @khanacademy/wonder-blocks-tokens@16.4.0
    - @khanacademy/wonder-blocks-dropdown@10.8.8
    - @khanacademy/wonder-blocks-button@11.5.3
    - @khanacademy/wonder-blocks-icon@5.3.12
    - @khanacademy/wonder-blocks-typography@4.3.2

## 0.5.11

### Patch Changes

- Updated dependencies [40f217b]
    - @khanacademy/wonder-blocks-tokens@16.3.0
    - @khanacademy/wonder-blocks-button@11.5.2
    - @khanacademy/wonder-blocks-dropdown@10.8.7
    - @khanacademy/wonder-blocks-icon@5.3.11
    - @khanacademy/wonder-blocks-link@10.1.9
    - @khanacademy/wonder-blocks-typography@4.3.1

## 0.5.10

### Patch Changes

- @khanacademy/wonder-blocks-dropdown@10.8.6

## 0.5.9

### Patch Changes

- 77156ee: Improve robustness of responsive logic in ResponsiveTabs and ResponsiveNavigationTabs by:
    - Using a MutationObserver to trigger when we should check for overflow to decide if a dropdown or horizontal tabs layout should be used
    - Fixing edge cases where additional container padding/margin could cause continuous layout changes
    - Only trigger the check for overflow when the width changes in the ResizeObserver

## 0.5.8

### Patch Changes

- 00e6dda: Updates internal WB typography references to use the new system (Heading and BodyText)
- Updated dependencies [488728a]
- Updated dependencies [00e6dda]
    - @khanacademy/wonder-blocks-tokens@16.2.0
    - @khanacademy/wonder-blocks-typography@4.3.0
    - @khanacademy/wonder-blocks-button@11.5.1
    - @khanacademy/wonder-blocks-dropdown@10.8.5
    - @khanacademy/wonder-blocks-icon@5.3.10
    - @khanacademy/wonder-blocks-link@10.1.8

## 0.5.7

### Patch Changes

- Updated dependencies [d3d2580]
    - @khanacademy/wonder-blocks-button@11.5.0
    - @khanacademy/wonder-blocks-dropdown@10.8.4

## 0.5.6

### Patch Changes

- @khanacademy/wonder-blocks-dropdown@10.8.3

## 0.5.5

### Patch Changes

- Updated dependencies [358eb9b]
    - @khanacademy/wonder-blocks-tokens@16.1.0
    - @khanacademy/wonder-blocks-button@11.4.2
    - @khanacademy/wonder-blocks-dropdown@10.8.2
    - @khanacademy/wonder-blocks-icon@5.3.9
    - @khanacademy/wonder-blocks-link@10.1.7
    - @khanacademy/wonder-blocks-typography@4.2.31

## 0.5.4

### Patch Changes

- Updated dependencies [c75abe9]
- Updated dependencies [c75abe9]
- Updated dependencies [530d692]
    - @khanacademy/wonder-blocks-tokens@16.0.0
    - @khanacademy/wonder-blocks-button@11.4.1
    - @khanacademy/wonder-blocks-dropdown@10.8.1
    - @khanacademy/wonder-blocks-icon@5.3.8
    - @khanacademy/wonder-blocks-link@10.1.6
    - @khanacademy/wonder-blocks-typography@4.2.30

## 0.5.3

### Patch Changes

- Updated dependencies [7c7c3d3]
    - @khanacademy/wonder-blocks-button@11.4.0

## 0.5.2

### Patch Changes

- Updated dependencies [9abc34a]
- Updated dependencies [a46a842]
- Updated dependencies [e0aaa9e]
    - @khanacademy/wonder-blocks-dropdown@10.8.0

## 0.5.1

### Patch Changes

- Updated dependencies [12e04c3]
    - @khanacademy/wonder-blocks-dropdown@10.7.1
    - @khanacademy/wonder-blocks-button@11.3.4
    - @khanacademy/wonder-blocks-link@10.1.5

## 0.5.0

### Minor Changes

- 27a30ad: Adds TabsDropdown component
- a633e23: Adds ResponsiveNavigationTabs component
- be1c83f: ResponsiveTabs and TabsDropdown: Add support for tab item aria-label
- cae9768: Adds ResponsiveTabs component
- 61d61a9: Adds support for icons in ResponsiveTabs, Tabs, and TabsDropdown

### Patch Changes

- e0c42a6: Adds internal NavigationTabsDropdown component for the upcoming ResponsiveNavigationTabs component
- 6928835: Update component docs for ResponsiveTabs and ResponsiveNavigationTabs
- 75b5418: TabsDropdown: Improve a11y
- Updated dependencies [a633e23]
- Updated dependencies [be1c83f]
- Updated dependencies [61d61a9]
    - @khanacademy/wonder-blocks-link@10.1.4
    - @khanacademy/wonder-blocks-dropdown@10.7.0
    - @khanacademy/wonder-blocks-button@11.3.3

## 0.4.3

### Patch Changes

- Updated dependencies [8bb7ada]
    - @khanacademy/wonder-blocks-tokens@15.0.0
    - @khanacademy/wonder-blocks-typography@4.2.29

## 0.4.2

### Patch Changes

- Updated dependencies [d6ae5fb]
    - @khanacademy/wonder-blocks-core@12.4.3
    - @khanacademy/wonder-blocks-tokens@14.1.3
    - @khanacademy/wonder-blocks-typography@4.2.28

## 0.4.1

### Patch Changes

- a838a4a: Tabs: Keep track of descendant changes to determine if a tab panel has focusable elements
    - @khanacademy/wonder-blocks-core@12.4.2

## 0.4.0

### Minor Changes

- 42c0f72: NavigationTabs: Add tag prop to allow overriding the underlying nav element

### Patch Changes

- 5db127a: Fix issue where TabPanel is set with tabIndex=0 before it has determined if it has focusable elements within it (related to a focus management bug when Tabs are used inside a Popover). Also apply WB focus styling to the tabpanel element since it is focusbale when there are no interactive elements in it.

## 0.3.37

### Patch Changes

- Updated dependencies [70d6c08]
    - @khanacademy/wonder-blocks-tokens@14.1.3
    - @khanacademy/wonder-blocks-typography@4.2.27

## 0.3.36

### Patch Changes

- 8a36c70: Re-publish to publish with Trusted Publishing
- 3e0d137: Re-publishing via Trusted Publishing
- Updated dependencies [8a36c70]
- Updated dependencies [3e0d137]
    - @khanacademy/wonder-blocks-core@12.4.2
    - @khanacademy/wonder-blocks-tokens@14.1.2
    - @khanacademy/wonder-blocks-typography@4.2.26

## 0.3.35

### Patch Changes

- Updated dependencies [540371d]
    - @khanacademy/wonder-blocks-tokens@14.1.1
    - @khanacademy/wonder-blocks-typography@4.2.25

## 0.3.34

### Patch Changes

- Updated dependencies [272bf31]
    - @khanacademy/wonder-blocks-tokens@14.1.0
    - @khanacademy/wonder-blocks-typography@4.2.24

## 0.3.33

### Patch Changes

- 6d5c485: Include provenance information when publishing to npmjs
- Updated dependencies [6d5c485]
    - @khanacademy/wonder-blocks-core@12.4.1
    - @khanacademy/wonder-blocks-tokens@14.0.1
    - @khanacademy/wonder-blocks-typography@4.2.23

## 0.3.32

### Patch Changes

- 7f46382: Tabs: Set type="button" on tab elements to prevent form submission when placed within a <form> element

## 0.3.31

### Patch Changes

- 14006ce: Improve how underline styling is calculated to address edge cases with refreshes and dynamic content

## 0.3.30

### Patch Changes

- Updated dependencies [6963849]
- Updated dependencies [f627dca]
    - @khanacademy/wonder-blocks-tokens@14.0.0
    - @khanacademy/wonder-blocks-typography@4.2.22

## 0.3.29

### Patch Changes

- Updated dependencies [ede6085]
- Updated dependencies [a70f274]
    - @khanacademy/wonder-blocks-tokens@13.0.0
    - @khanacademy/wonder-blocks-typography@4.2.21

## 0.3.28

### Patch Changes

- Updated dependencies [1feec01]
    - @khanacademy/wonder-blocks-tokens@12.2.1
    - @khanacademy/wonder-blocks-typography@4.2.20

## 0.3.27

### Patch Changes

- Updated dependencies [5a02279]
- Updated dependencies [aa6ad92]
- Updated dependencies [aa6ad92]
    - @khanacademy/wonder-blocks-tokens@12.2.0
    - @khanacademy/wonder-blocks-typography@4.2.19

## 0.3.26

### Patch Changes

- ca69125: Update font color in Tabs and NavigationTabs to `core.foreground.neutral.subtle`

## 0.3.25

### Patch Changes

- Updated dependencies [4aad557]
    - @khanacademy/wonder-blocks-tokens@12.1.0
    - @khanacademy/wonder-blocks-typography@4.2.18

## 0.3.24

### Patch Changes

- Updated dependencies [1334e74]
    - @khanacademy/wonder-blocks-core@12.4.0
    - @khanacademy/wonder-blocks-typography@4.2.17

## 0.3.23

### Patch Changes

- Updated dependencies [e559ab0]
- Updated dependencies [98f4272]
- Updated dependencies [b3dd28f]
- Updated dependencies [3c3d8fb]
    - @khanacademy/wonder-blocks-tokens@12.0.2
    - @khanacademy/wonder-blocks-typography@4.2.16

## 0.3.22

### Patch Changes

- Updated dependencies [9aad939]
    - @khanacademy/wonder-blocks-tokens@12.0.1
    - @khanacademy/wonder-blocks-typography@4.2.15

## 0.3.21

### Patch Changes

- Updated dependencies [eafcfa3]
- Updated dependencies [956f8bd]
- Updated dependencies [eafcfa3]
- Updated dependencies [b42b694]
- Updated dependencies [956f8bd]
    - @khanacademy/wonder-blocks-tokens@12.0.0
    - @khanacademy/wonder-blocks-typography@4.2.14

## 0.3.20

### Patch Changes

- Updated dependencies [03415d1]
    - @khanacademy/wonder-blocks-tokens@11.4.1
    - @khanacademy/wonder-blocks-typography@4.2.13

## 0.3.19

### Patch Changes

- Updated dependencies [4d207b1]
    - @khanacademy/wonder-blocks-tokens@11.4.0
    - @khanacademy/wonder-blocks-typography@4.2.12

## 0.3.18

### Patch Changes

- Updated dependencies [7cd0ebf]
- Updated dependencies [51b6e69]
- Updated dependencies [51b6e69]
    - @khanacademy/wonder-blocks-tokens@11.3.1
    - @khanacademy/wonder-blocks-typography@4.2.11

## 0.3.17

### Patch Changes

- Updated dependencies [a98fe6c]
- Updated dependencies [e21e448]
- Updated dependencies [e21e448]
- Updated dependencies [dddbe55]
    - @khanacademy/wonder-blocks-tokens@11.3.0
    - @khanacademy/wonder-blocks-typography@4.2.10

## 0.3.16

### Patch Changes

- Updated dependencies [d8716ab]
    - @khanacademy/wonder-blocks-tokens@11.2.2
    - @khanacademy/wonder-blocks-typography@4.2.9

## 0.3.15

### Patch Changes

- Updated dependencies [de9435a]
- Updated dependencies [f50aafc]
    - @khanacademy/wonder-blocks-tokens@11.2.1
    - @khanacademy/wonder-blocks-typography@4.2.8

## 0.3.14

### Patch Changes

- Updated dependencies [e457d8c]
    - @khanacademy/wonder-blocks-tokens@11.2.0
    - @khanacademy/wonder-blocks-typography@4.2.7

## 0.3.13

### Patch Changes

- 65e0b82: Adds `flexShrink: 0` to tablist wrapper styles so that it does not vanish

## 0.3.12

### Patch Changes

- Updated dependencies [f26858a]
    - @khanacademy/wonder-blocks-tokens@11.1.1
    - @khanacademy/wonder-blocks-typography@4.2.6

## 0.3.11

### Patch Changes

- Updated dependencies [705ee01]
    - @khanacademy/wonder-blocks-typography@4.2.5

## 0.3.10

### Patch Changes

- Updated dependencies [0f4f771]
    - @khanacademy/wonder-blocks-tokens@11.1.0
    - @khanacademy/wonder-blocks-typography@4.2.4

## 0.3.9

### Patch Changes

- Updated dependencies [1ac2ba7]
- Updated dependencies [0cb7a69]
- Updated dependencies [cbf58b0]
    - @khanacademy/wonder-blocks-tokens@11.0.0
    - @khanacademy/wonder-blocks-typography@4.2.3

## 0.3.8

### Patch Changes

- Updated dependencies [7811eb1]
    - @khanacademy/wonder-blocks-tokens@10.6.0
    - @khanacademy/wonder-blocks-typography@4.2.2

## 0.3.7

### Patch Changes

- Updated dependencies [8468d8d]
    - @khanacademy/wonder-blocks-tokens@10.5.0
    - @khanacademy/wonder-blocks-typography@4.2.1

## 0.3.6

### Patch Changes

- Updated dependencies [6998d03]
    - @khanacademy/wonder-blocks-typography@4.2.0

## 0.3.5

### Patch Changes

- 1c3c335: Use `semanticColor.link` tokens
- 9bacc1a: Replaces all existing `semanticColor.border` references to use `semanticColor.core.border`
- 7abcccf: Replace call sites to use `core.background` instead of `action`.
- Updated dependencies [b1ee2b4]
- Updated dependencies [7abcccf]
- Updated dependencies [9bacc1a]
- Updated dependencies [9bacc1a]
- Updated dependencies [1c3c335]
- Updated dependencies [689f5d3]
- Updated dependencies [7d2a646]
    - @khanacademy/wonder-blocks-tokens@10.4.0
    - @khanacademy/wonder-blocks-typography@4.1.0

## 0.3.4

### Patch Changes

- Updated dependencies [dd76e7c]
- Updated dependencies [dd76e7c]
    - @khanacademy/wonder-blocks-typography@4.0.0
    - @khanacademy/wonder-blocks-tokens@10.3.0
    - @khanacademy/wonder-blocks-core@12.3.0

## 0.3.3

### Patch Changes

- Updated dependencies [1338494]
    - @khanacademy/wonder-blocks-tokens@10.2.1
    - @khanacademy/wonder-blocks-typography@3.2.4

## 0.3.2

### Patch Changes

- Updated dependencies [c7d95bf]
- Updated dependencies [668093b]
    - @khanacademy/wonder-blocks-tokens@10.2.0
    - @khanacademy/wonder-blocks-core@12.3.0
    - @khanacademy/wonder-blocks-typography@3.2.3

## 0.3.1

### Patch Changes

- Updated dependencies [a1be4c5]
- Updated dependencies [d00a6f1]
- Updated dependencies [abf5496]
- Updated dependencies [812c167]
    - @khanacademy/wonder-blocks-tokens@10.1.0
    - @khanacademy/wonder-blocks-typography@3.2.2

## 0.3.0

### Minor Changes

- 28fa0c0: Tabs: Add keyboard navigation support and `activationMode` prop.
- 282fcee: Tabs:

    - Add styling
    - Add support for `styles` prop
    - Add `animated` prop for enabling transition animations for the selected tab

    NavigationTabs:

    - Refactored current tab indicator logic to work with Tabs

- 26afba7: Tabs: Add `mountAllPanels` prop. Defaults to `false` so tab panels are only rendered if they are visited
- 6327e23: Adds Tabs component
- e44197b: Tabs

    - Added `id` and `testId` props
    - Cache previously visited tab panels. This is so tabs are only mounted when
      they are selected the first time. Re-visiting a tab doesn't re-mount the panel
    - Support ARIA props in items in the `tabs` prop
    - Support a render function for a tab's label in the `tabs` prop

### Patch Changes

- 5acef63: Tabs: Update border token usage
- 3be8b60: Tabs: Allow keydown events to pass when `Enter` or `Space` is pressed. This is so that a tab could trigger a Popover to open
- db0c716: Tabs: Fix keyboard navigation for right-to-left
- 5acef63: Tabs and NavigationTabs: Use inline styles for tab indicator
- 5acef63: NavigationTabs: Make sure the current tab styles don't change when interacted with
- Updated dependencies [28fa0c0]
- Updated dependencies [28fa0c0]
    - @khanacademy/wonder-blocks-core@12.3.0
    - @khanacademy/wonder-blocks-typography@3.2.1

## 0.2.7

### Patch Changes

- Updated dependencies [b9e4946]
- Updated dependencies [b9e4946]
    - @khanacademy/wonder-blocks-tokens@10.0.0
    - @khanacademy/wonder-blocks-typography@3.2.0
    - @khanacademy/wonder-blocks-core@12.2.1

## 0.2.6

### Patch Changes

- Updated dependencies [2656fd4]
- Updated dependencies [6018552]
- Updated dependencies [7bbf311]
- Updated dependencies [7f79943]
    - @khanacademy/wonder-blocks-tokens@9.0.0

## 0.2.5

### Patch Changes

- Updated dependencies [e63adea]
    - @khanacademy/wonder-blocks-tokens@8.0.0

## 0.2.4

### Patch Changes

- e8ccf60: Update `borderRadius` styles to use new `border.radius` tokens
- Updated dependencies [e8ccf60]
    - @khanacademy/wonder-blocks-tokens@7.0.0

## 0.2.3

### Patch Changes

- 24bf12f: Update sizing tokens used internally to Base 10 to handle browser minimum size issues
- Updated dependencies [24bf12f]
    - @khanacademy/wonder-blocks-tokens@6.0.0

## 0.2.2

### Patch Changes

- 4846e9c: Fix pseudo-states to account for aria-disabled
- Updated dependencies [3dc5dac]
    - @khanacademy/wonder-blocks-tokens@5.2.0

## 0.2.1

### Patch Changes

- 86e1901: Override border on different states (focus-visible, hover, press) to account for the `IconButton` change from `outline` to `border` + `boxShadow`.

## 0.2.0

### Minor Changes

- 27f6298: `NavigationTabs`: Add `animated` prop to enable transition animation. Defaults to false.

## 0.1.1

### Patch Changes

- 70fbe23: Update ts config

## 0.1.0

### Minor Changes

- dcd7532: Add props for NavigationTabs and NavigationTabItem
- 2e2262d: Set up NavigationTabs and NavigationTabItem components
- d343506: NavigationTabs: Update styles to handle different scenarios
