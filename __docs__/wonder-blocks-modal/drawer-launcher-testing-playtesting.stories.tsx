import * as React from "react";
import {StyleSheet} from "aphrodite";
import type {Meta, StoryObj} from "@storybook/react-vite";

import Button from "@khanacademy/wonder-blocks-button";
import {View} from "@khanacademy/wonder-blocks-core";
import {DrawerDialog, DrawerLauncher} from "@khanacademy/wonder-blocks-modal";
import {sizing} from "@khanacademy/wonder-blocks-tokens";
import {BodyText} from "@khanacademy/wonder-blocks-typography";

import {FocusReadout} from "./focus-readout";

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
 * Repro: closing the drawer with `opened={false}` doesn't return focus.
 *
 * `DrawerLauncher` returns focus to the element that opened the drawer (or
 * `closedFocusId`) only when the drawer closes through `closeModal`, Escape
 * or the backdrop. When the parent closes it by setting `opened` to `false`,
 * focus isn't returned.
 *
 * To test:
 * 1. Click "Open drawer" (or press Enter on it).
 * 2. Press Escape. Focus returns to "Open drawer" (works as expected).
 * 3. Open the drawer again, Tab to "Cancel (opened=false)" and press Enter.
 * 4. Expected: focus returns to "Open drawer".
 *    Actual: focus is on `<body>`.
 * 5. For comparison, "Cancel (closeModal)" closes through `closeModal` and
 *    returns focus to "Open drawer".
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
                                        Both buttons close the drawer. Only the
                                        one that uses `closeModal` returns focus
                                        to &quot;Open drawer&quot;.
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
                <FocusReadout />
            </View>
        );
    },
};
