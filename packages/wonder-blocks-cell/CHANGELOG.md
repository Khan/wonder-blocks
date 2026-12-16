# @khanacademy/wonder-blocks-cell

## 7.0.2

### Patch Changes

- Updated dependencies [8b6afd4]
    - @khanacademy/wonder-blocks-clickable@9.0.2
    - @khanacademy/wonder-blocks-core@13.1.1
    - @khanacademy/wonder-blocks-typography@6.0.2

## 7.0.1

### Patch Changes

- e3d0f64: Pass the `FloatingReferenceAttributeName` attribute along, so these components can be the anchor of a `Tooltip`:

    - `Switch`, `Checkbox`, `Radio` and `Choice` apply it to their root element (their ref keeps pointing at the inner `<input>`), so the tooltip covers the whole control.
    - `DetailCell`, `CompactCell` and `ActionItem` apply it to their root element.
    - `ModalLauncher` passes it to the opener rendered by `children`.

- Updated dependencies [107031d]
- Updated dependencies [d06a5e6]
    - @khanacademy/wonder-blocks-core@13.1.0
    - @khanacademy/wonder-blocks-tokens@18.4.0
    - @khanacademy/wonder-blocks-clickable@9.0.1
    - @khanacademy/wonder-blocks-typography@6.0.1
    - @khanacademy/wonder-blocks-styles@1.0.1

## 7.0.0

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

- 26cbb7b: Migrate `CompactCell` and `DetailCell` from Aphrodite to CSS Modules (WB-2330,
  CSS Modules Phase 5 / Wave B). The public component API is unchanged — same
  props, same DOM structure, and the same `style` / `styles` / `contentStyle`
  overrides — so this is an internal styling refactor.

    - `cell-core.module.css`, `common.module.css` and `detail-cell.module.css`
      replace the three Aphrodite stylesheets. They reference the same `--wb-*`
      token variables the Aphrodite code read from, so theming (default /
      thunderblocks / syl-dark) is unchanged.
    - Aphrodite merged the `style` array into a single generated class, so
      precedence came from array order rather than specificity. The rules are
      declared in that same order to reproduce it: `wrapper` → `detail` → `active`
      → `clickable` → `disabled`, and `accessory` → `accessoryLeft` /
      `accessoryRight` → `accessoryDisabled` → `accessoryActive`. `DetailCell`'s
      wrapper padding is defined in `cell-core.module.css` (not
      `detail-cell.module.css`) specifically so it is guaranteed to be emitted
      after `.wrapper`, which sets the same properties at the same specificity.
    - The subtitle's per-theme font override and the title's `line-height` override
      stay as React inline styles rather than becoming CSS Module classes.
      `BodyText`'s own module sets `font-size` / `line-height` on its variant
      classes, so as classes these overrides would compete at equal specificity
      across two packages and the winner would depend on stylesheet emission order.
    - `width` / `height` become `inline-size` / `block-size` on the wrapper, the
      horizontal rule and the two indicator bars. These are equivalent in every
      writing mode Khan Academy ships (RTL locales are still `horizontal-tb`), and
      the surrounding declarations were already logical (`inset-inline-start`,
      `min-block-size`, `padding-block`). Two `inset-block-start` /
      `inset-block-end` pairs also collapse to `inset-block`.
    - **One deliberate behavior change.** Aphrodite applied `accessoryActive` after
      the consumer's `styles.rightAccessory`, so on an _active_ cell the built-in
      active colour beat a consumer-supplied `color`. That ordering was
      inconsistent with every other slot in the component, where custom styles come
      last. Consumer overrides now win there too. This only affects a consumer that
      passes an Aphrodite stylesheet with a `color` to `styles.rightAccessory` on an
      active cell — a plain style object already won before, since it became an
      inline style.
    - The package now ships its bundled stylesheet at `dist/index.css`, imported
      automatically as a side-effect of the JS entry. Standard webpack / Vite /
      Next.js setups pick this up with no changes; SSR consumers that can't process
      CSS imports may need a CSS loader / mock in their build.
    - Note for consumers who override Cell styles: Aphrodite emitted these rules
      unlayered, whereas the CSS Modules build emits them in `@layer shared`.
      Unlayered consumer CSS now wins over Cell's own styles regardless of
      specificity, so overrides that previously needed `!important` may no longer,
      and stylesheets that were previously losing to Cell may now start taking
      effect. Overrides passed through the `style` / `styles` / `contentStyle` props
      are unaffected — those still route through Aphrodite and continue to win.

- f52e4cd: Add `"sideEffects": ["**/*.css"]` and a conditional `./css` export for the component stylesheet (`import` → `dist/es/index.css`, `require` → `dist/index.css`) to the package.json. List the `types` condition first in the `.` export.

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
- Updated dependencies [126a604]
- Updated dependencies [9652f57]
- Updated dependencies [aa5a8e1]
- Updated dependencies [f52e4cd]
- Updated dependencies [b66b7b7]
- Updated dependencies [dbb8f0f]
- Updated dependencies [ea22448]
- Updated dependencies [ad52f4b]
- Updated dependencies [9c09ca7]
- Updated dependencies [a1002be]
- Updated dependencies [e4f0a12]
- Updated dependencies [415b002]
    - @khanacademy/wonder-blocks-tokens@18.3.0
    - @khanacademy/wonder-blocks-core@13.0.0
    - @khanacademy/wonder-blocks-clickable@9.0.0
    - @khanacademy/wonder-blocks-typography@6.0.0
    - @khanacademy/wonder-blocks-styles@1.0.0

## 6.4.2

### Patch Changes

- Updated dependencies [d4df210]
    - @khanacademy/wonder-blocks-tokens@18.2.1
    - @khanacademy/wonder-blocks-clickable@8.3.4
    - @khanacademy/wonder-blocks-styles@0.4.3
    - @khanacademy/wonder-blocks-typography@5.0.8

## 6.4.1

### Patch Changes

- Updated dependencies [6f254fe]
    - @khanacademy/wonder-blocks-tokens@18.2.0
    - @khanacademy/wonder-blocks-clickable@8.3.3
    - @khanacademy/wonder-blocks-styles@0.4.2
    - @khanacademy/wonder-blocks-typography@5.0.7

## 6.4.0

### Minor Changes

- 4e011ea: `DetailCell` and `CompactCell` now forward their `ref` to the root DOM element: the `<button>` (with `onClick`) or `<a>` (with `href`) when the cell is pressable, otherwise the wrapping `<div>`.

## 6.3.0

### Minor Changes

- 3652e16: Add `aria-haspopup` to `CompactCell` and `DetailCell`, for a pressable cell that opens a popup such as a dialog.

## 6.2.15

### Patch Changes

- Updated dependencies [cbdc909]
    - @khanacademy/wonder-blocks-tokens@18.1.0
    - @khanacademy/wonder-blocks-clickable@8.3.2
    - @khanacademy/wonder-blocks-styles@0.4.1
    - @khanacademy/wonder-blocks-typography@5.0.6

## 6.2.14

### Patch Changes

- Updated dependencies [66bae92]
    - @khanacademy/wonder-blocks-styles@0.4.0
    - @khanacademy/wonder-blocks-clickable@8.3.1

## 6.2.13

### Patch Changes

