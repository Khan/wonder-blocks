# @khanacademy/wonder-blocks-link

## 11.0.2

### Patch Changes

- 8b6afd4: Restore the `react-router` peer dependency to `5.3.4`. The previous release declared `7.18.5` by mistake, which doesn't match the `react-router-dom` `5.3.4` peer and gives consumers an unmet peer warning on install.
- Updated dependencies [8b6afd4]
    - @khanacademy/wonder-blocks-clickable@9.0.2
    - @khanacademy/wonder-blocks-core@13.1.1
    - @khanacademy/wonder-blocks-icon@7.0.2
    - @khanacademy/wonder-blocks-typography@6.0.2

## 11.0.1

### Patch Changes

- Updated dependencies [107031d]
- Updated dependencies [d06a5e6]
    - @khanacademy/wonder-blocks-core@13.1.0
    - @khanacademy/wonder-blocks-tokens@18.4.0
    - @khanacademy/wonder-blocks-clickable@9.0.1
    - @khanacademy/wonder-blocks-icon@7.0.1
    - @khanacademy/wonder-blocks-typography@6.0.1
    - @khanacademy/wonder-blocks-styles@1.0.1

## 11.0.0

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

- 0c3b48d: Migrate `Link` from Aphrodite to CSS Modules (WB-2334, CSS Modules Phase 5 /
  Wave F). The public component API is unchanged — same props, same DOM
  structure, and the same `style` override.

    - Styling now lives in `link-core.module.css`. Theming is unchanged: the font
      family and weight still come from the `--wb-c-link-*` variables that
      `build:css` emits from `src/theme/*`.
    - The start/end icon rules are nested inside the anchor's `shared` class, so
      their `vertical-align` and margins beat `PhosphorIcon`'s own rules on
      specificity rather than stylesheet load order.
    - The min-target-size hit area still uses `minTargetSizeStyles` from
      `wonder-blocks-styles`, as `Clickable` does.
    - **Behavior change for `style` overrides:** Link's hover / press / focus rules
      now sit in `@layer shared`, while a consumer's `style` still goes through
      Aphrodite (unlayered and `!important`). A consumer override of a property
      Link also changes on interaction (most commonly `color`) now applies in every
      state. Previously, Link's hover and press colours replaced it. To keep a
      different colour on hover or press, pass it in the override's `:hover` /
      `:active` keys.
    - The package now ships `dist/index.css` (auto side-effect import) and exposes
      it via the new `@khanacademy/wonder-blocks-link/css` subpath. `aphrodite` is
      dropped from `peerDependencies`.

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

## 10.5.5

### Patch Changes

- Updated dependencies [d4df210]
    - @khanacademy/wonder-blocks-tokens@18.2.1
    - @khanacademy/wonder-blocks-clickable@8.3.4
    - @khanacademy/wonder-blocks-icon@6.0.5
    - @khanacademy/wonder-blocks-styles@0.4.3
    - @khanacademy/wonder-blocks-typography@5.0.8

## 10.5.4

### Patch Changes

- Updated dependencies [6f254fe]
    - @khanacademy/wonder-blocks-tokens@18.2.0
    - @khanacademy/wonder-blocks-clickable@8.3.3
    - @khanacademy/wonder-blocks-icon@6.0.4
    - @khanacademy/wonder-blocks-styles@0.4.2
    - @khanacademy/wonder-blocks-typography@5.0.7

## 10.5.3

### Patch Changes

- Updated dependencies [53fee3b]
    - @khanacademy/wonder-blocks-config@0.7.1

## 10.5.2

### Patch Changes

- Updated dependencies [a2504f1]
- Updated dependencies [63e8d90]
    - @khanacademy/wonder-blocks-config@0.7.0

## 10.5.1

### Patch Changes

- Updated dependencies [88c9897]
    - @khanacademy/wonder-blocks-config@0.6.0

## 10.5.0

### Minor Changes

- ace2d2b: Link's external-link icon now has an accessible name by default: "(opens in a new tab)", and reads a translated one from `WonderBlocksConfigProvider`. `labels.externalIconAriaLabel` will override the built-in translation.

## 10.4.2

### Patch Changes

- Updated dependencies [cbdc909]
    - @khanacademy/wonder-blocks-tokens@18.1.0
    - @khanacademy/wonder-blocks-clickable@8.3.2
    - @khanacademy/wonder-blocks-icon@6.0.3
    - @khanacademy/wonder-blocks-styles@0.4.1
    - @khanacademy/wonder-blocks-typography@5.0.6

## 10.4.1

### Patch Changes

- 66bae92: Swap out the `::after` pseudo-element for `::before` in `minTargetSizeStyles.minTargetSize` so that Cypress doesn't claim the element is obscured by another element. `::before` paints before the element's children, so when a test targets a descendant of a `Clickable` or `Link`, `elementFromPoint` resolves to that descendant rather than to the clickable ancestor. Pointer events on a pseudo-element still target the originating element, so the 24x24 target size guarantee is unchanged.
- Updated dependencies [66bae92]
    - @khanacademy/wonder-blocks-styles@0.4.0
    - @khanacademy/wonder-blocks-clickable@8.3.1

## 10.4.0

### Minor Changes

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

### Patch Changes

- Updated dependencies [8ac496e]
    - @khanacademy/wonder-blocks-clickable@8.3.0
    - @khanacademy/wonder-blocks-styles@0.3.0

## 10.3.12

### Patch Changes

- Updated dependencies [04522d4]
- Updated dependencies [5b4fed3]
    - @khanacademy/wonder-blocks-tokens@18.0.0
    - @khanacademy/wonder-blocks-clickable@8.2.11
    - @khanacademy/wonder-blocks-icon@6.0.2
    - @khanacademy/wonder-blocks-styles@0.2.54
    - @khanacademy/wonder-blocks-typography@5.0.5
    - @khanacademy/wonder-blocks-core@12.5.0

## 10.3.11

### Patch Changes

- Updated dependencies [63dcc94]
    - @khanacademy/wonder-blocks-core@12.5.0
    - @khanacademy/wonder-blocks-clickable@8.2.10
    - @khanacademy/wonder-blocks-icon@6.0.1
    - @khanacademy/wonder-blocks-typography@5.0.4

## 10.3.10

### Patch Changes

- Updated dependencies [a1f5a09]
    - @khanacademy/wonder-blocks-icon@6.0.0

## 10.3.9

### Patch Changes

- Updated dependencies [357a19c]
- Updated dependencies [6e4158c]
    - @khanacademy/wonder-blocks-tokens@17.3.0
    - @khanacademy/wonder-blocks-clickable@8.2.9
    - @khanacademy/wonder-blocks-icon@5.3.23
    - @khanacademy/wonder-blocks-styles@0.2.53
    - @khanacademy/wonder-blocks-typography@5.0.3

