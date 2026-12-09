# @khanacademy/wonder-blocks-filters

## 1.0.2

### Patch Changes

- Updated dependencies [8b6afd4]
    - @khanacademy/wonder-blocks-core@13.1.1
    - @khanacademy/wonder-blocks-typography@6.0.2

## 1.0.1

### Patch Changes

- Updated dependencies [107031d]
- Updated dependencies [d06a5e6]
    - @khanacademy/wonder-blocks-core@13.1.0
    - @khanacademy/wonder-blocks-tokens@18.4.0
    - @khanacademy/wonder-blocks-typography@6.0.1
    - @khanacademy/wonder-blocks-styles@1.0.1

## 1.0.0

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

- ed68c1f: Migrate `ExclusiveCategoryFilter` from Aphrodite to CSS Modules (WB-2618, CSS
  Modules Phase 5 / Wave J). The public component API is unchanged: same props,
  same DOM structure, and the same `styles.*` overrides.

    - Styling now lives in `exclusive-category-filter.module.css`. Every rule is
      nested under a `.root` marker class on the root `View`, so the overrides of
      `View` and typography styles win on specificity rather than stylesheet load
      order.
    - The options use `typographyClassNames.BodyTextMediumSemiWeight` instead of
      the Aphrodite `styles.BodyTextMediumSemiWeight` from
      `wonder-blocks-typography`.
    - **Behavior change for `styles.option` overrides:** a consumer override of a
      property the option changes on hover / press (`border-color`,
      `border-width`, `padding-inline`) now applies in every state, rather than
      being replaced by the built-in hover / press style. This matches `Link` and
      `Tabs`.
    - `aphrodite` is dropped from `peerDependencies`. The package now declares CSS
      `sideEffects` and exposes its stylesheet as
      `@khanacademy/wonder-blocks-filters/css`.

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
- Updated dependencies [f52e4cd]
- Updated dependencies [b66b7b7]
- Updated dependencies [dbb8f0f]
- Updated dependencies [ea22448]
- Updated dependencies [ad52f4b]
- Updated dependencies [a1002be]
- Updated dependencies [e4f0a12]
- Updated dependencies [415b002]
    - @khanacademy/wonder-blocks-tokens@18.3.0
    - @khanacademy/wonder-blocks-core@13.0.0
    - @khanacademy/wonder-blocks-typography@6.0.0
    - @khanacademy/wonder-blocks-styles@1.0.0

## 0.1.2

### Patch Changes

- Updated dependencies [d4df210]
    - @khanacademy/wonder-blocks-tokens@18.2.1
    - @khanacademy/wonder-blocks-styles@0.4.3
    - @khanacademy/wonder-blocks-typography@5.0.8

## 0.1.1

### Patch Changes

- Updated dependencies [6f254fe]
    - @khanacademy/wonder-blocks-tokens@18.2.0
    - @khanacademy/wonder-blocks-styles@0.4.2
    - @khanacademy/wonder-blocks-typography@5.0.7

## 0.1.0

### Minor Changes

- b0dfff3: Add `ExclusiveCategoryFilter`, a radio group for filtering a list by one category at a time. It has a required visible label, one tab stop, and arrow-key navigation that moves focus and selection together
- 8fc8e0a: ExclusiveCategoryFilter: Add visual styles from the Figma spec and the `startIcon` option property
- 16ddb19: Add new `@khanacademy/wonder-blocks-filters` package

### Patch Changes

- b0dfff3: ExclusiveCategoryFilter: Sync the parent when the first option is chosen while `selectedValue` matches no option, use index-based option ids, follow the nearest `dir` for arrow keys, and render the label with `BodyText`
