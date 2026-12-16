import {parse} from "@typescript-eslint/typescript-estree";
import {TSESTree} from "@typescript-eslint/utils";

import {
    getAttributeStringValue,
    bodyTextRendersAsParagraph,
    getStaticAttributeValue,
    hasAttribute,
    hasSpreadAfterAttribute,
} from "../jsx-utils";

/**
 * Parses a self-closing JSX element and returns its opening element node.
 */
function parseOpeningElement(code: string): TSESTree.JSXOpeningElement {
    const ast = parse(code, {jsx: true});
    const stmt = ast.body[0] as TSESTree.ExpressionStatement;
    const element = stmt.expression as TSESTree.JSXElement;
    return element.openingElement;
}

describe("hasAttribute", () => {
    it("returns true when the attribute has a string value", () => {
        // Arrange
        const node = parseOpeningElement(`<a href="/x" />`);

        // Act
        const result = hasAttribute(node, "href");

        // Assert
        expect(result).toBe(true);
    });

    it("returns true when the attribute has a dynamic value", () => {
        // Arrange
        const node = parseOpeningElement(`<a href={url} />`);

        // Act
        const result = hasAttribute(node, "href");

        // Assert
        expect(result).toBe(true);
    });

    it("returns true for a boolean (value-less) attribute", () => {
        // Arrange
        const node = parseOpeningElement(`<input disabled />`);

        // Act
        const result = hasAttribute(node, "disabled");

        // Assert
        expect(result).toBe(true);
    });

    it("returns false when the attribute is absent", () => {
        // Arrange
        const node = parseOpeningElement(`<a id="x" />`);

        // Act
        const result = hasAttribute(node, "href");

        // Assert
        expect(result).toBe(false);
    });

    it("returns false when the attribute is only in a spread", () => {
        // Arrange
        const node = parseOpeningElement(`<a {...props} />`);

        // Act
        const result = hasAttribute(node, "href");

        // Assert
        expect(result).toBe(false);
    });
});

describe("hasSpreadAfterAttribute", () => {
    it("returns true when a spread comes after the attribute", () => {
        // Arrange
        const node = parseOpeningElement(`<input type="text" {...props} />`);

        // Act
        const result = hasSpreadAfterAttribute(node, "type");

        // Assert
        expect(result).toBe(true);
    });

    it("returns false when the spread comes before the attribute", () => {
        // Arrange
        const node = parseOpeningElement(`<input {...props} type="text" />`);

        // Act
        const result = hasSpreadAfterAttribute(node, "type");

        // Assert
        expect(result).toBe(false);
    });

    it("returns true when the attribute is missing and there is a spread", () => {
        // Arrange
        const node = parseOpeningElement(`<input {...props} />`);

        // Act
        const result = hasSpreadAfterAttribute(node, "type");

        // Assert
        expect(result).toBe(true);
    });

    it("returns false when there are no spreads", () => {
        // Arrange
        const node = parseOpeningElement(`<input type="text" name="x" />`);

        // Act
        const result = hasSpreadAfterAttribute(node, "type");

        // Assert
        expect(result).toBe(false);
    });

    it("returns false when the attribute is missing and there are no spreads", () => {
        // Arrange
        const node = parseOpeningElement(`<input name="x" />`);

        // Act
        const result = hasSpreadAfterAttribute(node, "type");

        // Assert
        expect(result).toBe(false);
    });
});

