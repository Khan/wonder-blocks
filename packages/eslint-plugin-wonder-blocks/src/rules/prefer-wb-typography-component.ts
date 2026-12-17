import {ESLintUtils} from "@typescript-eslint/utils";

import type {TSESTree} from "@typescript-eslint/utils";

import type {WonderBlocksPluginDocs} from "../types";
import {findImportedBinding} from "./import-utils";
import {createRawElementListeners} from "./raw-element-utils";

const createRule = ESLintUtils.RuleCreator<WonderBlocksPluginDocs>(
    (name) =>
        `https://github.com/Khan/wonder-blocks/blob/main/packages/eslint-plugin-wonder-blocks/docs/${name}.md`,
);

const RAW_TYPOGRAPHY_TAGS = ["p", "h1", "h2", "h3", "h4", "h5", "h6"];

const CORE_PACKAGE = "@khanacademy/wonder-blocks-core";

type Options = [];
type MessageIds = "rawParagraph" | "rawHeading" | "coreText";

export default createRule<Options, MessageIds>({
    name: "prefer-wb-typography-component",
    meta: {
        docs: {
            description:
                "Disallow raw <p> and <h1>-<h6> elements, addStyle versions of them, and Text from wonder-blocks-core in favor of Wonder Blocks BodyText and Heading.",
            recommended: false,
        },
        messages: {
            rawParagraph:
                "Avoid '{{element}}'. Use BodyText from @khanacademy/wonder-blocks-typography, which renders a <p> by default and applies the font tokens.",
            rawHeading:
                "Avoid '{{element}}'. Use Heading from @khanacademy/wonder-blocks-typography with tag=\"{{tag}}\", which applies the font tokens. Pick the size and weight separately from the tag.",
            coreText:
                "Avoid Text from @khanacademy/wonder-blocks-core. Use BodyText or Heading from @khanacademy/wonder-blocks-typography, which apply the font tokens.",
        },
        schema: [],
        type: "suggestion",
    },
    create(context) {
        const sourceCode = context.sourceCode;

        const rawElementListeners = createRawElementListeners(
            RAW_TYPOGRAPHY_TAGS,
            ({node, tagName, displayName}) => {
                if (tagName === "p") {
                    context.report({
                        node,
                        messageId: "rawParagraph",
                        data: {element: displayName},
                    });
                } else {
                    context.report({
                        node,
                        messageId: "rawHeading",
                        data: {element: displayName, tag: tagName},
                    });
                }
            },
        );

        function reportCoreText(node: TSESTree.Node) {
            context.report({node, messageId: "coreText"});
        }

        return {
            ...rawElementListeners,

            Program() {
                const binding = findImportedBinding(
                    sourceCode,
                    CORE_PACKAGE,
                    "Text",
                );

                // import {Text} from "@khanacademy/wonder-blocks-core";
                // Report each <Text> element.
                for (const variable of binding.named) {
                    for (const reference of variable.references) {
                        const parent = reference.identifier.parent;
                        if (
                            parent?.type === "JSXOpeningElement" &&
                            parent.name === reference.identifier
                        ) {
                            reportCoreText(parent);
                        }
                    }
                }

                // import * as core from "@khanacademy/wonder-blocks-core";
                // Report each <core.Text> element.
                for (const variable of binding.namespace) {
                    for (const reference of variable.references) {
                        const parent = reference.identifier.parent;
                        if (
                            parent?.type === "JSXMemberExpression" &&
                            parent.object === reference.identifier &&
                            parent.property.name === "Text" &&
                            parent.parent?.type === "JSXOpeningElement"
                        ) {
                            reportCoreText(parent.parent);
                        }
                    }
                }
            },
        };
    },
    defaultOptions: [],
});
