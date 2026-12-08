import * as React from "react";
import {render, screen} from "@testing-library/react";
import {userEvent} from "@testing-library/user-event";

import {
    WonderBlocksConfigProvider,
    defaultStringsEn,
} from "@khanacademy/wonder-blocks-config";

import PopoverContent from "../popover-content";
import PopoverContext from "../popover-context";

describe("PopoverContent", () => {
    it("should close the popover from the actions", async () => {
        // Arrange
        const onCloseMock = rs.fn();

        render(
            <PopoverContext.Provider
                value={{close: onCloseMock, placement: "left"}}
            >
                <PopoverContent
                    title="Title"
                    content="content"
                    actions={({close}: any) => (
                        <button onClick={close}>close popover</button>
                    )}
                />
            </PopoverContext.Provider>,
        );

        // Act
        await userEvent.click(await screen.findByRole("button"));

        // Assert
        expect(onCloseMock).toBeCalled();
    });

    it("should warn when setting a image and icon at the same time", async () => {
        // Arrange
        const nodes = (
            <PopoverContent
                title="illustration"
                content="content"
                image={<img src="/dummy-image.png" alt="popover alt text" />}
                icon={<img src="/dummy-icon.png" alt="popover icon" />}
            />
        );

        // Act
        const underTest = () => render(nodes);

        // Assert
        expect(underTest).toThrowErrorMatchingInlineSnapshot(
            `[Error: 'image' and 'icon' cannot be used at the same time. You can fix this by either removing 'image' or 'icon' from your instance.]`,
        );
    });

    it("should warn when setting a horizontal placement with an Illustration popover", async () => {
        // Arrange
        const nodes = (
            <PopoverContext.Provider
                value={{close: () => {}, placement: "left"}}
            >
                <PopoverContent
                    title="illustration"
                    content="content"
                    image={<img src="/dummy-image.png" alt="dummy" />}
                />
            </PopoverContext.Provider>
        );

        // Act
        const underTest = () => render(nodes);

        // Assert
        expect(underTest).toThrowErrorMatchingInlineSnapshot(
            `[Error: 'image' can only be vertically placed. You can fix this by either changing \`placement\` to \`top\` or \`bottom\` or removing the \`image\` prop inside \`content\`.]`,
        );
    });

    it("should use the iconAlt prop when the prop is used with the icon prop", () => {
        // Arrange
        const iconAlt = "icon alt text";
        // Act
        render(
            <PopoverContent
                title="Title"
                content="content"
                icon="/icon.png"
                iconAlt={iconAlt}
            />,
        );

        // Assert
        expect(screen.getByRole("img")).toHaveAttribute("alt", iconAlt);
    });

    it("should render the title as h4 by default", () => {
        // Act
        render(<PopoverContent title="Title" content="content" />);

        // Assert
        expect(
            screen.getByRole("heading", {level: 4, name: "Title"}),
        ).toBeInTheDocument();
    });

    it("should render the title using the heading tag specified by titleHeadingTag", () => {
        // Act
        render(
            <PopoverContent
                title="Title"
                content="content"
                titleHeadingTag="h2"
            />,
        );

        // Assert
        expect(
            screen.getByRole("heading", {level: 2, name: "Title"}),
        ).toBeInTheDocument();
    });

    describe("closeButtonLabel", () => {
        it("should use the close button label from the config provider", () => {
            // Arrange
            render(
                <WonderBlocksConfigProvider
                    i18n={{
                        strings: {
                            ...defaultStringsEn,
                            iconAltClosePopover: "translated text",
                        },
                        locale: "es",
                    }}
                >
                    <PopoverContent
                        title="Title"
                        content="content"
                        closeButtonVisible={true}
                    />
                </WonderBlocksConfigProvider>,
            );

            // Act
            const closeButton = screen.getByRole("button");

            // Assert
            expect(closeButton).toHaveAccessibleName("translated text");
        });

        it("should prefer the closeButtonLabel prop over the config provider", () => {
            // Arrange
            render(
                <WonderBlocksConfigProvider
                    i18n={{
                        strings: {
                            ...defaultStringsEn,
                            iconAltClosePopover: "translated text",
                        },
                        locale: "es",
                    }}
                >
                    <PopoverContent
                        title="Title"
                        content="content"
                        closeButtonVisible={true}
                        closeButtonLabel="overriding label"
                    />
                </WonderBlocksConfigProvider>,
            );

            // Act
            const closeButton = screen.getByRole("button");

            // Assert
            expect(closeButton).toHaveAccessibleName("overriding label");
        });
    });
});
