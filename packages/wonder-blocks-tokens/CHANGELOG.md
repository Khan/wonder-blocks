# @khanacademy/wonder-blocks-tokens

## 18.4.0

### Minor Changes

- d06a5e6: Add `semanticColor.dataVisualization.heatmap.mastery` tokens (`background` and `foreground`, `band_000` to `band_100`)

## 18.3.0

### Minor Changes

- 0c6d97d: Add `breakpoint.width` CSS variables to `@khanacademy/wonder-blocks-tokens/styles.css`
  (e.g. `--wb-breakpoint-width-mdMin: 682px`), defined once on `:root`.
  `DrawerDialog` now uses `--wb-breakpoint-width-xsMax` / `--wb-breakpoint-width-smMax`
  instead of hard-coded pixel widths.
- 0b6c478: Add breakpoint custom media queries for CSS. `@khanacademy/wonder-blocks-tokens/custom-media.css`
  defines one `@custom-media` per `breakpoint.mediaQuery` token (e.g.
  `@media (--wb-breakpoint-mediaQuery-mdOrLarger)`). Expand them at build time by
  adding `@csstools/postcss-global-data` (with
  `files: [require.resolve("@khanacademy/wonder-blocks-tokens/custom-media.css")]`)
  and `postcss-custom-media` to your PostCSS config. `NavigationTabItem` now uses the `mdOrLarger` breakpoint;
  its emitted query changes from `(width >= 682px)` to the equivalent
  `(min-width: 682px)`, matching the Aphrodite token and supporting Safari < 16.4.

    `BirthdayPicker` now stacks its selects at the `xsOrSmaller` breakpoint
    (`max-width: 567px`, previously a hard-coded `max-width: 520px`).

## 18.2.1

### Patch Changes

- d4df210: Add readonly styling for form fields in the default theme. Readonly fields now have a gray background, matching the Thunderblocks theme, instead of looking the same as editable fields. The text stays dark so readonly values remain distinct from placeholder and disabled text.

## 18.2.0

### Minor Changes

- 6f254fe: Add `graphicsPalette` tokens: colors that don't change based on the theme, for cases like illustrations. They're exported as CSS variables (e.g. `var(--wb-graphicsPalette-blue_30)`), defined once on `:root` in `styles.css`.

## 18.1.0

### Minor Changes

- cbdc909: Include CSS variables for the progress spinner component

## 18.0.0

### Major Changes

- 04522d4: Remove the `font.body.lineHeight.large` token. This token was originally added to provide backwards compatibility with the default theme while building the ThunderBlocks theme. Now that typography uses the new `Heading` and `BodyText` components (which reference the correct tokens), this token is no longer needed.

### Patch Changes

- 5b4fed3: Update graphics role background tokens (administrator, parent, teacher) to use the `60` palette value for consistency across roles

## 17.3.0

### Minor Changes

- 357a19c: Add `semanticColor.learning.embeddedContent.background.default` and `semanticColor.learning.embeddedContent.foreground.default` tokens. These use the Thunderblocks `black_100` and `gray_90` primitives respectively and remain consistent across all themes.

### Patch Changes

- 6e4158c: Update the SYL Dark `action.secondary.neutral` background tokens (default, hover, and press states) to use `core.background.base.default`

## 17.2.0

### Minor Changes

- 3e7925e: Add `semanticColor.graphics` tokens (characters, gems, streaks, progress, role, neutral, and external brand colors) from the Figma "5 - Graphics" collection. SYL Light values are defined in the default theme (and inherited by thunderblocks), and SYL Dark values are defined in the SYL Dark theme.

## 17.1.0

### Minor Changes

- dfcf49b: Update media-query breakpoint and constant tokens to cover full range of widths

## 17.0.0

### Major Changes

- 9d8e5e3: Remove the deprecated legacy `font.size.*` and `font.lineHeight.*` token scales.
  Use `font.body.*` / `font.heading.*` for typography.

## 16.8.1

### Patch Changes

- 0735aef: Add `Helvetica` and `Corbel` fallback fonts to the `default` theme's `font.family.sans` token

## 16.8.0

### Minor Changes

- f13552a: Add learning tokens for character flesh background and border

## 16.7.0

### Minor Changes

