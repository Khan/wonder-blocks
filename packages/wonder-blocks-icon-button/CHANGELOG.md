# @khanacademy/wonder-blocks-icon-button

## 13.0.2

### Patch Changes

- 8b6afd4: Restore the `react-router` peer dependency to `5.3.4`. The previous release declared `7.18.5` by mistake, which doesn't match the `react-router-dom` `5.3.4` peer and gives consumers an unmet peer warning on install.
- Updated dependencies [8b6afd4]
    - @khanacademy/wonder-blocks-clickable@9.0.2
    - @khanacademy/wonder-blocks-core@13.1.1
    - @khanacademy/wonder-blocks-icon@7.0.2
    - @khanacademy/wonder-blocks-typography@6.0.2

## 13.0.1

### Patch Changes

- Updated dependencies [107031d]
- Updated dependencies [d06a5e6]
    - @khanacademy/wonder-blocks-core@13.1.0
    - @khanacademy/wonder-blocks-tokens@18.4.0
    - @khanacademy/wonder-blocks-clickable@9.0.1
    - @khanacademy/wonder-blocks-icon@7.0.1
    - @khanacademy/wonder-blocks-typography@6.0.1
    - @khanacademy/wonder-blocks-styles@1.0.1

## 13.0.0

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

- b43cd7b: Migrate `ActivityIconButton` from Aphrodite to CSS Modules (WB-2329, CSS Modules
  Phase 5 / Wave A). The public component API is unchanged — same props, same DOM
  structure, and the same `styles.root` / `styles.box` / `styles.label` overrides
  — so this is an internal styling refactor.

    - The `actionType × kind` variant matrix now lives in
      `activity-icon-button.module.css`, expressed with
      `--wb-c-activity-icon-button--*` component tokens assigned by per-axis
      classes, so each interactive state (hover / press / disabled / focus) is
      declared once instead of once-per-cell. The per-variant `StyleSheet.create`
      cache (`_generateStyles`) is gone. Theming is unchanged — the module
      references the same `--wb-semanticColor-chonky-*` and
      `--wb-c-icon-button-activityIconButton-label-color-progressive` variables
      that switch on `[data-wb-theme]`.
    - The "chonky" box's hover / press / disabled styling is now driven by
      descendant selectors from the root element rather than by classes toggled in
      JS. The box keeps its plain `chonky` class name in the DOM as a
      consumer/test hook, it just no longer drives styling.
    - A focused _and_ hovered disabled button now keeps the full global focus ring.
      Previously the disabled hover reset stripped its outline (leaving only the
      inner box-shadow), which was an artifact of Aphrodite's rule ordering rather
      than an intentional design. `Button`, `ActivityButton`, `IconButton` and
      `ConversationIconButton` already made the same call.

- 3e08381: Migrate `ConversationIconButton` from Aphrodite to CSS Modules (WB-2329, CSS
  Modules Phase 5 / Wave A). The public component API is unchanged — same props,
  same DOM structure, and the same `style` overrides — so this is an internal
  styling refactor.

    - The `kind × actionType` variant matrix now lives in
      `conversation-icon-button.module.css`, expressed with
      `--wb-c-conversation-icon-button--*` component tokens assigned by per-axis
      classes, so each interactive state (hover / press / disabled / focus) is
      declared once instead of once-per-cell. The per-variant `StyleSheet.create`
      cache (`_generateStyles`) is gone. Theming is unchanged — the module
      references the same `--wb-semanticColor-action-*` variables that switch on
      `[data-wb-theme]`.
    - The border widths and radius are assigned once on the base rule rather than
      once per kind: the Aphrodite `theme` object spelled out all three kinds with
      identical values. Its unused `root.sizing` entry is dropped.
    - A focused _and_ hovered disabled button now keeps the full global focus ring.
      Previously the disabled hover reset stripped its outline, which was an
      artifact of Aphrodite's rule ordering rather than an intentional design.
      `Button`, `ActivityButton` and `IconButton` already made the same call.

- 378e580: Migrate `IconButton` from Aphrodite to CSS Modules (WB-2329, CSS Modules Phase
  5 / Wave A). The public component API is unchanged — same props, same DOM
  structure, and the same `style` overrides — so this is an internal styling
  refactor.

    - The `kind × actionType × size` variant matrix is now expressed in
      `icon-button.module.css` around a component-token surface: every value a
      variant axis can change is a `--wb-c-icon-button--*` custom property, assigned
      by one class per axis value (`.primary`, `.progressive`, `.medium`) and read by
      the base and state rules, so each interactive state is declared once instead
      of once-per-cell. The per-variant `StyleSheet.create` cache
      (`_generateStyles`) is gone. Theming (default / thunderblocks / syl-dark) is
      unchanged — the module references the same `--wb-c-icon-button-iconButton-*`
      and `--wb-semanticColor-action-*` variables that switch on `[data-wb-theme]`.
    - The icon is sized by a `--wb-c-icon-button--icon-size` component token rather
      than an inline style read from the theme object in JS, so `IconChooser` no
      longer imports the theme.
    - `data-kind` is still set on the rendered element and remains available as a
      consumer/test hook, but it no longer drives any styling.
    - The shared element reset (`icon-button-unstyled`) also moves to a CSS Module
      (`icon-button-unstyled.module.css`) rather than staying as unlayered
      Aphrodite (which would otherwise override the layered focus ring and
      borders). It is emitted into the nested layer `shared.reset`, so the
      component styles — which sit directly in `shared` — always outrank it
      regardless of the order the bundler emits the two stylesheets in.
    - A focused _and_ hovered disabled `IconButton` now keeps the full global focus
      ring. Previously the disabled hover reset stripped its outline, which was an
      artifact of Aphrodite's rule ordering rather than an intentional design.
      `Button` and `ActivityButton` already made the same call.
    - The package now ships its bundled stylesheet at `dist/index.css` (imported
      automatically as a side-effect of the JS entry) and exposes it explicitly via
      the new `@khanacademy/wonder-blocks-icon-button/css` subpath. `sideEffects` is
      set so bundlers keep the side-effect import. Standard webpack / Vite / Next.js
      setups pick this up with no changes; SSR consumers that can't process CSS
      imports may need a CSS loader / mock in their build.
    - Note for consumers who override `IconButton` styles: Aphrodite emitted these
      rules unlayered and with `!important`, whereas the CSS Modules build emits
      them in `@layer shared`. Unlayered consumer CSS now wins over `IconButton`'s
      own styles regardless of specificity, so overrides that previously needed
      `!important` may no longer, and stylesheets that were previously losing to
      `IconButton` may now start taking effect. Overrides passed through the `style`
      prop are unaffected — those still route through Aphrodite and continue to win.

