import {ESLintUtils} from "@typescript-eslint/utils";

import type {TSESTree} from "@typescript-eslint/utils";

import type {WonderBlocksPluginDocs} from "../types";
import {hasAttribute} from "./jsx-utils";
import {createRawElementListeners} from "./raw-element-utils";

const createRule = ESLintUtils.RuleCreator<WonderBlocksPluginDocs>(
    (name) =>
        `https://github.com/Khan/wonder-blocks/blob/main/packages/eslint-plugin-wonder-blocks/docs/${name}.md`,
);

/**
 * Returns true if the element is inside an `<svg>`, where `<a>` is an SVG
 * link that WB Link can't replace. Content inside `<foreignObject>` is HTML
 * again, so the search stops there.
 */
function isInsideSvg(node: TSESTree.JSXOpeningElement): boolean {
    // node.parent is the element's own JSXElement, so start above it.
    let current: TSESTree.Node | undefined = node.parent.parent;
    while (current) {
        if (
            current.type === "JSXElement" &&
            current.openingElement.name.type === "JSXIdentifier"
        ) {
            const name = current.openingElement.name.name;
            if (name === "foreignObject") {
                return false;
            }
            if (name === "svg") {
                return true;
            }
        }
        current = current.parent;
    }
    return false;
}

type Options = [];
type MessageIds = "noRawLink";

export default createRule<Options, MessageIds>({
    name: "no-raw-link",
    meta: {
        docs: {
            description:
                'Disallow raw <a href> elements and addStyle("a") components in favor of Wonder Blocks Link.',
            recommended: false,
        },
        messages: {
            noRawLink:
                "Avoid '{{element}}' with href. Use Wonder Blocks Link for text links, or Button/IconButton with href for links that look like buttons. They provide focus styles, client-side routing and external link handling.",
        },
        schema: [],
        type: "suggestion",
    },
    create(context) {
        return createRawElementListeners(["a"], ({node, displayName}) => {
            // Anchors without href (e.g. <a id="section"> anchor targets)
            // aren't links.
            if (!hasAttribute(node, "href")) {
                return;
            }
            // SVG links can't use WB Link.
            if (isInsideSvg(node)) {
                return;
            }
            context.report({
                node,
                messageId: "noRawLink",
                data: {element: displayName},
            });
        });
    },
    defaultOptions: [],
});
