# @khanacademy/wonder-blocks-date-picker

## 2.0.4

### Patch Changes

- @khanacademy/wonder-blocks-form@8.0.3
- @khanacademy/wonder-blocks-modal@9.0.4

## 2.0.3

### Patch Changes

- Updated dependencies [2eaac55]
- Updated dependencies [72ab9fb]
    - @khanacademy/wonder-blocks-modal@9.0.3

## 2.0.2

### Patch Changes

- Updated dependencies [8b6afd4]
    - @khanacademy/wonder-blocks-core@13.1.1
    - @khanacademy/wonder-blocks-icon-button@13.0.2
    - @khanacademy/wonder-blocks-form@8.0.2
    - @khanacademy/wonder-blocks-modal@9.0.2

## 2.0.1

### Patch Changes

- Updated dependencies [e3d0f64]
- Updated dependencies [107031d]
- Updated dependencies [d06a5e6]
    - @khanacademy/wonder-blocks-form@8.0.1
    - @khanacademy/wonder-blocks-modal@9.0.1
    - @khanacademy/wonder-blocks-core@13.1.0
    - @khanacademy/wonder-blocks-tokens@18.4.0
    - @khanacademy/wonder-blocks-icon-button@13.0.1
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

- b899214: Migrate `DatePicker` from Aphrodite to CSS Modules (WB-2335, CSS Modules Phase
  5 / Wave G). The public component API is unchanged: same props, DOM structure,
  and `style` override.

    - The input row, text field and calendar-button styles now live in
      `date-picker-input.module.css`; the footer and calendar day-button styles in
      `date-picker.module.css`.
    - The calendar day buttons' `:focus-visible` ring (WB-2432) is now a CSS
      Modules class, added alongside react-day-picker's own class through its
      `classNames` prop. It replaces the `StyleSheet.create` / `css()` pair and
      uses the shared `--wb-focus-visible` CSS mixin.
    - Rules that override `View`, `TextField` or `IconButton` are nested under a
      marker class (the input container and the calendar wrapper), so they win on
      specificity rather than stylesheet load order. The calendar wrapper `View`
      gains that marker class; it has no styles of its own.
    - The package now ships `dist/index.css` (auto side-effect import), exposes it
      via the new `@khanacademy/wonder-blocks-date-picker/css` subpath, and marks
      `**/*.css` as `sideEffects`. `aphrodite` is dropped from `peerDependencies`
      (the package no longer imports it).

### Patch Changes

- 9652f57: Load each package's CSS after the CSS of the Wonder Blocks packages it depends
  on. The published JS imported its own `index.css` before its dependencies, so
  bundlers emitted, for example, Button's CSS before Typography's. Both sit in
  `@layer shared` with single-class selectors, so the later `BodyText` rule won and
  Button labels lost their own `font-weight`, `line-height` and `font-size`. The CSS
  import now comes after the dependency imports, matching the source order that
  Storybook already uses.
