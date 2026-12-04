import {isFocusLost} from "../is-focus-lost";

describe("isFocusLost", () => {
    afterEach(() => {
        document.body.innerHTML = "";
    });

    it("returns true when the body has focus", () => {
        // Arrange
        (document.activeElement as HTMLElement | null)?.blur();

        // Act
        const result = isFocusLost();

        // Assert
        expect(result).toBe(true);
    });

    it("returns false when an element in the page has focus", () => {
        // Arrange
        const button = document.createElement("button");
        document.body.appendChild(button);
        button.focus();

        // Act
        const result = isFocusLost();

        // Assert
        expect(result).toBe(false);
    });

    it("returns true when the focused element was removed", () => {
        // Arrange
        const button = document.createElement("button");
        document.body.appendChild(button);
        button.focus();
        button.remove();

        // Act
        const result = isFocusLost();

        // Assert
        expect(result).toBe(true);
    });
});
