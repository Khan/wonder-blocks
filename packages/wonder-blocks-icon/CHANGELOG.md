# @khanacademy/wonder-blocks-icon

## 7.0.2

### Patch Changes

- Updated dependencies [8b6afd4]
    - @khanacademy/wonder-blocks-core@13.1.1

## 7.0.1

### Patch Changes

- Updated dependencies [107031d]
- Updated dependencies [d06a5e6]
    - @khanacademy/wonder-blocks-core@13.1.0
    - @khanacademy/wonder-blocks-tokens@18.4.0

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
- 82ae405: Migrate `PhosphorIcon`'s internal styles from Aphrodite to CSS Modules,
  completing the `wonder-blocks-icon` migration (CSS Modules Phase 5 / Wave C,
  WB-2331) — the package now has zero `aphrodite` imports.

    - The static layout styles and size variants move to a colocated
      `phosphor-icon.module.css` consuming `--wb-sizing-*` tokens, authored inside
      the shared `@layer shared` cascade layer.
    - The dynamic `mask-image` / `background-color` (driven by the `icon` and
      `color` props) stay inline, and the static `mask-size` / `mask-repeat` /
      `mask-position` are kept inline alongside them so they continue to route
      through `processStyleList` → Aphrodite's vendor prefixer. The CSS Modules
      pipeline has no autoprefixer, and `mask-*` still needs `-webkit-` on older
      browsers, so this preserves the previous prefixed output exactly.

    Also adopt RTL-safe logical properties (`inline-size` / `block-size` instead
    of `width` / `height`) for the icon size classes in both `phosphor-icon.module.css`
    and `icon.module.css`.

    Public API and DOM output are unchanged.

- 44dac93: Internal: migrate the `Icon` component from Aphrodite to CSS Modules as
  the first real consumer of the new Rollup CSS pipeline (WB-2324 Phase
  0.1). The public component API is unchanged — same props, same DOM
  output. Consumers using `@khanacademy/wonder-blocks-icon` automatically
  pick up the bundled `dist/index.css` via a side-effect import in the
  JS entry; SSR consumers that can't process CSS imports may need a CSS
  loader / mock in their build (standard webpack / Vite / Next.js setups
  handle this out of the box).

    A new package subpath, `@khanacademy/wonder-blocks-icon/css`, exposes
    the extracted stylesheet for consumers that prefer to load it
    explicitly.

- Updated dependencies [0c6d97d]
- Updated dependencies [185dbbc]
- Updated dependencies [0b6c478]
- Updated dependencies [9652f57]
- Updated dependencies [f52e4cd]
- Updated dependencies [b66b7b7]
- Updated dependencies [dbb8f0f]
- Updated dependencies [ad52f4b]
    - @khanacademy/wonder-blocks-tokens@18.3.0
    - @khanacademy/wonder-blocks-core@13.0.0

## 6.0.5

### Patch Changes

- Updated dependencies [d4df210]
    - @khanacademy/wonder-blocks-tokens@18.2.1

## 6.0.4

### Patch Changes

- Updated dependencies [6f254fe]
    - @khanacademy/wonder-blocks-tokens@18.2.0

## 6.0.3

### Patch Changes

- Updated dependencies [cbdc909]
    - @khanacademy/wonder-blocks-tokens@18.1.0

## 6.0.2

### Patch Changes

- Updated dependencies [04522d4]
- Updated dependencies [5b4fed3]
    - @khanacademy/wonder-blocks-tokens@18.0.0
    - @khanacademy/wonder-blocks-core@12.5.0

## 6.0.1

### Patch Changes

- Updated dependencies [63dcc94]
    - @khanacademy/wonder-blocks-core@12.5.0

## 6.0.0

### Major Changes

- a1f5a09: `PhosphorIcon` now automatically mirrors directional icons in RTL via a central allowlist, so call sites must stop swapping icons on `isRtl` (or pass `mirrorInRtl` to override per call site) to avoid double-flipping.

## 5.3.23

### Patch Changes

- Updated dependencies [357a19c]
- Updated dependencies [6e4158c]
    - @khanacademy/wonder-blocks-tokens@17.3.0

## 5.3.22

### Patch Changes

- Updated dependencies [3e7925e]
    - @khanacademy/wonder-blocks-tokens@17.2.0

## 5.3.21

### Patch Changes

- Updated dependencies [dfcf49b]
    - @khanacademy/wonder-blocks-tokens@17.1.0

## 5.3.20

### Patch Changes