- 9773405: Add `core.shadow.chonky.disabled.subtle/default` tokens and use for `chonky.disabled.*` tokens. Update semantic color core tokens in `syl-dark` related to chonky tokens and border neutral tokens

### Patch Changes

- 0907f64: Update yellow_01 and green_01 primitives. Update syl-dark background.success/warning.subtle to address color contrast issues with interactive elements in banners
- 9773405: ActivityIconButton: Add component theme token for the label to accommodate syl-dark
- 022e775: SYL Dark - Update disabled semantic color core tokens
- e181c15: syl-dark theme: Update `core.background.neutral.default` to `gray_30`
- c033245: SYL Dark tokens: Update background.base.subtle/default
- a2bbc0a: SYL Dark semantic color tokens: Use TB tokens for `input.checked`

## 16.6.0

### Minor Changes

- a676ce6: Add `learning.characters.flesh` semantic color tokens (`blue`, `cyan`, `green`, `magenta`, `orange` × `subtle`/`default`/`strong`) for use with learning characters, sourced from the Foundations Figma library.

## 16.5.0

### Minor Changes

- 27a211d: Add support for SYL Dark theme

### Patch Changes

- 44bde5e: Update `semanticColor.core.border.neutral.*` and `semanticColor.core.background.neutral.strong` tokens in `syl-dark`
- Updated dependencies [27a211d]
    - @khanacademy/wonder-blocks-theming@4.1.0

## 16.4.1

### Patch Changes

- 245229a: Make `tokenValue` safe to call in environments without a `document` (e.g. SSR or node-based test environments). Returns an empty string for `var(...)` tokens when `document` is undefined, instead of throwing `ReferenceError: document is not defined`.

## 16.4.0

### Minor Changes

- c1c74df: Soft-deprecate the `spacing` primitive token in favor of `sizing`. Editors
  will now show deprecation warnings on `spacing`, `VALID_PRIMARY_SPACING`,
  `VALID_SECONDARY_SPACING`, and `VALID_SPACING`. No runtime or visual changes
  — each `spacing.<name>` value still maps 1:1 to a `sizing.size_<n>` token. A
  codemod is available at `wb-codemod/transforms/migrate-spacing-to-sizing.ts`
  to help migrate consumers; run it with
  `npx @khanacademy/wb-codemod -t migrate-spacing-to-sizing <paths>`.
- 72c5272: Add `tokenValue()` helper to resolve the raw value of a semantic token at runtime. Useful for interoperating with third-party libraries that expect raw color values instead of CSS `var(...)` references.

## 16.3.0

### Minor Changes

- 40f217b: Add Noto as fallback font for Thunderblocks in tokens.fontFamily

## 16.2.0

### Minor Changes

- 488728a: Thunderblocks: Change `background.neutral.strong` from `black_100` to `gray_10`. If consumers are needing to use the `black_100` value, migrate it to `background.base.strong`

## 16.1.0

### Minor Changes

- 358eb9b: Add `semanticColor.core.shadow.transparent.color.subtle/strong` tokens

## 16.0.0

### Major Changes

- c75abe9: Update semantic color core tokens. `core.background.base.strong` is now a dark color in both default (darkBlue) and thunderblocks (black_100) to improve theming support. Migrate existing `core.background.base.strong` usage to `core.background.instructive.subtle`

### Patch Changes

- c75abe9: In the thunderblocks theme, updated critical/success/warning subtle background colors to red_80, green_80, yellow_80. Update overlay to black_60
- 530d692: Tokens: Update SYL Primitive values for blue40, black100, gray5. Add color level 1 primitives (red1). Make sure colors are in sync with Figma values.

## 15.0.0

### Major Changes

- 8bb7ada: Update core.foreground.x tokens to new values (default theme)

## 14.1.3

### Patch Changes

- 70d6c08: DetailCell: Use `semanticColor.core.foreground.neutral.default` for the subtitle in all themes. This removes the need for a component theme token for the subtitle color

## 14.1.2

### Patch Changes

- 8a36c70: Re-publish to publish with Trusted Publishing
- 3e0d137: Re-publishing via Trusted Publishing
- Updated dependencies [8a36c70]
- Updated dependencies [3e0d137]
    - @khanacademy/wonder-blocks-theming@4.0.2

## 14.1.1

