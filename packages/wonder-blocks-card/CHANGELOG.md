# @khanacademy/wonder-blocks-card

## 2.0.2

### Patch Changes

- Updated dependencies [8b6afd4]
    - @khanacademy/wonder-blocks-core@13.1.1
    - @khanacademy/wonder-blocks-icon-button@13.0.2

## 2.0.1

### Patch Changes

- Updated dependencies [107031d]
- Updated dependencies [d06a5e6]
    - @khanacademy/wonder-blocks-core@13.1.0
    - @khanacademy/wonder-blocks-tokens@18.4.0
    - @khanacademy/wonder-blocks-icon-button@13.0.1
    - @khanacademy/wonder-blocks-styles@1.0.1

## 2.0.0

### Major Changes

- f52e4cd: Add an `exports` map (`.` and `./css`) and `"sideEffects": ["**/*.css"]` to the package.json. `./css` is the component stylesheet. It's conditional: `import` resolves to `dist/es/index.css` and `require` to `dist/index.css`, the same copy each JS entry already loads, so importing `./css` too doesn't duplicate the CSS.

    **Breaking:** the new `exports` map blocks deep imports such as `@khanacademy/wonder-blocks-core/dist/...`. Import from the package root instead. No deep imports of these packages were found in Khan/frontend or Khan/perseus.

### Minor Changes

- 9cf592f: Migrate `Card` from Aphrodite to CSS Modules (WB-2335, CSS Modules Phase 5 /
  Wave G). The public component API is unchanged: same props, DOM structure, and
  `styles.root` override.

    - Each component has its own CSS module: `card.module.css` for `Card` and
      `dismiss-button.module.css` for its dismiss button. The per-render
      `StyleSheet.create` call is gone. The `background`, `borderRadius`,
      `elevation` and `paddingSize` props each select a class that only assigns a
      `--wb-c-card--*` component token (background colour, border radius, box
      shadow, padding), and the card's base rule reads those tokens, as `Banner`
      does. A background image is still set inline.
    - Each module nests its rules inside its own `root` marker class (on the card,
      and on the dismiss button itself), so the card's padding, border and
      position beat `View`'s, and the dismiss button's position and
      programmatic-focus ring beat `IconButton`'s, on specificity rather than
      stylesheet load order.
    - The dismiss button's focus ring now comes from the shared
      `--wb-focus-visible` CSS mixin instead of the `focusStyles` JS export. The
      values are the same.
    - The package now ships `dist/index.css` (auto side-effect import) and marks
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
- e4f0a12: Declare `@khanacademy/wonder-blocks-styles` as a direct dependency in `wonder-blocks-card`, `wonder-blocks-form`, and `wonder-blocks-tabs`. These packages were already importing `focusStyles` from the styles package but were resolving it transitively through the workspace symlink — once `wonder-blocks-styles` gained an explicit `exports` map, Rollup tried to load its `dist/es/index.js` instead of externalizing the import. Making the dep declaration explicit fixes the build and matches what npm-installed consumers actually need at runtime.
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
- Updated dependencies [378e580]
- Updated dependencies [6eb8e6d]
- Updated dependencies [ad52f4b]
- Updated dependencies [9c09ca7]
- Updated dependencies [e4f0a12]
- Updated dependencies [415b002]
    - @khanacademy/wonder-blocks-tokens@18.3.0
    - @khanacademy/wonder-blocks-core@13.0.0
    - @khanacademy/wonder-blocks-icon-button@13.0.0
    - @khanacademy/wonder-blocks-styles@1.0.0

## 1.5.5

### Patch Changes

- Updated dependencies [d4df210]
    - @khanacademy/wonder-blocks-tokens@18.2.1
    - @khanacademy/wonder-blocks-icon-button@12.0.4

## 1.5.4

### Patch Changes

- Updated dependencies [6f254fe]
    - @khanacademy/wonder-blocks-tokens@18.2.0
    - @khanacademy/wonder-blocks-icon-button@12.0.3

## 1.5.3

### Patch Changes

- Updated dependencies [53fee3b]
    - @khanacademy/wonder-blocks-config@0.7.1

## 1.5.2

### Patch Changes

- Updated dependencies [a2504f1]
- Updated dependencies [63e8d90]
    - @khanacademy/wonder-blocks-config@0.7.0

## 1.5.1

### Patch Changes

- Updated dependencies [88c9897]
    - @khanacademy/wonder-blocks-config@0.6.0

## 1.5.0

### Minor Changes

- 8e11e83: Card's dismiss button now reads its default `aria-label` ("Close") from `WonderBlocksConfigProvider`. The `labels.dismissButtonAriaLabel` prop overrides the built-in translation, and is now optional when `onDismiss` is set.

