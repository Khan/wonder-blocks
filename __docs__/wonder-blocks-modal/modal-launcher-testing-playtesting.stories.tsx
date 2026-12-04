import * as React from "react";
import {StyleSheet} from "aphrodite";
import type {Meta, StoryObj} from "@storybook/react-vite";

import Button from "@khanacademy/wonder-blocks-button";
import {View} from "@khanacademy/wonder-blocks-core";
import {ModalLauncher, OnePaneDialog} from "@khanacademy/wonder-blocks-modal";
import {sizing} from "@khanacademy/wonder-blocks-tokens";
import {BodyText} from "@khanacademy/wonder-blocks-typography";

import {FocusReadout} from "./focus-readout";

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
});

/**
 * Swapping the modal's dialog moves focus into the new dialog.
 *
 * When one dialog replaces another in the same launcher (the dialog's
 * component type or `key` changes), the focused button is removed with the
 * first dialog. `ModalLauncher` then moves focus into the new dialog, the same
 * way it does when the modal opens.
 *
 * Both steps here use `OnePaneDialog`, so each one needs a different `key`.
 * Without it, React keeps the same dialog, and focus drops to `<body>` when
 * the focused button is removed.
 *
 * To test:
 * 1. Click "Open modal" (or press Enter on it).
 * 2. Focus moves to the close button of "Step 1".
 * 3. Tab to "Continue" and press Enter.
 * 4. Focus moves to the close button of the "Step 2" dialog.
 */
export const SwappingOnePaneDialogComponents: Story = {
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
 * Swapping between two dialog components moves focus into the new dialog,
 * without a `key`.
 *
 * `Step1Dialog` and `Step2Dialog` both render a `OnePaneDialog`, but they're
 * different components. When the step changes, the component type of the
 * dialog passed to `modal` changes, so React replaces the dialog and
 * `ModalLauncher` moves focus into the new one.
 *
 * Note: Define the step components outside of render. A component defined
 * inside another component's render is a new type on every render, so the
 * dialog would remount (and focus would move) on every re-render.
 *
 * To test:
 * 1. Click "Open modal" (or press Enter on it).
 * 2. Tab to "Continue" and press Enter.
 * 3. Focus moves to the close button of "Step 2".
 * 4. Tab to "Done" and press Enter.
 * 5. Focus returns to "Open modal".
 */
export const SwappingDialogWrapperComponents: Story = {
    render: function Render() {
        const [step, setStep] = React.useState<"closed" | "first" | "second">(
            "closed",
        );

        return (
            <View style={styles.page}>
                <Button onClick={() => setStep("first")}>Open modal</Button>
                <ModalLauncher
                    opened={step !== "closed"}
                    onClose={() => setStep("closed")}
                    modal={({closeModal}) =>
                        step === "second" ? (
                            <Step2Dialog
                                onBack={() => setStep("first")}
                                onDone={closeModal}
                            />
                        ) : (
                            <Step1Dialog onContinue={() => setStep("second")} />
                        )
                    }
                />
                <FocusReadout />
            </View>
        );
    },
};

/** The first step of `SwappingDialogWrapperComponents`. */
const Step1Dialog = ({onContinue}: {onContinue: () => void}) => (
    <OnePaneDialog
        title="Step 1 (Step1Dialog)"
        content={
            <BodyText>
                Press &quot;Continue&quot; to replace this dialog with
                &quot;Step 2&quot;.
            </BodyText>
        }
        footer={<Button onClick={onContinue}>Continue</Button>}
    />
);

/** The second step of `SwappingDialogWrapperComponents`. */
const Step2Dialog = ({
    onBack,
    onDone,
}: {
    onBack: () => void;
    onDone: () => void;
}) => (
    <OnePaneDialog
        title="Step 2 (Step2Dialog)"
        content={
            <BodyText>
                This is a different component from &quot;Step 1&quot;, so no{" "}
                <code>key</code> is needed.
            </BodyText>
        }
        footer={
            <View style={styles.footer}>
                <Button kind="secondary" onClick={onBack}>
                    Back
                </Button>
                <Button onClick={onDone}>Done</Button>
            </View>
        }
    />
);

/**
 * Closing the modal with `opened={false}` returns focus.
 *
 * `ModalLauncher` returns focus to the element that opened the modal (or
 * `closedFocusId`) when the modal closes through `closeModal`, Escape or the
 * backdrop, and also when the parent closes it by setting `opened` to
 * `false`. The `opened={false}` case only moves focus if it was lost (on
 * `<body>` or on a removed element).
 *
 * To test:
 * 1. Click "Open modal" (or press Enter on it).
 * 2. Press Escape. Focus returns to "Open modal".
 * 3. Open the modal again, Tab to "Cancel (opened=false)" and press Enter.
 *    Focus returns to "Open modal".
 * 4. Open the modal again and press "Cancel (closeModal)". Focus returns to
 *    "Open modal".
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
                                    Both buttons close the modal and return
                                    focus to &quot;Open modal&quot;.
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

/**
 * Closing the modal with `opened={false}` doesn't move focus that the parent
 * already moved.
 *
 * When `opened` changes from `true` to `false`, `ModalLauncher` only returns
 * focus if no element has focus. Here, the parent focuses "Saved item" right
 * after closing the modal, so focus stays there instead of returning to
 * "Open modal".
 *
 * To test:
 * 1. Click "Open modal" (or press Enter on it).
 * 2. Tab to "Save" and press Enter.
 * 3. Focus moves to "Saved item", not "Open modal".
 */
export const ParentMovesFocusAfterClosing: Story = {
    render: function Render() {
        const [opened, setOpened] = React.useState(false);
        const [saved, setSaved] = React.useState(false);
        const savedItemRef = React.useRef<HTMLButtonElement>(null);

        React.useEffect(() => {
            if (saved) {
                savedItemRef.current?.focus();
            }
        }, [saved]);

        const handleSave = () => {
            setOpened(false);
            setSaved(true);
        };

        return (
            <View style={styles.page}>
                <Button
                    onClick={() => {
                        setSaved(false);
                        setOpened(true);
                    }}
                >
                    Open modal
                </Button>
                <Button ref={savedItemRef} kind="secondary">
                    Saved item
                </Button>
                <ModalLauncher
                    opened={opened}
                    onClose={() => setOpened(false)}
                    modal={
                        <OnePaneDialog
                            title="Save this item"
                            content={
                                <BodyText>
                                    Saving closes the modal with `opened=false`,
                                    then the parent focuses &quot;Saved
                                    item&quot;.
                                </BodyText>
                            }
                            footer={<Button onClick={handleSave}>Save</Button>}
                        />
                    }
                />
                <FocusReadout />
            </View>
        );
    },
};
