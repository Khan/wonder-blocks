import {ESLintUtils} from "@typescript-eslint/utils";

import type {WonderBlocksPluginDocs} from "../types";
import {createRawElementListeners} from "./raw-element-utils";

const createRule = ESLintUtils.RuleCreator<WonderBlocksPluginDocs>(
    (name) =>
        `https://github.com/Khan/wonder-blocks/blob/main/packages/eslint-plugin-wonder-blocks/docs/${name}.md`,
);

const HEADING_TAGS = ["h1", "h2", "h3", "h4", "h5", "h6"];

type Options = [];
type MessageIds = "noRawHeading";

export default createRule<Options, MessageIds>({
    name: "no-raw-heading",
    meta: {
        docs: {
            description:
                "Disallow raw <h1>-<h6> elements and addStyle versions of them in favor of Wonder Blocks Heading.",
            recommended: false,
        },
        messages: {
            noRawHeading:
                "Avoid '{{element}}'. Use Heading from @khanacademy/wonder-blocks-typography with tag=\"{{tag}}\", which applies the font tokens. Pick the size and weight separately from the tag.",
        },
        schema: [],
        type: "suggestion",
    },
    create(context) {
        return createRawElementListeners(
            HEADING_TAGS,
            ({node, tagName, displayName}) => {
                context.report({
                    node,
                    messageId: "noRawHeading",
                    data: {element: displayName, tag: tagName},
                });
            },
        );
    },
    defaultOptions: [],
});