## 10.3.8

### Patch Changes

- Updated dependencies [3e7925e]
    - @khanacademy/wonder-blocks-tokens@17.2.0
    - @khanacademy/wonder-blocks-clickable@8.2.8
    - @khanacademy/wonder-blocks-icon@5.3.22
    - @khanacademy/wonder-blocks-styles@0.2.52
    - @khanacademy/wonder-blocks-typography@5.0.2

## 10.3.7

### Patch Changes

- Updated dependencies [dfcf49b]
    - @khanacademy/wonder-blocks-tokens@17.1.0
    - @khanacademy/wonder-blocks-clickable@8.2.7
    - @khanacademy/wonder-blocks-icon@5.3.21
    - @khanacademy/wonder-blocks-styles@0.2.51
    - @khanacademy/wonder-blocks-typography@5.0.1

## 10.3.6

### Patch Changes

- Updated dependencies [f1cd1ce]
- Updated dependencies [9d8e5e3]
- Updated dependencies [9d8e5e3]
    - @khanacademy/wonder-blocks-icon@5.3.20
    - @khanacademy/wonder-blocks-tokens@17.0.0
    - @khanacademy/wonder-blocks-typography@5.0.0
    - @khanacademy/wonder-blocks-clickable@8.2.6
    - @khanacademy/wonder-blocks-styles@0.2.50

## 10.3.5

### Patch Changes

- Updated dependencies [0735aef]
    - @khanacademy/wonder-blocks-tokens@16.8.1
    - @khanacademy/wonder-blocks-clickable@8.2.5
    - @khanacademy/wonder-blocks-icon@5.3.19
    - @khanacademy/wonder-blocks-styles@0.2.49
    - @khanacademy/wonder-blocks-typography@4.3.9

## 10.3.4

### Patch Changes

- Updated dependencies [f13552a]
    - @khanacademy/wonder-blocks-tokens@16.8.0
    - @khanacademy/wonder-blocks-clickable@8.2.4
    - @khanacademy/wonder-blocks-icon@5.3.18
    - @khanacademy/wonder-blocks-styles@0.2.48
    - @khanacademy/wonder-blocks-typography@4.3.8

## 10.3.3

### Patch Changes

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

## 10.3.2

### Patch Changes

- Updated dependencies [d69335d]
    - @khanacademy/wonder-blocks-clickable@8.2.2
    - @khanacademy/wonder-blocks-core@12.4.4

## 10.3.1

### Patch Changes

- Updated dependencies [a676ce6]
    - @khanacademy/wonder-blocks-tokens@16.6.0
    - @khanacademy/wonder-blocks-clickable@8.2.1
    - @khanacademy/wonder-blocks-icon@5.3.16
    - @khanacademy/wonder-blocks-styles@0.2.46
    - @khanacademy/wonder-blocks-typography@4.3.6

## 10.3.0

### Minor Changes

- c97ece4: Accepts the `state` prop from the React router Link component.

### Patch Changes

- Updated dependencies [40cb70f]
- Updated dependencies [40cb70f]
- Updated dependencies [c97ece4]
    - @khanacademy/wonder-blocks-core@12.4.4
    - @khanacademy/wonder-blocks-clickable@8.2.0
    - @khanacademy/wonder-blocks-icon@5.3.15
    - @khanacademy/wonder-blocks-typography@4.3.5

## 10.2.0

### Minor Changes

- 27a211d: Add support for SYL Dark theme

### Patch Changes

- Updated dependencies [44bde5e]
- Updated dependencies [27a211d]
    - @khanacademy/wonder-blocks-tokens@16.5.0
    - @khanacademy/wonder-blocks-clickable@8.1.10
    - @khanacademy/wonder-blocks-icon@5.3.14
    - @khanacademy/wonder-blocks-styles@0.2.45
    - @khanacademy/wonder-blocks-typography@4.3.4

## 10.1.11

### Patch Changes

- Updated dependencies [245229a]
    - @khanacademy/wonder-blocks-tokens@16.4.1
    - @khanacademy/wonder-blocks-clickable@8.1.9
    - @khanacademy/wonder-blocks-icon@5.3.13
    - @khanacademy/wonder-blocks-styles@0.2.44
    - @khanacademy/wonder-blocks-typography@4.3.3

## 10.1.10

### Patch Changes

- 0fadf9f: Migrate internal usage of the deprecated `spacing` primitive token to the
  `sizing` token. No public API or visual changes — each `spacing.<name>`
  value maps 1:1 to a `sizing.size_<n>` token with the same rendered value.
  A handful of internal `Strut` usages are replaced with CSS `gap` /
  `margin` (since `sizing.X` is a CSS variable string at runtime, not a
  number). Layout-spec and SVG sites that genuinely need JS numbers use
  hardcoded values that mirror the matching `sizing.size_*` tokens (with
  comments). Prep for removal of the `spacing` export in a future major
  release of `@khanacademy/wonder-blocks-tokens`.
- Updated dependencies [c1c74df]
- Updated dependencies [72c5272]
    - @khanacademy/wonder-blocks-tokens@16.4.0
    - @khanacademy/wonder-blocks-clickable@8.1.8
    - @khanacademy/wonder-blocks-icon@5.3.12
    - @khanacademy/wonder-blocks-styles@0.2.43
    - @khanacademy/wonder-blocks-typography@4.3.2

## 10.1.9

### Patch Changes

- Updated dependencies [40f217b]
    - @khanacademy/wonder-blocks-tokens@16.3.0
    - @khanacademy/wonder-blocks-clickable@8.1.7
    - @khanacademy/wonder-blocks-icon@5.3.11
    - @khanacademy/wonder-blocks-styles@0.2.42
    - @khanacademy/wonder-blocks-typography@4.3.1

## 10.1.8

### Patch Changes

- Updated dependencies [488728a]
- Updated dependencies [00e6dda]
    - @khanacademy/wonder-blocks-tokens@16.2.0
    - @khanacademy/wonder-blocks-typography@4.3.0
    - @khanacademy/wonder-blocks-clickable@8.1.6
    - @khanacademy/wonder-blocks-icon@5.3.10
    - @khanacademy/wonder-blocks-styles@0.2.41

## 10.1.7

### Patch Changes

- Updated dependencies [358eb9b]
    - @khanacademy/wonder-blocks-tokens@16.1.0
    - @khanacademy/wonder-blocks-clickable@8.1.5
    - @khanacademy/wonder-blocks-icon@5.3.9
    - @khanacademy/wonder-blocks-styles@0.2.40
    - @khanacademy/wonder-blocks-typography@4.2.31

## 10.1.6

### Patch Changes

