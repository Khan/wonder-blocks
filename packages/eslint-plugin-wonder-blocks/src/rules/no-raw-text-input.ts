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
 * The input types that WB TextField supports. An `<input>` without a `type`
 * is a text input.
 */
const TEXT_INPUT_TYPES = new Set([
    "text",
    "password",
    "email",
    "tel",
    "number",
]);

/**
 * Returns true if the element is a text input that WB TextField can replace.
 *
 * Inputs with a dynamic `type` (e.g. `type={inputType}`) aren't reported,
 * since the type can't be known. Inputs with spread props (e.g. `{...props}`)
 * after the `type`, or without a `type`, aren't reported either, since the
 * spread might set it. A `type` after the spread wins, so it's still checked.
 */
function isTextInput(node: TSESTree.JSXOpeningElement): boolean {
    const typeIndex = node.attributes.findIndex(
        (a) =>
            a.type === "JSXAttribute" &&
            a.name.type === "JSXIdentifier" &&
            a.name.name === "type",
    );
    const hasSpreadAfterType = node.attributes.some(
        (a, index) => a.type === "JSXSpreadAttribute" && index > typeIndex,
    );
    if (hasSpreadAfterType) {
        return false;
    }
    if (typeIndex === -1) {
        return true;
    }
    const type = getAttributeStringValue(node, "type");
    return type !== null && TEXT_INPUT_TYPES.has(type.toLowerCase());
}

type Options = [];
type MessageIds = "noRawTextInput";

export default createRule<Options, MessageIds>({
    name: "no-raw-text-input",
    meta: {
        docs: {
            description:
                'Disallow raw text <input> elements and addStyle("input") components in favor of Wonder Blocks TextField.',
            recommended: false,
        },
        messages: {
            noRawTextInput:
                "Avoid '{{element}}' for text input. Use Wonder Blocks TextField, wrapped in LabeledField for a visible label. It provides focus styles, validation, error states and theme support.",
        },
        schema: [],
        type: "suggestion",
    },
    create(context) {
        return createRawElementListeners(["input"], ({node, displayName}) => {
            if (!isTextInput(node)) {
                return;
            }
            context.report({
                node,
                messageId: "noRawTextInput",
                data: {element: displayName},
            });
        });
    },
    defaultOptions: [],
});
