# @khanacademy/wonder-blocks-core

## 13.1.1

### Patch Changes

- 8b6afd4: Restore the `react-router` peer dependency to `5.3.4`. The previous release declared `7.18.5` by mistake, which doesn't match the `react-router-dom` `5.3.4` peer and gives consumers an unmet peer warning on install.

## 13.1.0

### Minor Changes

- 107031d: Export `FloatingReferenceAttributeName` from `wonder-blocks-core`, the attribute floating components (e.g. `Tooltip`, `Popover`) inject into the element they are anchored to. `wonder-blocks-floating` re-exports it from there, so components that don't depend on Floating can pass it to their root element. It also exports the `FloatingReferenceProps` type, for typing that attribute in a component's props.

## 13.0.0

### Major Changes

- f52e4cd: Add an `exports` map (`.` and `./css`) and `"sideEffects": ["**/*.css"]` to the package.json. `./css` is the component stylesheet. It's conditional: `import` resolves to `dist/es/index.css` and `require` to `dist/index.css`, the same copy each JS entry already loads, so importing `./css` too doesn't duplicate the CSS.

    **Breaking:** the new `exports` map blocks deep imports such as `@khanacademy/wonder-blocks-core/dist/...`. Import from the package root instead. No deep imports of these packages were found in Khan/frontend or Khan/perseus.

- ad52f4b: `processStyleList` (used by `View`, `Text` and `addStyle`) now returns plain
  style objects as the DOM `style` attribute when the style list contains no
  Aphrodite stylesheets, instead of wrapping them into a generated Aphrodite
  class.

    - **What changes:** with only CSS Module class names and plain objects in
      `style`, the plain objects render as `style="…"`. They still win over the CSS
      Module rules (which live in a cascade layer), as they did before. Dynamic
      values no longer generate and inject a new Aphrodite class each.
    - **What stays the same:** lists that include an Aphrodite stylesheet keep the
      previous behavior, so the stylesheet's pseudo-class and media query rules can
      still override the inline values. Plain objects with nested keys
      (pseudo-selectors, media queries, keyframe objects, array fallbacks) also
      keep going through Aphrodite.
    - **Note for consumers:** tests or snapshots that match the generated
      `inlineStyles_*` class name on such elements will see a `style` attribute
      instead. Prefixes that Aphrodite added automatically (for example
      `-webkit-user-select`) are not added to the `style` attribute.

### Minor Changes

- 185dbbc: Move `addStyle`'s element resets from Aphrodite to CSS Modules (WB-2330, CSS
  Modules Phase 5). The `button` reset (`margin: 0`, plus Firefox's
  `::-moz-focus-inner` border) now lives in `add-style.module.css`, in the nested
  `shared.reset` cascade layer, instead of an unlayered Aphrodite class with
  `!important`.

    - **What changes:** CSS Modules rules on an `addStyle("button")` element can
      now override the reset. Previously the Aphrodite reset beat every layered
      rule, so a component migrated to CSS Modules couldn't set a margin on its
      button. Aphrodite styles passed through `style` still override the reset, as
      before.
    - No migrated Wonder Blocks component sets a margin on its button element, so
      rendering is unchanged.
    - **Note for consumers:** unlayered page CSS that targets buttons globally
      (for example `button { margin: 4px }`) now beats the reset on Wonder Blocks
      buttons. Before, the reset's `!important` won. Scope such rules or put them
      in a cascade layer.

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

- dbb8f0f: Migrate the internal styles of `View` and `Text` from Aphrodite to CSS
  Modules (WB-2330, CSS Modules Phase 5 / Wave B).

    - `View`'s default flexbox styles and `Text`'s antialiasing / header-margin
      styles now live in colocated `view.module.css` / `text.module.css` files,
      authored inside the shared `@layer shared` cascade layer.
    - The class names route through the existing `addStyle` / `processStyleList`
      pipeline (Phase 1), so consumer-provided Aphrodite styles, inline styles,
      and `className` props continue to compose exactly as before.

    Public API is unchanged (additive, no behavior change). The Aphrodite engine
    in `wonder-blocks-core`'s utilities is intentionally retained so consumers
    can still pass Aphrodite styles via the `style` prop.

### Patch Changes

- 9652f57: Load each package's CSS after the CSS of the Wonder Blocks packages it depends
  on. The published JS imported its own `index.css` before its dependencies, so
  bundlers emitted, for example, Button's CSS before Typography's. Both sit in
  `@layer shared` with single-class selectors, so the later `BodyText` rule won and
  Button labels lost their own `font-weight`, `line-height` and `font-size`. The CSS
  import now comes after the dependency imports, matching the source order that
  Storybook already uses.

## 12.5.0

### Minor Changes

