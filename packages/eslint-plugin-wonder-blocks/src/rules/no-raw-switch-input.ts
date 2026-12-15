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
 * Returns true if the element is a checkbox input with `role="switch"` that
 * WB Switch can replace.
 *
 * Inputs with a dynamic `type` or `role` (e.g. `role={role}`) aren't
 * reported, since they can't be known. Inputs with spread props (e.g.
 * `{...props}`) after the `type` or `role` aren't reported either, since the
 * spread might override them.
 */
function isSwitchInput(node: TSESTree.JSXOpeningElement): boolean {
    const typeIndex = getAttributeIndex(node, "type");
    const roleIndex = getAttributeIndex(node, "role");
    if (typeIndex === -1 || roleIndex === -1) {
        return false;
    }
    const firstIndex = Math.min(typeIndex, roleIndex);
    const hasSpreadAfter = node.attributes.some(
        (a, index) => a.type === "JSXSpreadAttribute" && index > firstIndex,
    );
    if (hasSpreadAfter) {
        return false;
    }
    const type = getAttributeStringValue(node, "type");
    const role = getAttributeStringValue(node, "role");
    return (
        type?.toLowerCase() === "checkbox" && role?.toLowerCase() === "switch"
    );
}

type Options = [];
type MessageIds = "noRawSwitchInput";

export default createRule<Options, MessageIds>({
    name: "no-raw-switch-input",
    meta: {
        docs: {
            description:
                'Disallow raw <input type="checkbox" role="switch"> elements and addStyle("input") switches in favor of Wonder Blocks Switch.',
            recommended: false,
        },
        messages: {
            noRawSwitchInput:
                "Avoid '{{element}}' for switches. Use Wonder Blocks Switch. It provides on/off styles, an optional icon, focus styles and theme support.",
        },
        schema: [],
        type: "suggestion",
    },
    create(context) {
        return createRawElementListeners(["input"], ({node, displayName}) => {
            if (!isSwitchInput(node)) {
                return;
            }
            context.report({
                node,
                messageId: "noRawSwitchInput",
                data: {element: displayName},
            });
        });
    },
    defaultOptions: [],
});
