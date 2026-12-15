# @khanacademy/wonder-blocks-modal

## 9.0.4

### Patch Changes

- Updated dependencies [f8c5ca4]
    - @khanacademy/wonder-blocks-layout@5.0.3

## 9.0.3

### Patch Changes

- 2eaac55: ModalLauncher: Move focus into the new dialog when the dialog's component type or `key` changes while the modal is open (e.g. in a multi-step flow), unless the new dialog already focused an element itself (e.g. with `autoFocus`). Steps that use the same dialog component should each have a different `key`.
- 72ab9fb: ModalLauncher, DrawerLauncher: Return focus when a controlled modal is closed by setting `opened` to `false`, not only through `closeModal`, Escape or the backdrop. Focus is only returned if it was lost, so focus that already moved to another element is left alone

## 9.0.2

### Patch Changes

- Updated dependencies [8b6afd4]
    - @khanacademy/wonder-blocks-core@13.1.1
    - @khanacademy/wonder-blocks-icon-button@13.0.2
    - @khanacademy/wonder-blocks-announcer@1.1.5
    - @khanacademy/wonder-blocks-breadcrumbs@4.0.2
    - @khanacademy/wonder-blocks-layout@5.0.2
    - @khanacademy/wonder-blocks-typography@6.0.2

## 9.0.1

### Patch Changes

- e3d0f64: Pass the `FloatingReferenceAttributeName` attribute along, so these components can be the anchor of a `Tooltip`:

    - `Switch`, `Checkbox`, `Radio` and `Choice` apply it to their root element (their ref keeps pointing at the inner `<input>`), so the tooltip covers the whole control.
    - `DetailCell`, `CompactCell` and `ActionItem` apply it to their root element.
    - `ModalLauncher` passes it to the opener rendered by `children`.

- Updated dependencies [107031d]
- Updated dependencies [d06a5e6]
    - @khanacademy/wonder-blocks-core@13.1.0
    - @khanacademy/wonder-blocks-tokens@18.4.0
    - @khanacademy/wonder-blocks-announcer@1.1.4
    - @khanacademy/wonder-blocks-breadcrumbs@4.0.1
    - @khanacademy/wonder-blocks-icon-button@13.0.1
    - @khanacademy/wonder-blocks-layout@5.0.1
    - @khanacademy/wonder-blocks-typography@6.0.1
    - @khanacademy/wonder-blocks-styles@1.0.1

## 9.0.0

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

- 64734d2: Migrate `wonder-blocks-modal` from Aphrodite to CSS Modules (WB-2333, CSS
  Modules Phase 5 / Wave E). The public component API is unchanged: same props,
  same DOM structure, and the same `style` / `styles` overrides.

    - Styling now lives in a colocated `*.module.css` per component. Theming is
      unchanged: the theme-dependent values still come from the `--wb-c-modal-*`
      variables that `build:css` emits from `src/theme/*`.
    - Every rule is nested under a `.root` marker class on its component's root
      `View`, so the overrides of `View`, typography and `IconButton` styles win on
      specificity rather than stylesheet load order.
    - Styles that one component passes into another (`OnePaneDialog` →
      `ModalDialog`, `ModalPanel` → `ModalContent`, `DrawerDialog` →
      `FlexibleDialog`) live in the receiving component's module, so source order
      reproduces the old Aphrodite merge order.
    - `DrawerBackdrop`'s fade is now a CSS `@keyframes` animation. The `animated`
      prop still gates it, and the drawer panel's slide animation is unchanged.
    - The small-screen rules for elements a consumer can style (screens ≤ 767px
      wide or ≤ 500px tall, and ≤ 681px for `DrawerDialog`) stay plain style
      objects in `util/small-screen-styles.ts`. A consumer's `style` still goes
      through Aphrodite, which would outrank any `@layer shared` rule, so this keeps
      today's behavior: those rules still beat a consumer's base `width`, `height`,
      `overflow`, `flex-direction`, `padding-inline` and min/max inline size on
      small screens.
    - **Behavior change:** a consumer override that sets one of those properties
      inside its _own_ media query (as an Aphrodite `StyleSheet` style) no longer
      wins on small screens; Modal's small-screen rule does. Plain-object
      overrides are unaffected.
    - The package now ships `dist/index.css` (auto side-effect import) and exposes
      it via the new `@khanacademy/wonder-blocks-modal/css` subpath. `aphrodite` is
      dropped from `peerDependencies`.

### Patch Changes

- 0c6d97d: Add `breakpoint.width` CSS variables to `@khanacademy/wonder-blocks-tokens/styles.css`
  (e.g. `--wb-breakpoint-width-mdMin: 682px`), defined once on `:root`.
  `DrawerDialog` now uses `--wb-breakpoint-width-xsMax` / `--wb-breakpoint-width-smMax`
  instead of hard-coded pixel widths.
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

- 9c09ca7: Fix Stylelint warnings: use the `border.width.thin` and `border.width.medium` tokens, the `semanticColor.core.transparent` token, and logical properties (`inline-size`/`block-size`) instead of raw values and physical properties, and document the intentional raw values. Rendering is unchanged; the hashed class names change.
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
- Updated dependencies [3f9b565]
- Updated dependencies [3e08381]
- Updated dependencies [dbb8f0f]
- Updated dependencies [378e580]
- Updated dependencies [bcc10a1]
- Updated dependencies [6eb8e6d]
- Updated dependencies [ea22448]
- Updated dependencies [ad52f4b]
- Updated dependencies [9c09ca7]
- Updated dependencies [a1002be]
- Updated dependencies [e4f0a12]
- Updated dependencies [415b002]
    - @khanacademy/wonder-blocks-tokens@18.3.0
    - @khanacademy/wonder-blocks-core@13.0.0
    - @khanacademy/wonder-blocks-breadcrumbs@4.0.0
    - @khanacademy/wonder-blocks-icon-button@13.0.0
    - @khanacademy/wonder-blocks-layout@5.0.0
    - @khanacademy/wonder-blocks-typography@6.0.0
    - @khanacademy/wonder-blocks-styles@1.0.0
    - @khanacademy/wonder-blocks-announcer@1.1.3

## 8.10.7

### Patch Changes

- Updated dependencies [5d07224]
    - @khanacademy/wonder-blocks-layout@4.0.0

## 8.10.6

### Patch Changes

- Updated dependencies [d4df210]
    - @khanacademy/wonder-blocks-tokens@18.2.1
    - @khanacademy/wonder-blocks-breadcrumbs@3.3.8
    - @khanacademy/wonder-blocks-icon-button@12.0.4
    - @khanacademy/wonder-blocks-layout@3.2.3
    - @khanacademy/wonder-blocks-styles@0.4.3
    - @khanacademy/wonder-blocks-typography@5.0.8
    - @khanacademy/wonder-blocks-announcer@1.1.2

## 8.10.5

### Patch Changes

- Updated dependencies [6f254fe]
    - @khanacademy/wonder-blocks-tokens@18.2.0
    - @khanacademy/wonder-blocks-breadcrumbs@3.3.7
    - @khanacademy/wonder-blocks-icon-button@12.0.3
    - @khanacademy/wonder-blocks-layout@3.2.2
    - @khanacademy/wonder-blocks-styles@0.4.2
    - @khanacademy/wonder-blocks-typography@5.0.7
    - @khanacademy/wonder-blocks-announcer@1.1.2

## 8.10.4

### Patch Changes

- f95f310: FlexibleDialog: Stop injecting a hardcoded `testId` (`"title-heading-wrapper"`) into the `title` element. This prevents React warnings when `title` is a native DOM element (e.g. `<h1>`). The hardcoded test id isn't needed internally; if you need a test id on the title, pass it directly to the component you provide for the `title` prop (e.g. `title={<Heading testId="my-title">...</Heading>}`).

## 8.10.3

### Patch Changes

- Updated dependencies [53fee3b]
    - @khanacademy/wonder-blocks-config@0.7.1
    - @khanacademy/wonder-blocks-breadcrumbs@3.3.6

## 8.10.2

### Patch Changes

- Updated dependencies [a2504f1]
- Updated dependencies [63e8d90]
    - @khanacademy/wonder-blocks-config@0.7.0
    - @khanacademy/wonder-blocks-breadcrumbs@3.3.5

## 8.10.1

### Patch Changes

- Updated dependencies [88c9897]
    - @khanacademy/wonder-blocks-config@0.6.0
    - @khanacademy/wonder-blocks-breadcrumbs@3.3.4

## 8.10.0

### Minor Changes

- 8e11e83: The close button in OnePaneDialog, FlexibleDialog and DrawerDialog now reads its `aria-label` ("Close modal") from `WonderBlocksConfigProvider`.

### Patch Changes

- Updated dependencies [6bd5d0c]
- Updated dependencies [8e11e83]
    - @khanacademy/wonder-blocks-config@0.5.0
    - @khanacademy/wonder-blocks-breadcrumbs@3.3.3

## 8.9.2

### Patch Changes

- Updated dependencies [cbdc909]
    - @khanacademy/wonder-blocks-tokens@18.1.0
    - @khanacademy/wonder-blocks-breadcrumbs@3.3.2
    - @khanacademy/wonder-blocks-icon-button@12.0.2
    - @khanacademy/wonder-blocks-layout@3.2.1
    - @khanacademy/wonder-blocks-styles@0.4.1
    - @khanacademy/wonder-blocks-typography@5.0.6
    - @khanacademy/wonder-blocks-announcer@1.1.2

## 8.9.1

### Patch Changes

- Updated dependencies [8b93331]
    - @khanacademy/wonder-blocks-layout@3.2.0

## 8.9.0

### Minor Changes

- c56e31b: ModalLauncher: add a `styles` prop with a `backdrop` slot so custom styles can be applied to the backdrop (the veil), matching the API DrawerLauncher already has. Useful for properties that must live on the veil element itself, such as a `viewTransitionName`.

## 8.8.4

### Patch Changes

- Updated dependencies [66bae92]
    - @khanacademy/wonder-blocks-styles@0.4.0
    - @khanacademy/wonder-blocks-icon-button@12.0.1
    - @khanacademy/wonder-blocks-announcer@1.1.2

## 8.8.3

### Patch Changes

- Updated dependencies [849def2]
- Updated dependencies [8ac496e]
    - @khanacademy/wonder-blocks-icon-button@12.0.0
    - @khanacademy/wonder-blocks-styles@0.3.0
    - @khanacademy/wonder-blocks-announcer@1.1.2

## 8.8.2

### Patch Changes

- Updated dependencies [04522d4]
- Updated dependencies [5b4fed3]
    - @khanacademy/wonder-blocks-tokens@18.0.0
    - @khanacademy/wonder-blocks-breadcrumbs@3.2.29
    - @khanacademy/wonder-blocks-icon-button@11.5.1
    - @khanacademy/wonder-blocks-layout@3.1.62
    - @khanacademy/wonder-blocks-styles@0.2.54
    - @khanacademy/wonder-blocks-typography@5.0.5
    - @khanacademy/wonder-blocks-core@12.5.0
    - @khanacademy/wonder-blocks-timing@7.1.0
    - @khanacademy/wonder-blocks-announcer@1.1.2

## 8.8.1

### Patch Changes

