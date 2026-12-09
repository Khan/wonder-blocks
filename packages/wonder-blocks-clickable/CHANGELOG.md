# @khanacademy/wonder-blocks-clickable

## 9.0.2

### Patch Changes

- 8b6afd4: Restore the `react-router` peer dependency to `5.3.4`. The previous release declared `7.18.5` by mistake, which doesn't match the `react-router-dom` `5.3.4` peer and gives consumers an unmet peer warning on install.
- Updated dependencies [8b6afd4]
    - @khanacademy/wonder-blocks-core@13.1.1

## 9.0.1

### Patch Changes

- Updated dependencies [107031d]
- Updated dependencies [d06a5e6]
    - @khanacademy/wonder-blocks-core@13.1.0
    - @khanacademy/wonder-blocks-tokens@18.4.0
    - @khanacademy/wonder-blocks-styles@1.0.1

## 9.0.0

### Major Changes

- f52e4cd: Add an `exports` map (`.` and `./css`) and `"sideEffects": ["**/*.css"]` to the package.json. `./css` is the component stylesheet. It's conditional: `import` resolves to `dist/es/index.css` and `require` to `dist/index.css`, the same copy each JS entry already loads, so importing `./css` too doesn't duplicate the CSS.

    **Breaking:** the new `exports` map blocks deep imports such as `@khanacademy/wonder-blocks-core/dist/...`. Import from the package root instead. No deep imports of these packages were found in Khan/frontend or Khan/perseus.

### Minor Changes

- 126a604: Migrate `Clickable` from Aphrodite to CSS Modules (WB-2330, CSS Modules Phase 5).
  The public component API is unchanged — same props, same DOM structure, and the
  same `style` / `className` overrides — so this is an internal styling refactor.

    - The four base rules (element reset, `cursor: pointer`, the default focus ring,
      and the disabled state) now live in `clickable.module.css` and are composed as
      class-name strings through the existing `style` prop, which
      `processStyleList` routes to `className`. They reference the same `--wb-*`
      token variables the Aphrodite version read from, so theming (default /
      thunderblocks / syl-dark) is unchanged.
    - All four rules are emitted into the nested layer `shared.reset` rather than as
      unlayered Aphrodite. `Clickable`'s styles are base defaults that consumers
      (`Cell`, `Pill`, `AccordionSectionHeader`, …) are expected to override, and
      Aphrodite gave them that precedence by putting the caller's `style` prop last
      in the array. Because rules directly in a layer outrank that layer's named
      sub-layers, a consumer's own component styles now win regardless of the order
      the bundler emits the two stylesheets in.
    - The package now ships its bundled stylesheet at `dist/index.css`, imported
      automatically as a side-effect of the JS entry. Standard webpack / Vite /
      Next.js setups pick this up with no changes; SSR consumers that can't process
      CSS imports may need a CSS loader / mock in their build.
    - Note for consumers who override Clickable styles: Aphrodite emitted these
      rules unlayered, whereas the CSS Modules build emits them in
      `@layer shared.reset`. Unlayered consumer CSS now wins over Clickable's own
      styles regardless of specificity, so overrides that previously needed
      `!important` may no longer, and stylesheets that were previously losing to
      Clickable may now start taking effect. Overrides passed through the `style`
      prop are unaffected — those still route through Aphrodite and continue to win.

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
- 9c09ca7: Fix Stylelint warnings: use the `border.width.thin` and `border.width.medium` tokens, the `semanticColor.core.transparent` token, and logical properties (`inline-size`/`block-size`) instead of raw values and physical properties, and document the intentional raw values. Rendering is unchanged; the hashed class names change.
- Updated dependencies [0c6d97d]
- Updated dependencies [185dbbc]
- Updated dependencies [0b6c478]
- Updated dependencies [9652f57]
- Updated dependencies [f52e4cd]
- Updated dependencies [b66b7b7]
- Updated dependencies [dbb8f0f]
- Updated dependencies [ad52f4b]
- Updated dependencies [e4f0a12]
- Updated dependencies [415b002]
    - @khanacademy/wonder-blocks-tokens@18.3.0
    - @khanacademy/wonder-blocks-core@13.0.0
    - @khanacademy/wonder-blocks-styles@1.0.0

