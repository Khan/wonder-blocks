import * as React from "react";
import {StyleSheet} from "aphrodite";
import type {Meta, StoryObj} from "@storybook/react-vite";

import Button from "@khanacademy/wonder-blocks-button";
import {View} from "@khanacademy/wonder-blocks-core";
import {DrawerDialog, DrawerLauncher} from "@khanacademy/wonder-blocks-modal";
import {sizing} from "@khanacademy/wonder-blocks-tokens";
import {BodyText} from "@khanacademy/wonder-blocks-typography";

export default {
    title: "Packages / Modal / Testing / DrawerLauncher - Playtesting",
    component: DrawerLauncher,
    tags: ["!autodocs", "!manifest"],
    parameters: {
        /** These stories are used for testing purposes only so we disable snapshots */
        chromatic: {disableSnapshot: true},
    },
} as Meta<typeof DrawerLauncher>;

type Story = StoryObj<typeof DrawerLauncher>;

const styles = StyleSheet.create({
    page: {
        gap: sizing.size_160,
        alignItems: "flex-start",
    },
    actions: {
        flexDirection: "row",
        gap: sizing.size_080,
        marginBlockStart: sizing.size_160,
    },
});

/**
 * Closing the drawer with `opened={false}` returns focus.
 *
 * `DrawerLauncher` returns focus to the element that opened the drawer (or
 * `closedFocusId`) when the drawer closes through `closeModal`, Escape or the
 * backdrop, and also when the parent closes it by setting `opened` to
 * `false`. The `opened={false}` case only moves focus if it was lost (on
 * `<body>` or on a removed element).
 *
 * To test:
 * 1. Click "Open drawer" (or press Enter on it).
 * 2. Press Escape. Focus returns to "Open drawer".
 * 3. Open the drawer again, Tab to "Cancel (opened=false)" and press Enter.
 *    Focus returns to "Open drawer".
 * 4. Open the drawer again and press "Cancel (closeModal)". Focus returns to
 *    "Open drawer".
 */
export const ClosingWithOpenedFalse: Story = {
    render: function Render() {
        const [opened, setOpened] = React.useState(false);

        return (
            <View style={styles.page}>
                <Button onClick={() => setOpened(true)}>Open drawer</Button>
                <DrawerLauncher
                    alignment="inlineEnd"
                    opened={opened}
                    onClose={() => setOpened(false)}
                    modal={({closeModal}) => (
                        <DrawerDialog
                            title="Close this drawer"
                            content={
                                <View>
                                    <BodyText>
                                        Both buttons close the drawer and return
                                        focus to &quot;Open drawer&quot;.
                                    </BodyText>
                                    <View style={styles.actions}>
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
                                </View>
                            }
                        />
                    )}
                />
            </View>
        );
    },
};

/**
 * Closing the drawer with `opened={false}` doesn't move focus that the parent
 * already moved.
 *
 * When `opened` changes from `true` to `false`, `DrawerLauncher` only returns
 * focus if no element has focus. Here, the parent focuses "Saved item" right
 * after closing the drawer, so focus stays there instead of returning to
 * "Open drawer".
 *
 * To test:
 * 1. Click "Open drawer" (or press Enter on it).
 * 2. Tab to "Save" and press Enter.
 * 3. Focus moves to "Saved item", not "Open drawer".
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
                    Open drawer
                </Button>
                <Button ref={savedItemRef} kind="secondary">
                    Saved item
                </Button>
                <DrawerLauncher
                    alignment="inlineEnd"
                    opened={opened}
                    onClose={() => setOpened(false)}
                    modal={
                        <DrawerDialog
                            title="Save this item"
                            content={
                                <View>
                                    <BodyText>
                                        Saving closes the drawer with
                                        `opened=false`, then the parent focuses
                                        &quot;Saved item&quot;.
                                    </BodyText>
                                    <View style={styles.actions}>
                                        <Button onClick={handleSave}>
                                            Save
                                        </Button>
                                    </View>
                                </View>
                            }
                        />
                    }
                />
            </View>
        );
    },
};
