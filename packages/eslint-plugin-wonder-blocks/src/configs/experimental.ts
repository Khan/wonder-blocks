import strict from "./strict";

/**
 * Every rule in the plugin. New rules are added here first, so this config can
 * report new errors in any minor release.
 *
 * Intended for new projects that start with no code, especially ones where
 * most of the code is written by AI agents. Existing codebases should use
 * `strict` or `recommended` instead.
 */
export default {
    ...strict,
    rules: {
        ...strict.rules,
        // Also report deprecated APIs that existing codebases still use
        // widely.
        "@khanacademy/wonder-blocks/no-deprecated-wb-api": [
            "error",
            {experimental: true},
        ],
        "@khanacademy/wonder-blocks/require-logical-properties-for-rtl":
            "error",
        "@khanacademy/wonder-blocks/no-raw-link": "error",
        "@khanacademy/wonder-blocks/no-raw-search-input": "error",
        "@khanacademy/wonder-blocks/no-raw-select": "error",
        "@khanacademy/wonder-blocks/no-raw-text-input": "error",
        "@khanacademy/wonder-blocks/no-raw-textarea": "error",
        "@khanacademy/wonder-blocks/no-raw-checkbox-input": "error",
        "@khanacademy/wonder-blocks/no-raw-radio-input": "error",
        "@khanacademy/wonder-blocks/no-raw-switch": "error",
        "@khanacademy/wonder-blocks/no-deprecated-wb-token": "error",
        "@khanacademy/wonder-blocks/no-raw-heading": "error",
        "@khanacademy/wonder-blocks/no-raw-paragraph": "error",
    },
};