- f1cd1ce: PhosphorIcon already support the tabIndex prop, this change updates the types to reflect that
- Updated dependencies [9d8e5e3]
    - @khanacademy/wonder-blocks-tokens@17.0.0

## 5.3.19

### Patch Changes

- Updated dependencies [0735aef]
    - @khanacademy/wonder-blocks-tokens@16.8.1

## 5.3.18

### Patch Changes

- Updated dependencies [f13552a]
    - @khanacademy/wonder-blocks-tokens@16.8.0

## 5.3.17

### Patch Changes

- ddcaaeb: Use hex colors in StreakIcon and GemIcon so it looks the same across all themes
- Updated dependencies [0907f64]
- Updated dependencies [9773405]
- Updated dependencies [9773405]
- Updated dependencies [022e775]
- Updated dependencies [e181c15]
- Updated dependencies [c033245]
- Updated dependencies [a2bbc0a]
    - @khanacademy/wonder-blocks-tokens@16.7.0

## 5.3.16

### Patch Changes

- Updated dependencies [a676ce6]
    - @khanacademy/wonder-blocks-tokens@16.6.0

## 5.3.15

### Patch Changes

- Updated dependencies [40cb70f]
- Updated dependencies [40cb70f]
    - @khanacademy/wonder-blocks-core@12.4.4

## 5.3.14

### Patch Changes

- Updated dependencies [44bde5e]
- Updated dependencies [27a211d]
    - @khanacademy/wonder-blocks-tokens@16.5.0

## 5.3.13

### Patch Changes

- Updated dependencies [245229a]
    - @khanacademy/wonder-blocks-tokens@16.4.1

## 5.3.12

### Patch Changes

- Updated dependencies [c1c74df]
- Updated dependencies [72c5272]
    - @khanacademy/wonder-blocks-tokens@16.4.0

## 5.3.11

### Patch Changes

- Updated dependencies [40f217b]
    - @khanacademy/wonder-blocks-tokens@16.3.0

## 5.3.10

### Patch Changes

- Updated dependencies [488728a]
    - @khanacademy/wonder-blocks-tokens@16.2.0

## 5.3.9

### Patch Changes

- Updated dependencies [358eb9b]
    - @khanacademy/wonder-blocks-tokens@16.1.0

## 5.3.8

### Patch Changes

- Updated dependencies [c75abe9]
- Updated dependencies [c75abe9]
- Updated dependencies [530d692]
    - @khanacademy/wonder-blocks-tokens@16.0.0

## 5.3.7

### Patch Changes

- Updated dependencies [8bb7ada]
    - @khanacademy/wonder-blocks-tokens@15.0.0

## 5.3.6

### Patch Changes

- Updated dependencies [d6ae5fb]
    - @khanacademy/wonder-blocks-core@12.4.3
    - @khanacademy/wonder-blocks-tokens@14.1.3

## 5.3.5

### Patch Changes

- Updated dependencies [70d6c08]
    - @khanacademy/wonder-blocks-tokens@14.1.3

## 5.3.4

### Patch Changes

- 8a36c70: Re-publish to publish with Trusted Publishing
- 3e0d137: Re-publishing via Trusted Publishing
- Updated dependencies [8a36c70]
- Updated dependencies [3e0d137]
    - @khanacademy/wonder-blocks-core@12.4.2
    - @khanacademy/wonder-blocks-tokens@14.1.2

## 5.3.3

### Patch Changes

- Updated dependencies [540371d]
    - @khanacademy/wonder-blocks-tokens@14.1.1

## 5.3.2

### Patch Changes

- Updated dependencies [272bf31]
    - @khanacademy/wonder-blocks-tokens@14.1.0

## 5.3.1

### Patch Changes

- 6d5c485: Include provenance information when publishing to npmjs
- Updated dependencies [6d5c485]
    - @khanacademy/wonder-blocks-core@12.4.1
    - @khanacademy/wonder-blocks-tokens@14.0.1

## 5.3.0

### Minor Changes

- 44f77b7: Updates PhosphorIcon to use rem sizing

## 5.2.20

### Patch Changes

- Updated dependencies [6963849]
- Updated dependencies [f627dca]
    - @khanacademy/wonder-blocks-tokens@14.0.0

## 5.2.19

### Patch Changes

- Updated dependencies [ede6085]
- Updated dependencies [a70f274]
    - @khanacademy/wonder-blocks-tokens@13.0.0

## 5.2.18

### Patch Changes

- Updated dependencies [1feec01]
    - @khanacademy/wonder-blocks-tokens@12.2.1