### Patch Changes

- Updated dependencies [6bd5d0c]
- Updated dependencies [8e11e83]
    - @khanacademy/wonder-blocks-config@0.5.0

## 1.4.30

### Patch Changes

- Updated dependencies [cbdc909]
    - @khanacademy/wonder-blocks-tokens@18.1.0
    - @khanacademy/wonder-blocks-icon-button@12.0.2

## 1.4.29

### Patch Changes

- @khanacademy/wonder-blocks-icon-button@12.0.1

## 1.4.28

### Patch Changes

- Updated dependencies [849def2]
    - @khanacademy/wonder-blocks-icon-button@12.0.0

## 1.4.27

### Patch Changes

- Updated dependencies [04522d4]
- Updated dependencies [5b4fed3]
    - @khanacademy/wonder-blocks-tokens@18.0.0
    - @khanacademy/wonder-blocks-icon-button@11.5.1
    - @khanacademy/wonder-blocks-core@12.5.0

## 1.4.26

### Patch Changes

- Updated dependencies [63dcc94]
- Updated dependencies [5dd4192]
    - @khanacademy/wonder-blocks-core@12.5.0
    - @khanacademy/wonder-blocks-icon-button@11.5.0

## 1.4.25

### Patch Changes

- @khanacademy/wonder-blocks-icon-button@11.4.6

## 1.4.24

### Patch Changes

- Updated dependencies [357a19c]
- Updated dependencies [6e4158c]
    - @khanacademy/wonder-blocks-tokens@17.3.0
    - @khanacademy/wonder-blocks-icon-button@11.4.5

## 1.4.23

### Patch Changes

- Updated dependencies [3e7925e]
    - @khanacademy/wonder-blocks-tokens@17.2.0
    - @khanacademy/wonder-blocks-icon-button@11.4.4

## 1.4.22

### Patch Changes

- Updated dependencies [dfcf49b]
    - @khanacademy/wonder-blocks-tokens@17.1.0
    - @khanacademy/wonder-blocks-icon-button@11.4.3

## 1.4.21

### Patch Changes

- Updated dependencies [9d8e5e3]
    - @khanacademy/wonder-blocks-tokens@17.0.0
    - @khanacademy/wonder-blocks-icon-button@11.4.2

## 1.4.20

### Patch Changes

- Updated dependencies [0735aef]
    - @khanacademy/wonder-blocks-tokens@16.8.1
    - @khanacademy/wonder-blocks-icon-button@11.4.1

## 1.4.19

### Patch Changes

- Updated dependencies [48a4552]
    - @khanacademy/wonder-blocks-icon-button@11.4.0

## 1.4.18

### Patch Changes

- Updated dependencies [f13552a]
    - @khanacademy/wonder-blocks-tokens@16.8.0
    - @khanacademy/wonder-blocks-icon-button@11.3.5

## 1.4.17

### Patch Changes

- Updated dependencies [0907f64]
- Updated dependencies [9773405]
- Updated dependencies [9773405]
- Updated dependencies [022e775]
- Updated dependencies [e181c15]
- Updated dependencies [c033245]
- Updated dependencies [a2bbc0a]
    - @khanacademy/wonder-blocks-tokens@16.7.0
    - @khanacademy/wonder-blocks-icon-button@11.3.4

## 1.4.16

### Patch Changes

- Updated dependencies [d69335d]
- Updated dependencies [34d66ac]
    - @khanacademy/wonder-blocks-icon-button@11.3.3
    - @khanacademy/wonder-blocks-core@12.4.4

## 1.4.15

### Patch Changes

- Updated dependencies [a676ce6]
    - @khanacademy/wonder-blocks-tokens@16.6.0
    - @khanacademy/wonder-blocks-icon-button@11.3.2

## 1.4.14

### Patch Changes

- 40cb70f: Add `require-logical-properties-for-rtl` ESLint rule to `eslint-plugin-wonder-blocks` recommended config, and migrate all Wonder Blocks component source files to use CSS logical properties for improved RTL layout support.
- 40cb70f: Enable RTL logical-properties ESLint rule in recommended config
- Updated dependencies [40cb70f]
- Updated dependencies [40cb70f]
    - @khanacademy/wonder-blocks-core@12.4.4
    - @khanacademy/wonder-blocks-icon-button@11.3.1

## 1.4.13

### Patch Changes

- Updated dependencies [44bde5e]
- Updated dependencies [27a211d]
    - @khanacademy/wonder-blocks-tokens@16.5.0
    - @khanacademy/wonder-blocks-icon-button@11.3.0

## 1.4.12

### Patch Changes

- Updated dependencies [245229a]
    - @khanacademy/wonder-blocks-tokens@16.4.1
    - @khanacademy/wonder-blocks-icon-button@11.2.4

