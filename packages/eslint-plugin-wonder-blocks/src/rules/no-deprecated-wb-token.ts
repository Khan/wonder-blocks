import {ESLintUtils} from "@typescript-eslint/utils";

import type {TSESTree} from "@typescript-eslint/utils";

import type {WonderBlocksPluginDocs} from "../types";
import {findImportedBinding, getStaticKeyName} from "./import-utils";
import {
    TOKENS_PACKAGE,
    checkTokenPath,
    getExportUse,
    isInTypeQuery,
} from "./token-utils";
import type {TokenPath} from "./token-utils";

const createRule = ESLintUtils.RuleCreator<WonderBlocksPluginDocs>(
    (name) =>
        `https://github.com/Khan/wonder-blocks/blob/main/packages/eslint-plugin-wonder-blocks/docs/${name}.md`,
);

type Options = [];
type MessageIds = "deprecatedToken";

/**
 * A deprecated export of `@khanacademy/wonder-blocks-tokens`.
 */
type DeprecatedExport = {
    /** The name of the export. */
    exportName: string;
    /** What to use instead, shown in the lint message. */
    replacement: string;
};

// To deprecate a token, add an entry to one of these lists.
const DEPRECATED_EXPORTS: ReadonlyArray<DeprecatedExport> = [
    {
        exportName: "color",
        replacement: "Use `semanticColor` tokens instead.",
    },
    {
        exportName: "spacing",
        replacement: "Use `sizing` tokens instead.",
    },
];

const DEPRECATED_PATHS: ReadonlyArray<TokenPath> = [
    {
        exportName: "semanticColor",
        key: "status",
        replacement: "Use `semanticColor.feedback` tokens instead.",
    },
];

export default createRule<Options, MessageIds>({
    name: "no-deprecated-wb-token",
    meta: {
        docs: {
            description: "Disallow deprecated Wonder Blocks tokens.",
            recommended: false,
        },
        messages: {
            deprecatedToken: "`{{name}}` is deprecated. {{replacement}}",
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
                messageId: "deprecatedToken",
                data: {name, replacement},
            });
        }

        /**
         * Check the variables bound to a deprecated export.
         */
        function checkExport(entry: DeprecatedExport) {
            const binding = findImportedBinding(
                sourceCode,
                TOKENS_PACKAGE,
                entry.exportName,
            );

            // import {spacing} from "@khanacademy/wonder-blocks-tokens";
            // Report the import once, not each use. Skip imports that are
            // only used as types, e.g. `keyof typeof spacing`.
            for (const variable of binding.named) {
                if (
                    variable.references.length > 0 &&
                    variable.references.every((reference) =>
                        isInTypeQuery(reference.identifier),
                    )
                ) {
                    continue;
                }
                for (const def of variable.defs) {
                    report(def.node, entry.exportName, entry.replacement);
                }
            }

            // tokens.spacing and const {spacing} = tokens;
            for (const variable of binding.namespace) {
                for (const reference of variable.references) {
                    const identifier = reference.identifier;
                    if (isInTypeQuery(identifier)) {
                        continue;
                    }
                    const use = getExportUse(
                        identifier,
                        entry.exportName,
                        true,
                    );
                    if (use) {
                        report(use, entry.exportName, entry.replacement);
                        continue;
                    }
                    const parent = identifier.parent;
                    if (
                        parent?.type === "VariableDeclarator" &&
                        parent.init === identifier &&
                        parent.id.type === "ObjectPattern"
                    ) {
                        for (const property of parent.id.properties) {
                            if (
                                getStaticKeyName(property) === entry.exportName
                            ) {
                                report(
                                    property,
                                    entry.exportName,
                                    entry.replacement,
                                );
                            }
                        }
                    }
                }
            }
        }

        return {
            Program() {
                for (const entry of DEPRECATED_EXPORTS) {
                    checkExport(entry);
                }
                for (const entry of DEPRECATED_PATHS) {
                    checkTokenPath(sourceCode, entry, report);
                }
            },

            // export {spacing} from "@khanacademy/wonder-blocks-tokens";
            ExportNamedDeclaration(node) {
                if (node.source?.value !== TOKENS_PACKAGE) {
                    return;
                }
                for (const specifier of node.specifiers) {
                    const local = specifier.local;
                    const name =
                        local.type === "Identifier" ? local.name : local.value;
                    const entry = DEPRECATED_EXPORTS.find(
                        (e) => e.exportName === name,
                    );
                    if (entry) {
                        report(specifier, entry.exportName, entry.replacement);
                    }
                }
            },
        };
    },
    defaultOptions: [],
});
