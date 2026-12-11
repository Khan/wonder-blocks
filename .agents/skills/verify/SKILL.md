---
name: verify
description: >
  Verify that changes to Wonder Blocks are correct before declaring work done,
  committing, or opening a PR. Runs lint, typecheck, related Jest tests, type
  tests, affected Storybook tests (with a11y checks), a changeset check, and a
  visual check of affected stories when rendering code changed. Use after
  modifying files under `packages/` or `__docs__/`, or when the user runs
  `/verify`. Accepts `--full`, `--no-visual` and `--base <ref>`.
context: fork
allowed-tools: Bash(node .agents/skills/verify/scripts/*), Bash(git diff:*), Bash(git status:*), Bash(git fetch origin main), Bash(pnpm lint:ci:*), Bash(pnpm typecheck), Bash(pnpm jest:*), Bash(pnpm typetest:*), Bash(pnpm vitest run:*), Bash(pnpm test), Bash(pnpm test:storybook:ci), Bash(curl -s http://localhost:6061/*), Read
---

# Verify

Check that the current changes work, and report evidence for each check.
This skill **reports**; it does not fix. The caller fixes failures and runs
`/verify` again.

**Never report a check as passing without having run it in this session.**
A check you did not run is `skipped`, with the reason.

## Arguments

- `--full`: run the whole suite (`pnpm test` and `pnpm test:storybook:ci`)
  instead of the affected checks. Use for foundation-package or dependency
  changes, or before a release.
- `--no-visual`: skip tier 4 even if rendering code changed.
- `--base <ref>`: compare against this ref instead of `origin/main`.

## Step 1: Build the plan

```bash
node .agents/skills/verify/scripts/affected.mjs
```

(Add `--base <ref>` if given.) If it fails to find a merge base, run
`git fetch origin main` and retry. The JSON plan has:

| Field | Use |
|---|---|
| `lintFiles` | Files to lint |
| `jestFiles` | Files for `jest --findRelatedTests` |
| `typetestTargets` | Packages with type tests to run |
| `stories` | Story files to test and screenshot |
| `visual.needed` | Whether tier 4 runs |
| `changeset.status` | `present`, `missing`, `missing-empty` or `not-needed` |
| `notes` | Warnings to include in the report |

If `changed` is empty, report "Nothing to verify" and stop.

## Step 2: Run the checks in tiers

Run tiers in order. **Stop at the end of the first tier with a failure** and
report; the remaining tiers are `skipped (earlier tier failed)`. Within a
tier, run every check so the caller sees all failures at once. Skip a check
whose input list is empty.

### Tier 1: Static

```bash
pnpm lint:ci <lintFiles...>
```

```bash
pnpm typecheck
```

### Tier 2: Unit and type tests

```bash
pnpm jest --findRelatedTests <jestFiles...>
```

```bash
pnpm typetest <typetestTargets...>
```

### Tier 3: Stories and changeset

```bash
pnpm vitest run --project=storybook <stories...>
```

This runs each story's play function and the axe a11y checks in Chromium.

**Changeset** (from `changeset.status`, no command needed):

- `present` / `not-needed`: pass.
- `missing`: **fail**. Shipped code changed in `changeset.packages` with no
  changeset. The fix is to add `.changeset/<name>.md` with a bump per package
  (major for breaking API changes, minor for new features, patch for fixes;
  see the Versioning section of `CLAUDE.md`).
- `missing-empty`: **fail**. Only tests, stories or tooling changed. The fix
  is an empty changeset (`pnpm changeset --empty`, or a `.changeset/<name>.md`
  with empty front matter and a one-line summary).

### Tier 4: Visual check (only if `visual.needed`)

1. Check if Storybook is up:
   `curl -s http://localhost:6061/index.json -o /dev/null -w "%{http_code}"`.
   If it is not `200`, start it with `pnpm start` **in the background** and
   wait until `index.json` returns 200 (first start can take a few minutes).
   Stop it when done if you started it.
2. Screenshot the affected stories into the scratchpad (or a temp dir):

   ```bash
   node .agents/skills/verify/scripts/screenshot-stories.mjs --out <dir> <stories...>
   ```

   Each story gets `default` and `focus` (after one Tab) screenshots; the
   first story per file also gets `rtl` and `syl-dark`.
3. **Read every screenshot** and check for:
   - Broken or empty rendering, overlapping or clipped content.
   - Missing or wrong focus indicator in `focus` shots.
   - RTL: layout mirrored, icons and spacing on the correct side.
   - `syl-dark`: text readable, no hard-coded light colors.
   - Anything inconsistent with what the change was meant to do.
4. Any `errors` in `summary.json` (console or page errors) are failures.

A visual problem is a **fail** with the screenshot path and a one-line
description. Note anything doubtful as a `warning` rather than guessing.

## Step 3: Report

Return exactly this shape:

```markdown
## Verify: ✅ PASS | ❌ FAIL

Base: <base> · Packages: <packages>

| Tier | Check | Command | Result |
|---|---|---|---|
| 1 | Lint | `pnpm lint:ci …` | ✅ |
| 1 | Types | `pnpm typecheck` | ❌ 2 errors |
| 2 | Jest | — | skipped (earlier tier failed) |
| … | | | |

### Failures
<For each failure: file:line, the key output lines (not the whole log), and
the most likely fix in one sentence.>

### Warnings
<plan notes, doubtful visual findings>

### Screenshots
<paths, if tier 4 ran>
```

Overall result is FAIL if any check failed, including a missing changeset.

## `--full` mode

Skip the plan's file lists and run, in order: `pnpm test` (build, lint,
typecheck, alex, Jest), `pnpm typetest`, `pnpm test:storybook:ci`, then the
changeset check and tier 4 from the plan as above. Report in the same shape.