- 63dcc94: Move `useDirectionDetection` from `wonder-blocks-modal` (internal-only) to `wonder-blocks-core` and export it publicly, so other packages can detect the nearest ancestor's writing direction (RTL/LTR) without depending on `wonder-blocks-modal`. `wonder-blocks-modal`'s own usage (`DrawerDialog`) now imports it from `wonder-blocks-core`; no change to `wonder-blocks-modal`'s public API.
- Updated dependencies [63dcc94]
- Updated dependencies [5dd4192]
    - @khanacademy/wonder-blocks-core@12.5.0
    - @khanacademy/wonder-blocks-icon-button@11.5.0
    - @khanacademy/wonder-blocks-announcer@1.1.2
    - @khanacademy/wonder-blocks-breadcrumbs@3.2.28
    - @khanacademy/wonder-blocks-layout@3.1.61
    - @khanacademy/wonder-blocks-typography@5.0.4

## 8.8.0

### Minor Changes

- e11b241: DrawerLauncher: update the default animation timing, easing, and slide distance, and add an `easing` prop and a `styles.backdrop` key

## 8.7.12

### Patch Changes

- @khanacademy/wonder-blocks-icon-button@11.4.6
- @khanacademy/wonder-blocks-announcer@1.1.1

## 8.7.11

### Patch Changes

- Updated dependencies [357a19c]
- Updated dependencies [6e4158c]
    - @khanacademy/wonder-blocks-tokens@17.3.0
    - @khanacademy/wonder-blocks-breadcrumbs@3.2.27
    - @khanacademy/wonder-blocks-icon-button@11.4.5
    - @khanacademy/wonder-blocks-layout@3.1.60
    - @khanacademy/wonder-blocks-styles@0.2.53
    - @khanacademy/wonder-blocks-typography@5.0.3
    - @khanacademy/wonder-blocks-announcer@1.1.1

## 8.7.10

### Patch Changes

- Updated dependencies [3e7925e]
    - @khanacademy/wonder-blocks-tokens@17.2.0
    - @khanacademy/wonder-blocks-breadcrumbs@3.2.26
    - @khanacademy/wonder-blocks-icon-button@11.4.4
    - @khanacademy/wonder-blocks-layout@3.1.59
    - @khanacademy/wonder-blocks-styles@0.2.52
    - @khanacademy/wonder-blocks-typography@5.0.2
    - @khanacademy/wonder-blocks-announcer@1.1.1

## 8.7.9

### Patch Changes

- Updated dependencies [dfcf49b]
    - @khanacademy/wonder-blocks-tokens@17.1.0
    - @khanacademy/wonder-blocks-breadcrumbs@3.2.25
    - @khanacademy/wonder-blocks-icon-button@11.4.3
    - @khanacademy/wonder-blocks-layout@3.1.58
    - @khanacademy/wonder-blocks-styles@0.2.51
    - @khanacademy/wonder-blocks-typography@5.0.1
    - @khanacademy/wonder-blocks-announcer@1.1.1

## 8.7.8

### Patch Changes

- Updated dependencies [9d8e5e3]
- Updated dependencies [9d8e5e3]
    - @khanacademy/wonder-blocks-tokens@17.0.0
    - @khanacademy/wonder-blocks-typography@5.0.0
    - @khanacademy/wonder-blocks-announcer@1.1.1
    - @khanacademy/wonder-blocks-icon-button@11.4.2
    - @khanacademy/wonder-blocks-breadcrumbs@3.2.24
    - @khanacademy/wonder-blocks-layout@3.1.57
    - @khanacademy/wonder-blocks-styles@0.2.50

## 8.7.7

### Patch Changes

- Updated dependencies [0735aef]
    - @khanacademy/wonder-blocks-tokens@16.8.1
    - @khanacademy/wonder-blocks-breadcrumbs@3.2.23
    - @khanacademy/wonder-blocks-icon-button@11.4.1
    - @khanacademy/wonder-blocks-layout@3.1.56
    - @khanacademy/wonder-blocks-styles@0.2.49
    - @khanacademy/wonder-blocks-typography@4.3.9
    - @khanacademy/wonder-blocks-announcer@1.1.1

## 8.7.6

### Patch Changes

- Updated dependencies [48a4552]
    - @khanacademy/wonder-blocks-icon-button@11.4.0

## 8.7.5

### Patch Changes

- Updated dependencies [f13552a]
    - @khanacademy/wonder-blocks-tokens@16.8.0
    - @khanacademy/wonder-blocks-breadcrumbs@3.2.22
    - @khanacademy/wonder-blocks-icon-button@11.3.5
    - @khanacademy/wonder-blocks-layout@3.1.55
    - @khanacademy/wonder-blocks-styles@0.2.48
    - @khanacademy/wonder-blocks-typography@4.3.8
    - @khanacademy/wonder-blocks-announcer@1.1.1

## 8.7.4

### Patch Changes

- c033245: Update modal and drawer panel background color to `semanticColor.core.background.base.default` to align with Figma specs
- 29ae44b: Update modal and drawer panel background color to `semanticColor.core.background.base.subtle` to align with Figma specs
- Updated dependencies [0907f64]
- Updated dependencies [9773405]
- Updated dependencies [9773405]
- Updated dependencies [167298c]
- Updated dependencies [022e775]
- Updated dependencies [e181c15]
- Updated dependencies [c033245]
- Updated dependencies [a2bbc0a]
    - @khanacademy/wonder-blocks-tokens@16.7.0
    - @khanacademy/wonder-blocks-icon-button@11.3.4
    - @khanacademy/wonder-blocks-breadcrumbs@3.2.21
    - @khanacademy/wonder-blocks-layout@3.1.54
    - @khanacademy/wonder-blocks-styles@0.2.47
    - @khanacademy/wonder-blocks-typography@4.3.7
    - @khanacademy/wonder-blocks-announcer@1.1.1

## 8.7.3

### Patch Changes

- Updated dependencies [d69335d]
- Updated dependencies [34d66ac]
    - @khanacademy/wonder-blocks-icon-button@11.3.3
    - @khanacademy/wonder-blocks-core@12.4.4
    - @khanacademy/wonder-blocks-timing@7.1.0
    - @khanacademy/wonder-blocks-announcer@1.1.1

## 8.7.2

### Patch Changes

- Updated dependencies [a676ce6]
    - @khanacademy/wonder-blocks-tokens@16.6.0
    - @khanacademy/wonder-blocks-breadcrumbs@3.2.20
    - @khanacademy/wonder-blocks-icon-button@11.3.2
    - @khanacademy/wonder-blocks-layout@3.1.53
    - @khanacademy/wonder-blocks-styles@0.2.46
    - @khanacademy/wonder-blocks-typography@4.3.6

## 8.7.1

### Patch Changes

- 40cb70f: Add `require-logical-properties-for-rtl` ESLint rule to `eslint-plugin-wonder-blocks` recommended config, and migrate all Wonder Blocks component source files to use CSS logical properties for improved RTL layout support.
- 40cb70f: Enable RTL logical-properties ESLint rule in recommended config
- Updated dependencies [40cb70f]
- Updated dependencies [40cb70f]
    - @khanacademy/wonder-blocks-core@12.4.4
    - @khanacademy/wonder-blocks-announcer@1.1.1
    - @khanacademy/wonder-blocks-breadcrumbs@3.2.19
    - @khanacademy/wonder-blocks-icon-button@11.3.1
    - @khanacademy/wonder-blocks-layout@3.1.52
    - @khanacademy/wonder-blocks-typography@4.3.5

## 8.7.0

### Minor Changes

- 27a211d: Add support for SYL Dark theme

### Patch Changes

- Updated dependencies [44bde5e]
- Updated dependencies [27a211d]
    - @khanacademy/wonder-blocks-tokens@16.5.0
    - @khanacademy/wonder-blocks-icon-button@11.3.0
    - @khanacademy/wonder-blocks-breadcrumbs@3.2.18
    - @khanacademy/wonder-blocks-layout@3.1.51
    - @khanacademy/wonder-blocks-styles@0.2.45
    - @khanacademy/wonder-blocks-typography@4.3.4

## 8.6.5

### Patch Changes

- Updated dependencies [f2b8006]
- Updated dependencies [245229a]
    - @khanacademy/wonder-blocks-timing@7.1.0
    - @khanacademy/wonder-blocks-tokens@16.4.1
    - @khanacademy/wonder-blocks-breadcrumbs@3.2.17
    - @khanacademy/wonder-blocks-icon-button@11.2.4
    - @khanacademy/wonder-blocks-layout@3.1.50
    - @khanacademy/wonder-blocks-styles@0.2.44
    - @khanacademy/wonder-blocks-typography@4.3.3

## 8.6.4

### Patch Changes

- Updated dependencies [0fadf9f]
- Updated dependencies [c1c74df]
- Updated dependencies [72c5272]
    - @khanacademy/wonder-blocks-breadcrumbs@3.2.16
    - @khanacademy/wonder-blocks-layout@3.1.49
    - @khanacademy/wonder-blocks-tokens@16.4.0
    - @khanacademy/wonder-blocks-icon-button@11.2.3
    - @khanacademy/wonder-blocks-styles@0.2.43
    - @khanacademy/wonder-blocks-typography@4.3.2

## 8.6.3

### Patch Changes

- Updated dependencies [40f217b]
    - @khanacademy/wonder-blocks-tokens@16.3.0
    - @khanacademy/wonder-blocks-breadcrumbs@3.2.15
    - @khanacademy/wonder-blocks-icon-button@11.2.2
    - @khanacademy/wonder-blocks-layout@3.1.48
    - @khanacademy/wonder-blocks-styles@0.2.42
    - @khanacademy/wonder-blocks-typography@4.3.1

## 8.6.2

### Patch Changes

- Updated dependencies [488728a]
- Updated dependencies [00e6dda]
    - @khanacademy/wonder-blocks-tokens@16.2.0
    - @khanacademy/wonder-blocks-typography@4.3.0
    - @khanacademy/wonder-blocks-breadcrumbs@3.2.14
    - @khanacademy/wonder-blocks-icon-button@11.2.1
    - @khanacademy/wonder-blocks-layout@3.1.47
    - @khanacademy/wonder-blocks-styles@0.2.41

## 8.6.1

### Patch Changes

- Updated dependencies [d3d2580]
    - @khanacademy/wonder-blocks-icon-button@11.2.0

## 8.6.0

### Minor Changes

- cd3884c: Add support for Announcer in modal context

### Patch Changes

- Updated dependencies [cd3884c]
    - @khanacademy/wonder-blocks-announcer@1.1.0

## 8.5.17

### Patch Changes

- Updated dependencies [358eb9b]
    - @khanacademy/wonder-blocks-tokens@16.1.0
    - @khanacademy/wonder-blocks-breadcrumbs@3.2.13
    - @khanacademy/wonder-blocks-icon-button@11.1.6
    - @khanacademy/wonder-blocks-layout@3.1.46
    - @khanacademy/wonder-blocks-styles@0.2.40
    - @khanacademy/wonder-blocks-typography@4.2.31

## 8.5.16

### Patch Changes

- Updated dependencies [c75abe9]
- Updated dependencies [c75abe9]
- Updated dependencies [530d692]
    - @khanacademy/wonder-blocks-tokens@16.0.0
    - @khanacademy/wonder-blocks-breadcrumbs@3.2.12
    - @khanacademy/wonder-blocks-icon-button@11.1.5
    - @khanacademy/wonder-blocks-layout@3.1.45
    - @khanacademy/wonder-blocks-styles@0.2.39
    - @khanacademy/wonder-blocks-typography@4.2.30

## 8.5.15

### Patch Changes

- Updated dependencies [12e04c3]
    - @khanacademy/wonder-blocks-icon-button@11.1.4

## 8.5.14