## 5.2.17

### Patch Changes

- Updated dependencies [5a02279]
- Updated dependencies [aa6ad92]
- Updated dependencies [aa6ad92]
    - @khanacademy/wonder-blocks-tokens@12.2.0

## 5.2.16

### Patch Changes

- Updated dependencies [4aad557]
    - @khanacademy/wonder-blocks-tokens@12.1.0

## 5.2.15

### Patch Changes

- Updated dependencies [1334e74]
    - @khanacademy/wonder-blocks-core@12.4.0

## 5.2.14

### Patch Changes

- Updated dependencies [e559ab0]
- Updated dependencies [98f4272]
- Updated dependencies [b3dd28f]
- Updated dependencies [3c3d8fb]
    - @khanacademy/wonder-blocks-tokens@12.0.2

## 5.2.13

### Patch Changes

- Updated dependencies [9aad939]
    - @khanacademy/wonder-blocks-tokens@12.0.1

## 5.2.12

### Patch Changes

- Updated dependencies [eafcfa3]
- Updated dependencies [956f8bd]
- Updated dependencies [eafcfa3]
- Updated dependencies [b42b694]
- Updated dependencies [956f8bd]
    - @khanacademy/wonder-blocks-tokens@12.0.0

## 5.2.11

### Patch Changes

- Updated dependencies [03415d1]
    - @khanacademy/wonder-blocks-tokens@11.4.1

## 5.2.10

### Patch Changes

- Updated dependencies [4d207b1]
    - @khanacademy/wonder-blocks-tokens@11.4.0

## 5.2.9

### Patch Changes

- Updated dependencies [7cd0ebf]
- Updated dependencies [51b6e69]
- Updated dependencies [51b6e69]
    - @khanacademy/wonder-blocks-tokens@11.3.1

## 5.2.8

### Patch Changes

- Updated dependencies [a98fe6c]
- Updated dependencies [e21e448]
- Updated dependencies [dddbe55]
    - @khanacademy/wonder-blocks-tokens@11.3.0

## 5.2.7

### Patch Changes

- Updated dependencies [d8716ab]
    - @khanacademy/wonder-blocks-tokens@11.2.2

## 5.2.6

### Patch Changes

- Updated dependencies [de9435a]
- Updated dependencies [f50aafc]
    - @khanacademy/wonder-blocks-tokens@11.2.1

## 5.2.5

### Patch Changes

- Updated dependencies [e457d8c]
    - @khanacademy/wonder-blocks-tokens@11.2.0

## 5.2.4

### Patch Changes

- Updated dependencies [f26858a]
    - @khanacademy/wonder-blocks-tokens@11.1.1

## 5.2.3

### Patch Changes

- Updated dependencies [0f4f771]
    - @khanacademy/wonder-blocks-tokens@11.1.0

## 5.2.2

### Patch Changes

- cbf58b0: Uses new learning tokens in custom icon components
- Updated dependencies [1ac2ba7]
- Updated dependencies [0cb7a69]
- Updated dependencies [cbf58b0]
    - @khanacademy/wonder-blocks-tokens@11.0.0

## 5.2.1

### Patch Changes

- Updated dependencies [7811eb1]
    - @khanacademy/wonder-blocks-tokens@10.6.0

## 5.2.0

### Minor Changes

- 308696e: - Rename `useSvgAttributes` hook to `useImageRoleAttributes`
    - Make the `useImageRoleAttributes` utility public
- dc34e0c: Adds `StreakIcon` custom icon component
- 2cace08: Add `Icon` component to support custom icons.
- f714517: Adds `GemIcon` custom icon component

### Patch Changes

- 8468d8d: Use `semanticColor` tokens for `GemIcon` and `StreakIcon` custom icon components
- Updated dependencies [8468d8d]
    - @khanacademy/wonder-blocks-tokens@10.5.0

## 5.1.4

### Patch Changes

- Updated dependencies [28fa0c0]
- Updated dependencies [28fa0c0]
    - @khanacademy/wonder-blocks-core@12.3.0

## 5.1.3

### Patch Changes

- 1d7be37: Use pnpm catalog to pin dependency versions across packages
- Updated dependencies [1d7be37]
    - @khanacademy/wonder-blocks-core@12.2.1

## 5.1.2

### Patch Changes

- Updated dependencies [ed26d66]
    - @khanacademy/wonder-blocks-core@12.2.0

## 5.1.1

### Patch Changes

