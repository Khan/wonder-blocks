# @khanacademy/wonder-blocks-dropdown

## 12.0.4

### Patch Changes

- @khanacademy/wonder-blocks-form@8.0.3
- @khanacademy/wonder-blocks-modal@9.0.4
- @khanacademy/wonder-blocks-search-field@6.0.3

## 12.0.3

### Patch Changes

- Updated dependencies [2eaac55]
- Updated dependencies [72ab9fb]
    - @khanacademy/wonder-blocks-modal@9.0.3

## 12.0.2

### Patch Changes

- 8b6afd4: Restore the `react-router` peer dependency to `5.3.4`. The previous release declared `7.18.5` by mistake, which doesn't match the `react-router-dom` `5.3.4` peer and gives consumers an unmet peer warning on install.
- Updated dependencies [8b6afd4]
    - @khanacademy/wonder-blocks-button@12.0.2
    - @khanacademy/wonder-blocks-clickable@9.0.2
    - @khanacademy/wonder-blocks-core@13.1.1
    - @khanacademy/wonder-blocks-icon-button@13.0.2
    - @khanacademy/wonder-blocks-announcer@1.1.5
    - @khanacademy/wonder-blocks-cell@7.0.2
    - @khanacademy/wonder-blocks-form@8.0.2
    - @khanacademy/wonder-blocks-icon@7.0.2
    - @khanacademy/wonder-blocks-modal@9.0.2
    - @khanacademy/wonder-blocks-search-field@6.0.2
    - @khanacademy/wonder-blocks-typography@6.0.2

## 12.0.1

### Patch Changes

- e3d0f64: Pass the `FloatingReferenceAttributeName` attribute along, so these components can be the anchor of a `Tooltip`:

    - `Switch`, `Checkbox`, `Radio` and `Choice` apply it to their root element (their ref keeps pointing at the inner `<input>`), so the tooltip covers the whole control.
    - `DetailCell`, `CompactCell` and `ActionItem` apply it to their root element.
    - `ModalLauncher` passes it to the opener rendered by `children`.

- Updated dependencies [e3d0f64]
- Updated dependencies [107031d]
- Updated dependencies [d06a5e6]
    - @khanacademy/wonder-blocks-form@8.0.1
    - @khanacademy/wonder-blocks-cell@7.0.1
    - @khanacademy/wonder-blocks-modal@9.0.1
    - @khanacademy/wonder-blocks-core@13.1.0
    - @khanacademy/wonder-blocks-tokens@18.4.0
    - @khanacademy/wonder-blocks-search-field@6.0.1
    - @khanacademy/wonder-blocks-announcer@1.1.4
    - @khanacademy/wonder-blocks-button@12.0.1
    - @khanacademy/wonder-blocks-clickable@9.0.1
    - @khanacademy/wonder-blocks-icon@7.0.1
    - @khanacademy/wonder-blocks-icon-button@13.0.1
    - @khanacademy/wonder-blocks-typography@6.0.1
    - @khanacademy/wonder-blocks-styles@1.0.1

## 12.0.0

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

- be9c311: Migrate `Combobox` (with its live region and selected-items group) from
  Aphrodite to CSS Modules (WB-2485, CSS Modules Phase 5 / Wave H). The public
  API is unchanged, including the `style` override on the input, which still
  wins over the built-in styles.

    - `combobox.module.css`, `combobox-multiple-selection.module.css` and
      `combobox-live-region.module.css` replace the Aphrodite stylesheets. They
      read the same `--wb-*` / `--wb-c-dropdown-*` variables, so theming is
      unchanged.
    - Combobox overrides `View`, `TextField`, `IconButton`, `Button`, `Listbox`
      and `Cell` classes in the same `@layer shared`. Its rules nest under marker
      classes (`.root` on the wrapper and the selected-items group, `.menu` on the
      portaled listbox) so they win on specificity rather than stylesheet load
      order. The input and toggle-button state resets repeat the `TextField` /
      `IconButton` state selectors under the marker, so they keep beating them as
      the unlayered Aphrodite styles did.
    - The package now ships its bundled stylesheet at `dist/index.css`, which the
      JS entry imports automatically.

- b8a32c8: Migrate `DropdownCore` (the menu shared by `SingleSelect`, `MultiSelect` and
  `ActionMenu`) and `ActionMenu` from Aphrodite to CSS Modules (WB-2485, CSS
  Modules Phase 5 / Wave H). The public API is unchanged, including the `style` and
  `dropdownStyle` overrides, which still win over the built-in styles.

    - `dropdown-core.module.css` and `action-menu.module.css` replace the
      Aphrodite stylesheets. They read the same `--wb-*` / `--wb-c-dropdown-*`
      variables, so theming is unchanged.
    - The menu container is portaled, so its rules nest under a `.menu` marker
      class on the container. They override `View`, `BodyText` and `SearchField`
      classes in the same `@layer shared` on specificity, not stylesheet load
      order.
    - Removed unused Aphrodite styles (`srOnly` in DropdownCore; `caret` and
      `opener` in ActionMenu).
    - The package now ships its bundled stylesheet at `dist/index.css`, which the
      JS entry imports automatically.

- 14e0d32: Migrate `OptionItem`, `ActionItem`, `SeparatorItem` and `Listbox` (plus the
  internal `Check` / `Checkbox` indicators) from Aphrodite to CSS Modules
  (WB-2485, CSS Modules Phase 5 / Wave H). The public API is unchanged: same
  props, same DOM structure, same `style` overrides.

    - Each component gets its own module (`option-item`, `check`, `checkbox`,
      `action-item`, `separator-item` and `listbox` `.module.css`), replacing
      the Aphrodite stylesheets. They read the same `--wb-*` / `--wb-c-dropdown-*` variables, so
      theming (default / thunderblocks / syl-dark) is unchanged.
    - The items override `Cell`, `View`, `PhosphorIcon` and `BodyText` classes,
      which live in the same `@layer shared`. Every rule is nested under a `.root`
      marker class so it wins on specificity, not on stylesheet load order. The
      Aphrodite version was unlayered `!important` and beat every Cell state rule,
      so the item focus/press rules also cover Cell's `:focus-visible:active`
      combination.
    - The dropdown theme adds `item.sizing.height` (40px), exposed to CSS as
      `--wb-c-dropdown-item-sizing-height`. `ActionItem` reads its minimum height
      from it, and `DROPDOWN_ITEM_HEIGHT` in JS comes from the same value, so the
      two can't drift apart.
    - The package now ships its bundled stylesheet at `dist/index.css`, which the
      JS entry imports automatically.
    - **Behavior change:** a consumer `style` passed to `Listbox` that sets `color`
      now also applies when the listbox is disabled. Before, the disabled colour
      won. Consumer overrides are unlayered and now outrank the component's
      layered state styles for the same property.

- d5316c4: Migrate `SelectOpener` (the default `SingleSelect` / `MultiSelect` opener) and
  `CustomOpener` from Aphrodite to CSS Modules (WB-2485, CSS Modules Phase 5 /
  Wave H). The public API is unchanged.

    - `select-opener.module.css` and `custom-opener.module.css` replace the
      Aphrodite stylesheets. They read the same `--wb-*` / `--wb-c-dropdown-*`
      variables, so theming is unchanged. Focus rings use the shared
      `--wb-focus-visible` mixin.
    - The opener's modifier classes are declared in the old style-array order, so
      every combination of disabled / readOnly / error / placeholder / pressed
      resolves as before.
    - The package now ships its bundled stylesheet at `dist/index.css`, which the
      JS entry imports automatically. It's also exported as the
      `@khanacademy/wonder-blocks-dropdown/css` subpath, and `sideEffects` is set
      so bundlers keep the side-effect import.
    - Note for apps with global button CSS: Aphrodite emitted the opener styles
      unlayered and with `!important`, whereas the CSS Modules build emits them in
      `@layer shared`. Unlayered page CSS that targets `button` or
      `[type="button"]` (e.g. Tailwind v3 preflight, normalize.css, legacy
      `button {}` rules) now wins over `SelectOpener` and `CustomOpener` styles
      such as border, background, padding and color, regardless of specificity.
      Scope that CSS or move it into a cascade layer.
    - **Behavior change:** if a `CustomOpener` consumer's `styles.root` sets
      `outline` or `box-shadow` at rest, that value now also applies while the
      opener is focused, replacing the built-in focus ring. Before, the built-in
      `:focus-visible` ring won. Consumer styles are unlayered and now outrank the
      component's layered state styles for the same property. Consumers that want
      a custom resting `box-shadow` and the WB focus ring should set the ring on
      their own `:focus-visible`.

### Patch Changes

- 9652f57: Load each package's CSS after the CSS of the Wonder Blocks packages it depends
  on. The published JS imported its own `index.css` before its dependencies, so
  bundlers emitted, for example, Button's CSS before Typography's. Both sit in
  `@layer shared` with single-class selectors, so the later `BodyText` rule won and
  Button labels lost their own `font-weight`, `line-height` and `font-size`. The CSS
  import now comes after the dependency imports, matching the source order that
  Storybook already uses.
- aa5a8e1: Drop `aphrodite` from `peerDependencies`. These packages no longer import it
  since their move to CSS Modules. Aphrodite styles passed through `style` props
  still work: `@khanacademy/wonder-blocks-core`, which processes them, keeps
  `aphrodite` as a peer dependency.