### Patch Changes

- 540371d: Allow the 'default' theme to be nested within the 'thunderblocks' theme

## 14.1.0

### Minor Changes

- 272bf31: Add feedback neutral semantic color tokens

## 14.0.1

### Patch Changes

- 6d5c485: Include provenance information when publishing to npmjs
- Updated dependencies [6d5c485]
    - @khanacademy/wonder-blocks-theming@4.0.1

## 14.0.0

### Major Changes

- 6963849: Updates `core.shadow.transparent` to include `low`, `mid` and `high` tokens. Renames `shadow.chonky.progressive` to `shadow.chonky.instructive`.

### Minor Changes

- f627dca: Adds `boxShadow` tokens to systematize box shadows.

## 13.0.0

### Major Changes

- a70f274: Remove `semanticColor.surface.*` and `semanticColor.core.foreground.inverse.*` and `semanticColor.core.border.inverse.*` tokens. The `semanticColor.core.background.base.*` or `semanticColor.core.background.overlay.default` tokens should be used instead of surface tokens. `semanticColor.core.foreground/border.knockout.default` and other semantic core color tokens can be used instead of the inverse tokens

### Patch Changes

- ede6085: Update `semanticColor.core.background.neutral.subtle` in the Thunderblocks theme from `white` to `gray_80`.

## 12.2.1

### Patch Changes

- 1feec01: Replace use of `surface` tokens in components in favour of `background` tokens

## 12.2.0

### Minor Changes

- 5a02279: Add semantic color core background base and overlay tokens
- aa6ad92: Adds `foreground.knockout.default` and `border.knockout.default` semantic core colors. Tokens that were previously using `foreground.inverse.*` and `border.inverse.*` have been updated to use the knockout token or other core tokens

### Patch Changes

- aa6ad92: Add themed component tokens for Cell for it's disabled state

## 12.1.0

### Minor Changes

- 4aad557: Add new font tokens for Links: textDecoration underlineOffset and thickness, font family, and font weight

## 12.0.2

### Patch Changes

- e559ab0: Update LabeledField css variables
- 98f4272: Update LabeledField component css variables
- b3dd28f: Update LabeledField component theme tokens
- 3c3d8fb: Update LabeledField component theme css variables (required tokens are no longer needed)

## 12.0.1

### Patch Changes

- 9aad939: Updates CSS variables for the wb-form package

## 12.0.0

### Major Changes

- 956f8bd: Removes semanticColor.text category now that we use semanticColor.core.foreground.
- eafcfa3: Removes `semanticColor.icon` category (in favor of `semanticColor.core.foreground`)
- b42b694: Removes semanticColor.border category as it is deprecated (core.border is the replacement)

### Patch Changes

- eafcfa3: Updates CSS variables for banner and form packages
- 956f8bd: Update form component-level tokens
- Updated dependencies [0f16c2e]
    - @khanacademy/wonder-blocks-theming@4.0.0

## 11.4.1

### Patch Changes

- 03415d1: Update css variable tokens for LabeledField

## 11.4.0

### Minor Changes

- 4d207b1: Add new semanticColor tokens for feedback

## 11.3.1

### Patch Changes

- 7cd0ebf: Update `surface.emphasis` value for the classic theme to `fadedBlue16`
- 51b6e69: Update semantic color core background success strong token to use green 20 instead of green 10 for the Thunderblocks theme
- 51b6e69: Update learning.foreground.progress.complete.strong to green 10

## 11.3.0

### Minor Changes

- dddbe55: Includes css variables for form and labeled-field packages. Adds semanticColor.input.readOnly tokens. Updates TB values for input tokens

### Patch Changes

- a98fe6c: Update LabeledField component css variables
- e21e448: Update tb semantic color value for input foreground

## 11.2.2

### Patch Changes

- d8716ab: Adds CSS variable tokens for WB Form: Checkbox and Radio

## 11.2.1

### Patch Changes

- de9435a: Fixes some semanticColor values. Adds dropdown CSS variables.
- f50aafc: Adds cell component-level tokens to css variables build

## 11.2.0

### Minor Changes

- e457d8c: Export modal tokens. Update `core.shadow.transparent` token value in TB.

## 11.1.1

### Patch Changes

- f26858a: Export modal css vars from the tokens package.

