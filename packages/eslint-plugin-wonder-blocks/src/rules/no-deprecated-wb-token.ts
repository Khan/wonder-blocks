import {ESLintUtils} from "@typescript-eslint/utils";

import type {TSESLint, TSESTree} from "@typescript-eslint/utils";

import type {WonderBlocksPluginDocs} from "../types";
import {
    findImportedBinding,
    getStaticKeyName,
    getStaticPropertyName,
} from "./import-utils";

const createRule = ESLintUtils.RuleCreator<WonderBlocksPluginDocs>(
    (name) =>
        `https://github.com/Khan/wonder-blocks/blob/main/packages/eslint-plugin-wonder-blocks/docs/${name}.md`,
);

type Options = [];
type MessageIds = "deprecatedToken";

const TOKENS_PACKAGE = "@khanacademy/wonder-blocks-tokens";

/**
 * A deprecated export of `@khanacademy/wonder-blocks-tokens`.
 */
type DeprecatedExport = {
    /** The name of the export. */
    exportName: string;
    /** What to use instead, shown in the lint message. */
    replacement: string;
};

/**
 * A deprecated group of tokens inside an export, e.g. `semanticColor.status`.
 */
type DeprecatedPath = {
    /** The name of the export the group belongs to. */
    exportName: string;
    /** The name of the group's key in the export. */
    key: string;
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

const DEPRECATED_PATHS: ReadonlyArray<DeprecatedPath> = [
    {
        exportName: "semanticColor",
        key: "status",
        replacement: "Use `semanticColor.feedback` tokens instead.",
    },
];

/**
 * Whether `node` is only used as a type, e.g. `keyof typeof spacing`.
 */
function isInTypeQuery(node: TSESTree.Node): boolean {
    let current: TSESTree.Node | undefined = node.parent;
    while (current) {
        if (current.type === "TSTypeQuery") {
            return true;
        }
        current = current.parent;
    }
    return false;
}

/**
 * Get the expression that a reference to an import evaluates to as the given
 * export: the identifier itself for a named import, or the `tokens.foo`
 * member for a namespace import. Returns null if a namespace reference
 * doesn't access `exportName`.
 */
function getExportUse(
    identifier: TSESTree.Node,
    exportName: string,
    viaNamespace: boolean,
): TSESTree.Node | null {
    if (!viaNamespace) {
        return identifier;
    }
    const parent = identifier.parent;
    if (
        parent?.type === "MemberExpression" &&
        parent.object === identifier &&
        getStaticPropertyName(parent) === exportName
    ) {
        return parent;
    }
    return null;
}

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

        /**
         * Report a use of a deprecated group inside an export: `node` is an
         * expression that evaluates to the export, e.g. `semanticColor`.
         */
        function checkPathUse(node: TSESTree.Node, entry: DeprecatedPath) {
            const parent = node.parent;
            const name = `${entry.exportName}.${entry.key}`;

            // semanticColor.status / semanticColor["status"]
            if (
                parent?.type === "MemberExpression" &&
                parent.object === node &&
                getStaticPropertyName(parent) === entry.key
            ) {
                report(parent, name, entry.replacement);
                return;
            }

            // const {status} = semanticColor;
            if (
                parent?.type === "VariableDeclarator" &&
                parent.init === node &&
                parent.id.type === "ObjectPattern"
            ) {
                for (const property of parent.id.properties) {
                    if (getStaticKeyName(property) === entry.key) {
                        report(property, name, entry.replacement);
                    }
                }
            }
        }

        /**
         * Follow an export destructured from a namespace import, e.g.
         * `const {semanticColor} = tokens;`, and check its uses.
         */
        function checkDestructuredExport(
            identifier: TSESTree.Node,
            entry: DeprecatedPath,
        ) {
            const parent = identifier.parent;
            if (
                parent?.type !== "VariableDeclarator" ||
                parent.init !== identifier ||
                parent.id.type !== "ObjectPattern"
            ) {
                return;
            }
            const declared = sourceCode.getDeclaredVariables(parent);
            for (const property of parent.id.properties) {
                if (
                    property.type !== "Property" ||
                    getStaticKeyName(property) !== entry.exportName
                ) {
                    continue;
                }
                const value =
                    property.value.type === "AssignmentPattern"
                        ? property.value.left
                        : property.value;
                if (value.type !== "Identifier") {
                    continue;
                }
                const variable = declared.find((v) => v.name === value.name);
                for (const reference of variable?.references ?? []) {
                    if (!isInTypeQuery(reference.identifier)) {
                        checkPathUse(reference.identifier, entry);
                    }
                }
            }
        }

        /**
         * Check the variables bound to the export a deprecated group is in.
         */
        function checkPath(entry: DeprecatedPath) {
            const binding = findImportedBinding(
                sourceCode,
                TOKENS_PACKAGE,
                entry.exportName,
            );
            const check = (
                variables: Array<TSESLint.Scope.Variable>,
                viaNamespace: boolean,
            ) => {
                for (const variable of variables) {
                    for (const reference of variable.references) {
                        if (isInTypeQuery(reference.identifier)) {
                            continue;
                        }
                        const use = getExportUse(
                            reference.identifier,
                            entry.exportName,
                            viaNamespace,
                        );
                        if (use) {
                            checkPathUse(use, entry);
                        } else if (viaNamespace) {
                            checkDestructuredExport(
                                reference.identifier,
                                entry,
                            );
                        }
                    }
                }
            };
            check(binding.named, false);
            check(binding.namespace, true);
        }

        return {
            Program() {
                for (const entry of DEPRECATED_EXPORTS) {
                    checkExport(entry);
                }
                for (const entry of DEPRECATED_PATHS) {
                    checkPath(entry);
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
