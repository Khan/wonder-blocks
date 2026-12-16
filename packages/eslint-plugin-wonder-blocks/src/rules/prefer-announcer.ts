import {ESLintUtils} from "@typescript-eslint/utils";

import type {TSESTree} from "@typescript-eslint/utils";

import type {WonderBlocksPluginDocs} from "../types";
import {getStaticAttributeValue} from "./jsx-utils";

const createRule = ESLintUtils.RuleCreator<WonderBlocksPluginDocs>(
    (name) =>
        `https://github.com/Khan/wonder-blocks/blob/main/packages/eslint-plugin-wonder-blocks/docs/${name}.md`,
);

/**
 * Roles that make an element a live region.
 */
const LIVE_REGION_ROLES = new Set(["alert", "status", "log"]);

/**
 * Returns the attribute that makes the element a hand-made live region, as
 * written in the code (e.g. `aria-live="polite"` or `role="alert"`), or null
 * if it isn't one.
 *
 * `aria-live="off"` isn't a live region. Dynamic values (e.g.
 * `role={role}`) aren't reported, since they can't be known. Attributes with
 * spread props (e.g. `{...props}`) after them aren't reported either, since
 * the spread might override them.
 */
function getLiveRegionAttribute(
    node: TSESTree.JSXOpeningElement,
): string | null {
    const ariaLive = getStaticAttributeValue(node, "aria-live");
    if (ariaLive && ariaLive.toLowerCase() !== "off") {
        return `aria-live="${ariaLive}"`;
    }

    const role = getStaticAttributeValue(node, "role");
    // A role can list fallback roles (e.g. role="alert status"). The first
    // one is the role that's used.
    const [firstRole] = role?.trim().toLowerCase().split(/\s+/) ?? [];
    if (role && firstRole && LIVE_REGION_ROLES.has(firstRole)) {
        return `role="${role}"`;
    }

    return null;
}

type Options = [];
type MessageIds = "preferAnnouncer";

export default createRule<Options, MessageIds>({
    name: "prefer-announcer",
    meta: {
        docs: {
            description:
                'Disallow hand-made live regions (aria-live, role="alert", "status" or "log") in favor of announceMessage from Wonder Blocks Announcer.',
            recommended: false,
        },
        messages: {
            preferAnnouncer:
                "Avoid hand-made live regions ('{{attribute}}'). Use announceMessage from @khanacademy/wonder-blocks-announcer to announce messages to screen readers. Live regions that mount with their content are often not announced.",
        },
        schema: [],
        type: "suggestion",
    },
    create(context) {
        return {
            JSXOpeningElement(node: TSESTree.JSXOpeningElement) {
                const attribute = getLiveRegionAttribute(node);
                if (!attribute) {
                    return;
                }
                context.report({
                    node,
                    messageId: "preferAnnouncer",
                    data: {attribute},
                });
            },
        };
    },
    defaultOptions: [],
});
