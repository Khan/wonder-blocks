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
 * Returns the attribute that makes the element a live region, as written in
 * the code (e.g. `aria-live="polite"` or `role="alert"`), or null if it isn't
 * one.
 *
 * `aria-live="off"` turns announcements off, including for live region roles
 * (e.g. `role="log" aria-live="off"`). Dynamic values (e.g. `role={role}`)
 * aren't reported, since they can't be known. Attributes with spread props
 * (e.g. `{...props}`) after them aren't reported either, since the spread
 * might override them.
 */
function getLiveRegionAttribute(
    node: TSESTree.JSXOpeningElement,
): string | null {
    const ariaLive = getStaticAttributeValue(node, "aria-live");
    if (ariaLive?.toLowerCase() === "off") {
        return null;
    }
    if (ariaLive) {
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

/**
 * Returns true if the function is the callback of a `.map(...)` call, e.g.
 * `items.map((item) => <li />)`.
 */
function isMapCallback(node: TSESTree.Node): boolean {
    const parent = node.parent;
    return (
        parent?.type === "CallExpression" &&
        parent.arguments[0] === node &&
        parent.callee.type === "MemberExpression" &&
        !parent.callee.computed &&
        parent.callee.property.type === "Identifier" &&
        parent.callee.property.name === "map"
    );
}

/**
 * Returns true if the JSX element is rendered conditionally in the same
 * expression, so it mounts at the same time as its content:
 *
 * - `{condition && <div aria-live="polite">...</div>}`
 * - `{condition ? <div role="alert">...</div> : null}`
 * - `{items.map((item) => <div role="status">...</div>)}`
 *
 * Elements nested inside a conditionally rendered element mount with it, so
 * this walks up through JSX parents. An element that's always rendered (e.g. a
 * wrapper around conditional content) returns false.
 */
function isRenderedConditionally(element: TSESTree.JSXElement): boolean {
    let child: TSESTree.Node = element;
    let current: TSESTree.Node | undefined = element.parent;

    while (current) {
        switch (current.type) {
            case "JSXElement":
            case "JSXFragment":
            case "JSXExpressionContainer":
                break;
            case "LogicalExpression":
                // The right side only renders when the left side allows it.
                if (current.right === child) {
                    return true;
                }
                break;
            case "ConditionalExpression":
                if (current.test !== child) {
                    return true;
                }
                break;
            case "ArrowFunctionExpression":
                return isMapCallback(current);
            case "ReturnStatement": {
                // return <div />, inside a .map callback
                const fn = getEnclosingFunction(current);
                return fn != null && isMapCallback(fn);
            }
            default:
                return false;
        }
        child = current;
        current = current.parent;
    }
    return false;
}

/**
 * Returns the function that a node is in, or null at the top level.
 */
function getEnclosingFunction(
    node: TSESTree.Node,
):
    | TSESTree.ArrowFunctionExpression
    | TSESTree.FunctionExpression
    | TSESTree.FunctionDeclaration
    | null {
    let current = node.parent;
    while (current) {
        if (
            current.type === "ArrowFunctionExpression" ||
            current.type === "FunctionExpression" ||
            current.type === "FunctionDeclaration"
        ) {
            return current;
        }
        current = current.parent;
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
                'Disallow conditionally rendered live regions (aria-live, role="alert", "status" or "log"), which mount with their content and often aren\'t announced. Use announceMessage from Wonder Blocks Announcer, or keep the live region rendered.',
            recommended: false,
        },
        messages: {
            preferAnnouncer:
                "This live region ('{{attribute}}') is rendered conditionally, so it mounts with its content and often isn't announced. Use announceMessage from @khanacademy/wonder-blocks-announcer, or keep the live region rendered and change only its content.",
        },
        schema: [],
        type: "suggestion",
    },
    create(context) {
        return {
            JSXOpeningElement(node: TSESTree.JSXOpeningElement) {
                const attribute = getLiveRegionAttribute(node);
                if (!attribute || !isRenderedConditionally(node.parent)) {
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