describe("getAttributeStringValue", () => {
    it("returns the string value of a string-literal attribute", () => {
        // Arrange
        const node = parseOpeningElement(`<C tag="span" />`);

        // Act
        const result = getAttributeStringValue(node, "tag");

        // Assert
        expect(result).toBe("span");
    });

    it("returns the string value of an expression-container string literal", () => {
        // Arrange
        const node = parseOpeningElement(`<C tag={"div"} />`);

        // Act
        const result = getAttributeStringValue(node, "tag");

        // Assert
        expect(result).toBe("div");
    });

    it("returns null when the attribute has a dynamic expression", () => {
        // Arrange
        const node = parseOpeningElement(`<C tag={isLabel ? "span" : "p"} />`);

        // Act
        const result = getAttributeStringValue(node, "tag");

        // Assert
        expect(result).toBeNull();
    });

    it("returns null when the attribute is absent", () => {
        // Arrange
        const node = parseOpeningElement(`<C />`);

        // Act
        const result = getAttributeStringValue(node, "tag");

        // Assert
        expect(result).toBeNull();
    });

    it("returns null for a boolean (value-less) attribute", () => {
        // Arrange
        const node = parseOpeningElement(`<C tag />`);

        // Act
        const result = getAttributeStringValue(node, "tag");

        // Assert
        expect(result).toBeNull();
    });

    it("returns null when a different attribute name is queried", () => {
        // Arrange
        const node = parseOpeningElement(`<C size="small" />`);

        // Act
        const result = getAttributeStringValue(node, "tag");

        // Assert
        expect(result).toBeNull();
    });
});

describe("bodyTextRendersAsParagraph", () => {
    it("returns true when there is no tag prop", () => {
        // Arrange
        const node = parseOpeningElement(`<BodyText />`);

        // Act
        const result = bodyTextRendersAsParagraph(node);

        // Assert
        expect(result).toBe(true);
    });

    it("returns true when tag is explicitly set to 'p'", () => {
        // Arrange
        const node = parseOpeningElement(`<BodyText tag="p" />`);

        // Act
        const result = bodyTextRendersAsParagraph(node);

        // Assert
        expect(result).toBe(true);
    });

    it("returns false when tag is an inline tag", () => {
        // Arrange
        const node = parseOpeningElement(`<BodyText tag="span" />`);

        // Act
        const result = bodyTextRendersAsParagraph(node);

        // Assert
        expect(result).toBe(false);
    });

    it("returns false when tag is a block-container tag", () => {
        // Arrange
        const node = parseOpeningElement(`<BodyText tag="div" />`);

        // Act
        const result = bodyTextRendersAsParagraph(node);

        // Assert
        expect(result).toBe(false);
    });

    it("returns true when tag is a dynamic expression (unknown value treated as paragraph)", () => {
        // Arrange
        const node = parseOpeningElement(`<BodyText tag={getTag()} />`);

        // Act
        const result = bodyTextRendersAsParagraph(node);

        // Assert
        expect(result).toBe(true);
    });
});

describe("getStaticAttributeValue", () => {
    it("returns the value of a string attribute", () => {
        // Arrange
        const node = parseOpeningElement(`<input type="checkbox" />`);

        // Act
        const result = getStaticAttributeValue(node, "type");

        // Assert
        expect(result).toBe("checkbox");
    });

    it("returns the value when the spread comes before the attribute", () => {
        // Arrange
        const node = parseOpeningElement(
            `<input {...props} type="checkbox" />`,
        );

        // Act
        const result = getStaticAttributeValue(node, "type");

        // Assert
        expect(result).toBe("checkbox");
    });

    it("returns null when a spread comes after the attribute", () => {
        // Arrange
        const node = parseOpeningElement(
            `<input type="checkbox" {...props} />`,
        );

        // Act
        const result = getStaticAttributeValue(node, "type");

        // Assert
        expect(result).toBe(null);
    });

    it("returns null for a dynamic value", () => {
        // Arrange
        const node = parseOpeningElement(`<input type={inputType} />`);

        // Act
        const result = getStaticAttributeValue(node, "type");

        // Assert
        expect(result).toBe(null);
    });

    it("returns null when the attribute is missing", () => {
        // Arrange
        const node = parseOpeningElement(`<input />`);

        // Act
        const result = getStaticAttributeValue(node, "type");

        // Assert
        expect(result).toBe(null);
    });

    it("returns null when the attribute is missing and there is a spread", () => {
        // Arrange
        const node = parseOpeningElement(`<input {...props} />`);

        // Act
        const result = getStaticAttributeValue(node, "type");

        // Assert
        expect(result).toBe(null);
    });
});
