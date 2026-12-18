import {ESLintUtils} from "@typescript-eslint/utils";

import type {WonderBlocksPluginDocs} from "../types";
import {createRawElementListeners} from "./raw-element-utils";

const createRule = ESLintUtils.RuleCreator<WonderBlocksPluginDocs>(
    (name) =>
        `https://github.com/Khan/wonder-blocks/blob/main/packages/eslint-plugin-wonder-blocks/docs/${name}.md`,
);

type Options = [];
type MessageIds = "noRawParagraph";

export default createRule<Options, MessageIds>({
    name: "no-raw-paragraph",
    meta: {
        docs: {
            description:
                'Disallow raw <p> elements and addStyle("p") components in favor of Wonder Blocks BodyText.',
            recommended: false,
        },
        messages: {
            noRawParagraph:
                "Avoid '{{element}}'. Use BodyText from @khanacademy/wonder-blocks-typography, which renders a <p> by default and applies the font tokens.",
        },
        schema: [],
        type: "suggestion",
    },
    create(context) {
        return createRawElementListeners(["p"], ({node, displayName}) => {
            context.report({
                node,
                messageId: "noRawParagraph",
                data: {element: displayName},
            });
        });
    },
    defaultOptions: [],
});