### Patch Changes

- Updated dependencies [8bb7ada]
    - @khanacademy/wonder-blocks-tokens@15.0.0
    - @khanacademy/wonder-blocks-breadcrumbs@3.2.11
    - @khanacademy/wonder-blocks-icon-button@11.1.3
    - @khanacademy/wonder-blocks-layout@3.1.44
    - @khanacademy/wonder-blocks-styles@0.2.38
    - @khanacademy/wonder-blocks-typography@4.2.29

## 8.5.13

### Patch Changes

- Updated dependencies [d6ae5fb]
    - @khanacademy/wonder-blocks-core@12.4.3
    - @khanacademy/wonder-blocks-breadcrumbs@3.2.10
    - @khanacademy/wonder-blocks-icon-button@11.1.2
    - @khanacademy/wonder-blocks-layout@3.1.43
    - @khanacademy/wonder-blocks-styles@0.2.37
    - @khanacademy/wonder-blocks-timing@7.0.4
    - @khanacademy/wonder-blocks-tokens@14.1.3
    - @khanacademy/wonder-blocks-typography@4.2.28

## 8.5.12

### Patch Changes

- 673432c: Allows clicks to paddingLayer to pass through, re-enabling backdropDismissEnabled=true

## 8.5.11

### Patch Changes

- f6457be: Adjust scroll behavior for small screens in DrawerDialog and FlexibleDialog
    - @khanacademy/wonder-blocks-icon-button@11.1.1

## 8.5.10

### Patch Changes

- Updated dependencies [2f842b1]
- Updated dependencies [59aba89]
    - @khanacademy/wonder-blocks-icon-button@11.1.0

## 8.5.9

### Patch Changes

- Updated dependencies [70d6c08]
    - @khanacademy/wonder-blocks-tokens@14.1.3
    - @khanacademy/wonder-blocks-breadcrumbs@3.2.9
    - @khanacademy/wonder-blocks-icon-button@11.0.1
    - @khanacademy/wonder-blocks-layout@3.1.42
    - @khanacademy/wonder-blocks-styles@0.2.37
    - @khanacademy/wonder-blocks-typography@4.2.27

## 8.5.8

### Patch Changes

- Updated dependencies [0fd41cc]
- Updated dependencies [d36860e]
    - @khanacademy/wonder-blocks-icon-button@11.0.0

## 8.5.7

### Patch Changes

- 8b713e2: Adds a bugfix for ModalBackdrop when dialogs are conditionally rendered

## 8.5.6

### Patch Changes

- 40d1eb2: Fixes focus management for complex modals launched from tables

## 8.5.5

### Patch Changes

- 8a36c70: Re-publish to publish with Trusted Publishing
- 3e0d137: Re-publishing via Trusted Publishing
- Updated dependencies [8a36c70]
- Updated dependencies [3e0d137]
    - @khanacademy/wonder-blocks-breadcrumbs@3.2.8
    - @khanacademy/wonder-blocks-core@12.4.2
    - @khanacademy/wonder-blocks-icon-button@10.5.7
    - @khanacademy/wonder-blocks-layout@3.1.41
    - @khanacademy/wonder-blocks-styles@0.2.36
    - @khanacademy/wonder-blocks-timing@7.0.4
    - @khanacademy/wonder-blocks-tokens@14.1.2
    - @khanacademy/wonder-blocks-typography@4.2.26

## 8.5.4

### Patch Changes

- Updated dependencies [540371d]
    - @khanacademy/wonder-blocks-tokens@14.1.1
    - @khanacademy/wonder-blocks-breadcrumbs@3.2.7
    - @khanacademy/wonder-blocks-icon-button@10.5.6
    - @khanacademy/wonder-blocks-layout@3.1.40
    - @khanacademy/wonder-blocks-styles@0.2.35
    - @khanacademy/wonder-blocks-typography@4.2.25

## 8.5.3

### Patch Changes

- Updated dependencies [272bf31]
    - @khanacademy/wonder-blocks-tokens@14.1.0
    - @khanacademy/wonder-blocks-breadcrumbs@3.2.6
    - @khanacademy/wonder-blocks-icon-button@10.5.5
    - @khanacademy/wonder-blocks-layout@3.1.39
    - @khanacademy/wonder-blocks-styles@0.2.34
    - @khanacademy/wonder-blocks-typography@4.2.24

## 8.5.2

### Patch Changes

- 8ea7b98: OnePaneDialog: Move mdOrLarger styles to default modal styles so they can be overridden easily

## 8.5.1

### Patch Changes

- 6d5c485: Include provenance information when publishing to npmjs
- Updated dependencies [6d5c485]
    - @khanacademy/wonder-blocks-breadcrumbs@3.2.5
    - @khanacademy/wonder-blocks-core@12.4.1
    - @khanacademy/wonder-blocks-icon-button@10.5.4
    - @khanacademy/wonder-blocks-layout@3.1.38
    - @khanacademy/wonder-blocks-styles@0.2.33
    - @khanacademy/wonder-blocks-timing@7.0.3
    - @khanacademy/wonder-blocks-tokens@14.0.1
    - @khanacademy/wonder-blocks-typography@4.2.23

## 8.5.0

### Minor Changes

- 9a989a4: Adds support to OnePaneDialog for shorter-height and zoomed screens

### Patch Changes

- 1d94230: Converts some parts of WB Modal to functional components

## 8.4.6

### Patch Changes

- @khanacademy/wonder-blocks-icon-button@10.5.3

## 8.4.5

### Patch Changes

- aa67854: Removes mobile media query in FlexibleDialog causing incorrect positioning

## 8.4.4

### Patch Changes

- @khanacademy/wonder-blocks-icon-button@10.5.2

## 8.4.3

### Patch Changes

- 6963849: Updated `core.shadow.transparent` to use the new subcategories (`low`, `mid`, `high`)
- f627dca: Updates boxShadow to use `boxShadow` tokens.
- Updated dependencies [6963849]
- Updated dependencies [f627dca]
    - @khanacademy/wonder-blocks-tokens@14.0.0
    - @khanacademy/wonder-blocks-breadcrumbs@3.2.4
    - @khanacademy/wonder-blocks-icon-button@10.5.1
    - @khanacademy/wonder-blocks-layout@3.1.37
    - @khanacademy/wonder-blocks-styles@0.2.32
    - @khanacademy/wonder-blocks-typography@4.2.22

## 8.4.2

### Patch Changes

- Updated dependencies [94351f5]
    - @khanacademy/wonder-blocks-icon-button@10.5.0

## 8.4.1

### Patch Changes

- Updated dependencies [ede6085]
- Updated dependencies [a70f274]
    - @khanacademy/wonder-blocks-tokens@13.0.0
    - @khanacademy/wonder-blocks-breadcrumbs@3.2.3
    - @khanacademy/wonder-blocks-icon-button@10.4.2
    - @khanacademy/wonder-blocks-layout@3.1.36
    - @khanacademy/wonder-blocks-styles@0.2.31
    - @khanacademy/wonder-blocks-typography@4.2.21

## 8.4.0

### Minor Changes

- 45655a7: Add support for no padding to DrawerDialog and FlexibleDialog

## 8.3.1

### Patch Changes

- 1feec01: Replace use of `surface` tokens in components in favour of `background` tokens
- Updated dependencies [1feec01]
    - @khanacademy/wonder-blocks-styles@0.2.30
    - @khanacademy/wonder-blocks-tokens@12.2.1
    - @khanacademy/wonder-blocks-icon-button@10.4.1
    - @khanacademy/wonder-blocks-breadcrumbs@3.2.2
    - @khanacademy/wonder-blocks-layout@3.1.35
    - @khanacademy/wonder-blocks-typography@4.2.20

## 8.3.0

### Minor Changes

- f32064b: Add DrawerLauncher and DrawerDialog components for sliding in from the left, right, or bottom.

### Patch Changes

- f32064b: Fix RTL positioning of close button in ModalPanel
- Updated dependencies [83620b4]
    - @khanacademy/wonder-blocks-icon-button@10.4.0

## 8.2.3

### Patch Changes

- Updated dependencies [5a02279]
- Updated dependencies [aa6ad92]
- Updated dependencies [aa6ad92]
- Updated dependencies [aa6ad92]
    - @khanacademy/wonder-blocks-tokens@12.2.0
    - @khanacademy/wonder-blocks-styles@0.2.29
    - @khanacademy/wonder-blocks-breadcrumbs@3.2.1
    - @khanacademy/wonder-blocks-icon-button@10.3.18
    - @khanacademy/wonder-blocks-layout@3.1.34
    - @khanacademy/wonder-blocks-typography@4.2.19

## 8.2.2

### Patch Changes

- Updated dependencies [4aad557]
- Updated dependencies [4aad557]
    - @khanacademy/wonder-blocks-breadcrumbs@3.2.0
    - @khanacademy/wonder-blocks-tokens@12.1.0
    - @khanacademy/wonder-blocks-icon-button@10.3.17
    - @khanacademy/wonder-blocks-layout@3.1.33
    - @khanacademy/wonder-blocks-styles@0.2.28
    - @khanacademy/wonder-blocks-typography@4.2.18

## 8.2.1

### Patch Changes

- Updated dependencies [1334e74]
    - @khanacademy/wonder-blocks-core@12.4.0
    - @khanacademy/wonder-blocks-breadcrumbs@3.1.32
    - @khanacademy/wonder-blocks-icon-button@10.3.16
    - @khanacademy/wonder-blocks-layout@3.1.32
    - @khanacademy/wonder-blocks-typography@4.2.17

## 8.2.0

### Minor Changes

- 72e9eed: Add new FlexibleModal variant for more flexible implementations

## 8.1.9

### Patch Changes

- Updated dependencies [e559ab0]
- Updated dependencies [98f4272]
- Updated dependencies [b3dd28f]
- Updated dependencies [3c3d8fb]
    - @khanacademy/wonder-blocks-tokens@12.0.2
    - @khanacademy/wonder-blocks-breadcrumbs@3.1.31
    - @khanacademy/wonder-blocks-icon-button@10.3.15
    - @khanacademy/wonder-blocks-layout@3.1.31
    - @khanacademy/wonder-blocks-styles@0.2.27
    - @khanacademy/wonder-blocks-typography@4.2.16

## 8.1.8

### Patch Changes

- Updated dependencies [9aad939]
    - @khanacademy/wonder-blocks-tokens@12.0.1
    - @khanacademy/wonder-blocks-breadcrumbs@3.1.30
    - @khanacademy/wonder-blocks-icon-button@10.3.14
    - @khanacademy/wonder-blocks-layout@3.1.30
    - @khanacademy/wonder-blocks-styles@0.2.26
    - @khanacademy/wonder-blocks-typography@4.2.15

## 8.1.7

### Patch Changes

- fc6e4b7: Do not try to focus hidden elements in FocusTrap
- Updated dependencies [eafcfa3]
- Updated dependencies [956f8bd]
- Updated dependencies [956f8bd]
- Updated dependencies [eafcfa3]
- Updated dependencies [b42b694]
- Updated dependencies [956f8bd]
    - @khanacademy/wonder-blocks-tokens@12.0.0
    - @khanacademy/wonder-blocks-styles@0.2.25
    - @khanacademy/wonder-blocks-breadcrumbs@3.1.29
    - @khanacademy/wonder-blocks-icon-button@10.3.13
    - @khanacademy/wonder-blocks-layout@3.1.29
    - @khanacademy/wonder-blocks-typography@4.2.14

## 8.1.6

