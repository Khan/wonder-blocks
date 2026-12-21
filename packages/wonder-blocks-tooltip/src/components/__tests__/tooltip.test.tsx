import * as React from "react";
import * as ReactDOM from "react-dom";
import {act, fireEvent, render, screen} from "@testing-library/react";
import {userEvent} from "@testing-library/user-event";

import {View} from "@khanacademy/wonder-blocks-core";

import Tooltip from "../tooltip";

describe("Tooltip", () => {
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
            const tooltipContent = await screen.findByRole("tooltip");
            // eslint-disable-next-line testing-library/no-node-access
            const innerTooltipContentView = tooltipContent.firstChild;
            expect(innerTooltipContentView).toBeInTheDocument();

            // Assert
            expect(innerTooltipContentView).toHaveStyle(
                "background-color: rgb(24, 101, 242)",
            );
        });
    });

    describe("accessibility", () => {
        test("no id, sets identifier of TooltipBubble", async () => {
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

        it("custom id, sets identifier of TooltipBubble", async () => {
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
                    <View>
                        <View>Anchor</View>
                    </View>
                );
                const ref: Element = await new Promise((resolve: any) => {
                    render(
                        <View>
                            <Tooltip ref={resolve} content="Content">
                                {anchor}
                            </Tooltip>
                        </View>,
                    );
                });

                // Act
                const result = ReactDOM.findDOMNode(ref) as any;

                // Assert
                expect(result).toBeInstanceOf(HTMLDivElement);
                expect(result.innerHTML).not.toBe("Anchor");
                // eslint-disable-next-line testing-library/no-node-access
                expect(result.children[0].innerHTML).toBe("Anchor");
            });

            test("id provided, does not attach aria-describedby when bubble is not displayed", async () => {
                // Arrange
                const ref: Element = await new Promise((resolve: any) => {
                    render(
                        <View>
                            <Tooltip
                                id="tooltip-3"
                                ref={resolve}
                                content="Content"
                            >
                                <View>
                                    <View>Anchor</View>
                                </View>
                            </Tooltip>
                        </View>,
                    );
                });

                // Act
                const result = ReactDOM.findDOMNode(ref) as any;

                // Assert
                expect(result).not.toHaveAttribute("aria-describedby");
            });

            test("id provided, attaches aria-describedby when bubble is displayed", async () => {
                // Arrange
                const ue = userEvent.setup({
                    advanceTimers: rs.advanceTimersByTimeAsync,
                });
                const ref: Element = await new Promise((resolve: any) => {
                    render(
                        <View>
                            <Tooltip
                                id="tooltip-3"
                                ref={resolve}
                                content="Content"
                            >
                                <View>
                                    <View>Anchor</View>
                                </View>
                            </Tooltip>
                        </View>,
                    );
                });

                // Act
                const result = ReactDOM.findDOMNode(ref) as any;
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
                    <View>
                        <View>Anchor</View>
                    </View>
                );
                const ref: Element = await new Promise((resolve: any) => {
                    render(
                        <View>
                            <Tooltip
                                id="tooltip-3"
                                ref={resolve}
                                content="Content"
                            >
                                {anchor}
                            </Tooltip>
                        </View>,
                    );
                });

                // Act
                const result = ReactDOM.findDOMNode(ref) as any;
                await ue.hover(result);
                await act(() => rs.runOnlyPendingTimersAsync());
                const tooltip = await screen.findByRole("tooltip");

                // Assert
                expect(result).toHaveAttribute("aria-describedby", tooltip.id);
            });

            test("no id provided, does not attach aria-describedby when bubble is not displayed", async () => {
                // Arrange
                const anchor = (
                    <View>
                        <View>Anchor</View>
                    </View>
                );
                const ref: Element = await new Promise((resolve: any) => {
                    render(
                        <View>
                            <Tooltip ref={resolve} content="Content">
                                {anchor}
                            </Tooltip>
                        </View>,
                    );
                });

                // Act
                const result = ReactDOM.findDOMNode(ref) as any;

                // Assert
                expect(result).not.toHaveAttribute("aria-describedby");
            });

            test("no id provided, attaches aria-describedby when bubble is displayed", async () => {
                // Arrange
                const ue = userEvent.setup({
                    advanceTimers: rs.advanceTimersByTimeAsync,
                });
                const anchor = (
                    <View>
                        <View>Anchor</View>
                    </View>
                );
                const ref: Element = await new Promise((resolve: any) => {
                    render(
                        <View>
                            <Tooltip ref={resolve} content="Content">
                                {anchor}
                            </Tooltip>
                        </View>,
                    );
                });

                // Act
                const result = ReactDOM.findDOMNode(ref) as any;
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
                    <View>
                        <View>Anchor</View>
                    </View>
                );
                const ref: Element = await new Promise((resolve: any) => {
                    render(
                        <View>
                            <Tooltip ref={resolve} content="Content">
                                {anchor}
                            </Tooltip>
                        </View>,
                    );
                });

                // Act
                const result = ReactDOM.findDOMNode(ref) as any;
                await ue.hover(result);
                await act(() => rs.runOnlyPendingTimersAsync());
                const tooltip = await screen.findByRole("tooltip");

                // Assert
                expect(result).toHaveAttribute("aria-describedby", tooltip.id);
            });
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

        it("should close when opened changes to false even if the bubble was hovered", async () => {
            // Arrange
            const {rerender} = render(
                <View>
                    <Tooltip id="tooltip" content="Content" opened={true}>
                        <View>Anchor</View>
                    </Tooltip>
                </View>,
            );
            const bubble = await screen.findByRole("tooltip");
            // Used because RTL complains about the bubble containing a child
            // element with pointer-events: none
            // eslint-disable-next-line testing-library/prefer-user-event
            fireEvent.mouseEnter(bubble);

            // Act
            rerender(
                <View>
                    <Tooltip id="tooltip" content="Content" opened={false}>
                        <View>Anchor</View>
                    </Tooltip>
                </View>,
            );

            // Assert
            expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();
        });

        it("should not dismiss on Escape when controlled", async () => {
            // Arrange
            const ue = userEvent.setup({
                advanceTimers: rs.advanceTimersByTimeAsync,
            });
            render(
                <View>
                    <Tooltip id="tooltip" content="Content" opened={true}>
                        <View>Anchor</View>
                    </Tooltip>
                </View>,
            );
            await screen.findByRole("tooltip");

            // Act
            await ue.keyboard("{Escape}");

            // Assert
            expect(screen.getByRole("tooltip")).toBeInTheDocument();
        });

        it("should not stop Escape propagation when controlled", async () => {
            // Arrange
            const ue = userEvent.setup({
                advanceTimers: rs.advanceTimersByTimeAsync,
            });
            const outerHandler = rs.fn();
            window.addEventListener("keyup", outerHandler);
            render(
                <View>
                    <Tooltip id="tooltip" content="Content" opened={true}>
                        <View>Anchor</View>
                    </Tooltip>
                </View>,
            );
            await screen.findByRole("tooltip");

            // Act
            try {
                await ue.keyboard("{Escape}");
            } finally {
                window.removeEventListener("keyup", outerHandler);
            }

            // Assert
            expect(outerHandler).toHaveBeenCalledTimes(1);
        });

        it("should not stop Escape keydown propagation when controlled", async () => {
            // Arrange
            const ue = userEvent.setup({
                advanceTimers: rs.advanceTimersByTimeAsync,
            });
            const outerKeyDownHandler = rs.fn();
            document.addEventListener("keydown", outerKeyDownHandler);
            render(
                <View>
                    <Tooltip id="tooltip" content="Content" opened={true}>
                        <View>Anchor</View>
                    </Tooltip>
                </View>,
            );
            await screen.findByRole("tooltip");

            // Act
            try {
                await ue.keyboard("{Escape}");
            } finally {
                document.removeEventListener("keydown", outerKeyDownHandler);
            }

            // Assert
            expect(outerKeyDownHandler).toHaveBeenCalledTimes(1);
        });
    });

    describe("dismiss with Escape", () => {
        it("should dismiss immediately when pressing Escape while hovering the anchor", async () => {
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
            await screen.findByRole("tooltip");

            // Act
            await ue.keyboard("{Escape}");

            // Assert
            expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();
        });

        it("should dismiss immediately when pressing Escape while hovering the tooltip bubble", async () => {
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
            const bubble = await screen.findByRole("tooltip");
            await ue.unhover(node);
            // Used because RTL complains about the bubble containing a child
            // element with pointer-events: none
            // eslint-disable-next-line testing-library/prefer-user-event
            fireEvent.mouseEnter(bubble);
            // Advance past TooltipDisappearanceDelay so TooltipAnchor becomes
            // inactive while TooltipBubble keeps the tooltip open.
            await act(() => rs.runOnlyPendingTimersAsync());
            await screen.findByRole("tooltip");

            // Act
            await ue.keyboard("{Escape}");

            // Assert
            expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();
        });

        it("should dismiss immediately when pressing Escape while hovering the bubble before disappearance delay finishes", async () => {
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
            const bubble = await screen.findByRole("tooltip");
            await ue.unhover(node);
            // eslint-disable-next-line testing-library/prefer-user-event
            fireEvent.mouseEnter(bubble);

            // Act
            await ue.keyboard("{Escape}");

            // Assert
            expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();
        });

        it("should stay dismissed after pressing Escape while hovering the anchor", async () => {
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
            await screen.findByRole("tooltip");

            // Act
            await ue.keyboard("{Escape}");
            await act(() => rs.runOnlyPendingTimersAsync());

            // Assert
            expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();
        });

        it("should re-open when pointer leaves and re-enters after Escape dismissal", async () => {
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
            await screen.findByRole("tooltip");
            await ue.keyboard("{Escape}");

            // Act
            await ue.unhover(node);
            await ue.hover(node);
            await act(() => rs.runOnlyPendingTimersAsync());

            // Assert
            expect(screen.getByRole("tooltip")).toBeInTheDocument();
        });

        it("should dismiss immediately when pressing Escape while focused on the anchor", async () => {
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
            await ue.tab();
            await act(() => rs.runOnlyPendingTimersAsync());
            await screen.findByRole("tooltip");

            // Act
            await ue.keyboard("{Escape}");

            // Assert
            expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();
        });

        it("should stop Escape propagation when dismissing an open tooltip", async () => {
            // Arrange
            const ue = userEvent.setup({
                advanceTimers: rs.advanceTimersByTimeAsync,
            });
            const outerHandler = rs.fn();
            window.addEventListener("keyup", outerHandler);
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
            await screen.findByRole("tooltip");

            // Act
            try {
                await ue.keyboard("{Escape}");
            } finally {
                window.removeEventListener("keyup", outerHandler);
            }

            // Assert
            expect(outerHandler).not.toHaveBeenCalled();
        });

        it("should stop Escape propagation when dismissing a bubble-hovered tooltip", async () => {
            // Arrange
            const ue = userEvent.setup({
                advanceTimers: rs.advanceTimersByTimeAsync,
            });
            const outerHandler = rs.fn();
            window.addEventListener("keyup", outerHandler);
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
            const bubble = await screen.findByRole("tooltip");
            await ue.unhover(node);
            // eslint-disable-next-line testing-library/prefer-user-event
            fireEvent.mouseEnter(bubble);
            await act(() => rs.runOnlyPendingTimersAsync());
            await screen.findByRole("tooltip");

            // Act
            try {
                await ue.keyboard("{Escape}");
            } finally {
                window.removeEventListener("keyup", outerHandler);
            }

            // Assert
            expect(outerHandler).not.toHaveBeenCalled();
        });

        it("should allow a subsequent Escape press to propagate after the tooltip is dismissed", async () => {
            // Arrange
            const ue = userEvent.setup({
                advanceTimers: rs.advanceTimersByTimeAsync,
            });
            const outerHandler = rs.fn();
            window.addEventListener("keyup", outerHandler);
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
            await screen.findByRole("tooltip");
            await ue.keyboard("{Escape}");

            // Act
            try {
                await ue.keyboard("{Escape}");
            } finally {
                window.removeEventListener("keyup", outerHandler);
            }

            // Assert
            expect(outerHandler).toHaveBeenCalledTimes(1);
        });

        it("should remove the Escape listener when unmounted while open", async () => {
            // Arrange
            const ue = userEvent.setup({
                advanceTimers: rs.advanceTimersByTimeAsync,
            });
            const outerHandler = rs.fn();
            window.addEventListener("keyup", outerHandler);
            const {unmount} = render(
                <View>
                    <Tooltip title="Title" content="Content">
                        <View>Anchor</View>
                    </Tooltip>
                </View>,
            );
            const node = await screen.findByText("Anchor");
            await ue.hover(node);
            await act(() => rs.runOnlyPendingTimersAsync());
            await screen.findByRole("tooltip");

            // Act
            unmount();
            try {
                await ue.keyboard("{Escape}");
            } finally {
                window.removeEventListener("keyup", outerHandler);
            }

            // Assert
            expect(outerHandler).toHaveBeenCalledTimes(1);
        });

        it("should not trigger an enclosing document keydown listener when dismissing on Escape", async () => {
            // Arrange
            const ue = userEvent.setup({
                advanceTimers: rs.advanceTimersByTimeAsync,
            });
            const outerKeyDownHandler = rs.fn();
            document.addEventListener("keydown", outerKeyDownHandler);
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
            await screen.findByRole("tooltip");

            // Act
            try {
                await ue.keyboard("{Escape}");
            } finally {
                document.removeEventListener("keydown", outerKeyDownHandler);
            }

            // Assert
            expect(outerKeyDownHandler).not.toHaveBeenCalled();
        });

        it("should not trigger an enclosing document keydown listener when dismissing a bubble-hovered tooltip on Escape", async () => {
            // Arrange
            const ue = userEvent.setup({
                advanceTimers: rs.advanceTimersByTimeAsync,
            });
            const outerKeyDownHandler = rs.fn();
            document.addEventListener("keydown", outerKeyDownHandler);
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
            const bubble = await screen.findByRole("tooltip");
            await ue.unhover(node);
            // eslint-disable-next-line testing-library/prefer-user-event
            fireEvent.mouseEnter(bubble);
            await act(() => rs.runOnlyPendingTimersAsync());
            await screen.findByRole("tooltip");

            // Act
            try {
                await ue.keyboard("{Escape}");
            } finally {
                document.removeEventListener("keydown", outerKeyDownHandler);
            }

            // Assert
            expect(outerKeyDownHandler).not.toHaveBeenCalled();
        });

        it("should not trigger an enclosing document keyup listener when dismissing on Escape", async () => {
            // Arrange
            const ue = userEvent.setup({
                advanceTimers: rs.advanceTimersByTimeAsync,
            });
            const outerDocKeyUpHandler = rs.fn();
            document.addEventListener("keyup", outerDocKeyUpHandler);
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
            await screen.findByRole("tooltip");

            // Act
            try {
                await ue.keyboard("{Escape}");
            } finally {
                document.removeEventListener("keyup", outerDocKeyUpHandler);
            }

            // Assert
            expect(outerDocKeyUpHandler).not.toHaveBeenCalled();
        });

        it("should allow a subsequent Escape press to reach an enclosing document keydown listener after dismissal", async () => {
            // Arrange
            const ue = userEvent.setup({
                advanceTimers: rs.advanceTimersByTimeAsync,
            });
            const outerKeyDownHandler = rs.fn();
            document.addEventListener("keydown", outerKeyDownHandler);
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
            await screen.findByRole("tooltip");
            await ue.keyboard("{Escape}");

            // Act
            try {
                await ue.keyboard("{Escape}");
            } finally {
                document.removeEventListener("keydown", outerKeyDownHandler);
            }

            // Assert
            expect(outerKeyDownHandler).toHaveBeenCalledTimes(1);
        });

        it("should dismiss on a synthetic Escape keyup event without a preceding keydown", async () => {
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
            await screen.findByRole("tooltip");

            // Act
            // eslint-disable-next-line testing-library/prefer-user-event
            fireEvent.keyUp(document, {key: "Escape"});

            // Assert
            expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();
        });

        it("should not leave stale keyup suppression after a synthetic keydown without keyup", async () => {
            // Arrange
            const ue = userEvent.setup({
                advanceTimers: rs.advanceTimersByTimeAsync,
            });
            const outerKeyUpHandler = rs.fn();
            window.addEventListener("keyup", outerKeyUpHandler);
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
            await screen.findByRole("tooltip");
            // Synthetic keydown without a paired keyup.
            // eslint-disable-next-line testing-library/prefer-user-event
            fireEvent.keyDown(document, {key: "Escape"});

            // Act
            try {
                await ue.keyboard("{Escape}");
            } finally {
                window.removeEventListener("keyup", outerKeyUpHandler);
            }

            // Assert
            expect(outerKeyUpHandler).toHaveBeenCalledTimes(1);
        });

        it("should keep suppressing paired Escape keyup when another key is pressed before releasing Escape", async () => {
            // Arrange
            const ue = userEvent.setup({
                advanceTimers: rs.advanceTimersByTimeAsync,
            });
            const outerKeyUpHandler = rs.fn();
            window.addEventListener("keyup", outerKeyUpHandler);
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
            await screen.findByRole("tooltip");

            // Act: Escape down -> Tab down (rollover) -> Escape up
            try {
                // eslint-disable-next-line testing-library/prefer-user-event
                fireEvent.keyDown(document, {key: "Escape"});
                // eslint-disable-next-line testing-library/prefer-user-event
                fireEvent.keyDown(document, {key: "Tab"});
                // eslint-disable-next-line testing-library/prefer-user-event
                fireEvent.keyUp(document, {key: "Escape"});
            } finally {
                window.removeEventListener("keyup", outerKeyUpHandler);
            }

            // Assert
            expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();
            expect(outerKeyUpHandler).not.toHaveBeenCalled();
        });

        it("should suppress auto-repeat Escape keydown events while Escape is held", async () => {
            // Arrange
            const ue = userEvent.setup({
                advanceTimers: rs.advanceTimersByTimeAsync,
            });
            const outerKeyDownHandler = rs.fn();
            document.addEventListener("keydown", outerKeyDownHandler);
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
            await screen.findByRole("tooltip");

            // Act: initial Escape down -> auto-repeat Escape down -> Escape up
            try {
                // eslint-disable-next-line testing-library/prefer-user-event
                fireEvent.keyDown(document, {key: "Escape", repeat: false});
                // eslint-disable-next-line testing-library/prefer-user-event
                fireEvent.keyDown(document, {key: "Escape", repeat: true});
                // eslint-disable-next-line testing-library/prefer-user-event
                fireEvent.keyUp(document, {key: "Escape"});
            } finally {
                document.removeEventListener("keydown", outerKeyDownHandler);
            }

            // Assert
            expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();
            expect(outerKeyDownHandler).not.toHaveBeenCalled();
        });

        it("should not dismiss when an enclosing window-capture keyup listener stops Escape propagation", async () => {
            // Arrange: simulates DatePicker's useEscapeKeyupCapture stopping
            // Escape keyup at window capture when focus returns to a
            // tooltip-wrapped trigger.
            const ue = userEvent.setup({
                advanceTimers: rs.advanceTimersByTimeAsync,
            });
            const stopWindowKeyUp = (e: KeyboardEvent) => {
                if (e.key === "Escape") {
                    e.stopPropagation();
                }
            };
            window.addEventListener("keyup", stopWindowKeyUp, true);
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
            await screen.findByRole("tooltip");

            // Act
            try {
                // eslint-disable-next-line testing-library/prefer-user-event
                fireEvent.keyUp(node, {key: "Escape"});
            } finally {
                window.removeEventListener("keyup", stopWindowKeyUp, true);
            }

            // Assert
            expect(screen.getByRole("tooltip")).toBeInTheDocument();
        });

        it("should stop a standalone synthetic Escape keyup on the anchor before ancestor onKeyUp and document bubble handlers", async () => {
            // Arrange
            const ue = userEvent.setup({
                advanceTimers: rs.advanceTimersByTimeAsync,
            });
            const ancestorKeyUpHandler = rs.fn();
            const outerDocKeyUpHandler = rs.fn();
            document.addEventListener("keyup", outerDocKeyUpHandler);
            render(
                <View onKeyUp={ancestorKeyUpHandler}>
                    <Tooltip title="Title" content="Content">
                        <View>Anchor</View>
                    </Tooltip>
                </View>,
            );
            const node = await screen.findByText("Anchor");
            await ue.hover(node);
            await act(() => rs.runOnlyPendingTimersAsync());
            await screen.findByRole("tooltip");

            // Act
            try {
                // eslint-disable-next-line testing-library/prefer-user-event
                fireEvent.keyUp(node, {key: "Escape"});
            } finally {
                document.removeEventListener("keyup", outerDocKeyUpHandler);
            }

            // Assert
            expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();
            expect(ancestorKeyUpHandler).not.toHaveBeenCalled();
            expect(outerDocKeyUpHandler).not.toHaveBeenCalled();
        });

        it("should dismiss and allow Escape to reach the popup handler when the anchor has aria-expanded='true'", async () => {
            // Arrange
            const ue = userEvent.setup({
                advanceTimers: rs.advanceTimersByTimeAsync,
            });
            const popupKeyDownHandler = rs.fn();
            const popupKeyUpHandler = rs.fn();
            render(
                <View>
                    <Tooltip title="Title" content="Content">
                        <button
                            type="button"
                            aria-expanded="true"
                            onKeyDown={popupKeyDownHandler}
                            onKeyUp={popupKeyUpHandler}
                        >
                            Anchor
                        </button>
                    </Tooltip>
                </View>,
            );
            const button = await screen.findByRole("button", {name: "Anchor"});
            await ue.hover(button);
            button.focus();
            await act(() => rs.runOnlyPendingTimersAsync());
            await screen.findByRole("tooltip");

            // Act
            await ue.keyboard("{Escape}");

            // Assert
            expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();
            expect(popupKeyDownHandler).toHaveBeenCalledTimes(1);
            expect(popupKeyUpHandler).toHaveBeenCalledTimes(1);
        });

        it("should dismiss and allow Escape to reach the popup handler when a descendant inside the anchor has aria-expanded='true'", async () => {
            // Arrange
            const ue = userEvent.setup({
                advanceTimers: rs.advanceTimersByTimeAsync,
            });
            const popupKeyDownHandler = rs.fn();
            const popupKeyUpHandler = rs.fn();
            render(
                <View>
                    <Tooltip title="Title" content="Content">
                        <View>
                            <button
                                type="button"
                                aria-expanded="true"
                                onKeyDown={popupKeyDownHandler}
                                onKeyUp={popupKeyUpHandler}
                            >
                                Anchor
                            </button>
                        </View>
                    </Tooltip>
                </View>,
            );
            const button = await screen.findByRole("button", {name: "Anchor"});
            await ue.hover(button);
            button.focus();
            await act(() => rs.runOnlyPendingTimersAsync());
            await screen.findByRole("tooltip");

            // Act
            await ue.keyboard("{Escape}");

            // Assert
            expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();
            expect(popupKeyDownHandler).toHaveBeenCalledTimes(1);
            expect(popupKeyUpHandler).toHaveBeenCalledTimes(1);
        });

        it("should still suppress auto-repeat Escape keydown and paired keyup when unmounted between Escape keydown and keyup", async () => {
            // Arrange
            const ue = userEvent.setup({
                advanceTimers: rs.advanceTimersByTimeAsync,
            });
            const outerKeyDownHandler = rs.fn();
            const outerKeyUpHandler = rs.fn();
            document.addEventListener("keydown", outerKeyDownHandler);
            window.addEventListener("keyup", outerKeyUpHandler);
            const {unmount} = render(
                <View>
                    <Tooltip title="Title" content="Content">
                        <View>Anchor</View>
                    </Tooltip>
                </View>,
            );
            const node = await screen.findByText("Anchor");
            await ue.hover(node);
            await act(() => rs.runOnlyPendingTimersAsync());
            await screen.findByRole("tooltip");

            // Act
            try {
                // eslint-disable-next-line testing-library/prefer-user-event
                fireEvent.keyDown(document, {key: "Escape", repeat: false});
                unmount();
                // eslint-disable-next-line testing-library/prefer-user-event
                fireEvent.keyDown(document, {key: "Escape", repeat: true});
                // eslint-disable-next-line testing-library/prefer-user-event
                fireEvent.keyUp(document, {key: "Escape"});

                expect(outerKeyDownHandler).not.toHaveBeenCalled();
                expect(outerKeyUpHandler).not.toHaveBeenCalled();

                // A subsequent Escape press should reach the enclosing overlay.
                await ue.keyboard("{Escape}");
            } finally {
                document.removeEventListener("keydown", outerKeyDownHandler);
                window.removeEventListener("keyup", outerKeyUpHandler);
            }

            // Assert
            expect(outerKeyDownHandler).toHaveBeenCalledTimes(1);
            expect(outerKeyUpHandler).toHaveBeenCalledTimes(1);
        });

        it("should still suppress auto-repeat Escape keydown and paired keyup when another tooltip opens before Escape release", async () => {
            // Arrange
            const ue = userEvent.setup({
                advanceTimers: rs.advanceTimersByTimeAsync,
            });
            const outerKeyDownHandler = rs.fn();
            const outerKeyUpHandler = rs.fn();
            document.addEventListener("keydown", outerKeyDownHandler);
            window.addEventListener("keyup", outerKeyUpHandler);
            render(
                <View>
                    <Tooltip title="Title 1" content="Content 1">
                        <View>Anchor 1</View>
                    </Tooltip>
                    <Tooltip title="Title 2" content="Content 2">
                        <View>Anchor 2</View>
                    </Tooltip>
                </View>,
            );
            const anchor1 = await screen.findByText("Anchor 1");
            const anchor2 = await screen.findByText("Anchor 2");
            await ue.hover(anchor1);
            await act(() => rs.runOnlyPendingTimersAsync());
            await screen.findByText("Content 1");

            // Act: Escape down -> second tooltip opens -> repeat Escape down -> Escape up
            try {
                // eslint-disable-next-line testing-library/prefer-user-event
                fireEvent.keyDown(document, {key: "Escape", repeat: false});
                await ue.hover(anchor2);
                await act(() => rs.runOnlyPendingTimersAsync());
                await screen.findByText("Content 2");
                // eslint-disable-next-line testing-library/prefer-user-event
                fireEvent.keyDown(document, {key: "Escape", repeat: true});
                // eslint-disable-next-line testing-library/prefer-user-event
                fireEvent.keyUp(document, {key: "Escape"});
            } finally {
                document.removeEventListener("keydown", outerKeyDownHandler);
                window.removeEventListener("keyup", outerKeyUpHandler);
            }

            // Assert
            expect(outerKeyDownHandler).not.toHaveBeenCalled();
            expect(outerKeyUpHandler).not.toHaveBeenCalled();
            expect(screen.getByText("Content 2")).toBeInTheDocument();
        });

        it("should not dismiss on Escape during IME composition", async () => {
            // Arrange
            const ue = userEvent.setup({
                advanceTimers: rs.advanceTimersByTimeAsync,
            });
            const outerKeyDownHandler = rs.fn();
            const outerKeyUpHandler = rs.fn();
            document.addEventListener("keydown", outerKeyDownHandler);
            window.addEventListener("keyup", outerKeyUpHandler);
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
            await screen.findByRole("tooltip");

            // Act
            try {
                // eslint-disable-next-line testing-library/prefer-user-event
                fireEvent.keyDown(node, {key: "Escape", isComposing: true});
                // eslint-disable-next-line testing-library/prefer-user-event
                fireEvent.keyUp(node, {key: "Escape", isComposing: true});
            } finally {
                document.removeEventListener("keydown", outerKeyDownHandler);
                window.removeEventListener("keyup", outerKeyUpHandler);
            }

            // Assert
            expect(screen.getByRole("tooltip")).toBeInTheDocument();
            expect(outerKeyDownHandler).toHaveBeenCalledTimes(1);
            expect(outerKeyUpHandler).toHaveBeenCalledTimes(1);
        });
    });
});