- Updated dependencies [c75abe9]
- Updated dependencies [c75abe9]
- Updated dependencies [530d692]
    - @khanacademy/wonder-blocks-tokens@16.0.0
    - @khanacademy/wonder-blocks-clickable@8.1.4
    - @khanacademy/wonder-blocks-icon@5.3.8
    - @khanacademy/wonder-blocks-styles@0.2.39
    - @khanacademy/wonder-blocks-typography@4.2.30

## 10.1.5

### Patch Changes

- Updated dependencies [12e04c3]
    - @khanacademy/wonder-blocks-clickable@8.1.3

## 10.1.4

### Patch Changes

- a633e23: Link: Removes unnecessary aria-hidden on start and end icon. This opens up the
  option to add an accessible name to the icon if needed. By default, the start
  icon isn't included in the accessibility tree because PhosphorIcon renders a
  `span`and needs `role="image"` and the `aria-label` set explicitly.

## 10.1.3

### Patch Changes

- Updated dependencies [8bb7ada]
    - @khanacademy/wonder-blocks-tokens@15.0.0
    - @khanacademy/wonder-blocks-clickable@8.1.2
    - @khanacademy/wonder-blocks-icon@5.3.7
    - @khanacademy/wonder-blocks-styles@0.2.38
    - @khanacademy/wonder-blocks-typography@4.2.29

## 10.1.2

### Patch Changes

- Updated dependencies [d6ae5fb]
    - @khanacademy/wonder-blocks-core@12.4.3
    - @khanacademy/wonder-blocks-clickable@8.1.1
    - @khanacademy/wonder-blocks-icon@5.3.6
    - @khanacademy/wonder-blocks-styles@0.2.37
    - @khanacademy/wonder-blocks-tokens@14.1.3
    - @khanacademy/wonder-blocks-typography@4.2.28

## 10.1.1

### Patch Changes

- Updated dependencies [6e257eb]
    - @khanacademy/wonder-blocks-clickable@8.1.0

## 10.1.0

### Minor Changes

- ca1cc9f: Link: Removes default aria label for external icon

## 10.0.7

### Patch Changes

- d483d86: External Icon in Link communicates '(opens in a new tab)' to screen readers by default and allows overrides to support internationalization.

## 10.0.6

### Patch Changes

- Updated dependencies [70d6c08]
    - @khanacademy/wonder-blocks-tokens@14.1.3
    - @khanacademy/wonder-blocks-clickable@8.0.5
    - @khanacademy/wonder-blocks-icon@5.3.5
    - @khanacademy/wonder-blocks-styles@0.2.37
    - @khanacademy/wonder-blocks-typography@4.2.27

## 10.0.5

### Patch Changes

- 8a36c70: Re-publish to publish with Trusted Publishing
- 3e0d137: Re-publishing via Trusted Publishing
- Updated dependencies [8a36c70]
- Updated dependencies [3e0d137]
    - @khanacademy/wonder-blocks-clickable@8.0.4
    - @khanacademy/wonder-blocks-core@12.4.2
    - @khanacademy/wonder-blocks-icon@5.3.4
    - @khanacademy/wonder-blocks-styles@0.2.36
    - @khanacademy/wonder-blocks-tokens@14.1.2
    - @khanacademy/wonder-blocks-typography@4.2.26

## 10.0.4

### Patch Changes

- Updated dependencies [540371d]
    - @khanacademy/wonder-blocks-tokens@14.1.1
    - @khanacademy/wonder-blocks-clickable@8.0.3
    - @khanacademy/wonder-blocks-icon@5.3.3
    - @khanacademy/wonder-blocks-styles@0.2.35
    - @khanacademy/wonder-blocks-typography@4.2.25

## 10.0.3

### Patch Changes

- Updated dependencies [272bf31]
    - @khanacademy/wonder-blocks-tokens@14.1.0
    - @khanacademy/wonder-blocks-clickable@8.0.2
    - @khanacademy/wonder-blocks-icon@5.3.2
    - @khanacademy/wonder-blocks-styles@0.2.34
    - @khanacademy/wonder-blocks-typography@4.2.24

## 10.0.2

### Patch Changes

- 6d5c485: Include provenance information when publishing to npmjs
- Updated dependencies [6d5c485]
    - @khanacademy/wonder-blocks-clickable@8.0.1
    - @khanacademy/wonder-blocks-core@12.4.1
    - @khanacademy/wonder-blocks-icon@5.3.1
    - @khanacademy/wonder-blocks-styles@0.2.33
    - @khanacademy/wonder-blocks-tokens@14.0.1
    - @khanacademy/wonder-blocks-typography@4.2.23

## 10.0.1

### Patch Changes

- Updated dependencies [44f77b7]
    - @khanacademy/wonder-blocks-icon@5.3.0

## 10.0.0

### Major Changes

- 59e0211: Removes `light` prop as we no longer recommend it. Note: Please use actionStyles.inverse instead.

### Patch Changes

- Updated dependencies [59e0211]
    - @khanacademy/wonder-blocks-clickable@8.0.0

## 9.2.4

### Patch Changes

- Updated dependencies [6963849]
- Updated dependencies [f627dca]
    - @khanacademy/wonder-blocks-tokens@14.0.0
    - @khanacademy/wonder-blocks-clickable@7.1.26
    - @khanacademy/wonder-blocks-icon@5.2.20
    - @khanacademy/wonder-blocks-styles@0.2.32
    - @khanacademy/wonder-blocks-typography@4.2.22

## 9.2.3

### Patch Changes

- Updated dependencies [ede6085]
- Updated dependencies [a70f274]
    - @khanacademy/wonder-blocks-tokens@13.0.0
    - @khanacademy/wonder-blocks-clickable@7.1.25
    - @khanacademy/wonder-blocks-icon@5.2.19
    - @khanacademy/wonder-blocks-styles@0.2.31
    - @khanacademy/wonder-blocks-typography@4.2.21

## 9.2.2

### Patch Changes

- Updated dependencies [1feec01]
    - @khanacademy/wonder-blocks-styles@0.2.30
    - @khanacademy/wonder-blocks-tokens@12.2.1
    - @khanacademy/wonder-blocks-clickable@7.1.24
    - @khanacademy/wonder-blocks-icon@5.2.18
    - @khanacademy/wonder-blocks-typography@4.2.20

## 9.2.1

### Patch Changes

- aa6ad92: Move away from using `foreground.inverse` and `border.inverse` tokens in favour of the new knockout tokens
- Updated dependencies [5a02279]
- Updated dependencies [aa6ad92]
- Updated dependencies [aa6ad92]
- Updated dependencies [aa6ad92]
    - @khanacademy/wonder-blocks-tokens@12.2.0
    - @khanacademy/wonder-blocks-clickable@7.1.23
    - @khanacademy/wonder-blocks-styles@0.2.29
    - @khanacademy/wonder-blocks-icon@5.2.17
    - @khanacademy/wonder-blocks-typography@4.2.19