- ee8d95a: Rollback rollup version from v4 to v2 to prevent an issue with CJS builds in unit tests
- Updated dependencies [ee8d95a]
    - @khanacademy/wonder-blocks-core@12.1.1

## 5.1.0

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

## 5.0.6

### Patch Changes

- Updated dependencies [0199324d]
    - @khanacademy/wonder-blocks-core@12.0.0

## 5.0.5

### Patch Changes

- Updated dependencies [7516b239]
    - @khanacademy/wonder-blocks-core@11.1.0

## 5.0.4

### Patch Changes

- 11a0f5c6: No functional changes. Adding prepublishOnly script.
- Updated dependencies [11a0f5c6]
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

## 4.2.0

### Minor Changes

- c1110599: defaults the role of PhosphorIcon to "img" when an aria-label is provided

## 4.1.5

### Patch Changes

- 02a1b298: Make sure we don't package tsconfig and tsbuildinfo files
- Updated dependencies [02a1b298]
    - @khanacademy/wonder-blocks-core@7.0.1

## 4.1.4

### Patch Changes

- Updated dependencies [07f7f407]
    - @khanacademy/wonder-blocks-core@7.0.0

## 4.1.3

### Patch Changes

- 559e82d5: Update to build tooling, generating smaller output
- Updated dependencies [559e82d5]
    - @khanacademy/wonder-blocks-core@6.4.3

## 4.1.2

### Patch Changes

- Updated dependencies [eab37b8b]
    - @khanacademy/wonder-blocks-core@6.4.2

## 4.1.1

### Patch Changes

- Updated dependencies [5dfac06e]
    - @khanacademy/wonder-blocks-core@6.4.1

## 4.1.0

### Minor Changes

- 58075352: Change testId to render the default Testing Library HTML attribute: data-testid (was data-test-id)

### Patch Changes

- Updated dependencies [58075352]
    - @khanacademy/wonder-blocks-core@6.4.0

## 4.0.1

### Patch Changes

- 23ab9f8c: Added `role="img"` docs to PhosphorIcon. Fixed a11y issue to banners by adding the img role to the icons in each banner"
- Updated dependencies [6df21f71]
    - @khanacademy/wonder-blocks-core@6.3.1

## 4.0.0

### Major Changes

- 171e3b01: Delete Icon component in favor of PhosphorIcon

## 3.0.0

### Major Changes

- 96f675d2: Remove size/weight restriction from PhosphorIcon and remove some exported types from the package.

## 2.2.1

### Patch Changes

- Updated dependencies [7055ca94]
    - @khanacademy/wonder-blocks-core@6.3.0

## 2.2.0

### Minor Changes

- ea0e7c02: Add `PhosphorIcon` to display Phosphor SVG files.

## 2.1.6

### Patch Changes

- Updated dependencies [4b97b9a2]
    - @khanacademy/wonder-blocks-core@6.2.0

## 2.1.5

### Patch Changes

- Updated dependencies [2871f0a9]
    - @khanacademy/wonder-blocks-core@6.1.1

## 2.1.4

### Patch Changes

- Updated dependencies [efb59c29]
- Updated dependencies [8bc40ed2]
    - @khanacademy/wonder-blocks-core@6.1.0

## 2.1.3

### Patch Changes

- Updated dependencies [f19da46e]
    - @khanacademy/wonder-blocks-core@6.0.2

## 2.1.2

### Patch Changes

- Updated dependencies [1920feb8]
    - @khanacademy/wonder-blocks-core@6.0.1

## 2.1.1

### Patch Changes

- Updated dependencies [674a1e5c]
- Updated dependencies [674a1e5c]
    - @khanacademy/wonder-blocks-core@6.0.0

## 2.1.0

### Minor Changes

- ec6a33a4: Forward refs in Icon
  Use Icon type instead of IconAsset for startIcon and endIcon in Link

### Patch Changes

- Updated dependencies [1344436f]
    - @khanacademy/wonder-blocks-core@5.4.0

## 2.0.15

### Patch Changes

- Updated dependencies [9f3752d4]
    - @khanacademy/wonder-blocks-core@5.3.1

## 2.0.14

### Patch Changes

- Updated dependencies [c37b99aa]
- Updated dependencies [c4cef3e6]
    - @khanacademy/wonder-blocks-core@5.3.0

## 2.0.13

### Patch Changes

- Updated dependencies [d4c412b5]
    - @khanacademy/wonder-blocks-core@5.2.3

## 2.0.12

### Patch Changes

- Updated dependencies [64a188e3]
    - @khanacademy/wonder-blocks-core@5.2.2

