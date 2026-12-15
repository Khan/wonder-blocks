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
 * Returns true if the element has `type="search"`. Inputs with a dynamic
 * `type` (e.g. `type={inputType}`) aren't reported, since the type can't be
 * known. Neither are inputs with spread props (e.g. `{...props}`) after the
 * `type`, since the spread might override it.
 */
function isSearchInput(node: TSESTree.JSXOpeningElement): boolean {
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
    return getAttributeStringValue(node, "type")?.toLowerCase() === "search";
}

type Options = [];
type MessageIds = "noRawSearchInput";

export default createRule<Options, MessageIds>({
    name: "no-raw-search-input",
    meta: {
        docs: {
            description:
                'Disallow raw <input type="search"> elements and addStyle("input") components in favor of Wonder Blocks SearchField.',
            recommended: false,
        },
        messages: {
            noRawSearchInput:
                "Avoid '{{element}}' with type=\"search\". Use Wonder Blocks SearchField. It provides a search icon, a clear button with a translated label, focus styles and theme support.",
        },
        schema: [],
        type: "suggestion",
    },
    create(context) {
        return createRawElementListeners(["input"], ({node, displayName}) => {
            if (!isSearchInput(node)) {
                return;
            }
            context.report({
                node,
                messageId: "noRawSearchInput",
                data: {element: displayName},
            });
        });
    },
    defaultOptions: [],
});
