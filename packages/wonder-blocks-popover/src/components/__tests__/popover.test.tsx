import * as React from "react";
import {
    fireEvent,
    render,
    screen,
    waitFor,
    within,
} from "@testing-library/react";
import {userEvent, PointerEventsCheckLevel} from "@testing-library/user-event";

import {View} from "@khanacademy/wonder-blocks-core";
import Button from "@khanacademy/wonder-blocks-button";

import Popover from "../popover";
import PopoverContent from "../popover-content";
import {PopoverContentCore} from "../../index";

describe("Popover", () => {
    let originalGetBoundingClientRect: typeof Element.prototype.getBoundingClientRect;

    beforeEach(() => {
        originalGetBoundingClientRect = Element.prototype.getBoundingClientRect;
        // Provide realistic dimensions so floating-ui's `hide` middleware
        // doesn't treat the anchor as hidden. jsdom reports zero-size rects for
        // every element, which would otherwise cause the popover to render with
        // `visibility: hidden` (making role-based queries fail).
        Element.prototype.getBoundingClientRect = rs.fn(() => ({
            width: 300,
            height: 50,
            top: 100,
            left: 100,
            bottom: 150,
            right: 400,
            x: 100,
            y: 100,
            toJSON: () => {},
        }));
        // Give the document a non-zero viewport so floating-ui's `hide`
        // middleware doesn't consider the anchor to be outside the viewport.
        Object.defineProperty(document.documentElement, "clientWidth", {
            value: 1024,
            configurable: true,
        });
        Object.defineProperty(document.documentElement, "clientHeight", {
            value: 768,
            configurable: true,
        });
    });

    afterEach(() => {
        Element.prototype.getBoundingClientRect = originalGetBoundingClientRect;
    });

    it("should allow passing a custom ref to the anchor with children as a function", async () => {
        // Arrange
        const ref: React.RefObject<HTMLButtonElement> = React.createRef();

        render(
            <Popover
                placement="top"
                content={<PopoverContent title="Title" content="content" />}
            >
                {({open}: any) => (
                    <button data-anchor onClick={open} ref={ref}>
                        Open default popover
                    </button>
                )}
            </Popover>,
        );

        // Act

        // Assert
        await waitFor(() => {
            expect(ref.current).toBeInstanceOf(HTMLButtonElement);
        });
    });

    it("should allow passing a custom ref to the anchor with direct children", async () => {
        // Arrange
        const ref: React.RefObject<HTMLButtonElement> = React.createRef();

        // Act
        render(
            <Popover
                placement="top"
                content={<PopoverContent title="Title" content="content" />}
            >
                <button data-anchor ref={ref}>
                    Open default popover
                </button>
            </Popover>,
        );

        // Assert
        await waitFor(() => {
            expect(ref.current).toBeInstanceOf(HTMLButtonElement);
        });
    });

    it("should open the popover with a function component as the anchor", async () => {
        // Arrange
        // A plain function component that can't receive a ref. It only spreads
        // the props Popover injects (including the click handler that opens the
        // popover) onto the element it renders.
        function CustomTrigger(props: {label: string}) {
            const {label, ...otherProps} = props;
            return <button {...otherProps}>{label}</button>;
        }

        render(
            <Popover
                placement="top"
                content={<PopoverContent title="Title" content="content" />}
            >
                <CustomTrigger label="Open popover" />
            </Popover>,
        );

        // Act
        await userEvent.click(
            await screen.findByRole("button", {name: "Open popover"}),
        );

        // Assert
        expect(await screen.findByRole("dialog")).toBeInTheDocument();
    });

    it("should render popover content when autoUpdate is enabled", async () => {
        // Arrange
        render(
            <Popover
                autoUpdate={true}
                placement="top"
                content={<PopoverContent title="Title" content="content" />}
            >
                {({open}: any) => (
                    <button onClick={open}>Open default popover</button>
                )}
            </Popover>,
        );

        // Act
        await userEvent.click(await screen.findByRole("button"));

        // Assert
        expect(await screen.findByText("Title")).toBeInTheDocument();
    });

    it("should render popover content when autoUpdate is enabled and popover is initially open (controlled mode)", async () => {
        // Regression: when opened={true} initially, TooltipPopper was mounted
        // before anchorElement was set in state, causing the MutationObserver
        // to silently not be set up. The fix defers rendering TooltipPopper
        // until anchorElement is available.

        // Arrange

        // Act
        render(
            <Popover
                opened={true}
                autoUpdate={true}
                placement="top"
                content={<PopoverContent title="Title" content="content" />}
            >
                <button>Anchor</button>
            </Popover>,
        );

        // Assert
        expect(await screen.findByText("Title")).toBeInTheDocument();
    });

    describe("when the content overflows", () => {
        let scrollHeightSpy: ReturnType<
            typeof rs.spyOn<HTMLElement, "scrollHeight">
        >;
        let clientHeightSpy: ReturnType<
            typeof rs.spyOn<HTMLElement, "clientHeight">
        >;

        beforeEach(() => {
            // ResizeObserver is not available in jsdom, and it's needed to
            // track the overflow.
            window.ResizeObserver = rs.fn().mockImplementation(() => ({
                observe: rs.fn(),
                unobserve: rs.fn(),
                disconnect: rs.fn(),
            }));
            // jsdom doesn't do layout, so make every element look like its
            // content overflows.
            scrollHeightSpy = rs
                .spyOn(HTMLElement.prototype, "scrollHeight", "get")
                .mockReturnValue(200);
            clientHeightSpy = rs
                .spyOn(HTMLElement.prototype, "clientHeight", "get")
                .mockReturnValue(100);
        });

        afterEach(() => {
            scrollHeightSpy.mockRestore();
            clientHeightSpy.mockRestore();
            // @ts-expect-error: ResizeObserver is not available in jsdom
            delete window.ResizeObserver;
        });

        it("should name the scrollable area after the popover title", async () => {
            // Arrange
            render(
                <Popover
                    placement="top"
                    opened={true}
                    content={<PopoverContent title="Title" content="content" />}
                >
                    <Button>Open default popover</Button>
                </Popover>,
            );

            // Act
            const scrollableArea = await screen.findByRole("region");

            // Assert
            expect(scrollableArea).toHaveAccessibleName("Title");
        });

        it("should name the scrollable area after the popover aria-label", async () => {
            // Arrange
            render(
                <Popover
                    placement="top"
                    opened={true}
                    aria-label="Custom popover"
                    content={
                        <PopoverContentCore>
                            <span>Custom content</span>
                        </PopoverContentCore>
                    }
                >
                    <Button>Open default popover</Button>
                </Popover>,
            );

            // Act
            const scrollableArea = await screen.findByRole("region");

            // Assert
            expect(scrollableArea).toHaveAccessibleName("Custom popover");
        });
    });

    it("should hide the popover dialog by default", async () => {
        // Arrange, Act
        render(
            <Popover
                placement="top"
                content={<PopoverContent title="Title" content="content" />}
            >
                {({open}: any) => (
                    <button data-anchor onClick={open}>
                        Open default popover
                    </button>
                )}
            </Popover>,
        );

        // Assert
        expect(screen.queryByText("Title")).not.toBeInTheDocument();
    });

    it("should render the popover content after clicking the trigger", async () => {
        // Arrange
        render(
            <Popover
                placement="top"
                content={<PopoverContent title="Title" content="content" />}
            >
                {({open}: any) => (
                    <button data-anchor onClick={open}>
                        Open default popover
                    </button>
                )}
            </Popover>,
        );

        // Act
        await userEvent.click(await screen.findByRole("button"));

        // Assert
        expect(await screen.findByText("Title")).toBeInTheDocument();
    });

    it("should close the popover from inside the content", async () => {
        // Arrange
        const onCloseMock = rs.fn();

        render(
            <Popover
                placement="top"
                onClose={onCloseMock}
                content={({close}: any) => (
                    <PopoverContentCore>
                        <span>custom popover</span>
                        <button data-close-button onClick={close}>
                            close popover
                        </button>
                    </PopoverContentCore>
                )}
            >
                {({open}: any) => (
                    <button data-anchor onClick={open}>
                        Open default popover
                    </button>
                )}
            </Popover>,
        );

        // open the popover
        await userEvent.click(await screen.findByRole("button"));

        // Act
        // we try to close it from inside the content
        await userEvent.click(
            await screen.findByRole("button", {name: "close popover"}),
            {
                pointerEventsCheck: PointerEventsCheckLevel.Never,
            },
        );

        // Assert
        expect(screen.queryByText("Title")).not.toBeInTheDocument();
        expect(onCloseMock).toBeCalled();
    });

    it("should close the Popover using the default close button", async () => {
        // Arrange
        const onCloseMock = rs.fn();

        render(
            <Popover
                placement="top"
                onClose={onCloseMock}
                content={
                    <PopoverContent
                        title="Title"
                        content="content"
                        closeButtonVisible={true}
                        closeButtonLabel="Click to close popover"
                    />
                }
            >
                {({open}: any) => (
                    <button data-anchor onClick={open}>
                        Open default popover
                    </button>
                )}
            </Popover>,
        );

        // open the popover
        await userEvent.click(await screen.findByRole("button"));

        // Act
        // we try to close it using the default close button
        await userEvent.click(
            await screen.findByRole("button", {name: "Click to close popover"}),
            {
                pointerEventsCheck: PointerEventsCheckLevel.Never,
            },
        );

        // Assert
        expect(screen.queryByText("Title")).not.toBeInTheDocument();
        expect(onCloseMock).toBeCalled();
    });

    it("should shift-tab back to the anchor after popover is closed", async () => {
        // Arrange
        const PopoverComponent = () => {
            const [opened, setOpened] = React.useState(true);
            return (
                <View>
                    <Popover
                        opened={opened}
                        onClose={() => {
                            setOpened(false);
                        }}
                        content={({close}) => (
                            <PopoverContent
                                title="Controlled popover"
                                content="This popover is controlled programatically."
                                actions={
                                    <Button
                                        onClick={() => {
                                            close();
                                        }}
                                    >
                                        Click to close the popover
                                    </Button>
                                }
                            />
                        )}
                    >
                        <Button>Anchor element</Button>
                    </Popover>
                    <Button onClick={() => setOpened(true)}>
                        Outside button (click here to re-open the popover)
                    </Button>
                </View>
            );
        };

        render(<PopoverComponent />);

        // Act
        const closeButton = await screen.findByRole("button", {
            name: "Click to close the popover",
        });
        closeButton.click();

        // At this point, the focus returns to the anchor element

        // Shift-tab over to the document body
        await userEvent.tab({shift: true});

        // Shift-tab over to the outside button
        await userEvent.tab({shift: true});

        // Shift-tab over to the anchor element
        await userEvent.tab({shift: true});

        // Assert
        const anchorButton = await screen.findByRole("button", {
            name: "Anchor element",
        });
        expect(anchorButton).toHaveFocus();
    });

    it("should close the popover when pressing Enter on the close button", async () => {
        // Arrange
        render(
            <Popover
                placement="top"
                onClose={rs.fn()}
                content={
                    <PopoverContent
                        title="Title"
                        content="content"
                        closeButtonVisible={true}
                        closeButtonLabel="Click to close popover"
                    />
                }
            >
                <Button onClick={rs.fn()}>Open default popover</Button>
            </Popover>,
        );

        // open the popover by focusing on the trigger element
        await userEvent.tab();
        await userEvent.keyboard("{enter}");

        // Act
        // Close the popover by pressing Enter on the close button.
        const button = await screen.findByRole("button", {
            name: "Click to close popover",
        });
        /* eslint-disable testing-library/prefer-user-event */
        // NOTE: we need to use fireEvent here because await userEvent doesn't
        // support keyUp/Down events and we use these handlers to override the
        // default behavior of the button.
        fireEvent.keyDown(button, {key: "Enter", code: "Enter", charCode: 13});
        fireEvent.keyUp(button, {key: "Enter", code: "Enter", charCode: 13});
        /* eslint-enable testing-library/prefer-user-event */

        // Assert
        await waitFor(() =>
            expect(screen.queryByRole("dialog")).not.toBeInTheDocument(),
        );
    });

    describe("return focus", () => {
        it("should return focus to the trigger element by default", async () => {
            // Arrange
            render(
                <Popover
                    dismissEnabled={true}
                    content={
                        <PopoverContent
                            closeButtonVisible={true}
                            title="Returning focus to a specific element"
                            content='After dismissing the popover, the focus will be set on the button labeled "Focus here after close."'
                        />
                    }
                >
                    <Button>Open popover</Button>
                </Popover>,
            );

            const anchorButton = await screen.findByRole("button", {
                name: "Open popover",
            });

            // open the popover
            await userEvent.click(anchorButton);
            await screen.findByRole("dialog");

            // Act
            const closeButton = await screen.findByRole("button", {
                name: "Close Popover",
            });
            await userEvent.click(closeButton, {pointerEventsCheck: 0});

            // Assert
            expect(anchorButton).toHaveFocus();
        });

        it("should return focus to a specific element if closedFocusId is set", async () => {
            // Arrange
            render(
                <View>
                    <Button id="button-to-focus-on">
                        Focus here after close
                    </Button>
                    <Popover
                        closedFocusId="button-to-focus-on"
                        dismissEnabled={true}
                        content={
                            <PopoverContent
                                closeButtonVisible={true}
                                title="Returning focus to a specific element"
                                content='After dismissing the popover, the focus will be set on the button labeled "Focus here after close."'
                            />
                        }
                    >
                        <Button>Open popover</Button>
                    </Popover>
                </View>,
            );

            const anchorButton = await screen.findByRole("button", {
                name: "Open popover",
            });

            // open the popover
            await userEvent.click(anchorButton);
            await screen.findByRole("dialog");

            // Act
            const closeButton = await screen.findByRole("button", {
                name: "Close Popover",
            });
            closeButton.click();

            // Assert
            const buttonToFocusOn = await screen.findByRole("button", {
                name: "Focus here after close",
            });
            expect(buttonToFocusOn).toHaveFocus();
        });
    });

    describe("dismissEnabled", () => {
        it("should close the Popover if dismissEnabled is set", async () => {
            // Arrange
            render(
                <Popover
                    dismissEnabled={true}
                    placement="top"
                    content={<PopoverContent title="Title" content="content" />}
                >
                    {({open}: any) => (
                        <button data-anchor onClick={open}>
                            Open default popover
                        </button>
                    )}
                </Popover>,
            );

            // open the popover
            await userEvent.click(
                await screen.findByRole("button", {
                    name: "Open default popover",
                }),
            );

            // Act
            // we try to close it using the same trigger element
            await userEvent.click(
                await screen.findByRole("button", {
                    name: "Open default popover",
                }),
            );

            // Assert
            await waitFor(() => {
                expect(screen.queryByText("Title")).not.toBeInTheDocument();
            });
        });

        it("should return focus to the anchor element when pressing Esc", async () => {
            // Arrange
            render(
                <Popover
                    dismissEnabled={true}
                    placement="top"
                    content={<PopoverContent title="Title" content="content" />}
                >
                    {({open}: any) => (
                        <button data-anchor onClick={open}>
                            Open default popover
                        </button>
                    )}
                </Popover>,
            );

            // open the popover
            await userEvent.click(
                await screen.findByRole("button", {
                    name: "Open default popover",
                }),
            );

            // Act
            // we try to close it pressing the Escape key
            await userEvent.keyboard("{Escape}");

            // Assert
            expect(
                await screen.findByRole("button", {
                    name: "Open default popover",
                }),
            ).toHaveFocus();
        });

        // NOTE(john): This is failing after upgrading to user-event v14.
        // The focus is not being returned to the anchor element after clicking
        // outside the popover. We need to investigate and fix this.
        it.skip("should return focus to the anchor element when clicking outside", async () => {
            // Arrange
            const {container} = render(
                <Popover
                    dismissEnabled={true}
                    placement="top"
                    content={<PopoverContent title="Title" content="content" />}
                >
                    {({open}: any) => (
                        <button data-anchor onClick={open}>
                            Open default popover
                        </button>
                    )}
                </Popover>,
            );

            // open the popover
            await userEvent.click(
                await screen.findByRole("button", {
                    name: "Open default popover",
                }),
            );

            // Act
            // we try to close it clicking outside the popover
            await userEvent.click(container);

            // Assert
            expect(
                await screen.findByRole("button", {
                    name: "Open default popover",
                }),
            ).toHaveFocus();
        });

        it("should NOT return focus to the anchor element when clicking on an interactive element", async () => {
            // Arrange
            render(
                <View>
                    <Popover
                        dismissEnabled={true}
                        placement="top"
                        content={
                            <PopoverContent title="Title" content="content" />
                        }
                    >
                        {({open}: any) => (
                            <button data-anchor onClick={open}>
                                Open default popover
                            </button>
                        )}
                    </Popover>
                    <Button>Next button outside</Button>
                </View>,
            );

            // open the popover
            await userEvent.click(
                await screen.findByRole("button", {
                    name: "Open default popover",
                }),
            );

            // Act
            // we try to close it clicking outside the popover
            await userEvent.click(
                await screen.findByRole("button", {
                    name: "Next button outside",
                }),
            );

            // Assert
            // The focus should remain on the button outside the popover
            expect(
                await screen.findByRole("button", {
                    name: "Next button outside",
                }),
            ).toHaveFocus();
        });

        it("should close the popover when the user tabs after the last focusable element inside the popover", async () => {
            // Arrange
            render(
                <div>
                    <Popover
                        dismissEnabled={true}
                        placement="top"
                        content={
                            <PopoverContent
                                title="Title"
                                content="content"
                                closeButtonVisible={true}
                            />
                        }
                    >
                        <Button>Open default popover</Button>
                    </Popover>
                    <Button>Next button outside</Button>
                </div>,
            );

            // open the popover
            // open the popover by focusing on the trigger element
            await userEvent.click(
                await screen.findByRole("button", {
                    name: "Open default popover",
                }),
            );

            // Focus on the last focusable element inside the popover (dismiss button)
            await userEvent.tab();

            // Focus on the next element after the popover
            await userEvent.tab();

            // Assert
            expect(screen.queryByText("Title")).not.toBeInTheDocument();
        });

        it("should NOT close the popover when dismissEnabled is set to false", async () => {
            // Arrange
            render(
                <div>
                    <Popover
                        dismissEnabled={false}
                        placement="top"
                        content={
                            <PopoverContent
                                title="Title"
                                content="content"
                                closeButtonVisible={true}
                            />
                        }
                    >
                        <Button>Open default popover</Button>
                    </Popover>
                    <Button>Next button outside</Button>
                </div>,
            );

            // open the popover
            // open the popover by focusing on the trigger element
            await userEvent.click(
                await screen.findByRole("button", {
                    name: "Open default popover",
                }),
            );

            // Focus on the last focusable element inside the popover (dismiss button)
            await userEvent.tab();

            // Focus on the next element after the popover
            await userEvent.tab();

            // Assert
            expect(screen.getByText("Title")).toBeInTheDocument();
        });
    });

    describe("a11y", () => {
        it("should announce a popover correctly by reading the title contents", async () => {
            // Arrange
            render(
                <Popover
                    onClose={rs.fn()}
                    content={
                        <PopoverContent
                            title="The title is read by the screen reader"
                            content="content"
                            closeButtonVisible={true}
                            closeButtonLabel="Click to close popover"
                        />
                    }
                >
                    <Button>Open default popover</Button>
                </Popover>,
            );

            // Act
            // Open the popover
            await userEvent.click(
                await screen.findByRole("button", {
                    name: "Open default popover",
                }),
            );

            // Assert
            expect(
                await screen.findByRole("dialog", {
                    name: "The title is read by the screen reader",
                }),
            ).toBeInTheDocument();
        });

        it("should announce a custom popover correctly by reading the title contents", async () => {
            // Arrange
            render(
                <Popover
                    onClose={rs.fn()}
                    id="custom-popover"
                    content={
                        <PopoverContentCore closeButtonVisible={true}>
                            <h1 id="custom-popover-title">
                                This is a custom popover title
                            </h1>
                            <p id="custom-popover-content">
                                The custom popover description
                            </p>
                        </PopoverContentCore>
                    }
                >
                    <Button>Open default popover</Button>
                </Popover>,
            );

            // Act
            // Open the popover
            await userEvent.click(
                await screen.findByRole("button", {
                    name: "Open default popover",
                }),
            );

            // Assert
            expect(
                await screen.findByRole("dialog", {
                    name: "This is a custom popover title",
                }),
            ).toBeInTheDocument();
        });

        it("should announce a popover correctly by reading the aria-label attribute", async () => {
            // Arrange
            render(
                <Popover
                    id="test-popover"
                    onClose={rs.fn()}
                    aria-label="Popover Aria Label"
                    content={
                        <PopoverContentCore closeButtonVisible={true}>
                            <h1 id="test-popover-title">
                                This is a popover title
                            </h1>
                            <p id="test-popover-content">
                                This is a popover description
                            </p>
                        </PopoverContentCore>
                    }
                >
                    <Button>Open default popover</Button>
                </Popover>,
            );

            // Act
            await userEvent.click(
                await screen.findByRole("button", {
                    name: "Open default popover",
                }),
            );

            // Assert
            expect(
                await screen.findByRole("dialog", {
                    name: "Popover Aria Label",
                }),
            ).toBeInTheDocument();
        });

        it("should announce a popover correctly by reading the title contents", async () => {
            // Arrange
            render(
                <Popover
                    id="test-popover"
                    onClose={rs.fn()}
                    aria-describedby="describing-popover-id"
                    content={
                        <PopoverContentCore closeButtonVisible={true}>
                            <h1 id="test-popover-title">
                                This is a popover title
                            </h1>
                            <p id="describing-popover-id">
                                This is a popover description
                            </p>
                        </PopoverContentCore>
                    }
                >
                    <Button>Open default popover</Button>
                </Popover>,
            );

            // Act
            await userEvent.click(
                await screen.findByRole("button", {
                    name: "Open default popover",
                }),
            );

            //Assert
            expect(
                await screen.findByRole("dialog", {
                    name: "This is a popover title",
                }),
            ).toBeInTheDocument();
        });

        it("should announce a popover correctly by reading the describing contents", async () => {
            // Arrange
            render(
                <Popover
                    id="test-popover"
                    onClose={rs.fn()}
                    aria-describedby="describing-popover-id"
                    content={
                        <PopoverContentCore closeButtonVisible={true}>
                            <h1 id="test-popover-title">
                                This is a popover title
                            </h1>
                            <p id="describing-popover-id">
                                This is a popover description
                            </p>
                        </PopoverContentCore>
                    }
                >
                    <Button>Open default popover</Button>
                </Popover>,
            );

            // Act
            await userEvent.click(
                await screen.findByRole("button", {
                    name: "Open default popover",
                }),
            );

            //Assert
            expect(
                await screen.findByRole("dialog", {
                    description: "This is a popover description",
                }),
            ).toBeInTheDocument();
        });

        it("should mark the anchor as opening a dialog", async () => {
            // Arrange
            render(
                <Popover
                    onClose={rs.fn()}
                    content={<PopoverContent title="Title" content="Content" />}
                >
                    <Button>Open default popover</Button>
                </Popover>,
            );

            // Act
            const anchor = await screen.findByRole("button", {
                name: "Open default popover",
            });

            // Assert
            expect(anchor).toHaveAttribute("aria-haspopup", "dialog");
        });

        it("should keep the anchor's own aria-haspopup", async () => {
            // Arrange
            render(
                <Popover
                    onClose={rs.fn()}
                    content={<PopoverContent title="Title" content="Content" />}
                >
                    <Button aria-haspopup="grid">Open default popover</Button>
                </Popover>,
            );

            // Act
            const anchor = await screen.findByRole("button", {
                name: "Open default popover",
            });

            // Assert
            expect(anchor).toHaveAttribute("aria-haspopup", "grid");
        });

        it("should mark the anchor as collapsed while the popover is closed", async () => {
            // Arrange
            render(
                <Popover
                    onClose={rs.fn()}
                    content={<PopoverContent title="Title" content="Content" />}
                >
                    <Button>Open default popover</Button>
                </Popover>,
            );

            // Act
            const anchor = await screen.findByRole("button", {
                name: "Open default popover",
            });

            // Assert
            expect(anchor).toHaveAttribute("aria-expanded", "false");
        });

        it("should point the anchor's aria-controls at the open dialog", async () => {
            // Arrange
            render(
                <Popover
                    onClose={rs.fn()}
                    content={<PopoverContent title="Title" content="Content" />}
                >
                    <Button>Open default popover</Button>
                </Popover>,
            );
            const anchor = await screen.findByRole("button", {
                name: "Open default popover",
            });

            // Act
            await userEvent.click(anchor);
            const dialog = await screen.findByRole("dialog");

            // Assert
            expect(anchor).toHaveAttribute("aria-controls", dialog.id);
        });

        it("should include the tail in the element with the dialog role", async () => {
            // Arrange
            render(
                <Popover
                    onClose={rs.fn()}
                    opened={true}
                    testId="popover"
                    content={<PopoverContent title="Title" content="Content" />}
                >
                    <Button>Open default popover</Button>
                </Popover>,
            );

            // Act
            const dialog = await screen.findByRole("dialog");

            // Assert
            expect(
                within(dialog).getByTestId("popover-arrow"),
            ).toBeInTheDocument();
        });

        it("should only name the popover once when its content fits", async () => {
            // Arrange
            render(
                <Popover
                    aria-label="Popover name"
                    onClose={rs.fn()}
                    content={
                        <PopoverContentCore>
                            <button data-close-button onClick={close}>
                                Close Popover
                            </button>
                        </PopoverContentCore>
                    }
                >
                    <Button>Open default popover</Button>
                </Popover>,
            );

            // Act
            await userEvent.click(
                await screen.findByRole("button", {
                    name: "Open default popover",
                }),
            );
            await screen.findByRole("dialog");

            // Assert
            expect(screen.getAllByLabelText("Popover name")).toHaveLength(1);
        });

        it("should name the dialog with its aria-label when its content fits", async () => {
            // Arrange
            render(
                <Popover
                    aria-label="Popover name"
                    onClose={rs.fn()}
                    content={
                        <PopoverContentCore>
                            <button data-close-button onClick={close}>
                                Close Popover
                            </button>
                        </PopoverContentCore>
                    }
                >
                    <Button>Open default popover</Button>
                </Popover>,
            );

            // Act
            await userEvent.click(
                await screen.findByRole("button", {
                    name: "Open default popover",
                }),
            );

            // Assert
            expect(
                await screen.findByRole("dialog", {name: "Popover name"}),
            ).toBeInTheDocument();
        });
    });

    describe.each([true, false])("keyboard navigation", (portal) => {
        it(`when portal=${portal}, should move focus to the first focusable element after popover is open`, async () => {
            // Arrange
            render(
                <>
                    <Button>Prev focusable element outside</Button>
                    <Popover
                        onClose={rs.fn()}
                        portal={portal}
                        content={
                            <PopoverContent
                                title="Popover title"
                                content="content"
                                actions={
                                    <>
                                        <Button>Button 1 inside popover</Button>
                                        <Button>Button 2 inside popover</Button>
                                    </>
                                }
                            />
                        }
                    >
                        <Button>Open default popover</Button>
                    </Popover>
                    <Button>Next focusable element outside</Button>
                </>,
            );

            // Focus on the first element outside the popover
            await userEvent.tab();
            // open the popover by focusing on the trigger element
            await userEvent.tab();
            await userEvent.keyboard("{enter}");

            // Act
            // Wait for the popover to be open.
            await screen.findByRole("dialog");

            // Assert
            // Focus should move to the first button inside the popover
            expect(
                await screen.findByRole("button", {
                    name: "Button 1 inside popover",
                }),
            ).toHaveFocus();
        });
    });
});