## 11.1.0

### Minor Changes

- 0f4f771: Include css variables for banner component

## 11.0.0

### Major Changes

- 0cb7a69: Moves some TB colors out of the OG primitives, so we ensure that these colors are only available via semanticColor
- cbf58b0: Adds a new learning category in `semanticColor`. Updates yellow_10 and gray_20 TB primivives.

### Patch Changes

- 1ac2ba7: Adds `input` category to TB theme.

## 10.6.0

### Minor Changes

- 7811eb1: Add tokens for themable Switch component

## 10.5.0

### Minor Changes

- 8468d8d: Add tokens to support Gems, Streaks, and Due semantics.
    - Classic:
        - Add magenta, cyan, and orange primitive colors that are the same values as Thunderblocks
    - Thunderblocks and Classic:
        - Add gems, streak, and due semantic core tokens for `background`, `foreground`, and `border`
        - Add semantic feedback color tokens for `info`, `success`, `warning`, and `critical`

## 10.4.0

### Minor Changes

- b1ee2b4: Adds `chonky` category and `ActivityIconButton` component.
- 7abcccf: Add `core.background` and `core.foreground` categories.
- 9bacc1a: Adds new `semanticColor.core` category
- 1c3c335: Adds `semanticColor.link` tokens category
- 689f5d3: Adds `core` category to the ThunderBlocks semanticColor theme

### Patch Changes

- 9bacc1a: Replaces all existing `semanticColor.border` references to use `semanticColor.core.border`

## 10.3.0

### Minor Changes

- dd76e7c: - Update existing font tokens to use themes.
    - Add font.heading and font.body tokens for size and lineHeight.
    - Add font.weight.medium for the Thunderblocks theme with Plus Jakarta Sans.

### Patch Changes

- @khanacademy/wonder-blocks-theming@3.4.0

## 10.2.1

### Patch Changes

- 1338494: - Updates some action tokens (thunderblocks)
    - Adds `sizing.size_260` and `sizing.size_440` to the `sizing` tokens to support
      new Button sizes.

## 10.2.0

### Minor Changes

- c7d95bf: Add `thunderblocks` theme to Wonder Blocks.
- 668093b: Expose mapValuesToCssVars so other WB packages can switch to theming with CSS vars instead of relying on React Context.

### Patch Changes

- Updated dependencies [c7d95bf]
    - @khanacademy/wonder-blocks-theming@3.4.0

## 10.1.0

### Minor Changes

- abf5496: Add semanticColor.input tokens for form fields

### Patch Changes

- a1be4c5: Change secondary.disabled.border to match design specs
- d00a6f1: Fixes `semanticColor.action.secondary.disabled.background` to match the Design specs (transparent instead of offWhite)
- 812c167: Fix `neutral.secondary.press.background` value to be closer to the progressive and destructive backgrounds

## 10.0.0

### Major Changes

- b9e4946: Update font tokens to use REM sizing scale for scalable font-sizing

### Patch Changes

- @khanacademy/wonder-blocks-theming@3.3.0

## 9.0.0

### Major Changes

- 7bbf311: Replaces `semanticColor` values with references to css variables. Creates a build step to convert semanticColor tokens to css variables that can be consumed via CSS imports.

### Minor Changes

- 2656fd4: Export `border` and `sizing` as CSS variables. Map JS tokens to css var counterparts
- 7f79943: Update build script to use the new data-wb-theme attribute to generate styles.css. Fixes vite.config to allow importing css files in Storybbok

### Patch Changes

- 6018552: Export TS types correctly in package.json so consumers can use them correctly
- Updated dependencies [7f79943]
- Updated dependencies [7bbf311]
    - @khanacademy/wonder-blocks-theming@3.3.0

## 8.0.0

### Major Changes

- e63adea: Updated `border.width` tokens to use new structure:

    | Current Token Name | New Token Name | Pixels (px) |
    | ------------------ | -------------- | ----------- |
    | `hairline`         | `thin`         | 1px         |
    | `thin`             | `medium`       | 2px         |

## 7.0.0

### Major Changes