- 6eb8e6d: Migrate `NodeIconButton` from Aphrodite to CSS Modules (WB-2329, CSS Modules
  Phase 5 / Wave A). This completes the `wonder-blocks-icon-button` package — it
  now has zero `aphrodite` imports. The public component API is unchanged — same
  props, same DOM structure, and the same `styles.root` / `styles.box` /
  `styles.icon` and `tokens` overrides — so this is an internal styling refactor.

    - `NodeIconButton` already had a `--wb-c-node-icon-button--*` component-token
      surface (it's the component the convention was named after), so the migration
      mostly moves that surface from JS objects (`DEFAULT_TOKENS` + `variants`) into
      `node-icon-button.module.css` variant classes. The two axes are fully
      orthogonal — `size` owns the geometry, `actionType` owns the colours — so
      there's no compound colour matrix. Theming is unchanged.
    - The `tokens` prop keeps working exactly as before: it still routes through
      `mapTokensToVariables` and Aphrodite, whose unlayered declarations override
      the `@layer shared` variant classes.
    - `DEFAULT_TOKENS` is dropped. The component always applies exactly one size
      class and one actionType class, and those duplicated the defaults verbatim.
    - The "chonky" box's hover / press / disabled styling is now driven by
      descendant selectors from the root element rather than by classes toggled in
      JS. The box keeps its plain `chonky` class name in the DOM as a
      consumer/test hook, it just no longer drives styling.
    - A focused _and_ hovered disabled button now keeps the full global focus ring.
      Previously the disabled hover reset stripped its outline, which was an
      artifact of Aphrodite's rule ordering rather than an intentional design.
      `Button`, `ActivityButton`, `IconButton` and `ConversationIconButton` already
      made the same call.
    - Pressing a disabled button with the pointer still applies the pressed "drop"
      styling to the box, keeping its disabled colours. The Aphrodite version reset
      `:hover` on the box but not `:active`, and that behaviour is deliberately
      preserved rather than harmonised with `ActivityIconButton` (which resets
      both).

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
- Updated dependencies [0c6d97d]
- Updated dependencies [185dbbc]
- Updated dependencies [0b6c478]
- Updated dependencies [126a604]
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
- Updated dependencies [9c09ca7]
- Updated dependencies [a1002be]
- Updated dependencies [e4f0a12]
- Updated dependencies [415b002]
- Updated dependencies [44dac93]
    - @khanacademy/wonder-blocks-tokens@18.3.0
    - @khanacademy/wonder-blocks-core@13.0.0
    - @khanacademy/wonder-blocks-clickable@9.0.0
    - @khanacademy/wonder-blocks-icon@7.0.0
    - @khanacademy/wonder-blocks-typography@6.0.0
    - @khanacademy/wonder-blocks-styles@1.0.0

## 12.0.4

### Patch Changes

- Updated dependencies [d4df210]
    - @khanacademy/wonder-blocks-tokens@18.2.1
    - @khanacademy/wonder-blocks-clickable@8.3.4
    - @khanacademy/wonder-blocks-icon@6.0.5
    - @khanacademy/wonder-blocks-styles@0.4.3
    - @khanacademy/wonder-blocks-typography@5.0.8

## 12.0.3

### Patch Changes

- Updated dependencies [6f254fe]
    - @khanacademy/wonder-blocks-tokens@18.2.0
    - @khanacademy/wonder-blocks-clickable@8.3.3
    - @khanacademy/wonder-blocks-icon@6.0.4
    - @khanacademy/wonder-blocks-styles@0.4.2
    - @khanacademy/wonder-blocks-typography@5.0.7

## 12.0.2

### Patch Changes

- Updated dependencies [cbdc909]
    - @khanacademy/wonder-blocks-tokens@18.1.0
    - @khanacademy/wonder-blocks-clickable@8.3.2
    - @khanacademy/wonder-blocks-icon@6.0.3
    - @khanacademy/wonder-blocks-styles@0.4.1
    - @khanacademy/wonder-blocks-typography@5.0.6

## 12.0.1

### Patch Changes

- Updated dependencies [66bae92]
    - @khanacademy/wonder-blocks-styles@0.4.0
    - @khanacademy/wonder-blocks-clickable@8.3.1

## 12.0.0

### Major Changes

- 849def2: `IconButton` now requires an `aria-label` prop. Since an `IconButton` only renders an icon with no visible text, an accessible name is needed for it to be announced correctly by assistive technology. Making `aria-label` required at the type level prevents call sites from accidentally shipping unlabeled buttons. All existing call sites must be updated to pass an `aria-label`.

### Patch Changes

- Updated dependencies [8ac496e]
    - @khanacademy/wonder-blocks-clickable@8.3.0
    - @khanacademy/wonder-blocks-styles@0.3.0

## 11.5.1

### Patch Changes

- Updated dependencies [04522d4]
- Updated dependencies [5b4fed3]
    - @khanacademy/wonder-blocks-tokens@18.0.0
    - @khanacademy/wonder-blocks-clickable@8.2.11
    - @khanacademy/wonder-blocks-icon@6.0.2
    - @khanacademy/wonder-blocks-styles@0.2.54
    - @khanacademy/wonder-blocks-typography@5.0.5
    - @khanacademy/wonder-blocks-core@12.5.0

## 11.5.0

### Minor Changes

- 5dd4192: Add `onKeyDown` prop to `IconButton`, composed with (not replacing) internal Space/Enter handling. Fixes `IconButtonUnstyled` bug where a caller `onKeyDown` silently overrode internal key handling.

### Patch Changes

- Updated dependencies [63dcc94]
    - @khanacademy/wonder-blocks-core@12.5.0
    - @khanacademy/wonder-blocks-clickable@8.2.10
    - @khanacademy/wonder-blocks-icon@6.0.1
    - @khanacademy/wonder-blocks-typography@5.0.4

## 11.4.6

### Patch Changes

- Updated dependencies [a1f5a09]
    - @khanacademy/wonder-blocks-icon@6.0.0

## 11.4.5

### Patch Changes

- Updated dependencies [357a19c]
- Updated dependencies [6e4158c]
    - @khanacademy/wonder-blocks-tokens@17.3.0
    - @khanacademy/wonder-blocks-clickable@8.2.9
    - @khanacademy/wonder-blocks-icon@5.3.23
    - @khanacademy/wonder-blocks-styles@0.2.53
    - @khanacademy/wonder-blocks-typography@5.0.3

## 11.4.4

### Patch Changes

- Updated dependencies [3e7925e]
    - @khanacademy/wonder-blocks-tokens@17.2.0
    - @khanacademy/wonder-blocks-clickable@8.2.8
    - @khanacademy/wonder-blocks-icon@5.3.22
    - @khanacademy/wonder-blocks-styles@0.2.52
    - @khanacademy/wonder-blocks-typography@5.0.2

## 11.4.3

### Patch Changes

- Updated dependencies [dfcf49b]
    - @khanacademy/wonder-blocks-tokens@17.1.0
    - @khanacademy/wonder-blocks-clickable@8.2.7
    - @khanacademy/wonder-blocks-icon@5.3.21
    - @khanacademy/wonder-blocks-styles@0.2.51
    - @khanacademy/wonder-blocks-typography@5.0.1

## 11.4.2

### Patch Changes

- Updated dependencies [f1cd1ce]
- Updated dependencies [9d8e5e3]
- Updated dependencies [9d8e5e3]
    - @khanacademy/wonder-blocks-icon@5.3.20
    - @khanacademy/wonder-blocks-tokens@17.0.0
    - @khanacademy/wonder-blocks-typography@5.0.0
    - @khanacademy/wonder-blocks-clickable@8.2.6
    - @khanacademy/wonder-blocks-styles@0.2.50

## 11.4.1

### Patch Changes

- Updated dependencies [0735aef]
    - @khanacademy/wonder-blocks-tokens@16.8.1
    - @khanacademy/wonder-blocks-clickable@8.2.5
    - @khanacademy/wonder-blocks-icon@5.3.19
    - @khanacademy/wonder-blocks-styles@0.2.49
    - @khanacademy/wonder-blocks-typography@4.3.9

## 11.4.0

### Minor Changes

- 48a4552: `ActivityIconButton`: improve fitting of long, translated labels. The visible label now renders at Body/Small and uses locale-aware hyphenation (`hyphens: auto` with `wordBreak: normal` + `overflowWrap: break-word`) so longer international strings stay within two lines instead of being clipped. Hyphenation follows the document/ancestor `lang`. (WB-2354)

## 11.3.5

### Patch Changes

- Updated dependencies [f13552a]
    - @khanacademy/wonder-blocks-tokens@16.8.0
    - @khanacademy/wonder-blocks-clickable@8.2.4
    - @khanacademy/wonder-blocks-icon@5.3.18
    - @khanacademy/wonder-blocks-styles@0.2.48
    - @khanacademy/wonder-blocks-typography@4.3.8

## 11.3.4

### Patch Changes

- 9773405: ActivityIconButton: Add component theme token for the label to accommodate syl-dark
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
    - @khanacademy/wonder-blocks-clickable@8.2.3
    - @khanacademy/wonder-blocks-styles@0.2.47
    - @khanacademy/wonder-blocks-typography@4.3.7

## 11.3.3

### Patch Changes

- d69335d: Disables no-raw-button lint rule for internal button usage
- 34d66ac: `IconButton`, `ActivityIconButton`, `ConversationIconButton`, and `NodeIconButton` no longer activate (fire `onClick` or enter the pressed state) when they are `disabled` and the Enter/Space key is used. Keyboard activation now respects the `disabled` state, matching the existing mouse-click behavior. Default key handling (e.g. preventing a disabled `type="submit"` button from submitting its form) is preserved.
- Updated dependencies [d69335d]
    - @khanacademy/wonder-blocks-clickable@8.2.2
    - @khanacademy/wonder-blocks-core@12.4.4

## 11.3.2

### Patch Changes

- Updated dependencies [a676ce6]
    - @khanacademy/wonder-blocks-tokens@16.6.0
    - @khanacademy/wonder-blocks-clickable@8.2.1
    - @khanacademy/wonder-blocks-icon@5.3.16
    - @khanacademy/wonder-blocks-styles@0.2.46
    - @khanacademy/wonder-blocks-typography@4.3.6

## 11.3.1

### Patch Changes

- Updated dependencies [40cb70f]
- Updated dependencies [40cb70f]
- Updated dependencies [c97ece4]
    - @khanacademy/wonder-blocks-core@12.4.4
    - @khanacademy/wonder-blocks-clickable@8.2.0
    - @khanacademy/wonder-blocks-icon@5.3.15
    - @khanacademy/wonder-blocks-typography@4.3.5

## 11.3.0

### Minor Changes

- 27a211d: Add support for SYL Dark theme

### Patch Changes

- Updated dependencies [44bde5e]
- Updated dependencies [27a211d]
    - @khanacademy/wonder-blocks-tokens@16.5.0
    - @khanacademy/wonder-blocks-theming@4.1.0
    - @khanacademy/wonder-blocks-clickable@8.1.10
    - @khanacademy/wonder-blocks-icon@5.3.14
    - @khanacademy/wonder-blocks-styles@0.2.45
    - @khanacademy/wonder-blocks-typography@4.3.4

## 11.2.4

### Patch Changes

- Updated dependencies [245229a]
    - @khanacademy/wonder-blocks-tokens@16.4.1
    - @khanacademy/wonder-blocks-clickable@8.1.9
    - @khanacademy/wonder-blocks-icon@5.3.13
    - @khanacademy/wonder-blocks-styles@0.2.44
    - @khanacademy/wonder-blocks-typography@4.3.3

## 11.2.3

### Patch Changes

- Updated dependencies [c1c74df]
- Updated dependencies [72c5272]
    - @khanacademy/wonder-blocks-tokens@16.4.0
    - @khanacademy/wonder-blocks-clickable@8.1.8
    - @khanacademy/wonder-blocks-icon@5.3.12
    - @khanacademy/wonder-blocks-styles@0.2.43
    - @khanacademy/wonder-blocks-typography@4.3.2

## 11.2.2

### Patch Changes

- Updated dependencies [40f217b]
    - @khanacademy/wonder-blocks-tokens@16.3.0
    - @khanacademy/wonder-blocks-clickable@8.1.7
    - @khanacademy/wonder-blocks-icon@5.3.11
    - @khanacademy/wonder-blocks-styles@0.2.42
    - @khanacademy/wonder-blocks-typography@4.3.1

## 11.2.1

### Patch Changes

- Updated dependencies [488728a]
- Updated dependencies [00e6dda]
    - @khanacademy/wonder-blocks-tokens@16.2.0
    - @khanacademy/wonder-blocks-typography@4.3.0
    - @khanacademy/wonder-blocks-clickable@8.1.6
    - @khanacademy/wonder-blocks-icon@5.3.10
    - @khanacademy/wonder-blocks-styles@0.2.41

## 11.2.0

### Minor Changes

- d3d2580: Forwards the kind prop on to a data-kind attribute for testing

## 11.1.6

### Patch Changes

- Updated dependencies [358eb9b]
    - @khanacademy/wonder-blocks-tokens@16.1.0
    - @khanacademy/wonder-blocks-clickable@8.1.5
    - @khanacademy/wonder-blocks-icon@5.3.9
    - @khanacademy/wonder-blocks-styles@0.2.40
    - @khanacademy/wonder-blocks-typography@4.2.31

## 11.1.5

### Patch Changes

- Updated dependencies [c75abe9]
- Updated dependencies [c75abe9]
- Updated dependencies [530d692]
    - @khanacademy/wonder-blocks-tokens@16.0.0
    - @khanacademy/wonder-blocks-clickable@8.1.4
    - @khanacademy/wonder-blocks-icon@5.3.8
    - @khanacademy/wonder-blocks-styles@0.2.39
    - @khanacademy/wonder-blocks-typography@4.2.30

## 11.1.4

### Patch Changes

- 12e04c3: Update component documentation for the `disabled` props to include details about `aria-disabled` being set internally to keep an element focusable while in a disabled state
- Updated dependencies [12e04c3]
    - @khanacademy/wonder-blocks-clickable@8.1.3

## 11.1.3

### Patch Changes

- Updated dependencies [8bb7ada]
    - @khanacademy/wonder-blocks-tokens@15.0.0
    - @khanacademy/wonder-blocks-clickable@8.1.2
    - @khanacademy/wonder-blocks-icon@5.3.7
    - @khanacademy/wonder-blocks-styles@0.2.38
    - @khanacademy/wonder-blocks-typography@4.2.29

## 11.1.2

### Patch Changes

- Updated dependencies [d6ae5fb]
    - @khanacademy/wonder-blocks-core@12.4.3
    - @khanacademy/wonder-blocks-clickable@8.1.1
    - @khanacademy/wonder-blocks-icon@5.3.6
    - @khanacademy/wonder-blocks-styles@0.2.37
    - @khanacademy/wonder-blocks-theming@4.0.2
    - @khanacademy/wonder-blocks-tokens@14.1.3
    - @khanacademy/wonder-blocks-typography@4.2.28

## 11.1.1

### Patch Changes

- Updated dependencies [6e257eb]
    - @khanacademy/wonder-blocks-clickable@8.1.0

## 11.1.0

### Minor Changes

- 2f842b1: NodeIconButton: Adds a new `tokens` prop to support overriding component-level tokens
- 59aba89: Adds a new `NodeIconButton` component for learning path.

## 11.0.1

### Patch Changes

- Updated dependencies [70d6c08]
    - @khanacademy/wonder-blocks-tokens@14.1.3
    - @khanacademy/wonder-blocks-clickable@8.0.5
    - @khanacademy/wonder-blocks-icon@5.3.5
    - @khanacademy/wonder-blocks-styles@0.2.37
    - @khanacademy/wonder-blocks-typography@4.2.27

## 11.0.0

### Major Changes

- 0fd41cc: Replace style prop with styles object prop for ActivityIconButton

### Patch Changes

- d36860e: Changes `ActivityIconButton` styling to allow longer labels in the same line.

## 10.5.7

### Patch Changes

- 8a36c70: Re-publish to publish with Trusted Publishing
- 3e0d137: Re-publishing via Trusted Publishing
- Updated dependencies [8a36c70]
- Updated dependencies [3e0d137]
    - @khanacademy/wonder-blocks-clickable@8.0.4
    - @khanacademy/wonder-blocks-core@12.4.2
    - @khanacademy/wonder-blocks-icon@5.3.4
    - @khanacademy/wonder-blocks-styles@0.2.36
    - @khanacademy/wonder-blocks-theming@4.0.2
    - @khanacademy/wonder-blocks-tokens@14.1.2
    - @khanacademy/wonder-blocks-typography@4.2.26

## 10.5.6

### Patch Changes

- Updated dependencies [540371d]
    - @khanacademy/wonder-blocks-tokens@14.1.1
    - @khanacademy/wonder-blocks-clickable@8.0.3
    - @khanacademy/wonder-blocks-icon@5.3.3
    - @khanacademy/wonder-blocks-styles@0.2.35
    - @khanacademy/wonder-blocks-typography@4.2.25

## 10.5.5

### Patch Changes

- Updated dependencies [272bf31]
    - @khanacademy/wonder-blocks-tokens@14.1.0
    - @khanacademy/wonder-blocks-clickable@8.0.2
    - @khanacademy/wonder-blocks-icon@5.3.2
    - @khanacademy/wonder-blocks-styles@0.2.34
    - @khanacademy/wonder-blocks-typography@4.2.24

## 10.5.4

### Patch Changes

- 6d5c485: Include provenance information when publishing to npmjs
- Updated dependencies [6d5c485]
    - @khanacademy/wonder-blocks-clickable@8.0.1
    - @khanacademy/wonder-blocks-core@12.4.1
    - @khanacademy/wonder-blocks-icon@5.3.1
    - @khanacademy/wonder-blocks-styles@0.2.33
    - @khanacademy/wonder-blocks-theming@4.0.1
    - @khanacademy/wonder-blocks-tokens@14.0.1
    - @khanacademy/wonder-blocks-typography@4.2.23

## 10.5.3

### Patch Changes

- Updated dependencies [44f77b7]
    - @khanacademy/wonder-blocks-icon@5.3.0

## 10.5.2

### Patch Changes

- Updated dependencies [59e0211]
    - @khanacademy/wonder-blocks-clickable@8.0.0

## 10.5.1

### Patch Changes

- Updated dependencies [6963849]
- Updated dependencies [f627dca]
    - @khanacademy/wonder-blocks-tokens@14.0.0
    - @khanacademy/wonder-blocks-clickable@7.1.26
    - @khanacademy/wonder-blocks-icon@5.2.20
    - @khanacademy/wonder-blocks-styles@0.2.32
    - @khanacademy/wonder-blocks-typography@4.2.22

## 10.5.0

### Minor Changes

- 94351f5: Support custom icons in IconButton and ConversationIconButton components

## 10.4.2

### Patch Changes

- Updated dependencies [ede6085]
- Updated dependencies [a70f274]
    - @khanacademy/wonder-blocks-tokens@13.0.0
    - @khanacademy/wonder-blocks-clickable@7.1.25
    - @khanacademy/wonder-blocks-icon@5.2.19
    - @khanacademy/wonder-blocks-styles@0.2.31
    - @khanacademy/wonder-blocks-typography@4.2.21

## 10.4.1

### Patch Changes

- Updated dependencies [1feec01]
    - @khanacademy/wonder-blocks-styles@0.2.30
    - @khanacademy/wonder-blocks-tokens@12.2.1
    - @khanacademy/wonder-blocks-clickable@7.1.24
    - @khanacademy/wonder-blocks-icon@5.2.18
    - @khanacademy/wonder-blocks-typography@4.2.20

## 10.4.0

### Minor Changes

- 83620b4: ActivityIconButton now accepts custom icons for the icon prop.

## 10.3.18

### Patch Changes

- Updated dependencies [5a02279]
- Updated dependencies [aa6ad92]
- Updated dependencies [aa6ad92]
- Updated dependencies [aa6ad92]
    - @khanacademy/wonder-blocks-tokens@12.2.0
    - @khanacademy/wonder-blocks-clickable@7.1.23
    - @khanacademy/wonder-blocks-styles@0.2.29
    - @khanacademy/wonder-blocks-icon@5.2.17
    - @khanacademy/wonder-blocks-typography@4.2.19

## 10.3.17

### Patch Changes

- Updated dependencies [4aad557]
    - @khanacademy/wonder-blocks-tokens@12.1.0
    - @khanacademy/wonder-blocks-clickable@7.1.22
    - @khanacademy/wonder-blocks-icon@5.2.16
    - @khanacademy/wonder-blocks-styles@0.2.28
    - @khanacademy/wonder-blocks-typography@4.2.18

## 10.3.16

### Patch Changes

- Updated dependencies [1334e74]
    - @khanacademy/wonder-blocks-core@12.4.0
    - @khanacademy/wonder-blocks-clickable@7.1.21
    - @khanacademy/wonder-blocks-icon@5.2.15
    - @khanacademy/wonder-blocks-typography@4.2.17

## 10.3.15

### Patch Changes

- Updated dependencies [e559ab0]
- Updated dependencies [98f4272]
- Updated dependencies [b3dd28f]
- Updated dependencies [3c3d8fb]
    - @khanacademy/wonder-blocks-tokens@12.0.2
    - @khanacademy/wonder-blocks-clickable@7.1.20
    - @khanacademy/wonder-blocks-icon@5.2.14
    - @khanacademy/wonder-blocks-styles@0.2.27
    - @khanacademy/wonder-blocks-typography@4.2.16

## 10.3.14

### Patch Changes

- Updated dependencies [9aad939]
    - @khanacademy/wonder-blocks-tokens@12.0.1
    - @khanacademy/wonder-blocks-clickable@7.1.19
    - @khanacademy/wonder-blocks-icon@5.2.13
    - @khanacademy/wonder-blocks-styles@0.2.26
    - @khanacademy/wonder-blocks-typography@4.2.15

## 10.3.13

### Patch Changes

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
    - @khanacademy/wonder-blocks-clickable@7.1.18
    - @khanacademy/wonder-blocks-icon@5.2.12
    - @khanacademy/wonder-blocks-typography@4.2.14

## 10.3.12

### Patch Changes

- Updated dependencies [03415d1]
    - @khanacademy/wonder-blocks-tokens@11.4.1
    - @khanacademy/wonder-blocks-clickable@7.1.17
    - @khanacademy/wonder-blocks-icon@5.2.11
    - @khanacademy/wonder-blocks-styles@0.2.24
    - @khanacademy/wonder-blocks-typography@4.2.13

## 10.3.11

### Patch Changes

- Updated dependencies [4d207b1]
    - @khanacademy/wonder-blocks-tokens@11.4.0
    - @khanacademy/wonder-blocks-clickable@7.1.16
    - @khanacademy/wonder-blocks-icon@5.2.10
    - @khanacademy/wonder-blocks-styles@0.2.23
    - @khanacademy/wonder-blocks-typography@4.2.12

## 10.3.10

### Patch Changes

- Updated dependencies [7cd0ebf]
- Updated dependencies [51b6e69]
- Updated dependencies [51b6e69]
    - @khanacademy/wonder-blocks-tokens@11.3.1
    - @khanacademy/wonder-blocks-clickable@7.1.15
    - @khanacademy/wonder-blocks-icon@5.2.9
    - @khanacademy/wonder-blocks-styles@0.2.22
    - @khanacademy/wonder-blocks-typography@4.2.11

## 10.3.9

### Patch Changes

- Updated dependencies [a98fe6c]
- Updated dependencies [e21e448]
- Updated dependencies [e21e448]
- Updated dependencies [dddbe55]
    - @khanacademy/wonder-blocks-tokens@11.3.0
    - @khanacademy/wonder-blocks-typography@4.2.10
    - @khanacademy/wonder-blocks-clickable@7.1.14
    - @khanacademy/wonder-blocks-icon@5.2.8
    - @khanacademy/wonder-blocks-styles@0.2.21

## 10.3.8

### Patch Changes

- Updated dependencies [d8716ab]
    - @khanacademy/wonder-blocks-tokens@11.2.2
    - @khanacademy/wonder-blocks-clickable@7.1.13
    - @khanacademy/wonder-blocks-icon@5.2.7
    - @khanacademy/wonder-blocks-styles@0.2.20
    - @khanacademy/wonder-blocks-typography@4.2.9

## 10.3.7

### Patch Changes

- Updated dependencies [de9435a]
- Updated dependencies [f50aafc]
    - @khanacademy/wonder-blocks-tokens@11.2.1
    - @khanacademy/wonder-blocks-clickable@7.1.12
    - @khanacademy/wonder-blocks-icon@5.2.6
    - @khanacademy/wonder-blocks-styles@0.2.19
    - @khanacademy/wonder-blocks-typography@4.2.8

## 10.3.6

### Patch Changes

- Updated dependencies [e457d8c]
    - @khanacademy/wonder-blocks-tokens@11.2.0
    - @khanacademy/wonder-blocks-clickable@7.1.11
    - @khanacademy/wonder-blocks-icon@5.2.5
    - @khanacademy/wonder-blocks-styles@0.2.18
    - @khanacademy/wonder-blocks-typography@4.2.7

## 10.3.5

### Patch Changes

- Updated dependencies [f26858a]
    - @khanacademy/wonder-blocks-tokens@11.1.1
    - @khanacademy/wonder-blocks-clickable@7.1.10
    - @khanacademy/wonder-blocks-icon@5.2.4
    - @khanacademy/wonder-blocks-styles@0.2.17
    - @khanacademy/wonder-blocks-typography@4.2.6

## 10.3.4

### Patch Changes

- Updated dependencies [705ee01]
    - @khanacademy/wonder-blocks-typography@4.2.5

## 10.3.3

### Patch Changes

- Updated dependencies [0f4f771]
    - @khanacademy/wonder-blocks-tokens@11.1.0
    - @khanacademy/wonder-blocks-clickable@7.1.9
    - @khanacademy/wonder-blocks-icon@5.2.3
    - @khanacademy/wonder-blocks-styles@0.2.16
    - @khanacademy/wonder-blocks-typography@4.2.4

## 10.3.2

### Patch Changes

- Updated dependencies [1ac2ba7]
- Updated dependencies [0cb7a69]
- Updated dependencies [cbf58b0]
- Updated dependencies [cbf58b0]
    - @khanacademy/wonder-blocks-tokens@11.0.0
    - @khanacademy/wonder-blocks-icon@5.2.2
    - @khanacademy/wonder-blocks-clickable@7.1.8
    - @khanacademy/wonder-blocks-styles@0.2.15
    - @khanacademy/wonder-blocks-typography@4.2.3

## 10.3.1

### Patch Changes

- Updated dependencies [7811eb1]
    - @khanacademy/wonder-blocks-tokens@10.6.0
    - @khanacademy/wonder-blocks-clickable@7.1.7
    - @khanacademy/wonder-blocks-icon@5.2.1
    - @khanacademy/wonder-blocks-styles@0.2.14
    - @khanacademy/wonder-blocks-typography@4.2.2

## 10.3.0

### Minor Changes

- e9498ec: Adds `ConversationIconButton` component

## 10.2.2

### Patch Changes

- Updated dependencies [8468d8d]
- Updated dependencies [308696e]
- Updated dependencies [dc34e0c]
- Updated dependencies [2cace08]
- Updated dependencies [f714517]
- Updated dependencies [8468d8d]
    - @khanacademy/wonder-blocks-tokens@10.5.0
    - @khanacademy/wonder-blocks-icon@5.2.0
    - @khanacademy/wonder-blocks-clickable@7.1.6
    - @khanacademy/wonder-blocks-styles@0.2.13
    - @khanacademy/wonder-blocks-typography@4.2.1

## 10.2.1

### Patch Changes

- Updated dependencies [6998d03]
    - @khanacademy/wonder-blocks-typography@4.2.0

## 10.2.0

### Minor Changes

- b1ee2b4: Adds `chonky` category and `ActivityIconButton` component.
- 63ad56e: Adds `label` prop to `ActivityIconButton`. Modifies the types to expect one of `aria-label` or `label`.

### Patch Changes

- fa3e433: Fixes how the onPress handler is called when released. Updated unit tests and docs for IconButton
- Updated dependencies [b1ee2b4]
- Updated dependencies [7abcccf]
- Updated dependencies [9bacc1a]
- Updated dependencies [9bacc1a]
- Updated dependencies [7abcccf]
- Updated dependencies [1c3c335]
- Updated dependencies [689f5d3]
- Updated dependencies [7d2a646]
    - @khanacademy/wonder-blocks-tokens@10.4.0
    - @khanacademy/wonder-blocks-clickable@7.1.5
    - @khanacademy/wonder-blocks-styles@0.2.12
    - @khanacademy/wonder-blocks-typography@4.1.0

## 10.1.1

### Patch Changes

- Updated dependencies [dd76e7c]
    - @khanacademy/wonder-blocks-tokens@10.3.0
    - @khanacademy/wonder-blocks-clickable@7.1.4
    - @khanacademy/wonder-blocks-core@12.3.0
    - @khanacademy/wonder-blocks-icon@5.1.4
    - @khanacademy/wonder-blocks-styles@0.2.11
    - @khanacademy/wonder-blocks-theming@3.4.0

## 10.1.0

### Minor Changes

- 1338494: Adds the `thunderblocks` theme to the IconButton component.

### Patch Changes

- 2779e43: Refactor `IconButton` internally to create an `IconButtonUnstyled` component that can be reused for more button components. Fixed visual styles with keyboard navigation."
- Updated dependencies [1338494]
    - @khanacademy/wonder-blocks-tokens@10.2.1
    - @khanacademy/wonder-blocks-clickable@7.1.3
    - @khanacademy/wonder-blocks-styles@0.2.10

## 10.0.0

### Major Changes

- 668093b: Theming: Switch from React Context to using CSS variables for theming. Modifies build and dev scripts to include generating CSS as part of the dev/build processes.

### Patch Changes

- Updated dependencies [c7d95bf]
- Updated dependencies [668093b]
    - @khanacademy/wonder-blocks-theming@3.4.0
    - @khanacademy/wonder-blocks-tokens@10.2.0
    - @khanacademy/wonder-blocks-clickable@7.1.2
    - @khanacademy/wonder-blocks-core@12.3.0
    - @khanacademy/wonder-blocks-icon@5.1.4
    - @khanacademy/wonder-blocks-styles@0.2.9

## 9.0.7

### Patch Changes

- Updated dependencies [a1be4c5]
- Updated dependencies [d00a6f1]
- Updated dependencies [abf5496]
- Updated dependencies [812c167]
    - @khanacademy/wonder-blocks-tokens@10.1.0
    - @khanacademy/wonder-blocks-clickable@7.1.1
    - @khanacademy/wonder-blocks-styles@0.2.8

## 9.0.6

### Patch Changes

- c9a0147: Fixes an issue with the IconButton component not triggering `onClick` when the `Space` key is pressed.
- Updated dependencies [28fa0c0]
- Updated dependencies [28fa0c0]
- Updated dependencies [38042e2]
    - @khanacademy/wonder-blocks-core@12.3.0
    - @khanacademy/wonder-blocks-clickable@7.1.0
    - @khanacademy/wonder-blocks-icon@5.1.4

## 9.0.5

### Patch Changes

- Updated dependencies [b9e4946]
    - @khanacademy/wonder-blocks-tokens@10.0.0
    - @khanacademy/wonder-blocks-clickable@7.0.4
    - @khanacademy/wonder-blocks-styles@0.2.7
    - @khanacademy/wonder-blocks-core@12.2.1
    - @khanacademy/wonder-blocks-icon@5.1.3
    - @khanacademy/wonder-blocks-theming@3.3.0

## 9.0.4

### Patch Changes

- Updated dependencies [0b47477]
    - @khanacademy/wonder-blocks-styles@0.2.6

## 9.0.3

### Patch Changes

- 7bbf311: Simplify IconButton pseudo-classes
- Updated dependencies [2656fd4]
- Updated dependencies [6018552]
- Updated dependencies [7bbf311]
- Updated dependencies [7f79943]
- Updated dependencies [7bbf311]
- Updated dependencies [7f79943]
    - @khanacademy/wonder-blocks-tokens@9.0.0
    - @khanacademy/wonder-blocks-theming@3.3.0
    - @khanacademy/wonder-blocks-clickable@7.0.3
    - @khanacademy/wonder-blocks-styles@0.2.5

## 9.0.2

### Patch Changes

- e63adea: Update `border.width` tokens to use new naming conventions.
- 72c47d8: Fix `IconButton.primary` border/outline to always use the global focus outline color (blue)
- Updated dependencies [e63adea]
- Updated dependencies [e63adea]
- Updated dependencies [72c47d8]
    - @khanacademy/wonder-blocks-tokens@8.0.0
    - @khanacademy/wonder-blocks-clickable@7.0.2
    - @khanacademy/wonder-blocks-styles@0.2.4

## 9.0.1

### Patch Changes

- e8ccf60: Update `borderRadius` styles to use new `border.radius` tokens
- Updated dependencies [e8ccf60]
- Updated dependencies [e8ccf60]
    - @khanacademy/wonder-blocks-styles@0.2.3
    - @khanacademy/wonder-blocks-tokens@7.0.0
    - @khanacademy/wonder-blocks-clickable@7.0.1

## 9.0.0

### Major Changes

- 38c926c: Upgrade WB to using react-router-dom-v5-compat.

### Patch Changes

- Updated dependencies [38c926c]
    - @khanacademy/wonder-blocks-clickable@7.0.0
    - @khanacademy/wonder-blocks-core@12.2.1

## 8.0.1

### Patch Changes

- Updated dependencies [24bf12f]
    - @khanacademy/wonder-blocks-tokens@6.0.0
    - @khanacademy/wonder-blocks-clickable@6.1.6
    - @khanacademy/wonder-blocks-styles@0.2.2

## 8.0.0

### Major Changes

- 4846e9c: - Updated to match `Button` styles.
    - Reworked `kind` styles.
    - Removed `secondary` style.
    - Removed `khanmigo` theme to have a more consistent experience in the current site (OG).

### Minor Changes

- 4846e9c: Add `neutral` value to `actionType` prop.

### Patch Changes

- Updated dependencies [3dc5dac]
    - @khanacademy/wonder-blocks-tokens@5.2.0
    - @khanacademy/wonder-blocks-clickable@6.1.5
    - @khanacademy/wonder-blocks-styles@0.2.1

## 7.0.0

### Major Changes

- 61f7837: Remove `light` variant, and replace it with `actionStyles.inverse` for one-off cases
- 3cacbe7: Rename `color` prop to `actionType`. Also rename the `default` value to `progressive`.

### Patch Changes

- 86e1901: Update IconButton to use `box-shadow` instead of `outline`. Also removed the negative margins around the icon button.
- 4887c59: Use `focus` styles from `wonder-blocks-styles` to match the global focus outline.
- Updated dependencies [aace76a]
- Updated dependencies [61f7837]
    - @khanacademy/wonder-blocks-styles@0.2.0

## 6.1.4

### Patch Changes

- 999101f: Fix IconButton theme to use semanticColor.icon tokens
- 1d7be37: Use pnpm catalog to pin dependency versions across packages
- Updated dependencies [1d7be37]
- Updated dependencies [999101f]
    - @khanacademy/wonder-blocks-clickable@6.1.4
    - @khanacademy/wonder-blocks-theming@3.2.1
    - @khanacademy/wonder-blocks-core@12.2.1
    - @khanacademy/wonder-blocks-icon@5.1.3
    - @khanacademy/wonder-blocks-tokens@5.1.1

## 6.1.3

### Patch Changes

- Updated dependencies [507cf2f]
    - @khanacademy/wonder-blocks-tokens@5.1.0
    - @khanacademy/wonder-blocks-clickable@6.1.3

## 6.1.2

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
- Updated dependencies [8fc65a9]
- Updated dependencies [e1b78db]
- Updated dependencies [051f0f8]
    - @khanacademy/wonder-blocks-core@12.2.0
    - @khanacademy/wonder-blocks-tokens@5.0.0
    - @khanacademy/wonder-blocks-clickable@6.1.2
    - @khanacademy/wonder-blocks-theming@3.2.0
    - @khanacademy/wonder-blocks-icon@5.1.2

## 6.1.1

### Patch Changes

- ee8d95a: Rollback rollup version from v4 to v2 to prevent an issue with CJS builds in unit tests
- Updated dependencies [ee8d95a]
    - @khanacademy/wonder-blocks-clickable@6.1.1
    - @khanacademy/wonder-blocks-core@12.1.1
    - @khanacademy/wonder-blocks-icon@5.1.1
    - @khanacademy/wonder-blocks-theming@3.1.1
    - @khanacademy/wonder-blocks-tokens@4.2.1

## 6.1.0

### Minor Changes

- f03298f: Tooling:

    - Switching to `pnpm`.
    - Upgrading `rollup` to v4 and `@babel/runtime` to match the current webapp version.

### Patch Changes

- 969864b: Update internal addStyle variable name to address aphrodite-add-style-variable-name linting rule
- bb2a026: pnpm: Switch to workspace protocol to handle dependency versions with changesets on monorepo setup"
- Updated dependencies [969864b]
- Updated dependencies [bb2a026]
- Updated dependencies [f03298f]
    - @khanacademy/wonder-blocks-clickable@6.1.0
    - @khanacademy/wonder-blocks-core@12.1.0
    - @khanacademy/wonder-blocks-icon@5.1.0
    - @khanacademy/wonder-blocks-theming@3.1.0
    - @khanacademy/wonder-blocks-tokens@4.2.0

## 6.0.9

### Patch Changes

- Updated dependencies [0199324d]
    - @khanacademy/wonder-blocks-clickable@6.0.0
    - @khanacademy/wonder-blocks-core@12.0.0
    - @khanacademy/wonder-blocks-icon@5.0.6

## 6.0.8

### Patch Changes

- c1f420ad: Migrate to semanticColor tokens

## 6.0.7

### Patch Changes

- Updated dependencies [8cfaeab0]
- Updated dependencies [c162abb4]
    - @khanacademy/wonder-blocks-tokens@4.1.0
    - @khanacademy/wonder-blocks-clickable@5.0.7

## 6.0.6

### Patch Changes

- Updated dependencies [0de25cd8]
    - @khanacademy/wonder-blocks-tokens@4.0.0
    - @khanacademy/wonder-blocks-clickable@5.0.6

## 6.0.5

### Patch Changes

- Updated dependencies [7516b239]
    - @khanacademy/wonder-blocks-core@11.1.0
    - @khanacademy/wonder-blocks-clickable@5.0.5
    - @khanacademy/wonder-blocks-icon@5.0.5

## 6.0.4

### Patch Changes

- 11a0f5c6: No functional changes. Adding prepublishOnly script.
- Updated dependencies [11a0f5c6]
    - @khanacademy/wonder-blocks-clickable@5.0.4
    - @khanacademy/wonder-blocks-theming@3.0.1
    - @khanacademy/wonder-blocks-tokens@3.0.1
    - @khanacademy/wonder-blocks-core@11.0.1
    - @khanacademy/wonder-blocks-icon@5.0.4

## 6.0.3

### Patch Changes

- Updated dependencies [d23c9c5f]
    - @khanacademy/wonder-blocks-core@11.0.0
    - @khanacademy/wonder-blocks-clickable@5.0.3
    - @khanacademy/wonder-blocks-icon@5.0.3

## 6.0.2

### Patch Changes

- Updated dependencies [b6009b77]
- Updated dependencies [897686bc]
- Updated dependencies [56d961f1]
    - @khanacademy/wonder-blocks-core@10.0.0
    - @khanacademy/wonder-blocks-clickable@5.0.2
    - @khanacademy/wonder-blocks-icon@5.0.2

## 6.0.1

### Patch Changes

- 0955be7e: Fix focus styles: drop Safari v14 support.
- Updated dependencies [f4abd572]
    - @khanacademy/wonder-blocks-core@9.0.0
    - @khanacademy/wonder-blocks-clickable@5.0.1
    - @khanacademy/wonder-blocks-icon@5.0.1

## 6.0.0

### Major Changes

- e6abdd17: Upgrade to React 18

### Patch Changes

- Updated dependencies [e6abdd17]
    - @khanacademy/wonder-blocks-theming@3.0.0
    - @khanacademy/wonder-blocks-core@8.0.0
    - @khanacademy/wonder-blocks-clickable@5.0.0
    - @khanacademy/wonder-blocks-icon@5.0.0
    - @khanacademy/wonder-blocks-tokens@3.0.0

## 5.6.2

### Patch Changes

- Updated dependencies [c1110599]
    - @khanacademy/wonder-blocks-icon@4.2.0

## 5.6.1

### Patch Changes

- Updated dependencies [6999fd39]
    - @khanacademy/wonder-blocks-tokens@2.1.0
    - @khanacademy/wonder-blocks-clickable@4.2.9

## 5.6.0

### Minor Changes

- 75da0046: Adds `id` prop and fixes `type` prop to set 'button' as default value.

## 5.5.0

### Minor Changes

- 3463bde3: Add type=submit prop to allow submitting forms with the button

## 5.4.1

### Patch Changes

- 02a1b298: Make sure we don't package tsconfig and tsbuildinfo files
- Updated dependencies [02a1b298]
    - @khanacademy/wonder-blocks-clickable@4.2.8
    - @khanacademy/wonder-blocks-core@7.0.1
    - @khanacademy/wonder-blocks-icon@4.1.5
    - @khanacademy/wonder-blocks-theming@2.0.4
    - @khanacademy/wonder-blocks-tokens@2.0.1

## 5.4.0

### Minor Changes

- ea506e85: Add onMouseDown prop

## 5.3.5

### Patch Changes

- Updated dependencies [07f7f407]
    - @khanacademy/wonder-blocks-core@7.0.0
    - @khanacademy/wonder-blocks-clickable@4.2.7
    - @khanacademy/wonder-blocks-icon@4.1.4

## 5.3.4

### Patch Changes

- Updated dependencies [f17dc1ee]
- Updated dependencies [991eb43f]
    - @khanacademy/wonder-blocks-tokens@2.0.0
    - @khanacademy/wonder-blocks-clickable@4.2.6

## 5.3.3

### Patch Changes

- 559e82d5: Update to build tooling, generating smaller output
- Updated dependencies [559e82d5]
    - @khanacademy/wonder-blocks-clickable@4.2.5
    - @khanacademy/wonder-blocks-core@6.4.3
    - @khanacademy/wonder-blocks-icon@4.1.3
    - @khanacademy/wonder-blocks-theming@2.0.3
    - @khanacademy/wonder-blocks-tokens@1.3.1

## 5.3.2

### Patch Changes

- Updated dependencies [eab37b8b]
    - @khanacademy/wonder-blocks-core@6.4.2
    - @khanacademy/wonder-blocks-clickable@4.2.4
    - @khanacademy/wonder-blocks-icon@4.1.2

## 5.3.1

### Patch Changes

- Updated dependencies [f099cf87]
    - @khanacademy/wonder-blocks-clickable@4.2.3

## 5.3.0

### Minor Changes

- 16e1635a: IconButton: Add option for `large` value for `size` prop (24x24 icon size with target area of 48x48)

## 5.2.2

### Patch Changes

- Updated dependencies [5dfac06e]
    - @khanacademy/wonder-blocks-core@6.4.1
    - @khanacademy/wonder-blocks-clickable@4.2.2
    - @khanacademy/wonder-blocks-icon@4.1.1

## 5.2.1

### Patch Changes

- Updated dependencies [9bfeead9]
    - @khanacademy/wonder-blocks-tokens@1.3.0
    - @khanacademy/wonder-blocks-clickable@4.2.1

## 5.2.0

### Minor Changes

- 58075352: Change testId to render the default Testing Library HTML attribute: data-testid (was data-test-id)

### Patch Changes

- Updated dependencies [58075352]
    - @khanacademy/wonder-blocks-clickable@4.2.0
    - @khanacademy/wonder-blocks-core@6.4.0
    - @khanacademy/wonder-blocks-icon@4.1.0

## 5.1.14

### Patch Changes

- Updated dependencies [874081aa]
- Updated dependencies [874081aa]
- Updated dependencies [a9bf603a]
    - @khanacademy/wonder-blocks-theming@2.0.2
    - @khanacademy/wonder-blocks-tokens@1.2.0
    - @khanacademy/wonder-blocks-clickable@4.1.3

## 5.1.13

### Patch Changes

- Updated dependencies [e6433bee]
    - @khanacademy/wonder-blocks-clickable@4.1.2

## 5.1.12

### Patch Changes

- Updated dependencies [4cfb4977]
    - @khanacademy/wonder-blocks-tokens@1.1.0
    - @khanacademy/wonder-blocks-clickable@4.1.1

## 5.1.11

### Patch Changes

- Updated dependencies [60fdac1c]
    - @khanacademy/wonder-blocks-clickable@4.1.0

## 5.1.10

### Patch Changes

- Updated dependencies [e83f8991]
- Updated dependencies [e83f8991]
    - @khanacademy/wonder-blocks-tokens@1.0.0
    - @khanacademy/wonder-blocks-theming@2.0.1
    - @khanacademy/wonder-blocks-clickable@4.0.14

## 5.1.9

### Patch Changes

- 7cd7f6cc: Replace theming.tokens with wb-tokens and update callsites to use the new export
- Updated dependencies [7cd7f6cc]
- Updated dependencies [60aba5b8]
- Updated dependencies [7cd7f6cc]
- Updated dependencies [7c51f377]
- Updated dependencies [7c51f377]
    - @khanacademy/wonder-blocks-theming@2.0.0
    - @khanacademy/wonder-blocks-tokens@0.2.0
    - @khanacademy/wonder-blocks-clickable@4.0.13

## 5.1.8

### Patch Changes

- Updated dependencies [80592e75]
    - @khanacademy/wonder-blocks-theming@1.3.0

## 5.1.7

### Patch Changes

- Updated dependencies [23ab9f8c]
- Updated dependencies [6df21f71]
    - @khanacademy/wonder-blocks-icon@4.0.1
    - @khanacademy/wonder-blocks-core@6.3.1
    - @khanacademy/wonder-blocks-clickable@4.0.12

## 5.1.6

### Patch Changes

- 9092363d: Fixes keyboard behavior on IconButton:
    - Allows triggering onClick when Enter is pressed. - Fixes the active state from not being sticky on mobile devices.

## 5.1.5

### Patch Changes

- Updated dependencies [171e3b01]
    - @khanacademy/wonder-blocks-icon@4.0.0

## 5.1.4

### Patch Changes

- Updated dependencies [96f675d2]
    - @khanacademy/wonder-blocks-icon@3.0.0

## 5.1.3

### Patch Changes

- Updated dependencies [edcfbe14]
    - @khanacademy/wonder-blocks-theming@1.2.1

## 5.1.2

### Patch Changes

- Updated dependencies [6b8bf8d5]
    - @khanacademy/wonder-blocks-clickable@4.0.11

## 5.1.1

### Patch Changes

- Updated dependencies [7b24db93]
    - @khanacademy/wonder-blocks-clickable@4.0.10

## 5.1.0

### Minor Changes

- ae97aeb6: Add theming support to the IconButton component
- 22ccc5a9: Switch to pseudo-classes (`:hover, :focus-visible, :active`)
- 0d875501: Add khanmigo theme to `IconButton`

### Patch Changes

- Updated dependencies [3f854fe8]
    - @khanacademy/wonder-blocks-theming@1.2.0

## 5.0.1

### Patch Changes

- Updated dependencies [7055ca94]
    - @khanacademy/wonder-blocks-core@6.3.0
    - @khanacademy/wonder-blocks-clickable@4.0.9
    - @khanacademy/wonder-blocks-icon@2.2.1

## 5.0.0

### Major Changes

- cc6b1950: Change `icon` type to use `PhosphorIcon` (instead of `Icon`).

## 4.2.2

### Patch Changes

- Updated dependencies [ea0e7c02]
    - @khanacademy/wonder-blocks-icon@2.2.0

## 4.2.1

### Patch Changes

- Updated dependencies [48d3c7e9]
    - @khanacademy/wonder-blocks-color@3.0.0
    - @khanacademy/wonder-blocks-clickable@4.0.8

## 4.2.0

### Minor Changes

- fb704043: Add size prop to icon button

### Patch Changes

- Updated dependencies [80cab317]
    - @khanacademy/wonder-blocks-clickable@4.0.7

## 4.1.9

### Patch Changes

- Updated dependencies [4b97b9a2]
    - @khanacademy/wonder-blocks-core@6.2.0
    - @khanacademy/wonder-blocks-clickable@4.0.6
    - @khanacademy/wonder-blocks-icon@2.1.6

## 4.1.8

### Patch Changes

- Updated dependencies [2871f0a9]
    - @khanacademy/wonder-blocks-core@6.1.1
    - @khanacademy/wonder-blocks-clickable@4.0.5
    - @khanacademy/wonder-blocks-icon@2.1.5

## 4.1.7

### Patch Changes

- Updated dependencies [efb59c29]
- Updated dependencies [834855e5]
- Updated dependencies [8bc40ed2]
    - @khanacademy/wonder-blocks-core@6.1.0
    - @khanacademy/wonder-blocks-clickable@4.0.4
    - @khanacademy/wonder-blocks-icon@2.1.4

## 4.1.6

### Patch Changes

- Updated dependencies [f19da46e]
    - @khanacademy/wonder-blocks-core@6.0.2
    - @khanacademy/wonder-blocks-clickable@4.0.3
    - @khanacademy/wonder-blocks-icon@2.1.3

## 4.1.5

### Patch Changes

- Updated dependencies [8dc4a5a3]
- Updated dependencies [1920feb8]
    - @khanacademy/wonder-blocks-clickable@4.0.2
    - @khanacademy/wonder-blocks-core@6.0.1
    - @khanacademy/wonder-blocks-icon@2.1.2

## 4.1.4

### Patch Changes

- Updated dependencies [f230b267]
    - @khanacademy/wonder-blocks-clickable@4.0.1

## 4.1.3

### Patch Changes

- Updated dependencies [8c77f29d]
- Updated dependencies [674a1e5c]
- Updated dependencies [674a1e5c]
- Updated dependencies [674a1e5c]
    - @khanacademy/wonder-blocks-clickable@4.0.0
    - @khanacademy/wonder-blocks-core@6.0.0
    - @khanacademy/wonder-blocks-icon@2.1.1

## 4.1.2

### Patch Changes

- Updated dependencies [ec6a33a4]
- Updated dependencies [1344436f]
    - @khanacademy/wonder-blocks-icon@2.1.0
    - @khanacademy/wonder-blocks-core@5.4.0
    - @khanacademy/wonder-blocks-clickable@3.1.3

## 4.1.1

### Patch Changes

- 9f3752d4: Used named functions in componenets with forwarded refs
- Updated dependencies [9f3752d4]
    - @khanacademy/wonder-blocks-core@5.3.1
    - @khanacademy/wonder-blocks-clickable@3.1.2
    - @khanacademy/wonder-blocks-icon@2.0.15

## 4.1.0

### Minor Changes

- 0992ff2b: Add ref forwarding to Button and IconButton

### Patch Changes

- Updated dependencies [c37b99aa]
- Updated dependencies [c4cef3e6]
    - @khanacademy/wonder-blocks-core@5.3.0
    - @khanacademy/wonder-blocks-clickable@3.1.1
    - @khanacademy/wonder-blocks-icon@2.0.14

## 4.0.14

### Patch Changes

- Updated dependencies [ad8beb23]
    - @khanacademy/wonder-blocks-clickable@3.1.0

## 4.0.13

### Patch Changes

- Updated dependencies [d4c412b5]
    - @khanacademy/wonder-blocks-core@5.2.3
    - @khanacademy/wonder-blocks-clickable@3.0.13
    - @khanacademy/wonder-blocks-icon@2.0.13

## 4.0.12

### Patch Changes

- Updated dependencies [64a188e3]
    - @khanacademy/wonder-blocks-core@5.2.2
    - @khanacademy/wonder-blocks-clickable@3.0.12
    - @khanacademy/wonder-blocks-icon@2.0.12

## 4.0.11

### Patch Changes

- Updated dependencies [5a1ea891]
- Updated dependencies [df9a10aa]
    - @khanacademy/wonder-blocks-core@5.2.1
    - @khanacademy/wonder-blocks-clickable@3.0.11
    - @khanacademy/wonder-blocks-icon@2.0.11

## 4.0.10

### Patch Changes

- Updated dependencies [fa70c895]
- Updated dependencies [19ab0408]
- Updated dependencies [fa70c895]
    - @khanacademy/wonder-blocks-core@5.2.0
    - @khanacademy/wonder-blocks-clickable@3.0.10
    - @khanacademy/wonder-blocks-icon@2.0.10

## 4.0.9

### Patch Changes

- Updated dependencies [3c400719]
- Updated dependencies [a6164ed0]
    - @khanacademy/wonder-blocks-core@5.1.0
    - @khanacademy/wonder-blocks-clickable@3.0.9
    - @khanacademy/wonder-blocks-icon@2.0.9

## 4.0.8

### Patch Changes

- @khanacademy/wonder-blocks-clickable@3.0.8
- @khanacademy/wonder-blocks-icon@2.0.8

## 4.0.7

### Patch Changes

- @khanacademy/wonder-blocks-clickable@3.0.7
- @khanacademy/wonder-blocks-icon@2.0.7

## 4.0.6

### Patch Changes

- c20f48f3: Don't transpile classes when building bundles
- Updated dependencies [c20f48f3]
    - @khanacademy/wonder-blocks-clickable@3.0.6
    - @khanacademy/wonder-blocks-core@5.0.4
    - @khanacademy/wonder-blocks-icon@2.0.6

## 4.0.5

### Patch Changes

- @khanacademy/wonder-blocks-clickable@3.0.5
- @khanacademy/wonder-blocks-icon@2.0.5

## 4.0.4

### Patch Changes

- @khanacademy/wonder-blocks-clickable@3.0.4
- @khanacademy/wonder-blocks-icon@2.0.4

## 4.0.3

### Patch Changes

- Updated dependencies [b281e2eb]
    - @khanacademy/wonder-blocks-core@5.0.3
    - @khanacademy/wonder-blocks-clickable@3.0.3
    - @khanacademy/wonder-blocks-icon@2.0.3

## 4.0.2

### Patch Changes

- Updated dependencies [21ce20c7]
    - @khanacademy/wonder-blocks-core@5.0.2
    - @khanacademy/wonder-blocks-clickable@3.0.2
    - @khanacademy/wonder-blocks-icon@2.0.2

## 4.0.1

### Patch Changes

- ccb6fe00: Miscellaneous TS type fixes
- d4c2b18c: Fix a variety of issues with Flow types generated by flowgen
- Updated dependencies [ccb6fe00]
- Updated dependencies [d4c2b18c]
    - @khanacademy/wonder-blocks-clickable@3.0.1
    - @khanacademy/wonder-blocks-core@5.0.1
    - @khanacademy/wonder-blocks-icon@2.0.1
    - @khanacademy/wonder-blocks-color@2.0.1

## 4.0.0

### Major Changes

- 1ca4d7e3: Fix minor issue with generate Flow types (this is a major bump b/c I forgot to do one after doing the TS conversion)

### Patch Changes

- Updated dependencies [1ca4d7e3]
    - @khanacademy/wonder-blocks-clickable@3.0.0
    - @khanacademy/wonder-blocks-color@2.0.0
    - @khanacademy/wonder-blocks-core@5.0.0
    - @khanacademy/wonder-blocks-icon@2.0.0

## 3.4.24

### Patch Changes

- b5ba5568: Ensure that flow lib defs use React.ElementConfig<> isntead of JSX.LibraryManagedAttributes<>
- Updated dependencies [b5ba5568]
    - @khanacademy/wonder-blocks-clickable@2.4.8
    - @khanacademy/wonder-blocks-color@1.2.3
    - @khanacademy/wonder-blocks-core@4.9.1
    - @khanacademy/wonder-blocks-icon@1.2.40

## 3.4.23

### Patch Changes

- Updated dependencies [779b031d]
    - @khanacademy/wonder-blocks-core@4.9.0
    - @khanacademy/wonder-blocks-clickable@2.4.7
    - @khanacademy/wonder-blocks-icon@1.2.39

## 3.4.22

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

## 3.4.21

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

## 3.4.20

### Patch Changes

- Updated dependencies [1a5624d4]
    - @khanacademy/wonder-blocks-icon@1.2.36

## 3.4.19

### Patch Changes

- Updated dependencies [496119f2]
    - @khanacademy/wonder-blocks-clickable@2.4.4
    - @khanacademy/wonder-blocks-core@4.6.2
    - @khanacademy/wonder-blocks-icon@1.2.35

## 3.4.18

### Patch Changes

- @khanacademy/wonder-blocks-clickable@2.4.3
- @khanacademy/wonder-blocks-core@4.6.1
- @khanacademy/wonder-blocks-icon@1.2.34

## 3.4.17

### Patch Changes

- Updated dependencies [b561425a]
- Updated dependencies [a566e232]
- Updated dependencies [d2b21a6e]
    - @khanacademy/wonder-blocks-core@4.6.0
    - @khanacademy/wonder-blocks-clickable@2.4.2
    - @khanacademy/wonder-blocks-icon@1.2.33

## 3.4.16

### Patch Changes

- Updated dependencies [4c682709]
    - @khanacademy/wonder-blocks-clickable@2.4.1

## 3.4.15

### Patch Changes

- ceb111df: ClickableBehavior no longer has tabIndex 0 by default. It must be passed in.
- Updated dependencies [ceb111df]
    - @khanacademy/wonder-blocks-clickable@2.4.0

## 3.4.14

### Patch Changes

- Updated dependencies [175a2dd2]
    - @khanacademy/wonder-blocks-core@4.5.0
    - @khanacademy/wonder-blocks-clickable@2.3.3
    - @khanacademy/wonder-blocks-icon@1.2.32

## 3.4.13

### Patch Changes

- Updated dependencies [5b8ba5da]
    - @khanacademy/wonder-blocks-clickable@2.3.2

## 3.4.12

### Patch Changes

- Updated dependencies [3bae2aba]
    - @khanacademy/wonder-blocks-icon@1.2.31

## 3.4.11

### Patch Changes

- Updated dependencies [6ee20af9]
    - @khanacademy/wonder-blocks-core@4.4.0
    - @khanacademy/wonder-blocks-clickable@2.3.1
    - @khanacademy/wonder-blocks-icon@1.2.30

## 3.4.10

### Patch Changes

- Updated dependencies [34c7aacb]
    - @khanacademy/wonder-blocks-color@1.2.0

## 3.4.9

### Patch Changes

- Updated dependencies [ee6fc773]
    - @khanacademy/wonder-blocks-clickable@2.3.0

## 3.4.8

### Patch Changes

- Updated dependencies [83486dba]
    - @khanacademy/wonder-blocks-icon@1.2.29

## 3.4.7

### Patch Changes

- Updated dependencies [5f4a4297]
- Updated dependencies [2b96fd59]
    - @khanacademy/wonder-blocks-core@4.3.2
    - @khanacademy/wonder-blocks-clickable@2.2.7
    - @khanacademy/wonder-blocks-icon@1.2.28

## 3.4.6

### Patch Changes

- @khanacademy/wonder-blocks-clickable@2.2.6
- @khanacademy/wonder-blocks-core@4.3.1
- @khanacademy/wonder-blocks-icon@1.2.27

## 3.4.5

### Patch Changes

- Updated dependencies [246a921d]
    - @khanacademy/wonder-blocks-core@4.3.0
    - @khanacademy/wonder-blocks-clickable@2.2.5
    - @khanacademy/wonder-blocks-icon@1.2.26

## 3.4.4

### Patch Changes

- Updated dependencies [166ecc97]
    - @khanacademy/wonder-blocks-clickable@2.2.4

## 3.4.3

### Patch Changes

- @khanacademy/wonder-blocks-clickable@2.2.3
- @khanacademy/wonder-blocks-core@4.2.1
- @khanacademy/wonder-blocks-icon@1.2.25

## 3.4.2

### Patch Changes

- Updated dependencies [901bfe82]
    - @khanacademy/wonder-blocks-clickable@2.2.2
