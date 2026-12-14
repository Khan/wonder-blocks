import type {TSESTree} from "@typescript-eslint/utils";

/**
 * A raw HTML element found by `createRawElementListeners`.
 */
export type RawElement = {
    /**
     * The opening element to report on.
     */
    node: TSESTree.JSXOpeningElement;
    /**
     * The HTML tag it renders, e.g. "a" for both `<a>` and a component
     * created with `addStyle("a")`.
     */
    tagName: string;
    /**
     * The element as written in the code, e.g. "<a>" or "<StyledLink>". Use
     * it in lint messages.
     */
    displayName: string;
};

/**
 * Returns the HTML tag passed to `addStyle(...)`, or null if the expression
 * isn't an `addStyle` call with a string literal tag.
 */
function getAddStyleTagName(
    expression: TSESTree.Expression | null,
): string | null {
    if (
        expression?.type !== "CallExpression" ||
        expression.callee.type !== "Identifier" ||
        expression.callee.name !== "addStyle"
    ) {
        return null;
    }
    const [tag] = expression.arguments;
    if (tag?.type === "Literal" && typeof tag.value === "string") {
        return tag.value;
    }
    return null;
}

/**
 * Creates rule listeners that find raw HTML elements that Wonder Blocks has a
 * component for. Use it for `no-raw-*` style rules.
 *
 * It calls `onRawElement` for:
 * - JSX elements with one of the given tag names, e.g. `<a>`
 * - Components created with `addStyle(tagName)` in the same file, e.g.
 *   `const StyledLink = addStyle("a")` then `<StyledLink>`
 *
 * `addStyle` components are matched at the end of the file, so they're found
 * even when they're declared below where they're used.
 *
 * Rules can check attributes in `onRawElement` (e.g. only report `<a>` with
 * an `href`) before reporting. A rule that needs its own listeners for the
 * same node types has to merge them with the ones returned here.
 *
 * @example
 * create(context) {
 *     return createRawElementListeners(["a"], ({node, displayName}) => {
 *         context.report({node, messageId, data: {element: displayName}});
 *     });
 * }
 */
export function createRawElementListeners(
    tagNames: ReadonlyArray<string>,
    onRawElement: (rawElement: RawElement) => void,
): {
    VariableDeclarator: (node: TSESTree.VariableDeclarator) => void;
    JSXOpeningElement: (node: TSESTree.JSXOpeningElement) => void;
    "Program:exit": () => void;
} {
    const tags = new Set(tagNames);
    // Maps the names of addStyle(...) components in this file to their tag.
    const styledComponentTags = new Map<string, string>();
    // Elements that might be addStyle(...) components. They're checked at the
    // end of the file because a component can be declared below its use.
    const possibleStyledElements: Array<{
        node: TSESTree.JSXOpeningElement;
        name: string;
    }> = [];

    return {
        // Detect: const StyledLink = addStyle("a")
        VariableDeclarator(node) {
            if (node.id.type !== "Identifier") {
                return;
            }
            const tagName = getAddStyleTagName(node.init);
            if (tagName && tags.has(tagName)) {
                styledComponentTags.set(node.id.name, tagName);
            }
        },

        JSXOpeningElement(node) {
            if (node.name.type !== "JSXIdentifier") {
                return;
            }
            const name = node.name.name;
            if (tags.has(name)) {
                onRawElement({node, tagName: name, displayName: `<${name}>`});
            } else {
                possibleStyledElements.push({node, name});
            }
        },

        "Program:exit"() {
            for (const {node, name} of possibleStyledElements) {
                const tagName = styledComponentTags.get(name);
                if (tagName) {
                    onRawElement({node, tagName, displayName: `<${name}>`});
                }
            }
        },
    };
}
