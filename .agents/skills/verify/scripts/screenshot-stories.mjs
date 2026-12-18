#!/usr/bin/env node
/**
 * Screenshots the stories in the given story files from a running Storybook,
 * so `/verify` can look at what a change actually renders.
 *
 * For each story file it takes up to `--per-file` stories (default 3). Every
 * story gets a default screenshot and a keyboard-focus screenshot (after one
 * Tab press), both in Storybook's default theme (`thunderblocks`). The first
 * story of each file also gets RTL, classic Wonder Blocks (`theme:default`)
 * and `syl-dark` screenshots. Console errors and page errors are collected per story.
 *
 * Writes PNGs and a `summary.json` to `--out`, and prints the summary.
 *
 * Usage:
 *   node .agents/skills/verify/scripts/screenshot-stories.mjs \
 *     --out <dir> [--url http://localhost:6061] [--per-file 3] \
 *     <story-file> [<story-file> ...]
 */
import fs from "node:fs";
import path from "node:path";
import {chromium} from "playwright";

const argv = process.argv.slice(2);
const flag = (name, fallback) => {
    const i = argv.indexOf(name);
    if (i === -1) {
        return fallback;
    }
    const [value] = argv.splice(i, 2).slice(1);
    return value;
};
const url = flag("--url", "http://localhost:6061").replace(/\/+$/, "");
const out = flag("--out");
const perFile = Number(flag("--per-file", "3"));
const storyFiles = argv.map((f) => `./${f.replace(/^\.\//, "")}`);

if (!out || storyFiles.length === 0) {
    console.error("Usage: screenshot-stories.mjs --out <dir> <story-file>...");
    process.exit(2);
}
fs.mkdirSync(out, {recursive: true});

let index;
try {
    index = await (await fetch(`${url}/index.json`)).json();
} catch {
    console.error(`Storybook is not reachable at ${url}. Start it first.`);
    process.exit(2);
}

const entries = Object.values(index.entries).filter((e) => e.type === "story");

// Requests the Storybook dev server makes for itself that 404 on every
// story; they say nothing about the change being checked.
const KNOWN_NOISE = /\/vite-inject-mocker-entry\.js$/;

const variants = (isFirst) => [
    {name: "default", globals: ""},
    {name: "focus", globals: "", tab: true},
    ...(isFirst
        ? [
              {name: "rtl", globals: "direction:rtl"},
              {name: "classic", globals: "theme:default"},
              {name: "syl-dark", globals: "theme:syl-dark"},
          ]
        : []),
];

/**
 * Launch Chromium. If the build this Playwright version expects isn't
 * installed, fall back to another installed Chromium (from `CHROMIUM_PATH`,
 * or the newest one in the Playwright browsers directory) rather than give up
 * on the visual check.
 */
const launchBrowser = async () => {
    try {
        return await chromium.launch();
    } catch (error) {
        const dirs = [
            process.env.PLAYWRIGHT_BROWSERS_PATH,
            "/opt/pw-browsers",
            path.join(process.env.HOME ?? "", ".cache/ms-playwright"),
            path.join(process.env.HOME ?? "", "Library/Caches/ms-playwright"),
        ].filter((d) => d && fs.existsSync(d));
        const candidates = [
            process.env.CHROMIUM_PATH,
            ...dirs.flatMap((dir) =>
                fs
                    .readdirSync(dir)
                    .filter((d) => /^chromium(_headless_shell)?-\d+$/.test(d))
                    .sort(
                        (a, b) =>
                            Number(b.split("-")[1]) - Number(a.split("-")[1]),
                    )
                    .flatMap((d) => [
                        path.join(
                            dir,
                            d,
                            "chrome-headless-shell-linux64/chrome-headless-shell",
                        ),
                        path.join(dir, d, "chrome-linux/chrome"),
                        path.join(dir, d, "chrome-linux64/chrome"),
                    ]),
            ),
        ].filter((p) => p && fs.existsSync(p));
        if (candidates.length === 0) {
            throw error;
        }
        console.error(`Default Chromium unavailable; using ${candidates[0]}`);
        return chromium.launch({executablePath: candidates[0]});
    }
};

const browser = await launchBrowser();
const summary = [];
const missing = [];

try {
    for (const file of storyFiles) {
        const stories = entries
            .filter((e) => e.importPath === file)
            .slice(0, perFile);
        if (stories.length === 0) {
            missing.push(file);
            continue;
        }

        for (const [i, story] of stories.entries()) {
            const result = {id: story.id, file, screenshots: [], errors: []};
            for (const variant of variants(i === 0)) {
                const page = await browser.newPage({
                    viewport: {width: 1024, height: 768},
                    deviceScaleFactor: 1,
                });
                page.on("console", (msg) => {
                    if (
                        msg.type() === "error" &&
                        !KNOWN_NOISE.test(msg.location().url ?? "")
                    ) {
                        result.errors.push(`[${variant.name}] ${msg.text()}`);
                    }
                });
                page.on("pageerror", (err) => {
                    result.errors.push(`[${variant.name}] ${err.message}`);
                });

                const params = new URLSearchParams({
                    id: story.id,
                    viewMode: "story",
                });
                if (variant.globals) {
                    params.set("globals", variant.globals);
                }
                await page.goto(`${url}/iframe.html?${params}`);
                try {
                    await page.waitForSelector("#storybook-root > *", {
                        timeout: 15000,
                    });
                } catch {
                    // Portaled content (modals, popovers) can leave the root
                    // empty; screenshot anyway.
                }
                await page.waitForLoadState("networkidle");
                if (variant.tab) {
                    await page.keyboard.press("Tab");
                }
                await page.waitForTimeout(300);

                const shot = path.join(out, `${story.id}--${variant.name}.png`);
                await page.screenshot({path: shot, fullPage: true});
                result.screenshots.push(shot);
                await page.close();
            }
            summary.push(result);
        }
    }
} finally {
    await browser.close();
}

const report = {url, stories: summary, missingStoryFiles: missing};
fs.writeFileSync(
    path.join(out, "summary.json"),
    JSON.stringify(report, null, 2),
);
console.log(JSON.stringify(report, null, 2));
