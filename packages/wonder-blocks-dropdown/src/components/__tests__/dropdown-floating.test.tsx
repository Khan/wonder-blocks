import * as React from "react";
import {render, screen} from "@testing-library/react";

import DropdownFloating from "../dropdown-floating";

describe("DropdownFloating", () => {
    let referenceElement: HTMLButtonElement;

    beforeEach(() => {
        referenceElement = document.createElement("button");
        document.body.appendChild(referenceElement);
    });

    afterEach(() => {
        referenceElement.remove();
    });

    it("renders the children if valid props are passed in", async () => {
        // Arrange

        // Act
        render(
            <DropdownFloating referenceElement={referenceElement}>
                <div data-testid="dropdown-container">dropdown container</div>
            </DropdownFloating>,
        );

        // Assert
        expect(
            await screen.findByTestId("dropdown-container"),
        ).toBeInTheDocument();
    });

    it("does not render the children until the reference element is set", () => {
        // Arrange

        // Act
        render(
            <DropdownFloating referenceElement={undefined}>
                <div data-testid="dropdown-container">dropdown container</div>
            </DropdownFloating>,
        );

        // Assert
        expect(
            screen.queryByTestId("dropdown-container"),
        ).not.toBeInTheDocument();
    });

    it("renders the children in a portal", async () => {
        // Arrange
        const {container} = render(
            <DropdownFloating referenceElement={referenceElement}>
                <div data-testid="dropdown-container">dropdown container</div>
            </DropdownFloating>,
        );

        // Act
        const dropdown = await screen.findByTestId("dropdown-container");

        // Assert
        expect(container).not.toContainElement(dropdown);
    });

    it.each([
        {alignment: undefined, placement: "bottom-start"},
        {alignment: "left", placement: "bottom-start"},
        {alignment: "right", placement: "bottom-end"},
        {alignment: "top-end", placement: "top-end"},
        {alignment: "auto", placement: "bottom"},
        {alignment: "auto-start", placement: "bottom-start"},
        {alignment: "auto-end", placement: "bottom-end"},
    ] as const)(
        "places the dropdown at $placement when alignment is $alignment",
        async ({alignment, placement}) => {
            // Arrange

            // Act
            render(
                <DropdownFloating
                    referenceElement={referenceElement}
                    alignment={alignment}
                >
                    <div>dropdown container</div>
                </DropdownFloating>,
            );

            // Assert
            expect(
                await screen.findByTestId("dropdown-popper"),
            ).toHaveAttribute("data-placement", placement);
        },
    );
});
