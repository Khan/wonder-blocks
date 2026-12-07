# Adding tokens to `wonder-blocks-tokens`

Read this when adding or renaming tokens in the Wonder Blocks repo (e.g. new
`semanticColor` tokens from a Figma variable collection).

## Work with design

Token names and values should match the Figma variables, so designers and
engineers use the same names. Before adding tokens:

- **Confirm the tokens are finalized.** Ask the designer which tokens are ready.
  Only add those, and leave the rest for a follow-up.
- **Agree on any naming change with the designer**, and ask them to update the
  Figma variables so Figma and code stay in sync. For example, Figma names
  sometimes need a non-numeric prefix or zero-padding to work as token keys
  (see Naming). Offer a few options, and prefer a name the existing code already
  uses for the concept.
- **Check whether different values across themes are intentional.** For
  example, the default (legacy) theme might be mapped to old primitives in
  Figma when it could reuse the SYL Light values. Reusing them is less to
  maintain, but confirm with the designer first.

## Naming

- **Match the Figma variable names and structure.** A Figma group like
  `Group / Subgroup / Item` becomes `semanticColor.group.subgroup.item`.
- **Spell out group names in camelCase**, as in the Figma group (e.g.
  `dataVisualization`, not `dataViz` or other abbreviations). Double-check the
  spelling.
- **Numeric keys** start with a short non-numeric prefix and are zero-padded to
  3 digits, like the existing `sizing.size_010` and `border.radius.radius_080`.
  The keys are then valid identifiers, sort in order, and are easy to find with
  autocomplete.

  ```ts
  // ✅ correct
  step_000, step_010, step_020, ..., step_100

  // ❌ avoid
  step0, step10, step100, 0, 10, 100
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
