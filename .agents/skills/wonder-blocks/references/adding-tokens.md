# Adding tokens to `wonder-blocks-tokens`

Read this when adding or renaming tokens in the Wonder Blocks repo (e.g. new
`semanticColor` tokens from a Figma variable collection). Example:
`semanticColor.dataVisualization.heatmap.mastery` (Khan/wonder-blocks#3388).

## Naming

- **Match the Figma variable names.** Figma `4 - Data Visualization / Heatmap /
  Mastery` becomes `semanticColor.dataVisualization.heatmap.mastery`.
- **Spell out group names in camelCase**, as in the Figma group:
  `dataVisualization`, not `dataViz` or other abbreviations. Double-check the
  spelling.
- **Numeric scale steps** use a short prefix and are zero-padded to 3 digits,
  like the existing `sizing.size_010` and `border.radius.radius_080`. The keys
  then sort in order and are easy to find with autocomplete.

  ```ts
  // ✅ correct
  band_000, band_010, band_020, ..., band_100

  // ❌ avoid
  band0, band10, band100, 0, 10, 100
  ```

## Where values go across themes

The WB themes are `default` (legacy), `thunderblocks` (SYL Light) and
`syl-dark`. They live in `packages/wonder-blocks-tokens/src/theme/semantic/`:

- `semantic-color.ts`: default theme. `semantic-color-thunderblocks.ts` merges
  on top of it, and `semantic-color-syl-dark.ts` merges on top of thunderblocks.
- If the default theme uses the same values as SYL Light, define them **once**
  in `semantic-color.ts`, using the thunderblocks primitives it already imports
  as `thunderBlocksColor`. Don't duplicate them in
  `semantic-color-thunderblocks.ts`.
- Only add overrides in themes whose values differ (e.g. SYL Dark).
- Skip Figma modes that aren't WB themes (e.g. Legacy Dark, LoFi).

## Checklist

When adding semantic color tokens:

1. Add the tokens (with a JSDoc comment on the new group) in the theme files
   above.
2. Add a story in `__docs__/wonder-blocks-tokens/semantic-color-groups.stories.tsx`
   (using `ColorGroupStory`).
3. Add a section in `__docs__/foundations-color.mdx` that renders the story.
4. Update the token docs snapshot: `pnpm jest packages/wonder-blocks-tokens -u`.
5. Add a changeset for `@khanacademy/wonder-blocks-tokens` (`minor` for new
   tokens).
