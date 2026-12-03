import * as React from "react";
import {StyleSheet} from "aphrodite";
import type {Meta, StoryObj} from "@storybook/react-vite";

import Button from "@khanacademy/wonder-blocks-button";
import {View} from "@khanacademy/wonder-blocks-core";
import {ModalLauncher, OnePaneDialog} from "@khanacademy/wonder-blocks-modal";
import {border, semanticColor, sizing} from "@khanacademy/wonder-blocks-tokens";
import {BodyText} from "@khanacademy/wonder-blocks-typography";

export default {
    title: "Packages / Modal / Testing / ModalLauncher - Playtesting",
    component: ModalLauncher,
    tags: ["!autodocs", "!manifest"],
    parameters: {
        /** These stories are used for testing purposes only so we disable snapshots */
        chromatic: {disableSnapshot: true},
    },
} as Meta<typeof ModalLauncher>;

type Story = StoryObj<typeof ModalLauncher>;

const styles = StyleSheet.create({
    page: {
        gap: sizing.size_160,
        alignItems: "flex-start",
    },
    footer: {
        flexDirection: "row",
        gap: sizing.size_080,
    },
    // Shown above the modal (which uses z-index 1080), so the focused element
    // is visible while the modal is open.
    focusReadout: {
        position: "fixed",
        insetInlineStart: sizing.size_160,
        insetBlockEnd: sizing.size_160,
        zIndex: 2000,
        padding: sizing.size_080,
        background: semanticColor.core.background.base.default,
        border: `${border.width.thin} solid ${semanticColor.core.border.neutral.default}`,
        borderRadius: border.radius.radius_040,
    },
});

const describeElement = (element: Element | null): string => {
    if (!element || element === document.body) {
        return "<body> (focus is lost)";
    }
    const text = element.textContent?.trim();
    const label = element.getAttribute("aria-label");
    return `<${element.tagName.toLowerCase()}> ${label || text || ""}`.trim();
};

/**
 * Shows which element has focus. Focus moving to `<body>` when an element is
 * removed doesn't reliably fire focus events, so this polls
 * `document.activeElement`.
 */
const FocusReadout = () => {
    const [focused, setFocused] = React.useState(() =>
        describeElement(document.activeElement),
    );

    React.useEffect(() => {
        const intervalId = window.setInterval(() => {
            setFocused(describeElement(document.activeElement));
        }, 100);
        return () => window.clearInterval(intervalId);
    }, []);

    return (
        <View style={styles.focusReadout} aria-live="off">
            <BodyText size="small">
                <strong>Focused:</strong> {focused}
            </BodyText>
        </View>
    );
};

/**
 * Repro: swapping the modal's content doesn't move focus into the new dialog.
 *
 * `ModalLauncher` only moves focus into the modal when the modal mounts. When
 * one dialog replaces another in the same launcher, the focused button is
 * removed with the first dialog and focus drops to `<body>`.
 *
 * To test:
 * 1. Click "Open modal" (or press Enter on it).
 * 2. Focus moves to the close button of "Step 1".
 * 3. Tab to "Continue" and press Enter.
 * 4. Expected: focus moves into the "Step 2" dialog.
 *    Actual: focus is on `<body>`. Pressing Tab moves focus to the start of
 *    the modal again, but screen reader users aren't told about the new
 *    dialog.
 */
export const SwappingModalContent: Story = {
    render: function Render() {
        const [step, setStep] = React.useState<"closed" | "first" | "second">(
            "closed",
        );

        // The dialogs are keyed so that, as with two different dialog
        // components, React replaces the first dialog instead of reusing its
        // DOM.
        const modal =
            step === "second" ? (
                <OnePaneDialog
                    key="second"
                    title="Step 2"
                    content={
                        <BodyText>
                            This dialog replaced &quot;Step 1&quot; in the same
                            launcher.
                        </BodyText>
                    }
                    footer={
                        <View style={styles.footer}>
                            <Button
                                kind="secondary"
                                onClick={() => setStep("first")}
                            >
                                Back
                            </Button>
                            <Button onClick={() => setStep("closed")}>
                                Done
                            </Button>
                        </View>
                    }
                />
            ) : (
                <OnePaneDialog
                    key="first"
                    title="Step 1"
                    content={
                        <BodyText>
                            Press &quot;Continue&quot; to replace this dialog
                            with &quot;Step 2&quot;.
                        </BodyText>
                    }
                    footer={
                        <Button onClick={() => setStep("second")}>
                            Continue
                        </Button>
                    }
                />
            );

        return (
            <View style={styles.page}>
                <Button onClick={() => setStep("first")}>Open modal</Button>
                <ModalLauncher
                    opened={step !== "closed"}
                    onClose={() => setStep("closed")}
                    modal={modal}
                />
                <FocusReadout />
            </View>
        );
    },
};

/**
 * Repro: closing the modal with `opened={false}` doesn't return focus.
 *
 * `ModalLauncher` returns focus to the element that opened the modal (or
 * `closedFocusId`) only when the modal closes through `closeModal`, Escape or
 * the backdrop. When the parent closes it by setting `opened` to `false`,
 * focus isn't returned.
 *
 * To test:
 * 1. Click "Open modal" (or press Enter on it).
 * 2. Press Escape. Focus returns to "Open modal" (works as expected).
 * 3. Open the modal again, Tab to "Cancel (opened=false)" and press Enter.
 * 4. Expected: focus returns to "Open modal".
 *    Actual: focus is on `<body>`.
 * 5. For comparison, "Cancel (closeModal)" closes through `closeModal` and
 *    returns focus to "Open modal".
 */
export const ClosingWithOpenedFalse: Story = {
    render: function Render() {
        const [opened, setOpened] = React.useState(false);

        return (
            <View style={styles.page}>
                <Button onClick={() => setOpened(true)}>Open modal</Button>
                <ModalLauncher
                    opened={opened}
                    onClose={() => setOpened(false)}
                    modal={({closeModal}) => (
                        <OnePaneDialog
                            title="Close this modal"
                            content={
                                <BodyText>
                                    Both buttons close the modal. Only the one
                                    that uses `closeModal` returns focus to
                                    &quot;Open modal&quot;.
                                </BodyText>
                            }
                            footer={
                                <View style={styles.footer}>
                                    <Button
                                        kind="secondary"
                                        onClick={() => setOpened(false)}
                                    >
                                        Cancel (opened=false)
                                    </Button>
                                    <Button onClick={closeModal}>
                                        Cancel (closeModal)
                                    </Button>
                                </View>
                            }
                        />
                    )}
                />
                <FocusReadout />
            </View>
        );
    },
};
