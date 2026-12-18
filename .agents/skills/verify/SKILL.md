---
name: verify
description: >
  Verify that changes to Wonder Blocks are correct before declaring work done,
  committing, or opening a PR. Runs oxlint, oxfmt, stylelint, typecheck (tsrs),
  related unit tests (rstest), type tests, a changeset check, affected Storybook tests (with a11y checks), and a
  visual check of affected stories when rendering code changed. Use after
  modifying files under `packages/` or `__docs__/`, or when the user runs
  `/verify`. Accepts `--full`, `--no-visual` and `--base <ref>`.
context: fork
allowed-tools: Bash(node .agents/skills/verify/scripts/*), Bash(git diff:*), Bash(git status:*), Bash(git fetch origin main), Bash(pnpm build), Bash(pnpm lint:*), Bash(pnpm format:check:*), Bash(pnpm stylelint:*), Bash(pnpm typecheck), Bash(pnpm test:unit:*), Bash(pnpm typetest:*), Bash(pnpm vitest run:*), Bash(pnpm test), Bash(pnpm test:storybook:ci), Bash(curl -s http://localhost:6061/*), Read
---

# Verify

Check that the current changes work and report evidence for each check. This
skill **reports**; it does not fix the code. The caller fixes what it finds
and runs `/verify` again, so the report has to make every problem actionable.

Every check ends in one of four states. Keeping them apart is the point of
the report: the caller treats each one differently.

| State | Meaning | Caller's next step |
|---|---|---|
| ✅ pass | The tool ran on the right files and found nothing | none |
| ❌ fail | The tool ran and found a problem in the change (incl. a missing changeset) | fix the code |
| ⚠️ env | The tool couldn't run (missing build output, missing browser, crash before checking anything) | fix the setup, re-run |
| skipped | Deliberately not run (not needed, or the fast checks failed) | none, or re-run after fixing |

Only report ✅ for a check you actually ran in this session. Don't swap in a
weaker substitute (e.g. oxlint without the repo's JS plugins) and call it a pass.
If you use one to get partial signal, mark the row ⚠️ and say what it covered.

## Arguments

- `--full`: run the whole suite (`pnpm test`, `pnpm test:storybook:ci`)
  instead of the affected checks. For foundation-package or dependency
  changes, or before a release.
- `--no-visual`: skip the visual check even if rendering code changed.
- `--base <ref>`: compare against this ref instead of `origin/main`.

## Step 1: Plan

```bash
node .agents/skills/verify/scripts/affected.mjs
```

(Add `--base <ref>` if given; if it can't find a merge base, run
`git fetch origin main` and retry.) It prints a JSON plan:

| Field | Use |
|---|---|
| `build.missing` | Build output the checks need that isn't there |
| `lintFiles`, `formatFiles`, `cssFiles`, `unitFiles`, `typetestTargets`, `stories` | Inputs for each check |
| `visual.needed` | Whether the visual check runs |
| `changeset.status` | `present`, `not-needed`, `missing` or `missing-empty` |
| `notes` | Pass these on as warnings |

If `changed` is empty, report "Nothing to verify" and stop.

Then read the diff (`git diff` plus untracked files) and compare it with what
the user said they changed and with the changeset summary. Tests only catch
what someone thought to test; a change that edits the wrong thing often
passes all of them. Report a mismatch between intent and diff as a ❌ with
the evidence.

## Step 2: Prerequisites

If `build.needed` is true, run `pnpm build` once before any check. oxlint
loads the repo's own ESLint plugin from its `dist/`, and stylelint and Storybook
read the generated token CSS, so without the build they fail before checking
anything.
The output is git-ignored and an incremental build is quick. If the build
itself fails, carry on: the checks that depend on it become ⚠️ env, with the
build error.

## Step 3: Fast checks (always run all of them)

These take seconds to a few minutes. Run every one, even after a failure, so
the caller sees all quick problems in one pass instead of one per round
trip. Skip a check only when its input list is empty.

```bash
pnpm lint <lintFiles...>
```

```bash
pnpm format:check <formatFiles...>
```

`pnpm lint` is oxlint, with the repo's ESLint plugins loaded as JS plugins.
`pnpm format:check` is oxfmt, which CI also runs. A formatting failure is a
❌ with the fix `pnpm format <files>`. If oxfmt says "Expected at least one
target file", every file was in its ignore list: report the row as skipped.

```bash
pnpm stylelint --max-warnings 0 <cssFiles...>
```

Components are moving to CSS Modules (`*.module.css`), so a visual change
often lives in CSS rather than TSX. The repo's stylelint config enforces
design-token usage, logical properties and so on; CI runs it with
`--max-warnings 0`, so any warning is a ❌.

```bash
pnpm typecheck
```

(`pnpm typecheck` runs tsrs. It first regenerates the CSS Module type declarations, so a
class name used in TSX but missing from the CSS shows up here.)

```bash
pnpm test:unit --related --passWithNoTests <unitFiles...>
```

```bash
pnpm typetest <typetestTargets...>
```

`--related` runs every test file that imports a changed file, directly or
indirectly, so a change to a shared package can pull in tests from many
others. `--passWithNoTests` keeps a change with no related tests (e.g. a
types-only file) from failing the check.

If a unit test failure looks unrelated to the change (a timeout in another
package, say), re-run just that test file once
(`pnpm test:unit <test-file>`). Report it as ❌ if it fails
again, or as a flaky-test warning if it passes.

**Changeset** (from the plan; always evaluated, it costs nothing):

- `present` / `not-needed` → ✅
- `missing` → ❌. Shipped code changed in `changeset.packages` and there's no
  changeset. CI requires one. Fix: add `.changeset/<name>.md` with a bump per
  package (major: breaking API change, minor: new feature, patch: fix; see
  "Versioning" in `CLAUDE.md`).
- `missing-empty` → ❌. Only tests, stories or tooling changed. Fix: add an
  empty changeset (`pnpm changeset --empty`).

## Step 4: Slow checks (only if every fast check passed)

The Storybook tests and the visual check take minutes, and their results
mean little while lint, types or unit tests are broken. If any fast check is
❌, mark these `skipped (fast checks failed)`. ⚠️ env results don't block
them.

### Storybook tests

```bash
pnpm vitest run --project=storybook <stories...>
```

This runs each story's play function and the axe a11y checks in Chromium.
If it fails because Playwright can't find its browser ("Executable doesn't
exist"), that's ⚠️ env. The fix is `pnpm exec playwright install chromium`;
try it once.

### Visual check (only if `visual.needed`)

1. Is Storybook up?
   `curl -s http://localhost:6061/index.json -o /dev/null -w "%{http_code}"`.
   If not 200, start it in the background (`pnpm start`) and poll until it
   is. The first start can take a few minutes. Stop it afterwards if you
   started it.
2. Screenshot the affected stories into the scratchpad or a temp dir:

   ```bash
   node .agents/skills/verify/scripts/screenshot-stories.mjs --out <dir> <stories...>
   ```

   (`--url` if Storybook is on another port.) Each story gets `default` and
   `focus` (after one Tab) shots, in Storybook's default theme
   (`thunderblocks`). The first story per file also gets `rtl`, `classic`
   (the original Wonder Blocks theme) and `syl-dark`. The script falls back to any installed Chromium if
   Playwright's expected build is missing.
3. Look at every screenshot. If they all show the same error overlay, it's
   ⚠️ env (usually missing build output). Otherwise check for:
   - Broken or empty rendering, overlapping or clipped content.
   - A missing or wrong focus indicator in the `focus` shots.
   - RTL: layout mirrored, icons and spacing on the correct side.
   - `classic`: the change still looks right in the original theme, which
     consumers still ship.
   - `syl-dark`: readable text, no hard-coded light colors.
   - Whether the change is visible where the user expects it, in the themes
     where it applies.
4. `errors` in `summary.json` (console or page errors) are ❌.

## Step 5: Report

Use exactly this shape:

```markdown
## Verify: ✅ PASS | ❌ FAIL | ⚠️ INCOMPLETE

Base: <base> · Packages: <packages>

| Check | Command | Result |
|---|---|---|
| Intent | `git diff` | ✅ matches description |
| Build | `pnpm build` | ✅ (was missing ESLint plugin dist) |
| Lint | `pnpm lint …` | ✅ |
| Format | `pnpm format:check …` | ✅ |
| Stylelint | `pnpm stylelint …` | ✅ |
| Types | `pnpm typecheck` | ❌ 1 error |
| Unit tests | `pnpm test:unit --related …` | ✅ 16 passed |
| Changeset | — (plan) | ❌ missing for wonder-blocks-timing |
| Storybook | — | skipped (fast checks failed) |
| Visual | — | skipped (fast checks failed) |

### Failures
<Per ❌: file:line, the key output lines (not the whole log), and the most
likely fix in one sentence.>

### Environment
<Per ⚠️: the error and the setup fix.>

### Warnings
<plan notes, flaky tests, doubtful visual findings>

### Screenshots
<paths, if the visual check ran>
```

Overall result:
- **FAIL** if any check is ❌ (including the changeset).
- **INCOMPLETE** if nothing is ❌ but at least one check is ⚠️. Say which
  checks still need to run.
- **PASS** only if every check that applies is ✅.

## `--full` mode

Run Step 1 and Step 2, then `pnpm test` (unit tests, build, lint, format
check, typecheck, alex), `pnpm lint:css`,
`pnpm typetest`, the changeset check, `pnpm test:storybook:ci`, and the
visual check from the plan. Report in the same shape.