## 8.3.4

### Patch Changes

- Updated dependencies [d4df210]
    - @khanacademy/wonder-blocks-tokens@18.2.1
    - @khanacademy/wonder-blocks-styles@0.4.3

## 8.3.3

### Patch Changes

- Updated dependencies [6f254fe]
    - @khanacademy/wonder-blocks-tokens@18.2.0
    - @khanacademy/wonder-blocks-styles@0.4.2

## 8.3.2

### Patch Changes

- Updated dependencies [cbdc909]
    - @khanacademy/wonder-blocks-tokens@18.1.0
    - @khanacademy/wonder-blocks-styles@0.4.1

## 8.3.1

### Patch Changes

- 66bae92: Swap out the `::after` pseudo-element for `::before` in `minTargetSizeStyles.minTargetSize` so that Cypress doesn't claim the element is obscured by another element. `::before` paints before the element's children, so when a test targets a descendant of a `Clickable` or `Link`, `elementFromPoint` resolves to that descendant rather than to the clickable ancestor. Pointer events on a pseudo-element still target the originating element, so the 24x24 target size guarantee is unchanged.
- Updated dependencies [66bae92]
    - @khanacademy/wonder-blocks-styles@0.4.0

## 8.3.0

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
    - @khanacademy/wonder-blocks-styles@0.3.0

## 8.2.11

### Patch Changes

- Updated dependencies [04522d4]
- Updated dependencies [5b4fed3]
    - @khanacademy/wonder-blocks-tokens@18.0.0
    - @khanacademy/wonder-blocks-core@12.5.0

## 8.2.10

### Patch Changes

- Updated dependencies [63dcc94]
    - @khanacademy/wonder-blocks-core@12.5.0

## 8.2.9

### Patch Changes

- Updated dependencies [357a19c]
- Updated dependencies [6e4158c]
    - @khanacademy/wonder-blocks-tokens@17.3.0

## 8.2.8

### Patch Changes

- Updated dependencies [3e7925e]
    - @khanacademy/wonder-blocks-tokens@17.2.0

## 8.2.7

### Patch Changes

- Updated dependencies [dfcf49b]
    - @khanacademy/wonder-blocks-tokens@17.1.0

## 8.2.6

### Patch Changes

- Updated dependencies [9d8e5e3]
    - @khanacademy/wonder-blocks-tokens@17.0.0

## 8.2.5

### Patch Changes

- Updated dependencies [0735aef]
    - @khanacademy/wonder-blocks-tokens@16.8.1

## 8.2.4

### Patch Changes

- Updated dependencies [f13552a]
    - @khanacademy/wonder-blocks-tokens@16.8.0

## 8.2.3

### Patch Changes

- Updated dependencies [0907f64]
- Updated dependencies [9773405]
- Updated dependencies [9773405]
- Updated dependencies [022e775]
- Updated dependencies [e181c15]
- Updated dependencies [c033245]
- Updated dependencies [a2bbc0a]
    - @khanacademy/wonder-blocks-tokens@16.7.0

## 8.2.2

### Patch Changes

- d69335d: Disables no-raw-button lint rule for internal button usage
    - @khanacademy/wonder-blocks-core@12.4.4

## 8.2.1

### Patch Changes

- Updated dependencies [a676ce6]
    - @khanacademy/wonder-blocks-tokens@16.6.0

## 8.2.0

### Minor Changes

- c97ece4: Accepts the `state` prop from the React router Link component.

### Patch Changes

- Updated dependencies [40cb70f]
- Updated dependencies [40cb70f]
    - @khanacademy/wonder-blocks-core@12.4.4

## 8.1.10

### Patch Changes

- Updated dependencies [44bde5e]
- Updated dependencies [27a211d]
    - @khanacademy/wonder-blocks-tokens@16.5.0

## 8.1.9

### Patch Changes

- Updated dependencies [245229a]
    - @khanacademy/wonder-blocks-tokens@16.4.1

## 8.1.8

### Patch Changes

