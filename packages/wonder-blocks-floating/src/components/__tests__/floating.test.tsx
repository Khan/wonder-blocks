import * as React from "react";
import {render, screen, waitFor, within} from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import Floating from "../floating";

/**
 * A plain function component trigger: it can't receive a ref and only spreads
 * the props it is given onto the element it renders.
 */
const SpreadTrigger = (props: {
    children: React.ReactNode;
    onClick?: () => void;
}) => {
    const {children, ...otherProps} = props;

    return <button {...otherProps}>{children}</button>;
};

/**
 * A trigger that could receive a ref, to verify it is resolved the same way as
 * the trigger types that can't.
 */
const ForwardRefTrigger = React.forwardRef<
    HTMLButtonElement,
    {children: React.ReactNode}
>((props, ref) => {
    const {children, ...otherProps} = props;

    return (
        <button {...otherProps} ref={ref}>
            {children}
        </button>
    );
});

describe("Floating", () => {
    afterEach(() => {
        jest.restoreAllMocks();
    });

    describe("rendering", () => {
        it("should render the trigger element", () => {
            // Arrange
            render(
                <Floating content="Floating content" open={false}>
                    <button>Trigger</button>
                </Floating>,
            );

            // Act
            const trigger = screen.getByRole("button", {name: "Trigger"});

            // Assert
            expect(trigger).toBeInTheDocument();
        });

        it("should not render the floating content when closed by default", () => {
            // Arrange
            render(
                <Floating content="Floating content" open={false}>
                    <button>Trigger</button>
                </Floating>,
            );

            // Act
            const content = screen.queryByText("Floating content");

            // Assert
            expect(content).not.toBeInTheDocument();
        });

        it("should render the floating content when open is true", () => {
            // Arrange
            render(
                <Floating content="Floating content" open={true}>
                    <button>Trigger</button>
                </Floating>,
            );

            // Act
            const content = screen.getByText("Floating content");

            // Assert
            expect(content).toBeInTheDocument();
        });

        it("should not render a wrapper element around the trigger", () => {
            // Arrange
            render(
                <div data-testid="trigger-parent">
                    <Floating content="Floating content" open={false}>
                        <button>Trigger</button>
                    </Floating>
                </div>,
            );

            // Act
            const parent = screen.getByTestId("trigger-parent");

            // Assert
            // eslint-disable-next-line testing-library/no-node-access -- explicitly check that no wrapper element is rendered around the trigger
            expect(parent.firstElementChild).toBe(
                screen.getByRole("button", {name: "Trigger"}),
            );
        });
    });

    describe("reference element", () => {
        it.each`
            triggerType             | Trigger
            ${"host element"}       | ${(props: any) => <button {...props} />}
            ${"function component"} | ${SpreadTrigger}
            ${"forwardRef"}         | ${ForwardRefTrigger}
        `(
            "should use the element the props are spread onto as the reference element ($triggerType)",
            ({Trigger}: any) => {
                // Arrange
                render(
                    <Floating content="Floating content" open={true}>
                        <Trigger>Trigger</Trigger>
                    </Floating>,
                );

                // Act
                // The floating content is only rendered once the reference
                // element has been resolved.
                const content = screen.getByText("Floating content");

                // Assert
                expect(content).toBeInTheDocument();
            },
        );

        it("should keep the reference element of each instance independent when several triggers only spread their props", () => {
            // Arrange
            render(
                <div>
                    <Floating content="First content" open={true}>
                        <SpreadTrigger>First trigger</SpreadTrigger>
                    </Floating>
                    <Floating content="Second content" open={true}>
                        <SpreadTrigger>Second trigger</SpreadTrigger>
                    </Floating>
                </div>,
            );

            // Act
            // Each instance identifies its own trigger, so both resolved a
            // reference element and both are rendered.
            const firstContent = screen.getByText("First content");
            const secondContent = screen.getByText("Second content");

            // Assert
            expect(firstContent).toBeInTheDocument();
            expect(secondContent).toBeInTheDocument();
        });

        it("should use the element the ref is attached to as the reference element when the trigger drops the props it is given", () => {
            // Arrange
            // A trigger that can receive a ref doesn't have to spread the props
            // it is given to be anchored to, which matters for components that
            // only forward the props they know about.
            const NoSpreadTrigger = React.forwardRef<
                HTMLButtonElement,
                {children: React.ReactNode}
            >((props, ref) => <button ref={ref}>{props.children}</button>);

            render(
                <Floating content="Floating content" open={true}>
                    <NoSpreadTrigger>Trigger</NoSpreadTrigger>
                </Floating>,
            );

            // Act
            // The floating content is only rendered once the reference element
            // has been resolved.
            const content = screen.getByText("Floating content");

            // Assert
            expect(content).toBeInTheDocument();
        });

        it("should keep the trigger's own ref when injecting its own", () => {
            // Arrange
            const triggerRef = React.createRef<HTMLButtonElement>();

            render(
                <Floating content="Floating content" open={true}>
                    <button ref={triggerRef}>Trigger</button>
                </Floating>,
            );

            // Act
            const trigger = screen.getByRole("button", {name: "Trigger"});

            // Assert
            expect(triggerRef.current).toBe(trigger);
        });

        it("should keep anchoring to the trigger when its own ref changes identity", () => {
            // Arrange
            // An inline ref callback is a new function every time the parent
            // renders, so the merged ref has to keep resolving the trigger's
            // element as the ref it merges is swapped out.
            const InlineRefTrigger = () => {
                const [, forceRender] = React.useState(0);

                return (
                    <>
                        <button onClick={() => forceRender((n) => n + 1)}>
                            Re-render
                        </button>
                        <Floating content="Floating content" open={true}>
                            <button ref={() => {}}>Trigger</button>
                        </Floating>
                    </>
                );
            };

            render(<InlineRefTrigger />);

            // Act
            // eslint-disable-next-line testing-library/no-unnecessary-act -- the re-render swaps the inline ref, which is what we're exercising
            screen.getByRole("button", {name: "Re-render"}).click();

            // Assert
            expect(screen.getByText("Floating content")).toBeInTheDocument();
        });

        it("should not inject a ref into a trigger that can't receive one", () => {
            // Arrange
            const consoleErrorSpy = jest
                .spyOn(console, "error")
                .mockImplementation(() => {});

            // Act
            // React would log `Function components cannot be given refs` if we
            // injected a ref into a plain function component.
            render(
                <Floating content="Floating content" open={true}>
                    <SpreadTrigger>Trigger</SpreadTrigger>
                </Floating>,
            );

            // Assert
            expect(consoleErrorSpy).not.toHaveBeenCalled();
        });

        it("should not render the floating content when the trigger neither attaches the ref nor spreads the props it is given", () => {
            // Arrange
            // Without the injected props there is no way to find the trigger's
            // DOM element, so there is no reference element to anchor to.
            const NoSpreadTrigger = (props: {children: React.ReactNode}) => (
                <button>{props.children}</button>
            );

            render(
                <Floating content="Floating content" open={true}>
                    <NoSpreadTrigger>Trigger</NoSpreadTrigger>
                </Floating>,
            );

            // Act
            const content = screen.queryByText("Floating content");

            // Assert
            expect(content).not.toBeInTheDocument();
        });

        it("should warn when the trigger doesn't spread the props it is given", () => {
            // Arrange
            const consoleWarnSpy = jest
                .spyOn(console, "warn")
                .mockImplementation(() => {});
            // Without the injected props there is no way to find the trigger's
            // DOM element, so there is no reference element to anchor to.
            const NoSpreadTrigger = (props: {children: React.ReactNode}) => (
                <button>{props.children}</button>
            );

            // Act
            render(
                <Floating content="Floating content" open={true}>
                    <NoSpreadTrigger>Trigger</NoSpreadTrigger>
                </Floating>,
            );

            // Assert
            expect(consoleWarnSpy).toHaveBeenCalledWith(
                expect.stringContaining(
                    "could not find the trigger's element in the DOM",
                ),
            );
        });

        it("should anchor to the element the props are spread onto when the trigger renders several elements", () => {
            // Arrange
            // The trigger chooses which of its elements the floating element is
            // anchored to by spreading the props onto it.
            const MultiElementTrigger = (props: {
                children: React.ReactNode;
            }) => {
                const {children, ...otherProps} = props;

                return (
                    <div>
                        <span>Not the anchor</span>
                        <button {...otherProps}>{children}</button>
                    </div>
                );
            };

            render(
                <Floating content="Floating content" open={true}>
                    <MultiElementTrigger>Trigger</MultiElementTrigger>
                </Floating>,
            );

            // Act
            // The floating content is only rendered once the reference element
            // has been resolved.
            const content = screen.getByText("Floating content");

            // Assert
            expect(content).toBeInTheDocument();
            expect(
                screen.getByRole("button", {name: "Trigger"}),
            ).toHaveAttribute("data-wb-floating-reference");
        });

        it("should prefer the element the props are spread onto over the element the ref is attached to", async () => {
            // Arrange
            const rootTop = 100;
            const innerInputTop = 400;
            const height = 20;
            const SwitchLikeTrigger = React.forwardRef<
                HTMLInputElement,
                {children?: React.ReactNode}
            >((props, ref) => (
                <div {...props} data-testid="root">
                    <input ref={ref} aria-label="Inner input" />
                </div>
            ));
            jest.spyOn(
                Element.prototype,
                "getBoundingClientRect",
            ).mockImplementation(function (this: Element) {
                const top =
                    this.getAttribute("data-testid") === "root"
                        ? rootTop
                        : this.tagName === "INPUT"
                          ? innerInputTop
                          : 0;
                return {
                    x: 0,
                    y: top,
                    top,
                    left: 0,
                    right: 100,
                    bottom: top + height,
                    width: 100,
                    height,
                    toJSON: () => {},
                };
            });

            // Act
            render(
                <Floating
                    content="Floating content"
                    open={true}
                    placement="bottom"
                    offset={0}
                    flip={false}
                    shift={false}
                    hide={false}
                    showArrow={false}
                    testId="floating"
                >
                    <SwitchLikeTrigger />
                </Floating>,
            );

            // Assert
            // The root gets the attribute and the inner input gets the ref, so
            // checking for the attribute wouldn't tell which one Floating
            // anchors to. Its position does: it's placed below the root
            // (rootTop), not below the inner input (innerInputTop).
            await waitFor(() => {
                expect(screen.getByTestId("floating").style.transform).toBe(
                    `translate(50px, ${rootTop + height}px)`,
                );
            });
        });

        it("should keep the reference element of each instance independent when multiple are open", async () => {
            // Arrange
            const MultipleFloating = () => {
                const [firstMounted, setFirstMounted] = React.useState(true);

                return (
                    <div>
                        {firstMounted && (
                            <Floating content="First content" open={true}>
                                <SpreadTrigger>First trigger</SpreadTrigger>
                            </Floating>
                        )}
                        <Floating content="Second content" open={true}>
                            <SpreadTrigger>Second trigger</SpreadTrigger>
                        </Floating>
                        <button onClick={() => setFirstMounted(false)}>
                            Unmount first
                        </button>
                    </div>
                );
            };

            render(<MultipleFloating />);

            // Both instances resolved their own reference element, so both are
            // rendered at the same time.
            expect(screen.getByText("First content")).toBeInTheDocument();
            expect(screen.getByText("Second content")).toBeInTheDocument();

            // Act
            // Removing the first trigger clears the reference element of the
            // first instance only.
            await userEvent.click(
                screen.getByRole("button", {name: "Unmount first"}),
            );

            // Assert
            expect(screen.queryByText("First content")).not.toBeInTheDocument();
            expect(screen.getByText("Second content")).toBeInTheDocument();
        });

        it("should render nested floating elements, each anchored to its own trigger", async () => {
            // Arrange
            // The inner trigger is rendered in the outer floating content, so
            // the inner instance is the one that must resolve it.
            const NestedFloating = () => (
                <Floating
                    content={
                        <Floating content="Inner content" open={true}>
                            <SpreadTrigger>Inner trigger</SpreadTrigger>
                        </Floating>
                    }
                    open={true}
                >
                    <SpreadTrigger>Outer trigger</SpreadTrigger>
                </Floating>
            );

            render(<NestedFloating />);

            // Act
            const innerContent = await screen.findByText("Inner content");

            // Assert
            // The inner content is only rendered once the inner instance has
            // resolved the inner trigger as its reference element. Queried by
            // text because the outer floating element is hidden in jsdom (the
            // `hide` middleware can't measure the reference element).
            expect(innerContent).toBeInTheDocument();
            expect(screen.getByText("Inner trigger")).toBeInTheDocument();
        });
    });

    describe("reference prop", () => {
        it("should render the floating content anchored to an element rendered elsewhere", async () => {
            // Arrange
            const ExternalReference = () => {
                const [reference, setReference] =
                    React.useState<HTMLElement | null>(null);

                return (
                    <>
                        <button ref={setReference}>External trigger</button>
                        <Floating
                            content="Floating content"
                            open={true}
                            reference={reference}
                            testId="floating"
                        />
                    </>
                );
            };

            // Act
            render(<ExternalReference />);

            // Assert
            expect(
                await screen.findByText("Floating content"),
            ).toBeInTheDocument();
        });

        it("should not render the floating content until the reference element is set", () => {
            // Arrange

            // Act
            render(
                <Floating
                    content="Floating content"
                    open={true}
                    reference={null}
                />,
            );

            // Assert
            expect(
                screen.queryByText("Floating content"),
            ).not.toBeInTheDocument();
        });

        it("should not warn while the reference element is not set", () => {
            // Arrange
            const warnSpy = jest
                .spyOn(console, "warn")
                .mockImplementation(() => {});

            // Act
            render(
                <Floating
                    content="Floating content"
                    open={true}
                    reference={null}
                />,
            );

            // Assert
            expect(warnSpy).not.toHaveBeenCalled();
        });

        it("should not render anything in place of a trigger", () => {
            // Arrange
            const reference = document.createElement("button");
            document.body.appendChild(reference);

            // Act
            const {container} = render(
                <Floating
                    content="Floating content"
                    open={false}
                    reference={reference}
                />,
            );

            // Assert
            expect(container).toBeEmptyDOMElement();
            reference.remove();
        });
    });

    describe("Props", () => {
        it("should call onMouseEnter when the pointer enters the floating element", async () => {
            // Arrange
            const onMouseEnter = jest.fn();
            render(
                <Floating
                    content="Floating content"
                    open={true}
                    focusManagerEnabled={false}
                    onMouseEnter={onMouseEnter}
                    testId="floating"
                >
                    <button>Trigger</button>
                </Floating>,
            );

            // Act
            await userEvent.hover(await screen.findByTestId("floating"));

            // Assert
            expect(onMouseEnter).toHaveBeenCalledTimes(1);
        });

        it("should call onMouseLeave when the pointer leaves the floating element", async () => {
            // Arrange
            const onMouseLeave = jest.fn();
            render(
                <Floating
                    content="Floating content"
                    open={true}
                    focusManagerEnabled={false}
                    onMouseLeave={onMouseLeave}
                    testId="floating"
                >
                    <button>Trigger</button>
                </Floating>,
            );
            const floating = await screen.findByTestId("floating");
            await userEvent.hover(floating);

            // Act
            await userEvent.unhover(floating);

            // Assert
            expect(onMouseLeave).toHaveBeenCalledTimes(1);
        });

        describe("onOpenChange", () => {
            it("should call onOpenChange when open prop changes", async () => {
                // Arrange
                const onOpenChange = jest.fn();
                const ControlledFloating = () => {
                    const [open, setOpen] = React.useState(false);
                    return (
                        <Floating
                            content="Floating content"
                            open={open}
                            onOpenChange={onOpenChange}
                        >
                            <button onClick={() => setOpen(true)}>
                                Trigger
                            </button>
                        </Floating>
                    );
                };

                render(<ControlledFloating />);

                // Act
                const trigger = screen.getByRole("button", {name: "Trigger"});
                await userEvent.click(trigger);

                // Assert
                await waitFor(() => {
                    expect(onOpenChange).toHaveBeenCalledWith(true);
                });
            });

            it("should call onOpenChange with false when the floating content is closed", async () => {
                // Arrange
                const onOpenChange = jest.fn();
                const ControlledFloating = () => {
                    const [open, setOpen] = React.useState(false);
                    return (
                        <Floating
                            content="Floating content"
                            open={open}
                            onOpenChange={onOpenChange}
                        >
                            <button onClick={() => setOpen(!open)}>
                                Trigger
                            </button>
                        </Floating>
                    );
                };

                render(<ControlledFloating />);

                // Act
                const trigger = screen.getByRole("button", {name: "Trigger"});
                // Open the floating content
                await userEvent.click(trigger);
                // Close the floating content
                await userEvent.click(trigger);

                // Assert
                await waitFor(() => {
                    expect(onOpenChange).toHaveBeenLastCalledWith(false);
                });
            });
        });

        describe("placement", () => {
            it("should default to top placement", () => {
                // Arrange
                render(
                    <Floating content="Floating content" open={true}>
                        <button>Trigger</button>
                    </Floating>,
                );

                // Act
                const content = screen.getByText("Floating content");

                // Assert
                expect(content).toHaveAttribute("data-placement", "top");
            });

            it("should accept custom placement", () => {
                // Arrange
                render(
                    <Floating
                        content="Floating content"
                        open={true}
                        placement="bottom"
                    >
                        <button>Trigger</button>
                    </Floating>,
                );

                // Act
                const content = screen.getByText("Floating content");

                // Assert
                expect(content).toHaveAttribute("data-placement", "bottom");
            });
        });

        describe("arrow", () => {
            it("should show arrow by default", () => {
                // Arrange
                render(
                    <Floating content="Floating content" open={true}>
                        <button>Trigger</button>
                    </Floating>,
                );

                // Act
                // The arrow is an SVG element rendered by FloatingArrow
                // eslint-disable-next-line testing-library/no-node-access
                const arrow = document.querySelector("svg");

                // Assert
                expect(arrow).toBeInTheDocument();
            });

            it("should hide arrow when showArrow is false", () => {
                // Arrange
                render(
                    <Floating
                        content="Floating content"
                        open={true}
                        showArrow={false}
                    >
                        <button>Trigger</button>
                    </Floating>,
                );

                // Act
                // eslint-disable-next-line testing-library/no-node-access
                const arrow = document.querySelector("svg");

                // Assert
                expect(arrow).not.toBeInTheDocument();
            });
        });

        describe("testId", () => {
            it("should add the testId to the floating element", () => {
                // Arrange
                render(
                    <Floating
                        content="Floating content"
                        open={true}
                        testId="floating-content-id"
                    >
                        <button>Trigger</button>
                    </Floating>,
                );

                // Act
                const content = screen.getByText("Floating content");

                // Assert
                expect(content).toHaveAttribute(
                    "data-testid",
                    "floating-content-id",
                );
            });
        });

        describe("id", () => {
            it("should add the id to the floating element", () => {
                // Arrange
                render(
                    <Floating
                        content="Floating content"
                        open={true}
                        id="floating-id"
                    >
                        <button>Trigger</button>
                    </Floating>,
                );

                // Act
                const content = screen.getByText("Floating content");

                // Assert
                expect(content).toHaveAttribute("id", "floating-id");
            });
        });

        describe("role", () => {
            it("should add the role to the floating element", () => {
                // Arrange
                render(
                    <Floating
                        content="Floating content"
                        open={true}
                        role="tooltip"
                    >
                        <button>Trigger</button>
                    </Floating>,
                );

                // Act
                const floating = screen.getByRole("tooltip");

                // Assert
                expect(floating).toHaveTextContent("Floating content");
            });

            it("should include the arrow in the element with the role", () => {
                // Arrange
                render(
                    <Floating
                        content="Floating content"
                        open={true}
                        role="tooltip"
                        testId="floating"
                    >
                        <button>Trigger</button>
                    </Floating>,
                );

                // Act
                const floating = screen.getByRole("tooltip");

                // Assert
                expect(
                    within(floating).getByTestId("floating-arrow"),
                ).toBeInTheDocument();
            });
        });

        describe("role wiring", () => {
            it("should describe the trigger with the tooltip while it is open", () => {
                // Arrange
                render(
                    <Floating
                        content="Floating content"
                        open={true}
                        role="tooltip"
                    >
                        <button>Trigger</button>
                    </Floating>,
                );

                // Act
                const trigger = screen.getByRole("button", {name: "Trigger"});

                // Assert
                expect(trigger).toHaveAccessibleDescription("Floating content");
            });

            it("should point the trigger's aria-describedby at a custom id", () => {
                // Arrange
                render(
                    <Floating
                        content="Floating content"
                        open={true}
                        role="tooltip"
                        id="floating-id"
                    >
                        <button>Trigger</button>
                    </Floating>,
                );

                // Act
                const trigger = screen.getByRole("button", {name: "Trigger"});

                // Assert
                expect(trigger).toHaveAttribute(
                    "aria-describedby",
                    "floating-id",
                );
            });

            it("should not describe the trigger while the tooltip is closed", () => {
                // Arrange
                render(
                    <Floating
                        content="Floating content"
                        open={false}
                        role="tooltip"
                    >
                        <button>Trigger</button>
                    </Floating>,
                );

                // Act
                const trigger = screen.getByRole("button", {name: "Trigger"});

                // Assert
                expect(trigger).not.toHaveAttribute("aria-describedby");
            });

            it("should mark the trigger as controlling the open dialog", () => {
                // Arrange
                render(
                    <Floating
                        content="Floating content"
                        open={true}
                        role="dialog"
                        id="floating-id"
                        aria-label="Floating dialog"
                    >
                        <button>Trigger</button>
                    </Floating>,
                );

                // Act
                const trigger = screen.getByRole("button", {name: "Trigger"});

                // Assert
                expect(trigger).toHaveAttribute("aria-controls", "floating-id");
            });

            it.each([
                [true, "true"],
                [false, "false"],
            ])(
                "should set aria-expanded on the trigger when open is %s",
                (open, expected) => {
                    // Arrange
                    render(
                        <Floating
                            content="Floating content"
                            open={open}
                            role="dialog"
                            aria-label="Floating dialog"
                        >
                            <button>Trigger</button>
                        </Floating>,
                    );

                    // Act
                    const trigger = screen.getByRole("button", {
                        name: "Trigger",
                    });

                    // Assert
                    expect(trigger).toHaveAttribute("aria-expanded", expected);
                },
            );

            it("should mark the trigger as opening a dialog", () => {
                // Arrange
                render(
                    <Floating
                        content="Floating content"
                        open={false}
                        role="dialog"
                    >
                        <button>Trigger</button>
                    </Floating>,
                );

                // Act
                const trigger = screen.getByRole("button", {name: "Trigger"});

                // Assert
                expect(trigger).toHaveAttribute("aria-haspopup", "dialog");
            });

            it("should not set aria-controls while the dialog is closed", () => {
                // Arrange
                render(
                    <Floating
                        content="Floating content"
                        open={false}
                        role="dialog"
                    >
                        <button>Trigger</button>
                    </Floating>,
                );

                // Act
                const trigger = screen.getByRole("button", {name: "Trigger"});

                // Assert
                expect(trigger).not.toHaveAttribute("aria-controls");
            });

            it("should label the floating element", () => {
                // Arrange
                render(
                    <Floating
                        content={<h2 id="floating-title">Floating title</h2>}
                        open={true}
                        role="dialog"
                        aria-labelledby="floating-title"
                    >
                        <button>Trigger</button>
                    </Floating>,
                );

                // Act
                const dialog = screen.getByRole("dialog");

                // Assert
                expect(dialog).toHaveAccessibleName("Floating title");
            });

            it("should keep the trigger's own aria-describedby while the tooltip is closed", () => {
                // Arrange
                render(
                    <Floating
                        content="Floating content"
                        open={false}
                        role="tooltip"
                    >
                        <button aria-describedby="help-id">Trigger</button>
                    </Floating>,
                );

                // Act
                const trigger = screen.getByRole("button", {name: "Trigger"});

                // Assert
                expect(trigger).toHaveAttribute("aria-describedby", "help-id");
            });

            it("should add the tooltip to the trigger's own aria-describedby while it is open", () => {
                // Arrange
                render(
                    <Floating
                        content="Floating content"
                        open={true}
                        role="tooltip"
                        id="floating-id"
                    >
                        <button aria-describedby="help-id">Trigger</button>
                    </Floating>,
                );

                // Act
                const trigger = screen.getByRole("button", {name: "Trigger"});

                // Assert
                expect(trigger).toHaveAttribute(
                    "aria-describedby",
                    "help-id floating-id",
                );
            });

            it("should label a menu by its trigger when no label is provided", () => {
                // Arrange
                render(
                    <Floating
                        content="Floating content"
                        open={true}
                        role="menu"
                    >
                        <button>Trigger</button>
                    </Floating>,
                );

                // Act
                const menu = screen.getByRole("menu");

                // Assert
                expect(menu).toHaveAccessibleName("Trigger");
            });

            it("should not add ARIA attributes to the trigger without a role", () => {
                // Arrange
                render(
                    <Floating content="Floating content" open={true}>
                        <button>Trigger</button>
                    </Floating>,
                );

                // Act
                const trigger = screen.getByRole("button", {name: "Trigger"});

                // Assert
                expect(trigger).not.toHaveAttribute("aria-expanded");
            });
        });

        describe("focusManagerEnabled", () => {
            it("should not move focus to the floating element when it is opened and focusManagerEnabled is false", () => {
                // Arrange

                // Act
                render(
                    <Floating
                        content={
                            <div>
                                <button>First focusable element</button>
                            </div>
                        }
                        open={true}
                        portal={true}
                        focusManagerEnabled={false}
                    >
                        <button>Trigger</button>
                    </Floating>,
                );

                // Assert
                expect(document.body).toHaveFocus();
            });

            it("should move focus to the floating element when it is opened and focusManagerEnabled is true", async () => {
                // Arrange
                const ControlledFloating = () => {
                    const [open, setOpen] = React.useState(false);
                    return (
                        <Floating
                            content={
                                <div>
                                    <button>First focusable element</button>
                                </div>
                            }
                            open={open}
                            portal={true}
                            focusManagerEnabled={true}
                        >
                            <button
                                onClick={() => {
                                    setOpen(true);
                                }}
                            >
                                Trigger
                            </button>
                        </Floating>
                    );
                };

                render(<ControlledFloating />);

                // Act
                const trigger = screen.getByRole("button", {name: "Trigger"});
                await userEvent.click(trigger);

                const firstFocusableElement = await screen.findByText(
                    "First focusable element",
                );

                // Assert
                await waitFor(() => {
                    expect(firstFocusableElement).toHaveFocus();
                });
            });
        });

        describe("initialFocusRef", () => {
            it("should focus the initialFocusRef when it is provided", async () => {
                // Arrange
                const initialFocusRef = React.createRef<HTMLButtonElement>();
                const ControlledFloating = () => {
                    const [open, setOpen] = React.useState(false);
                    return (
                        <Floating
                            content={
                                <div data-testid="floating-content">
                                    <button>First focusable element</button>
                                    <button ref={initialFocusRef}>
                                        Initial focusable element
                                    </button>
                                </div>
                            }
                            open={open}
                            portal={true}
                            focusManagerEnabled={true}
                            initialFocusRef={initialFocusRef}
                        >
                            <button
                                onClick={() => {
                                    setOpen(true);
                                }}
                            >
                                Trigger
                            </button>
                        </Floating>
                    );
                };

                render(<ControlledFloating />);

                // Act
                const trigger = screen.getByRole("button", {name: "Trigger"});
                await userEvent.click(trigger);

                // Assert
                await waitFor(() => {
                    expect(initialFocusRef.current).toHaveFocus();
                });
            });
        });

        describe("dismissEnabled", () => {
            it("should not dismiss the floating element when dismissEnabled is false", async () => {
                // Arrange
                const onOpenChangeMock = jest.fn();

                const {container} = render(
                    <Floating
                        content={
                            <div>
                                <button>First focusable element</button>
                            </div>
                        }
                        open={true}
                        dismissEnabled={false}
                        onOpenChange={onOpenChangeMock}
                    >
                        <button>Trigger</button>
                    </Floating>,
                );

                // Act
                // Click outside the floating element
                await userEvent.click(container);

                // Assert
                await waitFor(() => {
                    expect(onOpenChangeMock).not.toHaveBeenCalled();
                });
            });

            it("should dismiss the floating element when dismissEnabled is true", async () => {
                // Arrange
                const onOpenChangeMock = jest.fn();

                const ControlledFloating = () => {
                    const [open, setOpen] = React.useState(true);
                    return (
                        <Floating
                            content={
                                <div>
                                    <button>First focusable element</button>
                                </div>
                            }
                            dismissEnabled={true}
                            open={open}
                            onOpenChange={(open) => {
                                setOpen(open);
                                onOpenChangeMock(open);
                            }}
                        >
                            <button>Trigger</button>
                        </Floating>
                    );
                };

                const {container} = render(<ControlledFloating />);

                // Act
                // Click outside the floating element
                await userEvent.click(container);

                // Assert
                await waitFor(() => {
                    // False because the floating element is dismissed
                    expect(onOpenChangeMock).toHaveBeenCalledWith(false);
                });
            });

            it("should dismiss the floating element when the escape key is pressed", async () => {
                // Arrange
                const onOpenChangeMock = jest.fn();

                const ControlledFloating = () => {
                    const [open, setOpen] = React.useState(true);
                    return (
                        <Floating
                            content={
                                <div>
                                    <button>First focusable element</button>
                                </div>
                            }
                            dismissEnabled={true}
                            open={open}
                            onOpenChange={(open) => {
                                setOpen(open);
                                onOpenChangeMock(open);
                            }}
                        >
                            <button>Trigger</button>
                        </Floating>
                    );
                };

                render(<ControlledFloating />);

                // Act
                // Press the escape key
                await userEvent.keyboard("{Escape}");

                // Assert
                await waitFor(() => {
                    // False because the floating element is dismissed
                    expect(onOpenChangeMock).toHaveBeenCalledWith(false);
                });
            });

            it("should not dismiss the floating element when the escape key is pressed and dismissEnabled is false", async () => {
                // Arrange
                const onOpenChangeMock = jest.fn();

                const ControlledFloating = () => {
                    const [open, setOpen] = React.useState(true);
                    return (
                        <Floating
                            content={
                                <div>
                                    <button>First focusable element</button>
                                </div>
                            }
                            dismissEnabled={false}
                            open={open}
                            onOpenChange={(open) => {
                                setOpen(open);
                                onOpenChangeMock(open);
                            }}
                        >
                            <button>Trigger</button>
                        </Floating>
                    );
                };

                render(<ControlledFloating />);

                // Act
                // Press the escape key
                await userEvent.keyboard("{Escape}");

                // Assert
                await waitFor(() => {
                    expect(onOpenChangeMock).not.toHaveBeenCalled();
                });
            });
        });

        describe("onPlacementChange", () => {
            it("should call onPlacementChange with the resolved placement", async () => {
                // Arrange
                const onPlacementChange = jest.fn();

                // Act
                render(
                    <Floating
                        content="Floating content"
                        open={true}
                        placement="bottom"
                        onPlacementChange={onPlacementChange}
                    >
                        <button>Trigger</button>
                    </Floating>,
                );

                // Assert
                await waitFor(() => {
                    expect(onPlacementChange).toHaveBeenCalledWith("bottom");
                });
            });
        });

        describe("closeOnFocusOut", () => {
            // NOTE: The positive case (closing when focus moves out) relies on
            // portal focus guards and `focusout` events that jsdom does not
            // reproduce reliably. That behavior is covered end-to-end by the
            // Popover test suite, which consumes this prop.
            it("should not close the floating element when focus leaves it and closeOnFocusOut is false", async () => {
                // Arrange
                const onOpenChangeMock = jest.fn();
                const ControlledFloating = () => {
                    const [open, setOpen] = React.useState(true);
                    return (
                        <div>
                            <Floating
                                content={
                                    <div>
                                        <button>Inside</button>
                                    </div>
                                }
                                open={open}
                                portal={true}
                                focusManagerEnabled={true}
                                closeOnFocusOut={false}
                                onOpenChange={(open) => {
                                    setOpen(open);
                                    onOpenChangeMock(open);
                                }}
                            >
                                <button>Trigger</button>
                            </Floating>
                            <button>Outside</button>
                        </div>
                    );
                };

                render(<ControlledFloating />);

                // Act
                await userEvent.tab();

                // Assert
                await waitFor(() => {
                    expect(onOpenChangeMock).not.toHaveBeenCalledWith(false);
                });
            });
        });
    });

    describe("Accessibility", () => {
        describe("axe", () => {
            it("should have no a11y violations", async () => {
                // Arrange
                const {container} = render(
                    <Floating
                        content="Floating content"
                        open={true}
                        // NOTE: Setting portal to false as we don't need to
                        // test the focus guards.
                        // @see https://github.com/floating-ui/floating-ui/issues/2823#issuecomment-2010715019
                        portal={false}
                    >
                        <button>Trigger</button>
                    </Floating>,
                );

                // Assert
                await expect(container).toHaveNoA11yViolations();
            });
        });
    });
});
