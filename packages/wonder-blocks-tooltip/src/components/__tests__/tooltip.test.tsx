import * as React from "react";
import {act, render, screen} from "@testing-library/react";
import {userEvent} from "@testing-library/user-event";

import {View} from "@khanacademy/wonder-blocks-core";
import {semanticColor} from "@khanacademy/wonder-blocks-tokens";

import Tooltip from "../tooltip";

describe("Tooltip", () => {
    beforeEach(() => {
        // Provide realistic dimensions so floating-ui's `hide` middleware
        // doesn't treat the anchor as hidden. jsdom reports zero-size rects for
        // every element, which would otherwise cause the tooltip to render with
        // `visibility: hidden` (making role-based queries fail).
        rs.spyOn(Element.prototype, "getBoundingClientRect").mockReturnValue({
            width: 300,
            height: 50,
            top: 100,
            left: 100,
            bottom: 150,
            right: 400,
            x: 100,
            y: 100,
            toJSON: () => {},
        });
        // Give the document a non-zero viewport so floating-ui's `hide`
        // middleware doesn't consider the anchor to be outside the viewport.
        rs.spyOn(
            document.documentElement,
            "clientWidth",
            "get",
        ).mockReturnValue(1024);
        rs.spyOn(
            document.documentElement,
            "clientHeight",
            "get",
        ).mockReturnValue(768);
    });

    afterEach(() => {
        rs.restoreAllMocks();
    });

    beforeEach(() => {
        rs.clearAllMocks();
        rs.clearAllTimers();
        rs.useFakeTimers();
    });

    describe("basic operations", () => {
        it("should not show the tooltip to being with", async () => {
            // Arrange
            render(
                <View>
                    <Tooltip title="Title" content="Content">
                        <View>Anchor</View>
                    </Tooltip>
                </View>,
            );

            // Act
            const tooltip = screen.queryByRole("tooltip");

            // Assert
            expect(tooltip).not.toBeInTheDocument();
        });

        it("should show the tooltip on hover", async () => {
            // Arrange
            const ue = userEvent.setup({
                advanceTimers: rs.advanceTimersByTimeAsync,
            });
            render(
                <View>
                    <Tooltip title="Title" content="Content">
                        <View>Anchor</View>
                    </Tooltip>
                </View>,
            );

            // Act
            const node = await screen.findByText("Anchor");
            await ue.hover(node);
            await act(() => rs.runOnlyPendingTimersAsync());

            // Assert
            await screen.findByRole("tooltip");
        });

        it("should hide the tooltip on unhover", async () => {
            // Arrange
            const ue = userEvent.setup({
                advanceTimers: rs.advanceTimersByTimeAsync,
            });
            render(
                <View>
                    <Tooltip title="Title" content="Content">
                        <View>Anchor</View>
                    </Tooltip>
                </View>,
            );

            const node = await screen.findByText("Anchor");
            await ue.hover(node);
            await act(() => rs.runOnlyPendingTimersAsync());
            await ue.unhover(node);
            await act(() => rs.runOnlyPendingTimersAsync());

            // Act
            const tooltip = screen.queryByRole("tooltip");

            // Assert
            expect(tooltip).not.toBeInTheDocument();
        });

        it("should work when the anchor is text", async () => {
            // Arrange
            const ue = userEvent.setup({
                advanceTimers: rs.advanceTimersByTimeAsync,
            });
            render(
                <View>
                    <Tooltip title="Title" content="Content">
                        Anchor
                    </Tooltip>
                </View>,
            );

            const node = await screen.findByText("Anchor");
            await ue.hover(node);
            await act(() => rs.runOnlyPendingTimersAsync());

            // Act
            const tooltip = await screen.findByRole("tooltip");

            // Assert
            expect(tooltip).toBeInTheDocument();
        });

        it("should have a background color if one is set", async () => {
            // Arrange
            render(
                <View>
                    <Tooltip
                        title="Title"
                        content="Content"
                        backgroundColor="blue"
                        opened={true}
                    >
                        Anchor
                    </Tooltip>
                </View>,
            );

            // Act
            // The tooltip role is on the floating element, which renders the
            // background.
            const floatingElement = await screen.findByRole("tooltip");

            // Assert
            expect(floatingElement).toHaveStyle(
                "background-color: rgb(24, 101, 242)",
            );
        });

        it("should use the strong colors for the strong variant", async () => {
            // Arrange
            render(
                <Tooltip content="Content" variant="strong" opened={true}>
                    Anchor
                </Tooltip>,
            );

            // Act
            const floatingElement = await screen.findByRole("tooltip");

            // Assert
            expect(floatingElement).toHaveStyle({
                backgroundColor:
                    semanticColor.feedback.neutral.strong.background,
                color: semanticColor.feedback.neutral.strong.text,
            });
        });

        it("should position the tooltip with the fixed strategy", async () => {
            // Arrange
            render(
                <Tooltip content="Content" opened={true}>
                    Anchor
                </Tooltip>,
            );

            // Act
            const floatingElement = await screen.findByRole("tooltip");

            // Assert
            expect(floatingElement).toHaveStyle({position: "fixed"});
        });

        it("should render a tail pointing to the anchor", async () => {
            // Arrange
            render(
                <Tooltip content="Content" opened={true}>
                    Anchor
                </Tooltip>,
            );

            // Act
            const tooltip = await screen.findByRole("tooltip");
            // eslint-disable-next-line testing-library/no-node-access
            const tail = tooltip.querySelector("svg");

            // Assert
            expect(tail).toBeInTheDocument();
        });

        it("should keep the tooltip open while its border or tail is hovered", async () => {
            // Arrange
            const ue = userEvent.setup({
                advanceTimers: rs.advanceTimersByTimeAsync,
            });
            render(<Tooltip content="Content">Anchor</Tooltip>);
            const anchor = await screen.findByText("Anchor");
            await ue.hover(anchor);
            await act(() => rs.runOnlyPendingTimersAsync());
            // The tooltip role is on the floating element, which also renders
            // the border and the tail.
            const floatingElement = await screen.findByRole("tooltip");

            // Act
            await ue.hover(floatingElement);
            await act(() => rs.runOnlyPendingTimersAsync());

            // Assert
            expect(screen.getByRole("tooltip")).toBeInTheDocument();
        });

        it("should keep the tooltip open while the bubble is hovered", async () => {
            // Arrange
            const ue = userEvent.setup({
                advanceTimers: rs.advanceTimersByTimeAsync,
            });
            render(<Tooltip content="Content">Anchor</Tooltip>);
            const anchor = await screen.findByText("Anchor");
            await ue.hover(anchor);
            await act(() => rs.runOnlyPendingTimersAsync());
            const tooltip = await screen.findByRole("tooltip");

            // Act
            await ue.hover(tooltip);
            await act(() => rs.runOnlyPendingTimersAsync());

            // Assert
            expect(screen.getByRole("tooltip")).toBeInTheDocument();
        });
    });

    describe("anchored content", () => {
        it("should show the tooltip for content that spreads the props it is given", async () => {
            // Arrange
            const ue = userEvent.setup({
                advanceTimers: rs.advanceTimersByTimeAsync,
            });
            // A plain function component can't receive a ref, but it passes
            // the props it is given along to its element.
            const Anchor = (props: React.ComponentProps<"span">) => (
                <span {...props}>Anchor</span>
            );
            render(
                <Tooltip content="Content">
                    <Anchor />
                </Tooltip>,
            );

            // Act
            await ue.hover(await screen.findByText("Anchor"));
            await act(() => rs.runOnlyPendingTimersAsync());

            // Assert
            expect(
                await screen.findByRole("tooltip", {hidden: true}),
            ).toBeInTheDocument();
        });
    });

    describe("accessibility", () => {
        test("no id, sets identifier of the bubble", async () => {
            // Arrange
            const ue = userEvent.setup({
                advanceTimers: rs.advanceTimersByTime,
            });
            render(
                <View>
                    <Tooltip title="Title" content="Content">
                        <View>Anchor</View>
                    </Tooltip>
                </View>,
            );

            // Act
            const node = await screen.findByText("Anchor");
            await ue.hover(node);
            await act(() => rs.runOnlyPendingTimersAsync());
            const result = await screen.findByRole("tooltip");

            // Assert
            expect(result).toHaveAttribute("id", expect.any(String));
        });

        it("custom id, sets identifier of the bubble", async () => {
            // Arrange
            const ue = userEvent.setup({
                advanceTimers: rs.advanceTimersByTimeAsync,
            });
            render(
                <View>
                    <Tooltip id="tooltip-1" title="Title" content="Content">
                        <View>Anchor</View>
                    </Tooltip>
                </View>,
            );

            // Act
            const node = await screen.findByText("Anchor");
            await ue.hover(node);
            await act(() => rs.runOnlyPendingTimersAsync());
            const result = await screen.findByRole("tooltip");

            // Assert
            expect(result).toHaveAttribute("id", "tooltip-1-aria-content");
        });

        describe("text-only anchor", () => {
            test("wraps with element", async () => {
                // Arrange
                render(
                    <View>
                        <Tooltip content="Content">Anchor</Tooltip>
                    </View>,
                );

                // Act
                const result = await screen.findByText("Anchor");

                // Assert
                expect(result).toBeInstanceOf(HTMLSpanElement);
                expect(result.innerHTML).toBe("Anchor");
            });

            test("id provided, does not attach aria-describedby when bubble is not displayed", async () => {
                // Arrange
                render(
                    <View>
                        <Tooltip id="tooltip-2" content="Content">
                            Anchor
                        </Tooltip>
                    </View>,
                );

                // Act
                const result = await screen.findByText("Anchor");

                // Assert
                expect(result).not.toHaveAttribute("aria-describedby");
            });

            test("id provided, attaches aria-describedby when bubble is displayed", async () => {
                // Arrange
                const ue = userEvent.setup({
                    advanceTimers: rs.advanceTimersByTimeAsync,
                });
                render(
                    <View>
                        <Tooltip id="tooltip-2" content="Content">
                            Anchor
                        </Tooltip>
                    </View>,
                );

                // Act
                const result = await screen.findByText("Anchor");
                await ue.hover(result);
                await act(() => rs.runOnlyPendingTimersAsync());

                // Assert
                expect(result).toHaveAttribute(
                    "aria-describedby",
                    "tooltip-2-aria-content",
                );
            });

            test("id provided, aria-describedby id matches bubble id", async () => {
                // Arrange
                const ue = userEvent.setup({
                    advanceTimers: rs.advanceTimersByTimeAsync,
                });
                render(
                    <View>
                        <Tooltip id="tooltip-2" content="Content">
                            Anchor
                        </Tooltip>
                    </View>,
                );

                // Act
                const node = await screen.findByText("Anchor");
                await ue.hover(node);
                await act(() => rs.runOnlyPendingTimersAsync());
                const tooltip = await screen.findByRole("tooltip");

                // Assert
                expect(node).toHaveAttribute("aria-describedby", tooltip.id);
            });

            test("no id provided, does not aria-describedby when bubble is not visible", async () => {
                // Arrange
                render(
                    <View>
                        <Tooltip content="Content">Anchor</Tooltip>
                    </View>,
                );
                const node = await screen.findByText("Anchor");

                // Act

                // Assert
                expect(node).not.toHaveAttribute("aria-describedby");
            });

            test("no id provided, attaches aria-describedby when bubble is visible", async () => {
                // Arrange
                const ue = userEvent.setup({
                    advanceTimers: rs.advanceTimersByTimeAsync,
                });
                render(
                    <View>
                        <Tooltip content="Content">Anchor</Tooltip>
                    </View>,
                );

                // Act
                const node = await screen.findByText("Anchor");
                await ue.hover(node);
                await act(() => rs.runOnlyPendingTimersAsync());

                // Assert
                expect(node).toHaveAttribute(
                    "aria-describedby",
                    // We don't know what the generated portion would be,
                    expect.stringMatching(/.*-aria-content/),
                );
            });

            test("no id provided, aria-describedby id matches bubble id", async () => {
                // Arrange
                const ue = userEvent.setup({
                    advanceTimers: rs.advanceTimersByTimeAsync,
                });
                render(
                    <View>
                        <Tooltip content="Content">Anchor</Tooltip>
                    </View>,
                );

                // Act
                const node = await screen.findByText("Anchor");
                await ue.hover(node);
                await act(() => rs.runOnlyPendingTimersAsync());
                const tooltip = await screen.findByRole("tooltip");

                // Assert
                expect(node).toHaveAttribute("aria-describedby", tooltip.id);
            });
        });

        describe("element anchor", () => {
            test("does not wrap", async () => {
                // Arrange
                const anchor = (
                    <View testId="anchor">
                        <View>Anchor</View>
                    </View>
                );
                render(
                    <View>
                        <Tooltip content="Content">{anchor}</Tooltip>
                    </View>,
                );

                // Act
                const result = screen.getByTestId("anchor");

                // Assert
                expect(result).toBeInstanceOf(HTMLDivElement);
                expect(result.innerHTML).not.toBe("Anchor");
                // eslint-disable-next-line testing-library/no-node-access
                expect(result.children[0].innerHTML).toBe("Anchor");
            });

            test("id provided, does not attach aria-describedby when bubble is not displayed", async () => {
                // Arrange
                render(
                    <View>
                        <Tooltip id="tooltip-3" content="Content">
                            <View testId="anchor">
                                <View>Anchor</View>
                            </View>
                        </Tooltip>
                    </View>,
                );

                // Act
                const result = screen.getByTestId("anchor");

                // Assert
                expect(result).not.toHaveAttribute("aria-describedby");
            });

            test("id provided, attaches aria-describedby when bubble is displayed", async () => {
                // Arrange
                const ue = userEvent.setup({
                    advanceTimers: rs.advanceTimersByTimeAsync,
                });
                render(
                    <View>
                        <Tooltip id="tooltip-3" content="Content">
                            <View testId="anchor">
                                <View>Anchor</View>
                            </View>
                        </Tooltip>
                    </View>,
                );

                // Act
                const result = screen.getByTestId("anchor");
                await ue.hover(result);
                await act(() => rs.runOnlyPendingTimersAsync());

                // Assert
                expect(result).toHaveAttribute(
                    "aria-describedby",
                    "tooltip-3-aria-content",
                );
            });

            test("id provided, aria-describedby id matches bubble id", async () => {
                // Arrange
                const ue = userEvent.setup({
                    advanceTimers: rs.advanceTimersByTimeAsync,
                });
                const anchor = (
                    <View testId="anchor">
                        <View>Anchor</View>
                    </View>
                );
                render(
                    <View>
                        <Tooltip id="tooltip-3" content="Content">
                            {anchor}
                        </Tooltip>
                    </View>,
                );

                // Act
                const result = screen.getByTestId("anchor");
                await ue.hover(result);
                await act(() => rs.runOnlyPendingTimersAsync());
                const tooltip = await screen.findByRole("tooltip");

                // Assert
                expect(result).toHaveAttribute("aria-describedby", tooltip.id);
            });

            test("no id provided, does not attach aria-describedby when bubble is not displayed", async () => {
                // Arrange
                const anchor = (
                    <View testId="anchor">
                        <View>Anchor</View>
                    </View>
                );
                render(
                    <View>
                        <Tooltip content="Content">{anchor}</Tooltip>
                    </View>,
                );

                // Act
                const result = screen.getByTestId("anchor");

                // Assert
                expect(result).not.toHaveAttribute("aria-describedby");
            });

            test("no id provided, attaches aria-describedby when bubble is displayed", async () => {
                // Arrange
                const ue = userEvent.setup({
                    advanceTimers: rs.advanceTimersByTimeAsync,
                });
                const anchor = (
                    <View testId="anchor">
                        <View>Anchor</View>
                    </View>
                );
                render(
                    <View>
                        <Tooltip content="Content">{anchor}</Tooltip>
                    </View>,
                );

                // Act
                const result = screen.getByTestId("anchor");
                await ue.hover(result);
                await act(() => rs.runOnlyPendingTimersAsync());

                // Assert
                expect(result).toHaveAttribute(
                    "aria-describedby",
                    expect.stringMatching(/.*-aria-content/),
                );
            });

            test("no id provided, aria-describedby id matches bubble id", async () => {
                // Arrange
                const ue = userEvent.setup({
                    advanceTimers: rs.advanceTimersByTimeAsync,
                });
                const anchor = (
                    <View testId="anchor">
                        <View>Anchor</View>
                    </View>
                );
                render(
                    <View>
                        <Tooltip content="Content">{anchor}</Tooltip>
                    </View>,
                );

                // Act
                const result = screen.getByTestId("anchor");
                await ue.hover(result);
                await act(() => rs.runOnlyPendingTimersAsync());
                const tooltip = await screen.findByRole("tooltip");

                // Assert
                expect(result).toHaveAttribute("aria-describedby", tooltip.id);
            });
        });

        describe("anchor with its own aria-describedby", () => {
            test("adds the bubble id to the anchor's own ids while the bubble is visible", async () => {
                // Arrange
                const ue = userEvent.setup({
                    advanceTimers: rs.advanceTimersByTimeAsync,
                });
                render(
                    <View>
                        <span id="hint-id">Hint</span>
                        <Tooltip content="Content">
                            <input
                                aria-label="Anchor"
                                aria-describedby="hint-id"
                            />
                        </Tooltip>
                    </View>,
                );

                // Act
                const anchor = screen.getByRole("textbox", {name: "Anchor"});
                await ue.hover(anchor);
                await act(() => rs.runOnlyPendingTimersAsync());
                const tooltip = await screen.findByRole("tooltip");

                // Assert
                expect(anchor).toHaveAttribute(
                    "aria-describedby",
                    `hint-id ${tooltip.id}`,
                );
            });

            test("keeps only the anchor's own ids once the bubble is hidden", async () => {
                // Arrange
                const ue = userEvent.setup({
                    advanceTimers: rs.advanceTimersByTimeAsync,
                });
                render(
                    <View>
                        <span id="hint-id">Hint</span>
                        <Tooltip content="Content">
                            <input
                                aria-label="Anchor"
                                aria-describedby="hint-id"
                            />
                        </Tooltip>
                    </View>,
                );
                const anchor = screen.getByRole("textbox", {name: "Anchor"});
                await ue.hover(anchor);
                await act(() => rs.runOnlyPendingTimersAsync());
                await screen.findByRole("tooltip");

                // Act
                await ue.unhover(anchor);
                await act(() => rs.runOnlyPendingTimersAsync());

                // Assert
                expect(anchor).toHaveAttribute("aria-describedby", "hint-id");
            });
        });

        test("exposes the whole bubble, including its tail, as the tooltip", async () => {
            // Arrange
            render(
                <Tooltip content="Content" opened={true}>
                    Anchor
                </Tooltip>,
            );

            // Act
            const tooltip = await screen.findByRole("tooltip");

            // Assert
            // The tail is rendered by `Floating` as an SVG inside its root.
            // eslint-disable-next-line testing-library/no-node-access
            expect(tooltip.querySelector("svg")).toBeInTheDocument();
        });
    });

    describe("Controlled", () => {
        test("can be opened programmatically", async () => {
            // Arrange

            // Act
            render(
                <View>
                    <Tooltip id="tooltip" content="Content" opened={true}>
                        <View>Anchor</View>
                    </Tooltip>
                </View>,
            );
            await act(() => rs.runOnlyPendingTimersAsync());

            // Assert
            await screen.findByText("Content");
        });

        test("can be closed programmatically", async () => {
            // Arrange

            // Act
            render(
                <View>
                    <Tooltip id="tooltip" content="Content" opened={false}>
                        <View>Anchor</View>
                    </Tooltip>
                </View>,
            );
            await act(() => rs.runOnlyPendingTimersAsync());

            // Assert
            expect(screen.queryByText("Content")).not.toBeInTheDocument();
        });

        test("closes when `opened` changes to false while the bubble is hovered", async () => {
            // Arrange
            const ue = userEvent.setup({
                advanceTimers: rs.advanceTimersByTimeAsync,
            });
            const {rerender} = render(
                <Tooltip id="tooltip" content="Content" opened={true}>
                    <View>Anchor</View>
                </Tooltip>,
            );
            await ue.hover(await screen.findByRole("tooltip"));

            // Act
            rerender(
                <Tooltip id="tooltip" content="Content" opened={false}>
                    <View>Anchor</View>
                </Tooltip>,
            );
            await act(() => rs.runOnlyPendingTimersAsync());

            // Assert
            expect(screen.queryByText("Content")).not.toBeInTheDocument();
        });

        test("closes after switching back to uncontrolled once the bubble is no longer hovered", async () => {
            // Arrange
            const ue = userEvent.setup({
                advanceTimers: rs.advanceTimersByTimeAsync,
            });
            const {rerender} = render(
                <Tooltip id="tooltip" content="Content">
                    <View>Anchor</View>
                </Tooltip>,
            );
            await ue.hover(await screen.findByText("Anchor"));
            await act(() => rs.runOnlyPendingTimersAsync());
            await ue.hover(await screen.findByRole("tooltip"));
            rerender(
                <Tooltip id="tooltip" content="Content" opened={true}>
                    <View>Anchor</View>
                </Tooltip>,
            );
            await ue.unhover(screen.getByRole("tooltip"));

            // Act
            rerender(
                <Tooltip id="tooltip" content="Content">
                    <View>Anchor</View>
                </Tooltip>,
            );
            await act(() => rs.runOnlyPendingTimersAsync());

            // Assert
            expect(screen.queryByText("Content")).not.toBeInTheDocument();
        });

        test("stays open when the pointer leaves the bubble", async () => {
            // Arrange
            const ue = userEvent.setup({
                advanceTimers: rs.advanceTimersByTimeAsync,
            });
            render(
                <Tooltip id="tooltip" content="Content" opened={true}>
                    <View>Anchor</View>
                </Tooltip>,
            );
            await ue.hover(await screen.findByRole("tooltip"));

            // Act
            await ue.unhover(screen.getByRole("tooltip"));
            await act(() => rs.runOnlyPendingTimersAsync());

            // Assert
            expect(screen.getByRole("tooltip")).toBeInTheDocument();
        });
    });
});
