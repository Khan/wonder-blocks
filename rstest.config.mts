import * as path from "node:path";
import {defineConfig} from "@rstest/core";

const rootDir = import.meta.dirname;

/**
 * Shared config used by every project.
 */
const projectConfig = {
    root: rootDir,
    output: {
        cssModules: {
            // Keep class names as the bare local name (`styles.foo` →
            // `"foo"`), like `identity-obj-proxy` did under Jest, so
            // snapshots and class name assertions stay readable.
            localIdentName: "[local]",
        },
    },
    globals: true,
    // Only output log messages on test failure.
    silent: "passed-only" as const,
    resolve: {
        alias: {
            // Tests run against package sources, not the built `dist` files.
            "@khanacademy/wonder-blocks-": path.join(
                rootDir,
                "packages/wonder-blocks-",
            ),
        },
    },
    tools: {
        rspack: {
            // Tests use `rs.spyOn()` on module namespaces (e.g.
            // `rs.spyOn(WBCore, "RenderStateRoot")`). That only works if
            // every importer reads the export through the module that was
            // spied on, so don't let Rspack skip barrel files or inline
            // exports.
            optimization: {
                providedExports: false,
                usedExports: false,
                sideEffects: false,
                concatenateModules: false,
                innerGraph: false,
            },
            module: {
                rules: [
                    {
                        // Load `.svg` files as their basename (see the
                        // loader for details).
                        test: /\.svg$/,
                        type: "javascript/auto",
                        use: [
                            path.join(rootDir, "config/rstest/svg-loader.cjs"),
                        ],
                    },
                ],
            },
        },
    },
};

export default defineConfig({
    // About twice as fast as the default `forks` pool for our suite. Each
    // test file still gets a fresh VM context.
    pool: {type: "vmThreads"},
    reporters: process.env.GITHUB_ACTIONS
        ? ["default", "github-actions"]
        : ["default"],
    coverage: {
        provider: "istanbul",
        // The same reports as Jest's defaults. CI uploads
        // `coverage/coverage-final.json` (from `json`) to Codecov.
        reporters: ["clover", "json", "lcov", "text"],
        include: ["packages/**/*.{ts,tsx}"],
        exclude: [
            "packages/**/src/index.{ts,tsx}",
            "packages/**/src/**/index.{ts,tsx}",
            "packages/**/*.stories.{ts,tsx}",
            "packages/**/*.typestest.{ts,tsx}",
            "packages/**/types.{ts,tsx}",
            "packages/**/dist/**",
            // The demo files break the lint rules on purpose and aren't tested.
            "packages/eslint-plugin-wonder-blocks/demo/**",
            "**/node_modules/**",
        ],
    },
    projects: [
        // eslint-plugin-wonder-blocks tests don't need a DOM environment.
        {
            ...projectConfig,
            name: "eslint-plugin",
            include: ["packages/eslint-plugin-wonder-blocks/**/*.test.ts"],
            testEnvironment: "node",
            setupFiles: [
                "./config/rstest/extended-setup.ts",
                "./config/rstest/rule-tester-setup.js",
            ],
        },
        // All other packages use jsdom.
        {
            ...projectConfig,
            name: "packages",
            include: ["**/*.test.ts", "**/*.test.tsx"],
            exclude: [
                "packages/eslint-plugin-wonder-blocks/**",
                // Ignore repo copies created under `.claude/worktrees/` (by
                // Claude Code).
                "**/.claude/**",
            ],
            testEnvironment: "jsdom",
            setupFiles: [
                "./config/rstest/test-setup.ts",
                "./config/rstest/extended-setup.ts",
                "./config/rstest/matchers/to-have-no-a11y-violations.ts",
            ],
        },
    ],
});