## 9.2.0

### Minor Changes

- 4aad557: Add font theming to Link and Breadcrumbs with links

### Patch Changes

- Updated dependencies [4aad557]
    - @khanacademy/wonder-blocks-tokens@12.1.0
    - @khanacademy/wonder-blocks-clickable@7.1.22
    - @khanacademy/wonder-blocks-icon@5.2.16
    - @khanacademy/wonder-blocks-styles@0.2.28
    - @khanacademy/wonder-blocks-typography@4.2.18

## 9.1.21

### Patch Changes

- Updated dependencies [1334e74]
    - @khanacademy/wonder-blocks-core@12.4.0
    - @khanacademy/wonder-blocks-clickable@7.1.21
    - @khanacademy/wonder-blocks-icon@5.2.15

## 9.1.20

### Patch Changes

- Updated dependencies [e559ab0]
- Updated dependencies [98f4272]
- Updated dependencies [b3dd28f]
- Updated dependencies [3c3d8fb]
    - @khanacademy/wonder-blocks-tokens@12.0.2
    - @khanacademy/wonder-blocks-clickable@7.1.20
    - @khanacademy/wonder-blocks-icon@5.2.14

## 9.1.19

### Patch Changes

- Updated dependencies [9aad939]
    - @khanacademy/wonder-blocks-tokens@12.0.1
    - @khanacademy/wonder-blocks-clickable@7.1.19
    - @khanacademy/wonder-blocks-icon@5.2.13

## 9.1.18

### Patch Changes

- Updated dependencies [eafcfa3]
- Updated dependencies [956f8bd]
- Updated dependencies [eafcfa3]
- Updated dependencies [b42b694]
- Updated dependencies [956f8bd]
    - @khanacademy/wonder-blocks-tokens@12.0.0
    - @khanacademy/wonder-blocks-clickable@7.1.18
    - @khanacademy/wonder-blocks-icon@5.2.12

## 9.1.17

### Patch Changes

- Updated dependencies [03415d1]
    - @khanacademy/wonder-blocks-tokens@11.4.1
    - @khanacademy/wonder-blocks-clickable@7.1.17
    - @khanacademy/wonder-blocks-icon@5.2.11

## 9.1.16

### Patch Changes

- Updated dependencies [4d207b1]
    - @khanacademy/wonder-blocks-tokens@11.4.0
    - @khanacademy/wonder-blocks-clickable@7.1.16
    - @khanacademy/wonder-blocks-icon@5.2.10

## 9.1.15

### Patch Changes

- Updated dependencies [7cd0ebf]
- Updated dependencies [51b6e69]
- Updated dependencies [51b6e69]
    - @khanacademy/wonder-blocks-tokens@11.3.1
    - @khanacademy/wonder-blocks-clickable@7.1.15
    - @khanacademy/wonder-blocks-icon@5.2.9

## 9.1.14

### Patch Changes

- Updated dependencies [a98fe6c]
- Updated dependencies [e21e448]
- Updated dependencies [dddbe55]
    - @khanacademy/wonder-blocks-tokens@11.3.0
    - @khanacademy/wonder-blocks-clickable@7.1.14
    - @khanacademy/wonder-blocks-icon@5.2.8

## 9.1.13

### Patch Changes

- Updated dependencies [d8716ab]
    - @khanacademy/wonder-blocks-tokens@11.2.2
    - @khanacademy/wonder-blocks-clickable@7.1.13
    - @khanacademy/wonder-blocks-icon@5.2.7

## 9.1.12

### Patch Changes

- Updated dependencies [de9435a]
- Updated dependencies [f50aafc]
    - @khanacademy/wonder-blocks-tokens@11.2.1
    - @khanacademy/wonder-blocks-clickable@7.1.12
    - @khanacademy/wonder-blocks-icon@5.2.6

## 9.1.11

### Patch Changes

- Updated dependencies [e457d8c]
    - @khanacademy/wonder-blocks-tokens@11.2.0
    - @khanacademy/wonder-blocks-clickable@7.1.11
    - @khanacademy/wonder-blocks-icon@5.2.5

## 9.1.10

### Patch Changes

- Updated dependencies [f26858a]
    - @khanacademy/wonder-blocks-tokens@11.1.1
    - @khanacademy/wonder-blocks-clickable@7.1.10
    - @khanacademy/wonder-blocks-icon@5.2.4

## 9.1.9

### Patch Changes

- Updated dependencies [0f4f771]
    - @khanacademy/wonder-blocks-tokens@11.1.0
    - @khanacademy/wonder-blocks-clickable@7.1.9
    - @khanacademy/wonder-blocks-icon@5.2.3

## 9.1.8

### Patch Changes

- Updated dependencies [1ac2ba7]
- Updated dependencies [0cb7a69]
- Updated dependencies [cbf58b0]
- Updated dependencies [cbf58b0]
    - @khanacademy/wonder-blocks-tokens@11.0.0
    - @khanacademy/wonder-blocks-icon@5.2.2
    - @khanacademy/wonder-blocks-clickable@7.1.8

## 9.1.7

### Patch Changes

- Updated dependencies [7811eb1]
    - @khanacademy/wonder-blocks-tokens@10.6.0
    - @khanacademy/wonder-blocks-clickable@7.1.7
    - @khanacademy/wonder-blocks-icon@5.2.1

## 9.1.6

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

## 9.1.5

### Patch Changes

- 1c3c335: Use `semanticColor.link` tokens
- 9bacc1a: Replaces all existing `semanticColor.border` references to use `semanticColor.core.border`
- 7abcccf: Replace call sites to use `core.background` instead of `action`.
- Updated dependencies [b1ee2b4]
- Updated dependencies [7abcccf]
- Updated dependencies [9bacc1a]
- Updated dependencies [9bacc1a]
- Updated dependencies [7abcccf]
- Updated dependencies [1c3c335]
- Updated dependencies [689f5d3]
    - @khanacademy/wonder-blocks-tokens@10.4.0
    - @khanacademy/wonder-blocks-clickable@7.1.5

## 9.1.4

### Patch Changes

- Updated dependencies [dd76e7c]
    - @khanacademy/wonder-blocks-tokens@10.3.0
    - @khanacademy/wonder-blocks-clickable@7.1.4
    - @khanacademy/wonder-blocks-core@12.3.0
    - @khanacademy/wonder-blocks-icon@5.1.4

## 9.1.3

### Patch Changes