### Patch Changes

- Updated dependencies [03415d1]
    - @khanacademy/wonder-blocks-tokens@11.4.1
    - @khanacademy/wonder-blocks-breadcrumbs@3.1.28
    - @khanacademy/wonder-blocks-icon-button@10.3.12
    - @khanacademy/wonder-blocks-layout@3.1.28
    - @khanacademy/wonder-blocks-styles@0.2.24
    - @khanacademy/wonder-blocks-typography@4.2.13

## 8.1.5

### Patch Changes

- Updated dependencies [4d207b1]
    - @khanacademy/wonder-blocks-tokens@11.4.0
    - @khanacademy/wonder-blocks-breadcrumbs@3.1.27
    - @khanacademy/wonder-blocks-icon-button@10.3.11
    - @khanacademy/wonder-blocks-layout@3.1.27
    - @khanacademy/wonder-blocks-styles@0.2.23
    - @khanacademy/wonder-blocks-typography@4.2.12

## 8.1.4

### Patch Changes

- Updated dependencies [7cd0ebf]
- Updated dependencies [51b6e69]
- Updated dependencies [51b6e69]
    - @khanacademy/wonder-blocks-tokens@11.3.1
    - @khanacademy/wonder-blocks-breadcrumbs@3.1.26
    - @khanacademy/wonder-blocks-icon-button@10.3.10
    - @khanacademy/wonder-blocks-layout@3.1.26
    - @khanacademy/wonder-blocks-styles@0.2.22
    - @khanacademy/wonder-blocks-typography@4.2.11

## 8.1.3

### Patch Changes

- Updated dependencies [a98fe6c]
- Updated dependencies [e21e448]
- Updated dependencies [e21e448]
- Updated dependencies [dddbe55]
    - @khanacademy/wonder-blocks-tokens@11.3.0
    - @khanacademy/wonder-blocks-typography@4.2.10
    - @khanacademy/wonder-blocks-breadcrumbs@3.1.25
    - @khanacademy/wonder-blocks-icon-button@10.3.9
    - @khanacademy/wonder-blocks-layout@3.1.25
    - @khanacademy/wonder-blocks-styles@0.2.21

## 8.1.2

### Patch Changes

- Updated dependencies [d8716ab]
    - @khanacademy/wonder-blocks-tokens@11.2.2
    - @khanacademy/wonder-blocks-breadcrumbs@3.1.24
    - @khanacademy/wonder-blocks-icon-button@10.3.8
    - @khanacademy/wonder-blocks-layout@3.1.24
    - @khanacademy/wonder-blocks-styles@0.2.20
    - @khanacademy/wonder-blocks-typography@4.2.9

## 8.1.1

### Patch Changes

- Updated dependencies [de9435a]
- Updated dependencies [f50aafc]
    - @khanacademy/wonder-blocks-tokens@11.2.1
    - @khanacademy/wonder-blocks-breadcrumbs@3.1.23
    - @khanacademy/wonder-blocks-icon-button@10.3.7
    - @khanacademy/wonder-blocks-layout@3.1.23
    - @khanacademy/wonder-blocks-styles@0.2.19
    - @khanacademy/wonder-blocks-typography@4.2.8

## 8.1.0

### Minor Changes

- e457d8c: Adds ThunderBlocks theme to modal package. Updates typography to use BodyText and Heading. Removes Strut uses.

### Patch Changes

- Updated dependencies [e457d8c]
    - @khanacademy/wonder-blocks-tokens@11.2.0
    - @khanacademy/wonder-blocks-breadcrumbs@3.1.22
    - @khanacademy/wonder-blocks-icon-button@10.3.6
    - @khanacademy/wonder-blocks-layout@3.1.22
    - @khanacademy/wonder-blocks-styles@0.2.18
    - @khanacademy/wonder-blocks-typography@4.2.7

## 8.0.1

### Patch Changes

- Updated dependencies [f26858a]
    - @khanacademy/wonder-blocks-tokens@11.1.1
    - @khanacademy/wonder-blocks-breadcrumbs@3.1.21
    - @khanacademy/wonder-blocks-icon-button@10.3.5
    - @khanacademy/wonder-blocks-layout@3.1.21
    - @khanacademy/wonder-blocks-styles@0.2.17
    - @khanacademy/wonder-blocks-typography@4.2.6

## 8.0.0

### Major Changes

- 9ef528a: Removes khanmigo theme from modal in favor of CSS vars. Uses `sizing` instead of `spacing`.
- 038f9a9: Removes `light` prop from Modal package.

### Patch Changes

- Updated dependencies [705ee01]
    - @khanacademy/wonder-blocks-typography@4.2.5
    - @khanacademy/wonder-blocks-icon-button@10.3.4

## 7.1.25

### Patch Changes

- Updated dependencies [0f4f771]
    - @khanacademy/wonder-blocks-tokens@11.1.0
    - @khanacademy/wonder-blocks-breadcrumbs@3.1.20
    - @khanacademy/wonder-blocks-icon-button@10.3.3
    - @khanacademy/wonder-blocks-layout@3.1.20
    - @khanacademy/wonder-blocks-styles@0.2.16
    - @khanacademy/wonder-blocks-typography@4.2.4

## 7.1.24

### Patch Changes

- Updated dependencies [1ac2ba7]
- Updated dependencies [0cb7a69]
- Updated dependencies [cbf58b0]
    - @khanacademy/wonder-blocks-tokens@11.0.0
    - @khanacademy/wonder-blocks-breadcrumbs@3.1.19
    - @khanacademy/wonder-blocks-icon-button@10.3.2
    - @khanacademy/wonder-blocks-layout@3.1.19
    - @khanacademy/wonder-blocks-styles@0.2.15
    - @khanacademy/wonder-blocks-typography@4.2.3

## 7.1.23

### Patch Changes

- Updated dependencies [7811eb1]
    - @khanacademy/wonder-blocks-tokens@10.6.0
    - @khanacademy/wonder-blocks-breadcrumbs@3.1.18
    - @khanacademy/wonder-blocks-icon-button@10.3.1
    - @khanacademy/wonder-blocks-layout@3.1.18
    - @khanacademy/wonder-blocks-styles@0.2.14
    - @khanacademy/wonder-blocks-typography@4.2.2

## 7.1.22

### Patch Changes

- Updated dependencies [e9498ec]
    - @khanacademy/wonder-blocks-icon-button@10.3.0

## 7.1.21

### Patch Changes

- Updated dependencies [8468d8d]
    - @khanacademy/wonder-blocks-tokens@10.5.0
    - @khanacademy/wonder-blocks-breadcrumbs@3.1.17
    - @khanacademy/wonder-blocks-icon-button@10.2.2
    - @khanacademy/wonder-blocks-layout@3.1.17
    - @khanacademy/wonder-blocks-styles@0.2.13
    - @khanacademy/wonder-blocks-typography@4.2.1

## 7.1.20

### Patch Changes

- Updated dependencies [6998d03]
    - @khanacademy/wonder-blocks-typography@4.2.0
    - @khanacademy/wonder-blocks-icon-button@10.2.1

## 7.1.19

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
    - @khanacademy/wonder-blocks-styles@0.2.12
    - @khanacademy/wonder-blocks-typography@4.1.0
    - @khanacademy/wonder-blocks-breadcrumbs@3.1.16
    - @khanacademy/wonder-blocks-layout@3.1.16

## 7.1.18

### Patch Changes

- Updated dependencies [dd76e7c]
- Updated dependencies [dd76e7c]
    - @khanacademy/wonder-blocks-typography@4.0.0
    - @khanacademy/wonder-blocks-tokens@10.3.0
    - @khanacademy/wonder-blocks-breadcrumbs@3.1.15
    - @khanacademy/wonder-blocks-core@12.3.0
    - @khanacademy/wonder-blocks-icon-button@10.1.1
    - @khanacademy/wonder-blocks-layout@3.1.15
    - @khanacademy/wonder-blocks-styles@0.2.11
    - @khanacademy/wonder-blocks-theming@3.4.0
    - @khanacademy/wonder-blocks-timing@7.0.2

## 7.1.17

### Patch Changes

- Updated dependencies [1338494]
- Updated dependencies [2779e43]
- Updated dependencies [1338494]
    - @khanacademy/wonder-blocks-tokens@10.2.1
    - @khanacademy/wonder-blocks-icon-button@10.1.0
    - @khanacademy/wonder-blocks-breadcrumbs@3.1.14
    - @khanacademy/wonder-blocks-layout@3.1.14
    - @khanacademy/wonder-blocks-styles@0.2.10
    - @khanacademy/wonder-blocks-typography@3.2.4

## 7.1.16

### Patch Changes

- Updated dependencies [c7d95bf]
- Updated dependencies [668093b]
- Updated dependencies [668093b]
    - @khanacademy/wonder-blocks-theming@3.4.0
    - @khanacademy/wonder-blocks-tokens@10.2.0
    - @khanacademy/wonder-blocks-icon-button@10.0.0
    - @khanacademy/wonder-blocks-breadcrumbs@3.1.13
    - @khanacademy/wonder-blocks-core@12.3.0
    - @khanacademy/wonder-blocks-layout@3.1.13
    - @khanacademy/wonder-blocks-styles@0.2.9
    - @khanacademy/wonder-blocks-timing@7.0.2
    - @khanacademy/wonder-blocks-typography@3.2.3

## 7.1.15

### Patch Changes

- Updated dependencies [a1be4c5]
- Updated dependencies [d00a6f1]
- Updated dependencies [abf5496]
- Updated dependencies [812c167]
    - @khanacademy/wonder-blocks-tokens@10.1.0
    - @khanacademy/wonder-blocks-breadcrumbs@3.1.12
    - @khanacademy/wonder-blocks-icon-button@9.0.7
    - @khanacademy/wonder-blocks-layout@3.1.12
    - @khanacademy/wonder-blocks-styles@0.2.8
    - @khanacademy/wonder-blocks-typography@3.2.2

## 7.1.14

### Patch Changes

- Updated dependencies [28fa0c0]
- Updated dependencies [28fa0c0]
- Updated dependencies [c9a0147]
    - @khanacademy/wonder-blocks-core@12.3.0
    - @khanacademy/wonder-blocks-icon-button@9.0.6
    - @khanacademy/wonder-blocks-breadcrumbs@3.1.11
    - @khanacademy/wonder-blocks-layout@3.1.11
    - @khanacademy/wonder-blocks-typography@3.2.1

## 7.1.13

### Patch Changes

- Updated dependencies [b9e4946]
- Updated dependencies [b9e4946]
    - @khanacademy/wonder-blocks-tokens@10.0.0
    - @khanacademy/wonder-blocks-typography@3.2.0
    - @khanacademy/wonder-blocks-breadcrumbs@3.1.10
    - @khanacademy/wonder-blocks-icon-button@9.0.5
    - @khanacademy/wonder-blocks-layout@3.1.10
    - @khanacademy/wonder-blocks-styles@0.2.7
    - @khanacademy/wonder-blocks-core@12.2.1
    - @khanacademy/wonder-blocks-theming@3.3.0
    - @khanacademy/wonder-blocks-timing@7.0.2

## 7.1.12

### Patch Changes

- Updated dependencies [0b47477]
    - @khanacademy/wonder-blocks-styles@0.2.6
    - @khanacademy/wonder-blocks-icon-button@9.0.4

## 7.1.11

### Patch Changes