- Updated dependencies [c1c74df]
- Updated dependencies [72c5272]
    - @khanacademy/wonder-blocks-tokens@16.4.0

## 8.1.7

### Patch Changes

- Updated dependencies [40f217b]
    - @khanacademy/wonder-blocks-tokens@16.3.0

## 8.1.6

### Patch Changes

- Updated dependencies [488728a]
    - @khanacademy/wonder-blocks-tokens@16.2.0

## 8.1.5

### Patch Changes

- Updated dependencies [358eb9b]
    - @khanacademy/wonder-blocks-tokens@16.1.0

## 8.1.4

### Patch Changes

- Updated dependencies [c75abe9]
- Updated dependencies [c75abe9]
- Updated dependencies [530d692]
    - @khanacademy/wonder-blocks-tokens@16.0.0

## 8.1.3

### Patch Changes

- 12e04c3: Update component documentation for the `disabled` props to include details about `aria-disabled` being set internally to keep an element focusable while in a disabled state

## 8.1.2

### Patch Changes

- Updated dependencies [8bb7ada]
    - @khanacademy/wonder-blocks-tokens@15.0.0

## 8.1.1

### Patch Changes

- Updated dependencies [d6ae5fb]
    - @khanacademy/wonder-blocks-core@12.4.3
    - @khanacademy/wonder-blocks-tokens@14.1.3

## 8.1.0

### Minor Changes

- 6e257eb: Add `onBlur` event handler to Clickable API

## 8.0.5

### Patch Changes

- Updated dependencies [70d6c08]
    - @khanacademy/wonder-blocks-tokens@14.1.3

## 8.0.4

### Patch Changes

- 8a36c70: Re-publish to publish with Trusted Publishing
- 3e0d137: Re-publishing via Trusted Publishing
- Updated dependencies [8a36c70]
- Updated dependencies [3e0d137]
    - @khanacademy/wonder-blocks-core@12.4.2
    - @khanacademy/wonder-blocks-tokens@14.1.2

## 8.0.3

### Patch Changes

- Updated dependencies [540371d]
    - @khanacademy/wonder-blocks-tokens@14.1.1

## 8.0.2

### Patch Changes

- Updated dependencies [272bf31]
    - @khanacademy/wonder-blocks-tokens@14.1.0

## 8.0.1

### Patch Changes

- 6d5c485: Include provenance information when publishing to npmjs
- Updated dependencies [6d5c485]
    - @khanacademy/wonder-blocks-core@12.4.1
    - @khanacademy/wonder-blocks-tokens@14.0.1

## 8.0.0

### Major Changes

- 59e0211: Removes light prop from Clickable as it is no longer used/recommended. Please use `actionStyles.inverse` instead.

## 7.1.26

### Patch Changes

- Updated dependencies [6963849]
- Updated dependencies [f627dca]
    - @khanacademy/wonder-blocks-tokens@14.0.0

## 7.1.25

### Patch Changes

- Updated dependencies [ede6085]
- Updated dependencies [a70f274]
    - @khanacademy/wonder-blocks-tokens@13.0.0

## 7.1.24

### Patch Changes

- Updated dependencies [1feec01]
    - @khanacademy/wonder-blocks-tokens@12.2.1

## 7.1.23

### Patch Changes

- aa6ad92: Move away from using `foreground.inverse` and `border.inverse` tokens in favour of the new knockout tokens
- Updated dependencies [5a02279]
- Updated dependencies [aa6ad92]
- Updated dependencies [aa6ad92]
    - @khanacademy/wonder-blocks-tokens@12.2.0

## 7.1.22

### Patch Changes

- Updated dependencies [4aad557]
    - @khanacademy/wonder-blocks-tokens@12.1.0

## 7.1.21

### Patch Changes

- Updated dependencies [1334e74]
    - @khanacademy/wonder-blocks-core@12.4.0

## 7.1.20

### Patch Changes

- Updated dependencies [e559ab0]
- Updated dependencies [98f4272]
- Updated dependencies [b3dd28f]
- Updated dependencies [3c3d8fb]
    - @khanacademy/wonder-blocks-tokens@12.0.2

## 7.1.19

### Patch Changes

