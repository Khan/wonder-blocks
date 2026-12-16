import {ESLintUtils} from "@typescript-eslint/utils";

import type {TSESTree} from "@typescript-eslint/utils";

import type {WonderBlocksPluginDocs} from "../types";
import {createRawElementListeners} from "./raw-element-utils";

const createRule = ESLintUtils.RuleCreator<WonderBlocksPluginDocs>(
    (name) =>
        `https://github.com/Khan/wonder-blocks/blob/main/packages/eslint-plugin-wonder-blocks/docs/${name}.md`,
);

/**
 * Returns true if the element allows selecting more than one option, i.e. it
 * has a `multiple` attribute that isn't `multiple={false}`.
 */
function isMultiple(node: TSESTree.JSXOpeningElement): boolean {
    const attr = node.attributes.find(
        (a): a is TSESTree.JSXAttribute =>
            a.type === "JSXAttribute" &&
            a.name.type === "JSXIdentifier" &&
            a.name.name === "multiple",
    );
    if (!attr) {
        return false;
    }
    return !(
        attr.value?.type === "JSXExpressionContainer" &&
        attr.value.expression.type === "Literal" &&
        attr.value.expression.value === false
    );
}

type Options = [];
type MessageIds = "noRawSelect";

export default createRule<Options, MessageIds>({
    name: "no-raw-select",
    meta: {
        docs: {
            description:
                'Disallow raw <select> elements and addStyle("select") components in favor of Wonder Blocks SingleSelect and MultiSelect.',
            recommended: false,
        },
        messages: {
            noRawSelect:
                "Avoid '{{element}}'. Use Wonder Blocks {{component}} with OptionItem children, wrapped in LabeledField for a visible label. It provides focus styles, keyboard navigation, filtering, error states and theme support.",
        },
        schema: [],
        type: "suggestion",
    },
    create(context) {
        return createRawElementListeners(["select"], ({node, displayName}) => {
            context.report({
                node,
                messageId: "noRawSelect",
                data: {
                    element: displayName,
                    component: isMultiple(node)
                        ? "MultiSelect"
                        : "SingleSelect",
                },
            });
        });
    },
    defaultOptions: [],
});
