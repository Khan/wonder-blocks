import * as React from "react";
import {queryByAttribute, render, screen} from "@testing-library/react";

import {FloatingReferenceAttributeName} from "@khanacademy/wonder-blocks-core";

import Checkbox from "../checkbox";

type IndeterminateRow = {
    indeterminateValue: boolean;
    checkedValue: boolean | null;
};

describe("Checkbox", () => {
    test("applies the floating reference attribute to its root element", () => {
        // Arrange

        // Act
        render(
            <Checkbox
                label="Receive assignment reminders for Algebra"
                checked={false}
                onChange={() => {}}
                {...{[FloatingReferenceAttributeName]: "anchor-id"}}
            />,
        );

        // Assert
        expect(
            queryByAttribute(
                FloatingReferenceAttributeName,
                document.body,
                "anchor-id",
            ),
        ).toHaveTextContent("Receive assignment reminders for Algebra");
    });

    test("doesn't apply the floating reference attribute to its input", () => {
        // Arrange
        render(
            <Checkbox
                label="Receive assignment reminders for Algebra"
                checked={false}
                onChange={() => {}}
                {...{[FloatingReferenceAttributeName]: "anchor-id"}}
            />,
        );

        // Act
        const checkbox = screen.getByRole("checkbox");

        // Assert
        expect(checkbox).not.toHaveAttribute(FloatingReferenceAttributeName);
    });

    test("uses the ID prop when it is specified", () => {
        // Arrange, Act
        render(
            <Checkbox
                id="specified-checkbox-id"
                label="Receive assignment reminders for Algebra"
                description="You will receive a reminder 24 hours before each deadline"
                checked={false}
                onChange={() => {}}
            />,
        );

        const checkbox = screen.getByRole("checkbox");

        // Assert
        expect(checkbox).toHaveAttribute("id", "specified-checkbox-id");
    });

    test("provides a unique ID when the ID prop is not specified", () => {
        // Arrange, Act
        render(
            <Checkbox
                label="Receive assignment reminders for Algebra"
                description="You will receive a reminder 24 hours before each deadline"
                checked={false}
                onChange={() => {}}
            />,
        );

        const checkbox = screen.getByRole("checkbox");

        // Assert
        expect(checkbox).toHaveAttribute("id", expect.any(String));
    });

    test("clicking the checkbox triggers `onChange`", () => {
        // Arrange
        const onChangeSpy = rs.fn();
        render(
            <Checkbox
                label="Receive assignment reminders for Algebra"
                description="You will receive a reminder 24 hours before each deadline"
                checked={false}
                onChange={onChangeSpy}
            />,
        );

        // Act
        const checkbox = screen.getByRole("checkbox");
        checkbox.click();

        // Assert
        expect(onChangeSpy).toHaveBeenCalled();
    });

    test("clicks the label triggers `onChange`", () => {
        // Arrange
        const onChangeSpy = rs.fn();
        render(
            <Checkbox
                label="Receive assignment reminders for Algebra"
                description="You will receive a reminder 24 hours before each deadline"
                checked={false}
                onChange={onChangeSpy}
            />,
        );

        // Act
        const checkboxLabel = screen.getByText(
            "Receive assignment reminders for Algebra",
        );
        checkboxLabel.click();

        // Assert
        expect(onChangeSpy).toHaveBeenCalled();
    });

    test("clicking the inputWrapper triggers `onChange`", () => {
        // Arrange
        const onChangeSpy = rs.fn();
        render(
            <Checkbox
                label="Receive assignment reminders for Algebra"
                checked={false}
                onChange={onChangeSpy}
            />,
        );

        // Act
        const checkboxWrapper = screen.getByTestId("wb-checkbox-wrapper");
        checkboxWrapper.click();

        // Assert
        expect(onChangeSpy).toHaveBeenCalled();
    });

    test.each<IndeterminateRow>`
        indeterminateValue | checkedValue
        ${true}            | ${null}
        ${false}           | ${true}
        ${false}           | ${false}
    `(
        "sets the indeterminate property to $indeterminateValue when checked is $checkedValue (with ref)",
        ({indeterminateValue, checkedValue}) => {
            // Arrange
            const ref = React.createRef<HTMLInputElement>();

            // Act
            render(
                <Checkbox
                    label="Some label"
                    description="Some description"
                    checked={checkedValue}
                    onChange={() => {}}
                    ref={ref}
                />,
            );

            // Assert
            expect(ref?.current?.indeterminate).toBe(indeterminateValue);
        },
    );

    test.each<IndeterminateRow>`
        indeterminateValue | checkedValue
        ${true}            | ${null}
        ${false}           | ${true}
        ${false}           | ${false}
    `(
        "sets the indeterminate property to $indeterminateValue when checked is $checkedValue (innerRef)",
        ({indeterminateValue, checkedValue}) => {
            // Arrange
            render(
                <Checkbox
                    label="Some label"
                    description="Some description"
                    checked={checkedValue}
                    onChange={() => {}}
                />,
            );

            // Act
            const inputElement = screen.getByRole(
                "checkbox",
            ) as HTMLInputElement;

            // Assert
            expect(inputElement.indeterminate).toBe(indeterminateValue);
        },
    );
});
