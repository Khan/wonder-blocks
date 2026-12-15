import {ESLintUtils} from "@typescript-eslint/utils";

import type {WonderBlocksPluginDocs} from "../types";
import {createRawElementListeners} from "./raw-element-utils";

const createRule = ESLintUtils.RuleCreator<WonderBlocksPluginDocs>(
    (name) =>
        `https://github.com/Khan/wonder-blocks/blob/main/packages/eslint-plugin-wonder-blocks/docs/${name}.md`,
);

type Options = [];
type MessageIds = "noRawTextarea";

export default createRule<Options, MessageIds>({
    name: "no-raw-textarea",
    meta: {
        docs: {
            description:
                'Disallow raw <textarea> elements and addStyle("textarea") components in favor of Wonder Blocks TextArea.',
            recommended: false,
        },
        messages: {
            noRawTextarea:
                "Avoid '{{element}}'. Use Wonder Blocks TextArea, wrapped in LabeledField for a visible label. It provides focus styles, validation, error states, auto-resizing and theme support.",
        },
        schema: [],
        type: "suggestion",
    },
    create(context) {
        return createRawElementListeners(
            ["textarea"],
            ({node, displayName}) => {
                context.report({
                    node,
                    messageId: "noRawTextarea",
                    data: {element: displayName},
                });
            },
        );
    },
    defaultOptions: [],
});
