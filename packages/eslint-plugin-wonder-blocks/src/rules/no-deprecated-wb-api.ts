import {ESLintUtils} from "@typescript-eslint/utils";

import type {TSESLint, TSESTree} from "@typescript-eslint/utils";

import type {WonderBlocksPluginDocs} from "../types";
import {findImportedBinding, getStaticPropertyName} from "./import-utils";

const createRule = ESLintUtils.RuleCreator<WonderBlocksPluginDocs>(
    (name) =>
        `https://github.com/Khan/wonder-blocks/blob/main/packages/eslint-plugin-wonder-blocks/docs/${name}.md`,
);

type Options = [{experimental?: boolean}?];
type MessageIds = "deprecatedExport" | "deprecatedProp";

/**
 * A deprecated export of a Wonder Blocks package.
 */
type DeprecatedExport = {
    /** The package the export comes from. */
    source: string;
    /** The name of the export. */
    exportName: string;
    /** What to use instead, shown in the lint message. */
    replacement: string;
    /**
     * Whether the export is only reported when the `experimental` option is
     * on. Use this for deprecated exports that existing codebases still use
     * widely.
     */
    experimental?: boolean;
};

/**
 * A deprecated prop of a Wonder Blocks component.
 */
type DeprecatedProp = {
    /** The package the component comes from. */
    source: string;
    /** The name of the component's export. */
    component: string;
    /** The name of the prop. */
    prop: string;
    /** What to use instead, shown in the lint message. */
    replacement: string;
    /**
     * Whether the prop no longer has any effect, so autofix can remove it.
     */
    removable?: boolean;
    /**
     * Whether the prop is only reported when the `experimental` option is on.
     * Use this for deprecated props that existing codebases still use widely.
     */
    experimental?: boolean;
};

// To deprecate a Wonder Blocks API, add an entry to one of these lists. Mark
// it `experimental` if existing codebases still use it widely, so it's only
// reported by the `experimental` config.
const DEPRECATED_EXPORTS: ReadonlyArray<DeprecatedExport> = [
    {
        source: "@khanacademy/wonder-blocks-core",
        exportName: "Id",
        replacement: "Use React's `useId` hook instead.",
    },
    {
        source: "@khanacademy/wonder-blocks-layout",
        exportName: "Strut",
        replacement:
            "Use the CSS `gap` property on a parent with a flex layout instead.",
        experimental: true,
    },
    {
        source: "@khanacademy/wonder-blocks-layout",
        exportName: "Spring",
        replacement:
            "Use CSS flexbox or grid properties on the parent instead, e.g. `justify-content: space-between`.",
        experimental: true,
    },
    {
        source: "@khanacademy/wonder-blocks-form",
        exportName: "LabeledTextField",
        replacement:
            "Use `LabeledField` from `@khanacademy/wonder-blocks-labeled-field` with `TextField` instead.",
        experimental: true,
    },
    {
        source: "@khanacademy/wonder-blocks-core",
        exportName: "Text",
        replacement:
            "Use `BodyText` or `Heading` from `@khanacademy/wonder-blocks-typography` instead. These components apply font tokens for styling.",
        experimental: true,
    },
];

const DEPRECATED_PROPS: ReadonlyArray<DeprecatedProp> = [
    {
        source: "@khanacademy/wonder-blocks-form",
        component: "TextArea",
        prop: "resizeType",
        replacement: "Use the `autoResize` prop instead.",
    },
    {
        source: "@khanacademy/wonder-blocks-popover",
        component: "Popover",
        prop: "autoUpdate",
        replacement:
            "The popover always keeps its position in sync with its anchor now, so this prop has no effect. Remove it.",
        removable: true,
    },
    {
        source: "@khanacademy/wonder-blocks-popover",
        component: "Popover",
        prop: "initialFocusDelay",
        replacement:
            "Initial focus is applied as soon as the popover opens now, so this prop has no effect. Remove it.",
        removable: true,
    },
];

/**
 * Find the variable that `name` refers to at `node`, if any.
 */
function findVariable(
    scope: TSESLint.Scope.Scope | null,
    name: string,
): TSESLint.Scope.Variable | null {
    let current = scope;
    while (current) {
        const variable = current.set.get(name);
        if (variable) {
            return variable;
        }
        current = current.upper;
    }
    return null;
}