- 8ac496e: `Clickable` and `Link` now guarantee a minimum 24x24 pointer target, satisfying WCAG 2.5.8 (Target Size, Minimum). The hit area is expanded with a transparent `::after` pseudo-element rather than by growing the element, so **visual layout is unchanged**.

    The new shared style is exported as `minTargetSizeStyles` from `@khanacademy/wonder-blocks-styles`, alongside `focusStyles` and `actionStyles`, for components that compose their own style arrays.

    Both components accept a new `disableMinTargetSize` prop (defaults to `false`) to opt out. Opt out where the expanded hit area would overlap an adjacent target, where a `Clickable` wraps its own interactive elements that the hit area would otherwise cover, or where the element already draws its own `::after`.

    That last case matters if you pass a `style` that defines `:after` or `::after`: they are the same pseudo-element, so your rule and the hit area cascade together at equal specificity (both `!important`) and merge per-property by source order, breaking both. `Cell` hits exactly this — it draws its horizontal rule with `:after` on the `Clickable` element — so `Cell` (and `DetailCell`, `OptionItem`, `ActionItem`, which all render through it) sets `disableMinTargetSize` internally. Those are all at least 44px tall already, so no target-size guarantee is lost.

    Notes:

    - `Link` skips this for `inline` links regardless of the prop. WCAG 2.5.8 exempts targets whose size is constrained by the line-height of surrounding text, and expanding an inline link would steal clicks from adjacent lines.
    - Because the hit area extends beyond the element's visual box, small controls placed closer than 24px apart will have overlapping hit areas, and the later-painted one wins. Either space them at least 24px apart (which satisfies WCAG 2.5.8's own spacing exception) or set `disableMinTargetSize`.
    - Both components now set `position: relative` when the hit area is applied, which makes them a containing block for any absolutely-positioned descendants that previously resolved against an ancestor.
    - Like the other `wonder-blocks-styles` exports, `minTargetSizeStyles.minTargetSize` is a plain object rather than an Aphrodite stylesheet, so it can be spread into a style object. Two consequences for a `style` you pass to `Clickable` or `Link`. A `style` built with `StyleSheet.create` stays its own class and merges with the hit area per-property, but is now applied _before_ it — so it can add to the `::after` (a shadow, say) yet no longer override `position: relative`. A plain-object `style` is instead merged into the same class, so a `::after` of your own **replaces** the hit area wholesale rather than merging with it. In either case, compose rather than collide by spreading the hit area into your own rule:

        ```tsx
        <Clickable
            style={{
                "::after": {
                    ...minTargetSizeStyles.minTargetSize["::after"],
                    boxShadow: boxShadow.mid,
                },
            }}
        >
        ```

    - If your Jest setup inlines Aphrodite styles (`SNAPSHOT_INLINE_APHRODITE`, as Wonder Blocks' own config does), nested selectors are not applied on that path, so the `::after` hit area will not appear in snapshots.

- Updated dependencies [8ac496e]
    - @khanacademy/wonder-blocks-clickable@8.3.0
    - @khanacademy/wonder-blocks-styles@0.3.0

## 6.2.12

### Patch Changes

- Updated dependencies [04522d4]
- Updated dependencies [5b4fed3]
    - @khanacademy/wonder-blocks-tokens@18.0.0
    - @khanacademy/wonder-blocks-clickable@8.2.11
    - @khanacademy/wonder-blocks-styles@0.2.54
    - @khanacademy/wonder-blocks-typography@5.0.5
    - @khanacademy/wonder-blocks-core@12.5.0

## 6.2.11

### Patch Changes

- Updated dependencies [63dcc94]
    - @khanacademy/wonder-blocks-core@12.5.0
    - @khanacademy/wonder-blocks-clickable@8.2.10
    - @khanacademy/wonder-blocks-typography@5.0.4

## 6.2.10

### Patch Changes

- Updated dependencies [357a19c]
- Updated dependencies [6e4158c]
    - @khanacademy/wonder-blocks-tokens@17.3.0
    - @khanacademy/wonder-blocks-clickable@8.2.9
    - @khanacademy/wonder-blocks-styles@0.2.53
    - @khanacademy/wonder-blocks-typography@5.0.3

## 6.2.9

### Patch Changes

- Updated dependencies [3e7925e]
    - @khanacademy/wonder-blocks-tokens@17.2.0
    - @khanacademy/wonder-blocks-clickable@8.2.8
    - @khanacademy/wonder-blocks-styles@0.2.52
    - @khanacademy/wonder-blocks-typography@5.0.2

## 6.2.8

### Patch Changes

- Updated dependencies [dfcf49b]
    - @khanacademy/wonder-blocks-tokens@17.1.0
    - @khanacademy/wonder-blocks-clickable@8.2.7
    - @khanacademy/wonder-blocks-styles@0.2.51
    - @khanacademy/wonder-blocks-typography@5.0.1

## 6.2.7

### Patch Changes

- Updated dependencies [9d8e5e3]
- Updated dependencies [9d8e5e3]
    - @khanacademy/wonder-blocks-tokens@17.0.0
    - @khanacademy/wonder-blocks-typography@5.0.0
    - @khanacademy/wonder-blocks-clickable@8.2.6
    - @khanacademy/wonder-blocks-styles@0.2.50

## 6.2.6

### Patch Changes

- Updated dependencies [0735aef]
    - @khanacademy/wonder-blocks-tokens@16.8.1
    - @khanacademy/wonder-blocks-clickable@8.2.5
    - @khanacademy/wonder-blocks-styles@0.2.49
    - @khanacademy/wonder-blocks-typography@4.3.9

## 6.2.5

### Patch Changes

- Updated dependencies [f13552a]
    - @khanacademy/wonder-blocks-tokens@16.8.0
    - @khanacademy/wonder-blocks-clickable@8.2.4
    - @khanacademy/wonder-blocks-styles@0.2.48
    - @khanacademy/wonder-blocks-typography@4.3.8

## 6.2.4

### Patch Changes

- Updated dependencies [0907f64]
- Updated dependencies [9773405]
- Updated dependencies [9773405]
- Updated dependencies [022e775]
- Updated dependencies [e181c15]
- Updated dependencies [c033245]
- Updated dependencies [a2bbc0a]
    - @khanacademy/wonder-blocks-tokens@16.7.0
    - @khanacademy/wonder-blocks-clickable@8.2.3
    - @khanacademy/wonder-blocks-styles@0.2.47
    - @khanacademy/wonder-blocks-typography@4.3.7

## 6.2.3

### Patch Changes

- Updated dependencies [d69335d]
    - @khanacademy/wonder-blocks-clickable@8.2.2
    - @khanacademy/wonder-blocks-core@12.4.4

## 6.2.2

### Patch Changes

- Updated dependencies [a676ce6]
    - @khanacademy/wonder-blocks-tokens@16.6.0
    - @khanacademy/wonder-blocks-clickable@8.2.1
    - @khanacademy/wonder-blocks-styles@0.2.46
    - @khanacademy/wonder-blocks-typography@4.3.6

## 6.2.1

### Patch Changes

- 40cb70f: Add `require-logical-properties-for-rtl` ESLint rule to `eslint-plugin-wonder-blocks` recommended config, and migrate all Wonder Blocks component source files to use CSS logical properties for improved RTL layout support.
- 40cb70f: Enable RTL logical-properties ESLint rule in recommended config
- Updated dependencies [40cb70f]
- Updated dependencies [40cb70f]
- Updated dependencies [c97ece4]
    - @khanacademy/wonder-blocks-core@12.4.4
    - @khanacademy/wonder-blocks-clickable@8.2.0
    - @khanacademy/wonder-blocks-typography@4.3.5

## 6.2.0

### Minor Changes

- 27a211d: Add support for SYL Dark theme

### Patch Changes

- Updated dependencies [44bde5e]
- Updated dependencies [27a211d]
    - @khanacademy/wonder-blocks-tokens@16.5.0
    - @khanacademy/wonder-blocks-clickable@8.1.10
    - @khanacademy/wonder-blocks-styles@0.2.45
    - @khanacademy/wonder-blocks-typography@4.3.4

## 6.1.15

### Patch Changes

- Updated dependencies [245229a]
    - @khanacademy/wonder-blocks-tokens@16.4.1
    - @khanacademy/wonder-blocks-clickable@8.1.9
    - @khanacademy/wonder-blocks-styles@0.2.44
    - @khanacademy/wonder-blocks-typography@4.3.3

## 6.1.14

### Patch Changes

- Updated dependencies [c1c74df]
- Updated dependencies [72c5272]
    - @khanacademy/wonder-blocks-tokens@16.4.0
    - @khanacademy/wonder-blocks-clickable@8.1.8
    - @khanacademy/wonder-blocks-styles@0.2.43
    - @khanacademy/wonder-blocks-typography@4.3.2

## 6.1.13

### Patch Changes

- Updated dependencies [40f217b]
    - @khanacademy/wonder-blocks-tokens@16.3.0
    - @khanacademy/wonder-blocks-clickable@8.1.7
    - @khanacademy/wonder-blocks-styles@0.2.42
    - @khanacademy/wonder-blocks-typography@4.3.1

## 6.1.12

### Patch Changes

- Updated dependencies [488728a]
- Updated dependencies [00e6dda]
    - @khanacademy/wonder-blocks-tokens@16.2.0
    - @khanacademy/wonder-blocks-typography@4.3.0
    - @khanacademy/wonder-blocks-clickable@8.1.6
    - @khanacademy/wonder-blocks-styles@0.2.41

## 6.1.11

### Patch Changes

- Updated dependencies [358eb9b]
    - @khanacademy/wonder-blocks-tokens@16.1.0
    - @khanacademy/wonder-blocks-clickable@8.1.5
    - @khanacademy/wonder-blocks-styles@0.2.40
    - @khanacademy/wonder-blocks-typography@4.2.31

## 6.1.10

### Patch Changes

- Updated dependencies [c75abe9]
- Updated dependencies [c75abe9]
- Updated dependencies [530d692]
    - @khanacademy/wonder-blocks-tokens@16.0.0
    - @khanacademy/wonder-blocks-clickable@8.1.4
    - @khanacademy/wonder-blocks-styles@0.2.39
    - @khanacademy/wonder-blocks-typography@4.2.30

## 6.1.9

### Patch Changes

- 12e04c3: Update component documentation for the `disabled` props to include details about `aria-disabled` being set internally to keep an element focusable while in a disabled state
- Updated dependencies [12e04c3]
    - @khanacademy/wonder-blocks-clickable@8.1.3

## 6.1.8

### Patch Changes

- 8bb7ada: Update color tokens to use semanticColor.core.foreground.instructive changes
- Updated dependencies [8bb7ada]
    - @khanacademy/wonder-blocks-tokens@15.0.0
    - @khanacademy/wonder-blocks-clickable@8.1.2
    - @khanacademy/wonder-blocks-styles@0.2.38
    - @khanacademy/wonder-blocks-typography@4.2.29

## 6.1.7

### Patch Changes

- Updated dependencies [d6ae5fb]
    - @khanacademy/wonder-blocks-core@12.4.3
    - @khanacademy/wonder-blocks-clickable@8.1.1
    - @khanacademy/wonder-blocks-styles@0.2.37
    - @khanacademy/wonder-blocks-tokens@14.1.3
    - @khanacademy/wonder-blocks-typography@4.2.28

## 6.1.6

### Patch Changes

- Updated dependencies [6e257eb]
    - @khanacademy/wonder-blocks-clickable@8.1.0

## 6.1.5

### Patch Changes

- 70d6c08: DetailCell: Use `semanticColor.core.foreground.neutral.default` for the subtitle in all themes. This removes the need for a component theme token for the subtitle color
- Updated dependencies [70d6c08]
    - @khanacademy/wonder-blocks-tokens@14.1.3
    - @khanacademy/wonder-blocks-clickable@8.0.5
    - @khanacademy/wonder-blocks-styles@0.2.37
    - @khanacademy/wonder-blocks-typography@4.2.27

## 6.1.4

### Patch Changes

- 8a36c70: Re-publish to publish with Trusted Publishing
- 3e0d137: Re-publishing via Trusted Publishing
- Updated dependencies [8a36c70]
- Updated dependencies [3e0d137]
    - @khanacademy/wonder-blocks-clickable@8.0.4
    - @khanacademy/wonder-blocks-core@12.4.2
    - @khanacademy/wonder-blocks-styles@0.2.36
    - @khanacademy/wonder-blocks-tokens@14.1.2
    - @khanacademy/wonder-blocks-typography@4.2.26

## 6.1.3

### Patch Changes

- Updated dependencies [540371d]
    - @khanacademy/wonder-blocks-tokens@14.1.1
    - @khanacademy/wonder-blocks-clickable@8.0.3
    - @khanacademy/wonder-blocks-styles@0.2.35
    - @khanacademy/wonder-blocks-typography@4.2.25

## 6.1.2

### Patch Changes

- Updated dependencies [272bf31]
    - @khanacademy/wonder-blocks-tokens@14.1.0
    - @khanacademy/wonder-blocks-clickable@8.0.2
    - @khanacademy/wonder-blocks-styles@0.2.34
    - @khanacademy/wonder-blocks-typography@4.2.24

## 6.1.1

### Patch Changes

- 6d5c485: Include provenance information when publishing to npmjs
- Updated dependencies [6d5c485]
    - @khanacademy/wonder-blocks-clickable@8.0.1
    - @khanacademy/wonder-blocks-core@12.4.1
    - @khanacademy/wonder-blocks-styles@0.2.33
    - @khanacademy/wonder-blocks-tokens@14.0.1
    - @khanacademy/wonder-blocks-typography@4.2.23

## 6.1.0

### Minor Changes

- bfeaf57: Set id attribute on CellCore if it is provided

## 6.0.1

### Patch Changes

- 79ea5ab: Updates styles to support RTL
- 79ea5ab: Updates styles to support RTL

## 6.0.0

### Major Changes

- a558788: Removes `contentStyle`, `leftAccessoryStyle`, `rightAccessoryStyle` and `style` to consolidate it into a single `styles` prop object that contains all keys.

## 5.0.15

### Patch Changes

- Updated dependencies [59e0211]
    - @khanacademy/wonder-blocks-clickable@8.0.0

## 5.0.14

### Patch Changes

- Updated dependencies [6963849]
- Updated dependencies [f627dca]
    - @khanacademy/wonder-blocks-tokens@14.0.0
    - @khanacademy/wonder-blocks-clickable@7.1.26
    - @khanacademy/wonder-blocks-styles@0.2.32
    - @khanacademy/wonder-blocks-typography@4.2.22

## 5.0.13

### Patch Changes

- Updated dependencies [ede6085]
- Updated dependencies [a70f274]
    - @khanacademy/wonder-blocks-tokens@13.0.0
    - @khanacademy/wonder-blocks-clickable@7.1.25
    - @khanacademy/wonder-blocks-styles@0.2.31
    - @khanacademy/wonder-blocks-typography@4.2.21

## 5.0.12

### Patch Changes

- 1feec01: Replace use of `surface` tokens in components in favour of `background` tokens
- Updated dependencies [1feec01]
    - @khanacademy/wonder-blocks-styles@0.2.30
    - @khanacademy/wonder-blocks-tokens@12.2.1
    - @khanacademy/wonder-blocks-clickable@7.1.24
    - @khanacademy/wonder-blocks-typography@4.2.20

## 5.0.11

### Patch Changes

- aa6ad92: Add themed component tokens for Cell for it's disabled state
- aa6ad92: Move away from using `foreground.inverse` and `border.inverse` tokens in favour of the new knockout tokens
- Updated dependencies [5a02279]
- Updated dependencies [aa6ad92]
- Updated dependencies [aa6ad92]
- Updated dependencies [aa6ad92]
    - @khanacademy/wonder-blocks-tokens@12.2.0
    - @khanacademy/wonder-blocks-clickable@7.1.23
    - @khanacademy/wonder-blocks-styles@0.2.29
    - @khanacademy/wonder-blocks-typography@4.2.19

## 5.0.10

### Patch Changes

- Updated dependencies [4aad557]
    - @khanacademy/wonder-blocks-tokens@12.1.0
    - @khanacademy/wonder-blocks-clickable@7.1.22
    - @khanacademy/wonder-blocks-styles@0.2.28
    - @khanacademy/wonder-blocks-typography@4.2.18

## 5.0.9

### Patch Changes

- Updated dependencies [1334e74]
    - @khanacademy/wonder-blocks-core@12.4.0
    - @khanacademy/wonder-blocks-clickable@7.1.21
    - @khanacademy/wonder-blocks-typography@4.2.17

## 5.0.8

### Patch Changes

- Updated dependencies [e559ab0]
- Updated dependencies [98f4272]
- Updated dependencies [b3dd28f]
- Updated dependencies [3c3d8fb]
    - @khanacademy/wonder-blocks-tokens@12.0.2
    - @khanacademy/wonder-blocks-clickable@7.1.20
    - @khanacademy/wonder-blocks-styles@0.2.27
    - @khanacademy/wonder-blocks-typography@4.2.16

## 5.0.7

### Patch Changes

- Updated dependencies [9aad939]
    - @khanacademy/wonder-blocks-tokens@12.0.1
    - @khanacademy/wonder-blocks-clickable@7.1.19
    - @khanacademy/wonder-blocks-styles@0.2.26
    - @khanacademy/wonder-blocks-typography@4.2.15

## 5.0.6

### Patch Changes

- Updated dependencies [eafcfa3]
- Updated dependencies [956f8bd]
- Updated dependencies [956f8bd]
- Updated dependencies [eafcfa3]
- Updated dependencies [b42b694]
- Updated dependencies [956f8bd]
    - @khanacademy/wonder-blocks-tokens@12.0.0
    - @khanacademy/wonder-blocks-styles@0.2.25
    - @khanacademy/wonder-blocks-clickable@7.1.18
    - @khanacademy/wonder-blocks-typography@4.2.14

## 5.0.5

### Patch Changes

- Updated dependencies [03415d1]
    - @khanacademy/wonder-blocks-tokens@11.4.1
    - @khanacademy/wonder-blocks-clickable@7.1.17
    - @khanacademy/wonder-blocks-styles@0.2.24
    - @khanacademy/wonder-blocks-typography@4.2.13

## 5.0.4

### Patch Changes

- Updated dependencies [4d207b1]
    - @khanacademy/wonder-blocks-tokens@11.4.0
    - @khanacademy/wonder-blocks-clickable@7.1.16
    - @khanacademy/wonder-blocks-styles@0.2.23
    - @khanacademy/wonder-blocks-typography@4.2.12

## 5.0.3

### Patch Changes

- Updated dependencies [7cd0ebf]
- Updated dependencies [51b6e69]
- Updated dependencies [51b6e69]
    - @khanacademy/wonder-blocks-tokens@11.3.1
    - @khanacademy/wonder-blocks-clickable@7.1.15
    - @khanacademy/wonder-blocks-styles@0.2.22
    - @khanacademy/wonder-blocks-typography@4.2.11

## 5.0.2

### Patch Changes

- Updated dependencies [a98fe6c]
- Updated dependencies [e21e448]
- Updated dependencies [e21e448]
- Updated dependencies [dddbe55]
    - @khanacademy/wonder-blocks-tokens@11.3.0
    - @khanacademy/wonder-blocks-typography@4.2.10
    - @khanacademy/wonder-blocks-clickable@7.1.14
    - @khanacademy/wonder-blocks-styles@0.2.21

## 5.0.1

### Patch Changes

- Updated dependencies [d8716ab]
    - @khanacademy/wonder-blocks-tokens@11.2.2
    - @khanacademy/wonder-blocks-clickable@7.1.13
    - @khanacademy/wonder-blocks-styles@0.2.20
    - @khanacademy/wonder-blocks-typography@4.2.9

## 5.0.0

### Major Changes

- f50aafc: Removes `rootStyle` prop as it is no longer needed

### Minor Changes

- 8fca4ae: Updates `CompactCell` and `DetailCell` to support the `thunderblocks` theme. Refactors internal typography to support both themes.
- 89c89a7: Creates a Cell theme that supports CSS variables
- 88c633a: Adds `tabIndex` as a prop in case Clickable cells can't be focusable via keyboard navigation

### Patch Changes

- 89c89a7: Refactors Cell structure by removing Strut in favor of CSS's gap property
- f50aafc: Restructures Cell layout
- Updated dependencies [de9435a]
- Updated dependencies [f50aafc]
    - @khanacademy/wonder-blocks-tokens@11.2.1
    - @khanacademy/wonder-blocks-clickable@7.1.12
    - @khanacademy/wonder-blocks-styles@0.2.19
    - @khanacademy/wonder-blocks-typography@4.2.8

## 4.1.25

### Patch Changes

- Updated dependencies [e457d8c]
    - @khanacademy/wonder-blocks-tokens@11.2.0
    - @khanacademy/wonder-blocks-clickable@7.1.11
    - @khanacademy/wonder-blocks-layout@3.1.22
    - @khanacademy/wonder-blocks-typography@4.2.7

## 4.1.24

### Patch Changes

- Updated dependencies [f26858a]
    - @khanacademy/wonder-blocks-tokens@11.1.1
    - @khanacademy/wonder-blocks-clickable@7.1.10
    - @khanacademy/wonder-blocks-layout@3.1.21
    - @khanacademy/wonder-blocks-typography@4.2.6

## 4.1.23

### Patch Changes

- Updated dependencies [705ee01]
    - @khanacademy/wonder-blocks-typography@4.2.5

## 4.1.22

### Patch Changes

- Updated dependencies [0f4f771]
    - @khanacademy/wonder-blocks-tokens@11.1.0
    - @khanacademy/wonder-blocks-clickable@7.1.9
    - @khanacademy/wonder-blocks-layout@3.1.20
    - @khanacademy/wonder-blocks-typography@4.2.4

## 4.1.21

### Patch Changes

- Updated dependencies [1ac2ba7]
- Updated dependencies [0cb7a69]
- Updated dependencies [cbf58b0]
    - @khanacademy/wonder-blocks-tokens@11.0.0
    - @khanacademy/wonder-blocks-clickable@7.1.8
    - @khanacademy/wonder-blocks-layout@3.1.19
    - @khanacademy/wonder-blocks-typography@4.2.3

## 4.1.20

### Patch Changes

- Updated dependencies [7811eb1]
    - @khanacademy/wonder-blocks-tokens@10.6.0
    - @khanacademy/wonder-blocks-clickable@7.1.7
    - @khanacademy/wonder-blocks-layout@3.1.18
    - @khanacademy/wonder-blocks-typography@4.2.2

## 4.1.19

### Patch Changes

- Updated dependencies [8468d8d]
    - @khanacademy/wonder-blocks-tokens@10.5.0
    - @khanacademy/wonder-blocks-clickable@7.1.6
    - @khanacademy/wonder-blocks-layout@3.1.17
    - @khanacademy/wonder-blocks-typography@4.2.1

## 4.1.18

### Patch Changes

- Updated dependencies [6998d03]
    - @khanacademy/wonder-blocks-typography@4.2.0

## 4.1.17

### Patch Changes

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
    - @khanacademy/wonder-blocks-typography@4.1.0
    - @khanacademy/wonder-blocks-layout@3.1.16

## 4.1.16

### Patch Changes

- Updated dependencies [dd76e7c]
- Updated dependencies [dd76e7c]
    - @khanacademy/wonder-blocks-typography@4.0.0
    - @khanacademy/wonder-blocks-tokens@10.3.0
    - @khanacademy/wonder-blocks-clickable@7.1.4
    - @khanacademy/wonder-blocks-core@12.3.0
    - @khanacademy/wonder-blocks-layout@3.1.15

## 4.1.15

### Patch Changes

- Updated dependencies [1338494]
    - @khanacademy/wonder-blocks-tokens@10.2.1
    - @khanacademy/wonder-blocks-clickable@7.1.3
    - @khanacademy/wonder-blocks-layout@3.1.14
    - @khanacademy/wonder-blocks-typography@3.2.4

## 4.1.14

### Patch Changes

- Updated dependencies [c7d95bf]
- Updated dependencies [668093b]
    - @khanacademy/wonder-blocks-tokens@10.2.0
    - @khanacademy/wonder-blocks-clickable@7.1.2
    - @khanacademy/wonder-blocks-core@12.3.0
    - @khanacademy/wonder-blocks-layout@3.1.13
    - @khanacademy/wonder-blocks-typography@3.2.3

## 4.1.13

### Patch Changes

- Updated dependencies [a1be4c5]
- Updated dependencies [d00a6f1]
- Updated dependencies [abf5496]
- Updated dependencies [812c167]
    - @khanacademy/wonder-blocks-tokens@10.1.0
    - @khanacademy/wonder-blocks-clickable@7.1.1
    - @khanacademy/wonder-blocks-layout@3.1.12
    - @khanacademy/wonder-blocks-typography@3.2.2

## 4.1.12

### Patch Changes

- Updated dependencies [28fa0c0]
- Updated dependencies [28fa0c0]
- Updated dependencies [38042e2]
    - @khanacademy/wonder-blocks-core@12.3.0
    - @khanacademy/wonder-blocks-clickable@7.1.0
    - @khanacademy/wonder-blocks-layout@3.1.11
    - @khanacademy/wonder-blocks-typography@3.2.1

## 4.1.11

### Patch Changes

- Updated dependencies [b9e4946]
- Updated dependencies [b9e4946]
    - @khanacademy/wonder-blocks-tokens@10.0.0
    - @khanacademy/wonder-blocks-typography@3.2.0
    - @khanacademy/wonder-blocks-clickable@7.0.4
    - @khanacademy/wonder-blocks-layout@3.1.10
    - @khanacademy/wonder-blocks-core@12.2.1

## 4.1.10

### Patch Changes

- Updated dependencies [2656fd4]
- Updated dependencies [6018552]
- Updated dependencies [7bbf311]
- Updated dependencies [7f79943]
    - @khanacademy/wonder-blocks-tokens@9.0.0
    - @khanacademy/wonder-blocks-clickable@7.0.3
    - @khanacademy/wonder-blocks-layout@3.1.9

## 4.1.9

### Patch Changes

- e63adea: Update `border.width` tokens to use new naming conventions.
- Updated dependencies [e63adea]
- Updated dependencies [e63adea]
    - @khanacademy/wonder-blocks-tokens@8.0.0
    - @khanacademy/wonder-blocks-clickable@7.0.2
    - @khanacademy/wonder-blocks-layout@3.1.8

## 4.1.8

### Patch Changes

- e8ccf60: Update `borderRadius` styles to use new `border.radius` tokens
- Updated dependencies [e8ccf60]
    - @khanacademy/wonder-blocks-tokens@7.0.0
    - @khanacademy/wonder-blocks-clickable@7.0.1
    - @khanacademy/wonder-blocks-layout@3.1.7

## 4.1.7

### Patch Changes

- Updated dependencies [38c926c]
    - @khanacademy/wonder-blocks-clickable@7.0.0
    - @khanacademy/wonder-blocks-core@12.2.1

## 4.1.6

### Patch Changes

- Updated dependencies [24bf12f]
    - @khanacademy/wonder-blocks-tokens@6.0.0
    - @khanacademy/wonder-blocks-clickable@6.1.6
    - @khanacademy/wonder-blocks-layout@3.1.6

## 4.1.5

### Patch Changes

- Updated dependencies [3dc5dac]
    - @khanacademy/wonder-blocks-tokens@5.2.0
    - @khanacademy/wonder-blocks-clickable@6.1.5
    - @khanacademy/wonder-blocks-layout@3.1.5

## 4.1.4

### Patch Changes

- 1d7be37: Use pnpm catalog to pin dependency versions across packages
- Updated dependencies [1d7be37]
- Updated dependencies [999101f]
    - @khanacademy/wonder-blocks-typography@3.1.3
    - @khanacademy/wonder-blocks-clickable@6.1.4
    - @khanacademy/wonder-blocks-layout@3.1.4
    - @khanacademy/wonder-blocks-core@12.2.1
    - @khanacademy/wonder-blocks-tokens@5.1.1

## 4.1.3

### Patch Changes

- 1e98035: Use semantic color tokens in CellCore
- 507cf2f: DetailCell and CompactCell: update styling to address accessibility issues (color contrast and using color as the only visual indicator). Updated styles include:

    - General:
        - Changing the grey used for subtitles
        - Using `icon.primary` for the right accessory
    - Press state:
        - Changing the background to `fadedBlue8`
        - Adding a thin left border when clickable cells are pressed
    - Hover state:
        - Changing the background to `fadedBlue8`
    - Disabled state:
        - Changing the focus outline to `action.disabled.default`
    - Selected state (cells with `active=true`):
        - Adding a thick left border
        - Changing the text color to `activeBlue`
        - The styling no longer changes when a selected cell is hovered or pressed on

- Updated dependencies [507cf2f]
    - @khanacademy/wonder-blocks-tokens@5.1.0
    - @khanacademy/wonder-blocks-clickable@6.1.3
    - @khanacademy/wonder-blocks-layout@3.1.3

## 4.1.2

### Patch Changes

- Updated dependencies [ed26d66]
- Updated dependencies [5655b9f]
- Updated dependencies [5655b9f]
- Updated dependencies [8f53293]
- Updated dependencies [051f0f8]
- Updated dependencies [8fc65a9]
- Updated dependencies [e1b78db]
- Updated dependencies [051f0f8]
    - @khanacademy/wonder-blocks-core@12.2.0
    - @khanacademy/wonder-blocks-tokens@5.0.0
    - @khanacademy/wonder-blocks-clickable@6.1.2
    - @khanacademy/wonder-blocks-layout@3.1.2
    - @khanacademy/wonder-blocks-typography@3.1.2

## 4.1.1

### Patch Changes

- ee8d95a: Rollback rollup version from v4 to v2 to prevent an issue with CJS builds in unit tests
- Updated dependencies [ee8d95a]
    - @khanacademy/wonder-blocks-clickable@6.1.1
    - @khanacademy/wonder-blocks-core@12.1.1
    - @khanacademy/wonder-blocks-layout@3.1.1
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
    - @khanacademy/wonder-blocks-clickable@6.1.0
    - @khanacademy/wonder-blocks-core@12.1.0
    - @khanacademy/wonder-blocks-typography@3.1.0
    - @khanacademy/wonder-blocks-layout@3.1.0
    - @khanacademy/wonder-blocks-tokens@4.2.0

## 4.0.8

### Patch Changes

- Updated dependencies [0199324d]
    - @khanacademy/wonder-blocks-clickable@6.0.0
    - @khanacademy/wonder-blocks-core@12.0.0
    - @khanacademy/wonder-blocks-layout@3.0.8
    - @khanacademy/wonder-blocks-typography@3.0.6

## 4.0.7

### Patch Changes

- Updated dependencies [8cfaeab0]
- Updated dependencies [c162abb4]
    - @khanacademy/wonder-blocks-tokens@4.1.0
    - @khanacademy/wonder-blocks-clickable@5.0.7
    - @khanacademy/wonder-blocks-layout@3.0.7

## 4.0.6

### Patch Changes

- Updated dependencies [0de25cd8]
    - @khanacademy/wonder-blocks-tokens@4.0.0
    - @khanacademy/wonder-blocks-clickable@5.0.6
    - @khanacademy/wonder-blocks-layout@3.0.6

## 4.0.5

### Patch Changes

- Updated dependencies [7516b239]
    - @khanacademy/wonder-blocks-core@11.1.0
    - @khanacademy/wonder-blocks-clickable@5.0.5
    - @khanacademy/wonder-blocks-layout@3.0.5
    - @khanacademy/wonder-blocks-typography@3.0.5

## 4.0.4

### Patch Changes

- 11a0f5c6: No functional changes. Adding prepublishOnly script.
- Updated dependencies [11a0f5c6]
    - @khanacademy/wonder-blocks-typography@3.0.4
    - @khanacademy/wonder-blocks-clickable@5.0.4
    - @khanacademy/wonder-blocks-layout@3.0.4
    - @khanacademy/wonder-blocks-tokens@3.0.1
    - @khanacademy/wonder-blocks-core@11.0.1

## 4.0.3

### Patch Changes

- Updated dependencies [d23c9c5f]
    - @khanacademy/wonder-blocks-core@11.0.0
    - @khanacademy/wonder-blocks-clickable@5.0.3
    - @khanacademy/wonder-blocks-layout@3.0.3
    - @khanacademy/wonder-blocks-typography@3.0.3

## 4.0.2

### Patch Changes

- Updated dependencies [b6009b77]
- Updated dependencies [897686bc]
- Updated dependencies [56d961f1]
    - @khanacademy/wonder-blocks-core@10.0.0
    - @khanacademy/wonder-blocks-clickable@5.0.2
    - @khanacademy/wonder-blocks-layout@3.0.2
    - @khanacademy/wonder-blocks-typography@3.0.2

## 4.0.1

### Patch Changes

- Updated dependencies [f4abd572]
    - @khanacademy/wonder-blocks-core@9.0.0
    - @khanacademy/wonder-blocks-clickable@5.0.1
    - @khanacademy/wonder-blocks-layout@3.0.1
    - @khanacademy/wonder-blocks-typography@3.0.1

## 4.0.0

### Major Changes

- e6abdd17: Upgrade to React 18

### Patch Changes

- Updated dependencies [e6abdd17]
    - @khanacademy/wonder-blocks-core@8.0.0
    - @khanacademy/wonder-blocks-clickable@5.0.0
    - @khanacademy/wonder-blocks-layout@3.0.0
    - @khanacademy/wonder-blocks-tokens@3.0.0
    - @khanacademy/wonder-blocks-typography@3.0.0

## 3.4.6

### Patch Changes

- Updated dependencies [6999fd39]
    - @khanacademy/wonder-blocks-tokens@2.1.0
    - @khanacademy/wonder-blocks-clickable@4.2.9
    - @khanacademy/wonder-blocks-layout@2.2.2

## 3.4.5

### Patch Changes

- 02a1b298: Make sure we don't package tsconfig and tsbuildinfo files
- Updated dependencies [02a1b298]
    - @khanacademy/wonder-blocks-clickable@4.2.8
    - @khanacademy/wonder-blocks-core@7.0.1
    - @khanacademy/wonder-blocks-layout@2.2.1
    - @khanacademy/wonder-blocks-tokens@2.0.1
    - @khanacademy/wonder-blocks-typography@2.1.16

## 3.4.4

### Patch Changes

- Updated dependencies [07f7f407]
    - @khanacademy/wonder-blocks-core@7.0.0
    - @khanacademy/wonder-blocks-layout@2.2.0
    - @khanacademy/wonder-blocks-clickable@4.2.7
    - @khanacademy/wonder-blocks-typography@2.1.15

## 3.4.3

### Patch Changes

- Updated dependencies [f17dc1ee]
- Updated dependencies [991eb43f]
    - @khanacademy/wonder-blocks-tokens@2.0.0
    - @khanacademy/wonder-blocks-clickable@4.2.6
    - @khanacademy/wonder-blocks-layout@2.1.3

## 3.4.2

### Patch Changes

- 559e82d5: Update to build tooling, generating smaller output
- Updated dependencies [559e82d5]
    - @khanacademy/wonder-blocks-clickable@4.2.5
    - @khanacademy/wonder-blocks-core@6.4.3
    - @khanacademy/wonder-blocks-layout@2.1.2
    - @khanacademy/wonder-blocks-tokens@1.3.1
    - @khanacademy/wonder-blocks-typography@2.1.14

## 3.4.1

### Patch Changes

- Updated dependencies [eab37b8b]
    - @khanacademy/wonder-blocks-core@6.4.2
    - @khanacademy/wonder-blocks-clickable@4.2.4
    - @khanacademy/wonder-blocks-layout@2.1.1
    - @khanacademy/wonder-blocks-typography@2.1.13

## 3.4.0

### Minor Changes

- f099cf87: Improves accessibility of the checked status on `OptionItem` components used
  within the `ActionMenu` component. The checked status is communicated to
  screenreaders by using a `menuitemcheckbox` role with the `aria-checked`
  attribute (instead of `aria-selected`). - `CellCore` (used by `CompactCell` and `DetailCell`) has a new optional
  prop for `aria-checked` - `ClickableRole` type now supports the `menuitemcheckbox` role - `OptionItem`'s `role` prop now also supports the `menuitemcheckbox` role

### Patch Changes

- Updated dependencies [f099cf87]
    - @khanacademy/wonder-blocks-clickable@4.2.3

## 3.3.7

### Patch Changes

- Updated dependencies [47a758b6]
    - @khanacademy/wonder-blocks-layout@2.1.0

## 3.3.6

### Patch Changes

- Updated dependencies [5dfac06e]
    - @khanacademy/wonder-blocks-core@6.4.1
    - @khanacademy/wonder-blocks-clickable@4.2.2
    - @khanacademy/wonder-blocks-layout@2.0.33
    - @khanacademy/wonder-blocks-typography@2.1.12

## 3.3.5

### Patch Changes

- Updated dependencies [9bfeead9]
    - @khanacademy/wonder-blocks-tokens@1.3.0
    - @khanacademy/wonder-blocks-clickable@4.2.1
    - @khanacademy/wonder-blocks-layout@2.0.32

## 3.3.4

### Patch Changes

- Updated dependencies [58075352]
    - @khanacademy/wonder-blocks-clickable@4.2.0
    - @khanacademy/wonder-blocks-core@6.4.0
    - @khanacademy/wonder-blocks-layout@2.0.31
    - @khanacademy/wonder-blocks-typography@2.1.11

## 3.3.3

### Patch Changes

- Updated dependencies [874081aa]
- Updated dependencies [874081aa]
- Updated dependencies [a9bf603a]
    - @khanacademy/wonder-blocks-tokens@1.2.0
    - @khanacademy/wonder-blocks-clickable@4.1.3
    - @khanacademy/wonder-blocks-layout@2.0.30

## 3.3.2

### Patch Changes

- Updated dependencies [c39bfd29]
    - @khanacademy/wonder-blocks-layout@2.0.29

## 3.3.1

### Patch Changes

- Updated dependencies [e6433bee]
    - @khanacademy/wonder-blocks-clickable@4.1.2

## 3.3.0

### Minor Changes

- dbe7c753: Added 'contentStyle' prop to DetailCell

### Patch Changes

- Updated dependencies [4cfb4977]
    - @khanacademy/wonder-blocks-tokens@1.1.0
    - @khanacademy/wonder-blocks-clickable@4.1.1
    - @khanacademy/wonder-blocks-layout@2.0.28

## 3.2.3

### Patch Changes

- Updated dependencies [60fdac1c]
    - @khanacademy/wonder-blocks-clickable@4.1.0

## 3.2.2

### Patch Changes

- Updated dependencies [e83f8991]
    - @khanacademy/wonder-blocks-tokens@1.0.0
    - @khanacademy/wonder-blocks-clickable@4.0.14
    - @khanacademy/wonder-blocks-layout@2.0.27

## 3.2.1

### Patch Changes

- 60aba5b8: Update internal spacing references (from wb-spacing to wb-tokens)
- 7c51f377: Migrate wb-color imports to use tokens.color
- Updated dependencies [60aba5b8]
- Updated dependencies [7cd7f6cc]
- Updated dependencies [7c51f377]
- Updated dependencies [7c51f377]
    - @khanacademy/wonder-blocks-layout@2.0.26
    - @khanacademy/wonder-blocks-tokens@0.2.0
    - @khanacademy/wonder-blocks-clickable@4.0.13

## 3.2.0

### Minor Changes

- 56a896c6: Add `aria-selected` support to Cell so it can be used in dropdown options

### Patch Changes

- Updated dependencies [6df21f71]
    - @khanacademy/wonder-blocks-core@6.3.1
    - @khanacademy/wonder-blocks-clickable@4.0.12
    - @khanacademy/wonder-blocks-layout@2.0.25
    - @khanacademy/wonder-blocks-typography@2.1.10

## 3.1.0

### Minor Changes

- 860d9ef9: Add `role` and `rootStyle` props.

    - `role` is used to set the `role` attribute on the cell's root element.
    - `rootStyle` is used to override the `style` attribute on the cell's root
      element.

## 3.0.31

### Patch Changes

- Updated dependencies [6b8bf8d5]
    - @khanacademy/wonder-blocks-clickable@4.0.11

## 3.0.30

### Patch Changes

- ddcb198a: Updating code comments to use PhosphorIcon examples
- Updated dependencies [7b24db93]
    - @khanacademy/wonder-blocks-clickable@4.0.10

## 3.0.29

### Patch Changes

- Updated dependencies [7055ca94]
    - @khanacademy/wonder-blocks-core@6.3.0
    - @khanacademy/wonder-blocks-clickable@4.0.9
    - @khanacademy/wonder-blocks-layout@2.0.24
    - @khanacademy/wonder-blocks-typography@2.1.9

## 3.0.28

### Patch Changes

- Updated dependencies [b6fbd635]
    - @khanacademy/wonder-blocks-layout@2.0.23

## 3.0.27

### Patch Changes

- bf5a2d4f: Add display:flex to top node to ensure that cells render correctly

## 3.0.26

### Patch Changes

- Updated dependencies [48d3c7e9]
    - @khanacademy/wonder-blocks-color@3.0.0
    - @khanacademy/wonder-blocks-clickable@4.0.8

## 3.0.25

### Patch Changes

- 80cab317: - Change styles to use CSS pseudo-classes instead of relying on `clickableState`
  values.
    - Move `outline` to the button/link element instead of an internal container.
- Updated dependencies [80cab317]
    - @khanacademy/wonder-blocks-clickable@4.0.7

## 3.0.24

### Patch Changes

- Updated dependencies [4b97b9a2]
    - @khanacademy/wonder-blocks-core@6.2.0
    - @khanacademy/wonder-blocks-clickable@4.0.6
    - @khanacademy/wonder-blocks-layout@2.0.22
    - @khanacademy/wonder-blocks-typography@2.1.8

## 3.0.23

### Patch Changes

- Updated dependencies [2871f0a9]
    - @khanacademy/wonder-blocks-core@6.1.1
    - @khanacademy/wonder-blocks-clickable@4.0.5
    - @khanacademy/wonder-blocks-layout@2.0.21
    - @khanacademy/wonder-blocks-typography@2.1.7

## 3.0.22

### Patch Changes

- Updated dependencies [efb59c29]
- Updated dependencies [834855e5]
- Updated dependencies [8bc40ed2]
    - @khanacademy/wonder-blocks-core@6.1.0
    - @khanacademy/wonder-blocks-clickable@4.0.4
    - @khanacademy/wonder-blocks-layout@2.0.20
    - @khanacademy/wonder-blocks-typography@2.1.6

## 3.0.21

### Patch Changes

- Updated dependencies [f19da46e]
    - @khanacademy/wonder-blocks-core@6.0.2
    - @khanacademy/wonder-blocks-clickable@4.0.3
    - @khanacademy/wonder-blocks-layout@2.0.19
    - @khanacademy/wonder-blocks-typography@2.1.5

## 3.0.20

### Patch Changes

- Updated dependencies [8dc4a5a3]
- Updated dependencies [1920feb8]
    - @khanacademy/wonder-blocks-clickable@4.0.2
    - @khanacademy/wonder-blocks-core@6.0.1
    - @khanacademy/wonder-blocks-layout@2.0.18
    - @khanacademy/wonder-blocks-typography@2.1.4

## 3.0.19

### Patch Changes

- Updated dependencies [f230b267]
    - @khanacademy/wonder-blocks-clickable@4.0.1

## 3.0.18

### Patch Changes

- 674a1e5c: We're no longer building flow types
- Updated dependencies [8c77f29d]
- Updated dependencies [674a1e5c]
- Updated dependencies [674a1e5c]
- Updated dependencies [674a1e5c]
    - @khanacademy/wonder-blocks-clickable@4.0.0
    - @khanacademy/wonder-blocks-core@6.0.0
    - @khanacademy/wonder-blocks-layout@2.0.17
    - @khanacademy/wonder-blocks-typography@2.1.3

## 3.0.17

### Patch Changes

- Updated dependencies [1344436f]
    - @khanacademy/wonder-blocks-core@5.4.0
    - @khanacademy/wonder-blocks-clickable@3.1.3
    - @khanacademy/wonder-blocks-layout@2.0.16
    - @khanacademy/wonder-blocks-typography@2.1.2

## 3.0.16

### Patch Changes

- Updated dependencies [9f3752d4]
    - @khanacademy/wonder-blocks-typography@2.1.1
    - @khanacademy/wonder-blocks-core@5.3.1
    - @khanacademy/wonder-blocks-clickable@3.1.2
    - @khanacademy/wonder-blocks-layout@2.0.15

## 3.0.15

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
    - @khanacademy/wonder-blocks-clickable@3.1.1
    - @khanacademy/wonder-blocks-layout@2.0.14

## 3.0.14

### Patch Changes

- Updated dependencies [ad8beb23]
    - @khanacademy/wonder-blocks-clickable@3.1.0

## 3.0.13

### Patch Changes

- Updated dependencies [d4c412b5]
    - @khanacademy/wonder-blocks-core@5.2.3
    - @khanacademy/wonder-blocks-clickable@3.0.13
    - @khanacademy/wonder-blocks-layout@2.0.13
    - @khanacademy/wonder-blocks-typography@2.0.13

## 3.0.12

### Patch Changes

- Updated dependencies [64a188e3]
    - @khanacademy/wonder-blocks-core@5.2.2
    - @khanacademy/wonder-blocks-clickable@3.0.12
    - @khanacademy/wonder-blocks-layout@2.0.12
    - @khanacademy/wonder-blocks-typography@2.0.12

## 3.0.11

### Patch Changes

- Updated dependencies [5a1ea891]
- Updated dependencies [df9a10aa]
    - @khanacademy/wonder-blocks-layout@2.0.11
    - @khanacademy/wonder-blocks-core@5.2.1
    - @khanacademy/wonder-blocks-clickable@3.0.11
    - @khanacademy/wonder-blocks-typography@2.0.11

## 3.0.10

### Patch Changes

- Updated dependencies [fa70c895]
- Updated dependencies [19ab0408]
- Updated dependencies [fa70c895]
    - @khanacademy/wonder-blocks-core@5.2.0
    - @khanacademy/wonder-blocks-clickable@3.0.10
    - @khanacademy/wonder-blocks-layout@2.0.10
    - @khanacademy/wonder-blocks-typography@2.0.10

## 3.0.9

### Patch Changes

- a6164ed0: Don't use React.FC<> for functional components
- Updated dependencies [3c400719]
- Updated dependencies [a6164ed0]
    - @khanacademy/wonder-blocks-core@5.1.0
    - @khanacademy/wonder-blocks-clickable@3.0.9
    - @khanacademy/wonder-blocks-layout@2.0.9
    - @khanacademy/wonder-blocks-typography@2.0.9

## 3.0.8

### Patch Changes

- @khanacademy/wonder-blocks-clickable@3.0.8
- @khanacademy/wonder-blocks-layout@2.0.8
- @khanacademy/wonder-blocks-typography@2.0.8

## 3.0.7

### Patch Changes

- @khanacademy/wonder-blocks-clickable@3.0.7
- @khanacademy/wonder-blocks-layout@2.0.7
- @khanacademy/wonder-blocks-typography@2.0.7

## 3.0.6

### Patch Changes

- c20f48f3: Don't transpile classes when building bundles
- Updated dependencies [c20f48f3]
    - @khanacademy/wonder-blocks-clickable@3.0.6
    - @khanacademy/wonder-blocks-core@5.0.4
    - @khanacademy/wonder-blocks-layout@2.0.6
    - @khanacademy/wonder-blocks-typography@2.0.6

## 3.0.5

### Patch Changes

- @khanacademy/wonder-blocks-clickable@3.0.5
- @khanacademy/wonder-blocks-layout@2.0.5
- @khanacademy/wonder-blocks-typography@2.0.5

## 3.0.4

### Patch Changes

- @khanacademy/wonder-blocks-clickable@3.0.4
- @khanacademy/wonder-blocks-layout@2.0.4
- @khanacademy/wonder-blocks-typography@2.0.4

## 3.0.3

### Patch Changes

- Updated dependencies [b281e2eb]
    - @khanacademy/wonder-blocks-core@5.0.3
    - @khanacademy/wonder-blocks-clickable@3.0.3
    - @khanacademy/wonder-blocks-layout@2.0.3
    - @khanacademy/wonder-blocks-typography@2.0.3

## 3.0.2

### Patch Changes

- Updated dependencies [21ce20c7]
    - @khanacademy/wonder-blocks-core@5.0.2
    - @khanacademy/wonder-blocks-clickable@3.0.2
    - @khanacademy/wonder-blocks-layout@2.0.2
    - @khanacademy/wonder-blocks-typography@2.0.2

## 3.0.1

### Patch Changes

- d4c2b18c: Fix a variety of issues with Flow types generated by flowgen
- Updated dependencies [ccb6fe00]
- Updated dependencies [d4c2b18c]
    - @khanacademy/wonder-blocks-clickable@3.0.1
    - @khanacademy/wonder-blocks-core@5.0.1
    - @khanacademy/wonder-blocks-layout@2.0.1
    - @khanacademy/wonder-blocks-typography@2.0.1
    - @khanacademy/wonder-blocks-color@2.0.1
    - @khanacademy/wonder-blocks-spacing@4.0.1

## 3.0.0

### Major Changes

- 1ca4d7e3: Fix minor issue with generate Flow types (this is a major bump b/c I forgot to do one after doing the TS conversion)

### Patch Changes

- Updated dependencies [1ca4d7e3]
    - @khanacademy/wonder-blocks-clickable@3.0.0
    - @khanacademy/wonder-blocks-color@2.0.0
    - @khanacademy/wonder-blocks-core@5.0.0
    - @khanacademy/wonder-blocks-layout@2.0.0
    - @khanacademy/wonder-blocks-spacing@4.0.0
    - @khanacademy/wonder-blocks-typography@2.0.0

## 2.2.18

### Patch Changes

- b5ba5568: Ensure that flow lib defs use React.ElementConfig<> isntead of JSX.LibraryManagedAttributes<>
- Updated dependencies [b5ba5568]
    - @khanacademy/wonder-blocks-clickable@2.4.8
    - @khanacademy/wonder-blocks-color@1.2.3
    - @khanacademy/wonder-blocks-core@4.9.1
    - @khanacademy/wonder-blocks-layout@1.4.19
    - @khanacademy/wonder-blocks-spacing@3.0.7
    - @khanacademy/wonder-blocks-typography@1.1.41

## 2.2.17

### Patch Changes

- Updated dependencies [779b031d]
    - @khanacademy/wonder-blocks-core@4.9.0
    - @khanacademy/wonder-blocks-clickable@2.4.7
    - @khanacademy/wonder-blocks-layout@1.4.18
    - @khanacademy/wonder-blocks-typography@1.1.40

## 2.2.16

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
    - @khanacademy/wonder-blocks-layout@1.4.17
    - @khanacademy/wonder-blocks-spacing@3.0.6
    - @khanacademy/wonder-blocks-typography@1.1.39

## 2.2.15

### Patch Changes

- 91cb727c: Remove file extensions from imports
- Updated dependencies [91cb727c]
- Updated dependencies [91cb727c]
- Updated dependencies [91cb727c]
    - @khanacademy/wonder-blocks-clickable@2.4.5
    - @khanacademy/wonder-blocks-color@1.2.1
    - @khanacademy/wonder-blocks-core@4.7.0
    - @khanacademy/wonder-blocks-layout@1.4.16
    - @khanacademy/wonder-blocks-typography@1.1.38

## 2.2.14

### Patch Changes

- Updated dependencies [496119f2]
    - @khanacademy/wonder-blocks-clickable@2.4.4
    - @khanacademy/wonder-blocks-core@4.6.2
    - @khanacademy/wonder-blocks-layout@1.4.15
    - @khanacademy/wonder-blocks-typography@1.1.37

## 2.2.13

### Patch Changes

- @khanacademy/wonder-blocks-clickable@2.4.3
- @khanacademy/wonder-blocks-core@4.6.1
- @khanacademy/wonder-blocks-layout@1.4.14
- @khanacademy/wonder-blocks-typography@1.1.36

## 2.2.12

### Patch Changes

- Updated dependencies [b561425a]
- Updated dependencies [a566e232]
- Updated dependencies [d2b21a6e]
    - @khanacademy/wonder-blocks-core@4.6.0
    - @khanacademy/wonder-blocks-clickable@2.4.2
    - @khanacademy/wonder-blocks-layout@1.4.13
    - @khanacademy/wonder-blocks-typography@1.1.35

## 2.2.11

### Patch Changes

- Updated dependencies [4c682709]
    - @khanacademy/wonder-blocks-clickable@2.4.1

## 2.2.10

### Patch Changes

- Updated dependencies [ceb111df]
    - @khanacademy/wonder-blocks-clickable@2.4.0

## 2.2.9

### Patch Changes

- Updated dependencies [175a2dd2]
    - @khanacademy/wonder-blocks-core@4.5.0
    - @khanacademy/wonder-blocks-clickable@2.3.3
    - @khanacademy/wonder-blocks-layout@1.4.12
    - @khanacademy/wonder-blocks-typography@1.1.34

## 2.2.8

### Patch Changes

- Updated dependencies [5b8ba5da]
    - @khanacademy/wonder-blocks-clickable@2.3.2

## 2.2.7

### Patch Changes

- Updated dependencies [6ee20af9]
    - @khanacademy/wonder-blocks-core@4.4.0
    - @khanacademy/wonder-blocks-clickable@2.3.1
    - @khanacademy/wonder-blocks-layout@1.4.11
    - @khanacademy/wonder-blocks-typography@1.1.33

## 2.2.6

### Patch Changes

- Updated dependencies [34c7aacb]
    - @khanacademy/wonder-blocks-color@1.2.0

## 2.2.5

### Patch Changes

- Updated dependencies [ee6fc773]
    - @khanacademy/wonder-blocks-clickable@2.3.0

## 2.2.4

### Patch Changes

- Updated dependencies [5f4a4297]
- Updated dependencies [2b96fd59]
    - @khanacademy/wonder-blocks-core@4.3.2
    - @khanacademy/wonder-blocks-clickable@2.2.7
    - @khanacademy/wonder-blocks-layout@1.4.10
    - @khanacademy/wonder-blocks-typography@1.1.32

## 2.2.3

### Patch Changes

- @khanacademy/wonder-blocks-clickable@2.2.6
- @khanacademy/wonder-blocks-core@4.3.1
- @khanacademy/wonder-blocks-layout@1.4.9
- @khanacademy/wonder-blocks-typography@1.1.31

## 2.2.2

### Patch Changes

- f74b7379: Fixes `CellCore` to set the styles properly (removed `marginLeft: auto` from accessory and expanded the content wrapper).

## 2.2.1

### Patch Changes

- eadd9c0d: Fix top vertical alignment between accessories and content

## 2.2.0

### Minor Changes

- 35b9ef9c: Add target prop to cell.

## 2.1.0

### Minor Changes

- 9819c13f: Add href prop for client-side navigation

## 2.0.2

### Patch Changes

- Updated dependencies [246a921d]
    - @khanacademy/wonder-blocks-core@4.3.0
    - @khanacademy/wonder-blocks-clickable@2.2.5
    - @khanacademy/wonder-blocks-layout@1.4.8
    - @khanacademy/wonder-blocks-typography@1.1.30

## 2.0.1

### Patch Changes

- 166ecc97: Use `aria-disabled` instead of disabled, fix focused + disabled styles.
- Updated dependencies [166ecc97]
    - @khanacademy/wonder-blocks-clickable@2.2.4

## 2.0.0

### Major Changes

- 655daa88: Renamed `BasicCell` to `CompactCell` for better clarification of this variant

### Patch Changes

- 2630d750: DetailCell: Style tweaks (changing title from bold to regular, changing vertical padding to 16px)

## 1.0.2

### Patch Changes

- @khanacademy/wonder-blocks-clickable@2.2.3
- @khanacademy/wonder-blocks-core@4.2.1
- @khanacademy/wonder-blocks-layout@1.4.7
- @khanacademy/wonder-blocks-typography@1.1.29

## 1.0.1

### Patch Changes

- Updated dependencies [901bfe82]
    - @khanacademy/wonder-blocks-clickable@2.2.2

## 1.0.0

### Major Changes

- dc6c5f05: Add DetailCell component

### Minor Changes

- dc6c5f05: Add horizontalRule, style and testId to BasicCell
- dc6c5f05: Add BasicCell and also title, leftAccessory, rightAccessory props
- dc6c5f05: Add states (active, disabled, hovered, focused, pressed), onClick and aria-label
- dc6c5f05: Adds `wonder-blocks-cell` package

### Patch Changes

- 2855fa1f: Add WB layout as a dependency