- Updated dependencies [1338494]
    - @khanacademy/wonder-blocks-tokens@10.2.1
    - @khanacademy/wonder-blocks-clickable@7.1.3

## 9.1.2

### Patch Changes

- Updated dependencies [c7d95bf]
- Updated dependencies [668093b]
    - @khanacademy/wonder-blocks-tokens@10.2.0
    - @khanacademy/wonder-blocks-clickable@7.1.2
    - @khanacademy/wonder-blocks-core@12.3.0
    - @khanacademy/wonder-blocks-icon@5.1.4

## 9.1.1

### Patch Changes

- Updated dependencies [a1be4c5]
- Updated dependencies [d00a6f1]
- Updated dependencies [abf5496]
- Updated dependencies [812c167]
    - @khanacademy/wonder-blocks-tokens@10.1.0
    - @khanacademy/wonder-blocks-clickable@7.1.1

## 9.1.0

### Minor Changes

- 38042e2: Add `viewTransition` prop to support ReactRouter's v6 `Link.viewTransition` prop which supports the View Transitions API. See https://reactrouter.com/6.30.0/components/link#viewtransition

### Patch Changes

- Updated dependencies [28fa0c0]
- Updated dependencies [28fa0c0]
- Updated dependencies [38042e2]
    - @khanacademy/wonder-blocks-core@12.3.0
    - @khanacademy/wonder-blocks-clickable@7.1.0
    - @khanacademy/wonder-blocks-icon@5.1.4

## 9.0.4

### Patch Changes

- Updated dependencies [b9e4946]
    - @khanacademy/wonder-blocks-tokens@10.0.0
    - @khanacademy/wonder-blocks-clickable@7.0.4
    - @khanacademy/wonder-blocks-core@12.2.1
    - @khanacademy/wonder-blocks-icon@5.1.3

## 9.0.3

### Patch Changes

- Updated dependencies [2656fd4]
- Updated dependencies [6018552]
- Updated dependencies [7bbf311]
- Updated dependencies [7f79943]
    - @khanacademy/wonder-blocks-tokens@9.0.0
    - @khanacademy/wonder-blocks-clickable@7.0.3

## 9.0.2

### Patch Changes

- e63adea: Update `border.width` tokens to use new naming conventions.
- Updated dependencies [e63adea]
- Updated dependencies [e63adea]
    - @khanacademy/wonder-blocks-tokens@8.0.0
    - @khanacademy/wonder-blocks-clickable@7.0.2

## 9.0.1

### Patch Changes

- e8ccf60: Update `borderRadius` styles to use new `border.radius` tokens
- e8ccf60: Update focus outline to use `radius.radius_040` (4px, 0.4rem) instead of `3px`.
- Updated dependencies [e8ccf60]
    - @khanacademy/wonder-blocks-tokens@7.0.0
    - @khanacademy/wonder-blocks-clickable@7.0.1

## 9.0.0

### Major Changes

- 38c926c: Upgrade WB to using react-router-dom-v5-compat.

### Patch Changes

- Updated dependencies [38c926c]
    - @khanacademy/wonder-blocks-clickable@7.0.0
    - @khanacademy/wonder-blocks-core@12.2.1

## 8.0.4

### Patch Changes

- Updated dependencies [24bf12f]
    - @khanacademy/wonder-blocks-tokens@6.0.0
    - @khanacademy/wonder-blocks-clickable@6.1.6

## 8.0.3

### Patch Changes

- Updated dependencies [3dc5dac]
    - @khanacademy/wonder-blocks-tokens@5.2.0
    - @khanacademy/wonder-blocks-clickable@6.1.5

## 8.0.2

### Patch Changes

- 1d7be37: Use pnpm catalog to pin dependency versions across packages
- Updated dependencies [1d7be37]
- Updated dependencies [999101f]
    - @khanacademy/wonder-blocks-clickable@6.1.4
    - @khanacademy/wonder-blocks-core@12.2.1
    - @khanacademy/wonder-blocks-icon@5.1.3
    - @khanacademy/wonder-blocks-tokens@5.1.1

## 8.0.1

### Patch Changes

- Updated dependencies [507cf2f]
    - @khanacademy/wonder-blocks-tokens@5.1.0
    - @khanacademy/wonder-blocks-clickable@6.1.3

## 8.0.0

### Major Changes

- 762f749: Remove `kind` prop as the `secondary` variant is now dropped.
- b6d77dc: Removes the `visitable` prop as it is not used. Also, removed as per design recommendation for privacy purposes.

### Patch Changes

- 5655b9f: Switch to use `focus.outer` semanticColor token
- beb09cd: Update Link to use CSS pseudo-classes (:hover, :focus-visible, :active) instead of JS driven states (hovered, focused, pressed).
- 5bd2a95: Internal `Link` refactor to use `semanticColor` tokens intead of `color`. Also moved the link colors to an object to prepare this for an upcoming theme integration"
- 8f53293: Rename action tokens: `filled` -> `primary`, `outlined` -> `secondary`.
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
    - @khanacademy/wonder-blocks-icon@5.1.2

## 7.1.1

### Patch Changes

- ee8d95a: Rollback rollup version from v4 to v2 to prevent an issue with CJS builds in unit tests
- Updated dependencies [ee8d95a]
    - @khanacademy/wonder-blocks-clickable@6.1.1
    - @khanacademy/wonder-blocks-core@12.1.1
    - @khanacademy/wonder-blocks-icon@5.1.1
    - @khanacademy/wonder-blocks-tokens@4.2.1

## 7.1.0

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
    - @khanacademy/wonder-blocks-tokens@4.2.0

## 7.0.8

### Patch Changes

- Updated dependencies [0199324d]
    - @khanacademy/wonder-blocks-clickable@6.0.0
    - @khanacademy/wonder-blocks-core@12.0.0
    - @khanacademy/wonder-blocks-icon@5.0.6

## 7.0.7

### Patch Changes

- Updated dependencies [8cfaeab0]
- Updated dependencies [c162abb4]
    - @khanacademy/wonder-blocks-tokens@4.1.0
    - @khanacademy/wonder-blocks-clickable@5.0.7

## 7.0.6

### Patch Changes

- Updated dependencies [0de25cd8]
    - @khanacademy/wonder-blocks-tokens@4.0.0
    - @khanacademy/wonder-blocks-clickable@5.0.6

## 7.0.5

### Patch Changes

- Updated dependencies [7516b239]
    - @khanacademy/wonder-blocks-core@11.1.0
    - @khanacademy/wonder-blocks-clickable@5.0.5
    - @khanacademy/wonder-blocks-icon@5.0.5

## 7.0.4

### Patch Changes