- Updated dependencies [2656fd4]
- Updated dependencies [6018552]
- Updated dependencies [7bbf311]
- Updated dependencies [7f79943]
- Updated dependencies [7bbf311]
- Updated dependencies [7bbf311]
- Updated dependencies [7f79943]
    - @khanacademy/wonder-blocks-tokens@9.0.0
    - @khanacademy/wonder-blocks-theming@3.3.0
    - @khanacademy/wonder-blocks-icon-button@9.0.3
    - @khanacademy/wonder-blocks-breadcrumbs@3.1.9
    - @khanacademy/wonder-blocks-layout@3.1.9
    - @khanacademy/wonder-blocks-styles@0.2.5

## 7.1.10

### Patch Changes

- Updated dependencies [e63adea]
- Updated dependencies [e63adea]
- Updated dependencies [72c47d8]
- Updated dependencies [72c47d8]
    - @khanacademy/wonder-blocks-tokens@8.0.0
    - @khanacademy/wonder-blocks-icon-button@9.0.2
    - @khanacademy/wonder-blocks-styles@0.2.4
    - @khanacademy/wonder-blocks-breadcrumbs@3.1.8
    - @khanacademy/wonder-blocks-layout@3.1.8

## 7.1.9

### Patch Changes

- e8ccf60: Update `borderRadius` styles to use new `border.radius` tokens
- Updated dependencies [e8ccf60]
- Updated dependencies [e8ccf60]
    - @khanacademy/wonder-blocks-icon-button@9.0.1
    - @khanacademy/wonder-blocks-styles@0.2.3
    - @khanacademy/wonder-blocks-tokens@7.0.0
    - @khanacademy/wonder-blocks-breadcrumbs@3.1.7
    - @khanacademy/wonder-blocks-layout@3.1.7

## 7.1.8

### Patch Changes

- Updated dependencies [38c926c]
    - @khanacademy/wonder-blocks-icon-button@9.0.0
    - @khanacademy/wonder-blocks-core@12.2.1
    - @khanacademy/wonder-blocks-timing@7.0.2

## 7.1.7

### Patch Changes

- Updated dependencies [24bf12f]
    - @khanacademy/wonder-blocks-tokens@6.0.0
    - @khanacademy/wonder-blocks-breadcrumbs@3.1.6
    - @khanacademy/wonder-blocks-icon-button@8.0.1
    - @khanacademy/wonder-blocks-layout@3.1.6
    - @khanacademy/wonder-blocks-styles@0.2.2

## 7.1.6

### Patch Changes

- 4846e9c: Update icon buttons to use the new mapping (from `primary` to `tertiary`)
- Updated dependencies [3dc5dac]
- Updated dependencies [4846e9c]
- Updated dependencies [4846e9c]
    - @khanacademy/wonder-blocks-tokens@5.2.0
    - @khanacademy/wonder-blocks-icon-button@8.0.0
    - @khanacademy/wonder-blocks-breadcrumbs@3.1.5
    - @khanacademy/wonder-blocks-layout@3.1.5
    - @khanacademy/wonder-blocks-styles@0.2.1

## 7.1.5

### Patch Changes

- 4887c59: Use `focus` styles from `wonder-blocks-styles` to match the global focus outline.
- 86e1901: Update close button position to account for the new IconButton margin changes
- 61f7837: Update dismiss button (CloseButton) to use `actionStyles.inverse` instead of the now deprecated `IconButton.light` variant"
- Updated dependencies [61f7837]
- Updated dependencies [86e1901]
- Updated dependencies [aace76a]
- Updated dependencies [3cacbe7]
- Updated dependencies [61f7837]
- Updated dependencies [4887c59]
    - @khanacademy/wonder-blocks-icon-button@7.0.0
    - @khanacademy/wonder-blocks-styles@0.2.0

## 7.1.4

### Patch Changes

- 1d7be37: Use pnpm catalog to pin dependency versions across packages
- Updated dependencies [999101f]
- Updated dependencies [1d7be37]
- Updated dependencies [999101f]
    - @khanacademy/wonder-blocks-icon-button@6.1.4
    - @khanacademy/wonder-blocks-breadcrumbs@3.1.4
    - @khanacademy/wonder-blocks-typography@3.1.3
    - @khanacademy/wonder-blocks-theming@3.2.1
    - @khanacademy/wonder-blocks-layout@3.1.4
    - @khanacademy/wonder-blocks-timing@7.0.2
    - @khanacademy/wonder-blocks-core@12.2.1
    - @khanacademy/wonder-blocks-tokens@5.1.1

## 7.1.3

### Patch Changes

- Updated dependencies [507cf2f]
    - @khanacademy/wonder-blocks-tokens@5.1.0
    - @khanacademy/wonder-blocks-breadcrumbs@3.1.3
    - @khanacademy/wonder-blocks-icon-button@6.1.3
    - @khanacademy/wonder-blocks-layout@3.1.3

## 7.1.2

### Patch Changes

- 5655b9f: Switch to use `focus.outer` semanticColor token
- 6d37702: Refactor Modal package to use semanticColors. Restructure theme contract.
- Updated dependencies [ed26d66]
- Updated dependencies [5655b9f]
- Updated dependencies [5655b9f]
- Updated dependencies [8f53293]
- Updated dependencies [6d37702]
- Updated dependencies [051f0f8]
- Updated dependencies [e1b78db]
- Updated dependencies [8f53293]
- Updated dependencies [051f0f8]
    - @khanacademy/wonder-blocks-core@12.2.0
    - @khanacademy/wonder-blocks-tokens@5.0.0
    - @khanacademy/wonder-blocks-icon-button@6.1.2
    - @khanacademy/wonder-blocks-theming@3.2.0
    - @khanacademy/wonder-blocks-breadcrumbs@3.1.2
    - @khanacademy/wonder-blocks-layout@3.1.2
    - @khanacademy/wonder-blocks-typography@3.1.2
    - @khanacademy/wonder-blocks-timing@7.0.1

## 7.1.1

### Patch Changes

- ee8d95a: Rollback rollup version from v4 to v2 to prevent an issue with CJS builds in unit tests
- Updated dependencies [ee8d95a]
    - @khanacademy/wonder-blocks-breadcrumbs@3.1.1
    - @khanacademy/wonder-blocks-core@12.1.1
    - @khanacademy/wonder-blocks-icon-button@6.1.1
    - @khanacademy/wonder-blocks-layout@3.1.1
    - @khanacademy/wonder-blocks-theming@3.1.1
    - @khanacademy/wonder-blocks-timing@7.0.1
    - @khanacademy/wonder-blocks-tokens@4.2.1
    - @khanacademy/wonder-blocks-typography@3.1.1

## 7.1.0

### Minor Changes

- f03298f: Tooling:

    - Switching to `pnpm`.
    - Upgrading `rollup` to v4 and `@babel/runtime` to match the current webapp version.

### Patch Changes

- bb2a026: pnpm: Switch to workspace protocol to handle dependency versions with changesets on monorepo setup"
- Updated dependencies [969864b]
- Updated dependencies [ae9b619]
- Updated dependencies [bb2a026]
- Updated dependencies [f03298f]
    - @khanacademy/wonder-blocks-breadcrumbs@3.1.0
    - @khanacademy/wonder-blocks-icon-button@6.1.0
    - @khanacademy/wonder-blocks-core@12.1.0
    - @khanacademy/wonder-blocks-timing@7.0.0
    - @khanacademy/wonder-blocks-typography@3.1.0
    - @khanacademy/wonder-blocks-layout@3.1.0
    - @khanacademy/wonder-blocks-theming@3.1.0
    - @khanacademy/wonder-blocks-tokens@4.2.0

## 7.0.7

### Patch Changes

- Updated dependencies [0199324d]
    - @khanacademy/wonder-blocks-core@12.0.0
    - @khanacademy/wonder-blocks-icon-button@6.0.9
    - @khanacademy/wonder-blocks-breadcrumbs@3.0.8
    - @khanacademy/wonder-blocks-layout@3.0.8
    - @khanacademy/wonder-blocks-typography@3.0.6

## 7.0.6

### Patch Changes

- Updated dependencies [c1f420ad]
    - @khanacademy/wonder-blocks-icon-button@6.0.8

## 7.0.5

### Patch Changes

- Updated dependencies [8cfaeab0]
- Updated dependencies [c162abb4]
    - @khanacademy/wonder-blocks-tokens@4.1.0
    - @khanacademy/wonder-blocks-breadcrumbs@3.0.7
    - @khanacademy/wonder-blocks-icon-button@6.0.7
    - @khanacademy/wonder-blocks-layout@3.0.7

## 7.0.4

### Patch Changes

- Updated dependencies [0de25cd8]
    - @khanacademy/wonder-blocks-tokens@4.0.0
    - @khanacademy/wonder-blocks-breadcrumbs@3.0.6
    - @khanacademy/wonder-blocks-icon-button@6.0.6
    - @khanacademy/wonder-blocks-layout@3.0.6

## 7.0.3

### Patch Changes

- Updated dependencies [7516b239]
    - @khanacademy/wonder-blocks-core@11.1.0
    - @khanacademy/wonder-blocks-breadcrumbs@3.0.5
    - @khanacademy/wonder-blocks-icon-button@6.0.5
    - @khanacademy/wonder-blocks-layout@3.0.5
    - @khanacademy/wonder-blocks-typography@3.0.5

## 7.0.2

### Patch Changes

- 11a0f5c6: No functional changes. Adding prepublishOnly script.
- Updated dependencies [11a0f5c6]
    - @khanacademy/wonder-blocks-breadcrumbs@3.0.4
    - @khanacademy/wonder-blocks-icon-button@6.0.4
    - @khanacademy/wonder-blocks-typography@3.0.4
    - @khanacademy/wonder-blocks-theming@3.0.1
    - @khanacademy/wonder-blocks-layout@3.0.4
    - @khanacademy/wonder-blocks-timing@6.0.1
    - @khanacademy/wonder-blocks-tokens@3.0.1
    - @khanacademy/wonder-blocks-core@11.0.1

## 7.0.1

### Patch Changes

- Updated dependencies [d23c9c5f]
    - @khanacademy/wonder-blocks-core@11.0.0
    - @khanacademy/wonder-blocks-breadcrumbs@3.0.3
    - @khanacademy/wonder-blocks-icon-button@6.0.3
    - @khanacademy/wonder-blocks-layout@3.0.3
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
    - @khanacademy/wonder-blocks-breadcrumbs@3.0.2
    - @khanacademy/wonder-blocks-icon-button@6.0.2
    - @khanacademy/wonder-blocks-layout@3.0.2
    - @khanacademy/wonder-blocks-typography@3.0.2

## 6.0.1

### Patch Changes

- 0955be7e: - ModalBackdrop: Change initial focus behavior. Focus on the dismiss button (X) by default.

    - CloseButton: Override `:focus` styles on the dismiss button to make it visually distinct when the focus is set programmatically.

- Updated dependencies [f4abd572]
- Updated dependencies [0955be7e]
    - @khanacademy/wonder-blocks-core@9.0.0
    - @khanacademy/wonder-blocks-icon-button@6.0.1
    - @khanacademy/wonder-blocks-breadcrumbs@3.0.1
    - @khanacademy/wonder-blocks-layout@3.0.1
    - @khanacademy/wonder-blocks-typography@3.0.1

## 6.0.0

### Major Changes

- e6abdd17: Upgrade to React 18

### Patch Changes

