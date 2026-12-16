import {TSESTree} from "@typescript-eslint/utils";

/**
 * Inline/phrasing-content tags. When BodyText uses one of these it renders as
 * an inline element rather than a block-level <p>.
 */
export const INLINE_BODY_TEXT_TAGS = new Set([
    "span",
    "sup",
    "sub",
    "em",
    "strong",
    "a",
    "abbr",
    "code",
    "kbd",
    "mark",
    "cite",
    "q",
    "s",
    "u",
    "b",
    "i",
    "small",
    "del",
    "ins",
    "time",
    "var",
    "samp",
    "dfn",
]);

/**
 * Block-level container tags. When BodyText uses one of these it renders as a
 * block container rather than <p>, so it can legitimately hold block children.
 */
export const BLOCK_CONTAINER_TAGS = new Set([
    "div",
    "section",
    "article",
    "aside",
    "main",
    "header",
    "footer",
    "nav",
    "blockquote",
    "figure",
    "figcaption",
    "details",
    "summary",
]);

/**
 * Wonder Blocks form components that internally render a <label> or similar
 * inline-context element around their content.
 */
export const WB_FORM_COMPONENTS = new Set([
    "Choice",
    "Checkbox",
    "Radio",
    "LabeledField",
    "RadioGroup",
    "CheckboxGroup",
]);

/**
 * Wonder Blocks Button component names. Buttons are inline contexts and
 * cannot contain block-level elements like <p>.
 */
export const WB_BUTTON_COMPONENTS = new Set(["Button", "ActivityButton"]);

/**
 * HTML heading element names and their styled-component equivalents.
 */
export const HTML_HEADING_ELEMENTS = new Set([
    "h1",
    "h2",
    "h3",
    "h4",
    "h5",
    "h6",
    "StyledH1",
    "StyledH2",
    "StyledH3",
    "StyledH4",
    "StyledH5",
    "StyledH6",
]);

/**
 * Wonder Blocks Heading component names. These render as block-level heading
 * elements (h1–h5) and cannot be children of a <p>.
 */
export const WB_HEADING_COMPONENTS = new Set([
    "Heading",
    "HeadingLarge",
    "HeadingMedium",
    "HeadingSmall",
    "HeadingXSmall",
]);

/**
 * Matches the HTML heading tags h1-h6. Wonder Blocks components that accept a
 * `tag` prop (Text, View, BodyText, BodyMonospace, ...) render a real heading
 * element when given one, so the component name alone doesn't say whether it
 * produces a heading.
 */
export const HEADING_TAG_REGEX = /^h[1-6]$/;

/**
 * HTML elements that are block-level and therefore cannot appear inside a <p>.
 * Excludes <div> and <p> which have their own dedicated message IDs in the
 * no-invalid-bodytext-children rule.
 * https://html.spec.whatwg.org/#phrasing-content
 */
export const HTML_BLOCK_ELEMENTS = new Set([
    "address",
    "article",
    "aside",
    "blockquote",
    "dd",
    "details",
    "dl",
    "dt",
    "fieldset",
    "figcaption",
    "figure",
    "footer",
    "form",
    "h1",
    "h2",
    "h3",
    "h4",
    "h5",
    "h6",
    "header",
    "hgroup",
    "hr",
    "li",
    "main",
    "nav",
    "ol",
    "pre",
    "section",
    "summary",
    "table",
    "ul",
]);

/**
 * Returns true when a value looks like an AST node.
 */
function isNode(value: unknown): value is TSESTree.Node {
    return (
        typeof value === "object" &&
        value !== null &&
        typeof (value as {type?: unknown}).type === "string"
    );
}

/**
 * Calls `callback` for every JSXOpeningElement beneath `node`, including `node`
 * itself.
 *
 * For rules inspecting a prop whose value is JSX (e.g. `header={<Foo />}`),
 * where the element of interest may be wrapped in a fragment, conditional,
 * array, or another element. It cannot see through indirection.
 */
