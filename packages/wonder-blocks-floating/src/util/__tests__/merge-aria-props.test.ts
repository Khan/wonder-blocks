import {mergeAriaProps} from "../merge-aria-props";

describe("mergeAriaProps", () => {
    it("adds the injected ids to the trigger's own aria-describedby", () => {
        // Arrange
        const ownProps = {"aria-describedby": "help-id"};

        // Act
        const result = mergeAriaProps(ownProps, {
            "aria-describedby": "tooltip-id",
        });

        // Assert
        expect(result["aria-describedby"]).toBe("help-id tooltip-id");
    });

    it("keeps the trigger's own aria-controls when the injected one is undefined", () => {
        // Arrange
        const ownProps = {"aria-controls": "panel-id"};

        // Act
        const result = mergeAriaProps(ownProps, {"aria-controls": undefined});

        // Assert
        expect(result["aria-controls"]).toBe("panel-id");
    });

    it("doesn't repeat an id that is in both lists", () => {
        // Arrange
        const ownProps = {"aria-describedby": "a b"};

        // Act
        const result = mergeAriaProps(ownProps, {"aria-describedby": "b c"});

        // Assert
        expect(result["aria-describedby"]).toBe("a b c");
    });

    it("returns undefined for an id list when there are no ids", () => {
        // Arrange
        const ownProps = {};

        // Act
        const result = mergeAriaProps(ownProps, {
            "aria-describedby": undefined,
        });

        // Assert
        expect(result["aria-describedby"]).toBeUndefined();
    });

    it("keeps the trigger's own aria-haspopup", () => {
        // Arrange
        const ownProps = {"aria-haspopup": "grid"};

        // Act
        const result = mergeAriaProps(ownProps, {"aria-haspopup": "dialog"});

        // Assert
        expect(result["aria-haspopup"]).toBe("grid");
    });

    it("uses the injected aria-expanded over the trigger's own", () => {
        // Arrange
        const ownProps = {"aria-expanded": "false"};

        // Act
        const result = mergeAriaProps(ownProps, {"aria-expanded": "true"});

        // Assert
        expect(result["aria-expanded"]).toBe("true");
    });

    it("returns props that aren't ARIA attributes as injected", () => {
        // Arrange
        const onKeyDown = jest.fn();

        // Act
        const result = mergeAriaProps({}, {onKeyDown});

        // Assert
        expect(result.onKeyDown).toBe(onKeyDown);
    });
});