export default createRule<Options, MessageIds>({
    name: "no-deprecated-wb-api",
    meta: {
        docs: {
            description:
                "Disallow deprecated Wonder Blocks components and props.",
            recommended: false,
        },
        messages: {
            deprecatedExport: "`{{name}}` is deprecated. {{replacement}}",
            deprecatedProp:
                "The `{{prop}}` prop of `{{component}}` is deprecated. {{replacement}}",
        },
        fixable: "code",
        schema: [
            {
                type: "object",
                properties: {
                    experimental: {
                        type: "boolean",
                        description:
                            "Also report deprecated APIs that existing codebases still use widely (default: false).",
                    },
                },
                additionalProperties: false,
            },
        ],
        type: "suggestion",
    },
    create(context) {
        const sourceCode = context.sourceCode;
        const experimental = context.options[0]?.experimental ?? false;
        const deprecatedExports = DEPRECATED_EXPORTS.filter(
            (entry) => experimental || !entry.experimental,
        );
        const deprecatedProps = DEPRECATED_PROPS.filter(
            (entry) => experimental || !entry.experimental,
        );

        // The variables bound to each component that has deprecated props,
        // so JSX elements can be matched to their import.
        const componentVariables = new Map<
            TSESLint.Scope.Variable,
            ReadonlyArray<DeprecatedProp>
        >();
        const namespaceVariables = new Map<
            TSESLint.Scope.Variable,
            Map<string, ReadonlyArray<DeprecatedProp>>
        >();

        function reportExport(node: TSESTree.Node, entry: DeprecatedExport) {
            context.report({
                node,
                messageId: "deprecatedExport",
                data: {
                    name: entry.exportName,
                    replacement: entry.replacement,
                },
            });
        }

        /**
         * Get the deprecated props of the component that a JSX element
         * renders, e.g. `<TextArea>` or `<form.TextArea>`.
         */
        function getDeprecatedProps(
            node: TSESTree.JSXOpeningElement,
        ): ReadonlyArray<DeprecatedProp> | undefined {
            const scope = sourceCode.getScope(node);
            const name = node.name;

            if (name.type === "JSXIdentifier") {
                const variable = findVariable(scope, name.name);
                return variable ? componentVariables.get(variable) : undefined;
            }

            if (
                name.type === "JSXMemberExpression" &&
                name.object.type === "JSXIdentifier"
            ) {
                const variable = findVariable(scope, name.object.name);
                return variable
                    ? namespaceVariables.get(variable)?.get(name.property.name)
                    : undefined;
            }

            return undefined;
        }

        return {
            Program() {
                for (const entry of deprecatedExports) {
                    const binding = findImportedBinding(
                        sourceCode,
                        entry.source,
                        entry.exportName,
                    );

                    // import {Id} from "@khanacademy/wonder-blocks-core";
                    // Report the import once, not each use.
                    for (const variable of binding.named) {
                        for (const def of variable.defs) {
                            reportExport(def.node, entry);
                        }
                    }

                    // core.Id and <core.Id>
                    for (const variable of binding.namespace) {
                        for (const reference of variable.references) {
                            const parent = reference.identifier.parent;
                            if (
                                parent?.type === "MemberExpression" &&
                                parent.object === reference.identifier &&
                                getStaticPropertyName(parent) ===
                                    entry.exportName
                            ) {
                                reportExport(parent, entry);
                            }
                            // <core.Id>, reported on the opening tag only
                            if (
                                parent?.type === "JSXMemberExpression" &&
                                parent.object === reference.identifier &&
                                parent.property.name === entry.exportName &&
                                parent.parent?.type === "JSXOpeningElement"
                            ) {
                                reportExport(parent, entry);
                            }
                        }
                    }
                }

                const propsByComponent = new Map<
                    string,
                    Array<DeprecatedProp>
                >();
                for (const entry of deprecatedProps) {
                    const key = `${entry.source}\0${entry.component}`;
                    const list = propsByComponent.get(key) ?? [];
                    list.push(entry);
                    propsByComponent.set(key, list);
                }

                for (const entries of propsByComponent.values()) {
                    const {source, component} = entries[0];
                    const binding = findImportedBinding(
                        sourceCode,
                        source,
                        component,
                    );
                    for (const variable of binding.named) {
                        componentVariables.set(variable, entries);
                    }
                    for (const variable of binding.namespace) {
                        const byName =
                            namespaceVariables.get(variable) ??
                            new Map<string, ReadonlyArray<DeprecatedProp>>();
                        byName.set(component, entries);
                        namespaceVariables.set(variable, byName);
                    }
                }
            },

            // export {Id} from "@khanacademy/wonder-blocks-core";
            ExportNamedDeclaration(node) {
                if (!node.source) {
                    return;
                }
                for (const specifier of node.specifiers) {
                    const local = specifier.local;
                    const name =
                        local.type === "Identifier" ? local.name : local.value;
                    const entry = deprecatedExports.find(
                        (e) =>
                            e.source === node.source?.value &&
                            e.exportName === name,
                    );
                    if (entry) {
                        reportExport(specifier, entry);
                    }
                }
            },

            JSXOpeningElement(node) {
                const entries = getDeprecatedProps(node);
                if (!entries) {
                    return;
                }

                for (const attribute of node.attributes) {
                    if (
                        attribute.type !== "JSXAttribute" ||
                        attribute.name.type !== "JSXIdentifier"
                    ) {
                        continue;
                    }
                    const propName = attribute.name.name;
                    const entry = entries.find((e) => e.prop === propName);
                    if (!entry) {
                        continue;
                    }

                    const before = sourceCode.getTokenBefore(attribute);
                    context.report({
                        node: attribute,
                        messageId: "deprecatedProp",
                        data: {
                            prop: entry.prop,
                            component: entry.component,
                            replacement: entry.replacement,
                        },
                        // Remove the prop and the whitespace before it.
                        fix:
                            entry.removable && before
                                ? (fixer) =>
                                      fixer.removeRange([
                                          before.range[1],
                                          attribute.range[1],
                                      ])
                                : null,
                    });
                }
            },
        };
    },
    defaultOptions: [],
});
