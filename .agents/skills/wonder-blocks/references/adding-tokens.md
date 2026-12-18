# Adding tokens to `wonder-blocks-tokens`

Read this when adding or renaming tokens in the Wonder Blocks repo (e.g. new
`semanticColor` tokens from a Figma variable collection).

## Work with design

Token names and values should match the Figma variables, so designers and
engineers use the same names. Before adding tokens:

- **Confirm the tokens are finalized.** Ask the designer which tokens are ready.
  Only add those.
- **Agree on any naming change with the designer**, and ask them to update the
  Figma variables so Figma and code stay in sync. For example, Figma names
  sometimes need a non-numeric prefix or zero-padding to work as token keys
  (see Naming).
- **Check how to handle the default (legacy) theme.** Ask the designer whether
  its values should follow the thunderblocks (SYL Light) theme or be different.

## Naming

- **Match the Figma variable names and structure.** A Figma group like
  `Group / Subgroup / Item` becomes `semanticColor.group.subgroup.item`.
- **Prefix numeric keys** with a non-numeric word (e.g. `size_010`,
  `radius_080`), so they can be accessed with dot notation instead of brackets
  (`sizing.size_010`, not `sizing["010"]`).
- **Zero-pad numeric keys** to the largest number of digits in the scale (e.g.
  3 digits when it goes up to 100), like the existing `sizing.size_010` and
  `border.radius.radius_080`, so the keys sort in order and are easy to find
  with autocomplete.

  ```ts
  // ✅ correct
  step_000, step_010, step_020, ..., step_100

  // ❌ avoid
  step0, step10, step100, 0, 10, 100
  ```

## Where values go across themes

The WB themes are `default` (legacy), `thunderblocks` (SYL Light), `syl-dark`
and `lofi`. They live in `packages/wonder-blocks-tokens/src/theme/semantic/`:

- `semantic-color.ts`: default theme. `semantic-color-thunderblocks.ts` merges
  on top of it, and `semantic-color-syl-dark.ts` merges on top of thunderblocks.
- `semantic-color-lofi.ts`: LoFi (grayscale) theme. It passes its own `core`
  tokens to `createSemanticColor` from `semantic-color-thunderblocks.ts`, so the
  component tokens follow the thunderblocks mappings. Only add overrides when
  the LoFi values differ from what those mappings produce.
- If the default theme uses the same values as SYL Light, define them **once**
  in `semantic-color.ts`, using the thunderblocks primitives it already imports
  as `thunderBlocksColor`. Don't duplicate them in
  `semantic-color-thunderblocks.ts`.
- Only add overrides in themes whose values differ (e.g. SYL Dark).
- Skip Figma modes that aren't WB themes (e.g. Legacy Dark).

## Checklist

When adding semantic color tokens:

1. Add the tokens (with a JSDoc comment on the new group) in the theme files
   above.
2. Add a story in `__docs__/wonder-blocks-tokens/semantic-color-groups.stories.tsx`
   (using `ColorGroupStory`).
3. Add a section in `__docs__/foundations-color.mdx` that renders the story.
4. Update the token docs snapshot: `pnpm test:unit packages/wonder-blocks-tokens -u`.
5. Add a changeset for `@khanacademy/wonder-blocks-tokens` (`minor` for new
   tokens).
