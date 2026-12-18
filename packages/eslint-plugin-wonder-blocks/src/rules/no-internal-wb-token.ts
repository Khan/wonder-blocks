import {ESLintUtils} from "@typescript-eslint/utils";

import type {TSESTree} from "@typescript-eslint/utils";

import type {WonderBlocksPluginDocs} from "../types";
import {checkTokenPath} from "./token-utils";
import type {TokenPath} from "./token-utils";

const createRule = ESLintUtils.RuleCreator<WonderBlocksPluginDocs>(
    (name) =>
        `https://github.com/Khan/wonder-blocks/blob/main/packages/eslint-plugin-wonder-blocks/docs/${name}.md`,
);

type Options = [];
type MessageIds = "internalToken";

// Tokens that Wonder Blocks components use, but that consumer code shouldn't.
// To mark a group of tokens as internal, add an entry to this list.
const INTERNAL_PATHS: ReadonlyArray<TokenPath> = [
    {
        exportName: "semanticColor",
        key: "action",
        replacement:
            "Use a Wonder Blocks component (e.g. `Button`, `IconButton` or `Link`) instead of rebuilding its styles, or use `semanticColor.core` tokens.",
    },
];

export default createRule<Options, MessageIds>({
    name: "no-internal-wb-token",
    meta: {
        docs: {
            description:
                "Disallow Wonder Blocks tokens that are meant for Wonder Blocks components only.",
            recommended: false,
        },
        messages: {
            internalToken:
                "`{{name}}` tokens are meant for Wonder Blocks components only. {{replacement}}",
        },
        schema: [],
        type: "suggestion",
    },
    create(context) {
        const sourceCode = context.sourceCode;

        function report(
            node: TSESTree.Node,
            name: string,
            replacement: string,
        ) {
            context.report({
                node,
                messageId: "internalToken",
                data: {name, replacement},
            });
        }

        return {
            Program() {
                for (const entry of INTERNAL_PATHS) {
                    checkTokenPath(sourceCode, entry, report);
                }
            },
        };
    },
    defaultOptions: [],
});