- 63dcc94: Move `useDirectionDetection` from `wonder-blocks-modal` (internal-only) to `wonder-blocks-core` and export it publicly, so other packages can detect the nearest ancestor's writing direction (RTL/LTR) without depending on `wonder-blocks-modal`. `wonder-blocks-modal`'s own usage (`DrawerDialog`) now imports it from `wonder-blocks-core`; no change to `wonder-blocks-modal`'s public API.

## 12.4.4

### Patch Changes

- 40cb70f: Add `require-logical-properties-for-rtl` ESLint rule to `eslint-plugin-wonder-blocks` recommended config, and migrate all Wonder Blocks component source files to use CSS logical properties for improved RTL layout support.
- 40cb70f: Enable RTL logical-properties ESLint rule in recommended config

## 12.4.3

### Patch Changes

- d6ae5fb: Export findFocusableNodes utility function

## 12.4.2

### Patch Changes

- 8a36c70: Re-publish to publish with Trusted Publishing
- 3e0d137: Re-publishing via Trusted Publishing

## 12.4.1

### Patch Changes

- 6d5c485: Include provenance information when publishing to npmjs

## 12.4.0

### Minor Changes

- 1334e74: Adding dir to View's type to support RTL usage.

## 12.3.0

### Minor Changes

- 28fa0c0: Add focus utilities: `findFocusableNodes` and `isFocusable`
- 28fa0c0: Add constants for `ArrowLeft`, `ArrowRight`, `Home`, and `End` keys

## 12.2.1

### Patch Changes

- 1d7be37: Use pnpm catalog to pin dependency versions across packages

## 12.2.0

### Minor Changes

- ed26d66: Enables View to accept all tag names

## 12.1.1

### Patch Changes

- ee8d95a: Rollback rollup version from v4 to v2 to prevent an issue with CJS builds in unit tests

## 12.1.0

### Minor Changes

- f03298f: Tooling:

    - Switching to `pnpm`.
    - Upgrading `rollup` to v4 and `@babel/runtime` to match the current webapp version.

### Patch Changes

- 969864b: Update internal addStyle variable name to address aphrodite-add-style-variable-name linting rule
- bb2a026: pnpm: Switch to workspace protocol to handle dependency versions with changesets on monorepo setup"

## 12.0.0

### Major Changes

- 0199324d: Fixes keyboard tests in Dropdown and Clickable with specific key events. We now check `event.key` instead of `event.which` or `event.keyCode` to remove deprecated event properties and match the keys returned from Testing Library/userEvent.

## 11.1.0

### Minor Changes

- 7516b239: Update useOnMountEffect to pass isMountedRef to callback

## 11.0.1

### Patch Changes

- 11a0f5c6: No functional changes. Adding prepublishOnly script.

## 11.0.0

### Major Changes

- d23c9c5f: Delete the custom identifier generation API

## 10.0.0

### Major Changes

- b6009b77: Deprecate the ID provider and unique ID utilities

### Minor Changes

- 897686bc: - Add the `Id` component for cases where `useId` cannot be used directly

### Patch Changes

- 56d961f1: - Migrate Wonder Blocks components off old id providers and onto new `Id` component

## 9.0.0

### Major Changes

- f4abd572: - Remove `RenderState.Root` from exported enum
    - Change `useRenderState` to only return `RenderState.Initial` or `RenderState.Standard`

## 8.0.0

### Major Changes

- e6abdd17: Upgrade to React 18

## 7.0.1

### Patch Changes

- 02a1b298: Make sure we don't package tsconfig and tsbuildinfo files

## 7.0.0

### Major Changes

- 07f7f407: Renamed `WithSSRPlaceholder` to `InitialFallback`. This includes changing the `placeholder` prop to `fallback` so it's closer to `Suspense` usage.

## 6.4.3

### Patch Changes

- 559e82d5: Update to build tooling, generating smaller output

## 6.4.2

### Patch Changes

- eab37b8b: Test file changes only. No external changes at all.

## 6.4.1

### Patch Changes

- 5dfac06e: Allow all special characters in IDs, except whitespace.

## 6.4.0

### Minor Changes

- 58075352: Change testId to render the default Testing Library HTML attribute: data-testid (was data-test-id)

## 6.3.1

### Patch Changes

- 6df21f71: Append className if set via props

## 6.3.0

### Minor Changes

- 7055ca94: Make useOnMountEffect accept functions with void return types

## 6.2.0

### Minor Changes

- 4b97b9a2: Remove deps argument from `usePreHydrationEffect`

## 6.1.1

### Patch Changes

- 2871f0a9: Add new usePreHydrationEffect hook to module exports

## 6.1.0

### Minor Changes

- efb59c29: Add `usePreHydrationEffect`

### Patch Changes

- 8bc40ed2: Change the return type of `useLatestRef` from `RefObject<T>` to
  `{readonly current: T}`, so the `current` property is not nullable.

    This fixes a bug introduced by the migration to TypeScript.

## 6.0.2

### Patch Changes

- f19da46e: Allow 'title' on View and typography components

