#!/usr/bin/env node
/**
 * Works out which checks `/verify` needs to run for the current changes.
 *
 * Compares the working tree (committed, staged, unstaged and untracked
 * changes) against the merge base with `origin/main` and prints a JSON plan
 * to stdout. The plan is deterministic so the agent never has to guess which
 * files to lint, which tests to run or which stories to look at.
 *
 * Usage:
 *   node .agents/skills/verify/scripts/affected.mjs [--base <ref>]
 */
import {execFileSync} from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const args = process.argv.slice(2);
const baseRef = args.includes("--base")
    ? args[args.indexOf("--base") + 1]
    : "origin/main";

const git = (...gitArgs) =>
    execFileSync("git", gitArgs, {encoding: "utf8"}).trim();
const lines = (output) => output.split("\n").filter(Boolean);

const root = git("rev-parse", "--show-toplevel");
process.chdir(root);

let base;
try {
    base = git("merge-base", baseRef, "HEAD");
} catch {
    console.error(`Could not find a merge base with ${baseRef}.`);
    console.error(`Run: git fetch origin main`);
    process.exit(2);
}

// Committed + staged + unstaged changes vs. the merge base, plus untracked.
const changed = [
    ...new Set([
        ...lines(git("diff", "--name-only", base)),
        ...lines(git("ls-files", "--others", "--exclude-standard")),
    ]),
].sort();
const existing = changed.filter((f) => fs.existsSync(f));
const deleted = changed.filter((f) => !fs.existsSync(f));

const SOURCE = /\.(m?[jt]sx?)$/;
const IGNORED = /(^|\/)(node_modules|dist)\//;
const TEST = /(^|\/)__tests__\/|\.test\.[jt]sx?$|\.typestest\.[jt]sx?$/;
const STORY = /\.stories\.[jt]sx?$/;
const TYPETEST = /\.typestest\.[jt]sx?$/;
// Packages whose changes ripple through most components.
const FOUNDATION = new Set([
    "wonder-blocks-tokens",
    "wonder-blocks-core",
    "wonder-blocks-styles",
    "wonder-blocks-theming",
]);

const packageOf = (f) => f.match(/^packages\/([^/]+)\//)?.[1];

const walk = (dir, match) =>
    fs.existsSync(dir)
        ? fs
              .readdirSync(dir, {recursive: true})
              .map((f) => path.join(dir, f))
              .filter((f) => match.test(f) && !IGNORED.test(f))
        : [];

// Lint (oxlint): changed source files. Dot-folders are skipped because oxlint
// ignores them and reports "No files found to lint" when that's all it gets.
const lintFiles = existing.filter(
    (f) => SOURCE.test(f) && !IGNORED.test(f) && !f.startsWith("."),
);

// Format (oxfmt): changed source files, including dot-folders such as
// `.agents/` that oxfmt does check. The folders `.oxfmtrc.json` ignores are
// left out, since oxfmt exits 2 when every file it's given is ignored.
const formatFiles = existing.filter(
    (f) =>
        SOURCE.test(f) &&
        !IGNORED.test(f) &&
        !/^\.(claude|codex|cursor|pi)\//.test(f),
);

// Stylelint: changed CSS (CSS Modules and shared stylesheets).
const cssFiles = existing.filter(
    (f) => /\.css$/.test(f) && !IGNORED.test(f) && !f.startsWith("."),
);

// Unit tests (rstest): `--related` takes source and test files alike and
// runs every test file that imports them, directly or indirectly. CSS
// Modules count too: tests that import the component pick them up.
const unitFiles = existing.filter(
    (f) =>
        f.startsWith("packages/") &&
        (SOURCE.test(f) || /\.css$/.test(f)) &&
        !IGNORED.test(f) &&
        !TYPETEST.test(f),
);

const packages = [...new Set(changed.map(packageOf).filter(Boolean))].sort();

// Packages whose shipped code changed (needs a changeset). Tests and type
// tests don't ship, so they don't count.
const releasePackages = [
    ...new Set(
        changed
            .filter((f) => packageOf(f) && !TEST.test(f) && !IGNORED.test(f))
            .map(packageOf),
    ),
].sort();

// Stories: changed story files + every story of each package whose shipped
// code changed (a test-only change can't affect what a story renders).
const stories = new Set(existing.filter((f) => STORY.test(f)));
for (const pkg of releasePackages) {
    for (const f of walk(path.join("__docs__", pkg), STORY)) {
        stories.add(f);
    }
}

// Type tests: run tstyche for changed packages that have type tests.
const typetestTargets = packages.filter(
    (pkg) =>
        walk(path.join("packages", pkg, "src"), TYPETEST).length > 0 ||
        existing.some((f) => TYPETEST.test(f) && packageOf(f) === pkg),
);

// Visual check: any change that can alter what renders.
const visualTriggers = existing.filter(
    (f) =>
        !IGNORED.test(f) &&
        !TEST.test(f) &&
        ((f.startsWith("packages/") &&
            (/\.tsx$/.test(f) ||
                /\.css$/.test(f) ||
                /(style|theme|token)/i.test(path.basename(f)) ||
                FOUNDATION.has(packageOf(f)))) ||
            (f.startsWith("__docs__/") && /\.tsx$/.test(f))),
);

// Changesets: any new .changeset/*.md (other than the README).
const changesets = changed.filter(
    (f) => /^\.changeset\/.+\.md$/.test(f) && !/README\.md$/i.test(f),
);
let changesetStatus = "not-needed";
if (releasePackages.length > 0) {
    changesetStatus = changesets.length > 0 ? "present" : "missing";
} else if (changesets.length > 0) {
    changesetStatus = "present";
} else if (changed.length > 0) {
    // Tests, stories or tooling only: CI still expects an (empty) changeset.
    changesetStatus = "missing-empty";
}

// Build output the checks depend on. Both come from `pnpm build`, and are
// missing in a fresh clone or worktree.
const prerequisites = [
    {
        file: "packages/eslint-plugin-wonder-blocks/dist/index.js",
        neededFor:
            "lint (oxlint loads the repo's own ESLint plugin from dist/)",
        needed: lintFiles.length > 0,
    },
    {
        file: "packages/wonder-blocks-tokens/dist/css/index.css",
        neededFor:
            "stylelint and Storybook (both read the generated token CSS)",
        needed:
            cssFiles.length > 0 ||
            stories.size > 0 ||
            visualTriggers.length > 0,
    },
]
    .filter((p) => p.needed && !fs.existsSync(p.file))
    .map(({file, neededFor}) => ({file, neededFor}));

const notes = [];
const foundationTouched = packages.filter((p) => FOUNDATION.has(p));
if (foundationTouched.length > 0) {
    notes.push(
        `Foundation package(s) changed (${foundationTouched.join(", ")}): ` +
            "dependents are not expanded. Consider `/verify --full`.",
    );
}
if (changed.some((f) => /^(package\.json|pnpm-lock\.yaml)$/.test(f))) {
    notes.push("Root dependencies changed: consider `/verify --full`.");
}

console.log(
    JSON.stringify(
        {
            base: `${baseRef} (${base.slice(0, 10)})`,
            changed: existing,
            deleted,
            packages,
            build: {
                needed: prerequisites.length > 0,
                missing: prerequisites,
            },
            lintFiles,
            formatFiles,
            cssFiles,
            unitFiles,
            typetestTargets,
            stories: [...stories].sort(),
            visual: {
                needed: visualTriggers.length > 0,
                triggers: visualTriggers,
            },
            changeset: {
                status: changesetStatus,
                packages: releasePackages,
                files: changesets,
            },
            notes,
        },
        null,
        2,
    ),
);