- 11a0f5c6: No functional changes. Adding prepublishOnly script.
- Updated dependencies [11a0f5c6]
    - @khanacademy/wonder-blocks-clickable@5.0.4
    - @khanacademy/wonder-blocks-tokens@3.0.1
    - @khanacademy/wonder-blocks-core@11.0.1
    - @khanacademy/wonder-blocks-icon@5.0.4

## 7.0.3

### Patch Changes

- Updated dependencies [d23c9c5f]
    - @khanacademy/wonder-blocks-core@11.0.0
    - @khanacademy/wonder-blocks-clickable@5.0.3
    - @khanacademy/wonder-blocks-icon@5.0.3

## 7.0.2

### Patch Changes

- Updated dependencies [b6009b77]
- Updated dependencies [897686bc]
- Updated dependencies [56d961f1]
    - @khanacademy/wonder-blocks-core@10.0.0
    - @khanacademy/wonder-blocks-clickable@5.0.2
    - @khanacademy/wonder-blocks-icon@5.0.2

## 7.0.1

### Patch Changes

- Updated dependencies [f4abd572]
    - @khanacademy/wonder-blocks-core@9.0.0
    - @khanacademy/wonder-blocks-clickable@5.0.1
    - @khanacademy/wonder-blocks-icon@5.0.1

## 7.0.0

### Major Changes

- e6abdd17: Upgrade to React 18

### Patch Changes

- Updated dependencies [e6abdd17]
    - @khanacademy/wonder-blocks-core@8.0.0
    - @khanacademy/wonder-blocks-clickable@5.0.0
    - @khanacademy/wonder-blocks-icon@5.0.0
    - @khanacademy/wonder-blocks-tokens@3.0.0

## 6.1.10

### Patch Changes

- Updated dependencies [c1110599]
    - @khanacademy/wonder-blocks-icon@4.2.0

## 6.1.9

### Patch Changes

- Updated dependencies [6999fd39]
    - @khanacademy/wonder-blocks-tokens@2.1.0
    - @khanacademy/wonder-blocks-clickable@4.2.9

## 6.1.8

### Patch Changes

- 02a1b298: Make sure we don't package tsconfig and tsbuildinfo files
- Updated dependencies [02a1b298]
    - @khanacademy/wonder-blocks-clickable@4.2.8
    - @khanacademy/wonder-blocks-core@7.0.1
    - @khanacademy/wonder-blocks-icon@4.1.5
    - @khanacademy/wonder-blocks-tokens@2.0.1

## 6.1.7

### Patch Changes

- Updated dependencies [07f7f407]
    - @khanacademy/wonder-blocks-core@7.0.0
    - @khanacademy/wonder-blocks-clickable@4.2.7
    - @khanacademy/wonder-blocks-icon@4.1.4

## 6.1.6

### Patch Changes

- f17dc1ee: Change Link to define color.pink internally
- Updated dependencies [f17dc1ee]
- Updated dependencies [991eb43f]
    - @khanacademy/wonder-blocks-tokens@2.0.0
    - @khanacademy/wonder-blocks-clickable@4.2.6

## 6.1.5

### Patch Changes

- 559e82d5: Update to build tooling, generating smaller output
- Updated dependencies [559e82d5]
    - @khanacademy/wonder-blocks-clickable@4.2.5
    - @khanacademy/wonder-blocks-core@6.4.3
    - @khanacademy/wonder-blocks-icon@4.1.3
    - @khanacademy/wonder-blocks-tokens@1.3.1

## 6.1.4

### Patch Changes

- Updated dependencies [eab37b8b]
    - @khanacademy/wonder-blocks-core@6.4.2
    - @khanacademy/wonder-blocks-clickable@4.2.4
    - @khanacademy/wonder-blocks-icon@4.1.2

## 6.1.3

### Patch Changes

- Updated dependencies [f099cf87]
    - @khanacademy/wonder-blocks-clickable@4.2.3

## 6.1.2

### Patch Changes

- Updated dependencies [5dfac06e]
    - @khanacademy/wonder-blocks-core@6.4.1
    - @khanacademy/wonder-blocks-clickable@4.2.2
    - @khanacademy/wonder-blocks-icon@4.1.1

## 6.1.1

### Patch Changes

- Updated dependencies [9bfeead9]
    - @khanacademy/wonder-blocks-tokens@1.3.0
    - @khanacademy/wonder-blocks-clickable@4.2.1

## 6.1.0

### Minor Changes

- 58075352: Change testId to render the default Testing Library HTML attribute: data-testid (was data-test-id)

### Patch Changes

- Updated dependencies [58075352]
    - @khanacademy/wonder-blocks-clickable@4.2.0
    - @khanacademy/wonder-blocks-core@6.4.0
    - @khanacademy/wonder-blocks-icon@4.1.0

## 6.0.11

### Patch Changes

- 874081aa: Remove wonder-blocks-color dependency in favor of wonder-blocks-tokens
- Updated dependencies [874081aa]
- Updated dependencies [874081aa]
- Updated dependencies [a9bf603a]
    - @khanacademy/wonder-blocks-tokens@1.2.0
    - @khanacademy/wonder-blocks-clickable@4.1.3

## 6.0.10

### Patch Changes

- Updated dependencies [e6433bee]
    - @khanacademy/wonder-blocks-clickable@4.1.2

## 6.0.9

### Patch Changes

- Updated dependencies [4cfb4977]
    - @khanacademy/wonder-blocks-tokens@1.1.0
    - @khanacademy/wonder-blocks-clickable@4.1.1

## 6.0.8

### Patch Changes

- Updated dependencies [60fdac1c]
    - @khanacademy/wonder-blocks-clickable@4.1.0

## 6.0.7

### Patch Changes

- Updated dependencies [e83f8991]
    - @khanacademy/wonder-blocks-tokens@1.0.0
    - @khanacademy/wonder-blocks-clickable@4.0.14

## 6.0.6

### Patch Changes

- 60aba5b8: Update internal spacing references (from wb-spacing to wb-tokens)
- 7c51f377: Migrate wb-color imports to use tokens.color
- Updated dependencies [7cd7f6cc]
- Updated dependencies [7c51f377]
- Updated dependencies [7c51f377]
    - @khanacademy/wonder-blocks-tokens@0.2.0
    - @khanacademy/wonder-blocks-clickable@4.0.13

## 6.0.5

### Patch Changes

- Updated dependencies [23ab9f8c]
- Updated dependencies [6df21f71]
    - @khanacademy/wonder-blocks-icon@4.0.1
    - @khanacademy/wonder-blocks-core@6.3.1
    - @khanacademy/wonder-blocks-clickable@4.0.12

## 6.0.4

### Patch Changes

- Updated dependencies [171e3b01]
    - @khanacademy/wonder-blocks-icon@4.0.0

## 6.0.3

### Patch Changes