## 6.0.1

### Patch Changes

- 1920feb8: `RenderStateRoot` now wraps children in a React fragment

## 6.0.0

### Major Changes

- 674a1e5c: POJOs have been replace with TS enums

### Patch Changes

- 674a1e5c: We're no longer building flow types

## 5.4.0

### Minor Changes

- 1344436f: Add `PropsFor` type to simplify `JSX.LibraryManagedAttributes` usage

## 5.3.1

### Patch Changes

- 9f3752d4: Used named functions in componenets with forwarded refs

## 5.3.0

### Minor Changes

- c37b99aa: Forward refs for Text and Title
- c4cef3e6: Added ref forwarding to View

## 5.2.3

### Patch Changes

- d4c412b5: Update useForceUpdate to ensure consuming hooks properly refresh

## 5.2.2

### Patch Changes

- 64a188e3: Fix useForceUpdate so that regardless of how many times it is called before a new render, it will always cause a new render

## 5.2.1

### Patch Changes

- 5a1ea891: Make sure that React contexts are named
- df9a10aa: Update state and props to be readonly in components using getDerivedStateFromProps()

## 5.2.0

### Minor Changes

- fa70c895: Add 'lang', 'className' and 'htmlFor' properties to Text and View

### Patch Changes

- 19ab0408: Update flowgen to convert React.ForwardRefExoticComponent<> and React.FowardedRef<> properly
- fa70c895: Remove all TypeScript error suppressions on JSX attributes

## 5.1.0

### Minor Changes

- 3c400719: Add useLatestRef hook to wonder-blocks-core

### Patch Changes

- a6164ed0: Don't use React.FC<> for functional components

## 5.0.4

### Patch Changes

- c20f48f3: Don't transpile classes when building bundles

## 5.0.3

### Patch Changes

- b281e2eb: Fix generate Flow types for real

## 5.0.2

### Patch Changes

- 21ce20c7: Fix issues with generate flow types in wonder-blocks-core

## 5.0.1

### Patch Changes

- ccb6fe00: Miscellaneous TS type fixes
- d4c2b18c: Fix a variety of issues with Flow types generated by flowgen

## 5.0.0

### Major Changes

- 1ca4d7e3: Fix minor issue with generate Flow types (this is a major bump b/c I forgot to do one after doing the TS conversion)

## 4.9.1

### Patch Changes

- b5ba5568: Ensure that flow lib defs use React.ElementConfig<> isntead of JSX.LibraryManagedAttributes<>

## 4.9.0

### Minor Changes

- 779b031d: Update AriaProps to use React's AriaAttributes and AriaRole types

## 4.8.0

### Minor Changes

- 873f4a14: Update aphrodite lib def and StyleType

### Patch Changes

- d816af08: Update build and test configs use TypeScript
- 3891f544: Update babel config to include plugins that Storybook needed
- 0d28bb1c: Configured TypeScript
- 3d05f764: Fix HOCs and other type errors
- c2ec4902: Update eslint configuration, fix lint
- 2983c05b: Include 'types' field in package.json
- 77ff6a66: Generate Flow types from TypeScript types
- ec8d4b7f: Fix miscellaneous TypeScript errors

## 4.7.0

### Minor Changes

- 91cb727c: Convert enums to POJOs

### Patch Changes

- 91cb727c: Remove file extensions from imports

## 4.6.2

### Patch Changes

- 496119f2: Cleanup WB interdependencies

## 4.6.1

## 4.6.0

### Minor Changes

- b561425a: Add useIsMounted() hook
- a566e232: Add useOnMountEffect hook
- d2b21a6e: Export useOnMountEffect hook

## 4.5.0

### Minor Changes

- 175a2dd2: Add 'useRenderState' hook

## 4.4.0

### Minor Changes

- 6ee20af9: Add `useOnline` hook to encapsulate navigator.onLine and the offline/online events

## 4.3.2

### Patch Changes

- 5f4a4297: Make dependency on `flow-enums-runtime` explicit
- 2b96fd59: Change flow-enums-runtime to be peer dependencies

## 4.3.1

## 4.3.0

### Minor Changes

- 246a921d: NEW: `useForceUpdate` hook. This should rarely be used and likely only ever from other hooks.

## 4.2.1

## 4.2.0

### Minor Changes

- 0aed8723: Adds `throwIfNested` required prop to `RenderStateRoot`.

## 4.1.0

### Minor Changes

- 45588e5f: Fix an issue with `useUniqueIdWithMock`/`useUniqueIdWithoutMock`
  rerender more than was needed. The fix introduces `<RenderStateRoot>`
  which must be an ancestor to all components uses these hooks.
- 875b7893: Nesting of `RenderStateRoot`s inside each other can result in extra renders
  and potentially incorrect behavior. `RenderStateRoot` now throws if it
  appears as a descendent of another `RenderStateRoot`.