- f52e4cd: List the `types` condition first in the `.` export of the package.json (where it wasn't already), so TypeScript picks it before `import`/`require`. Make the `./css` export conditional: `import` now resolves to `dist/es/index.css`, the copy the ESM entry already loads, so importing `./css` alongside the components no longer loads the CSS twice. `require` still resolves to `dist/index.css`.
- b66b7b7: Extend `processStyleList` to accept CSS Module class names (WB-2325, CSS
  Modules Phase 1).

              - `StyleType` is widened to also accept `string` (and nested arrays of
                strings). Existing `CSSProperties` / falsy / nested-array values continue
                to work unchanged.
              - `processStyleList` now sorts each leaf into one of three buckets:
                Aphrodite stylesheets (detected via the existing `_definition` symbol)
                → `css(...)`; plain strings → appended to `className`; plain objects
                without `_definition` → forwarded as inline `style`. Non-string,
                non-object truthy leaves are silently ignored.

              The Cell / DatePicker / Modal patches are call-site fixes for latent
              spread-of-`StyleType` bugs that the widened union now flags at type-check
              time. Behavior is preserved or improved (no more accidental `{0: 'f',

    1: 'o', ...}` results when a non-object slips into a spread).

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
- Updated dependencies [64734d2]
- Updated dependencies [6eb8e6d]
- Updated dependencies [ad52f4b]
- Updated dependencies [9c09ca7]
- Updated dependencies [a1002be]
- Updated dependencies [e4f0a12]
- Updated dependencies [e4f0a12]
- Updated dependencies [415b002]
    - @khanacademy/wonder-blocks-tokens@18.3.0
    - @khanacademy/wonder-blocks-modal@9.0.0
    - @khanacademy/wonder-blocks-core@13.0.0
    - @khanacademy/wonder-blocks-form@8.0.0
    - @khanacademy/wonder-blocks-icon-button@13.0.0
    - @khanacademy/wonder-blocks-styles@1.0.0

## 1.2.7

### Patch Changes

- @khanacademy/wonder-blocks-form@7.7.9
- @khanacademy/wonder-blocks-modal@8.10.7

## 1.2.6

### Patch Changes

- Updated dependencies [d4df210]
    - @khanacademy/wonder-blocks-tokens@18.2.1
    - @khanacademy/wonder-blocks-form@7.7.8
    - @khanacademy/wonder-blocks-icon-button@12.0.4
    - @khanacademy/wonder-blocks-modal@8.10.6
    - @khanacademy/wonder-blocks-styles@0.4.3

## 1.2.5

### Patch Changes

- Updated dependencies [6f254fe]
    - @khanacademy/wonder-blocks-tokens@18.2.0
    - @khanacademy/wonder-blocks-form@7.7.7
    - @khanacademy/wonder-blocks-icon-button@12.0.3
    - @khanacademy/wonder-blocks-modal@8.10.5
    - @khanacademy/wonder-blocks-styles@0.4.2

## 1.2.4

### Patch Changes

- Updated dependencies [f95f310]
    - @khanacademy/wonder-blocks-modal@8.10.4

## 1.2.3

### Patch Changes

- Updated dependencies [53fee3b]
    - @khanacademy/wonder-blocks-config@0.7.1
    - @khanacademy/wonder-blocks-form@7.7.6
    - @khanacademy/wonder-blocks-modal@8.10.3

## 1.2.2

### Patch Changes

- Updated dependencies [a2504f1]
- Updated dependencies [63e8d90]
    - @khanacademy/wonder-blocks-config@0.7.0
    - @khanacademy/wonder-blocks-form@7.7.5
    - @khanacademy/wonder-blocks-modal@8.10.2

## 1.2.1

### Patch Changes

- Updated dependencies [88c9897]
    - @khanacademy/wonder-blocks-config@0.6.0
    - @khanacademy/wonder-blocks-form@7.7.4
    - @khanacademy/wonder-blocks-modal@8.10.1

## 1.2.0

### Minor Changes

- 6bd5d0c: The default `aria-label`s for the DatePicker calendar button and calendar region now read translated strings from `WonderBlocksConfigProvider`. The `calendarButtonAriaLabel` and `calendarGridRegionAriaLabel` props override the built-in translations.

### Patch Changes

- Updated dependencies [6bd5d0c]
- Updated dependencies [8e11e83]
- Updated dependencies [8e11e83]
    - @khanacademy/wonder-blocks-config@0.5.0
    - @khanacademy/wonder-blocks-modal@8.10.0
    - @khanacademy/wonder-blocks-form@7.7.3

## 1.1.7

### Patch Changes

- Updated dependencies [cbdc909]
    - @khanacademy/wonder-blocks-tokens@18.1.0
    - @khanacademy/wonder-blocks-form@7.7.2
    - @khanacademy/wonder-blocks-icon-button@12.0.2
    - @khanacademy/wonder-blocks-modal@8.9.2
    - @khanacademy/wonder-blocks-styles@0.4.1

## 1.1.6

### Patch Changes

- @khanacademy/wonder-blocks-form@7.7.1
- @khanacademy/wonder-blocks-modal@8.9.1

## 1.1.5

### Patch Changes

- Updated dependencies [9ec3189]
    - @khanacademy/wonder-blocks-form@7.7.0

## 1.1.4

### Patch Changes

- Updated dependencies [c56e31b]
    - @khanacademy/wonder-blocks-modal@8.9.0

## 1.1.3

### Patch Changes

- Updated dependencies [66bae92]
    - @khanacademy/wonder-blocks-styles@0.4.0
    - @khanacademy/wonder-blocks-icon-button@12.0.1
    - @khanacademy/wonder-blocks-modal@8.8.4
    - @khanacademy/wonder-blocks-form@7.6.15

## 1.1.2

### Patch Changes

- Updated dependencies [849def2]
- Updated dependencies [8ac496e]
    - @khanacademy/wonder-blocks-icon-button@12.0.0
    - @khanacademy/wonder-blocks-styles@0.3.0
    - @khanacademy/wonder-blocks-modal@8.8.3
    - @khanacademy/wonder-blocks-form@7.6.14

## 1.1.1

### Patch Changes

- Updated dependencies [04522d4]
- Updated dependencies [5b4fed3]
    - @khanacademy/wonder-blocks-tokens@18.0.0
    - @khanacademy/wonder-blocks-form@7.6.13
    - @khanacademy/wonder-blocks-icon-button@11.5.1
    - @khanacademy/wonder-blocks-modal@8.8.2
    - @khanacademy/wonder-blocks-styles@0.2.54
    - @khanacademy/wonder-blocks-core@12.5.0

## 1.1.0

### Minor Changes

- 5dd4192: DatePicker: the calendar overlay now only opens by clicking the calendar toggle button (or activating it via keyboard), matching native browser date/time inputs.

    DatePicker's focused day button in the calendar grid now also uses the standard Wonder Blocks focus style (`focusStyles` from `@khanacademy/wonder-blocks-styles`) instead of react-day-picker's default focus ring.

- 63dcc94: DatePicker: ArrowUp/ArrowDown now adjust the day/month/year segment under the caret for numeric date formats. ArrowLeft/ArrowRight move the selection between segments, respecting the input's writing direction (RTL/LTR) instead of relying on native bidi caret movement.

### Patch Changes

- a207883: Update date picker styling for accessibility
- Updated dependencies [63dcc94]
- Updated dependencies [5dd4192]
    - @khanacademy/wonder-blocks-core@12.5.0
    - @khanacademy/wonder-blocks-modal@8.8.1
    - @khanacademy/wonder-blocks-icon-button@11.5.0
    - @khanacademy/wonder-blocks-form@7.6.12

## 1.0.22

### Patch Changes

- Updated dependencies [e11b241]
    - @khanacademy/wonder-blocks-modal@8.8.0

## 1.0.21

### Patch Changes

- Updated dependencies [a1f5a09]
    - @khanacademy/wonder-blocks-icon@6.0.0
    - @khanacademy/wonder-blocks-form@7.6.11
    - @khanacademy/wonder-blocks-modal@8.7.12

## 1.0.20

### Patch Changes

- Updated dependencies [357a19c]
- Updated dependencies [6e4158c]
    - @khanacademy/wonder-blocks-tokens@17.3.0
    - @khanacademy/wonder-blocks-form@7.6.10
    - @khanacademy/wonder-blocks-icon@5.3.23
    - @khanacademy/wonder-blocks-modal@8.7.11
    - @khanacademy/wonder-blocks-styles@0.2.53

## 1.0.19

### Patch Changes

- Updated dependencies [3e7925e]
    - @khanacademy/wonder-blocks-tokens@17.2.0
    - @khanacademy/wonder-blocks-form@7.6.9
    - @khanacademy/wonder-blocks-icon@5.3.22
    - @khanacademy/wonder-blocks-modal@8.7.10
    - @khanacademy/wonder-blocks-styles@0.2.52

## 1.0.18

### Patch Changes

- Updated dependencies [dfcf49b]
    - @khanacademy/wonder-blocks-tokens@17.1.0
    - @khanacademy/wonder-blocks-form@7.6.8
    - @khanacademy/wonder-blocks-icon@5.3.21
    - @khanacademy/wonder-blocks-modal@8.7.9
    - @khanacademy/wonder-blocks-styles@0.2.51

## 1.0.17

### Patch Changes

- Updated dependencies [f1cd1ce]
- Updated dependencies [9d8e5e3]
    - @khanacademy/wonder-blocks-icon@5.3.20
    - @khanacademy/wonder-blocks-tokens@17.0.0
    - @khanacademy/wonder-blocks-form@7.6.7
    - @khanacademy/wonder-blocks-modal@8.7.8
    - @khanacademy/wonder-blocks-styles@0.2.50

## 1.0.16

### Patch Changes

- Updated dependencies [0735aef]
    - @khanacademy/wonder-blocks-tokens@16.8.1
    - @khanacademy/wonder-blocks-form@7.6.6
    - @khanacademy/wonder-blocks-icon@5.3.19
    - @khanacademy/wonder-blocks-modal@8.7.7
    - @khanacademy/wonder-blocks-styles@0.2.49

## 1.0.15

### Patch Changes

- @khanacademy/wonder-blocks-modal@8.7.6

## 1.0.14

### Patch Changes

- Updated dependencies [f13552a]
    - @khanacademy/wonder-blocks-tokens@16.8.0
    - @khanacademy/wonder-blocks-form@7.6.5
    - @khanacademy/wonder-blocks-icon@5.3.18
    - @khanacademy/wonder-blocks-modal@8.7.5
    - @khanacademy/wonder-blocks-styles@0.2.48

## 1.0.13

### Patch Changes

- Updated dependencies [c033245]
- Updated dependencies [ddcaaeb]
- Updated dependencies [0907f64]
- Updated dependencies [9773405]
- Updated dependencies [e6c705d]
- Updated dependencies [9773405]
- Updated dependencies [fcf3bb1]
- Updated dependencies [022e775]
- Updated dependencies [e181c15]
- Updated dependencies [29ae44b]
- Updated dependencies [c033245]
- Updated dependencies [a2bbc0a]
    - @khanacademy/wonder-blocks-modal@8.7.4
    - @khanacademy/wonder-blocks-icon@5.3.17
    - @khanacademy/wonder-blocks-tokens@16.7.0
    - @khanacademy/wonder-blocks-form@7.6.4
    - @khanacademy/wonder-blocks-styles@0.2.47

## 1.0.12

### Patch Changes

- @khanacademy/wonder-blocks-modal@8.7.3
- @khanacademy/wonder-blocks-form@7.6.3
- @khanacademy/wonder-blocks-core@12.4.4

## 1.0.11

### Patch Changes

- Updated dependencies [a676ce6]
    - @khanacademy/wonder-blocks-tokens@16.6.0
    - @khanacademy/wonder-blocks-form@7.6.2
    - @khanacademy/wonder-blocks-icon@5.3.16
    - @khanacademy/wonder-blocks-modal@8.7.2
    - @khanacademy/wonder-blocks-styles@0.2.46

## 1.0.10

### Patch Changes

- Updated dependencies [40cb70f]
- Updated dependencies [40cb70f]
    - @khanacademy/wonder-blocks-core@12.4.4
    - @khanacademy/wonder-blocks-form@7.6.1
    - @khanacademy/wonder-blocks-modal@8.7.1
    - @khanacademy/wonder-blocks-icon@5.3.15

## 1.0.9

### Patch Changes

- Updated dependencies [44bde5e]
- Updated dependencies [27a211d]
    - @khanacademy/wonder-blocks-tokens@16.5.0
    - @khanacademy/wonder-blocks-modal@8.7.0
    - @khanacademy/wonder-blocks-form@7.6.0
    - @khanacademy/wonder-blocks-icon@5.3.14
    - @khanacademy/wonder-blocks-styles@0.2.45

## 1.0.8

### Patch Changes

- Updated dependencies [245229a]
    - @khanacademy/wonder-blocks-tokens@16.4.1
    - @khanacademy/wonder-blocks-modal@8.6.5
    - @khanacademy/wonder-blocks-form@7.5.10
    - @khanacademy/wonder-blocks-icon@5.3.13
    - @khanacademy/wonder-blocks-styles@0.2.44

## 1.0.7

### Patch Changes

- Updated dependencies [0fadf9f]
- Updated dependencies [c1c74df]
- Updated dependencies [72c5272]
    - @khanacademy/wonder-blocks-form@7.5.9
    - @khanacademy/wonder-blocks-tokens@16.4.0
    - @khanacademy/wonder-blocks-modal@8.6.4
    - @khanacademy/wonder-blocks-icon@5.3.12
    - @khanacademy/wonder-blocks-styles@0.2.43

## 1.0.6

### Patch Changes

- Updated dependencies [40f217b]
    - @khanacademy/wonder-blocks-tokens@16.3.0
    - @khanacademy/wonder-blocks-form@7.5.8
    - @khanacademy/wonder-blocks-icon@5.3.11
    - @khanacademy/wonder-blocks-modal@8.6.3
    - @khanacademy/wonder-blocks-styles@0.2.42

## 1.0.5

### Patch Changes

- Updated dependencies [488728a]
- Updated dependencies [00e6dda]
    - @khanacademy/wonder-blocks-tokens@16.2.0
    - @khanacademy/wonder-blocks-form@7.5.7
    - @khanacademy/wonder-blocks-icon@5.3.10
    - @khanacademy/wonder-blocks-modal@8.6.2
    - @khanacademy/wonder-blocks-styles@0.2.41

## 1.0.4

### Patch Changes

- @khanacademy/wonder-blocks-modal@8.6.1

## 1.0.3

### Patch Changes

- Updated dependencies [cd3884c]
    - @khanacademy/wonder-blocks-modal@8.6.0

## 1.0.2

### Patch Changes

- Updated dependencies [358eb9b]
    - @khanacademy/wonder-blocks-tokens@16.1.0
    - @khanacademy/wonder-blocks-form@7.5.6
    - @khanacademy/wonder-blocks-icon@5.3.9
    - @khanacademy/wonder-blocks-modal@8.5.17
    - @khanacademy/wonder-blocks-styles@0.2.40

## 1.0.1

### Patch Changes

- Updated dependencies [c75abe9]
- Updated dependencies [c75abe9]
- Updated dependencies [530d692]
    - @khanacademy/wonder-blocks-tokens@16.0.0
    - @khanacademy/wonder-blocks-form@7.5.5
    - @khanacademy/wonder-blocks-icon@5.3.8
    - @khanacademy/wonder-blocks-modal@8.5.16
    - @khanacademy/wonder-blocks-styles@0.2.39

## 1.0.0

### Major Changes

- 76f6e41: Date picker bugfixes: change dateFormat to string formats only, adjust inline padding, remove default width, fix key handling so Escape will only close date picker overlay and not a parent modal

### Minor Changes

- 9fd7228: Adjusts input validation for text-based date formats, improves focus management of next/previous month buttons

## 0.1.3

### Patch Changes

- 12e04c3: Update component documentation for the `disabled` props to include details about `aria-disabled` being set internally to keep an element focusable while in a disabled state
- Updated dependencies [12e04c3]
    - @khanacademy/wonder-blocks-form@7.5.4
    - @khanacademy/wonder-blocks-modal@8.5.15

## 0.1.2

### Patch Changes

- 0cce8bf: Adds fixes for localized DatePicker inputs, which were hard-coded to English. Improves keyboard accessibility and validation for a variety of date formats.

## 0.1.1

### Patch Changes

- Updated dependencies [8bb7ada]
    - @khanacademy/wonder-blocks-tokens@15.0.0
    - @khanacademy/wonder-blocks-form@7.5.3
    - @khanacademy/wonder-blocks-icon@5.3.7
    - @khanacademy/wonder-blocks-modal@8.5.14
    - @khanacademy/wonder-blocks-styles@0.2.38

## 0.1.0

### Minor Changes

- d6ae5fb: Add new Date Picker package and related dev settings

### Patch Changes

- 07c38ec: Finalizes support for DatePicker Locales
- Updated dependencies [d6ae5fb]
    - @khanacademy/wonder-blocks-core@12.4.3
    - @khanacademy/wonder-blocks-form@7.5.2
    - @khanacademy/wonder-blocks-icon@5.3.6
    - @khanacademy/wonder-blocks-modal@8.5.13
    - @khanacademy/wonder-blocks-styles@0.2.37
    - @khanacademy/wonder-blocks-tokens@14.1.3