- Updated dependencies [9aad939]
    - @khanacademy/wonder-blocks-tokens@12.0.1

## 7.1.18

### Patch Changes

- Updated dependencies [eafcfa3]
- Updated dependencies [956f8bd]
- Updated dependencies [eafcfa3]
- Updated dependencies [b42b694]
- Updated dependencies [956f8bd]
    - @khanacademy/wonder-blocks-tokens@12.0.0

## 7.1.17

### Patch Changes

- Updated dependencies [03415d1]
    - @khanacademy/wonder-blocks-tokens@11.4.1

## 7.1.16

### Patch Changes

- Updated dependencies [4d207b1]
    - @khanacademy/wonder-blocks-tokens@11.4.0

## 7.1.15

### Patch Changes

- Updated dependencies [7cd0ebf]
- Updated dependencies [51b6e69]
- Updated dependencies [51b6e69]
    - @khanacademy/wonder-blocks-tokens@11.3.1

## 7.1.14

### Patch Changes

- Updated dependencies [a98fe6c]
- Updated dependencies [e21e448]
- Updated dependencies [dddbe55]
    - @khanacademy/wonder-blocks-tokens@11.3.0

## 7.1.13

### Patch Changes

- Updated dependencies [d8716ab]
    - @khanacademy/wonder-blocks-tokens@11.2.2

## 7.1.12

### Patch Changes

- Updated dependencies [de9435a]
- Updated dependencies [f50aafc]
    - @khanacademy/wonder-blocks-tokens@11.2.1

## 7.1.11

### Patch Changes

- Updated dependencies [e457d8c]
    - @khanacademy/wonder-blocks-tokens@11.2.0

## 7.1.10

### Patch Changes

- Updated dependencies [f26858a]
    - @khanacademy/wonder-blocks-tokens@11.1.1

## 7.1.9

### Patch Changes

- Updated dependencies [0f4f771]
    - @khanacademy/wonder-blocks-tokens@11.1.0

## 7.1.8

### Patch Changes

- Updated dependencies [1ac2ba7]
- Updated dependencies [0cb7a69]
- Updated dependencies [cbf58b0]
    - @khanacademy/wonder-blocks-tokens@11.0.0

## 7.1.7

### Patch Changes

- Updated dependencies [7811eb1]
    - @khanacademy/wonder-blocks-tokens@10.6.0

## 7.1.6

### Patch Changes

- Updated dependencies [8468d8d]
    - @khanacademy/wonder-blocks-tokens@10.5.0

## 7.1.5

### Patch Changes

- 9bacc1a: Replaces all existing `semanticColor.border` references to use `semanticColor.core.border`
- 7abcccf: Replace call sites to use `core.background` instead of `action`.
- Updated dependencies [b1ee2b4]
- Updated dependencies [7abcccf]
- Updated dependencies [9bacc1a]
- Updated dependencies [9bacc1a]
- Updated dependencies [1c3c335]
- Updated dependencies [689f5d3]
    - @khanacademy/wonder-blocks-tokens@10.4.0

## 7.1.4

### Patch Changes

- Updated dependencies [dd76e7c]
    - @khanacademy/wonder-blocks-tokens@10.3.0
    - @khanacademy/wonder-blocks-core@12.3.0

## 7.1.3

### Patch Changes

- Updated dependencies [1338494]
    - @khanacademy/wonder-blocks-tokens@10.2.1

## 7.1.2

### Patch Changes

- Updated dependencies [c7d95bf]
- Updated dependencies [668093b]
    - @khanacademy/wonder-blocks-tokens@10.2.0
    - @khanacademy/wonder-blocks-core@12.3.0

## 7.1.1

### Patch Changes

- Updated dependencies [a1be4c5]
- Updated dependencies [d00a6f1]
- Updated dependencies [abf5496]
- Updated dependencies [812c167]
    - @khanacademy/wonder-blocks-tokens@10.1.0

## 7.1.0

### Minor Changes

- 38042e2: Add `viewTransition` prop to support ReactRouter's v6 `Link.viewTransition` prop which supports the View Transitions API. See https://reactrouter.com/6.30.0/components/link#viewtransition

### Patch Changes

