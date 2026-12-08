import * as React from "react";
import {act, render, screen, waitFor} from "@testing-library/react";
import {userEvent} from "@testing-library/user-event";
import {MemoryRouter} from "react-router-dom";
import {CompatRouter} from "react-router-dom-v5-compat";

import {View} from "@khanacademy/wonder-blocks-core";
import Button from "@khanacademy/wonder-blocks-button";

import {BodyText} from "@khanacademy/wonder-blocks-typography";
import DrawerLauncher from "../drawer-launcher";
import FlexibleDialog from "../flexible-dialog";
import {DRAWER_EXIT_DURATION_MS} from "../../util/drawer-animation";

const exampleModal = (
    <FlexibleDialog
        title="drawer launcher test"
        content={<div data-modal-child />}
    />
);

describe("DrawerLauncher", () => {
    beforeEach(() => {
        jest.spyOn(window, "scrollTo").mockImplementation(() => {});
    });

    afterEach(() => {
        jest.clearAllMocks();
    });

    test("Children can launch the modal", async () => {
        // Arrange
        render(
            <DrawerLauncher
                alignment="inlineEnd"
                modal={exampleModal}
                testId="modal-launcher-portal"
            >
                {({openModal}: any) => <button onClick={openModal} />}
            </DrawerLauncher>,
        );

        // Act
        await userEvent.click(await screen.findByRole("button"));

        const portal = await screen.findByTestId("modal-launcher-portal");

        // Assert
        expect(portal).toBeInTheDocument();
    });

    test("Modal can be manually opened and closed", async () => {
        // Arrange
        const UnderTest = ({opened}: {opened: boolean}) => (
            <DrawerLauncher
                alignment="inlineEnd"
                modal={exampleModal}
                opened={opened}
                onClose={() => {}}
                testId="modal-launcher-portal"
            />
        );
        const {rerender} = render(<UnderTest opened={false} />);

        // Act
        expect(
            screen.queryByTestId("modal-launcher-portal"),
        ).not.toBeInTheDocument();
        rerender(<UnderTest opened={true} />);
        expect(
            await screen.findByTestId("modal-launcher-portal"),
        ).toBeInTheDocument();
        rerender(<UnderTest opened={false} />);
        expect(
            screen.queryByTestId("modal-launcher-portal"),
        ).not.toBeInTheDocument();
    });

    test("Modal can close itself after launching", async () => {
        // Arrange
        const modalFn = ({closeModal}: {closeModal: () => void}) => (
            <FlexibleDialog
                title="Drawer launcher test"
                content={
                    <View>
                        <Button onClick={closeModal}>Close it!</Button>
                    </View>
                }
            />
        );

        const onCloseMock = jest.fn();

        // Mount the modal launcher. This shouldn't trigger any closing yet,
        // because we shouldn't be calling the `modal` function yet.
        render(
            <DrawerLauncher
                alignment="inlineEnd"
                animated={false}
                modal={modalFn}
                onClose={onCloseMock}
                testId="modal-launcher-portal"
            >
                {({openModal}: any) => <button onClick={openModal} />}
            </DrawerLauncher>,
        );

        await userEvent.click(await screen.findByRole("button"));

        // wait until the modal is open
        await screen.findByRole("dialog");

        // Act
        await userEvent.click(
            await screen.findByRole("button", {name: "Close it!"}),
        );

        // Assert
        expect(onCloseMock).toHaveBeenCalled();
    });

    test("Pressing Escape closes the modal", async () => {
        // Arrange
        render(
            <DrawerLauncher
                animated={false}
                alignment="inlineEnd"
                modal={exampleModal}
            >
                {({openModal}: any) => <button onClick={openModal} />}
            </DrawerLauncher>,
        );

        // Launch the modal.
        await userEvent.click(await screen.findByRole("button"));

        // wait until the modal is open
        await screen.findByRole("dialog");

        // Act
        // Simulate an Escape keypress.
        await userEvent.keyboard("{Escape}");

        // Assert
        // Confirm that the modal is no longer mounted.
        await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
    });

    test("Disable scrolling when the modal is open", async () => {
        // Arrange
        render(
            <DrawerLauncher alignment="inlineEnd" modal={exampleModal}>
                {({openModal}: any) => <button onClick={openModal} />}
            </DrawerLauncher>,
        );

        // Act
        // Launch the modal.
        await userEvent.click(await screen.findByRole("button"));

        // wait until the modal is open
        await screen.findByRole("dialog");

        // Assert
        // Now that the modal is open, there should be a ScrollDisabler.
        expect(document.body).toHaveStyle("overflow: hidden");
    });

    test("re-enable scrolling after the modal is closed", async () => {
        // Arrange
        render(
            <DrawerLauncher
                alignment="inlineEnd"
                animated={false}
                modal={exampleModal}
            >
                {({openModal}: any) => <button onClick={openModal} />}
            </DrawerLauncher>,
        );

        // Launch the modal.
        await userEvent.click(await screen.findByRole("button"));

        await screen.findByRole("dialog");

        // Close the modal.
        await userEvent.click(
            await screen.findByRole("button", {name: "Close modal"}),
        );

        // Assert
        // Now that the modal is closed, there should be no ScrollDisabler.
        expect(document.body).not.toHaveStyle("overflow: hidden");
    });

    test("If backdropDismissEnabled set to false, clicking the backdrop does not trigger `onClose`", async () => {
        // Arrange
        const onClose = jest.fn();

        render(
            <DrawerLauncher
                alignment="inlineEnd"
                onClose={onClose}
                modal={exampleModal}
                opened={true}
                backdropDismissEnabled={false}
                testId="modal-launcher-backdrop"
            />,
        );

        // Act
        const backdrop = await screen.findByTestId("modal-launcher-backdrop");
        await userEvent.click(backdrop);

        // Assert
        expect(onClose).not.toHaveBeenCalled();
    });

    test("if modal is launched, move focus to first focusable element inside dialog", async () => {
        // Arrange
        render(
            <DrawerLauncher
                alignment="inlineEnd"
                modal={
                    <FlexibleDialog
                        title="Drawer launcher test"
                        content={
                            <View>
                                <Button>Button in modal</Button>
                            </View>
                        }
                    />
                }
            >
                {({openModal}: any) => (
                    <button onClick={openModal}>Open modal</button>
                )}
            </DrawerLauncher>,
        );

        // focus on the open modal button
        await userEvent.tab();

        // Act
        // Launch the modal.
        await userEvent.keyboard("{enter}");

        // wait until the modal is open
        await screen.findByRole("dialog");

        // Assert
        await waitFor(async () =>
            expect(
                await screen.findByRole("button", {name: "Close modal"}),
            ).toHaveFocus(),
        );
    });

    test("if modal is closed, return focus to the last element focused outside the modal", async () => {
        // Arrange
        const DrawerLauncherWrapper = () => {
            const [opened, setOpened] = React.useState(false);

            const handleOpen = () => {
                setOpened(true);
            };

            const handleClose = () => {
                setOpened(false);
            };

            return (
                <MemoryRouter>
                    <CompatRouter>
                        <View>
                            <Button>
                                Top of page (should not receive focus)
                            </Button>
                            <Button
                                testId="launcher-button"
                                onClick={() => handleOpen()}
                            >
                                Open modal
                            </Button>
                            <DrawerLauncher
                                alignment="inlineStart"
                                onClose={() => handleClose()}
                                opened={opened}
                                modal={({closeModal}: any) => (
                                    <FlexibleDialog
                                        title="Regular modal"
                                        content={
                                            <View>
                                                <BodyText>Hello World</BodyText>
                                                <Button
                                                    testId="modal-close-button"
                                                    onClick={closeModal}
                                                >
                                                    Close Modal
                                                </Button>
                                            </View>
                                        }
                                    />
                                )}
                            />
                        </View>
                    </CompatRouter>
                </MemoryRouter>
            );
        };

        render(<DrawerLauncherWrapper />);

        const lastButton = await screen.findByTestId("launcher-button");

        // Launch the modal.
        await userEvent.click(lastButton);

        // Act
        // Close modal
        const modalCloseButton =
            await screen.findByTestId("modal-close-button");
        await userEvent.click(modalCloseButton);

        // Assert
        await waitFor(() => {
            expect(lastButton).toHaveFocus();
        });
    });

    describe("when the parent closes the modal with opened=false", () => {
        beforeEach(() => {
            // The test setup already mocks `requestAnimationFrame` with a
            // `setTimeout`, which these fake timers then control.
            jest.useFakeTimers({
                doNotFake: ["requestAnimationFrame", "cancelAnimationFrame"],
            });
        });

        afterEach(() => {
            jest.useRealTimers();
            jest.restoreAllMocks();
        });

        // Sets up `userEvent` to advance the fake timers while it waits
        // between actions.
        const setupUser = () =>
            userEvent.setup({advanceTimers: jest.advanceTimersByTime});

        // Runs the timers that move focus after a modal closes (e.g. a
        // modal's initial focus and the launcher's focus return).
        const runScheduledFocus = () =>
            act(() => {
                jest.advanceTimersByTime(100);
            });

        // Runs animation frames as timeouts, so a frame the launcher schedules
        // when it closes runs before the timeout in which a newly opened
        // modal sets its initial focus.
        const runAnimationFramesAsTimeouts = () => {
            jest.spyOn(window, "requestAnimationFrame").mockImplementation(
                (callback) =>
                    window.setTimeout(() => callback(performance.now()), 0),
            );
            jest.spyOn(window, "cancelAnimationFrame").mockImplementation(
                (id) => window.clearTimeout(id),
            );
        };

        const ChainedModals = () => {
            const [step, setStep] = React.useState<
                "closed" | "first" | "second"
            >("closed");

            return (
                <View>
                    <Button onClick={() => setStep("first")}>Open modal</Button>
                    <DrawerLauncher
                        alignment="inlineStart"
                        animated={false}
                        onClose={() => setStep("closed")}
                        opened={step === "first"}
                        modal={
                            <FlexibleDialog
                                title="First modal"
                                content={
                                    <Button onClick={() => setStep("second")}>
                                        Next
                                    </Button>
                                }
                            />
                        }
                    />
                    <DrawerLauncher
                        alignment="inlineStart"
                        animated={false}
                        onClose={() => setStep("closed")}
                        opened={step === "second"}
                        initialFocusId="second-modal-button"
                        modal={
                            <FlexibleDialog
                                title="Second modal"
                                content={
                                    <Button id="second-modal-button">
                                        Second modal button
                                    </Button>
                                }
                            />
                        }
                    />
                </View>
            );
        };
        const ControlledDrawerLauncher = ({
            closedFocusId,
            animated = false,
        }: {
            closedFocusId?: string;
            animated?: boolean;
        }) => {
            const [opened, setOpened] = React.useState(false);

            return (
                <View>
                    <Button id="other-button">Other button</Button>
                    <Button onClick={() => setOpened(true)}>Open modal</Button>
                    <DrawerLauncher
                        alignment="inlineStart"
                        animated={animated}
                        onClose={() => setOpened(false)}
                        opened={opened}
                        closedFocusId={closedFocusId}
                        modal={
                            <FlexibleDialog
                                title="Controlled modal"
                                content={
                                    // Closes without calling `closeModal`.
                                    <Button onClick={() => setOpened(false)}>
                                        Cancel
                                    </Button>
                                }
                            />
                        }
                    />
                </View>
            );
        };

        test("it returns focus to the element that opened the modal", async () => {
            // Arrange
            const user = setupUser();
            render(<ControlledDrawerLauncher />);
            const openButton = screen.getByRole("button", {name: "Open modal"});
            await user.click(openButton);

            // Act
            await user.click(
                await screen.findByRole("button", {name: "Cancel"}),
            );

            // Assert
            await waitFor(() => expect(openButton).toHaveFocus());
        });

        test("it returns focus to the element that opened the modal when the modal is open on mount", async () => {
            // Arrange
            const user = setupUser();
            const MountedOpenDrawerLauncher = () => {
                const [mounted, setMounted] = React.useState(false);
                const [opened, setOpened] = React.useState(false);

                return (
                    <View>
                        <Button
                            onClick={() => {
                                setMounted(true);
                                setOpened(true);
                            }}
                        >
                            Open modal
                        </Button>
                        {mounted && (
                            <DrawerLauncher
                                alignment="inlineStart"
                                animated={false}
                                onClose={() => setOpened(false)}
                                opened={opened}
                                modal={
                                    <FlexibleDialog
                                        title="Controlled modal"
                                        content={
                                            <Button
                                                onClick={() => setOpened(false)}
                                            >
                                                Cancel
                                            </Button>
                                        }
                                    />
                                }
                            />
                        )}
                    </View>
                );
            };
            render(<MountedOpenDrawerLauncher />);
            const openButton = screen.getByRole("button", {
                name: "Open modal",
            });
            await user.click(openButton);

            // Act
            await user.click(
                await screen.findByRole("button", {name: "Cancel"}),
            );

            // Assert
            await waitFor(() => expect(openButton).toHaveFocus());
        });

        test("it returns focus to the closedFocusId element", async () => {
            // Arrange
            const user = setupUser();
            render(<ControlledDrawerLauncher closedFocusId="other-button" />);
            await user.click(screen.getByRole("button", {name: "Open modal"}));

            // Act
            await user.click(
                await screen.findByRole("button", {name: "Cancel"}),
            );

            // Assert
            await waitFor(() =>
                expect(
                    screen.getByRole("button", {name: "Other button"}),
                ).toHaveFocus(),
            );
        });

        test("it returns focus when an animated drawer is closed", async () => {
            // Arrange
            const user = setupUser();
            render(<ControlledDrawerLauncher animated={true} />);
            const openButton = screen.getByRole("button", {name: "Open modal"});
            await user.click(openButton);

            // Act
            await user.click(
                await screen.findByRole("button", {name: "Cancel"}),
            );

            // Assert
            await waitFor(() => expect(openButton).toHaveFocus());
        });

        test("it focuses the opener only once when closed with closeModal", async () => {
            // Arrange
            const user = setupUser();
            const CloseModalLauncher = () => {
                const [opened, setOpened] = React.useState(false);

                return (
                    <View>
                        <Button onClick={() => setOpened(true)}>
                            Open modal
                        </Button>
                        <DrawerLauncher
                            alignment="inlineStart"
                            animated={false}
                            onClose={() => setOpened(false)}
                            opened={opened}
                            modal={({closeModal}) => (
                                <FlexibleDialog
                                    title="Controlled modal"
                                    content={
                                        <Button onClick={closeModal}>
                                            Cancel
                                        </Button>
                                    }
                                />
                            )}
                        />
                    </View>
                );
            };
            render(<CloseModalLauncher />);
            const openButton = screen.getByRole("button", {name: "Open modal"});
            await user.click(openButton);
            const cancelButton = await screen.findByRole("button", {
                name: "Cancel",
            });
            const focusSpy = jest.spyOn(openButton, "focus");

            // Act
            await user.click(cancelButton);
            runScheduledFocus();

            // Assert
            expect(focusSpy).toHaveBeenCalledTimes(1);
        });

        test("it keeps focus in another modal that opens as this one closes", async () => {
            // Arrange
            const user = setupUser();
            render(<ChainedModals />);
            await user.click(screen.getByRole("button", {name: "Open modal"}));

            // Act
            await user.click(await screen.findByRole("button", {name: "Next"}));
            const secondModalButton = await screen.findByRole("button", {
                name: "Second modal button",
            });
            runScheduledFocus();

            // Assert
            expect(secondModalButton).toHaveFocus();
        });

        test("it keeps focus in another modal when the frame that returns focus runs before the new modal sets its focus", async () => {
            // Arrange
            const user = setupUser();
            runAnimationFramesAsTimeouts();
            render(<ChainedModals />);
            await user.click(screen.getByRole("button", {name: "Open modal"}));

            // Act
            await user.click(await screen.findByRole("button", {name: "Next"}));
            const secondModalButton = await screen.findByRole("button", {
                name: "Second modal button",
            });
            runScheduledFocus();

            // Assert
            expect(secondModalButton).toHaveFocus();
        });

        test("it keeps focus on an element the parent focuses after closing", async () => {
            // Arrange
            const user = setupUser();
            const FocusesAfterClose = () => {
                const [opened, setOpened] = React.useState(false);
                const [closedByCancel, setClosedByCancel] =
                    React.useState(false);
                const otherButtonRef = React.useRef<HTMLButtonElement>(null);

                React.useEffect(() => {
                    if (closedByCancel) {
                        otherButtonRef.current?.focus();
                    }
                }, [closedByCancel]);

                return (
                    <View>
                        <Button ref={otherButtonRef}>Other button</Button>
                        <Button onClick={() => setOpened(true)}>
                            Open modal
                        </Button>
                        <DrawerLauncher
                            alignment="inlineStart"
                            animated={false}
                            onClose={() => setOpened(false)}
                            opened={opened}
                            modal={
                                <FlexibleDialog
                                    title="Controlled modal"
                                    content={
                                        <Button
                                            onClick={() => {
                                                setOpened(false);
                                                setClosedByCancel(true);
                                            }}
                                        >
                                            Cancel
                                        </Button>
                                    }
                                />
                            }
                        />
                    </View>
                );
            };
            render(<FocusesAfterClose />);
            await user.click(screen.getByRole("button", {name: "Open modal"}));

            // Act
            await user.click(
                await screen.findByRole("button", {name: "Cancel"}),
            );
            runScheduledFocus();

            // Assert
            expect(
                screen.getByRole("button", {name: "Other button"}),
            ).toHaveFocus();
        });
    });

    test("if `closedFocusId` is passed, shift focus to specified element after the modal closes", async () => {
        // Arrange
        const DrawerLauncherWrapper = () => {
            const [opened, setOpened] = React.useState(false);

            const handleOpen = () => {
                setOpened(true);
            };

            const handleClose = () => {
                setOpened(false);
            };

            return (
                <View>
                    <Button>Top of page (should not receive focus)</Button>
                    <Button id="button-to-focus-on" testId="focused-button">
                        Focus here after close
                    </Button>
                    <Button
                        testId="launcher-button"
                        onClick={() => handleOpen()}
                    >
                        Open modal
                    </Button>
                    <DrawerLauncher
                        alignment="inlineStart"
                        onClose={() => handleClose()}
                        opened={opened}
                        closedFocusId="button-to-focus-on"
                        modal={({closeModal}: any) => (
                            <FlexibleDialog
                                title="Triggered from action menu"
                                content={
                                    <View>
                                        {" "}
                                        <Button
                                            testId="modal-close-button"
                                            onClick={closeModal}
                                        >
                                            Close Modal
                                        </Button>
                                    </View>
                                }
                            />
                        )}
                    />
                </View>
            );
        };

        render(<DrawerLauncherWrapper />);

        // Launch modal
        const launcherButton = await screen.findByTestId("launcher-button");
        await userEvent.click(launcherButton);

        // Act
        // Close modal
        const modalCloseButton =
            await screen.findByTestId("modal-close-button");
        await userEvent.click(modalCloseButton);

        // Assert
        const focusedButton = await screen.findByTestId("focused-button");
        await waitFor(() => {
            expect(focusedButton).toHaveFocus();
        });
    });

    test("testId should be added to the Backdrop", async () => {
        // Arrange
        render(
            <DrawerLauncher
                alignment="inlineEnd"
                opened={true}
                onClose={jest.fn()}
                modal={<div role="dialog">dialog</div>}
                testId="test-id-example"
            />,
        );

        // Act
        const backdrop = await screen.findByTestId("test-id-example");

        // Assert
        expect(backdrop).toBeInTheDocument();
    });

    describe("Slide animations", () => {
        test("Modal closes with animation when animated=true", async () => {
            // Arrange
            const onCloseMock = jest.fn();
            render(
                <DrawerLauncher
                    alignment="inlineEnd"
                    animated={true}
                    timingDuration={100} // Short duration for test
                    modal={
                        <FlexibleDialog
                            title="Animation test"
                            content={<div data-testid="modal-content" />}
                        />
                    }
                    opened={true}
                    onClose={onCloseMock}
                />,
            );

            // Act
            const closeButton = await screen.findByRole("button", {
                name: "Close modal",
            });
            await userEvent.click(closeButton);

            // Assert
            expect(onCloseMock).not.toHaveBeenCalled();
            // Wait for animation
            await waitFor(
                () => {
                    expect(onCloseMock).toHaveBeenCalled();
                },
                {timeout: 200}, // A bit longer than animation duration
            );
        });

        test("Modal closes after the exit duration when timingDuration is not set", async () => {
            // Arrange
            const onCloseMock = jest.fn();
            render(
                <DrawerLauncher
                    alignment="inlineEnd"
                    animated={true}
                    modal={
                        <FlexibleDialog
                            title="Animation test"
                            content={<div data-testid="modal-content" />}
                        />
                    }
                    opened={true}
                    onClose={onCloseMock}
                />,
            );
            const closeButton = await screen.findByRole("button", {
                name: "Close modal",
            });

            // Act
            await userEvent.click(closeButton);

            // Assert
            await waitFor(
                () => {
                    expect(onCloseMock).toHaveBeenCalled();
                },
                // Shorter than the enter duration, so this times out if the
                // unmount timer uses the wrong phase.
                {timeout: DRAWER_EXIT_DURATION_MS + 50},
            );
        });

        test("Modal closes immediately when animated=false", async () => {
            // Arrange
            const onCloseMock = jest.fn();
            render(
                <DrawerLauncher
                    alignment="inlineEnd"
                    animated={false}
                    modal={
                        <FlexibleDialog
                            title="Animation test"
                            content={<div data-testid="modal-content" />}
                        />
                    }
                    opened={true}
                    onClose={onCloseMock}
                />,
            );

            // Act
            const closeButton = await screen.findByRole("button", {
                name: "Close modal",
            });
            await userEvent.click(closeButton);

            // Assert
            expect(onCloseMock).toHaveBeenCalled();
        });

        test("Modal shows exit animation when closing via backdrop click", async () => {
            // Arrange
            const onCloseMock = jest.fn();
            render(
                <DrawerLauncher
                    alignment="inlineEnd"
                    animated={true}
                    timingDuration={100} // Short duration for test
                    modal={
                        <FlexibleDialog
                            title="Animation test"
                            content={<div data-testid="modal-content" />}
                        />
                    }
                    opened={true}
                    onClose={onCloseMock}
                    testId="modal-backdrop"
                />,
            );

            // Act
            const backdrop = await screen.findByTestId("modal-backdrop");
            await userEvent.click(backdrop);

            // Assert
            expect(onCloseMock).not.toHaveBeenCalled();
            // Wait for animation
            await waitFor(
                () => {
                    expect(onCloseMock).toHaveBeenCalled();
                },
                {timeout: 200}, // A bit longer than animation duration
            );
        });

        test("Modal shows exit animation when closing via escape key", async () => {
            // Arrange
            const onCloseMock = jest.fn();
            render(
                <DrawerLauncher
                    alignment="inlineEnd"
                    animated={true}
                    timingDuration={100} // Short duration for test
                    modal={
                        <FlexibleDialog
                            title="Animation test"
                            content={<div data-testid="modal-content" />}
                        />
                    }
                    opened={true}
                    onClose={onCloseMock}
                />,
            );

            // Act
            await userEvent.keyboard("{Escape}");

            // Assert
            expect(onCloseMock).not.toHaveBeenCalled();
            // Wait for animation
            await waitFor(
                () => {
                    expect(onCloseMock).toHaveBeenCalled();
                },
                {timeout: 200}, // A bit longer than animation duration
            );
        });

        test("Uncontrolled modal is removed from DOM after closing", async () => {
            // Arrange
            render(
                <DrawerLauncher
                    alignment="inlineEnd"
                    animated={false}
                    modal={
                        <FlexibleDialog
                            title="Animation test"
                            content={<div data-testid="modal-content" />}
                        />
                    }
                    onClose={() => {}}
                >
                    {({openModal}: any) => <button onClick={openModal} />}
                </DrawerLauncher>,
            );

            // Act
            // Launch the modal.
            await userEvent.click(await screen.findByRole("button"));

            // Verify modal is in the DOM and scroll is disabled
            const dialog = await screen.findByRole("dialog");
            expect(dialog).toBeInTheDocument();

            const closeButton = await screen.findByRole("button", {
                name: "Close modal",
            });
            await userEvent.click(closeButton);

            // Assert - with no animation, removal should be immediate
            await expect(dialog).not.toBeInTheDocument();
        });

        test("Scroll is re-enabled after closing uncontrolled modal", async () => {
            // Arrange
            render(
                <DrawerLauncher
                    alignment="inlineEnd"
                    animated={false}
                    modal={
                        <FlexibleDialog
                            title="Animation test"
                            content={<div data-testid="modal-content" />}
                        />
                    }
                    onClose={() => {}}
                >
                    {({openModal}: any) => <button onClick={openModal} />}
                </DrawerLauncher>,
            );

            // Act
            // Launch the modal.
            await userEvent.click(await screen.findByRole("button"));

            expect(document.body).toHaveStyle("overflow: hidden");

            const closeButton = await screen.findByRole("button", {
                name: "Close modal",
            });
            await userEvent.click(closeButton);

            // Assert - with no animation, removal should be immediate
            await expect(document.body).not.toHaveStyle("overflow: hidden");
        });

        test("Controlled modal is removed from DOM after closing", async () => {
            // Arrange
            const TestComponent = () => {
                const [opened, setOpened] = React.useState(true);
                return (
                    <DrawerLauncher
                        alignment="inlineEnd"
                        animated={false}
                        modal={
                            <FlexibleDialog
                                title="Animation test"
                                content={<div data-testid="modal-content" />}
                            />
                        }
                        opened={opened}
                        onClose={() => setOpened(false)}
                    />
                );
            };

            render(<TestComponent />);

            // Act
            const closeButton = await screen.findByRole("button", {
                name: "Close modal",
            });
            await userEvent.click(closeButton);

            // Assert - with no animation, removal should be immediate
            expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
        });

        test("Scroll is re-enabled after closing controlled modal", async () => {
            // Arrange
            const TestComponent = () => {
                const [opened, setOpened] = React.useState(true);
                return (
                    <DrawerLauncher
                        alignment="inlineEnd"
                        animated={false}
                        modal={
                            <FlexibleDialog
                                title="Animation test"
                                content={<div data-testid="modal-content" />}
                            />
                        }
                        opened={opened}
                        onClose={() => setOpened(false)}
                    />
                );
            };

            // Act
            render(<TestComponent />);

            // Assert
            expect(document.body).toHaveStyle("overflow: hidden");

            const closeButton = await screen.findByRole("button", {
                name: "Close modal",
            });
            await userEvent.click(closeButton);

            // Assert - with no animation, removal should be immediate
            expect(document.body).not.toHaveStyle("overflow: hidden");
        });

        test("Controlled modal is removed from DOM after animation", async () => {
            // Arrange
            const TestComponent = () => {
                const [opened, setOpened] = React.useState(true);
                return (
                    <DrawerLauncher
                        alignment="inlineEnd"
                        animated={true}
                        timingDuration={100} // Short duration for test
                        modal={
                            <FlexibleDialog
                                title="Animation test"
                                content={<div data-testid="modal-content" />}
                            />
                        }
                        opened={opened}
                        onClose={() => setOpened(false)}
                    />
                );
            };

            render(<TestComponent />);

            // Act
            const closeButton = await screen.findByRole("button", {
                name: "Close modal",
            });
            await userEvent.click(closeButton);

            // Assert - with animation, need to wait for cleanup
            await waitFor(
                () => {
                    expect(
                        screen.queryByRole("dialog"),
                    ).not.toBeInTheDocument();
                },
                {timeout: 200}, // A bit longer than animation duration
            );
        });

        test("Scroll is re-enabled after animated close of controlled modal", async () => {
            // Arrange
            const TestComponent = () => {
                const [opened, setOpened] = React.useState(true);
                return (
                    <DrawerLauncher
                        alignment="inlineEnd"
                        animated={true}
                        timingDuration={100} // Short duration for test
                        modal={
                            <FlexibleDialog
                                title="Animation test"
                                content={<div data-testid="modal-content" />}
                            />
                        }
                        opened={opened}
                        onClose={() => setOpened(false)}
                    />
                );
            };

            render(<TestComponent />);

            // Verify modal is in the DOM and scroll is disabled
            expect(document.body).toHaveStyle("overflow: hidden");

            // Act
            const closeButton = await screen.findByRole("button", {
                name: "Close modal",
            });
            await userEvent.click(closeButton);

            // Assert - with animation, need to wait for cleanup
            await waitFor(
                () => {
                    expect(document.body).not.toHaveStyle("overflow: hidden");
                },
                {timeout: 200},
            );
        });
    });
});