- Updated dependencies [e6abdd17]
    - @khanacademy/wonder-blocks-theming@3.0.0
    - @khanacademy/wonder-blocks-timing@6.0.0
    - @khanacademy/wonder-blocks-core@8.0.0
    - @khanacademy/wonder-blocks-breadcrumbs@3.0.0
    - @khanacademy/wonder-blocks-icon-button@6.0.0
    - @khanacademy/wonder-blocks-layout@3.0.0
    - @khanacademy/wonder-blocks-tokens@3.0.0
    - @khanacademy/wonder-blocks-typography@3.0.0

## 5.1.17

### Patch Changes

- b5cad0b1: Use h2 tag in modal header instead of h3

## 5.1.16

### Patch Changes

- @khanacademy/wonder-blocks-icon-button@5.6.2

## 5.1.15

### Patch Changes

- Updated dependencies [6999fd39]
    - @khanacademy/wonder-blocks-tokens@2.1.0
    - @khanacademy/wonder-blocks-breadcrumbs@2.2.8
    - @khanacademy/wonder-blocks-icon-button@5.6.1
    - @khanacademy/wonder-blocks-layout@2.2.2

## 5.1.14

### Patch Changes

- Updated dependencies [75da0046]
    - @khanacademy/wonder-blocks-icon-button@5.6.0

## 5.1.13

### Patch Changes

- Updated dependencies [3463bde3]
    - @khanacademy/wonder-blocks-icon-button@5.5.0

## 5.1.12

### Patch Changes

- 02a1b298: Make sure we don't package tsconfig and tsbuildinfo files
- Updated dependencies [02a1b298]
    - @khanacademy/wonder-blocks-breadcrumbs@2.2.7
    - @khanacademy/wonder-blocks-core@7.0.1
    - @khanacademy/wonder-blocks-icon-button@5.4.1
    - @khanacademy/wonder-blocks-layout@2.2.1
    - @khanacademy/wonder-blocks-theming@2.0.4
    - @khanacademy/wonder-blocks-timing@5.0.2
    - @khanacademy/wonder-blocks-tokens@2.0.1
    - @khanacademy/wonder-blocks-typography@2.1.16

## 5.1.11

### Patch Changes

- Updated dependencies [ea506e85]
    - @khanacademy/wonder-blocks-icon-button@5.4.0

## 5.1.10

### Patch Changes

- Updated dependencies [07f7f407]
    - @khanacademy/wonder-blocks-core@7.0.0
    - @khanacademy/wonder-blocks-layout@2.2.0
    - @khanacademy/wonder-blocks-breadcrumbs@2.2.6
    - @khanacademy/wonder-blocks-icon-button@5.3.5
    - @khanacademy/wonder-blocks-typography@2.1.15

## 5.1.9

### Patch Changes

- Updated dependencies [f17dc1ee]
- Updated dependencies [991eb43f]
    - @khanacademy/wonder-blocks-tokens@2.0.0
    - @khanacademy/wonder-blocks-breadcrumbs@2.2.5
    - @khanacademy/wonder-blocks-icon-button@5.3.4
    - @khanacademy/wonder-blocks-layout@2.1.3

## 5.1.8

### Patch Changes

- 559e82d5: Update to build tooling, generating smaller output
- Updated dependencies [559e82d5]
    - @khanacademy/wonder-blocks-breadcrumbs@2.2.4
    - @khanacademy/wonder-blocks-core@6.4.3
    - @khanacademy/wonder-blocks-icon-button@5.3.3
    - @khanacademy/wonder-blocks-layout@2.1.2
    - @khanacademy/wonder-blocks-theming@2.0.3
    - @khanacademy/wonder-blocks-timing@5.0.1
    - @khanacademy/wonder-blocks-tokens@1.3.1
    - @khanacademy/wonder-blocks-typography@2.1.14

## 5.1.7

### Patch Changes

- Updated dependencies [eab37b8b]
    - @khanacademy/wonder-blocks-core@6.4.2
    - @khanacademy/wonder-blocks-breadcrumbs@2.2.3
    - @khanacademy/wonder-blocks-icon-button@5.3.2
    - @khanacademy/wonder-blocks-layout@2.1.1
    - @khanacademy/wonder-blocks-typography@2.1.13

## 5.1.6

### Patch Changes

- @khanacademy/wonder-blocks-icon-button@5.3.1

## 5.1.5

### Patch Changes

- Updated dependencies [16e1635a]
    - @khanacademy/wonder-blocks-icon-button@5.3.0

## 5.1.4

### Patch Changes

- Updated dependencies [47a758b6]
    - @khanacademy/wonder-blocks-layout@2.1.0

## 5.1.3

### Patch Changes

- Updated dependencies [5dfac06e]
    - @khanacademy/wonder-blocks-core@6.4.1
    - @khanacademy/wonder-blocks-breadcrumbs@2.2.2
    - @khanacademy/wonder-blocks-icon-button@5.2.2
    - @khanacademy/wonder-blocks-layout@2.0.33
    - @khanacademy/wonder-blocks-typography@2.1.12

## 5.1.2

### Patch Changes

- Updated dependencies [f72f7dd4]
    - @khanacademy/wonder-blocks-timing@5.0.0

## 5.1.1

### Patch Changes

- Updated dependencies [9bfeead9]
    - @khanacademy/wonder-blocks-tokens@1.3.0
    - @khanacademy/wonder-blocks-breadcrumbs@2.2.1
    - @khanacademy/wonder-blocks-icon-button@5.2.1
    - @khanacademy/wonder-blocks-layout@2.0.32

## 5.1.0

### Minor Changes

- 58075352: Change testId to render the default Testing Library HTML attribute: data-testid (was data-test-id)

### Patch Changes

- Updated dependencies [58075352]
    - @khanacademy/wonder-blocks-breadcrumbs@2.2.0
    - @khanacademy/wonder-blocks-icon-button@5.2.0
    - @khanacademy/wonder-blocks-core@6.4.0
    - @khanacademy/wonder-blocks-layout@2.0.31
    - @khanacademy/wonder-blocks-typography@2.1.11

## 5.0.0

### Major Changes

- 1b741a83: Makes optional `aria-labelledby` prop required

## 4.2.8

### Patch Changes

- Updated dependencies [874081aa]
- Updated dependencies [874081aa]
- Updated dependencies [a9bf603a]
    - @khanacademy/wonder-blocks-theming@2.0.2
    - @khanacademy/wonder-blocks-tokens@1.2.0
    - @khanacademy/wonder-blocks-icon-button@5.1.14
    - @khanacademy/wonder-blocks-breadcrumbs@2.1.14
    - @khanacademy/wonder-blocks-layout@2.0.30

## 4.2.7

### Patch Changes

- Updated dependencies [c39bfd29]
    - @khanacademy/wonder-blocks-layout@2.0.29

## 4.2.6

### Patch Changes

- @khanacademy/wonder-blocks-icon-button@5.1.13

## 4.2.5

### Patch Changes

- Updated dependencies [4cfb4977]
    - @khanacademy/wonder-blocks-tokens@1.1.0
    - @khanacademy/wonder-blocks-breadcrumbs@2.1.13
    - @khanacademy/wonder-blocks-icon-button@5.1.12
    - @khanacademy/wonder-blocks-layout@2.0.28

## 4.2.4

### Patch Changes

- @khanacademy/wonder-blocks-icon-button@5.1.11

## 4.2.3

### Patch Changes

- Updated dependencies [e83f8991]
- Updated dependencies [e83f8991]
    - @khanacademy/wonder-blocks-tokens@1.0.0
    - @khanacademy/wonder-blocks-theming@2.0.1
    - @khanacademy/wonder-blocks-breadcrumbs@2.1.12
    - @khanacademy/wonder-blocks-icon-button@5.1.10
    - @khanacademy/wonder-blocks-layout@2.0.27

## 4.2.2

### Patch Changes

- 60aba5b8: Update internal spacing references (from wb-spacing to wb-tokens)
- 7cd7f6cc: Replace theming.tokens with wb-tokens and update callsites to use the new export
- 7c51f377: Migrate wb-color imports to use tokens.color
- Updated dependencies [7cd7f6cc]
- Updated dependencies [60aba5b8]
- Updated dependencies [7cd7f6cc]
- Updated dependencies [7c51f377]
- Updated dependencies [7cd7f6cc]
    - @khanacademy/wonder-blocks-theming@2.0.0
    - @khanacademy/wonder-blocks-breadcrumbs@2.1.11
    - @khanacademy/wonder-blocks-layout@2.0.26
    - @khanacademy/wonder-blocks-tokens@0.2.0
    - @khanacademy/wonder-blocks-icon-button@5.1.9

## 4.2.1

### Patch Changes

- Updated dependencies [80592e75]
    - @khanacademy/wonder-blocks-theming@1.3.0
    - @khanacademy/wonder-blocks-icon-button@5.1.8

## 4.2.0

### Minor Changes

- b7bae8f2: Add theming support to ModalPanel
- 09c61d25: Add theming support to ModalHeader and ModalFooter

## 4.1.0

### Minor Changes

- 1b21747a: Added theming support to ModalDialog, removed MediaLayout in favor of media queries

## 4.0.39

### Patch Changes

- Updated dependencies [6df21f71]
    - @khanacademy/wonder-blocks-core@6.3.1
    - @khanacademy/wonder-blocks-icon-button@5.1.7
    - @khanacademy/wonder-blocks-breadcrumbs@2.1.10
    - @khanacademy/wonder-blocks-layout@2.0.25
    - @khanacademy/wonder-blocks-typography@2.1.10

## 4.0.38

### Patch Changes

- Updated dependencies [9092363d]
    - @khanacademy/wonder-blocks-icon-button@5.1.6

## 4.0.37

### Patch Changes

- @khanacademy/wonder-blocks-icon-button@5.1.5

## 4.0.36

### Patch Changes

- @khanacademy/wonder-blocks-icon-button@5.1.4

## 4.0.35

### Patch Changes

- @khanacademy/wonder-blocks-icon-button@5.1.3

## 4.0.34

### Patch Changes

- @khanacademy/wonder-blocks-icon-button@5.1.2

## 4.0.33

### Patch Changes

- @khanacademy/wonder-blocks-icon-button@5.1.1

## 4.0.32

### Patch Changes

- Updated dependencies [ae97aeb6]
- Updated dependencies [22ccc5a9]
- Updated dependencies [0d875501]
    - @khanacademy/wonder-blocks-icon-button@5.1.0

## 4.0.31

### Patch Changes

- Updated dependencies [7055ca94]
    - @khanacademy/wonder-blocks-core@6.3.0
    - @khanacademy/wonder-blocks-breadcrumbs@2.1.9
    - @khanacademy/wonder-blocks-icon-button@5.0.1
    - @khanacademy/wonder-blocks-layout@2.0.24
    - @khanacademy/wonder-blocks-typography@2.1.9

## 4.0.30

### Patch Changes

- cc6b1950: Switch internal `IconButton` instances to use phosphor.
- Updated dependencies [b6fbd635]
- Updated dependencies [cc6b1950]
    - @khanacademy/wonder-blocks-layout@2.0.23
    - @khanacademy/wonder-blocks-icon-button@5.0.0

## 4.0.29

### Patch Changes

- Updated dependencies [ea0e7c02]
    - @khanacademy/wonder-blocks-icon@2.2.0
    - @khanacademy/wonder-blocks-icon-button@4.2.2

## 4.0.28

### Patch Changes

- Updated dependencies [48d3c7e9]
    - @khanacademy/wonder-blocks-color@3.0.0
    - @khanacademy/wonder-blocks-icon-button@4.2.1

## 4.0.27

