import * as React from "react";
import {render, screen} from "@testing-library/react";
import * as ReactRouterDOM from "react-router-dom";
import * as ReactRouterDOMV5Compat from "react-router-dom-v5-compat";

import {FloatingReferenceAttributeName} from "@khanacademy/wonder-blocks-core";
import {Heading} from "@khanacademy/wonder-blocks-typography";
import {PhosphorIcon} from "@khanacademy/wonder-blocks-icon";

import plusIcon from "@phosphor-icons/core/regular/plus.svg";
import ActionItem from "../action-item";
import OptionItem from "../option-item";
import SeparatorItem from "../separator-item";

rs.mock("react-router-dom", () => ({
    __esModule: true,
    ...rs.requireActual("react-router-dom"),
    Link: rs.fn().mockReturnValue(<a href="/link">some link</a>),
}));

describe("ActionItem", () => {
    it("should apply the floating reference attribute to its root element", () => {
        // Arrange

        // Act
        render(
            <ActionItem
                label="Example"
                onClick={() => {}}
                {...{[FloatingReferenceAttributeName]: "anchor-id"}}
            />,
        );

        // Assert
        expect(screen.getByRole("menuitem")).toHaveAttribute(
            FloatingReferenceAttributeName,
            "anchor-id",
        );
    });

    it("should render with disabled styles", () => {
        // Arrange

        // Act
        render(<ActionItem href="/foo" label="Example" disabled={true} />);

        // Assert
        expect(screen.getByRole("menuitem")).toHaveAttribute(
            "aria-disabled",
            "true",
        );
    });

    it("should render an anchor if there's no router", () => {
        // Arrange

        // Act
        render(<ActionItem href="/foo" label="Example" />);

        // Assert
        // eslint-disable-next-line testing-library/no-node-access
        expect(document.querySelectorAll("a")).toHaveLength(1);
    });

    // NOTE(john): After upgrading to React Router v6, the Link component
    // appears to not be mockable, it's an object instead of a function.
    it.skip("should render a Link if there's a router", () => {
        // Arrange
        const linkSpy = rs.spyOn(ReactRouterDOMV5Compat, "Link");

        // Act
        render(
            <ReactRouterDOM.MemoryRouter>
                <ReactRouterDOMV5Compat.CompatRouter>
                    <ActionItem href="/foo" label="Example" />
                </ReactRouterDOMV5Compat.CompatRouter>
            </ReactRouterDOM.MemoryRouter>,
        );

        // Assert
        expect(linkSpy).toHaveBeenCalled();
    });

    it("should set the lang attribute if it's passed down", () => {
        // Arrange

        // Act
        render(<ActionItem label="Español" lang="es" />);

        // Assert
        expect(screen.getByText("Español")).toHaveAttribute("lang", "es");
    });

    it("should allow passing an accessory", () => {
        // Arrange

        // Act
        render(
            <ActionItem
                label="ActionItem"
                leftAccessory={<PhosphorIcon icon={plusIcon} role="img" />}
            />,
        );

        // Assert
        expect(screen.getByRole("img")).toBeInTheDocument();
    });

    it("should allow passing a custom label", () => {
        // Arrange

        // Act
        render(<ActionItem label={<Heading>A heading as an item</Heading>} />);

        // Assert
        expect(screen.getByRole("heading")).toBeInTheDocument();
    });

    it("should allow passing a DOM element as a custom label", () => {
        // Arrange

        // Act
        render(<ActionItem label={<span>A span as an item</span>} />);

        // Assert
        expect(screen.getByText("A span as an item")).toBeInTheDocument();
    });

    it("should apply the label styles to a DOM element label as a class", () => {
        // Arrange

        // Act
        render(
            <ActionItem
                label={<span className="custom">A span as an item</span>}
            />,
        );

        // Assert
        // CSS Module class names aren't hashed in unit tests, so the label
        // class from `action-item.module.css` is `label`.
        expect(screen.getByText("A span as an item")).toHaveClass(
            "label",
            "custom",
        );
    });

    it("should apply aria-current if active is true", () => {
        // Arrange

        // Act
        render(<ActionItem label="Example" active={true} />);

        // Assert
        expect(screen.getByRole("menuitem")).toHaveAttribute(
            "aria-current",
            "true",
        );
    });

    it("should allow passing subtitle1", () => {
        // Arrange

        // Act
        render(<ActionItem label="ActionItem" subtitle1={"Subtitle 1"} />);

        // Assert
        expect(screen.getByText("Subtitle 1")).toBeInTheDocument();
    });

    it("should allow passing subtitle2", () => {
        // Arrange

        // Act
        render(<ActionItem label="ActionItem" subtitle2={"Subtitle 2"} />);

        // Assert
        expect(screen.getByText("Subtitle 2")).toBeInTheDocument();
    });

    it("should set aria-label if provided", () => {
        // Arrange
        // Act
        render(
            <ActionItem
                label="ActionItem"
                aria-label="ActionItem aria-label"
                onClick={rs.fn()}
            />,
        );

        // Assert
        expect(screen.getByRole("menuitem")).toHaveAttribute(
            "aria-label",
            "ActionItem aria-label",
        );
    });

    describe("ref", () => {
        it("should forward the ref to the root element when href is set", () => {
            // Arrange
            const ref = React.createRef<HTMLElement>();

            // Act
            render(<ActionItem href="/foo" label="Example" ref={ref} />);

            // Assert
            expect(ref.current).toBe(screen.getByRole("menuitem"));
        });

        it("should forward the ref to a button element when onClick is set", () => {
            // Arrange
            const ref = React.createRef<HTMLElement>();

            // Act
            render(<ActionItem onClick={() => {}} label="Example" ref={ref} />);

            // Assert
            expect(ref.current).toBeInstanceOf(HTMLButtonElement);
        });

        it("should forward the ref to an anchor element when href is set", () => {
            // Arrange
            const ref = React.createRef<HTMLElement>();

            // Act
            render(<ActionItem href="/foo" label="Example" ref={ref} />);

            // Assert
            expect(ref.current).toBeInstanceOf(HTMLAnchorElement);
        });

        it("should forward the ref to the root element when onClick is set", () => {
            // Arrange
            const ref = React.createRef<HTMLElement>();

            // Act
            render(<ActionItem onClick={() => {}} label="Example" ref={ref} />);

            // Assert
            expect(ref.current).toBe(screen.getByRole("menuitem"));
        });
    });

    describe("isComponentOf", () => {
        it("should return true for an ActionItem element", () => {
            // Arrange
            const element = <ActionItem label="Example" />;

            // Act
            const result = ActionItem.isComponentOf(element);

            // Assert
            expect(result).toBe(true);
        });

        it.each([
            [
                "OptionItem",
                <OptionItem key="option" value="1" label="Example" />,
            ],
            ["SeparatorItem", <SeparatorItem key="separator" />],
            ["div", <div key="div" />],
        ])("should return false for a %s element", (_, element) => {
            // Arrange
            // (element comes from it.each)

            // Act
            const result = ActionItem.isComponentOf(element);

            // Assert
            expect(result).toBe(false);
        });
    });
});
