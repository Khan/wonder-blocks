import {ESLintUtils} from "@typescript-eslint/utils";

import type {TSESTree} from "@typescript-eslint/utils";

import type {WonderBlocksPluginDocs} from "../types";
import {getAttributeStringValue} from "./jsx-utils";
import {createRawElementListeners} from "./raw-element-utils";

const createRule = ESLintUtils.RuleCreator<WonderBlocksPluginDocs>(
    (name) =>
        `https://github.com/Khan/wonder-blocks/blob/main/packages/eslint-plugin-wonder-blocks/docs/${name}.md`,
);

/**
 * Returns the index of the attribute with the given name, or -1 if the
 * element doesn't have it.
 */
function getAttributeIndex(
    node: TSESTree.JSXOpeningElement,
    attributeName: string,
): number {
    return node.attributes.findIndex(
        (a) =>
            a.type === "JSXAttribute" &&
            a.name.type === "JSXIdentifier" &&
            a.name.name === attributeName,
    );
}

/**
 * Returns true if the element is a checkbox input that WB Checkbox can
 * replace.
 *
 * Inputs with a dynamic `type` (e.g. `type={inputType}`) aren't reported,
 * since the type can't be known. Inputs with spread props (e.g. `{...props}`)
 * after the `type` aren't reported either, since the spread might override it.
 *
 * Checkboxes with `role="switch"` are switches, not checkboxes, so they aren't
 * reported. Neither are checkboxes with a dynamic `role`, since it might be
 * `switch`.
 */
function isCheckboxInput(node: TSESTree.JSXOpeningElement): boolean {
    const typeIndex = getAttributeIndex(node, "type");
    if (typeIndex === -1) {
        return false;
    }
    const hasSpreadAfterType = node.attributes.some(
        (a, index) => a.type === "JSXSpreadAttribute" && index > typeIndex,
    );
    if (hasSpreadAfterType) {
        return false;
    }
    const type = getAttributeStringValue(node, "type");
    if (type?.toLowerCase() !== "checkbox") {
        return false;
    }
    if (getAttributeIndex(node, "role") === -1) {
        return true;
    }
    const role = getAttributeStringValue(node, "role");
    return role !== null && role.toLowerCase() !== "switch";
}

type Options = [];
type MessageIds = "noRawCheckboxInput";

export default createRule<Options, MessageIds>({
    name: "no-raw-checkbox-input",
    meta: {
        docs: {
            description:
                'Disallow raw <input type="checkbox"> elements and addStyle("input") checkboxes in favor of Wonder Blocks Checkbox and CheckboxGroup.',
            recommended: false,
        },
        messages: {
            noRawCheckboxInput:
                "Avoid '{{element}}' for checkboxes. Use Wonder Blocks Checkbox, or CheckboxGroup for a group of options. They provide labels, focus styles, error states and theme support.",
        },
        schema: [],
        type: "suggestion",
    },
    create(context) {
        return createRawElementListeners(["input"], ({node, displayName}) => {
            if (!isCheckboxInput(node)) {
                return;
            }
            context.report({
                node,
                messageId: "noRawCheckboxInput",
                data: {element: displayName},
            });
        });
    },
    defaultOptions: [],
});
