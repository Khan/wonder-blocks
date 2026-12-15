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
 * Returns true if the element is a radio input that WB RadioGroup can
 * replace.
 *
 * Inputs with a dynamic `type` (e.g. `type={inputType}`) aren't reported,
 * since the type can't be known. Inputs with spread props (e.g. `{...props}`)
 * after the `type` aren't reported either, since the spread might override it.
 */
function isRadioInput(node: TSESTree.JSXOpeningElement): boolean {
    const typeIndex = node.attributes.findIndex(
        (a) =>
            a.type === "JSXAttribute" &&
            a.name.type === "JSXIdentifier" &&
            a.name.name === "type",
    );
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
    return type?.toLowerCase() === "radio";
}

type Options = [];
type MessageIds = "noRawRadioInput";

export default createRule<Options, MessageIds>({
    name: "no-raw-radio-input",
    meta: {
        docs: {
            description:
                'Disallow raw <input type="radio"> elements and addStyle("input") radios in favor of Wonder Blocks RadioGroup.',
            recommended: false,
        },
        messages: {
            noRawRadioInput:
                "Avoid '{{element}}' for radio buttons. Use Wonder Blocks RadioGroup with Choice options. It provides a labeled group, focus styles, error states and theme support.",
        },
        schema: [],
        type: "suggestion",
    },
    create(context) {
        return createRawElementListeners(["input"], ({node, displayName}) => {
            if (!isRadioInput(node)) {
                return;
            }
            context.report({
                node,
                messageId: "noRawRadioInput",
                data: {element: displayName},
            });
        });
    },
    defaultOptions: [],
});