### Patch Changes

- Updated dependencies [fb704043]
    - @khanacademy/wonder-blocks-icon-button@4.2.0

## 4.0.26

### Patch Changes

- Updated dependencies [695f2567]
    - @khanacademy/wonder-blocks-timing@4.0.2

## 4.0.25

### Patch Changes

- Updated dependencies [4b97b9a2]
    - @khanacademy/wonder-blocks-core@6.2.0
    - @khanacademy/wonder-blocks-breadcrumbs@2.1.8
    - @khanacademy/wonder-blocks-icon@2.1.6
    - @khanacademy/wonder-blocks-icon-button@4.1.9
    - @khanacademy/wonder-blocks-layout@2.0.22
    - @khanacademy/wonder-blocks-typography@2.1.8

## 4.0.24

### Patch Changes

- Updated dependencies [2871f0a9]
    - @khanacademy/wonder-blocks-core@6.1.1
    - @khanacademy/wonder-blocks-breadcrumbs@2.1.7
    - @khanacademy/wonder-blocks-icon@2.1.5
    - @khanacademy/wonder-blocks-icon-button@4.1.8
    - @khanacademy/wonder-blocks-layout@2.0.21
    - @khanacademy/wonder-blocks-typography@2.1.7

## 4.0.23

### Patch Changes

- Updated dependencies [efb59c29]
- Updated dependencies [8bc40ed2]
    - @khanacademy/wonder-blocks-core@6.1.0
    - @khanacademy/wonder-blocks-breadcrumbs@2.1.6
    - @khanacademy/wonder-blocks-icon@2.1.4
    - @khanacademy/wonder-blocks-icon-button@4.1.7
    - @khanacademy/wonder-blocks-layout@2.0.20
    - @khanacademy/wonder-blocks-typography@2.1.6

## 4.0.22

### Patch Changes

- Updated dependencies [f19da46e]
    - @khanacademy/wonder-blocks-core@6.0.2
    - @khanacademy/wonder-blocks-breadcrumbs@2.1.5
    - @khanacademy/wonder-blocks-icon@2.1.3
    - @khanacademy/wonder-blocks-icon-button@4.1.6
    - @khanacademy/wonder-blocks-layout@2.0.19
    - @khanacademy/wonder-blocks-typography@2.1.5

## 4.0.21

### Patch Changes

- Updated dependencies [1920feb8]
    - @khanacademy/wonder-blocks-core@6.0.1
    - @khanacademy/wonder-blocks-icon-button@4.1.5
    - @khanacademy/wonder-blocks-breadcrumbs@2.1.4
    - @khanacademy/wonder-blocks-icon@2.1.2
    - @khanacademy/wonder-blocks-layout@2.0.18
    - @khanacademy/wonder-blocks-typography@2.1.4

## 4.0.20

### Patch Changes

- @khanacademy/wonder-blocks-icon-button@4.1.4

## 4.0.19

### Patch Changes

- 674a1e5c: We're no longer building flow types
- Updated dependencies [674a1e5c]
- Updated dependencies [674a1e5c]
    - @khanacademy/wonder-blocks-core@6.0.0
    - @khanacademy/wonder-blocks-icon-button@4.1.3
    - @khanacademy/wonder-blocks-breadcrumbs@2.1.3
    - @khanacademy/wonder-blocks-icon@2.1.1
    - @khanacademy/wonder-blocks-layout@2.0.17
    - @khanacademy/wonder-blocks-typography@2.1.3

## 4.0.18

### Patch Changes

- Updated dependencies [ec6a33a4]
- Updated dependencies [1344436f]
    - @khanacademy/wonder-blocks-icon@2.1.0
    - @khanacademy/wonder-blocks-core@5.4.0
    - @khanacademy/wonder-blocks-icon-button@4.1.2
    - @khanacademy/wonder-blocks-breadcrumbs@2.1.2
    - @khanacademy/wonder-blocks-layout@2.0.16
    - @khanacademy/wonder-blocks-typography@2.1.2

## 4.0.17

### Patch Changes

- Updated dependencies [9f3752d4]
    - @khanacademy/wonder-blocks-breadcrumbs@2.1.1
    - @khanacademy/wonder-blocks-icon-button@4.1.1
    - @khanacademy/wonder-blocks-typography@2.1.1
    - @khanacademy/wonder-blocks-core@5.3.1
    - @khanacademy/wonder-blocks-icon@2.0.15
    - @khanacademy/wonder-blocks-layout@2.0.15

## 4.0.16

### Patch Changes

- Updated dependencies [c0b558f9]
- Updated dependencies [0423a440]
- Updated dependencies [c37b99aa]
- Updated dependencies [afd5a801]
- Updated dependencies [0992ff2b]
- Updated dependencies [13c48aa0]
- Updated dependencies [cade62f3]
- Updated dependencies [c4cef3e6]
- Updated dependencies [9800fbf7]
- Updated dependencies [4c900085]
    - @khanacademy/wonder-blocks-breadcrumbs@2.1.0
    - @khanacademy/wonder-blocks-typography@2.1.0
    - @khanacademy/wonder-blocks-core@5.3.0
    - @khanacademy/wonder-blocks-icon-button@4.1.0
    - @khanacademy/wonder-blocks-icon@2.0.14
    - @khanacademy/wonder-blocks-layout@2.0.14

## 4.0.15

### Patch Changes

- @khanacademy/wonder-blocks-icon-button@4.0.14

## 4.0.14

### Patch Changes

- Updated dependencies [d4c412b5]
    - @khanacademy/wonder-blocks-core@5.2.3
    - @khanacademy/wonder-blocks-breadcrumbs@2.0.13
    - @khanacademy/wonder-blocks-icon@2.0.13
    - @khanacademy/wonder-blocks-icon-button@4.0.13
    - @khanacademy/wonder-blocks-layout@2.0.13
    - @khanacademy/wonder-blocks-typography@2.0.13

## 4.0.13

### Patch Changes

- Updated dependencies [64a188e3]
    - @khanacademy/wonder-blocks-core@5.2.2
    - @khanacademy/wonder-blocks-breadcrumbs@2.0.12
    - @khanacademy/wonder-blocks-icon@2.0.12
    - @khanacademy/wonder-blocks-icon-button@4.0.12
    - @khanacademy/wonder-blocks-layout@2.0.12
    - @khanacademy/wonder-blocks-typography@2.0.12

## 4.0.12

### Patch Changes

- 5a1ea891: Make sure that React contexts are named
- df9a10aa: Update state and props to be readonly in components using getDerivedStateFromProps()
- Updated dependencies [5a1ea891]
- Updated dependencies [df9a10aa]
    - @khanacademy/wonder-blocks-layout@2.0.11
    - @khanacademy/wonder-blocks-core@5.2.1
    - @khanacademy/wonder-blocks-timing@4.0.1
    - @khanacademy/wonder-blocks-breadcrumbs@2.0.11
    - @khanacademy/wonder-blocks-icon@2.0.11
    - @khanacademy/wonder-blocks-icon-button@4.0.11
    - @khanacademy/wonder-blocks-typography@2.0.11

## 4.0.11

### Patch Changes

- fa70c895: Remove all TypeScript error suppressions on JSX attributes
- Updated dependencies [fa70c895]
- Updated dependencies [19ab0408]
- Updated dependencies [fa70c895]
    - @khanacademy/wonder-blocks-core@5.2.0
    - @khanacademy/wonder-blocks-breadcrumbs@2.0.10
    - @khanacademy/wonder-blocks-icon@2.0.10
    - @khanacademy/wonder-blocks-icon-button@4.0.10
    - @khanacademy/wonder-blocks-layout@2.0.10
    - @khanacademy/wonder-blocks-typography@2.0.10

## 4.0.10

### Patch Changes

- Updated dependencies [0c2607e6]
    - @khanacademy/wonder-blocks-timing@4.0.0

## 4.0.9

### Patch Changes

- a6164ed0: Don't use React.FC<> for functional components
- Updated dependencies [3c400719]
- Updated dependencies [a6164ed0]
    - @khanacademy/wonder-blocks-core@5.1.0
    - @khanacademy/wonder-blocks-timing@3.0.3
    - @khanacademy/wonder-blocks-breadcrumbs@2.0.9
    - @khanacademy/wonder-blocks-icon@2.0.9
    - @khanacademy/wonder-blocks-icon-button@4.0.9
    - @khanacademy/wonder-blocks-layout@2.0.9
    - @khanacademy/wonder-blocks-typography@2.0.9

## 4.0.8

### Patch Changes

- @khanacademy/wonder-blocks-breadcrumbs@2.0.8
- @khanacademy/wonder-blocks-icon@2.0.8
- @khanacademy/wonder-blocks-icon-button@4.0.8
- @khanacademy/wonder-blocks-layout@2.0.8
- @khanacademy/wonder-blocks-typography@2.0.8

## 4.0.7

### Patch Changes

- @khanacademy/wonder-blocks-breadcrumbs@2.0.7
- @khanacademy/wonder-blocks-icon@2.0.7
- @khanacademy/wonder-blocks-icon-button@4.0.7
- @khanacademy/wonder-blocks-layout@2.0.7
- @khanacademy/wonder-blocks-typography@2.0.7

## 4.0.6

### Patch Changes

- c20f48f3: Don't transpile classes when building bundles
- Updated dependencies [c20f48f3]
    - @khanacademy/wonder-blocks-breadcrumbs@2.0.6
    - @khanacademy/wonder-blocks-core@5.0.4
    - @khanacademy/wonder-blocks-icon@2.0.6
    - @khanacademy/wonder-blocks-icon-button@4.0.6
    - @khanacademy/wonder-blocks-layout@2.0.6
    - @khanacademy/wonder-blocks-timing@3.0.2
    - @khanacademy/wonder-blocks-typography@2.0.6

## 4.0.5

### Patch Changes

- @khanacademy/wonder-blocks-breadcrumbs@2.0.5
- @khanacademy/wonder-blocks-icon@2.0.5
- @khanacademy/wonder-blocks-icon-button@4.0.5
- @khanacademy/wonder-blocks-layout@2.0.5
- @khanacademy/wonder-blocks-typography@2.0.5

## 4.0.4

### Patch Changes

- @khanacademy/wonder-blocks-breadcrumbs@2.0.4
- @khanacademy/wonder-blocks-icon@2.0.4
- @khanacademy/wonder-blocks-icon-button@4.0.4
- @khanacademy/wonder-blocks-layout@2.0.4
- @khanacademy/wonder-blocks-typography@2.0.4

## 4.0.3

### Patch Changes

- Updated dependencies [b281e2eb]
    - @khanacademy/wonder-blocks-core@5.0.3
    - @khanacademy/wonder-blocks-breadcrumbs@2.0.3
    - @khanacademy/wonder-blocks-icon@2.0.3
    - @khanacademy/wonder-blocks-icon-button@4.0.3
    - @khanacademy/wonder-blocks-layout@2.0.3
    - @khanacademy/wonder-blocks-typography@2.0.3

## 4.0.2

### Patch Changes

- Updated dependencies [21ce20c7]
    - @khanacademy/wonder-blocks-core@5.0.2
    - @khanacademy/wonder-blocks-breadcrumbs@2.0.2
    - @khanacademy/wonder-blocks-icon@2.0.2
    - @khanacademy/wonder-blocks-icon-button@4.0.2
    - @khanacademy/wonder-blocks-layout@2.0.2
    - @khanacademy/wonder-blocks-typography@2.0.2

## 4.0.1