- Updated dependencies [28fa0c0]
- Updated dependencies [28fa0c0]
    - @khanacademy/wonder-blocks-core@12.3.0

## 7.0.4

### Patch Changes

- Updated dependencies [b9e4946]
    - @khanacademy/wonder-blocks-tokens@10.0.0
    - @khanacademy/wonder-blocks-core@12.2.1

## 7.0.3

### Patch Changes

- Updated dependencies [2656fd4]
- Updated dependencies [6018552]
- Updated dependencies [7bbf311]
- Updated dependencies [7f79943]
    - @khanacademy/wonder-blocks-tokens@9.0.0

## 7.0.2

### Patch Changes

- e63adea: Update `border.width` tokens to use new naming conventions.
- Updated dependencies [e63adea]
    - @khanacademy/wonder-blocks-tokens@8.0.0

## 7.0.1

### Patch Changes

- Updated dependencies [e8ccf60]
    - @khanacademy/wonder-blocks-tokens@7.0.0

## 7.0.0

### Major Changes

- 38c926c: Upgrade WB to using react-router-dom-v5-compat.

### Patch Changes

- @khanacademy/wonder-blocks-core@12.2.1

## 6.1.6

### Patch Changes

- Updated dependencies [24bf12f]
    - @khanacademy/wonder-blocks-tokens@6.0.0

## 6.1.5

### Patch Changes

- Updated dependencies [3dc5dac]
    - @khanacademy/wonder-blocks-tokens@5.2.0

## 6.1.4

### Patch Changes

- 1d7be37: Use pnpm catalog to pin dependency versions across packages
- Updated dependencies [1d7be37]
- Updated dependencies [999101f]
    - @khanacademy/wonder-blocks-core@12.2.1
    - @khanacademy/wonder-blocks-tokens@5.1.1

## 6.1.3

### Patch Changes

- Updated dependencies [507cf2f]
    - @khanacademy/wonder-blocks-tokens@5.1.0

## 6.1.2

### Patch Changes

- 5655b9f: Switch to use `focus.outer` semanticColor token
- 8fc65a9: Migrate Clickable to `semanticColor`
- 051f0f8: Rework action.disabled tokens to include properties per kind (border, background, foreground).
- Updated dependencies [ed26d66]
- Updated dependencies [5655b9f]
- Updated dependencies [5655b9f]
- Updated dependencies [8f53293]
- Updated dependencies [051f0f8]
- Updated dependencies [e1b78db]
- Updated dependencies [051f0f8]
    - @khanacademy/wonder-blocks-core@12.2.0
    - @khanacademy/wonder-blocks-tokens@5.0.0

## 6.1.1

### Patch Changes

- ee8d95a: Rollback rollup version from v4 to v2 to prevent an issue with CJS builds in unit tests
- Updated dependencies [ee8d95a]
    - @khanacademy/wonder-blocks-core@12.1.1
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
    - @khanacademy/wonder-blocks-core@12.1.0
    - @khanacademy/wonder-blocks-tokens@4.2.0

## 6.0.0

### Major Changes

- 0199324d: Fixes keyboard tests in Dropdown and Clickable with specific key events. We now check `event.key` instead of `event.which` or `event.keyCode` to remove deprecated event properties and match the keys returned from Testing Library/userEvent.

### Patch Changes

- Updated dependencies [0199324d]
    - @khanacademy/wonder-blocks-core@12.0.0

## 5.0.7

### Patch Changes

- Updated dependencies [8cfaeab0]
- Updated dependencies [c162abb4]
    - @khanacademy/wonder-blocks-tokens@4.1.0

## 5.0.6

### Patch Changes

- Updated dependencies [0de25cd8]
    - @khanacademy/wonder-blocks-tokens@4.0.0

## 5.0.5

### Patch Changes

- Updated dependencies [7516b239]
    - @khanacademy/wonder-blocks-core@11.1.0

## 5.0.4

### Patch Changes

- 11a0f5c6: No functional changes. Adding prepublishOnly script.
- Updated dependencies [11a0f5c6]
    - @khanacademy/wonder-blocks-tokens@3.0.1
    - @khanacademy/wonder-blocks-core@11.0.1

