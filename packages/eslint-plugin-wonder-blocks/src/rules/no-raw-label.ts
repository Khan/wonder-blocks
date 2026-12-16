import {ESLintUtils} from "@typescript-eslint/utils";

import type {TSESTree} from "@typescript-eslint/utils";

import type {WonderBlocksPluginDocs} from "../types";
import {getStaticAttributeValue} from "./jsx-utils";
import {createRawElementListeners} from "./raw-element-utils";

const createRule = ESLintUtils.RuleCreator<WonderBlocksPluginDocs>(
    (name) =>
        `https://github.com/Khan/wonder-blocks/blob/main/packages/eslint-plugin-wonder-blocks/docs/${name}.md`,
);

/**
 * Returns the element's name as written in the code, e.g. "View" or
 * "core.View".
 */
function getElementName(name: TSESTree.JSXTagNameExpression): string {
    if (name.type === "JSXMemberExpression") {
        return `${getElementName(name.object)}.${name.property.name}`;
    }
    if (name.type === "JSXNamespacedName") {
        return `${name.namespace.name}:${name.name.name}`;
    }
    return name.name;
}

type Options = [];
type MessageIds = "noRawLabel" | "noLabelTag";

export default createRule<Options, MessageIds>({
    name: "no-raw-label",
    meta: {
        docs: {
            description:
                'Disallow raw <label> elements, addStyle("label") components and tag="label" in favor of Wonder Blocks LabeledField.',
            recommended: false,
        },
        messages: {
            noRawLabel:
                "Avoid '{{element}}'. Use LabeledField from @khanacademy/wonder-blocks-labeled-field to label form fields. It connects the label, description and error message to the field for screen readers. Checkbox and Choice take their own label prop instead.",
            noLabelTag:
                "Avoid tag=\"label\" on '<{{element}}>'. Use LabeledField from @khanacademy/wonder-blocks-labeled-field to label form fields. It connects the label, description and error message to the field for screen readers. Checkbox and Choice take their own label prop instead.",
        },
        schema: [],
        type: "suggestion",
    },
    create(context) {
        const rawElementListeners = createRawElementListeners(
            ["label"],
            ({node, displayName}) => {
                context.report({
                    node,
                    messageId: "noRawLabel",
                    data: {element: displayName},
                });
            },
        );

        return {
            ...rawElementListeners,

            JSXOpeningElement(node) {
                rawElementListeners.JSXOpeningElement(node);

                // <View tag="label">, <BodyText tag="label">, etc. A raw
                // <label> is already reported above.
                if (
                    node.name.type === "JSXIdentifier" &&
                    node.name.name === "label"
                ) {
                    return;
                }
                if (getStaticAttributeValue(node, "tag") === "label") {
                    context.report({
                        node,
                        messageId: "noLabelTag",
                        data: {element: getElementName(node.name)},
                    });
                }
            },
        };
    },
    defaultOptions: [],
});
