import type {RuleTesterConfig} from "@typescript-eslint/rule-tester";

/**
 * Shared RuleTester config for all of the lint rule unit tests.
 *
 * Usage:
 *
 * ```ts
 * import {RuleTester} from "@typescript-eslint/rule-tester";
 * import {ruleTesterConfig} from "./rule-tester-config";
 *
 * const ruleTester = new RuleTester(ruleTesterConfig);
 * ```
 */
export const ruleTesterConfig: RuleTesterConfig = {
    languageOptions: {
        parserOptions: {
            ecmaVersion: "latest",
            sourceType: "module",
            ecmaFeatures: {
                jsx: true,
            },
        },
    },
};
