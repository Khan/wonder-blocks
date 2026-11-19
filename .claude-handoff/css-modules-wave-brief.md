# Brief: add the `css-modules-wave` skill to Khan/frontend (cloud session)

Paste this into a new cloud session on **Khan/frontend**, started from `main`.

Add a project skill named `css-modules-wave` to Khan/frontend. Future agent sessions will use it to convert frontend code from Aphrodite to CSS Modules the same way each time, one "wave" (a feature area or set of components) at a time. Open it as a **draft** PR (`gh pr create --draft`) for Juan Andrade to review.

## Already found (from frontend `origin/main`, 2026-11-25; verify, don't redo)

- **Skill location:**
  - Skills live in `.claude/skills/<name>/`; `.agents/skills` is a symlink to that folder.
  - Each skill has a `SKILL.md` with `name` and `description` frontmatter. The description lists trigger phrases and when NOT to trigger; see `apollo-to-gql`.
  - Each skill also has a `README.md` holding `Code-Owner:` and `Crowdin-Category: shared` lines, plus a `references/` folder.
  - Good models: `apollo-to-gql/`, which has `references/behavior-differences.md`, and `css-styling/`, which Wonder Blocks owns.
  - `.claude/README.md` says the Claude *settings* are managed in Khan/claude-settings, but skills are committed in frontend directly.
  - `CLAUDE.md` is a symlink to `AGENTS.md`. Its "# Skills" section lists the skills, and the list is already incomplete.
  - `.github/aw/review/skills.md` is the PR-reviewer skill catalog.
  - Nothing found so far says Cursor or Copilot rules must stay in sync. Confirm that.
- **CSS tooling on main:**
  - There are no `*.module.css` files, and no PostCSS or Stylelint config.
  - `libs/config/rspack/src/rspack.config.ts` defines `getCssRule` (`css-loader` with `{url: true}`, then CssExtract in prod or style-loader in dev) and `getLessRule`.
  - css-loader's default `modules: auto` probably already hashes `*.module.css`. Check the css-loader version's `namedExport` default and the import style it implies.
  - There's no postcss-loader, so the `@apply` mixins and `@custom-media` won't work yet.
  - Still to check: TypeScript declarations for `*.module.css`; rstest's CSS mapping (tests run on rstest); Storybook (Rsbuild, one `.storybook/` per app or lib); and whether the layer order is declared anywhere in the head.
- **WB CSS status:**
  - Frontend `main` still uses the Aphrodite builds of WB.
  - A local-only branch, `wb-css-modules-snapshot-pr3357`, tested a snapshot of WB's `deploy/css-modules` branch. It was installed with `./dev/tools/deploy_wonder_blocks.js --tag="PR3357"`. It may not be pushed.
  - In that snapshot, each WB package's `dist/es/index.js` runs `import "./index.css"`, exports `./css`, and sets `"sideEffects": ["**/*.css"]`.
- **WB consumer guide** (WB PR #3358, `__docs__/css-setup.mdx` on WB `main`):
  - rspack needs a `.css` rule that doesn't exclude `node_modules`.
  - Declare `@layer reset, shared, shared.base, shared.reset, legacy;` in a `<style>` in the head, before any stylesheet loads, and in the Storybook `previewHead`.
  - Unlayered consumer CSS beats WB in every state. Watch for these fallouts: Link/Tabs color staying the same through hover (WB-2487), focus-ring `outline`/`box-shadow` overrides, and Modal small-screen rules versus consumer media queries.
  - Tests map `(?<!\.module)\.css$` to an empty style mock, and `*.module.css` to something like `identity-obj-proxy`.
- **WB styling rules:** WB PR #3359 has the updated rules. Run `gh pr view 3359 --repo Khan/wonder-blocks` and read its `.agents/skills/wonder-blocks/SKILL.md`.

## What the skill must carry over from WB's migration

- **Composition:** compose classes through the WB `style` prop. `processStyleList` accepts class-name strings alongside Aphrodite styles and plain objects. Don't use clsx.
- **Tokens:** tokens are already `var(--wb-…)`. Use semantic tokens, not primitives. `graphicsPalette` is for illustrations only.
- **Focus rings:** use the mixins from `@khanacademy/wonder-blocks-styles`, via `@csstools/postcss-mixins` and postcss-import:
  - `@apply --wb-focus-visible;` from `focus-styles.css`;
  - `--wb-action-inverse` from `action-styles.css`;
  - `--wb-min-target-size` from `min-target-size-styles.css`.
- **Breakpoints:** use the `@custom-media` names from `@khanacademy/wonder-blocks-tokens/custom-media.css`, which need `@csstools/postcss-global-data` and `postcss-custom-media`. Use `var(--wb-breakpoint-width-*)` for widths.
- **Layer choice:** decide and document which layer, if any, frontend's own module CSS should use. That choice decides whether frontend overrides still beat WB's state rules. **If the trade-offs need Juan's call, stop and ask.**
- **No `!important`:** Juan has ruled it out. Rely on specificity or source order, and document the edge cases.
- **Verification:**
  - Compare computed styles old vs. new across variants × states (hover, active, focus-visible, disabled) × themes × 2 viewports. Document every diff as a fix or an intended change.
  - Jest and rstest can't see CSS, so find a practical way to do this in frontend: Playwright (`pnpm pw`, `playwright.config.ts`), Storybook, or a script.
  - Real consumer builds also caught a CSS import-order bug.

## Shape of SKILL.md (keep it focused; put details in `references/`)

1. Frontmatter: name, plus a description that triggers on converting Aphrodite to CSS Modules.
2. Ground rules that are settled.
3. Steps:
   1. Capture a baseline.
   2. Migrate one component at a time.
   3. Compare styles.
   4. Add tests and stories where relevant.
   5. Run checks: `pnpm fixc`, `pnpm tesc`, `pnpm update:all`, and the `review-changes` skill, as AGENTS.md requires.
   6. Open a draft PR.
4. When to stop and ask.
5. Environment gotchas.
6. A fixed final report: PR links, a cases/diffs table, consumer-visible behavior changes, decisions needed.

Reference files can include a comparison how-to, worked precedence examples, a PR template, and the **prerequisites** with the exact config needed.

## Rules

- **Missing tooling:** don't build it in this PR. That covers postcss-loader and its plugins, module typings, the rstest mapping, the layer declaration, Stylelint, and the WB CSS release. Record each one in the skill as a prerequisite with the config spelled out, and list them in the report.
- **Pilot:** validate the skill on one small, real Aphrodite component, not a throwaway example.
  - Follow the skill end to end, and tighten it wherever it was unclear.
  - Put the pilot in a **separate** draft PR, or leave it out if it isn't viable. If you leave it out, simulate as far as you can and say what blocked you.
  - If the tooling gap means the skill can't be validated at all, stop and ask Juan.
- **PR description:** follow AGENTS.md's PR template ("Issue:" plus "## Test plan:"), but keep it short: what the skill covers, the prerequisites, and the pilot results. Look for a Jira key; if there isn't one, ask Juan whether to use WB-2120 or skip it.

## Final report

- The skill PR link, and the pilot PR link if there is one.
- The skill outline.
- The prerequisites frontend still needs.
- The layer and precedence decision, or the options for Juan to decide.
- Pilot comparison results.
- Open questions.