## 2.0.11

### Patch Changes

- Updated dependencies [5a1ea891]
- Updated dependencies [df9a10aa]
    - @khanacademy/wonder-blocks-core@5.2.1

## 2.0.10

### Patch Changes

- Updated dependencies [fa70c895]
- Updated dependencies [19ab0408]
- Updated dependencies [fa70c895]
    - @khanacademy/wonder-blocks-core@5.2.0

## 2.0.9

### Patch Changes

- Updated dependencies [3c400719]
- Updated dependencies [a6164ed0]
    - @khanacademy/wonder-blocks-core@5.1.0

## 2.0.8

## 2.0.7

## 2.0.6

### Patch Changes

- c20f48f3: Don't transpile classes when building bundles
- Updated dependencies [c20f48f3]
    - @khanacademy/wonder-blocks-core@5.0.4

## 2.0.5

## 2.0.4

## 2.0.3

### Patch Changes

- Updated dependencies [b281e2eb]
    - @khanacademy/wonder-blocks-core@5.0.3

## 2.0.2

### Patch Changes

- Updated dependencies [21ce20c7]
    - @khanacademy/wonder-blocks-core@5.0.2

## 2.0.1

### Patch Changes

- ccb6fe00: Miscellaneous TS type fixes
- d4c2b18c: Fix a variety of issues with Flow types generated by flowgen
- Updated dependencies [ccb6fe00]
- Updated dependencies [d4c2b18c]
    - @khanacademy/wonder-blocks-core@5.0.1

## 2.0.0

### Major Changes

- 1ca4d7e3: Fix minor issue with generate Flow types (this is a major bump b/c I forgot to do one after doing the TS conversion)

### Patch Changes

- Updated dependencies [1ca4d7e3]
    - @khanacademy/wonder-blocks-core@5.0.0

## 1.2.40

### Patch Changes

- b5ba5568: Ensure that flow lib defs use React.ElementConfig<> isntead of JSX.LibraryManagedAttributes<>
- Updated dependencies [b5ba5568]
    - @khanacademy/wonder-blocks-core@4.9.1

## 1.2.39

### Patch Changes

- Updated dependencies [779b031d]
    - @khanacademy/wonder-blocks-core@4.9.0

## 1.2.38

### Patch Changes

- d816af08: Update build and test configs use TypeScript
- 3891f544: Update babel config to include plugins that Storybook needed
- 3813715d: Update wonder-stuff dependencies (non-functional changes)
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
    - @khanacademy/wonder-blocks-core@4.8.0

## 1.2.37

### Patch Changes

- 91cb727c: Update wonder-stuff dependencies
- 91cb727c: Remove file extensions from imports
- Updated dependencies [91cb727c]
- Updated dependencies [91cb727c]
    - @khanacademy/wonder-blocks-core@4.7.0

## 1.2.36

### Patch Changes

- 1a5624d4: Update wonder-stuff dependencies to use newly published packages after migrating wonder-stuff to TypeScript

## 1.2.35

### Patch Changes

- Updated dependencies [496119f2]
    - @khanacademy/wonder-blocks-core@4.6.2

## 1.2.34

### Patch Changes

- @khanacademy/wonder-blocks-core@4.6.1

## 1.2.33

### Patch Changes

- Updated dependencies [b561425a]
- Updated dependencies [a566e232]
- Updated dependencies [d2b21a6e]
    - @khanacademy/wonder-blocks-core@4.6.0

## 1.2.32

### Patch Changes

- Updated dependencies [175a2dd2]
    - @khanacademy/wonder-blocks-core@4.5.0

## 1.2.31

### Patch Changes

- 3bae2aba: Improves the flow types for the 'icons' dict so that flow will detected misspelled keys

## 1.2.30

### Patch Changes

- Updated dependencies [6ee20af9]
    - @khanacademy/wonder-blocks-core@4.4.0

## 1.2.29

### Patch Changes

- 83486dba: Setting data-test-id attribute based on testId prop

## 1.2.28

### Patch Changes

- Updated dependencies [5f4a4297]
- Updated dependencies [2b96fd59]
    - @khanacademy/wonder-blocks-core@4.3.2

## 1.2.27

### Patch Changes

- @khanacademy/wonder-blocks-core@4.3.1

## 1.2.26

### Patch Changes

- Updated dependencies [246a921d]
    - @khanacademy/wonder-blocks-core@4.3.0

## 1.2.25

### Patch Changes

- @khanacademy/wonder-blocks-core@4.2.1