### Patch Changes

- ccb6fe00: Miscellaneous TS type fixes
- d4c2b18c: Fix a variety of issues with Flow types generated by flowgen
- Updated dependencies [ccb6fe00]
- Updated dependencies [d4c2b18c]
    - @khanacademy/wonder-blocks-breadcrumbs@2.0.1
    - @khanacademy/wonder-blocks-core@5.0.1
    - @khanacademy/wonder-blocks-icon@2.0.1
    - @khanacademy/wonder-blocks-icon-button@4.0.1
    - @khanacademy/wonder-blocks-layout@2.0.1
    - @khanacademy/wonder-blocks-timing@3.0.1
    - @khanacademy/wonder-blocks-typography@2.0.1
    - @khanacademy/wonder-blocks-color@2.0.1
    - @khanacademy/wonder-blocks-spacing@4.0.1

## 4.0.0

### Major Changes

- 1ca4d7e3: Fix minor issue with generate Flow types (this is a major bump b/c I forgot to do one after doing the TS conversion)

### Patch Changes

- Updated dependencies [ef661acf]
- Updated dependencies [1ca4d7e3]
    - @khanacademy/wonder-blocks-timing@3.0.0
    - @khanacademy/wonder-blocks-breadcrumbs@2.0.0
    - @khanacademy/wonder-blocks-color@2.0.0
    - @khanacademy/wonder-blocks-core@5.0.0
    - @khanacademy/wonder-blocks-icon@2.0.0
    - @khanacademy/wonder-blocks-icon-button@4.0.0
    - @khanacademy/wonder-blocks-layout@2.0.0
    - @khanacademy/wonder-blocks-spacing@4.0.0
    - @khanacademy/wonder-blocks-typography@2.0.0

## 3.0.10

### Patch Changes

- b5ba5568: Ensure that flow lib defs use React.ElementConfig<> isntead of JSX.LibraryManagedAttributes<>
- Updated dependencies [b5ba5568]
    - @khanacademy/wonder-blocks-breadcrumbs@1.0.41
    - @khanacademy/wonder-blocks-color@1.2.3
    - @khanacademy/wonder-blocks-core@4.9.1
    - @khanacademy/wonder-blocks-icon@1.2.40
    - @khanacademy/wonder-blocks-icon-button@3.4.24
    - @khanacademy/wonder-blocks-layout@1.4.19
    - @khanacademy/wonder-blocks-spacing@3.0.7
    - @khanacademy/wonder-blocks-timing@2.1.3
    - @khanacademy/wonder-blocks-typography@1.1.41

## 3.0.9

### Patch Changes

- Updated dependencies [779b031d]
    - @khanacademy/wonder-blocks-core@4.9.0
    - @khanacademy/wonder-blocks-breadcrumbs@1.0.40
    - @khanacademy/wonder-blocks-icon@1.2.39
    - @khanacademy/wonder-blocks-icon-button@3.4.23
    - @khanacademy/wonder-blocks-layout@1.4.18
    - @khanacademy/wonder-blocks-typography@1.1.40

## 3.0.8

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
    - @khanacademy/wonder-blocks-breadcrumbs@1.0.39
    - @khanacademy/wonder-blocks-color@1.2.2
    - @khanacademy/wonder-blocks-core@4.8.0
    - @khanacademy/wonder-blocks-icon@1.2.38
    - @khanacademy/wonder-blocks-icon-button@3.4.22
    - @khanacademy/wonder-blocks-layout@1.4.17
    - @khanacademy/wonder-blocks-spacing@3.0.6
    - @khanacademy/wonder-blocks-timing@2.1.2
    - @khanacademy/wonder-blocks-typography@1.1.39

## 3.0.7

### Patch Changes

- 91cb727c: Remove file extensions from imports
- 91cb727c: Merge disjoint prop types since the codemod doesn't handle these properly.
- Updated dependencies [91cb727c]
- Updated dependencies [91cb727c]
- Updated dependencies [91cb727c]
    - @khanacademy/wonder-blocks-icon@1.2.37
    - @khanacademy/wonder-blocks-breadcrumbs@1.0.38
    - @khanacademy/wonder-blocks-color@1.2.1
    - @khanacademy/wonder-blocks-core@4.7.0
    - @khanacademy/wonder-blocks-icon-button@3.4.21
    - @khanacademy/wonder-blocks-layout@1.4.16
    - @khanacademy/wonder-blocks-timing@2.1.1
    - @khanacademy/wonder-blocks-typography@1.1.38

## 3.0.6

### Patch Changes

- Updated dependencies [1a5624d4]
    - @khanacademy/wonder-blocks-icon@1.2.36
    - @khanacademy/wonder-blocks-icon-button@3.4.20

## 3.0.5

### Patch Changes

- 496119f2: Cleanup WB interdependencies
- Updated dependencies [496119f2]
    - @khanacademy/wonder-blocks-breadcrumbs@1.0.37
    - @khanacademy/wonder-blocks-core@4.6.2
    - @khanacademy/wonder-blocks-icon@1.2.35
    - @khanacademy/wonder-blocks-icon-button@3.4.19
    - @khanacademy/wonder-blocks-layout@1.4.15
    - @khanacademy/wonder-blocks-typography@1.1.37

## 3.0.4

### Patch Changes

- @khanacademy/wonder-blocks-breadcrumbs@1.0.36
- @khanacademy/wonder-blocks-core@4.6.1
- @khanacademy/wonder-blocks-icon@1.2.34
- @khanacademy/wonder-blocks-icon-button@3.4.18
- @khanacademy/wonder-blocks-layout@1.4.14
- @khanacademy/wonder-blocks-typography@1.1.36

## 3.0.3

### Patch Changes

- Updated dependencies [b561425a]
- Updated dependencies [a566e232]
- Updated dependencies [d2b21a6e]
    - @khanacademy/wonder-blocks-core@4.6.0
    - @khanacademy/wonder-blocks-breadcrumbs@1.0.35
    - @khanacademy/wonder-blocks-icon@1.2.33
    - @khanacademy/wonder-blocks-icon-button@3.4.17
    - @khanacademy/wonder-blocks-layout@1.4.13
    - @khanacademy/wonder-blocks-typography@1.1.35

## 3.0.2

### Patch Changes

- @khanacademy/wonder-blocks-icon-button@3.4.16

## 3.0.1

### Patch Changes

- Updated dependencies [ceb111df]
    - @khanacademy/wonder-blocks-icon-button@3.4.15

## 3.0.0

### Major Changes

- 13cdc7fe: Handle `aria-describedby` in `OnePaneDialog`, and remove unused aria props from Flow types

## 2.3.11

### Patch Changes

- f3bcc1a9: Remove wonder-blocks-toolbar dependency as it is not used anymore

## 2.3.10

### Patch Changes

- Updated dependencies [175a2dd2]
    - @khanacademy/wonder-blocks-core@4.5.0
    - @khanacademy/wonder-blocks-breadcrumbs@1.0.34
    - @khanacademy/wonder-blocks-icon@1.2.32
    - @khanacademy/wonder-blocks-icon-button@3.4.14
    - @khanacademy/wonder-blocks-layout@1.4.12
    - @khanacademy/wonder-blocks-toolbar@2.1.35
    - @khanacademy/wonder-blocks-typography@1.1.34

## 2.3.9

### Patch Changes

- @khanacademy/wonder-blocks-icon-button@3.4.13

## 2.3.8

### Patch Changes

- Updated dependencies [3bae2aba]
    - @khanacademy/wonder-blocks-icon@1.2.31
    - @khanacademy/wonder-blocks-icon-button@3.4.12

## 2.3.7

### Patch Changes

- Updated dependencies [6ee20af9]
    - @khanacademy/wonder-blocks-core@4.4.0
    - @khanacademy/wonder-blocks-breadcrumbs@1.0.33
    - @khanacademy/wonder-blocks-icon@1.2.30
    - @khanacademy/wonder-blocks-icon-button@3.4.11
    - @khanacademy/wonder-blocks-layout@1.4.11
    - @khanacademy/wonder-blocks-toolbar@2.1.34
    - @khanacademy/wonder-blocks-typography@1.1.33

## 2.3.6

### Patch Changes

- 2546b126: Fix the focus trap navigation to be able to work properly in all scenarios

## 2.3.5

### Patch Changes

- Updated dependencies [34c7aacb]
    - @khanacademy/wonder-blocks-color@1.2.0
    - @khanacademy/wonder-blocks-breadcrumbs@1.0.32
    - @khanacademy/wonder-blocks-icon-button@3.4.10
    - @khanacademy/wonder-blocks-toolbar@2.1.33

## 2.3.4

### Patch Changes

- @khanacademy/wonder-blocks-icon-button@3.4.9

## 2.3.3

### Patch Changes

- Updated dependencies [83486dba]
    - @khanacademy/wonder-blocks-icon@1.2.29
    - @khanacademy/wonder-blocks-icon-button@3.4.8

## 2.3.2

### Patch Changes

- Updated dependencies [5f4a4297]
- Updated dependencies [2b96fd59]
    - @khanacademy/wonder-blocks-core@4.3.2
    - @khanacademy/wonder-blocks-breadcrumbs@1.0.31
    - @khanacademy/wonder-blocks-icon@1.2.28
    - @khanacademy/wonder-blocks-icon-button@3.4.7
    - @khanacademy/wonder-blocks-layout@1.4.10
    - @khanacademy/wonder-blocks-toolbar@2.1.32
    - @khanacademy/wonder-blocks-typography@1.1.32

## 2.3.1

### Patch Changes

- @khanacademy/wonder-blocks-breadcrumbs@1.0.30
- @khanacademy/wonder-blocks-core@4.3.1
- @khanacademy/wonder-blocks-icon@1.2.27
- @khanacademy/wonder-blocks-icon-button@3.4.6
- @khanacademy/wonder-blocks-layout@1.4.9
- @khanacademy/wonder-blocks-toolbar@2.1.31
- @khanacademy/wonder-blocks-typography@1.1.31

## 2.3.0

### Minor Changes

- 7eaf74bd: Added `closedFocusId` prop so users can specify the element to receive focus after the modal is closed

## 2.2.3

### Patch Changes

- Updated dependencies [246a921d]
    - @khanacademy/wonder-blocks-core@4.3.0
    - @khanacademy/wonder-blocks-breadcrumbs@1.0.29
    - @khanacademy/wonder-blocks-icon@1.2.26
    - @khanacademy/wonder-blocks-icon-button@3.4.5
    - @khanacademy/wonder-blocks-layout@1.4.8
    - @khanacademy/wonder-blocks-toolbar@2.1.30
    - @khanacademy/wonder-blocks-typography@1.1.30

## 2.2.2

### Patch Changes

- @khanacademy/wonder-blocks-icon-button@3.4.4

## 2.2.1

### Patch Changes

- @khanacademy/wonder-blocks-breadcrumbs@1.0.28
- @khanacademy/wonder-blocks-core@4.2.1
- @khanacademy/wonder-blocks-icon@1.2.25
- @khanacademy/wonder-blocks-icon-button@3.4.3
- @khanacademy/wonder-blocks-layout@1.4.7
- @khanacademy/wonder-blocks-toolbar@2.1.29
- @khanacademy/wonder-blocks-typography@1.1.29

## 2.2.0

### Minor Changes

- e7bbf149: Modals will no longer close when a user presses in the panel, drags, and releases the mouse in backdrop and vice versa.

### Patch Changes

- @khanacademy/wonder-blocks-icon-button@3.4.2
