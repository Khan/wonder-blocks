import type {TSESLint, TSESTree} from "@typescript-eslint/utils";

import {
    findImportedBinding,
    getStaticKeyName,
    getStaticPropertyName,
} from "./import-utils";

export const TOKENS_PACKAGE = "@khanacademy/wonder-blocks-tokens";

/**
 * A group of tokens inside an export of `@khanacademy/wonder-blocks-tokens`,
 * e.g. `semanticColor.status`.
 */
export type TokenPath = {
    /** The name of the export the group belongs to. */
    exportName: string;
    /** The name of the group's key in the export. */
    key: string;
    /** What to use instead, shown in the lint message. */
    replacement: string;
};

/**
 * Report a use of a token path.
 *
 * @param node The node to report.
 * @param name The token path that is used, e.g. `semanticColor.status`.
 * @param replacement What to use instead.
 */
export type ReportTokenUse = (
    node: TSESTree.Node,
    name: string,
    replacement: string,
) => void;

/**
 * Whether `node` is only used as a type, e.g. `keyof typeof spacing`.
 */
export function isInTypeQuery(node: TSESTree.Node): boolean {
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
export function getExportUse(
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

/**
 * Report a use of a token path: `node` is an expression that evaluates to
 * the export, e.g. `semanticColor`.
 */
function checkPathUse(
    node: TSESTree.Node,
    entry: TokenPath,
    report: ReportTokenUse,
) {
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
    sourceCode: Readonly<TSESLint.SourceCode>,
    identifier: TSESTree.Node,
    entry: TokenPath,
    report: ReportTokenUse,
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
                checkPathUse(reference.identifier, entry, report);
            }
        }
    }
}

/**
 * Report each use of a token path in the file: where it's accessed or
 * destructured, including through aliased and namespace imports. Type-only
 * uses aren't reported.
 */
export function checkTokenPath(
    sourceCode: Readonly<TSESLint.SourceCode>,
    entry: TokenPath,
    report: ReportTokenUse,
) {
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
                    checkPathUse(use, entry, report);
                } else if (viaNamespace) {
                    checkDestructuredExport(
                        sourceCode,
                        reference.identifier,
                        entry,
                        report,
                    );
                }
            }
        }
    };
    check(binding.named, false);
    check(binding.namespace, true);
}