## 5.0.3

### Patch Changes

- Updated dependencies [d23c9c5f]
    - @khanacademy/wonder-blocks-core@11.0.0

## 5.0.2

### Patch Changes

- Updated dependencies [b6009b77]
- Updated dependencies [897686bc]
- Updated dependencies [56d961f1]
    - @khanacademy/wonder-blocks-core@10.0.0

## 5.0.1

### Patch Changes

- Updated dependencies [f4abd572]
    - @khanacademy/wonder-blocks-core@9.0.0

## 5.0.0

### Major Changes

- e6abdd17: Upgrade to React 18

### Patch Changes

- Updated dependencies [e6abdd17]
    - @khanacademy/wonder-blocks-core@8.0.0
    - @khanacademy/wonder-blocks-tokens@3.0.0

## 4.2.9

### Patch Changes

- Updated dependencies [6999fd39]
    - @khanacademy/wonder-blocks-tokens@2.1.0

## 4.2.8

### Patch Changes

- 02a1b298: Make sure we don't package tsconfig and tsbuildinfo files
- Updated dependencies [02a1b298]
    - @khanacademy/wonder-blocks-core@7.0.1
    - @khanacademy/wonder-blocks-tokens@2.0.1

## 4.2.7

### Patch Changes

- Updated dependencies [07f7f407]
    - @khanacademy/wonder-blocks-core@7.0.0

## 4.2.6

### Patch Changes

- Updated dependencies [f17dc1ee]
- Updated dependencies [991eb43f]
    - @khanacademy/wonder-blocks-tokens@2.0.0

## 4.2.5

### Patch Changes

- 559e82d5: Update to build tooling, generating smaller output
- Updated dependencies [559e82d5]
    - @khanacademy/wonder-blocks-core@6.4.3
    - @khanacademy/wonder-blocks-tokens@1.3.1

## 4.2.4

### Patch Changes

- Updated dependencies [eab37b8b]
    - @khanacademy/wonder-blocks-core@6.4.2

## 4.2.3

### Patch Changes

- f099cf87: Improves accessibility of the checked status on `OptionItem` components used
  within the `ActionMenu` component. The checked status is communicated to
  screenreaders by using a `menuitemcheckbox` role with the `aria-checked`
  attribute (instead of `aria-selected`). - `CellCore` (used by `CompactCell` and `DetailCell`) has a new optional
  prop for `aria-checked` - `ClickableRole` type now supports the `menuitemcheckbox` role - `OptionItem`'s `role` prop now also supports the `menuitemcheckbox` role

## 4.2.2

### Patch Changes

- Updated dependencies [5dfac06e]
    - @khanacademy/wonder-blocks-core@6.4.1

## 4.2.1

### Patch Changes

- Updated dependencies [9bfeead9]
    - @khanacademy/wonder-blocks-tokens@1.3.0

## 4.2.0

### Minor Changes

- 58075352: Change testId to render the default Testing Library HTML attribute: data-testid (was data-test-id)

### Patch Changes

- Updated dependencies [58075352]
    - @khanacademy/wonder-blocks-core@6.4.0

## 4.1.3

### Patch Changes

- Updated dependencies [874081aa]
- Updated dependencies [874081aa]
- Updated dependencies [a9bf603a]
    - @khanacademy/wonder-blocks-tokens@1.2.0

## 4.1.2

### Patch Changes

- e6433bee: Fix event bubbling on ClickableBehavior when submit is used.

## 4.1.1

### Patch Changes

- Updated dependencies [4cfb4977]
    - @khanacademy/wonder-blocks-tokens@1.1.0

## 4.1.0

### Minor Changes

- 60fdac1c: Added onMouseDown and onMouseUp props to Clickable

## 4.0.14

### Patch Changes

- Updated dependencies [e83f8991]
    - @khanacademy/wonder-blocks-tokens@1.0.0

## 4.0.13

### Patch Changes

- 7c51f377: Migrate wb-color imports to use tokens.color
- Updated dependencies [7cd7f6cc]
- Updated dependencies [7c51f377]
    - @khanacademy/wonder-blocks-tokens@0.2.0