- e8ccf60: Refactor `border.radius` tokens to use new proposed structure:

    | Current Token Name | New Token Name | Pixels (px) |
    | ------------------ | -------------- | ----------- |
    | `xSmall_2`         | `radius_010`   | 1px         |
    | `small_3`          | `radius_040`   | 4px         |
    | `medium_4`         | `radius_040`   | 4px         |
    | `large_6`          | `radius_080`   | 8px         |
    | `xLarge_12`        | `radius_120`   | 12px        |
    | `full`             | `radius_full`  | 50%         |

## 6.0.0

### Major Changes

- 24bf12f: Update sizing primitive tokens to use Base 10 rem units instead of Base 8 to work around minimum size bugs in browsers

## 5.2.0

### Minor Changes

- 3dc5dac: - Added `action.tertiary` category.
    - Added `neutral` subcategory to each `action` kind.
    - Modified `secondary` to use `transparent` bg instead of `white`.

## 5.1.1

### Patch Changes

- 999101f: Update semanticColor.icon.primary to use the new a11y-friendly offBlack72 primitive color

## 5.1.0

### Minor Changes

- 507cf2f: Adds `fadedOffBlack72` color primitive token and sets the `semanticColor.text.secondary` token to this primitive. The slightly darker gray has better color contrast on a variety of backgrounds, including the fadedBlue8 background

## 5.0.0

### Major Changes

- 5655b9f: Rename `semanticColor.border.focus` to `semanticColor.focus.outer`, and add `focus.inner`.
- 8f53293: Rename action tokens: `filled` -> `primary`, `outlined` -> `secondary`.
- 051f0f8: Remove `action.disabled` object in favor of `action.primary.disabled` and `action.secondary.disabled`

### Minor Changes

- e1b78db: Add sizing primitive tokens to support the new tokens with rem units that will be used by the thunderblocks/classroom theme

### Patch Changes

- 5655b9f: Switch to use `focus.outer` semanticColor token
- 051f0f8: Rework action.disabled tokens to include properties per kind (border, background, foreground).

## 4.2.1

### Patch Changes

- ee8d95a: Rollback rollup version from v4 to v2 to prevent an issue with CJS builds in unit tests

## 4.2.0

### Minor Changes

- f03298f: Tooling:

    - Switching to `pnpm`.
    - Upgrading `rollup` to v4 and `@babel/runtime` to match the current webapp version.

## 4.1.0

### Minor Changes

- 8cfaeab0: Add `icon.disabled` token to semanticColor.
- c162abb4: Add `border.focus` semantic color token to use for the focus outline

## 4.0.0

### Major Changes

- 0de25cd8: - Reworked semanticColor actions to use a new structure. Every `action` now includes `default`, `hover` and `press` states, and each state includes `border`, `background` and `foreground` tokens.

    - Renamed `primary` to `progressive`.

    - Added more categories to actions: `filled` and `outline`.

## 3.0.1

### Patch Changes

- 11a0f5c6: No functional changes. Adding prepublishOnly script.

## 3.0.0

### Major Changes

- e6abdd17: Upgrade to React 18

## 2.1.0

### Minor Changes

- 6999fd39: Add mediaQuery tokens for viewport sizing

## 2.0.1

### Patch Changes

- 02a1b298: Make sure we don't package tsconfig and tsbuildinfo files

## 2.0.0

### Major Changes

- f17dc1ee: Remove pink and lightBlue from brand colors
- 991eb43f: Add semanticColor tokens, remove deprecated Brand color primitives

## 1.3.1

### Patch Changes

- 559e82d5: Update to build tooling, generating smaller output

## 1.3.0

### Minor Changes

- 9bfeead9: Add faded versions of offBlack

## 1.2.0

### Minor Changes

- 874081aa: Add fade and mix functions

### Patch Changes

- 874081aa: Remove wonder-blocks-color dependency in favor of wonder-blocks-tokens
- a9bf603a: Move spacing tokens to wb-tokens

## 1.1.0

### Minor Changes

- 4cfb4977: Add new shades of existing colors (24%).

## 1.0.0

### Major Changes

- e83f8991: Mark wb-tokens as public (first official release)

## 0.2.0

### Minor Changes

- 7cd7f6cc: Move tokens from wb-theming to wb-tokens and split token categories into separate objects/files
- 7c51f377: Add fadedBlue24 color token

## 0.1.0

### Minor Changes

- a95d1323: Add skeleton for tokens package
