import {ESLintUtils} from "@typescript-eslint/utils";

import type {WonderBlocksPluginDocs} from "../types";
import {createRawElementListeners} from "./raw-element-utils";

const createRule = ESLintUtils.RuleCreator<WonderBlocksPluginDocs>(
    (name) =>
        `https://github.com/Khan/wonder-blocks/blob/main/packages/eslint-plugin-wonder-blocks/docs/${name}.md`,
);

type Options = [];
type MessageIds = "noRawButton";

export default createRule<Options, MessageIds>({
    name: "no-raw-button",
    meta: {
        docs: {
            description:
                'Disallow raw <button> elements and addStyle("button") components in favor of Wonder Blocks components.',
            recommended: true,
        },
        messages: {
            noRawButton:
                "Avoid '{{element}}'. Use a Wonder Blocks interactive component (Button, IconButton, ActivityButton, etc.) for consistent focus styles, keyboard navigation, and design system behavior.",
        },
        schema: [],
        type: "suggestion",
    },
    create(context) {
        return createRawElementListeners(["button"], ({node, displayName}) => {
            context.report({
                node,
                messageId: "noRawButton",
                data: {element: displayName},
            });
        });
    },
    defaultOptions: [],
});