- f52e4cd: List the `types` condition first in the `.` export of the package.json (where it wasn't already), so TypeScript picks it before `import`/`require`. Make the `./css` export conditional: `import` now resolves to `dist/es/index.css`, the copy the ESM entry already loads, so importing `./css` alongside the components no longer loads the CSS twice. `require` still resolves to `dist/index.css`.
- 9c09ca7: Fix Stylelint warnings: use the `border.width.thin` and `border.width.medium` tokens, the `semanticColor.core.transparent` token, and logical properties (`inline-size`/`block-size`) instead of raw values and physical properties, and document the intentional raw values. Rendering is unchanged; the hashed class names change.
- b9156f8: Declare `@khanacademy/wonder-blocks-button` as a dependency. `ActionMenu`'s
  opener and `Combobox`'s selected items import `Button`, but the package
  didn't list it, so the build bundled a private copy of `Button` (its JS and,
  since Button's move to CSS Modules, its stylesheet) into the dropdown dist.
  `Button` is now imported from the shared package instead.
- Updated dependencies [0c6d97d]
- Updated dependencies [185dbbc]
- Updated dependencies [0b6c478]
- Updated dependencies [26cbb7b]
- Updated dependencies [126a604]
- Updated dependencies [9652f57]
- Updated dependencies [aa5a8e1]
- Updated dependencies [f52e4cd]
- Updated dependencies [f52e4cd]
- Updated dependencies [f52e4cd]
- Updated dependencies [647e025]
- Updated dependencies [b66b7b7]
- Updated dependencies [bfd43de]
- Updated dependencies [e5b3a5e]
- Updated dependencies [b43cd7b]
- Updated dependencies [3e08381]
- Updated dependencies [dbb8f0f]
- Updated dependencies [7afdf5c]
- Updated dependencies [378e580]
- Updated dependencies [64734d2]
- Updated dependencies [6eb8e6d]
- Updated dependencies [958a36b]
- Updated dependencies [ea22448]
- Updated dependencies [82ae405]
- Updated dependencies [ad52f4b]
- Updated dependencies [9c09ca7]
- Updated dependencies [a1002be]
- Updated dependencies [e4f0a12]
- Updated dependencies [e4f0a12]
- Updated dependencies [415b002]
- Updated dependencies [44dac93]
    - @khanacademy/wonder-blocks-tokens@18.3.0
    - @khanacademy/wonder-blocks-modal@9.0.0
    - @khanacademy/wonder-blocks-core@13.0.0
    - @khanacademy/wonder-blocks-cell@7.0.0
    - @khanacademy/wonder-blocks-clickable@9.0.0
    - @khanacademy/wonder-blocks-button@12.0.0
    - @khanacademy/wonder-blocks-form@8.0.0
    - @khanacademy/wonder-blocks-icon-button@13.0.0
    - @khanacademy/wonder-blocks-icon@7.0.0
    - @khanacademy/wonder-blocks-search-field@6.0.0
    - @khanacademy/wonder-blocks-typography@6.0.0
    - @khanacademy/wonder-blocks-styles@1.0.0
    - @khanacademy/wonder-blocks-announcer@1.1.3

## 11.0.4

### Patch Changes

- @khanacademy/wonder-blocks-form@7.7.9
- @khanacademy/wonder-blocks-modal@8.10.7
- @khanacademy/wonder-blocks-search-field@5.2.9

## 11.0.3

### Patch Changes

- Updated dependencies [d4df210]
    - @khanacademy/wonder-blocks-tokens@18.2.1
    - @khanacademy/wonder-blocks-button@11.7.15
    - @khanacademy/wonder-blocks-cell@6.4.2
    - @khanacademy/wonder-blocks-clickable@8.3.4
    - @khanacademy/wonder-blocks-form@7.7.8
    - @khanacademy/wonder-blocks-icon@6.0.5
    - @khanacademy/wonder-blocks-icon-button@12.0.4
    - @khanacademy/wonder-blocks-modal@8.10.6
    - @khanacademy/wonder-blocks-search-field@5.2.8
    - @khanacademy/wonder-blocks-styles@0.4.3
    - @khanacademy/wonder-blocks-typography@5.0.8
    - @khanacademy/wonder-blocks-announcer@1.1.2

## 11.0.2

### Patch Changes

- Updated dependencies [6f254fe]
    - @khanacademy/wonder-blocks-tokens@18.2.0
    - @khanacademy/wonder-blocks-button@11.7.14
    - @khanacademy/wonder-blocks-cell@6.4.1
    - @khanacademy/wonder-blocks-clickable@8.3.3
    - @khanacademy/wonder-blocks-form@7.7.7
    - @khanacademy/wonder-blocks-icon@6.0.4
    - @khanacademy/wonder-blocks-icon-button@12.0.3
    - @khanacademy/wonder-blocks-modal@8.10.5
    - @khanacademy/wonder-blocks-search-field@5.2.7
    - @khanacademy/wonder-blocks-styles@0.4.2
    - @khanacademy/wonder-blocks-typography@5.0.7
    - @khanacademy/wonder-blocks-announcer@1.1.2

## 11.0.1

### Patch Changes

- Updated dependencies [f95f310]
    - @khanacademy/wonder-blocks-modal@8.10.4

## 11.0.0

### Major Changes

- 4e011ea: `OptionItem` and `ActionItem` now forward their `ref` to the item's root DOM element (the underlying `DetailCell`: a `<button>`, or an `<a>` for an `ActionItem` with `href`) instead of exposing the component instance.

    Breaking changes:

    - `ref.current` on an `OptionItem` or `ActionItem` is now an `HTMLElement`, not a class instance. Code that called instance methods (e.g. `handleClick`) or read `props` from the instance must use the element instead. Code that passed the instance to `ReactDOM.findDOMNode` can use `ref.current` directly.
    - `OptionItem` and `ActionItem` are no longer classes: they can't be extended, used with `instanceof`, or used as an instance type (e.g. `React.RefObject<OptionItem>`), and they no longer have a `defaultProps` static.
    - `OptionItem.isClassOf`, `ActionItem.isClassOf` and `SeparatorItem.isClassOf` are renamed to `isComponentOf`, matching `ModalContent.isComponentOf` and `ModalFooter.isComponentOf`. They work the same way.
    - `DropdownCore` now focuses items using the element from their ref instead of `ReactDOM.findDOMNode`. A custom component passed as a `SingleSelect`, `MultiSelect` or `ActionMenu` item must forward its ref to a DOM element to receive keyboard focus; a class component that doesn't is skipped.

### Patch Changes

- Updated dependencies [4e011ea]
    - @khanacademy/wonder-blocks-cell@6.4.0

## 10.14.2

### Patch Changes

- 8739d20: Remove the unused `@khanacademy/wonder-blocks-pill` dependency.

## 10.14.1

### Patch Changes

- Updated dependencies [3652e16]
- Updated dependencies [53fee3b]
    - @khanacademy/wonder-blocks-cell@6.3.0
    - @khanacademy/wonder-blocks-config@0.7.1
    - @khanacademy/wonder-blocks-form@7.7.6
    - @khanacademy/wonder-blocks-modal@8.10.3
    - @khanacademy/wonder-blocks-search-field@5.2.6
    - @khanacademy/wonder-blocks-pill@3.1.83

## 10.14.0

### Minor Changes

- a2504f1: The default labels and screen reader announcements in `Combobox` now read translated strings from `WonderBlocksConfigProvider`. The `labels` prop overrides the built-in translations. An empty label falls back to the built-in translation. The `labels` prop now accepts a partial object, so you only need to pass the labels you want to override.

    Combobox announcements now use the correct singular grammar: "1 selected option." and "1 result available." instead of "1 selected options." and "1 results available.".

- 63e8d90: The default labels, screen reader announcements and required field error message in `SingleSelect` and `MultiSelect` now read translated strings from `WonderBlocksConfigProvider`. The `labels` and `required` props override the built-in translations. An empty label falls back to the built-in translation. The `labels` prop of `SingleSelect` now accepts a partial object, so you only need to pass the labels you want to override.

    Changes to the `labels` prop of `SingleSelect` and `MultiSelect` now always update the search field's placeholder and clear button label. Before, they only updated when the set of focusable options also changed while the menu was open.

### Patch Changes

- Updated dependencies [a2504f1]
- Updated dependencies [63e8d90]
    - @khanacademy/wonder-blocks-config@0.7.0
    - @khanacademy/wonder-blocks-form@7.7.5
    - @khanacademy/wonder-blocks-modal@8.10.2
    - @khanacademy/wonder-blocks-search-field@5.2.5
    - @khanacademy/wonder-blocks-pill@3.1.82

## 10.13.7

### Patch Changes

- @khanacademy/wonder-blocks-form@7.7.4
- @khanacademy/wonder-blocks-modal@8.10.1
- @khanacademy/wonder-blocks-search-field@5.2.4
- @khanacademy/wonder-blocks-pill@3.1.81

## 10.13.6

### Patch Changes

- @khanacademy/wonder-blocks-pill@3.1.80

## 10.13.5

### Patch Changes

- Updated dependencies [8e11e83]
    - @khanacademy/wonder-blocks-modal@8.10.0
    - @khanacademy/wonder-blocks-form@7.7.3
    - @khanacademy/wonder-blocks-search-field@5.2.3

## 10.13.4

### Patch Changes

- cbdc909: Declare `@khanacademy/wonder-blocks-button` as a dependency. Dropdown imports `Button`, and without the dependency its build bundled its own copy of `Button`.
- Updated dependencies [cbdc909]
    - @khanacademy/wonder-blocks-tokens@18.1.0
    - @khanacademy/wonder-blocks-button@11.7.13
    - @khanacademy/wonder-blocks-cell@6.2.15
    - @khanacademy/wonder-blocks-clickable@8.3.2
    - @khanacademy/wonder-blocks-form@7.7.2
    - @khanacademy/wonder-blocks-icon@6.0.3
    - @khanacademy/wonder-blocks-icon-button@12.0.2
    - @khanacademy/wonder-blocks-modal@8.9.2
    - @khanacademy/wonder-blocks-pill@3.1.79
    - @khanacademy/wonder-blocks-search-field@5.2.2
    - @khanacademy/wonder-blocks-styles@0.4.1
    - @khanacademy/wonder-blocks-typography@5.0.6
    - @khanacademy/wonder-blocks-announcer@1.1.2

## 10.13.3

### Patch Changes

- @khanacademy/wonder-blocks-form@7.7.1
- @khanacademy/wonder-blocks-modal@8.9.1
- @khanacademy/wonder-blocks-search-field@5.2.1

## 10.13.2

### Patch Changes

- Updated dependencies [9ec3189]
- Updated dependencies [355f6e1]
    - @khanacademy/wonder-blocks-form@7.7.0
    - @khanacademy/wonder-blocks-search-field@5.2.0

## 10.13.1

### Patch Changes

- 4421914: Convert `DropdownCore` from a class component to a functional component

## 10.13.0

### Minor Changes

- 4aef2da: `ActionMenu` now forwards its `ref` to the opener's DOM element.

    This lets components that anchor to their trigger, like `Popover`, wrap an `ActionMenu` directly, because `ActionMenu` can now receive the ref they inject.

    `ActionMenu` also no longer uses `ReactDOM.findDOMNode` (removed in React 19) to find its opener. The default opener forwards its ref to the underlying `Button`. Custom openers are resolved from the ref when it reaches a DOM element, and otherwise from the opener `id` that `DropdownOpener` puts on the element.

## 10.12.7

### Patch Changes

- Updated dependencies [c56e31b]
    - @khanacademy/wonder-blocks-modal@8.9.0

## 10.12.6

### Patch Changes

- Updated dependencies [66bae92]
    - @khanacademy/wonder-blocks-styles@0.4.0
    - @khanacademy/wonder-blocks-clickable@8.3.1
    - @khanacademy/wonder-blocks-cell@6.2.14
    - @khanacademy/wonder-blocks-icon-button@12.0.1
    - @khanacademy/wonder-blocks-modal@8.8.4
    - @khanacademy/wonder-blocks-pill@3.1.78
    - @khanacademy/wonder-blocks-form@7.6.15
    - @khanacademy/wonder-blocks-announcer@1.1.2
    - @khanacademy/wonder-blocks-search-field@5.1.85

## 10.12.5

### Patch Changes

- Updated dependencies [849def2]
- Updated dependencies [8ac496e]
    - @khanacademy/wonder-blocks-icon-button@12.0.0
    - @khanacademy/wonder-blocks-clickable@8.3.0
    - @khanacademy/wonder-blocks-styles@0.3.0
    - @khanacademy/wonder-blocks-cell@6.2.13
    - @khanacademy/wonder-blocks-modal@8.8.3
    - @khanacademy/wonder-blocks-search-field@5.1.84
    - @khanacademy/wonder-blocks-form@7.6.14
    - @khanacademy/wonder-blocks-pill@3.1.77
    - @khanacademy/wonder-blocks-announcer@1.1.2

## 10.12.4

### Patch Changes

- Updated dependencies [04522d4]
- Updated dependencies [5b4fed3]
    - @khanacademy/wonder-blocks-tokens@18.0.0
    - @khanacademy/wonder-blocks-cell@6.2.12
    - @khanacademy/wonder-blocks-clickable@8.2.11
    - @khanacademy/wonder-blocks-form@7.6.13
    - @khanacademy/wonder-blocks-icon@6.0.2
    - @khanacademy/wonder-blocks-icon-button@11.5.1
    - @khanacademy/wonder-blocks-modal@8.8.2
    - @khanacademy/wonder-blocks-pill@3.1.76
    - @khanacademy/wonder-blocks-search-field@5.1.83
    - @khanacademy/wonder-blocks-styles@0.2.54
    - @khanacademy/wonder-blocks-typography@5.0.5
    - @khanacademy/wonder-blocks-core@12.5.0
    - @khanacademy/wonder-blocks-timing@7.1.0
    - @khanacademy/wonder-blocks-announcer@1.1.2

## 10.12.3

### Patch Changes

- Updated dependencies [63dcc94]
- Updated dependencies [5dd4192]
    - @khanacademy/wonder-blocks-core@12.5.0
    - @khanacademy/wonder-blocks-modal@8.8.1
    - @khanacademy/wonder-blocks-icon-button@11.5.0
    - @khanacademy/wonder-blocks-announcer@1.1.2
    - @khanacademy/wonder-blocks-cell@6.2.11
    - @khanacademy/wonder-blocks-clickable@8.2.10
    - @khanacademy/wonder-blocks-form@7.6.12
    - @khanacademy/wonder-blocks-icon@6.0.1
    - @khanacademy/wonder-blocks-pill@3.1.75
    - @khanacademy/wonder-blocks-search-field@5.1.82
    - @khanacademy/wonder-blocks-typography@5.0.4

## 10.12.2

### Patch Changes

- Updated dependencies [e11b241]
    - @khanacademy/wonder-blocks-modal@8.8.0

## 10.12.1

### Patch Changes

- Updated dependencies [a1f5a09]
    - @khanacademy/wonder-blocks-icon@6.0.0
    - @khanacademy/wonder-blocks-form@7.6.11
    - @khanacademy/wonder-blocks-icon-button@11.4.6
    - @khanacademy/wonder-blocks-search-field@5.1.81
    - @khanacademy/wonder-blocks-announcer@1.1.1
    - @khanacademy/wonder-blocks-modal@8.7.12
    - @khanacademy/wonder-blocks-pill@3.1.74

## 10.12.0

### Minor Changes

- ded1be1: Allow more aria attributes on combobox & consume "style" prop that was ignored

### Patch Changes

- b67be5c: SingleSelect / MultiSelect: label the listbox with the same name as the opener so the options have context in a screen reader. The name comes from the opener's associated `<label>` element (e.g. from `LabeledField`), the select's `aria-labelledby`, or its `aria-label`.

## 10.11.8

### Patch Changes

- Updated dependencies [357a19c]
- Updated dependencies [6e4158c]
    - @khanacademy/wonder-blocks-tokens@17.3.0
    - @khanacademy/wonder-blocks-cell@6.2.10
    - @khanacademy/wonder-blocks-clickable@8.2.9
    - @khanacademy/wonder-blocks-form@7.6.10
    - @khanacademy/wonder-blocks-icon@5.3.23
    - @khanacademy/wonder-blocks-icon-button@11.4.5
    - @khanacademy/wonder-blocks-modal@8.7.11
    - @khanacademy/wonder-blocks-pill@3.1.73
    - @khanacademy/wonder-blocks-search-field@5.1.80
    - @khanacademy/wonder-blocks-styles@0.2.53
    - @khanacademy/wonder-blocks-typography@5.0.3
    - @khanacademy/wonder-blocks-announcer@1.1.1

## 10.11.7

### Patch Changes

- Updated dependencies [3e7925e]
    - @khanacademy/wonder-blocks-tokens@17.2.0
    - @khanacademy/wonder-blocks-cell@6.2.9
    - @khanacademy/wonder-blocks-clickable@8.2.8
    - @khanacademy/wonder-blocks-form@7.6.9
    - @khanacademy/wonder-blocks-icon@5.3.22
    - @khanacademy/wonder-blocks-icon-button@11.4.4
    - @khanacademy/wonder-blocks-modal@8.7.10
    - @khanacademy/wonder-blocks-pill@3.1.72
    - @khanacademy/wonder-blocks-search-field@5.1.79
    - @khanacademy/wonder-blocks-styles@0.2.52
    - @khanacademy/wonder-blocks-typography@5.0.2
    - @khanacademy/wonder-blocks-announcer@1.1.1

## 10.11.6

### Patch Changes

- Updated dependencies [dfcf49b]
    - @khanacademy/wonder-blocks-tokens@17.1.0
    - @khanacademy/wonder-blocks-cell@6.2.8
    - @khanacademy/wonder-blocks-clickable@8.2.7
    - @khanacademy/wonder-blocks-form@7.6.8
    - @khanacademy/wonder-blocks-icon@5.3.21
    - @khanacademy/wonder-blocks-icon-button@11.4.3
    - @khanacademy/wonder-blocks-modal@8.7.9
    - @khanacademy/wonder-blocks-pill@3.1.71
    - @khanacademy/wonder-blocks-search-field@5.1.78
    - @khanacademy/wonder-blocks-styles@0.2.51
    - @khanacademy/wonder-blocks-typography@5.0.1
    - @khanacademy/wonder-blocks-announcer@1.1.1

## 10.11.5

### Patch Changes

- Updated dependencies [f1cd1ce]
- Updated dependencies [9d8e5e3]
- Updated dependencies [9d8e5e3]
    - @khanacademy/wonder-blocks-icon@5.3.20
    - @khanacademy/wonder-blocks-tokens@17.0.0
    - @khanacademy/wonder-blocks-typography@5.0.0
    - @khanacademy/wonder-blocks-announcer@1.1.1
    - @khanacademy/wonder-blocks-form@7.6.7
    - @khanacademy/wonder-blocks-icon-button@11.4.2
    - @khanacademy/wonder-blocks-search-field@5.1.77
    - @khanacademy/wonder-blocks-cell@6.2.7
    - @khanacademy/wonder-blocks-clickable@8.2.6
    - @khanacademy/wonder-blocks-modal@8.7.8
    - @khanacademy/wonder-blocks-pill@3.1.70
    - @khanacademy/wonder-blocks-styles@0.2.50

## 10.11.4

### Patch Changes

- 77ba389: Fixes a bug in MultiSelect with incorrect screen reader announcements for more than 2 items

## 10.11.3

### Patch Changes

- Updated dependencies [0735aef]
    - @khanacademy/wonder-blocks-tokens@16.8.1
    - @khanacademy/wonder-blocks-cell@6.2.6
    - @khanacademy/wonder-blocks-clickable@8.2.5
    - @khanacademy/wonder-blocks-form@7.6.6
    - @khanacademy/wonder-blocks-icon@5.3.19
    - @khanacademy/wonder-blocks-icon-button@11.4.1
    - @khanacademy/wonder-blocks-modal@8.7.7
    - @khanacademy/wonder-blocks-pill@3.1.69
    - @khanacademy/wonder-blocks-search-field@5.1.76
    - @khanacademy/wonder-blocks-styles@0.2.49
    - @khanacademy/wonder-blocks-typography@4.3.9
    - @khanacademy/wonder-blocks-announcer@1.1.1

## 10.11.2

### Patch Changes

- Updated dependencies [48a4552]
    - @khanacademy/wonder-blocks-icon-button@11.4.0
    - @khanacademy/wonder-blocks-modal@8.7.6
    - @khanacademy/wonder-blocks-search-field@5.1.75

## 10.11.1

### Patch Changes

- Updated dependencies [f13552a]
    - @khanacademy/wonder-blocks-tokens@16.8.0
    - @khanacademy/wonder-blocks-cell@6.2.5
    - @khanacademy/wonder-blocks-clickable@8.2.4
    - @khanacademy/wonder-blocks-form@7.6.5
    - @khanacademy/wonder-blocks-icon@5.3.18
    - @khanacademy/wonder-blocks-icon-button@11.3.5
    - @khanacademy/wonder-blocks-modal@8.7.5
    - @khanacademy/wonder-blocks-pill@3.1.68
    - @khanacademy/wonder-blocks-search-field@5.1.74
    - @khanacademy/wonder-blocks-styles@0.2.48
    - @khanacademy/wonder-blocks-typography@4.3.8
    - @khanacademy/wonder-blocks-announcer@1.1.1

## 10.11.0

### Minor Changes

- 8413cfe: Combobox: Add support for `aria-label`

### Patch Changes

- e6c705d: Combobox: Reset boxshadow of TextField
- 5928e1c: Combobox: Remove state styling for the dropdown button and the internal text field
- 022e775: SingleSelect and MultiSelect opener - Updating styles:
    - Use `semanticColor.core.foreground.neutral.default` for the dropdown icon in all themes
    - Fixed `placeholder` styling in selects when the field is `disabled` or `readOnly`
    - Improved the `press + focus` styling to work with `syl-dark`
- Updated dependencies [c033245]
- Updated dependencies [ddcaaeb]
- Updated dependencies [1921d68]
- Updated dependencies [0907f64]
- Updated dependencies [9773405]
- Updated dependencies [e6c705d]
- Updated dependencies [9773405]
- Updated dependencies [fcf3bb1]
- Updated dependencies [022e775]
- Updated dependencies [e181c15]
- Updated dependencies [29ae44b]
- Updated dependencies [dd15fbf]
- Updated dependencies [c033245]
- Updated dependencies [a2bbc0a]
    - @khanacademy/wonder-blocks-modal@8.7.4
    - @khanacademy/wonder-blocks-icon@5.3.17
    - @khanacademy/wonder-blocks-pill@3.1.67
    - @khanacademy/wonder-blocks-tokens@16.7.0
    - @khanacademy/wonder-blocks-icon-button@11.3.4
    - @khanacademy/wonder-blocks-form@7.6.4
    - @khanacademy/wonder-blocks-search-field@5.1.73
    - @khanacademy/wonder-blocks-cell@6.2.4
    - @khanacademy/wonder-blocks-clickable@8.2.3
    - @khanacademy/wonder-blocks-styles@0.2.47
    - @khanacademy/wonder-blocks-typography@4.3.7
    - @khanacademy/wonder-blocks-announcer@1.1.1

## 10.10.0

### Minor Changes

- d69335d: Add new CustomOpener component for custom Dropdowns

### Patch Changes

- Updated dependencies [d69335d]
- Updated dependencies [34d66ac]
    - @khanacademy/wonder-blocks-icon-button@11.3.3
    - @khanacademy/wonder-blocks-clickable@8.2.2
    - @khanacademy/wonder-blocks-modal@8.7.3
    - @khanacademy/wonder-blocks-search-field@5.1.72
    - @khanacademy/wonder-blocks-cell@6.2.3
    - @khanacademy/wonder-blocks-form@7.6.3
    - @khanacademy/wonder-blocks-pill@3.1.66
    - @khanacademy/wonder-blocks-core@12.4.4
    - @khanacademy/wonder-blocks-timing@7.1.0
    - @khanacademy/wonder-blocks-announcer@1.1.1

## 10.9.2

### Patch Changes

- 1fdc9db: Fix arrow key navigation from search field in filterable dropdowns. When `isFilterable` is `true` and the dropdown opens with focus on the search field, pressing ArrowUp/ArrowDown now correctly moves focus to the dropdown items.
- Updated dependencies [a676ce6]
    - @khanacademy/wonder-blocks-tokens@16.6.0
    - @khanacademy/wonder-blocks-cell@6.2.2
    - @khanacademy/wonder-blocks-clickable@8.2.1
    - @khanacademy/wonder-blocks-form@7.6.2
    - @khanacademy/wonder-blocks-icon@5.3.16
    - @khanacademy/wonder-blocks-icon-button@11.3.2
    - @khanacademy/wonder-blocks-modal@8.7.2
    - @khanacademy/wonder-blocks-pill@3.1.65
    - @khanacademy/wonder-blocks-search-field@5.1.71
    - @khanacademy/wonder-blocks-styles@0.2.46
    - @khanacademy/wonder-blocks-typography@4.3.6

## 10.9.1

### Patch Changes

- 40cb70f: Add `require-logical-properties-for-rtl` ESLint rule to `eslint-plugin-wonder-blocks` recommended config, and migrate all Wonder Blocks component source files to use CSS logical properties for improved RTL layout support.
- 40cb70f: Enable RTL logical-properties ESLint rule in recommended config
- Updated dependencies [40cb70f]
- Updated dependencies [40cb70f]
- Updated dependencies [c97ece4]
    - @khanacademy/wonder-blocks-cell@6.2.1
    - @khanacademy/wonder-blocks-core@12.4.4
    - @khanacademy/wonder-blocks-form@7.6.1
    - @khanacademy/wonder-blocks-modal@8.7.1
    - @khanacademy/wonder-blocks-clickable@8.2.0
    - @khanacademy/wonder-blocks-announcer@1.1.1
    - @khanacademy/wonder-blocks-icon@5.3.15
    - @khanacademy/wonder-blocks-icon-button@11.3.1
    - @khanacademy/wonder-blocks-pill@3.1.64
    - @khanacademy/wonder-blocks-search-field@5.1.70
    - @khanacademy/wonder-blocks-typography@4.3.5

## 10.9.0

### Minor Changes

- 27a211d: Add support for SYL Dark theme

### Patch Changes

- Updated dependencies [44bde5e]
- Updated dependencies [27a211d]
    - @khanacademy/wonder-blocks-tokens@16.5.0
    - @khanacademy/wonder-blocks-icon-button@11.3.0
    - @khanacademy/wonder-blocks-modal@8.7.0
    - @khanacademy/wonder-blocks-cell@6.2.0
    - @khanacademy/wonder-blocks-form@7.6.0
    - @khanacademy/wonder-blocks-clickable@8.1.10
    - @khanacademy/wonder-blocks-icon@5.3.14
    - @khanacademy/wonder-blocks-pill@3.1.63
    - @khanacademy/wonder-blocks-search-field@5.1.69
    - @khanacademy/wonder-blocks-styles@0.2.45
    - @khanacademy/wonder-blocks-typography@4.3.4

## 10.8.9

### Patch Changes

- Updated dependencies [f2b8006]
- Updated dependencies [245229a]
    - @khanacademy/wonder-blocks-timing@7.1.0
    - @khanacademy/wonder-blocks-tokens@16.4.1
    - @khanacademy/wonder-blocks-modal@8.6.5
    - @khanacademy/wonder-blocks-cell@6.1.15
    - @khanacademy/wonder-blocks-clickable@8.1.9
    - @khanacademy/wonder-blocks-form@7.5.10
    - @khanacademy/wonder-blocks-icon@5.3.13
    - @khanacademy/wonder-blocks-icon-button@11.2.4
    - @khanacademy/wonder-blocks-pill@3.1.62
    - @khanacademy/wonder-blocks-search-field@5.1.68
    - @khanacademy/wonder-blocks-styles@0.2.44
    - @khanacademy/wonder-blocks-typography@4.3.3

## 10.8.8

### Patch Changes

- Updated dependencies [0fadf9f]
- Updated dependencies [c1c74df]
- Updated dependencies [72c5272]
    - @khanacademy/wonder-blocks-form@7.5.9
    - @khanacademy/wonder-blocks-search-field@5.1.67
    - @khanacademy/wonder-blocks-tokens@16.4.0
    - @khanacademy/wonder-blocks-modal@8.6.4
    - @khanacademy/wonder-blocks-pill@3.1.61
    - @khanacademy/wonder-blocks-cell@6.1.14
    - @khanacademy/wonder-blocks-clickable@8.1.8
    - @khanacademy/wonder-blocks-icon@5.3.12
    - @khanacademy/wonder-blocks-icon-button@11.2.3
    - @khanacademy/wonder-blocks-styles@0.2.43
    - @khanacademy/wonder-blocks-typography@4.3.2

## 10.8.7

### Patch Changes

- Updated dependencies [40f217b]
    - @khanacademy/wonder-blocks-tokens@16.3.0
    - @khanacademy/wonder-blocks-cell@6.1.13
    - @khanacademy/wonder-blocks-clickable@8.1.7
    - @khanacademy/wonder-blocks-form@7.5.8
    - @khanacademy/wonder-blocks-icon@5.3.11
    - @khanacademy/wonder-blocks-icon-button@11.2.2
    - @khanacademy/wonder-blocks-modal@8.6.3
    - @khanacademy/wonder-blocks-pill@3.1.60
    - @khanacademy/wonder-blocks-search-field@5.1.66
    - @khanacademy/wonder-blocks-styles@0.2.42
    - @khanacademy/wonder-blocks-typography@4.3.1

## 10.8.6

### Patch Changes

- Updated dependencies [22cdea4]
    - @khanacademy/wonder-blocks-pill@3.1.59

## 10.8.5

### Patch Changes

- Updated dependencies [488728a]
- Updated dependencies [00e6dda]
- Updated dependencies [00e6dda]
    - @khanacademy/wonder-blocks-tokens@16.2.0
    - @khanacademy/wonder-blocks-search-field@5.1.65
    - @khanacademy/wonder-blocks-form@7.5.7
    - @khanacademy/wonder-blocks-typography@4.3.0
    - @khanacademy/wonder-blocks-cell@6.1.12
    - @khanacademy/wonder-blocks-clickable@8.1.6
    - @khanacademy/wonder-blocks-icon@5.3.10
    - @khanacademy/wonder-blocks-icon-button@11.2.1
    - @khanacademy/wonder-blocks-modal@8.6.2
    - @khanacademy/wonder-blocks-pill@3.1.58
    - @khanacademy/wonder-blocks-styles@0.2.41

## 10.8.4

### Patch Changes

- Updated dependencies [d3d2580]
    - @khanacademy/wonder-blocks-icon-button@11.2.0
    - @khanacademy/wonder-blocks-modal@8.6.1
    - @khanacademy/wonder-blocks-search-field@5.1.64

## 10.8.3

### Patch Changes

- Updated dependencies [cd3884c]
    - @khanacademy/wonder-blocks-announcer@1.1.0
    - @khanacademy/wonder-blocks-modal@8.6.0

## 10.8.2

### Patch Changes

- Updated dependencies [358eb9b]
    - @khanacademy/wonder-blocks-tokens@16.1.0
    - @khanacademy/wonder-blocks-cell@6.1.11
    - @khanacademy/wonder-blocks-clickable@8.1.5
    - @khanacademy/wonder-blocks-form@7.5.6
    - @khanacademy/wonder-blocks-icon@5.3.9
    - @khanacademy/wonder-blocks-icon-button@11.1.6
    - @khanacademy/wonder-blocks-modal@8.5.17
    - @khanacademy/wonder-blocks-pill@3.1.57
    - @khanacademy/wonder-blocks-search-field@5.1.63
    - @khanacademy/wonder-blocks-styles@0.2.40
    - @khanacademy/wonder-blocks-typography@4.2.31

## 10.8.1

### Patch Changes

- Updated dependencies [c75abe9]
- Updated dependencies [c75abe9]
- Updated dependencies [530d692]
    - @khanacademy/wonder-blocks-tokens@16.0.0
    - @khanacademy/wonder-blocks-cell@6.1.10
    - @khanacademy/wonder-blocks-clickable@8.1.4
    - @khanacademy/wonder-blocks-form@7.5.5
    - @khanacademy/wonder-blocks-icon@5.3.8
    - @khanacademy/wonder-blocks-icon-button@11.1.5
    - @khanacademy/wonder-blocks-modal@8.5.16
    - @khanacademy/wonder-blocks-pill@3.1.56
    - @khanacademy/wonder-blocks-search-field@5.1.62
    - @khanacademy/wonder-blocks-styles@0.2.39
    - @khanacademy/wonder-blocks-typography@4.2.30

## 10.8.0

### Minor Changes

- a46a842: Adds focus delay to announce expanded state in Windows screen readers

### Patch Changes

- 9abc34a: Updates `Combobox` multi-select variant to properly update the list of selected values when the items are removed from the MultipleSelection group
- e0aaa9e: Fixes `ActionMenu` to associate an aria-label to the button element when menuText is not enough to announce the menu intention. Also adds `aria-labelledby` to the `menu` element to associate it with the opener.

## 10.7.1

### Patch Changes

- 12e04c3: Update component documentation for the `disabled` props to include details about `aria-disabled` being set internally to keep an element focusable while in a disabled state
- Updated dependencies [12e04c3]
    - @khanacademy/wonder-blocks-search-field@5.1.61
    - @khanacademy/wonder-blocks-icon-button@11.1.4
    - @khanacademy/wonder-blocks-clickable@8.1.3
    - @khanacademy/wonder-blocks-cell@6.1.9
    - @khanacademy/wonder-blocks-form@7.5.4
    - @khanacademy/wonder-blocks-modal@8.5.15
    - @khanacademy/wonder-blocks-pill@3.1.55

## 10.7.0

### Minor Changes

- be1c83f: ActionItem: Add support for aria-label

### Patch Changes

- @khanacademy/wonder-blocks-pill@3.1.54

## 10.6.7

### Patch Changes

- 8bb7ada: Update color tokens to use semanticColor.core.foreground.instructive changes
- Updated dependencies [8bb7ada]
- Updated dependencies [8bb7ada]
    - @khanacademy/wonder-blocks-tokens@15.0.0
    - @khanacademy/wonder-blocks-cell@6.1.8
    - @khanacademy/wonder-blocks-clickable@8.1.2
    - @khanacademy/wonder-blocks-form@7.5.3
    - @khanacademy/wonder-blocks-icon@5.3.7
    - @khanacademy/wonder-blocks-icon-button@11.1.3
    - @khanacademy/wonder-blocks-modal@8.5.14
    - @khanacademy/wonder-blocks-pill@3.1.53
    - @khanacademy/wonder-blocks-search-field@5.1.60
    - @khanacademy/wonder-blocks-styles@0.2.38
    - @khanacademy/wonder-blocks-typography@4.2.29

## 10.6.6

### Patch Changes

- Updated dependencies [d6ae5fb]
    - @khanacademy/wonder-blocks-core@12.4.3
    - @khanacademy/wonder-blocks-announcer@1.0.6
    - @khanacademy/wonder-blocks-cell@6.1.7
    - @khanacademy/wonder-blocks-clickable@8.1.1
    - @khanacademy/wonder-blocks-form@7.5.2
    - @khanacademy/wonder-blocks-icon@5.3.6
    - @khanacademy/wonder-blocks-icon-button@11.1.2
    - @khanacademy/wonder-blocks-modal@8.5.13
    - @khanacademy/wonder-blocks-pill@3.1.52
    - @khanacademy/wonder-blocks-search-field@5.1.59
    - @khanacademy/wonder-blocks-styles@0.2.37
    - @khanacademy/wonder-blocks-timing@7.0.4
    - @khanacademy/wonder-blocks-tokens@14.1.3
    - @khanacademy/wonder-blocks-typography@4.2.28

## 10.6.5

### Patch Changes

- Updated dependencies [673432c]
    - @khanacademy/wonder-blocks-modal@8.5.12

## 10.6.4

### Patch Changes

- Updated dependencies [6e257eb]
- Updated dependencies [f6457be]
    - @khanacademy/wonder-blocks-clickable@8.1.0
    - @khanacademy/wonder-blocks-modal@8.5.11
    - @khanacademy/wonder-blocks-cell@6.1.6
    - @khanacademy/wonder-blocks-form@7.5.1
    - @khanacademy/wonder-blocks-icon-button@11.1.1
    - @khanacademy/wonder-blocks-pill@3.1.51
    - @khanacademy/wonder-blocks-search-field@5.1.58

## 10.6.3

### Patch Changes

- @khanacademy/wonder-blocks-pill@3.1.50

## 10.6.2

### Patch Changes

- Updated dependencies [12169b4]
    - @khanacademy/wonder-blocks-form@7.5.0
    - @khanacademy/wonder-blocks-search-field@5.1.57
    - @khanacademy/wonder-blocks-pill@3.1.49

## 10.6.1

### Patch Changes

- Updated dependencies [2f842b1]
- Updated dependencies [59aba89]
    - @khanacademy/wonder-blocks-icon-button@11.1.0
    - @khanacademy/wonder-blocks-modal@8.5.10
    - @khanacademy/wonder-blocks-search-field@5.1.56

## 10.6.0

### Minor Changes

- 0530fb2: Add `readOnly` prop for `SingleSelect` and `MultiSelect`. It applies read only styling for the TB theme, adds aria-disabled=true to the combobox element and disables interactions on the field

## 10.5.6

### Patch Changes

- 6d35175: Handle long text in SingleSelect, MultiSelect, and ActionMenu components so that the width doesn't exceed 100% of the horizontal space
- Updated dependencies [70d6c08]
    - @khanacademy/wonder-blocks-cell@6.1.5
    - @khanacademy/wonder-blocks-tokens@14.1.3
    - @khanacademy/wonder-blocks-clickable@8.0.5
    - @khanacademy/wonder-blocks-form@7.4.6
    - @khanacademy/wonder-blocks-icon@5.3.5
    - @khanacademy/wonder-blocks-icon-button@11.0.1
    - @khanacademy/wonder-blocks-modal@8.5.9
    - @khanacademy/wonder-blocks-pill@3.1.48
    - @khanacademy/wonder-blocks-search-field@5.1.55
    - @khanacademy/wonder-blocks-styles@0.2.37
    - @khanacademy/wonder-blocks-typography@4.2.27

## 10.5.5

### Patch Changes

- Updated dependencies [0fd41cc]
- Updated dependencies [d36860e]
    - @khanacademy/wonder-blocks-icon-button@11.0.0
    - @khanacademy/wonder-blocks-modal@8.5.8
    - @khanacademy/wonder-blocks-search-field@5.1.54

## 10.5.4

### Patch Changes

- 415dd5a: Fixes DropdownOpener to propagate onBlur event correctly. This change allows to update the focused styles when the opener is blurred.
- Updated dependencies [8b713e2]
    - @khanacademy/wonder-blocks-modal@8.5.7

## 10.5.3

### Patch Changes

- Updated dependencies [40d1eb2]
    - @khanacademy/wonder-blocks-modal@8.5.6

## 10.5.2

### Patch Changes

- 8a36c70: Re-publish to publish with Trusted Publishing
- 3e0d137: Re-publishing via Trusted Publishing
- Updated dependencies [8a36c70]
- Updated dependencies [3e0d137]
    - @khanacademy/wonder-blocks-announcer@1.0.5
    - @khanacademy/wonder-blocks-cell@6.1.4
    - @khanacademy/wonder-blocks-clickable@8.0.4
    - @khanacademy/wonder-blocks-core@12.4.2
    - @khanacademy/wonder-blocks-form@7.4.5
    - @khanacademy/wonder-blocks-icon@5.3.4
    - @khanacademy/wonder-blocks-icon-button@10.5.7
    - @khanacademy/wonder-blocks-modal@8.5.5
    - @khanacademy/wonder-blocks-pill@3.1.47
    - @khanacademy/wonder-blocks-search-field@5.1.53
    - @khanacademy/wonder-blocks-styles@0.2.36
    - @khanacademy/wonder-blocks-timing@7.0.4
    - @khanacademy/wonder-blocks-tokens@14.1.2
    - @khanacademy/wonder-blocks-typography@4.2.26

## 10.5.1

### Patch Changes

- Updated dependencies [540371d]
    - @khanacademy/wonder-blocks-tokens@14.1.1
    - @khanacademy/wonder-blocks-cell@6.1.3
    - @khanacademy/wonder-blocks-clickable@8.0.3
    - @khanacademy/wonder-blocks-form@7.4.4
    - @khanacademy/wonder-blocks-icon@5.3.3
    - @khanacademy/wonder-blocks-icon-button@10.5.6
    - @khanacademy/wonder-blocks-modal@8.5.4
    - @khanacademy/wonder-blocks-pill@3.1.46
    - @khanacademy/wonder-blocks-search-field@5.1.52
    - @khanacademy/wonder-blocks-styles@0.2.35
    - @khanacademy/wonder-blocks-typography@4.2.25

## 10.5.0

### Minor Changes

- a784e6c: Allow a `Partial` object for `labels` in `MultiSelect`, so consumers can decide which labels to override

## 10.4.10

### Patch Changes

- Updated dependencies [272bf31]
    - @khanacademy/wonder-blocks-tokens@14.1.0
    - @khanacademy/wonder-blocks-cell@6.1.2
    - @khanacademy/wonder-blocks-clickable@8.0.2
    - @khanacademy/wonder-blocks-form@7.4.3
    - @khanacademy/wonder-blocks-icon@5.3.2
    - @khanacademy/wonder-blocks-icon-button@10.5.5
    - @khanacademy/wonder-blocks-modal@8.5.3
    - @khanacademy/wonder-blocks-pill@3.1.45
    - @khanacademy/wonder-blocks-search-field@5.1.51
    - @khanacademy/wonder-blocks-styles@0.2.34
    - @khanacademy/wonder-blocks-typography@4.2.24

## 10.4.9

### Patch Changes

- Updated dependencies [8ea7b98]
    - @khanacademy/wonder-blocks-modal@8.5.2

## 10.4.8

### Patch Changes

- 6d5c485: Include provenance information when publishing to npmjs
- Updated dependencies [6d5c485]
    - @khanacademy/wonder-blocks-announcer@1.0.4
    - @khanacademy/wonder-blocks-cell@6.1.1
    - @khanacademy/wonder-blocks-clickable@8.0.1
    - @khanacademy/wonder-blocks-core@12.4.1
    - @khanacademy/wonder-blocks-form@7.4.2
    - @khanacademy/wonder-blocks-icon@5.3.1
    - @khanacademy/wonder-blocks-icon-button@10.5.4
    - @khanacademy/wonder-blocks-modal@8.5.1
    - @khanacademy/wonder-blocks-pill@3.1.44
    - @khanacademy/wonder-blocks-search-field@5.1.50
    - @khanacademy/wonder-blocks-styles@0.2.33
    - @khanacademy/wonder-blocks-timing@7.0.3
    - @khanacademy/wonder-blocks-tokens@14.0.1
    - @khanacademy/wonder-blocks-typography@4.2.23

## 10.4.7

### Patch Changes

- bfeaf57: Combobox improvements: Use Button instead of Pill for selected items. Also fixes styling for TB theme and uses logical css properties to support RTL
- Updated dependencies [bfeaf57]
    - @khanacademy/wonder-blocks-cell@6.1.0

## 10.4.6

### Patch Changes

- Updated dependencies [9a989a4]
- Updated dependencies [1d94230]
    - @khanacademy/wonder-blocks-modal@8.5.0

## 10.4.5

### Patch Changes

- Updated dependencies [44f77b7]
    - @khanacademy/wonder-blocks-icon@5.3.0
    - @khanacademy/wonder-blocks-form@7.4.1
    - @khanacademy/wonder-blocks-icon-button@10.5.3
    - @khanacademy/wonder-blocks-search-field@5.1.49
    - @khanacademy/wonder-blocks-modal@8.4.6
    - @khanacademy/wonder-blocks-pill@3.1.43

## 10.4.4

### Patch Changes

- 11eac78: Prevents announcements on initial render
- Updated dependencies [aa67854]
- Updated dependencies [79ea5ab]
- Updated dependencies [79ea5ab]
    - @khanacademy/wonder-blocks-modal@8.4.5
    - @khanacademy/wonder-blocks-cell@6.0.1

## 10.4.3

### Patch Changes

- Updated dependencies [e095f19]
    - @khanacademy/wonder-blocks-form@7.4.0
    - @khanacademy/wonder-blocks-search-field@5.1.48

## 10.4.2

### Patch Changes

- a558788: Updates Dropdown components internally to adapt to the new Cell `styles` prop.
- Updated dependencies [a558788]
    - @khanacademy/wonder-blocks-cell@6.0.0

## 10.4.1

### Patch Changes

- Updated dependencies [59e0211]
    - @khanacademy/wonder-blocks-clickable@8.0.0
    - @khanacademy/wonder-blocks-pill@3.1.42
    - @khanacademy/wonder-blocks-cell@5.0.15
    - @khanacademy/wonder-blocks-form@7.3.9
    - @khanacademy/wonder-blocks-icon-button@10.5.2
    - @khanacademy/wonder-blocks-search-field@5.1.47
    - @khanacademy/wonder-blocks-modal@8.4.4

## 10.4.0

### Minor Changes

- 6f24d7d: Allow ActionMenu to support any valid popper placement

## 10.3.12

### Patch Changes

- f627dca: Updates listbox to use boxShadow tokens
- 6963849: Updated `core.shadow.transparent` to use the new subcategories (`low`, `mid`, `high`)
- Updated dependencies [6963849]
- Updated dependencies [f627dca]
- Updated dependencies [6963849]
- Updated dependencies [f627dca]
    - @khanacademy/wonder-blocks-tokens@14.0.0
    - @khanacademy/wonder-blocks-modal@8.4.3
    - @khanacademy/wonder-blocks-cell@5.0.14
    - @khanacademy/wonder-blocks-clickable@7.1.26
    - @khanacademy/wonder-blocks-form@7.3.8
    - @khanacademy/wonder-blocks-icon@5.2.20
    - @khanacademy/wonder-blocks-icon-button@10.5.1
    - @khanacademy/wonder-blocks-pill@3.1.41
    - @khanacademy/wonder-blocks-search-field@5.1.46
    - @khanacademy/wonder-blocks-styles@0.2.32
    - @khanacademy/wonder-blocks-typography@4.2.22

## 10.3.11

### Patch Changes

- Updated dependencies [94351f5]
    - @khanacademy/wonder-blocks-icon-button@10.5.0
    - @khanacademy/wonder-blocks-modal@8.4.2
    - @khanacademy/wonder-blocks-search-field@5.1.45

## 10.3.10

### Patch Changes

- Updated dependencies [ede6085]
- Updated dependencies [a70f274]
    - @khanacademy/wonder-blocks-tokens@13.0.0
    - @khanacademy/wonder-blocks-cell@5.0.13
    - @khanacademy/wonder-blocks-clickable@7.1.25
    - @khanacademy/wonder-blocks-form@7.3.7
    - @khanacademy/wonder-blocks-icon@5.2.19
    - @khanacademy/wonder-blocks-icon-button@10.4.2
    - @khanacademy/wonder-blocks-modal@8.4.1
    - @khanacademy/wonder-blocks-pill@3.1.40
    - @khanacademy/wonder-blocks-search-field@5.1.44
    - @khanacademy/wonder-blocks-styles@0.2.31
    - @khanacademy/wonder-blocks-typography@4.2.21

## 10.3.9

### Patch Changes

- Updated dependencies [45655a7]
    - @khanacademy/wonder-blocks-modal@8.4.0

## 10.3.8

### Patch Changes

- 1feec01: Replace use of `surface` tokens in components in favour of `background` tokens
- Updated dependencies [1feec01]
    - @khanacademy/wonder-blocks-styles@0.2.30
    - @khanacademy/wonder-blocks-tokens@12.2.1
    - @khanacademy/wonder-blocks-modal@8.3.1
    - @khanacademy/wonder-blocks-cell@5.0.12
    - @khanacademy/wonder-blocks-icon-button@10.4.1
    - @khanacademy/wonder-blocks-pill@3.1.39
    - @khanacademy/wonder-blocks-clickable@7.1.24
    - @khanacademy/wonder-blocks-form@7.3.6
    - @khanacademy/wonder-blocks-icon@5.2.18
    - @khanacademy/wonder-blocks-search-field@5.1.43
    - @khanacademy/wonder-blocks-typography@4.2.20

## 10.3.7

### Patch Changes

- Updated dependencies [83620b4]
- Updated dependencies [f32064b]
- Updated dependencies [f32064b]
    - @khanacademy/wonder-blocks-icon-button@10.4.0
    - @khanacademy/wonder-blocks-modal@8.3.0
    - @khanacademy/wonder-blocks-search-field@5.1.42

## 10.3.6

### Patch Changes

- Updated dependencies [5a02279]
- Updated dependencies [aa6ad92]
- Updated dependencies [aa6ad92]
- Updated dependencies [aa6ad92]
    - @khanacademy/wonder-blocks-tokens@12.2.0
    - @khanacademy/wonder-blocks-cell@5.0.11
    - @khanacademy/wonder-blocks-clickable@7.1.23
    - @khanacademy/wonder-blocks-styles@0.2.29
    - @khanacademy/wonder-blocks-form@7.3.5
    - @khanacademy/wonder-blocks-pill@3.1.38
    - @khanacademy/wonder-blocks-icon@5.2.17
    - @khanacademy/wonder-blocks-icon-button@10.3.18
    - @khanacademy/wonder-blocks-modal@8.2.3
    - @khanacademy/wonder-blocks-search-field@5.1.41
    - @khanacademy/wonder-blocks-typography@4.2.19

## 10.3.5

### Patch Changes

- Updated dependencies [4aad557]
    - @khanacademy/wonder-blocks-tokens@12.1.0
    - @khanacademy/wonder-blocks-pill@3.1.37
    - @khanacademy/wonder-blocks-cell@5.0.10
    - @khanacademy/wonder-blocks-clickable@7.1.22
    - @khanacademy/wonder-blocks-form@7.3.4
    - @khanacademy/wonder-blocks-icon@5.2.16
    - @khanacademy/wonder-blocks-icon-button@10.3.17
    - @khanacademy/wonder-blocks-modal@8.2.2
    - @khanacademy/wonder-blocks-search-field@5.1.40
    - @khanacademy/wonder-blocks-styles@0.2.28
    - @khanacademy/wonder-blocks-typography@4.2.18

## 10.3.4

### Patch Changes

- 490a2bd: Ensure openers in MultiSelect and SingleSelect set aria-required

## 10.3.3

### Patch Changes

- Updated dependencies [1334e74]
    - @khanacademy/wonder-blocks-core@12.4.0
    - @khanacademy/wonder-blocks-announcer@1.0.3
    - @khanacademy/wonder-blocks-cell@5.0.9
    - @khanacademy/wonder-blocks-clickable@7.1.21
    - @khanacademy/wonder-blocks-form@7.3.3
    - @khanacademy/wonder-blocks-icon@5.2.15
    - @khanacademy/wonder-blocks-icon-button@10.3.16
    - @khanacademy/wonder-blocks-modal@8.2.1
    - @khanacademy/wonder-blocks-pill@3.1.36
    - @khanacademy/wonder-blocks-search-field@5.1.39
    - @khanacademy/wonder-blocks-typography@4.2.17

## 10.3.2

### Patch Changes

- Updated dependencies [72e9eed]
    - @khanacademy/wonder-blocks-modal@8.2.0

## 10.3.1

### Patch Changes

- Updated dependencies [e559ab0]
- Updated dependencies [98f4272]
- Updated dependencies [b3dd28f]
- Updated dependencies [3c3d8fb]
    - @khanacademy/wonder-blocks-tokens@12.0.2
    - @khanacademy/wonder-blocks-cell@5.0.8
    - @khanacademy/wonder-blocks-clickable@7.1.20
    - @khanacademy/wonder-blocks-form@7.3.2
    - @khanacademy/wonder-blocks-icon@5.2.14
    - @khanacademy/wonder-blocks-icon-button@10.3.15
    - @khanacademy/wonder-blocks-modal@8.1.9
    - @khanacademy/wonder-blocks-pill@3.1.35
    - @khanacademy/wonder-blocks-search-field@5.1.38
    - @khanacademy/wonder-blocks-styles@0.2.27
    - @khanacademy/wonder-blocks-typography@4.2.16

## 10.3.0

### Minor Changes

- 40c0068: Adds `subtitle1` and `subtitle2` to `ActionItem` to support more flexible custom items (using `DetailCell` internally).

### Patch Changes

- 9aad939: Updates SelectOpener to match design specs
- Updated dependencies [9aad939]
    - @khanacademy/wonder-blocks-tokens@12.0.1
    - @khanacademy/wonder-blocks-cell@5.0.7
    - @khanacademy/wonder-blocks-clickable@7.1.19
    - @khanacademy/wonder-blocks-form@7.3.1
    - @khanacademy/wonder-blocks-icon@5.2.13
    - @khanacademy/wonder-blocks-icon-button@10.3.14
    - @khanacademy/wonder-blocks-modal@8.1.8
    - @khanacademy/wonder-blocks-pill@3.1.34
    - @khanacademy/wonder-blocks-search-field@5.1.37
    - @khanacademy/wonder-blocks-styles@0.2.26
    - @khanacademy/wonder-blocks-typography@4.2.15

## 10.2.9

### Patch Changes

- Updated dependencies [e934f20]
    - @khanacademy/wonder-blocks-form@7.3.0
    - @khanacademy/wonder-blocks-search-field@5.1.36

## 10.2.8

### Patch Changes

- 956f8bd: Replaces instances of `semanticColor.text` with `semanticColor.core.foreground`
- Updated dependencies [956f8bd]
- Updated dependencies [eafcfa3]
- Updated dependencies [eafcfa3]
- Updated dependencies [fc6e4b7]
- Updated dependencies [956f8bd]
- Updated dependencies [956f8bd]
- Updated dependencies [eafcfa3]
- Updated dependencies [b42b694]
- Updated dependencies [956f8bd]
    - @khanacademy/wonder-blocks-form@7.2.5
    - @khanacademy/wonder-blocks-tokens@12.0.0
    - @khanacademy/wonder-blocks-search-field@5.1.35
    - @khanacademy/wonder-blocks-modal@8.1.7
    - @khanacademy/wonder-blocks-styles@0.2.25
    - @khanacademy/wonder-blocks-cell@5.0.6
    - @khanacademy/wonder-blocks-clickable@7.1.18
    - @khanacademy/wonder-blocks-icon@5.2.12
    - @khanacademy/wonder-blocks-icon-button@10.3.13
    - @khanacademy/wonder-blocks-pill@3.1.33
    - @khanacademy/wonder-blocks-typography@4.2.14

## 10.2.7

### Patch Changes

- Updated dependencies [03415d1]
    - @khanacademy/wonder-blocks-tokens@11.4.1
    - @khanacademy/wonder-blocks-cell@5.0.5
    - @khanacademy/wonder-blocks-clickable@7.1.17
    - @khanacademy/wonder-blocks-form@7.2.4
    - @khanacademy/wonder-blocks-icon@5.2.11
    - @khanacademy/wonder-blocks-icon-button@10.3.12
    - @khanacademy/wonder-blocks-modal@8.1.6
    - @khanacademy/wonder-blocks-pill@3.1.32
    - @khanacademy/wonder-blocks-search-field@5.1.34
    - @khanacademy/wonder-blocks-styles@0.2.24
    - @khanacademy/wonder-blocks-typography@4.2.13

## 10.2.6

### Patch Changes

- Updated dependencies [4d207b1]
    - @khanacademy/wonder-blocks-tokens@11.4.0
    - @khanacademy/wonder-blocks-cell@5.0.4
    - @khanacademy/wonder-blocks-clickable@7.1.16
    - @khanacademy/wonder-blocks-form@7.2.3
    - @khanacademy/wonder-blocks-icon@5.2.10
    - @khanacademy/wonder-blocks-icon-button@10.3.11
    - @khanacademy/wonder-blocks-modal@8.1.5
    - @khanacademy/wonder-blocks-pill@3.1.31
    - @khanacademy/wonder-blocks-search-field@5.1.33
    - @khanacademy/wonder-blocks-styles@0.2.23
    - @khanacademy/wonder-blocks-typography@4.2.12

## 10.2.5

### Patch Changes

- Updated dependencies [7cd0ebf]
- Updated dependencies [51b6e69]
- Updated dependencies [51b6e69]
    - @khanacademy/wonder-blocks-tokens@11.3.1
    - @khanacademy/wonder-blocks-cell@5.0.3
    - @khanacademy/wonder-blocks-clickable@7.1.15
    - @khanacademy/wonder-blocks-form@7.2.2
    - @khanacademy/wonder-blocks-icon@5.2.9
    - @khanacademy/wonder-blocks-icon-button@10.3.10
    - @khanacademy/wonder-blocks-modal@8.1.4
    - @khanacademy/wonder-blocks-pill@3.1.30
    - @khanacademy/wonder-blocks-search-field@5.1.32
    - @khanacademy/wonder-blocks-styles@0.2.22
    - @khanacademy/wonder-blocks-typography@4.2.11

## 10.2.4

### Patch Changes

- dddbe55: Explicitly add deps for form package
- 6b05521: Make sure combobox input wrapper contents don't overflow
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
    - @khanacademy/wonder-blocks-search-field@5.1.31
    - @khanacademy/wonder-blocks-cell@5.0.2
    - @khanacademy/wonder-blocks-clickable@7.1.14
    - @khanacademy/wonder-blocks-icon@5.2.8
    - @khanacademy/wonder-blocks-icon-button@10.3.9
    - @khanacademy/wonder-blocks-modal@8.1.3
    - @khanacademy/wonder-blocks-pill@3.1.29
    - @khanacademy/wonder-blocks-styles@0.2.21

## 10.2.3

### Patch Changes

- Updated dependencies [d8716ab]
- Updated dependencies [d8716ab]
    - @khanacademy/wonder-blocks-form@7.2.0
    - @khanacademy/wonder-blocks-tokens@11.2.2
    - @khanacademy/wonder-blocks-search-field@5.1.30
    - @khanacademy/wonder-blocks-cell@5.0.1
    - @khanacademy/wonder-blocks-clickable@7.1.13
    - @khanacademy/wonder-blocks-icon@5.2.7
    - @khanacademy/wonder-blocks-icon-button@10.3.8
    - @khanacademy/wonder-blocks-modal@8.1.2
    - @khanacademy/wonder-blocks-pill@3.1.28
    - @khanacademy/wonder-blocks-styles@0.2.20
    - @khanacademy/wonder-blocks-typography@4.2.9

## 10.2.2

### Patch Changes

- Updated dependencies [6d71614]
    - @khanacademy/wonder-blocks-pill@3.1.27

## 10.2.1

### Patch Changes

- e926edc: Updates dropdown option item labels to use div/span instead of p to avoid nesting issues

## 10.2.0

### Minor Changes

- de9435a: Adds ThunderBlocks theme to dropdown
- 88c633a: Update Dropdown components to be themeable.

### Patch Changes

- 31f0410: Replaces deprecated typography components with BodyText and Heading. Switches from `spacing` tokens to `sizing`. Removes wb-layout dependency in favor of `gap`.
- f50aafc: Updates cell internal instances to use only the `style` Cell prop
- Updated dependencies [f50aafc]
- Updated dependencies [89c89a7]
- Updated dependencies [de9435a]
- Updated dependencies [8fca4ae]
- Updated dependencies [89c89a7]
- Updated dependencies [f50aafc]
- Updated dependencies [88c633a]
- Updated dependencies [f50aafc]
    - @khanacademy/wonder-blocks-cell@5.0.0
    - @khanacademy/wonder-blocks-tokens@11.2.1
    - @khanacademy/wonder-blocks-clickable@7.1.12
    - @khanacademy/wonder-blocks-icon@5.2.6
    - @khanacademy/wonder-blocks-icon-button@10.3.7
    - @khanacademy/wonder-blocks-modal@8.1.1
    - @khanacademy/wonder-blocks-pill@3.1.26
    - @khanacademy/wonder-blocks-search-field@5.1.29
    - @khanacademy/wonder-blocks-styles@0.2.19
    - @khanacademy/wonder-blocks-typography@4.2.8

## 10.1.13

### Patch Changes

- Updated dependencies [e457d8c]
- Updated dependencies [e457d8c]
    - @khanacademy/wonder-blocks-modal@8.1.0
    - @khanacademy/wonder-blocks-tokens@11.2.0
    - @khanacademy/wonder-blocks-cell@4.1.25
    - @khanacademy/wonder-blocks-clickable@7.1.11
    - @khanacademy/wonder-blocks-icon@5.2.5
    - @khanacademy/wonder-blocks-icon-button@10.3.6
    - @khanacademy/wonder-blocks-layout@3.1.22
    - @khanacademy/wonder-blocks-pill@3.1.25
    - @khanacademy/wonder-blocks-search-field@5.1.28
    - @khanacademy/wonder-blocks-typography@4.2.7

## 10.1.12

### Patch Changes

- Updated dependencies [f26858a]
    - @khanacademy/wonder-blocks-tokens@11.1.1
    - @khanacademy/wonder-blocks-cell@4.1.24
    - @khanacademy/wonder-blocks-clickable@7.1.10
    - @khanacademy/wonder-blocks-icon@5.2.4
    - @khanacademy/wonder-blocks-icon-button@10.3.5
    - @khanacademy/wonder-blocks-layout@3.1.21
    - @khanacademy/wonder-blocks-modal@8.0.1
    - @khanacademy/wonder-blocks-pill@3.1.24
    - @khanacademy/wonder-blocks-search-field@5.1.27
    - @khanacademy/wonder-blocks-typography@4.2.6

## 10.1.11

### Patch Changes

- Updated dependencies [705ee01]
- Updated dependencies [9ef528a]
- Updated dependencies [038f9a9]
    - @khanacademy/wonder-blocks-typography@4.2.5
    - @khanacademy/wonder-blocks-modal@8.0.0
    - @khanacademy/wonder-blocks-cell@4.1.23
    - @khanacademy/wonder-blocks-icon-button@10.3.4
    - @khanacademy/wonder-blocks-pill@3.1.23
    - @khanacademy/wonder-blocks-search-field@5.1.26

## 10.1.10

### Patch Changes

- Updated dependencies [0f4f771]
    - @khanacademy/wonder-blocks-tokens@11.1.0
    - @khanacademy/wonder-blocks-cell@4.1.22
    - @khanacademy/wonder-blocks-clickable@7.1.9
    - @khanacademy/wonder-blocks-icon@5.2.3
    - @khanacademy/wonder-blocks-icon-button@10.3.3
    - @khanacademy/wonder-blocks-layout@3.1.20
    - @khanacademy/wonder-blocks-modal@7.1.25
    - @khanacademy/wonder-blocks-pill@3.1.22
    - @khanacademy/wonder-blocks-search-field@5.1.25
    - @khanacademy/wonder-blocks-typography@4.2.4

## 10.1.9

### Patch Changes

- 1ac2ba7: Updates disabled.placeholder styles to use input.disabled.foreground token
- Updated dependencies [1ac2ba7]
- Updated dependencies [0cb7a69]
- Updated dependencies [cbf58b0]
- Updated dependencies [cbf58b0]
    - @khanacademy/wonder-blocks-tokens@11.0.0
    - @khanacademy/wonder-blocks-icon@5.2.2
    - @khanacademy/wonder-blocks-cell@4.1.21
    - @khanacademy/wonder-blocks-clickable@7.1.8
    - @khanacademy/wonder-blocks-icon-button@10.3.2
    - @khanacademy/wonder-blocks-layout@3.1.19
    - @khanacademy/wonder-blocks-modal@7.1.24
    - @khanacademy/wonder-blocks-pill@3.1.21
    - @khanacademy/wonder-blocks-search-field@5.1.24
    - @khanacademy/wonder-blocks-typography@4.2.3

## 10.1.8

### Patch Changes

- Updated dependencies [7811eb1]
    - @khanacademy/wonder-blocks-tokens@10.6.0
    - @khanacademy/wonder-blocks-cell@4.1.20
    - @khanacademy/wonder-blocks-clickable@7.1.7
    - @khanacademy/wonder-blocks-icon@5.2.1
    - @khanacademy/wonder-blocks-icon-button@10.3.1
    - @khanacademy/wonder-blocks-layout@3.1.18
    - @khanacademy/wonder-blocks-modal@7.1.23
    - @khanacademy/wonder-blocks-pill@3.1.20
    - @khanacademy/wonder-blocks-search-field@5.1.23
    - @khanacademy/wonder-blocks-typography@4.2.2

## 10.1.7

### Patch Changes

- Updated dependencies [e9498ec]
    - @khanacademy/wonder-blocks-icon-button@10.3.0
    - @khanacademy/wonder-blocks-modal@7.1.22
    - @khanacademy/wonder-blocks-search-field@5.1.22

## 10.1.6

### Patch Changes

- Updated dependencies [8468d8d]
- Updated dependencies [308696e]
- Updated dependencies [dc34e0c]
- Updated dependencies [2cace08]
- Updated dependencies [f714517]
- Updated dependencies [8468d8d]
    - @khanacademy/wonder-blocks-tokens@10.5.0
    - @khanacademy/wonder-blocks-icon@5.2.0
    - @khanacademy/wonder-blocks-cell@4.1.19
    - @khanacademy/wonder-blocks-clickable@7.1.6
    - @khanacademy/wonder-blocks-icon-button@10.2.2
    - @khanacademy/wonder-blocks-layout@3.1.17
    - @khanacademy/wonder-blocks-modal@7.1.21
    - @khanacademy/wonder-blocks-pill@3.1.19
    - @khanacademy/wonder-blocks-search-field@5.1.21
    - @khanacademy/wonder-blocks-typography@4.2.1

## 10.1.5

### Patch Changes

- Updated dependencies [6998d03]
    - @khanacademy/wonder-blocks-typography@4.2.0
    - @khanacademy/wonder-blocks-cell@4.1.18
    - @khanacademy/wonder-blocks-icon-button@10.2.1
    - @khanacademy/wonder-blocks-modal@7.1.20
    - @khanacademy/wonder-blocks-pill@3.1.18
    - @khanacademy/wonder-blocks-search-field@5.1.20

## 10.1.4

### Patch Changes

- 9bacc1a: Replaces all existing `semanticColor.border` references to use `semanticColor.core.border`
- 7abcccf: Replace call sites to use `core.background` instead of `action`.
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
    - @khanacademy/wonder-blocks-clickable@7.1.5
    - @khanacademy/wonder-blocks-modal@7.1.19
    - @khanacademy/wonder-blocks-pill@3.1.17
    - @khanacademy/wonder-blocks-typography@4.1.0
    - @khanacademy/wonder-blocks-search-field@5.1.19
    - @khanacademy/wonder-blocks-cell@4.1.17
    - @khanacademy/wonder-blocks-layout@3.1.16

## 10.1.3

### Patch Changes

- Updated dependencies [dd76e7c]
- Updated dependencies [dd76e7c]
    - @khanacademy/wonder-blocks-typography@4.0.0
    - @khanacademy/wonder-blocks-tokens@10.3.0
    - @khanacademy/wonder-blocks-announcer@1.0.2
    - @khanacademy/wonder-blocks-cell@4.1.16
    - @khanacademy/wonder-blocks-clickable@7.1.4
    - @khanacademy/wonder-blocks-core@12.3.0
    - @khanacademy/wonder-blocks-icon@5.1.4
    - @khanacademy/wonder-blocks-icon-button@10.1.1
    - @khanacademy/wonder-blocks-layout@3.1.15
    - @khanacademy/wonder-blocks-modal@7.1.18
    - @khanacademy/wonder-blocks-pill@3.1.16
    - @khanacademy/wonder-blocks-search-field@5.1.18
    - @khanacademy/wonder-blocks-timing@7.0.2

## 10.1.2

### Patch Changes

- Updated dependencies [1338494]
- Updated dependencies [2779e43]
- Updated dependencies [1338494]
    - @khanacademy/wonder-blocks-tokens@10.2.1
    - @khanacademy/wonder-blocks-icon-button@10.1.0
    - @khanacademy/wonder-blocks-cell@4.1.15
    - @khanacademy/wonder-blocks-clickable@7.1.3
    - @khanacademy/wonder-blocks-layout@3.1.14
    - @khanacademy/wonder-blocks-modal@7.1.17
    - @khanacademy/wonder-blocks-pill@3.1.15
    - @khanacademy/wonder-blocks-search-field@5.1.17
    - @khanacademy/wonder-blocks-typography@3.2.4

## 10.1.1

### Patch Changes

- 668093b: Add missing `wonder-blocks-icon-button` dependency
- Updated dependencies [c7d95bf]
- Updated dependencies [668093b]
- Updated dependencies [668093b]
    - @khanacademy/wonder-blocks-tokens@10.2.0
    - @khanacademy/wonder-blocks-icon-button@10.0.0
    - @khanacademy/wonder-blocks-announcer@1.0.2
    - @khanacademy/wonder-blocks-cell@4.1.14
    - @khanacademy/wonder-blocks-clickable@7.1.2
    - @khanacademy/wonder-blocks-core@12.3.0
    - @khanacademy/wonder-blocks-icon@5.1.4
    - @khanacademy/wonder-blocks-layout@3.1.13
    - @khanacademy/wonder-blocks-modal@7.1.16
    - @khanacademy/wonder-blocks-pill@3.1.14
    - @khanacademy/wonder-blocks-search-field@5.1.16
    - @khanacademy/wonder-blocks-timing@7.0.2
    - @khanacademy/wonder-blocks-typography@3.2.3

## 10.1.0

### Minor Changes

- 96048b6: Adds "active" prop to ActionItem so that it can be marked `aria-current`

### Patch Changes

- abf5496: modify form field components to use `semanticColor.input`.
- Updated dependencies [a1be4c5]
- Updated dependencies [d00a6f1]
- Updated dependencies [abf5496]
- Updated dependencies [812c167]
    - @khanacademy/wonder-blocks-tokens@10.1.0
    - @khanacademy/wonder-blocks-search-field@5.1.15
    - @khanacademy/wonder-blocks-cell@4.1.13
    - @khanacademy/wonder-blocks-clickable@7.1.1
    - @khanacademy/wonder-blocks-layout@3.1.12
    - @khanacademy/wonder-blocks-modal@7.1.15
    - @khanacademy/wonder-blocks-pill@3.1.13
    - @khanacademy/wonder-blocks-typography@3.2.2

## 10.0.6

### Patch Changes

- c9a0147: Fixes an issue with the IconButton component not triggering `onClick` when the `Space` key is pressed.
- Updated dependencies [28fa0c0]
- Updated dependencies [28fa0c0]
- Updated dependencies [38042e2]
    - @khanacademy/wonder-blocks-core@12.3.0
    - @khanacademy/wonder-blocks-clickable@7.1.0
    - @khanacademy/wonder-blocks-announcer@1.0.2
    - @khanacademy/wonder-blocks-cell@4.1.12
    - @khanacademy/wonder-blocks-icon@5.1.4
    - @khanacademy/wonder-blocks-layout@3.1.11
    - @khanacademy/wonder-blocks-modal@7.1.14
    - @khanacademy/wonder-blocks-pill@3.1.12
    - @khanacademy/wonder-blocks-search-field@5.1.14
    - @khanacademy/wonder-blocks-typography@3.2.1

## 10.0.5

### Patch Changes

- Updated dependencies [b9e4946]
- Updated dependencies [b9e4946]
    - @khanacademy/wonder-blocks-tokens@10.0.0
    - @khanacademy/wonder-blocks-typography@3.2.0
    - @khanacademy/wonder-blocks-cell@4.1.11
    - @khanacademy/wonder-blocks-clickable@7.0.4
    - @khanacademy/wonder-blocks-layout@3.1.10
    - @khanacademy/wonder-blocks-modal@7.1.13
    - @khanacademy/wonder-blocks-pill@3.1.11
    - @khanacademy/wonder-blocks-search-field@5.1.13
    - @khanacademy/wonder-blocks-announcer@1.0.1
    - @khanacademy/wonder-blocks-core@12.2.1
    - @khanacademy/wonder-blocks-icon@5.1.3
    - @khanacademy/wonder-blocks-timing@7.0.2

## 10.0.4

### Patch Changes

- @khanacademy/wonder-blocks-modal@7.1.12
- @khanacademy/wonder-blocks-search-field@5.1.12

## 10.0.3

### Patch Changes

- Updated dependencies [2656fd4]
- Updated dependencies [7bbf311]
- Updated dependencies [6018552]
- Updated dependencies [7bbf311]
- Updated dependencies [7f79943]
    - @khanacademy/wonder-blocks-tokens@9.0.0
    - @khanacademy/wonder-blocks-pill@3.1.10
    - @khanacademy/wonder-blocks-cell@4.1.10
    - @khanacademy/wonder-blocks-clickable@7.0.3
    - @khanacademy/wonder-blocks-layout@3.1.9
    - @khanacademy/wonder-blocks-modal@7.1.11
    - @khanacademy/wonder-blocks-search-field@5.1.11

## 10.0.2

### Patch Changes

- e63adea: Update `border.width` tokens to use new naming conventions.
- Updated dependencies [e63adea]
- Updated dependencies [e63adea]
    - @khanacademy/wonder-blocks-tokens@8.0.0
    - @khanacademy/wonder-blocks-clickable@7.0.2
    - @khanacademy/wonder-blocks-cell@4.1.9
    - @khanacademy/wonder-blocks-layout@3.1.8
    - @khanacademy/wonder-blocks-modal@7.1.10
    - @khanacademy/wonder-blocks-pill@3.1.9
    - @khanacademy/wonder-blocks-search-field@5.1.10

## 10.0.1

### Patch Changes

- e8ccf60: Update `borderRadius` styles to use new `border.radius` tokens
- Updated dependencies [e8ccf60]
- Updated dependencies [e8ccf60]
- Updated dependencies [e8ccf60]
- Updated dependencies [e8ccf60]
    - @khanacademy/wonder-blocks-search-field@5.1.9
    - @khanacademy/wonder-blocks-modal@7.1.9
    - @khanacademy/wonder-blocks-cell@4.1.8
    - @khanacademy/wonder-blocks-pill@3.1.8
    - @khanacademy/wonder-blocks-tokens@7.0.0
    - @khanacademy/wonder-blocks-announcer@1.0.1
    - @khanacademy/wonder-blocks-clickable@7.0.1
    - @khanacademy/wonder-blocks-layout@3.1.7

## 10.0.0

### Major Changes

- 38c926c: Upgrade WB to using react-router-dom-v5-compat.

### Patch Changes

- Updated dependencies [38c926c]
    - @khanacademy/wonder-blocks-clickable@7.0.0
    - @khanacademy/wonder-blocks-core@12.2.1
    - @khanacademy/wonder-blocks-timing@7.0.2
    - @khanacademy/wonder-blocks-modal@7.1.8
    - @khanacademy/wonder-blocks-search-field@5.1.8
    - @khanacademy/wonder-blocks-cell@4.1.7
    - @khanacademy/wonder-blocks-pill@3.1.7

## 9.2.3

### Patch Changes

- Updated dependencies [24bf12f]
    - @khanacademy/wonder-blocks-tokens@6.0.0
    - @khanacademy/wonder-blocks-cell@4.1.6
    - @khanacademy/wonder-blocks-clickable@6.1.6
    - @khanacademy/wonder-blocks-layout@3.1.6
    - @khanacademy/wonder-blocks-modal@7.1.7
    - @khanacademy/wonder-blocks-pill@3.1.6
    - @khanacademy/wonder-blocks-search-field@5.1.7

## 9.2.2

### Patch Changes

- 3dc5dac: Fix hover state to use primary surface
- 4846e9c: Update icon buttons to use the new mapping (from `primary` to `tertiary`)
- Updated dependencies [3dc5dac]
- Updated dependencies [4846e9c]
    - @khanacademy/wonder-blocks-tokens@5.2.0
    - @khanacademy/wonder-blocks-search-field@5.1.6
    - @khanacademy/wonder-blocks-modal@7.1.6
    - @khanacademy/wonder-blocks-cell@4.1.5
    - @khanacademy/wonder-blocks-clickable@6.1.5
    - @khanacademy/wonder-blocks-layout@3.1.5
    - @khanacademy/wonder-blocks-pill@3.1.5

## 9.2.1

### Patch Changes

- Updated dependencies [4887c59]
- Updated dependencies [86e1901]
- Updated dependencies [61f7837]
    - @khanacademy/wonder-blocks-modal@7.1.5
    - @khanacademy/wonder-blocks-search-field@5.1.5

## 9.2.0

### Minor Changes

- af828a5: Integrates Announcer for value announcements in SingleSelect and MultiSelect

### Patch Changes

- Updated dependencies [af828a5]
- Updated dependencies [fe17b20]
    - @khanacademy/wonder-blocks-announcer@1.0.0

## 9.1.5

### Patch Changes

- 1d7be37: Use pnpm catalog to pin dependency versions across packages
- Updated dependencies [1d7be37]
- Updated dependencies [999101f]
    - @khanacademy/wonder-blocks-search-field@5.1.4
    - @khanacademy/wonder-blocks-typography@3.1.3
    - @khanacademy/wonder-blocks-clickable@6.1.4
    - @khanacademy/wonder-blocks-layout@3.1.4
    - @khanacademy/wonder-blocks-timing@7.0.2
    - @khanacademy/wonder-blocks-modal@7.1.4
    - @khanacademy/wonder-blocks-cell@4.1.4
    - @khanacademy/wonder-blocks-core@12.2.1
    - @khanacademy/wonder-blocks-icon@5.1.3
    - @khanacademy/wonder-blocks-pill@3.1.4
    - @khanacademy/wonder-blocks-tokens@5.1.1

## 9.1.4

### Patch Changes

- 887d581: Remove explict height for ActionItem so that it can grow as needed. Also make sure an ActionItem with a single line of text has a height of 40px still.

## 9.1.3

### Patch Changes

- Updated dependencies [1e98035]
- Updated dependencies [507cf2f]
- Updated dependencies [507cf2f]
    - @khanacademy/wonder-blocks-cell@4.1.3
    - @khanacademy/wonder-blocks-tokens@5.1.0
    - @khanacademy/wonder-blocks-clickable@6.1.3
    - @khanacademy/wonder-blocks-layout@3.1.3
    - @khanacademy/wonder-blocks-modal@7.1.3
    - @khanacademy/wonder-blocks-pill@3.1.3
    - @khanacademy/wonder-blocks-search-field@5.1.3

## 9.1.2

### Patch Changes

- 5655b9f: Switch to use `focus.outer` semanticColor token
- a42d9f3: Explicitly set aria-controls on the SelectOpener
- 7bb37a2: Update component docs to include labelling guidelines
- 4ab523b: Migrate Dropdown components to semanticColor. Simplify ActionMenuOpenerCore styles
- 8f53293: Rename action tokens: `filled` -> `primary`, `outlined` -> `secondary`.
- 051f0f8: Rework action.disabled tokens to include properties per kind (border, background, foreground).
- Updated dependencies [ed26d66]
- Updated dependencies [5655b9f]
- Updated dependencies [8fc65a9]
- Updated dependencies [5655b9f]
- Updated dependencies [8f53293]
- Updated dependencies [7bb37a2]
- Updated dependencies [6d37702]
- Updated dependencies [051f0f8]
- Updated dependencies [8fc65a9]
- Updated dependencies [e1b78db]
- Updated dependencies [8f53293]
- Updated dependencies [051f0f8]
    - @khanacademy/wonder-blocks-core@12.2.0
    - @khanacademy/wonder-blocks-tokens@5.0.0
    - @khanacademy/wonder-blocks-pill@3.1.2
    - @khanacademy/wonder-blocks-clickable@6.1.2
    - @khanacademy/wonder-blocks-modal@7.1.2
    - @khanacademy/wonder-blocks-search-field@5.1.2
    - @khanacademy/wonder-blocks-cell@4.1.2
    - @khanacademy/wonder-blocks-icon@5.1.2
    - @khanacademy/wonder-blocks-layout@3.1.2
    - @khanacademy/wonder-blocks-typography@3.1.2
    - @khanacademy/wonder-blocks-timing@7.0.1

## 9.1.1

### Patch Changes

- ee8d95a: Rollback rollup version from v4 to v2 to prevent an issue with CJS builds in unit tests
- Updated dependencies [ee8d95a]
    - @khanacademy/wonder-blocks-cell@4.1.1
    - @khanacademy/wonder-blocks-clickable@6.1.1
    - @khanacademy/wonder-blocks-core@12.1.1
    - @khanacademy/wonder-blocks-icon@5.1.1
    - @khanacademy/wonder-blocks-layout@3.1.1
    - @khanacademy/wonder-blocks-modal@7.1.1
    - @khanacademy/wonder-blocks-pill@3.1.1
    - @khanacademy/wonder-blocks-search-field@5.1.1
    - @khanacademy/wonder-blocks-timing@7.0.1
    - @khanacademy/wonder-blocks-tokens@4.2.1
    - @khanacademy/wonder-blocks-typography@3.1.1

## 9.1.0

### Minor Changes

- f03298f: Tooling:

    - Switching to `pnpm`.
    - Upgrading `rollup` to v4 and `@babel/runtime` to match the current webapp version.

### Patch Changes

- 969864b: Update internal addStyle variable name to address aphrodite-add-style-variable-name linting rule
- bb2a026: pnpm: Switch to workspace protocol to handle dependency versions with changesets on monorepo setup"
- e8e3b4a: Re-exposes type=button on dropdown openers to prevent form submits and page refreshes.
- Updated dependencies [969864b]
- Updated dependencies [ae9b619]
- Updated dependencies [bb2a026]
- Updated dependencies [f03298f]
    - @khanacademy/wonder-blocks-clickable@6.1.0
    - @khanacademy/wonder-blocks-core@12.1.0
    - @khanacademy/wonder-blocks-icon@5.1.0
    - @khanacademy/wonder-blocks-timing@7.0.0
    - @khanacademy/wonder-blocks-search-field@5.1.0
    - @khanacademy/wonder-blocks-typography@3.1.0
    - @khanacademy/wonder-blocks-layout@3.1.0
    - @khanacademy/wonder-blocks-modal@7.1.0
    - @khanacademy/wonder-blocks-cell@4.1.0
    - @khanacademy/wonder-blocks-pill@3.1.0
    - @khanacademy/wonder-blocks-tokens@4.2.0

## 9.0.0

### Major Changes

- 0199324d: Fixes keyboard tests in Dropdown and Clickable with specific key events. We now check `event.key` instead of `event.which` or `event.keyCode` to remove deprecated event properties and match the keys returned from Testing Library/userEvent.
- 1a18e98a: 1. Updates dropdown openers for SingleSelect and MultiSelect to use `role="combobox"` instead of `button`. 2. SingleSelect and MultiSelect should have a paired `<label>` element or `aria-label` attribute for accessibility. They no longer fall back to text content for labeling, as those contents are now used as combobox values. 3. Changes the type names for custom label objects from `Labels` to `LabelsValues` and `SingleSelectLabels` to `SingleSelectLabelsValues`, respectively.

### Patch Changes

- Updated dependencies [0199324d]
    - @khanacademy/wonder-blocks-clickable@6.0.0
    - @khanacademy/wonder-blocks-core@12.0.0
    - @khanacademy/wonder-blocks-cell@4.0.8
    - @khanacademy/wonder-blocks-pill@3.0.8
    - @khanacademy/wonder-blocks-icon@5.0.6
    - @khanacademy/wonder-blocks-layout@3.0.8
    - @khanacademy/wonder-blocks-modal@7.0.7
    - @khanacademy/wonder-blocks-search-field@5.0.3
    - @khanacademy/wonder-blocks-typography@3.0.6

## 8.0.2

### Patch Changes

- @khanacademy/wonder-blocks-modal@7.0.6
- @khanacademy/wonder-blocks-search-field@5.0.2

## 8.0.1

### Patch Changes

- Updated dependencies [8cfaeab0]
- Updated dependencies [c162abb4]
    - @khanacademy/wonder-blocks-tokens@4.1.0
    - @khanacademy/wonder-blocks-cell@4.0.7
    - @khanacademy/wonder-blocks-clickable@5.0.7
    - @khanacademy/wonder-blocks-layout@3.0.7
    - @khanacademy/wonder-blocks-modal@7.0.5
    - @khanacademy/wonder-blocks-pill@3.0.7
    - @khanacademy/wonder-blocks-search-field@5.0.1

## 8.0.0

### Major Changes

- d8d41dc9: Removes the `light` prop from wonder-blocks-dropdown. This includes removing that in `SingleSelect` and `MultiSelect`.

### Patch Changes

- c774f7da: Updates `SelectOpener` (internal component) from `Dropdown` to match Design specs. Also converts `color` tokens to use `semanticColor` tokens.
- Updated dependencies [8d26588f]
- Updated dependencies [0de25cd8]
    - @khanacademy/wonder-blocks-search-field@5.0.0
    - @khanacademy/wonder-blocks-tokens@4.0.0
    - @khanacademy/wonder-blocks-cell@4.0.6
    - @khanacademy/wonder-blocks-clickable@5.0.6
    - @khanacademy/wonder-blocks-layout@3.0.6
    - @khanacademy/wonder-blocks-modal@7.0.4
    - @khanacademy/wonder-blocks-pill@3.0.6

## 7.0.6

### Patch Changes

- b2df9d32: MultiSelect: Clear error state when "Select none" or "Select all" shortcuts are used
    - @khanacademy/wonder-blocks-search-field@4.0.6

## 7.0.5

### Patch Changes

- Updated dependencies [7516b239]
    - @khanacademy/wonder-blocks-core@11.1.0
    - @khanacademy/wonder-blocks-cell@4.0.5
    - @khanacademy/wonder-blocks-clickable@5.0.5
    - @khanacademy/wonder-blocks-icon@5.0.5
    - @khanacademy/wonder-blocks-layout@3.0.5
    - @khanacademy/wonder-blocks-modal@7.0.3
    - @khanacademy/wonder-blocks-pill@3.0.5
    - @khanacademy/wonder-blocks-search-field@4.0.5
    - @khanacademy/wonder-blocks-typography@3.0.5

## 7.0.4

### Patch Changes

- 11a0f5c6: No functional changes. Adding prepublishOnly script.
- Updated dependencies [11a0f5c6]
    - @khanacademy/wonder-blocks-search-field@4.0.4
    - @khanacademy/wonder-blocks-typography@3.0.4
    - @khanacademy/wonder-blocks-clickable@5.0.4
    - @khanacademy/wonder-blocks-layout@3.0.4
    - @khanacademy/wonder-blocks-timing@6.0.1
    - @khanacademy/wonder-blocks-tokens@3.0.1
    - @khanacademy/wonder-blocks-modal@7.0.2
    - @khanacademy/wonder-blocks-cell@4.0.4
    - @khanacademy/wonder-blocks-core@11.0.1
    - @khanacademy/wonder-blocks-icon@5.0.4
    - @khanacademy/wonder-blocks-pill@3.0.4

## 7.0.3

### Patch Changes

- @khanacademy/wonder-blocks-search-field@4.0.3

## 7.0.2

### Patch Changes

- @khanacademy/wonder-blocks-search-field@4.0.2

## 7.0.1

### Patch Changes

- Updated dependencies [d23c9c5f]
    - @khanacademy/wonder-blocks-core@11.0.0
    - @khanacademy/wonder-blocks-cell@4.0.3
    - @khanacademy/wonder-blocks-clickable@5.0.3
    - @khanacademy/wonder-blocks-icon@5.0.3
    - @khanacademy/wonder-blocks-layout@3.0.3
    - @khanacademy/wonder-blocks-modal@7.0.1
    - @khanacademy/wonder-blocks-pill@3.0.3
    - @khanacademy/wonder-blocks-search-field@4.0.1
    - @khanacademy/wonder-blocks-typography@3.0.3

## 7.0.0

### Major Changes

- 56d961f1: - Migrate Wonder Blocks components off old id providers and onto new `Id` component

### Patch Changes

- b6009b77: Deprecate the ID provider and unique ID utilities
- Updated dependencies [b6009b77]
- Updated dependencies [897686bc]
- Updated dependencies [56d961f1]
    - @khanacademy/wonder-blocks-core@10.0.0
    - @khanacademy/wonder-blocks-search-field@4.0.0
    - @khanacademy/wonder-blocks-modal@7.0.0
    - @khanacademy/wonder-blocks-cell@4.0.2
    - @khanacademy/wonder-blocks-clickable@5.0.2
    - @khanacademy/wonder-blocks-icon@5.0.2
    - @khanacademy/wonder-blocks-layout@3.0.2
    - @khanacademy/wonder-blocks-pill@3.0.2
    - @khanacademy/wonder-blocks-typography@3.0.2

## 6.1.2

### Patch Changes

- 2a9c2fa8: Remove i18n reference from unit tests
    - @khanacademy/wonder-blocks-search-field@3.1.2

## 6.1.1

### Patch Changes

- Updated dependencies [f4abd572]
- Updated dependencies [0955be7e]
    - @khanacademy/wonder-blocks-core@9.0.0
    - @khanacademy/wonder-blocks-modal@6.0.1
    - @khanacademy/wonder-blocks-cell@4.0.1
    - @khanacademy/wonder-blocks-clickable@5.0.1
    - @khanacademy/wonder-blocks-icon@5.0.1
    - @khanacademy/wonder-blocks-layout@3.0.1
    - @khanacademy/wonder-blocks-pill@3.0.1
    - @khanacademy/wonder-blocks-search-field@3.1.1
    - @khanacademy/wonder-blocks-typography@3.0.1

## 6.1.0

### Minor Changes

- 71e70869: # SingleSelect

    - Add `required`, `validate`, and `onValidate` props to support validation.
    - DropdownOpener and SelectOpener:
        - Add `onBlur` prop
        - Set `aria-invalid` if it is in an error state.

- bc4da9ec: # MultiSelect

    - Add `required`, `validate`, and `onValidate` props to support validation.
    - Set `aria-invalid` on the opener if it is in an error state
    - Share validation logic with SingleSelect

### Patch Changes

- c7178e13: Update SingleSelect and MultiSelect to functional components
- 71e70869: Update `DropdownCore` to check for key presses using `event.key` instead of `event.which` or `event.keyCode` (which are both deprecated now)
- Updated dependencies [e9a119a8]
- Updated dependencies [257b6bc3]
    - @khanacademy/wonder-blocks-search-field@3.1.0

## 6.0.0

### Major Changes

- e6abdd17: Upgrade to React 18

### Patch Changes

- Updated dependencies [e6abdd17]
    - @khanacademy/wonder-blocks-timing@6.0.0
    - @khanacademy/wonder-blocks-core@8.0.0
    - @khanacademy/wonder-blocks-cell@4.0.0
    - @khanacademy/wonder-blocks-clickable@5.0.0
    - @khanacademy/wonder-blocks-icon@5.0.0
    - @khanacademy/wonder-blocks-layout@3.0.0
    - @khanacademy/wonder-blocks-modal@6.0.0
    - @khanacademy/wonder-blocks-pill@3.0.0
    - @khanacademy/wonder-blocks-search-field@3.0.0
    - @khanacademy/wonder-blocks-tokens@3.0.0
    - @khanacademy/wonder-blocks-typography@3.0.0

## 5.8.1

### Patch Changes

- c8b5b2e2: [MultiSelect and SingleSelect] Remove `showOpenerLabelAsText` from sharedProps that are passed to SelectOpener

## 5.8.0

### Minor Changes

- 2b8424ca: Allow use of JSX Element as label in SingleSelect and MultiSelect

## 5.7.0

### Minor Changes

- c512e76e: Add `startIcon` prop to Combobox

### Patch Changes

- Updated dependencies [b5cad0b1]
    - @khanacademy/wonder-blocks-modal@5.1.17

## 5.6.3

### Patch Changes

- @khanacademy/wonder-blocks-search-field@2.3.6

## 5.6.2

### Patch Changes

- Updated dependencies [c1110599]
    - @khanacademy/wonder-blocks-icon@4.2.0
    - @khanacademy/wonder-blocks-search-field@2.3.5
    - @khanacademy/wonder-blocks-modal@5.1.16
    - @khanacademy/wonder-blocks-pill@2.5.3

## 5.6.1

### Patch Changes

- Updated dependencies [6999fd39]
    - @khanacademy/wonder-blocks-tokens@2.1.0
    - @khanacademy/wonder-blocks-cell@3.4.6
    - @khanacademy/wonder-blocks-clickable@4.2.9
    - @khanacademy/wonder-blocks-layout@2.2.2
    - @khanacademy/wonder-blocks-modal@5.1.15
    - @khanacademy/wonder-blocks-pill@2.5.2
    - @khanacademy/wonder-blocks-search-field@2.3.4

## 5.6.0

### Minor Changes

- 0b3a28a7: - Combobox: Add error prop to support aria-invalid and styling changes.
    - TextField: Modify aria-invalid order to be overriden by the caller.

### Patch Changes

- @khanacademy/wonder-blocks-search-field@2.3.3

## 5.5.6

### Patch Changes

- @khanacademy/wonder-blocks-search-field@2.3.2

## 5.5.5

### Patch Changes

- @khanacademy/wonder-blocks-modal@5.1.14
- @khanacademy/wonder-blocks-search-field@2.3.1

## 5.5.4

### Patch Changes

- Updated dependencies [659a031d]
    - @khanacademy/wonder-blocks-search-field@2.3.0
    - @khanacademy/wonder-blocks-modal@5.1.13

## 5.5.3

### Patch Changes

- @khanacademy/wonder-blocks-search-field@2.2.27

## 5.5.2

### Patch Changes

- 1e097c20: Change useListbox logic to allow passing a handler for when the selected value changes (instead of relying on useEffect in the caller)

## 5.5.1

### Patch Changes

- 02a1b298: Make sure we don't package tsconfig and tsbuildinfo files
- Updated dependencies [02a1b298]
    - @khanacademy/wonder-blocks-cell@3.4.5
    - @khanacademy/wonder-blocks-clickable@4.2.8
    - @khanacademy/wonder-blocks-core@7.0.1
    - @khanacademy/wonder-blocks-icon@4.1.5
    - @khanacademy/wonder-blocks-layout@2.2.1
    - @khanacademy/wonder-blocks-modal@5.1.12
    - @khanacademy/wonder-blocks-pill@2.5.1
    - @khanacademy/wonder-blocks-search-field@2.2.26
    - @khanacademy/wonder-blocks-timing@5.0.2
    - @khanacademy/wonder-blocks-tokens@2.0.1
    - @khanacademy/wonder-blocks-typography@2.1.16

## 5.5.0

### Minor Changes

- 5fb863d0: Add multiple selection support to `Combobox`
- ea506e85: Add Combobox component with single selection support
- 2ad690b3: Add a11y features to announce combobox changes to screen readers
- b89e828c: Add autocomplete support to Combobox

### Patch Changes

- 326954dd: Update borderColor to be more a11y friendly
- Updated dependencies [5fb863d0]
    - @khanacademy/wonder-blocks-pill@2.5.0
    - @khanacademy/wonder-blocks-search-field@2.2.25
    - @khanacademy/wonder-blocks-modal@5.1.11

## 5.4.6

### Patch Changes

- Updated dependencies [07f7f407]
    - @khanacademy/wonder-blocks-core@7.0.0
    - @khanacademy/wonder-blocks-layout@2.2.0
    - @khanacademy/wonder-blocks-search-field@2.2.24
    - @khanacademy/wonder-blocks-cell@3.4.4
    - @khanacademy/wonder-blocks-clickable@4.2.7
    - @khanacademy/wonder-blocks-icon@4.1.4
    - @khanacademy/wonder-blocks-modal@5.1.10
    - @khanacademy/wonder-blocks-typography@2.1.15

## 5.4.5

### Patch Changes

- Updated dependencies [f17dc1ee]
- Updated dependencies [991eb43f]
    - @khanacademy/wonder-blocks-tokens@2.0.0
    - @khanacademy/wonder-blocks-cell@3.4.3
    - @khanacademy/wonder-blocks-clickable@4.2.6
    - @khanacademy/wonder-blocks-layout@2.1.3
    - @khanacademy/wonder-blocks-modal@5.1.9
    - @khanacademy/wonder-blocks-search-field@2.2.23

## 5.4.4

### Patch Changes

- @khanacademy/wonder-blocks-search-field@2.2.22

## 5.4.3

### Patch Changes

- @khanacademy/wonder-blocks-search-field@2.2.21

## 5.4.2

### Patch Changes

- 559e82d5: Update to build tooling, generating smaller output
- Updated dependencies [559e82d5]
    - @khanacademy/wonder-blocks-cell@3.4.2
    - @khanacademy/wonder-blocks-clickable@4.2.5
    - @khanacademy/wonder-blocks-core@6.4.3
    - @khanacademy/wonder-blocks-icon@4.1.3
    - @khanacademy/wonder-blocks-layout@2.1.2
    - @khanacademy/wonder-blocks-modal@5.1.8
    - @khanacademy/wonder-blocks-search-field@2.2.20
    - @khanacademy/wonder-blocks-timing@5.0.1
    - @khanacademy/wonder-blocks-tokens@1.3.1
    - @khanacademy/wonder-blocks-typography@2.1.14

## 5.4.1

### Patch Changes

- Updated dependencies [eab37b8b]
    - @khanacademy/wonder-blocks-core@6.4.2
    - @khanacademy/wonder-blocks-cell@3.4.1
    - @khanacademy/wonder-blocks-clickable@4.2.4
    - @khanacademy/wonder-blocks-icon@4.1.2
    - @khanacademy/wonder-blocks-layout@2.1.1
    - @khanacademy/wonder-blocks-modal@5.1.7
    - @khanacademy/wonder-blocks-search-field@2.2.19
    - @khanacademy/wonder-blocks-typography@2.1.13

## 5.4.0

### Minor Changes

- 4e82c4c2: Improves support for providing ids to the opener and dropdown elements. These ids are auto-generated if they are not provided.

    Also applies attributes to elements automatically for improved accessibility (`aria-controls`, `aria-haspopup`, `aria-expanded`).

    - `ActionMenu`
        - Adds new `dropdownId` and `id` props. If these are not provided, these ids will be generated automatically
        - `aria-controls` is set to the dropdown id for both default and custom openers
        - Ensure `aria-haspopup` and `aria-expanded` attributes are set on both default and custom openers
    - `SingleSelect` and `MultiSelect`
        - Adds new `dropdownId` prop. If this is not provided, an id will be generated automatically
        - If the `id` prop is not provided, an id for the component is now generated automatically
        - `aria-controls` is set to the dropdown id for both default and custom openers
        - Ensure `id`, `aria-haspopup` and `aria-expanded` attributes are set on both default and custom openers

### Patch Changes

- f099cf87: Improves accessibility of the checked status on `OptionItem` components used
  within the `ActionMenu` component. The checked status is communicated to
  screenreaders by using a `menuitemcheckbox` role with the `aria-checked`
  attribute (instead of `aria-selected`). - `CellCore` (used by `CompactCell` and `DetailCell`) has a new optional
  prop for `aria-checked` - `ClickableRole` type now supports the `menuitemcheckbox` role - `OptionItem`'s `role` prop now also supports the `menuitemcheckbox` role
- Updated dependencies [f099cf87]
    - @khanacademy/wonder-blocks-clickable@4.2.3
    - @khanacademy/wonder-blocks-cell@3.4.0
    - @khanacademy/wonder-blocks-search-field@2.2.18
    - @khanacademy/wonder-blocks-modal@5.1.6

## 5.3.9

### Patch Changes

- c8b273f0: Update default/resting border color to fix a color contrast issue
    - @khanacademy/wonder-blocks-search-field@2.2.17

## 5.3.8

### Patch Changes

- cb95286d: - SingleSelect and MultiSelect: Fixing bug where the components can be opened via keyboard when it is disabled because it has 0 items
    - SingleSelect: If all option items are disabled, the SingleSelect is disabled, similar to the behaviour of the MultiSelect
    - @khanacademy/wonder-blocks-modal@5.1.5
    - @khanacademy/wonder-blocks-search-field@2.2.16

## 5.3.7

### Patch Changes

- f7ff9a77: SingleSelect and MultiSelect: Disable keyboard interactions to open the select if the `disabled` prop is set to `true`. Prevent select from being in an open state if
  `disabled` prop is `true`.

## 5.3.6

### Patch Changes

- cc2d8e86: - Update styling for variants of `SingleSelect` and `MultiSelect`. This addresses some styling edge cases around error/disabled states, focus/hover/active states, and light mode. The `not-allowed` cursor is also applied to the disabled state.
    - Styling in the `SelectOpener` (`SingleSelect` and `MultiSelect`) is now applied using css pseudo-classes (`:focus-visible`, `:hover`, `:active`) instead of applying styles using js.
    - Replaced internal use of `ClickableBehaviour` in `SelectOpener` for normalized keyboard interaction behaviour across browsers.
- 13f49f85: Allow `SingleSelect` and `MultiSelect` to be focusable when disabled. These components now have `aria-disabled` when the `disabled` prop is `true`. This makes it so screenreaders will continue to communicate that the component is disabled, while allowing focus on the disabled component. Focus styling is also added to the disabled state.
- Updated dependencies [47a758b6]
    - @khanacademy/wonder-blocks-layout@2.1.0
    - @khanacademy/wonder-blocks-cell@3.3.7
    - @khanacademy/wonder-blocks-modal@5.1.4
    - @khanacademy/wonder-blocks-search-field@2.2.15

## 5.3.5

### Patch Changes

- Updated dependencies [01fce89e]
    - @khanacademy/wonder-blocks-search-field@2.2.14

## 5.3.4

### Patch Changes

- @khanacademy/wonder-blocks-search-field@2.2.13

## 5.3.3

### Patch Changes

- c3a8fa80: Prevent dropdown item focus when enableTypeAhead is false

## 5.3.2

### Patch Changes

- @khanacademy/wonder-blocks-search-field@2.2.12

## 5.3.1

### Patch Changes

- Updated dependencies [5dfac06e]
    - @khanacademy/wonder-blocks-core@6.4.1
    - @khanacademy/wonder-blocks-cell@3.3.6
    - @khanacademy/wonder-blocks-clickable@4.2.2
    - @khanacademy/wonder-blocks-icon@4.1.1
    - @khanacademy/wonder-blocks-layout@2.0.33
    - @khanacademy/wonder-blocks-modal@5.1.3
    - @khanacademy/wonder-blocks-search-field@2.2.11
    - @khanacademy/wonder-blocks-typography@2.1.12

## 5.3.0

### Minor Changes

- 7030948a: Add `Listbox` component with Single and Multiple selection support

### Patch Changes

- Updated dependencies [f72f7dd4]
    - @khanacademy/wonder-blocks-timing@5.0.0
    - @khanacademy/wonder-blocks-modal@5.1.2

## 5.2.1

### Patch Changes

- Updated dependencies [9bfeead9]
    - @khanacademy/wonder-blocks-tokens@1.3.0
    - @khanacademy/wonder-blocks-cell@3.3.5
    - @khanacademy/wonder-blocks-clickable@4.2.1
    - @khanacademy/wonder-blocks-layout@2.0.32
    - @khanacademy/wonder-blocks-modal@5.1.1
    - @khanacademy/wonder-blocks-search-field@2.2.10

## 5.2.0

### Minor Changes

- 58075352: Change testId to render the default Testing Library HTML attribute: data-testid (was data-test-id)

### Patch Changes

- Updated dependencies [58075352]
    - @khanacademy/wonder-blocks-clickable@4.2.0
    - @khanacademy/wonder-blocks-modal@5.1.0
    - @khanacademy/wonder-blocks-core@6.4.0
    - @khanacademy/wonder-blocks-icon@4.1.0
    - @khanacademy/wonder-blocks-search-field@2.2.9
    - @khanacademy/wonder-blocks-cell@3.3.4
    - @khanacademy/wonder-blocks-layout@2.0.31
    - @khanacademy/wonder-blocks-typography@2.1.11

## 5.1.11

### Patch Changes

- Updated dependencies [1b741a83]
    - @khanacademy/wonder-blocks-modal@5.0.0
    - @khanacademy/wonder-blocks-search-field@2.2.8

## 5.1.10

### Patch Changes

- 874081aa: Remove wonder-blocks-color dependency in favor of wonder-blocks-tokens
- Updated dependencies [874081aa]
- Updated dependencies [874081aa]
- Updated dependencies [a9bf603a]
    - @khanacademy/wonder-blocks-tokens@1.2.0
    - @khanacademy/wonder-blocks-modal@4.2.8
    - @khanacademy/wonder-blocks-cell@3.3.3
    - @khanacademy/wonder-blocks-clickable@4.1.3
    - @khanacademy/wonder-blocks-layout@2.0.30
    - @khanacademy/wonder-blocks-search-field@2.2.7

## 5.1.9

### Patch Changes

- Updated dependencies [c39bfd29]
    - @khanacademy/wonder-blocks-layout@2.0.29
    - @khanacademy/wonder-blocks-cell@3.3.2
    - @khanacademy/wonder-blocks-modal@4.2.7
    - @khanacademy/wonder-blocks-search-field@2.2.6

## 5.1.8

### Patch Changes

- Updated dependencies [e6433bee]
    - @khanacademy/wonder-blocks-clickable@4.1.2
    - @khanacademy/wonder-blocks-cell@3.3.1
    - @khanacademy/wonder-blocks-search-field@2.2.5
    - @khanacademy/wonder-blocks-modal@4.2.6

## 5.1.7

### Patch Changes

- aca7ad76: Don't select disabled items using the "Select all" shortcut
- f0e82953: Fix an issue where OptionItem is not vertically centered
- Updated dependencies [4cfb4977]
- Updated dependencies [dbe7c753]
    - @khanacademy/wonder-blocks-tokens@1.1.0
    - @khanacademy/wonder-blocks-cell@3.3.0
    - @khanacademy/wonder-blocks-clickable@4.1.1
    - @khanacademy/wonder-blocks-layout@2.0.28
    - @khanacademy/wonder-blocks-modal@4.2.5
    - @khanacademy/wonder-blocks-search-field@2.2.4

## 5.1.6

### Patch Changes

- Updated dependencies [60fdac1c]
    - @khanacademy/wonder-blocks-clickable@4.1.0
    - @khanacademy/wonder-blocks-cell@3.2.3
    - @khanacademy/wonder-blocks-search-field@2.2.3
    - @khanacademy/wonder-blocks-modal@4.2.4

## 5.1.5

### Patch Changes

- Updated dependencies [e83f8991]
    - @khanacademy/wonder-blocks-tokens@1.0.0
    - @khanacademy/wonder-blocks-cell@3.2.2
    - @khanacademy/wonder-blocks-clickable@4.0.14
    - @khanacademy/wonder-blocks-layout@2.0.27
    - @khanacademy/wonder-blocks-modal@4.2.3
    - @khanacademy/wonder-blocks-search-field@2.2.2

## 5.1.4

### Patch Changes

- 60aba5b8: Update internal spacing references (from wb-spacing to wb-tokens)
- 7cd7f6cc: Replace theming.tokens with wb-tokens and update callsites to use the new export
- 7c51f377: Migrate wb-color imports to use tokens.color
- Updated dependencies [60aba5b8]
- Updated dependencies [7cd7f6cc]
- Updated dependencies [7c51f377]
- Updated dependencies [7cd7f6cc]
- Updated dependencies [7c51f377]
    - @khanacademy/wonder-blocks-search-field@2.2.1
    - @khanacademy/wonder-blocks-layout@2.0.26
    - @khanacademy/wonder-blocks-modal@4.2.2
    - @khanacademy/wonder-blocks-cell@3.2.1
    - @khanacademy/wonder-blocks-tokens@0.2.0
    - @khanacademy/wonder-blocks-clickable@4.0.13

## 5.1.3

### Patch Changes

- Updated dependencies [0c329565]
    - @khanacademy/wonder-blocks-search-field@2.2.0

## 5.1.2

### Patch Changes

- Updated dependencies [80592e75]
    - @khanacademy/wonder-blocks-theming@1.3.0
    - @khanacademy/wonder-blocks-modal@4.2.1
    - @khanacademy/wonder-blocks-search-field@2.1.27

## 5.1.1

### Patch Changes

- 0221ea14: Fix filter functionality (SingleSelect)

## 5.1.0

### Minor Changes

- c01f6864: Add `opened` state to OpenerProps on Dropdown custom opener function.

## 5.0.2

### Patch Changes

- 0aaf4e6e: Fix focus state on custom openers
- Updated dependencies [b7bae8f2]
- Updated dependencies [09c61d25]
    - @khanacademy/wonder-blocks-modal@4.2.0

## 5.0.1

### Patch Changes

- 5d34b4b4: Fix issue with empty option items
- Updated dependencies [1b21747a]
    - @khanacademy/wonder-blocks-modal@4.1.0

## 5.0.0

### Major Changes

- 56a896c6: Allow custom OptionItem elements (internally using cell components)

### Patch Changes

- 70e846cb: Allow changing the popper's height to accomodate for the viewport size
- Updated dependencies [56a896c6]
- Updated dependencies [23ab9f8c]
- Updated dependencies [6df21f71]
    - @khanacademy/wonder-blocks-cell@3.2.0
    - @khanacademy/wonder-blocks-icon@4.0.1
    - @khanacademy/wonder-blocks-core@6.3.1
    - @khanacademy/wonder-blocks-search-field@2.1.26
    - @khanacademy/wonder-blocks-clickable@4.0.12
    - @khanacademy/wonder-blocks-layout@2.0.25
    - @khanacademy/wonder-blocks-modal@4.0.39
    - @khanacademy/wonder-blocks-typography@2.1.10

## 4.0.0

### Major Changes

- 860d9ef9: Allow custom `ActionItem` components by using Cell internally.

    - Removed `ClickableBehavior` from `ActionItem` and replaced it with
      `CompactCell` (which internally uses `Clickable`).
    - Removed `skipClientNav` from `ActionItem` as it is no longer used/needed.

### Patch Changes

- Updated dependencies [860d9ef9]
    - @khanacademy/wonder-blocks-cell@3.1.0
    - @khanacademy/wonder-blocks-modal@4.0.38
    - @khanacademy/wonder-blocks-search-field@2.1.25

## 3.1.10

### Patch Changes

- Updated dependencies [171e3b01]
    - @khanacademy/wonder-blocks-icon@4.0.0
    - @khanacademy/wonder-blocks-search-field@2.1.24
    - @khanacademy/wonder-blocks-modal@4.0.37

## 3.1.9

### Patch Changes

- Updated dependencies [96f675d2]
    - @khanacademy/wonder-blocks-icon@3.0.0
    - @khanacademy/wonder-blocks-search-field@2.1.23
    - @khanacademy/wonder-blocks-modal@4.0.36

## 3.1.8

### Patch Changes

- Updated dependencies [edcfbe14]
    - @khanacademy/wonder-blocks-theming@1.2.1
    - @khanacademy/wonder-blocks-modal@4.0.35
    - @khanacademy/wonder-blocks-search-field@2.1.22

## 3.1.7

### Patch Changes

- Updated dependencies [6b8bf8d5]
    - @khanacademy/wonder-blocks-clickable@4.0.11
    - @khanacademy/wonder-blocks-search-field@2.1.21
    - @khanacademy/wonder-blocks-modal@4.0.34

## 3.1.6

### Patch Changes

- af26c590: Add PhosphorIcon support to Dropdown
- Updated dependencies [7b24db93]
- Updated dependencies [c8e9ce34]
    - @khanacademy/wonder-blocks-clickable@4.0.10
    - @khanacademy/wonder-blocks-search-field@2.1.20
    - @khanacademy/wonder-blocks-modal@4.0.33

## 3.1.5

### Patch Changes

- Updated dependencies [3f854fe8]
    - @khanacademy/wonder-blocks-theming@1.2.0
    - @khanacademy/wonder-blocks-modal@4.0.32
    - @khanacademy/wonder-blocks-search-field@2.1.19

## 3.1.4

### Patch Changes

- Updated dependencies [7055ca94]
    - @khanacademy/wonder-blocks-core@6.3.0
    - @khanacademy/wonder-blocks-clickable@4.0.9
    - @khanacademy/wonder-blocks-icon@2.2.1
    - @khanacademy/wonder-blocks-layout@2.0.24
    - @khanacademy/wonder-blocks-modal@4.0.31
    - @khanacademy/wonder-blocks-search-field@2.1.18
    - @khanacademy/wonder-blocks-typography@2.1.9

## 3.1.3

### Patch Changes

- Updated dependencies [b6fbd635]
- Updated dependencies [cc6b1950]
    - @khanacademy/wonder-blocks-layout@2.0.23
    - @khanacademy/wonder-blocks-search-field@2.1.17
    - @khanacademy/wonder-blocks-modal@4.0.30

## 3.1.2

### Patch Changes

- Updated dependencies [ea0e7c02]
    - @khanacademy/wonder-blocks-icon@2.2.0
    - @khanacademy/wonder-blocks-modal@4.0.29
    - @khanacademy/wonder-blocks-search-field@2.1.16

## 3.1.1

### Patch Changes

- Updated dependencies [48d3c7e9]
    - @khanacademy/wonder-blocks-color@3.0.0
    - @khanacademy/wonder-blocks-clickable@4.0.8
    - @khanacademy/wonder-blocks-modal@4.0.28
    - @khanacademy/wonder-blocks-search-field@2.1.15
    - @khanacademy/wonder-blocks-theming@1.1.1

## 3.1.0

### Minor Changes

- d1a5796a: Added error prop

## 3.0.29

### Patch Changes

- Updated dependencies [80cab317]
    - @khanacademy/wonder-blocks-clickable@4.0.7
    - @khanacademy/wonder-blocks-modal@4.0.27
    - @khanacademy/wonder-blocks-search-field@2.1.14

## 3.0.28

### Patch Changes

- Updated dependencies [695f2567]
    - @khanacademy/wonder-blocks-timing@4.0.2
    - @khanacademy/wonder-blocks-modal@4.0.26

## 3.0.27

### Patch Changes

- Updated dependencies [4b97b9a2]
    - @khanacademy/wonder-blocks-core@6.2.0
    - @khanacademy/wonder-blocks-clickable@4.0.6
    - @khanacademy/wonder-blocks-icon@2.1.6
    - @khanacademy/wonder-blocks-layout@2.0.22
    - @khanacademy/wonder-blocks-modal@4.0.25
    - @khanacademy/wonder-blocks-search-field@2.1.13
    - @khanacademy/wonder-blocks-typography@2.1.8

## 3.0.26

### Patch Changes

- Updated dependencies [2871f0a9]
    - @khanacademy/wonder-blocks-core@6.1.1
    - @khanacademy/wonder-blocks-clickable@4.0.5
    - @khanacademy/wonder-blocks-icon@2.1.5
    - @khanacademy/wonder-blocks-layout@2.0.21
    - @khanacademy/wonder-blocks-modal@4.0.24
    - @khanacademy/wonder-blocks-search-field@2.1.12
    - @khanacademy/wonder-blocks-typography@2.1.7

## 3.0.25

### Patch Changes

- Updated dependencies [efb59c29]
- Updated dependencies [834855e5]
- Updated dependencies [8bc40ed2]
    - @khanacademy/wonder-blocks-core@6.1.0
    - @khanacademy/wonder-blocks-clickable@4.0.4
    - @khanacademy/wonder-blocks-icon@2.1.4
    - @khanacademy/wonder-blocks-layout@2.0.20
    - @khanacademy/wonder-blocks-modal@4.0.23
    - @khanacademy/wonder-blocks-search-field@2.1.11
    - @khanacademy/wonder-blocks-typography@2.1.6

## 3.0.24

### Patch Changes

- Updated dependencies [f19da46e]
    - @khanacademy/wonder-blocks-core@6.0.2
    - @khanacademy/wonder-blocks-clickable@4.0.3
    - @khanacademy/wonder-blocks-icon@2.1.3
    - @khanacademy/wonder-blocks-layout@2.0.19
    - @khanacademy/wonder-blocks-modal@4.0.22
    - @khanacademy/wonder-blocks-search-field@2.1.10
    - @khanacademy/wonder-blocks-typography@2.1.5

## 3.0.23

### Patch Changes

- Updated dependencies [8dc4a5a3]
- Updated dependencies [1920feb8]
    - @khanacademy/wonder-blocks-clickable@4.0.2
    - @khanacademy/wonder-blocks-core@6.0.1
    - @khanacademy/wonder-blocks-icon@2.1.2
    - @khanacademy/wonder-blocks-layout@2.0.18
    - @khanacademy/wonder-blocks-modal@4.0.21
    - @khanacademy/wonder-blocks-search-field@2.1.9
    - @khanacademy/wonder-blocks-typography@2.1.4

## 3.0.22

### Patch Changes

- Updated dependencies [f230b267]
    - @khanacademy/wonder-blocks-clickable@4.0.1
    - @khanacademy/wonder-blocks-search-field@2.1.8
    - @khanacademy/wonder-blocks-modal@4.0.20

## 3.0.21

### Patch Changes

- Updated dependencies [8c77f29d]
- Updated dependencies [674a1e5c]
- Updated dependencies [674a1e5c]
- Updated dependencies [674a1e5c]
    - @khanacademy/wonder-blocks-clickable@4.0.0
    - @khanacademy/wonder-blocks-modal@4.0.19
    - @khanacademy/wonder-blocks-core@6.0.0
    - @khanacademy/wonder-blocks-icon@2.1.1
    - @khanacademy/wonder-blocks-layout@2.0.17
    - @khanacademy/wonder-blocks-search-field@2.1.7
    - @khanacademy/wonder-blocks-typography@2.1.3

## 3.0.20

### Patch Changes

- Updated dependencies [ec6a33a4]
- Updated dependencies [1344436f]
    - @khanacademy/wonder-blocks-icon@2.1.0
    - @khanacademy/wonder-blocks-core@5.4.0
    - @khanacademy/wonder-blocks-search-field@2.1.6
    - @khanacademy/wonder-blocks-modal@4.0.18
    - @khanacademy/wonder-blocks-clickable@3.1.3
    - @khanacademy/wonder-blocks-layout@2.0.16
    - @khanacademy/wonder-blocks-typography@2.1.2

## 3.0.19

### Patch Changes

- Updated dependencies [9f3752d4]
    - @khanacademy/wonder-blocks-typography@2.1.1
    - @khanacademy/wonder-blocks-core@5.3.1
    - @khanacademy/wonder-blocks-modal@4.0.17
    - @khanacademy/wonder-blocks-search-field@2.1.5
    - @khanacademy/wonder-blocks-clickable@3.1.2
    - @khanacademy/wonder-blocks-icon@2.0.15
    - @khanacademy/wonder-blocks-layout@2.0.15

## 3.0.18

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
    - @khanacademy/wonder-blocks-search-field@2.1.4
    - @khanacademy/wonder-blocks-modal@4.0.16
    - @khanacademy/wonder-blocks-clickable@3.1.1
    - @khanacademy/wonder-blocks-icon@2.0.14
    - @khanacademy/wonder-blocks-layout@2.0.14

## 3.0.17

### Patch Changes

- Updated dependencies [ad8beb23]
    - @khanacademy/wonder-blocks-clickable@3.1.0
    - @khanacademy/wonder-blocks-search-field@2.1.3
    - @khanacademy/wonder-blocks-modal@4.0.15

## 3.0.16

### Patch Changes

- Updated dependencies [d4c412b5]
    - @khanacademy/wonder-blocks-core@5.2.3
    - @khanacademy/wonder-blocks-clickable@3.0.13
    - @khanacademy/wonder-blocks-icon@2.0.13
    - @khanacademy/wonder-blocks-layout@2.0.13
    - @khanacademy/wonder-blocks-modal@4.0.14
    - @khanacademy/wonder-blocks-search-field@2.1.2
    - @khanacademy/wonder-blocks-typography@2.0.13

## 3.0.15

### Patch Changes

- Updated dependencies [64a188e3]
    - @khanacademy/wonder-blocks-core@5.2.2
    - @khanacademy/wonder-blocks-clickable@3.0.12
    - @khanacademy/wonder-blocks-icon@2.0.12
    - @khanacademy/wonder-blocks-layout@2.0.12
    - @khanacademy/wonder-blocks-modal@4.0.13
    - @khanacademy/wonder-blocks-search-field@2.1.1
    - @khanacademy/wonder-blocks-typography@2.0.12

## 3.0.14

### Patch Changes

- Updated dependencies [3f86013b]
    - @khanacademy/wonder-blocks-search-field@2.1.0

## 3.0.13

### Patch Changes

- df9a10aa: Update state and props to be readonly in components using getDerivedStateFromProps()
- Updated dependencies [5a1ea891]
- Updated dependencies [df9a10aa]
    - @khanacademy/wonder-blocks-layout@2.0.11
    - @khanacademy/wonder-blocks-modal@4.0.12
    - @khanacademy/wonder-blocks-core@5.2.1
    - @khanacademy/wonder-blocks-clickable@3.0.11
    - @khanacademy/wonder-blocks-timing@4.0.1
    - @khanacademy/wonder-blocks-icon@2.0.11
    - @khanacademy/wonder-blocks-search-field@2.0.13
    - @khanacademy/wonder-blocks-typography@2.0.11

## 3.0.12

### Patch Changes

- @khanacademy/wonder-blocks-search-field@2.0.12

## 3.0.11

### Patch Changes

- fa70c895: Remove all TypeScript error suppressions on JSX attributes
- Updated dependencies [fa70c895]
- Updated dependencies [19ab0408]
- Updated dependencies [fa70c895]
    - @khanacademy/wonder-blocks-core@5.2.0
    - @khanacademy/wonder-blocks-modal@4.0.11
    - @khanacademy/wonder-blocks-clickable@3.0.10
    - @khanacademy/wonder-blocks-icon@2.0.10
    - @khanacademy/wonder-blocks-layout@2.0.10
    - @khanacademy/wonder-blocks-search-field@2.0.11
    - @khanacademy/wonder-blocks-typography@2.0.10

## 3.0.10

### Patch Changes

- Updated dependencies [0c2607e6]
    - @khanacademy/wonder-blocks-timing@4.0.0
    - @khanacademy/wonder-blocks-search-field@2.0.10
    - @khanacademy/wonder-blocks-modal@4.0.10

## 3.0.9

### Patch Changes

- a6164ed0: Don't use React.FC<> for functional components
- Updated dependencies [3c400719]
- Updated dependencies [a6164ed0]
    - @khanacademy/wonder-blocks-core@5.1.0
    - @khanacademy/wonder-blocks-modal@4.0.9
    - @khanacademy/wonder-blocks-timing@3.0.3
    - @khanacademy/wonder-blocks-search-field@2.0.9
    - @khanacademy/wonder-blocks-clickable@3.0.9
    - @khanacademy/wonder-blocks-icon@2.0.9
    - @khanacademy/wonder-blocks-layout@2.0.9
    - @khanacademy/wonder-blocks-typography@2.0.9

## 3.0.8

### Patch Changes

- @khanacademy/wonder-blocks-clickable@3.0.8
- @khanacademy/wonder-blocks-icon@2.0.8
- @khanacademy/wonder-blocks-layout@2.0.8
- @khanacademy/wonder-blocks-modal@4.0.8
- @khanacademy/wonder-blocks-search-field@2.0.8
- @khanacademy/wonder-blocks-typography@2.0.8

## 3.0.7

### Patch Changes

- @khanacademy/wonder-blocks-clickable@3.0.7
- @khanacademy/wonder-blocks-icon@2.0.7
- @khanacademy/wonder-blocks-layout@2.0.7
- @khanacademy/wonder-blocks-modal@4.0.7
- @khanacademy/wonder-blocks-search-field@2.0.7
- @khanacademy/wonder-blocks-typography@2.0.7

## 3.0.6

### Patch Changes

- c20f48f3: Don't transpile classes when building bundles
- Updated dependencies [c20f48f3]
    - @khanacademy/wonder-blocks-clickable@3.0.6
    - @khanacademy/wonder-blocks-core@5.0.4
    - @khanacademy/wonder-blocks-icon@2.0.6
    - @khanacademy/wonder-blocks-layout@2.0.6
    - @khanacademy/wonder-blocks-modal@4.0.6
    - @khanacademy/wonder-blocks-search-field@2.0.6
    - @khanacademy/wonder-blocks-timing@3.0.2
    - @khanacademy/wonder-blocks-typography@2.0.6

## 3.0.5

### Patch Changes

- @khanacademy/wonder-blocks-clickable@3.0.5
- @khanacademy/wonder-blocks-icon@2.0.5
- @khanacademy/wonder-blocks-layout@2.0.5
- @khanacademy/wonder-blocks-modal@4.0.5
- @khanacademy/wonder-blocks-search-field@2.0.5
- @khanacademy/wonder-blocks-typography@2.0.5

## 3.0.4

### Patch Changes

- @khanacademy/wonder-blocks-clickable@3.0.4
- @khanacademy/wonder-blocks-icon@2.0.4
- @khanacademy/wonder-blocks-layout@2.0.4
- @khanacademy/wonder-blocks-modal@4.0.4
- @khanacademy/wonder-blocks-search-field@2.0.4
- @khanacademy/wonder-blocks-typography@2.0.4

## 3.0.3

### Patch Changes

- Updated dependencies [b281e2eb]
    - @khanacademy/wonder-blocks-core@5.0.3
    - @khanacademy/wonder-blocks-clickable@3.0.3
    - @khanacademy/wonder-blocks-icon@2.0.3
    - @khanacademy/wonder-blocks-layout@2.0.3
    - @khanacademy/wonder-blocks-modal@4.0.3
    - @khanacademy/wonder-blocks-search-field@2.0.3
    - @khanacademy/wonder-blocks-typography@2.0.3

## 3.0.2

### Patch Changes

- Updated dependencies [21ce20c7]
    - @khanacademy/wonder-blocks-core@5.0.2
    - @khanacademy/wonder-blocks-clickable@3.0.2
    - @khanacademy/wonder-blocks-icon@2.0.2
    - @khanacademy/wonder-blocks-layout@2.0.2
    - @khanacademy/wonder-blocks-modal@4.0.2
    - @khanacademy/wonder-blocks-search-field@2.0.2
    - @khanacademy/wonder-blocks-typography@2.0.2

## 3.0.1

### Patch Changes

- ccb6fe00: Miscellaneous TS type fixes
- d4c2b18c: Fix a variety of issues with Flow types generated by flowgen
- Updated dependencies [ccb6fe00]
- Updated dependencies [d4c2b18c]
    - @khanacademy/wonder-blocks-clickable@3.0.1
    - @khanacademy/wonder-blocks-core@5.0.1
    - @khanacademy/wonder-blocks-icon@2.0.1
    - @khanacademy/wonder-blocks-layout@2.0.1
    - @khanacademy/wonder-blocks-modal@4.0.1
    - @khanacademy/wonder-blocks-timing@3.0.1
    - @khanacademy/wonder-blocks-typography@2.0.1
    - @khanacademy/wonder-blocks-color@2.0.1
    - @khanacademy/wonder-blocks-search-field@2.0.1
    - @khanacademy/wonder-blocks-spacing@4.0.1

## 3.0.0

### Major Changes

- 1ca4d7e3: Fix minor issue with generate Flow types (this is a major bump b/c I forgot to do one after doing the TS conversion)

### Patch Changes

- Updated dependencies [ef661acf]
- Updated dependencies [1ca4d7e3]
    - @khanacademy/wonder-blocks-timing@3.0.0
    - @khanacademy/wonder-blocks-clickable@3.0.0
    - @khanacademy/wonder-blocks-color@2.0.0
    - @khanacademy/wonder-blocks-core@5.0.0
    - @khanacademy/wonder-blocks-icon@2.0.0
    - @khanacademy/wonder-blocks-layout@2.0.0
    - @khanacademy/wonder-blocks-modal@4.0.0
    - @khanacademy/wonder-blocks-search-field@2.0.0
    - @khanacademy/wonder-blocks-spacing@4.0.0
    - @khanacademy/wonder-blocks-typography@2.0.0

## 2.10.10

### Patch Changes

- b5ba5568: Ensure that flow lib defs use React.ElementConfig<> isntead of JSX.LibraryManagedAttributes<>
- Updated dependencies [b5ba5568]
    - @khanacademy/wonder-blocks-clickable@2.4.8
    - @khanacademy/wonder-blocks-color@1.2.3
    - @khanacademy/wonder-blocks-core@4.9.1
    - @khanacademy/wonder-blocks-icon@1.2.40
    - @khanacademy/wonder-blocks-layout@1.4.19
    - @khanacademy/wonder-blocks-modal@3.0.10
    - @khanacademy/wonder-blocks-search-field@1.0.22
    - @khanacademy/wonder-blocks-spacing@3.0.7
    - @khanacademy/wonder-blocks-timing@2.1.3
    - @khanacademy/wonder-blocks-typography@1.1.41

## 2.10.9

### Patch Changes

- Updated dependencies [779b031d]
    - @khanacademy/wonder-blocks-core@4.9.0
    - @khanacademy/wonder-blocks-clickable@2.4.7
    - @khanacademy/wonder-blocks-icon@1.2.39
    - @khanacademy/wonder-blocks-layout@1.4.18
    - @khanacademy/wonder-blocks-modal@3.0.9
    - @khanacademy/wonder-blocks-search-field@1.0.21
    - @khanacademy/wonder-blocks-typography@1.1.40

## 2.10.8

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
    - @khanacademy/wonder-blocks-clickable@2.4.6
    - @khanacademy/wonder-blocks-color@1.2.2
    - @khanacademy/wonder-blocks-core@4.8.0
    - @khanacademy/wonder-blocks-icon@1.2.38
    - @khanacademy/wonder-blocks-layout@1.4.17
    - @khanacademy/wonder-blocks-modal@3.0.8
    - @khanacademy/wonder-blocks-search-field@1.0.20
    - @khanacademy/wonder-blocks-spacing@3.0.6
    - @khanacademy/wonder-blocks-timing@2.1.2
    - @khanacademy/wonder-blocks-typography@1.1.39

## 2.10.7

### Patch Changes

- 91cb727c: Remove file extensions from imports
- Updated dependencies [91cb727c]
- Updated dependencies [91cb727c]
- Updated dependencies [91cb727c]
- Updated dependencies [91cb727c]
    - @khanacademy/wonder-blocks-icon@1.2.37
    - @khanacademy/wonder-blocks-clickable@2.4.5
    - @khanacademy/wonder-blocks-color@1.2.1
    - @khanacademy/wonder-blocks-core@4.7.0
    - @khanacademy/wonder-blocks-layout@1.4.16
    - @khanacademy/wonder-blocks-modal@3.0.7
    - @khanacademy/wonder-blocks-search-field@1.0.19
    - @khanacademy/wonder-blocks-timing@2.1.1
    - @khanacademy/wonder-blocks-typography@1.1.38

## 2.10.6

### Patch Changes

- Updated dependencies [1a5624d4]
    - @khanacademy/wonder-blocks-icon@1.2.36
    - @khanacademy/wonder-blocks-modal@3.0.6
    - @khanacademy/wonder-blocks-search-field@1.0.18

## 2.10.5

### Patch Changes

- Updated dependencies [496119f2]
    - @khanacademy/wonder-blocks-clickable@2.4.4
    - @khanacademy/wonder-blocks-core@4.6.2
    - @khanacademy/wonder-blocks-modal@3.0.5
    - @khanacademy/wonder-blocks-search-field@1.0.17
    - @khanacademy/wonder-blocks-icon@1.2.35
    - @khanacademy/wonder-blocks-layout@1.4.15
    - @khanacademy/wonder-blocks-typography@1.1.37

## 2.10.4

### Patch Changes

- @khanacademy/wonder-blocks-clickable@2.4.3
- @khanacademy/wonder-blocks-core@4.6.1
- @khanacademy/wonder-blocks-icon@1.2.34
- @khanacademy/wonder-blocks-layout@1.4.14
- @khanacademy/wonder-blocks-modal@3.0.4
- @khanacademy/wonder-blocks-search-field@1.0.16
- @khanacademy/wonder-blocks-typography@1.1.36

## 2.10.3

### Patch Changes

- Updated dependencies [b561425a]
- Updated dependencies [a566e232]
- Updated dependencies [d2b21a6e]
    - @khanacademy/wonder-blocks-core@4.6.0
    - @khanacademy/wonder-blocks-clickable@2.4.2
    - @khanacademy/wonder-blocks-icon@1.2.33
    - @khanacademy/wonder-blocks-layout@1.4.13
    - @khanacademy/wonder-blocks-modal@3.0.3
    - @khanacademy/wonder-blocks-search-field@1.0.15
    - @khanacademy/wonder-blocks-typography@1.1.35

## 2.10.2

### Patch Changes

- Updated dependencies [4c682709]
    - @khanacademy/wonder-blocks-clickable@2.4.1
    - @khanacademy/wonder-blocks-modal@3.0.2
    - @khanacademy/wonder-blocks-search-field@1.0.14

## 2.10.1

### Patch Changes

- 29d57cdc: Fixes bug where going from empty to filled shifts the dropdown box’s position when inline with text

## 2.10.0

### Minor Changes

- 0e773ce6: Add `autoFocus` and `enableTypeAhead` props to improve keyboard navigation with the `SingleSelect` component

## 2.9.5

### Patch Changes

- ceb111df: ClickableBehavior no longer has tabIndex 0 by default. It must be passed in.
- Updated dependencies [ceb111df]
    - @khanacademy/wonder-blocks-clickable@2.4.0
    - @khanacademy/wonder-blocks-modal@3.0.1
    - @khanacademy/wonder-blocks-search-field@1.0.13

## 2.9.4

### Patch Changes

- Updated dependencies [13cdc7fe]
    - @khanacademy/wonder-blocks-modal@3.0.0

## 2.9.3

### Patch Changes

- Updated dependencies [f3bcc1a9]
    - @khanacademy/wonder-blocks-modal@2.3.11

## 2.9.2

### Patch Changes

- Updated dependencies [175a2dd2]
    - @khanacademy/wonder-blocks-core@4.5.0
    - @khanacademy/wonder-blocks-clickable@2.3.3
    - @khanacademy/wonder-blocks-icon@1.2.32
    - @khanacademy/wonder-blocks-layout@1.4.12
    - @khanacademy/wonder-blocks-modal@2.3.10
    - @khanacademy/wonder-blocks-search-field@1.0.12
    - @khanacademy/wonder-blocks-typography@1.1.34

## 2.9.1

### Patch Changes

- Updated dependencies [5b8ba5da]
    - @khanacademy/wonder-blocks-clickable@2.3.2
    - @khanacademy/wonder-blocks-modal@2.3.9
    - @khanacademy/wonder-blocks-search-field@1.0.11

## 2.9.0

### Minor Changes

- 3bae2aba: Added `labels` prop to be able to translate some internal texts (already supported by MultiSelect)

### Patch Changes

- Updated dependencies [3bae2aba]
    - @khanacademy/wonder-blocks-icon@1.2.31
    - @khanacademy/wonder-blocks-modal@2.3.8
    - @khanacademy/wonder-blocks-search-field@1.0.10

## 2.8.3

### Patch Changes

- Updated dependencies [6ee20af9]
    - @khanacademy/wonder-blocks-core@4.4.0
    - @khanacademy/wonder-blocks-button@3.0.3
    - @khanacademy/wonder-blocks-clickable@2.3.1
    - @khanacademy/wonder-blocks-icon@1.2.30
    - @khanacademy/wonder-blocks-icon-button@3.4.11
    - @khanacademy/wonder-blocks-layout@1.4.11
    - @khanacademy/wonder-blocks-modal@2.3.7
    - @khanacademy/wonder-blocks-search-field@1.0.9
    - @khanacademy/wonder-blocks-typography@1.1.33

## 2.8.2

### Patch Changes

- Updated dependencies [2546b126]
    - @khanacademy/wonder-blocks-modal@2.3.6

## 2.8.1

### Patch Changes

- Updated dependencies [34c7aacb]
    - @khanacademy/wonder-blocks-color@1.2.0
    - @khanacademy/wonder-blocks-button@3.0.2
    - @khanacademy/wonder-blocks-icon-button@3.4.10
    - @khanacademy/wonder-blocks-modal@2.3.5
    - @khanacademy/wonder-blocks-search-field@1.0.8

## 2.8.0

### Minor Changes

- ee6fc773: Added keyboard support to search items when the dropdown is focused, included "Enter" as a key to trigger actions with the "option" role

### Patch Changes

- Updated dependencies [ee6fc773]
    - @khanacademy/wonder-blocks-clickable@2.3.0
    - @khanacademy/wonder-blocks-button@3.0.1
    - @khanacademy/wonder-blocks-icon-button@3.4.9
    - @khanacademy/wonder-blocks-modal@2.3.4
    - @khanacademy/wonder-blocks-search-field@1.0.7

## 2.7.6

### Patch Changes

- 3007ecd7: Move the search field out of the listbox container

## 2.7.5

### Patch Changes

- Updated dependencies [85c31780]
    - @khanacademy/wonder-blocks-button@3.0.0

## 2.7.4

### Patch Changes

- Updated dependencies [83486dba]
    - @khanacademy/wonder-blocks-icon@1.2.29
    - @khanacademy/wonder-blocks-button@2.11.7
    - @khanacademy/wonder-blocks-icon-button@3.4.8
    - @khanacademy/wonder-blocks-modal@2.3.3
    - @khanacademy/wonder-blocks-search-field@1.0.6

## 2.7.3

### Patch Changes

- d0a76cf5: Add live region to announce the number of options (fixing an iOS issue)

## 2.7.2

### Patch Changes

- Updated dependencies [5f4a4297]
- Updated dependencies [2b96fd59]
    - @khanacademy/wonder-blocks-core@4.3.2
    - @khanacademy/wonder-blocks-button@2.11.6
    - @khanacademy/wonder-blocks-clickable@2.2.7
    - @khanacademy/wonder-blocks-icon@1.2.28
    - @khanacademy/wonder-blocks-icon-button@3.4.7
    - @khanacademy/wonder-blocks-layout@1.4.10
    - @khanacademy/wonder-blocks-modal@2.3.2
    - @khanacademy/wonder-blocks-search-field@1.0.5
    - @khanacademy/wonder-blocks-typography@1.1.32

## 2.7.1

### Patch Changes

- 9c2580e6: Fixed the search field focus bug in dropdowns

## 2.7.0

### Minor Changes

- b3960766: Replaced core elements with Wonder Blocks SearchField (added dependency to SearchField)

### Patch Changes

- Updated dependencies [b3960766]
    - @khanacademy/wonder-blocks-search-field@1.0.4

## 2.6.10

### Patch Changes

- 0b94d616: Adds a max-height value to the dropdown menu to avoid displaying long lists that might cut off on small screen resolutions

## 2.6.9

### Patch Changes

- @khanacademy/wonder-blocks-button@2.11.5
- @khanacademy/wonder-blocks-clickable@2.2.6
- @khanacademy/wonder-blocks-core@4.3.1
- @khanacademy/wonder-blocks-icon@1.2.27
- @khanacademy/wonder-blocks-icon-button@3.4.6
- @khanacademy/wonder-blocks-layout@1.4.9
- @khanacademy/wonder-blocks-modal@2.3.1
- @khanacademy/wonder-blocks-typography@1.1.31

## 2.6.8

### Patch Changes

- f36d2f21: Use `react-window` conditionally (80+ items)

## 2.6.7

### Patch Changes

- Updated dependencies [7eaf74bd]
    - @khanacademy/wonder-blocks-modal@2.3.0

## 2.6.6

### Patch Changes

- Updated dependencies [246a921d]
    - @khanacademy/wonder-blocks-core@4.3.0
    - @khanacademy/wonder-blocks-button@2.11.4
    - @khanacademy/wonder-blocks-clickable@2.2.5
    - @khanacademy/wonder-blocks-icon@1.2.26
    - @khanacademy/wonder-blocks-icon-button@3.4.5
    - @khanacademy/wonder-blocks-layout@1.4.8
    - @khanacademy/wonder-blocks-modal@2.2.3
    - @khanacademy/wonder-blocks-typography@1.1.30

## 2.6.5

### Patch Changes

- Updated dependencies [166ecc97]
    - @khanacademy/wonder-blocks-clickable@2.2.4
    - @khanacademy/wonder-blocks-button@2.11.3
    - @khanacademy/wonder-blocks-icon-button@3.4.4
    - @khanacademy/wonder-blocks-modal@2.2.2

## 2.6.4

### Patch Changes

- 77e7523c: Update disabled state to match design specs (offWhite bg)

## 2.6.3

### Patch Changes

- 11c87db3: - Added `wonder-blocks-birthday-picker`.
    - Dropdown: Updated some styles from `backgroundColor` to `background` to avoid some warnings on unit tests.

## 2.6.2

### Patch Changes

- @khanacademy/wonder-blocks-button@2.11.2
- @khanacademy/wonder-blocks-clickable@2.2.3
- @khanacademy/wonder-blocks-core@4.2.1
- @khanacademy/wonder-blocks-icon@1.2.25
- @khanacademy/wonder-blocks-icon-button@3.4.3
- @khanacademy/wonder-blocks-layout@1.4.7
- @khanacademy/wonder-blocks-modal@2.2.1
- @khanacademy/wonder-blocks-typography@1.1.29

## 2.6.1

### Patch Changes

- Updated dependencies [901bfe82]
- Updated dependencies [e7bbf149]
    - @khanacademy/wonder-blocks-clickable@2.2.2
    - @khanacademy/wonder-blocks-modal@2.2.0
    - @khanacademy/wonder-blocks-button@2.11.1
    - @khanacademy/wonder-blocks-icon-button@3.4.2

## 2.6.0

### Minor Changes

- 8bccbc9d: Adds `lang` attribute to the `ActionItem` component

### Patch Changes

- Updated dependencies [029b4810]
- Updated dependencies [45588e5f]
- Updated dependencies [c57cd770]
- Updated dependencies [29766c8e]
- Updated dependencies [875b7893]
    - @khanacademy/wonder-blocks-timing@2.1.0
    - @khanacademy/wonder-blocks-core@4.1.0