- Updated dependencies [96f675d2]
    - @khanacademy/wonder-blocks-icon@3.0.0

## 6.0.2

### Patch Changes

- Updated dependencies [6b8bf8d5]
    - @khanacademy/wonder-blocks-clickable@4.0.11

## 6.0.1

### Patch Changes

- Updated dependencies [7b24db93]
    - @khanacademy/wonder-blocks-clickable@4.0.10

## 6.0.0

### Major Changes

- d65b6000: Add support to PhosphorIcon in Link

## 5.0.10

### Patch Changes

- Updated dependencies [7055ca94]
    - @khanacademy/wonder-blocks-core@6.3.0
    - @khanacademy/wonder-blocks-clickable@4.0.9
    - @khanacademy/wonder-blocks-icon@2.2.1

## 5.0.9

### Patch Changes

- Updated dependencies [ea0e7c02]
    - @khanacademy/wonder-blocks-icon@2.2.0

## 5.0.8

### Patch Changes

- Updated dependencies [48d3c7e9]
    - @khanacademy/wonder-blocks-color@3.0.0
    - @khanacademy/wonder-blocks-clickable@4.0.8

## 5.0.7

### Patch Changes

- Updated dependencies [80cab317]
    - @khanacademy/wonder-blocks-clickable@4.0.7

## 5.0.6

### Patch Changes

- Updated dependencies [4b97b9a2]
    - @khanacademy/wonder-blocks-core@6.2.0
    - @khanacademy/wonder-blocks-clickable@4.0.6
    - @khanacademy/wonder-blocks-icon@2.1.6

## 5.0.5

### Patch Changes

- Updated dependencies [2871f0a9]
    - @khanacademy/wonder-blocks-core@6.1.1
    - @khanacademy/wonder-blocks-clickable@4.0.5
    - @khanacademy/wonder-blocks-icon@2.1.5

## 5.0.4

### Patch Changes

- Updated dependencies [efb59c29]
- Updated dependencies [834855e5]
- Updated dependencies [8bc40ed2]
    - @khanacademy/wonder-blocks-core@6.1.0
    - @khanacademy/wonder-blocks-clickable@4.0.4
    - @khanacademy/wonder-blocks-icon@2.1.4

## 5.0.3

### Patch Changes

- Updated dependencies [f19da46e]
    - @khanacademy/wonder-blocks-core@6.0.2
    - @khanacademy/wonder-blocks-clickable@4.0.3
    - @khanacademy/wonder-blocks-icon@2.1.3

## 5.0.2

### Patch Changes

- Updated dependencies [8dc4a5a3]
- Updated dependencies [1920feb8]
    - @khanacademy/wonder-blocks-clickable@4.0.2
    - @khanacademy/wonder-blocks-core@6.0.1
    - @khanacademy/wonder-blocks-icon@2.1.2

## 5.0.1

### Patch Changes

- Updated dependencies [f230b267]
    - @khanacademy/wonder-blocks-clickable@4.0.1

## 5.0.0

### Major Changes

- 674a1e5c: Props are using discriminated union types to prevent invalid combinations of props

### Patch Changes

- 674a1e5c: We're no longer building flow types
- Updated dependencies [8c77f29d]
- Updated dependencies [674a1e5c]
- Updated dependencies [674a1e5c]
- Updated dependencies [674a1e5c]
    - @khanacademy/wonder-blocks-clickable@4.0.0
    - @khanacademy/wonder-blocks-core@6.0.0
    - @khanacademy/wonder-blocks-icon@2.1.1

## 4.4.0

### Minor Changes

- ec6a33a4: Forward refs in Icon
  Use Icon type instead of IconAsset for startIcon and endIcon in Link

### Patch Changes

- Updated dependencies [ec6a33a4]
- Updated dependencies [1344436f]
    - @khanacademy/wonder-blocks-icon@2.1.0
    - @khanacademy/wonder-blocks-core@5.4.0
    - @khanacademy/wonder-blocks-clickable@3.1.3

## 4.3.1

### Patch Changes

- 9f3752d4: Used named functions in componenets with forwarded refs
- Updated dependencies [9f3752d4]
    - @khanacademy/wonder-blocks-core@5.3.1
    - @khanacademy/wonder-blocks-clickable@3.1.2
    - @khanacademy/wonder-blocks-icon@2.0.15

## 4.3.0

### Minor Changes

- c31cdaac: Add ref forwarding to Link

### Patch Changes

- Updated dependencies [c37b99aa]
- Updated dependencies [c4cef3e6]
    - @khanacademy/wonder-blocks-core@5.3.0
    - @khanacademy/wonder-blocks-clickable@3.1.1
    - @khanacademy/wonder-blocks-icon@2.0.14

## 4.2.8

### Patch Changes

- b88a4959: Vertically aligned inline text links with icons
- Updated dependencies [ad8beb23]
    - @khanacademy/wonder-blocks-clickable@3.1.0

## 4.2.7

### Patch Changes

- Updated dependencies [d4c412b5]
    - @khanacademy/wonder-blocks-core@5.2.3
    - @khanacademy/wonder-blocks-clickable@3.0.13
    - @khanacademy/wonder-blocks-icon@2.0.13

## 4.2.6

### Patch Changes

- Updated dependencies [64a188e3]
    - @khanacademy/wonder-blocks-core@5.2.2
    - @khanacademy/wonder-blocks-clickable@3.0.12
    - @khanacademy/wonder-blocks-icon@2.0.12

## 4.2.5

### Patch Changes

- Updated dependencies [5a1ea891]
- Updated dependencies [df9a10aa]
    - @khanacademy/wonder-blocks-core@5.2.1
    - @khanacademy/wonder-blocks-clickable@3.0.11
    - @khanacademy/wonder-blocks-icon@2.0.11

## 4.2.4

### Patch Changes

- fa70c895: Remove all TypeScript error suppressions on JSX attributes
- Updated dependencies [fa70c895]
- Updated dependencies [19ab0408]
- Updated dependencies [fa70c895]
    - @khanacademy/wonder-blocks-core@5.2.0
    - @khanacademy/wonder-blocks-clickable@3.0.10
    - @khanacademy/wonder-blocks-icon@2.0.10

## 4.2.3

### Patch Changes

- 7e30a174: Update link alignment with icons and remove external icon if path is relative

## 4.2.2

### Patch Changes

- cf4aca8d: Remove span element from link without icons

## 4.2.1

### Patch Changes

- 6a026e35: Fix link style

## 4.2.0

### Minor Changes

- ef08a547: Adds start and end icon props to link

### Patch Changes

- 3686db61: Stop showing a focus outline on the first link when revisiting a tab

## 4.1.0

### Minor Changes