## 4.0.12

### Patch Changes

- Updated dependencies [6df21f71]
    - @khanacademy/wonder-blocks-core@6.3.1

## 4.0.11

### Patch Changes

- 6b8bf8d5: Fix onFocus handler on Clickable

## 4.0.10

### Patch Changes

- 7b24db93: Get onFocus to work for buttons

## 4.0.9

### Patch Changes

- Updated dependencies [7055ca94]
    - @khanacademy/wonder-blocks-core@6.3.0

## 4.0.8

### Patch Changes

- Updated dependencies [48d3c7e9]
    - @khanacademy/wonder-blocks-color@3.0.0

## 4.0.7

### Patch Changes

- 80cab317: Include `aria-disabled=false` for `Links` (instead of `undefined`).

## 4.0.6

### Patch Changes

- Updated dependencies [4b97b9a2]
    - @khanacademy/wonder-blocks-core@6.2.0

## 4.0.5

### Patch Changes

- Updated dependencies [2871f0a9]
    - @khanacademy/wonder-blocks-core@6.1.1

## 4.0.4

### Patch Changes

- 834855e5: Allow 'title' as a prop on Clickable
- Updated dependencies [efb59c29]
- Updated dependencies [8bc40ed2]
    - @khanacademy/wonder-blocks-core@6.1.0

## 4.0.3

### Patch Changes

- Updated dependencies [f19da46e]
    - @khanacademy/wonder-blocks-core@6.0.2

## 4.0.2

### Patch Changes

- 8dc4a5a3: Allow 'beforeNav' and 'safeWithNav' to be used without an 'href'
- Updated dependencies [1920feb8]
    - @khanacademy/wonder-blocks-core@6.0.1

## 4.0.1

### Patch Changes

- f230b267: Allow 'safeWithNav()' to be used on its own without 'beforeNav()' in prop types

## 4.0.0

### Major Changes

- 674a1e5c: Props are using discriminated union types to prevent invalid combinations of props

### Minor Changes

- 8c77f29d: Create new Switch component and add 'switch' role to ClickableRole

### Patch Changes

- 674a1e5c: We're no longer building flow types
- Updated dependencies [674a1e5c]
- Updated dependencies [674a1e5c]
    - @khanacademy/wonder-blocks-core@6.0.0

## 3.1.3

### Patch Changes

- Updated dependencies [1344436f]
    - @khanacademy/wonder-blocks-core@5.4.0

## 3.1.2

### Patch Changes

- Updated dependencies [9f3752d4]
    - @khanacademy/wonder-blocks-core@5.3.1

## 3.1.1

### Patch Changes

- Updated dependencies [c37b99aa]
- Updated dependencies [c4cef3e6]
    - @khanacademy/wonder-blocks-core@5.3.0

## 3.1.0

### Minor Changes

- ad8beb23: Added new tab index and ref props

## 3.0.13

### Patch Changes

- Updated dependencies [d4c412b5]
    - @khanacademy/wonder-blocks-core@5.2.3

## 3.0.12

### Patch Changes

- Updated dependencies [64a188e3]
    - @khanacademy/wonder-blocks-core@5.2.2

## 3.0.11

### Patch Changes

- df9a10aa: Update state and props to be readonly in components using getDerivedStateFromProps()
- Updated dependencies [5a1ea891]
- Updated dependencies [df9a10aa]
    - @khanacademy/wonder-blocks-core@5.2.1

## 3.0.10

### Patch Changes

- Updated dependencies [fa70c895]
- Updated dependencies [19ab0408]
- Updated dependencies [fa70c895]
    - @khanacademy/wonder-blocks-core@5.2.0

## 3.0.9

### Patch Changes

- Updated dependencies [3c400719]
- Updated dependencies [a6164ed0]
    - @khanacademy/wonder-blocks-core@5.1.0

## 3.0.8

## 3.0.7

## 3.0.6

### Patch Changes

- c20f48f3: Don't transpile classes when building bundles
- Updated dependencies [c20f48f3]
    - @khanacademy/wonder-blocks-core@5.0.4

## 3.0.5

## 3.0.4

## 3.0.3