## 1.4.11

### Patch Changes

- Updated dependencies [c1c74df]
- Updated dependencies [72c5272]
    - @khanacademy/wonder-blocks-tokens@16.4.0
    - @khanacademy/wonder-blocks-icon-button@11.2.3

## 1.4.10

### Patch Changes

- Updated dependencies [40f217b]
    - @khanacademy/wonder-blocks-tokens@16.3.0
    - @khanacademy/wonder-blocks-icon-button@11.2.2

## 1.4.9

### Patch Changes

- Updated dependencies [488728a]
    - @khanacademy/wonder-blocks-tokens@16.2.0
    - @khanacademy/wonder-blocks-icon-button@11.2.1

## 1.4.8

### Patch Changes

- Updated dependencies [d3d2580]
    - @khanacademy/wonder-blocks-icon-button@11.2.0

## 1.4.7

### Patch Changes

- Updated dependencies [358eb9b]
    - @khanacademy/wonder-blocks-tokens@16.1.0
    - @khanacademy/wonder-blocks-icon-button@11.1.6

## 1.4.6

### Patch Changes

- Updated dependencies [c75abe9]
- Updated dependencies [c75abe9]
- Updated dependencies [530d692]
    - @khanacademy/wonder-blocks-tokens@16.0.0
    - @khanacademy/wonder-blocks-icon-button@11.1.5

## 1.4.5

### Patch Changes

- Updated dependencies [12e04c3]
    - @khanacademy/wonder-blocks-icon-button@11.1.4

## 1.4.4

### Patch Changes

- Updated dependencies [8bb7ada]
    - @khanacademy/wonder-blocks-tokens@15.0.0
    - @khanacademy/wonder-blocks-icon-button@11.1.3

## 1.4.3

### Patch Changes

- d6ae5fb: Adds npmignore to Card package
- Updated dependencies [d6ae5fb]
    - @khanacademy/wonder-blocks-core@12.4.3
    - @khanacademy/wonder-blocks-icon-button@11.1.2
    - @khanacademy/wonder-blocks-tokens@14.1.3

## 1.4.2

### Patch Changes

- @khanacademy/wonder-blocks-icon-button@11.1.1

## 1.4.1

### Patch Changes

- Updated dependencies [2f842b1]
- Updated dependencies [59aba89]
    - @khanacademy/wonder-blocks-icon-button@11.1.0

## 1.4.0

### Minor Changes

- 0a5444d: Expose aria-describedby attribute of the Dismiss button

### Patch Changes

- @khanacademy/wonder-blocks-core@12.4.2

## 1.3.2

### Patch Changes

- Updated dependencies [70d6c08]
    - @khanacademy/wonder-blocks-tokens@14.1.3
    - @khanacademy/wonder-blocks-icon-button@11.0.1

## 1.3.1

### Patch Changes

- Updated dependencies [0fd41cc]
- Updated dependencies [d36860e]
    - @khanacademy/wonder-blocks-icon-button@11.0.0

## 1.3.0

### Minor Changes

- d36c492: Updates labeling requirements and adds testId to dismiss button

## 1.2.5

### Patch Changes

- 8a36c70: Re-publish to publish with Trusted Publishing
- 3e0d137: Re-publishing via Trusted Publishing
- Updated dependencies [8a36c70]
- Updated dependencies [3e0d137]
    - @khanacademy/wonder-blocks-core@12.4.2
    - @khanacademy/wonder-blocks-icon-button@10.5.7
    - @khanacademy/wonder-blocks-tokens@14.1.2

## 1.2.4

### Patch Changes

- Updated dependencies [540371d]
    - @khanacademy/wonder-blocks-tokens@14.1.1
    - @khanacademy/wonder-blocks-icon-button@10.5.6

## 1.2.3

### Patch Changes

- Updated dependencies [272bf31]
    - @khanacademy/wonder-blocks-tokens@14.1.0
    - @khanacademy/wonder-blocks-icon-button@10.5.5

## 1.2.2

### Patch Changes

- 6d5c485: Include provenance information when publishing to npmjs
- Updated dependencies [6d5c485]
    - @khanacademy/wonder-blocks-core@12.4.1
    - @khanacademy/wonder-blocks-icon-button@10.5.4
    - @khanacademy/wonder-blocks-tokens@14.0.1

## 1.2.1

### Patch Changes

- c04ea1e: Exports CardProps types from Wonder Blocks Card

## 1.2.0

### Minor Changes

- 607595f: Adds support for image backgrounds via the background prop

### Patch Changes

- @khanacademy/wonder-blocks-icon-button@10.5.3

## 1.1.0

### Minor Changes

- 31da775: Add new Card component
