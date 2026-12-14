import {ESLintUtils} from "@typescript-eslint/utils";

import type {TSESTree} from "@typescript-eslint/utils";

import type {WonderBlocksPluginDocs} from "../types";

const createRule = ESLintUtils.RuleCreator<WonderBlocksPluginDocs>(
    (name) =>
        `https://github.com/Khan/wonder-blocks/blob/main/packages/eslint-plugin-wonder-blocks/docs/${name}.md`,
);

type Options = [];
type MessageIds = "noRawLink";

/**
 * Returns true if the element has an explicit `href` attribute. Anchors
 * without `href` (e.g. `<a id="section">` anchor targets) aren't links.
 */
function hasHrefAttribute(node: TSESTree.JSXOpeningElement): boolean {
    return node.attributes.some(
        (attr) =>
            attr.type === "JSXAttribute" &&
            attr.name.type === "JSXIdentifier" &&
            attr.name.name === "href",
    );
}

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
        // Tracks variable names assigned via addStyle("a") in this file.
        const styledLinkNames = new Set<string>();

        return {
            // Detect: const StyledLink = addStyle("a")
            VariableDeclarator(node: TSESTree.VariableDeclarator) {
                if (
                    node.id.type !== "Identifier" ||
                    node.init?.type !== "CallExpression"
                ) {
                    return;
                }
                const call = node.init;
                if (
                    call.callee.type === "Identifier" &&
                    call.callee.name === "addStyle" &&
                    call.arguments.length >= 1 &&
                    call.arguments[0].type === "Literal" &&
                    call.arguments[0].value === "a"
                ) {
                    styledLinkNames.add(node.id.name);
                }
            },

            JSXOpeningElement(node: TSESTree.JSXOpeningElement) {
                if (node.name.type !== "JSXIdentifier") {
                    return;
                }
                const name = node.name.name;

                if (name !== "a" && !styledLinkNames.has(name)) {
                    return;
                }

                if (!hasHrefAttribute(node)) {
                    return;
                }

                context.report({
                    node,
                    messageId: "noRawLink",
                    data: {element: `<${name}>`},
                });
            },
        };
    },
    defaultOptions: [],
});