### Patch Changes

- Updated dependencies [b281e2eb]
    - @khanacademy/wonder-blocks-core@5.0.3

## 3.0.2

### Patch Changes

- Updated dependencies [21ce20c7]
    - @khanacademy/wonder-blocks-core@5.0.2

## 3.0.1

### Patch Changes

- ccb6fe00: Miscellaneous TS type fixes
- d4c2b18c: Fix a variety of issues with Flow types generated by flowgen
- Updated dependencies [ccb6fe00]
- Updated dependencies [d4c2b18c]
    - @khanacademy/wonder-blocks-core@5.0.1
    - @khanacademy/wonder-blocks-color@2.0.1

## 3.0.0

### Major Changes

- 1ca4d7e3: Fix minor issue with generate Flow types (this is a major bump b/c I forgot to do one after doing the TS conversion)

### Patch Changes

- Updated dependencies [1ca4d7e3]
    - @khanacademy/wonder-blocks-color@2.0.0
    - @khanacademy/wonder-blocks-core@5.0.0

## 2.4.8

### Patch Changes

- b5ba5568: Ensure that flow lib defs use React.ElementConfig<> isntead of JSX.LibraryManagedAttributes<>
- Updated dependencies [b5ba5568]
    - @khanacademy/wonder-blocks-color@1.2.3
    - @khanacademy/wonder-blocks-core@4.9.1

## 2.4.7

### Patch Changes

- Updated dependencies [779b031d]
    - @khanacademy/wonder-blocks-core@4.9.0

## 2.4.6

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
    - @khanacademy/wonder-blocks-color@1.2.2
    - @khanacademy/wonder-blocks-core@4.8.0

## 2.4.5

### Patch Changes

- 91cb727c: Remove file extensions from imports
- 91cb727c: Merge disjoint prop types since the codemod doesn't handle these properly.
- Updated dependencies [91cb727c]
- Updated dependencies [91cb727c]
    - @khanacademy/wonder-blocks-color@1.2.1
    - @khanacademy/wonder-blocks-core@4.7.0

## 2.4.4

### Patch Changes

- 496119f2: Cleanup WB interdependencies
- Updated dependencies [496119f2]
    - @khanacademy/wonder-blocks-core@4.6.2

## 2.4.3

### Patch Changes

- @khanacademy/wonder-blocks-core@4.6.1

## 2.4.2

### Patch Changes

- Updated dependencies [b561425a]
- Updated dependencies [a566e232]
- Updated dependencies [d2b21a6e]
    - @khanacademy/wonder-blocks-core@4.6.0

## 2.4.1

### Patch Changes

- 4c682709: handleClick no longer redundantly triggers on mouseup

## 2.4.0

### Minor Changes

- ceb111df: ClickableBehavior no longer has tabIndex 0 by default. It must be passed in.

## 2.3.3

### Patch Changes

- Updated dependencies [175a2dd2]
    - @khanacademy/wonder-blocks-core@4.5.0

## 2.3.2

### Patch Changes

- 5b8ba5da: Remove the default value of aria-label ""

## 2.3.1

### Patch Changes

- Updated dependencies [6ee20af9]
    - @khanacademy/wonder-blocks-core@4.4.0

## 2.3.0

### Minor Changes

- ee6fc773: Added keyboard support to search items when the dropdown is focused, included "Enter" as a key to trigger actions with the "option" role

## 2.2.7

### Patch Changes

- Updated dependencies [5f4a4297]
- Updated dependencies [2b96fd59]
    - @khanacademy/wonder-blocks-core@4.3.2

## 2.2.6

### Patch Changes

- @khanacademy/wonder-blocks-core@4.3.1

## 2.2.5

### Patch Changes

- Updated dependencies [246a921d]
    - @khanacademy/wonder-blocks-core@4.3.0

## 2.2.4

### Patch Changes

- 166ecc97: Use `aria-disabled` instead of disabled, fix focused + disabled styles.

## 2.2.3

### Patch Changes

- @khanacademy/wonder-blocks-core@4.2.1

## 2.2.2

### Patch Changes

- 901bfe82: Change disabled tabindex from -1 to 0