export function forEachJSXOpeningElement(
    node: TSESTree.Node,
    callback: (element: TSESTree.JSXOpeningElement) => void,
): void {
    const visit = (current: TSESTree.Node): void => {
        if (current.type === "JSXOpeningElement") {
            callback(current);
        }

        for (const key of Object.keys(current)) {
            // `parent` points back up the tree and would recurse forever.
            if (key === "parent") {
                continue;
            }

            const value = (current as unknown as Record<string, unknown>)[key];

            if (Array.isArray(value)) {
                for (const item of value) {
                    if (isNode(item)) {
                        visit(item);
                    }
                }
            } else if (isNode(value)) {
                visit(value);
            }
        }
    };

    visit(node);
}

/**
 * Returns true if the element has the attribute, whatever its value. Spread
 * attributes (`{...props}`) aren't checked.
 */
export function hasAttribute(
    openingElement: TSESTree.JSXOpeningElement,
    attributeName: string,
): boolean {
    return openingElement.attributes.some(
        (a) =>
            a.type === "JSXAttribute" &&
            a.name.type === "JSXIdentifier" &&
            a.name.name === attributeName,
    );
}

/**
 * Returns true if spread props (e.g. `{...props}`) come after the attribute,
 * so they might override it. If the element doesn't have the attribute, any
 * spread props might set it, so this returns true if there are any.
 */
export function hasSpreadAfterAttribute(
    openingElement: TSESTree.JSXOpeningElement,
    attributeName: string,
): boolean {
    const attributeIndex = openingElement.attributes.findIndex(
        (a) =>
            a.type === "JSXAttribute" &&
            a.name.type === "JSXIdentifier" &&
            a.name.name === attributeName,
    );
    return openingElement.attributes.some(
        (a, index) => a.type === "JSXSpreadAttribute" && index > attributeIndex,
    );
}

/**
 * Get an attribute's static string value, when it can be known: the attribute
 * is set to a literal, and no spread props come after it that could override
 * it. Returns null if the attribute is missing or dynamic (e.g.
 * `type={inputType}`), or if spread props come after it.
 */
export function getStaticAttributeValue(
    openingElement: TSESTree.JSXOpeningElement,
    attributeName: string,
): string | null {
    if (hasSpreadAfterAttribute(openingElement, attributeName)) {
        return null;
    }
    return getAttributeStringValue(openingElement, attributeName);
}

/**
 * Returns the string value of a JSX attribute if it is a simple string
 * literal, otherwise null. Returns null for dynamic expressions.
 */
export function getAttributeStringValue(
    openingElement: TSESTree.JSXOpeningElement,
    attributeName: string,
): string | null {
    const attr = openingElement.attributes.find(
        (a): a is TSESTree.JSXAttribute =>
            a.type === "JSXAttribute" &&
            a.name.type === "JSXIdentifier" &&
            a.name.name === attributeName,
    );

    if (!attr?.value) {
        return null;
    }

    if (attr.value.type === "Literal") {
        return String(attr.value.value);
    }

    if (
        attr.value.type === "JSXExpressionContainer" &&
        attr.value.expression.type === "Literal"
    ) {
        return String(attr.value.expression.value);
    }

    return null;
}

/**
 * Returns true when a BodyText opening element has no tag prop or tag="p",
 * meaning it will render as a <p> element.
 *
 * Block-container tags (div, section, …) and inline tags (span, …) both
 * return false — only the default and explicit tag="p" cases return true.
 *
 * Dynamic tag expressions (e.g. tag={getTag()}) cannot be statically resolved,
 * so they are treated conservatively as paragraph-rendering. This may produce
 * false positives for dynamic tags that resolve to block-container values at
 * runtime, but avoids silently missing invalid nesting.
 *
 * This function only reasons about the tag prop. It cannot determine the
 * rendered element for arbitrary unknown components.
 */
export function bodyTextRendersAsParagraph(
    openingElement: TSESTree.JSXOpeningElement,
): boolean {
    const tag = getAttributeStringValue(openingElement, "tag");
    return tag === null || tag === "p";
}