- ba1a0362: add title prop to link
- b1ea80f0: Adds external icon to link when `target='_blank'`

### Patch Changes

- Updated dependencies [3c400719]
- Updated dependencies [a6164ed0]
    - @khanacademy/wonder-blocks-core@5.1.0
    - @khanacademy/wonder-blocks-clickable@3.0.9
    - @khanacademy/wonder-blocks-icon@2.0.9

## 4.0.8

### Patch Changes

- @khanacademy/wonder-blocks-clickable@3.0.8

## 4.0.7

### Patch Changes

- @khanacademy/wonder-blocks-clickable@3.0.7

## 4.0.6

### Patch Changes

- c20f48f3: Don't transpile classes when building bundles
- Updated dependencies [c20f48f3]
    - @khanacademy/wonder-blocks-clickable@3.0.6
    - @khanacademy/wonder-blocks-core@5.0.4

## 4.0.5

### Patch Changes

- @khanacademy/wonder-blocks-clickable@3.0.5

## 4.0.4

### Patch Changes

- @khanacademy/wonder-blocks-clickable@3.0.4

## 4.0.3

### Patch Changes

- Updated dependencies [b281e2eb]
    - @khanacademy/wonder-blocks-core@5.0.3
    - @khanacademy/wonder-blocks-clickable@3.0.3

## 4.0.2

### Patch Changes

- Updated dependencies [21ce20c7]
    - @khanacademy/wonder-blocks-core@5.0.2
    - @khanacademy/wonder-blocks-clickable@3.0.2

## 4.0.1

### Patch Changes

- ccb6fe00: Miscellaneous TS type fixes
- d4c2b18c: Fix a variety of issues with Flow types generated by flowgen
- Updated dependencies [ccb6fe00]
- Updated dependencies [d4c2b18c]
    - @khanacademy/wonder-blocks-clickable@3.0.1
    - @khanacademy/wonder-blocks-core@5.0.1
    - @khanacademy/wonder-blocks-color@2.0.1

## 4.0.0

### Major Changes

- 1ca4d7e3: Fix minor issue with generate Flow types (this is a major bump b/c I forgot to do one after doing the TS conversion)

### Patch Changes

- Updated dependencies [1ca4d7e3]
    - @khanacademy/wonder-blocks-clickable@3.0.0
    - @khanacademy/wonder-blocks-color@2.0.0
    - @khanacademy/wonder-blocks-core@5.0.0

## 3.9.4

### Patch Changes

- b5ba5568: Ensure that flow lib defs use React.ElementConfig<> isntead of JSX.LibraryManagedAttributes<>
- Updated dependencies [b5ba5568]
    - @khanacademy/wonder-blocks-clickable@2.4.8
    - @khanacademy/wonder-blocks-color@1.2.3
    - @khanacademy/wonder-blocks-core@4.9.1

## 3.9.3

### Patch Changes

- 2c0ad5ca: Going back to old link styles temporarily
- Updated dependencies [779b031d]
    - @khanacademy/wonder-blocks-core@4.9.0
    - @khanacademy/wonder-blocks-clickable@2.4.7

## 3.9.2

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

## 3.9.1

### Patch Changes

- 91cb727c: Remove file extensions from imports
- 91cb727c: Merge disjoint prop types since the codemod doesn't handle these properly.
- Updated dependencies [91cb727c]
- Updated dependencies [91cb727c]
- Updated dependencies [91cb727c]
    - @khanacademy/wonder-blocks-clickable@2.4.5
    - @khanacademy/wonder-blocks-color@1.2.1
    - @khanacademy/wonder-blocks-core@4.7.0

## 3.9.0

### Minor Changes

- 4fa99654: Add inline variant and update styles

### Patch Changes

- 48aceaad: Updated hover and outline styles.

## 3.8.17

### Patch Changes

- Updated dependencies [496119f2]
    - @khanacademy/wonder-blocks-clickable@2.4.4
    - @khanacademy/wonder-blocks-core@4.6.2

## 3.8.16

### Patch Changes

- @khanacademy/wonder-blocks-clickable@2.4.3
- @khanacademy/wonder-blocks-core@4.6.1

## 3.8.15

### Patch Changes

- Updated dependencies [b561425a]
- Updated dependencies [a566e232]
- Updated dependencies [d2b21a6e]
    - @khanacademy/wonder-blocks-core@4.6.0
    - @khanacademy/wonder-blocks-clickable@2.4.2

## 3.8.14

### Patch Changes

- Updated dependencies [4c682709]
    - @khanacademy/wonder-blocks-clickable@2.4.1

## 3.8.13

### Patch Changes

- ceb111df: ClickableBehavior no longer has tabIndex 0 by default. It must be passed in.
- Updated dependencies [ceb111df]
    - @khanacademy/wonder-blocks-clickable@2.4.0

## 3.8.12

### Patch Changes

- Updated dependencies [175a2dd2]
    - @khanacademy/wonder-blocks-core@4.5.0
    - @khanacademy/wonder-blocks-clickable@2.3.3

## 3.8.11

### Patch Changes

- Updated dependencies [5b8ba5da]
    - @khanacademy/wonder-blocks-clickable@2.3.2

## 3.8.10

### Patch Changes

- Updated dependencies [6ee20af9]
    - @khanacademy/wonder-blocks-core@4.4.0
    - @khanacademy/wonder-blocks-clickable@2.3.1

## 3.8.9

### Patch Changes

- Updated dependencies [34c7aacb]
    - @khanacademy/wonder-blocks-color@1.2.0

## 3.8.8

### Patch Changes

- Updated dependencies [ee6fc773]
    - @khanacademy/wonder-blocks-clickable@2.3.0

## 3.8.7

### Patch Changes

- Updated dependencies [5f4a4297]
- Updated dependencies [2b96fd59]
    - @khanacademy/wonder-blocks-core@4.3.2
    - @khanacademy/wonder-blocks-clickable@2.2.7

## 3.8.6

### Patch Changes

- @khanacademy/wonder-blocks-clickable@2.2.6
- @khanacademy/wonder-blocks-core@4.3.1

## 3.8.5

### Patch Changes

- Updated dependencies [246a921d]
    - @khanacademy/wonder-blocks-core@4.3.0
    - @khanacademy/wonder-blocks-clickable@2.2.5

## 3.8.4

### Patch Changes

- Updated dependencies [166ecc97]
    - @khanacademy/wonder-blocks-clickable@2.2.4

## 3.8.3

### Patch Changes

- @khanacademy/wonder-blocks-clickable@2.2.3
- @khanacademy/wonder-blocks-core@4.2.1

## 3.8.2

### Patch Changes

- Updated dependencies [901bfe82]
    - @khanacademy/wonder-blocks-clickable@2.2.2
