import * as React from "react";
import {StyleSheet} from "aphrodite";
import type {Meta, StoryObj} from "@storybook/react-vite";

import Button, {ActivityButton} from "@khanacademy/wonder-blocks-button";
import {View} from "@khanacademy/wonder-blocks-core";
import {semanticColor, sizing} from "@khanacademy/wonder-blocks-tokens";
import {BodyText, Heading} from "@khanacademy/wonder-blocks-typography";

import {ModalLauncher, FlexibleDialog} from "@khanacademy/wonder-blocks-modal";
import packageConfig from "../../packages/wonder-blocks-modal/package.json";

import ComponentInfo from "../components/component-info";
import FlexibleDialogArgTypes from "./flexible-dialog.argtypes";
import {modalPositionerStyle} from "./modal-story-utils";
import {allModes} from "../../.storybook/modes";

import celebrationPattern from "../../static/celebration_bg-pattern.svg";
import celebrationChest from "../../static/celebration-chest.svg";
import {longText, reallyLongText} from "../components/text-for-testing";

export default {
    title: "Packages / Modal / FlexibleDialog",
    component: FlexibleDialog,
    decorators: [
        (Story): React.ReactElement<React.ComponentProps<typeof View>> => (
            <View style={styles.example}>
                <Story />
            </View>
        ),
    ],
    parameters: {
        docs: {
            description: {
                component: null,
            },
            source: {
                // See https://github.com/storybookjs/storybook/issues/12596
                excludeDecorators: true,
            },
            subtitle: (
                <ComponentInfo
                    name={packageConfig.name}
                    version={packageConfig.version}
                />
            ),
        },
        chromatic: {
            modes: {
                small: allModes.small,
                large: allModes.large,
                thunderblocks: allModes.themeThunderBlocks,
            },
        },
    },
    argTypes: FlexibleDialogArgTypes,
} as Meta<typeof FlexibleDialog>;

type StoryComponentType = StoryObj<typeof FlexibleDialog>;

export const Default: StoryComponentType = {
    render: (args) => (
        <View style={styles.previewSizer}>
            <View style={styles.modalPositioner}>
                <FlexibleDialog {...args} />
            </View>
        </View>
    ),
    args: {
        title: <Heading id="main-heading">Some title</Heading>,
        content: (
            <>
                <BodyText>{reallyLongText}</BodyText>
            </>
        ),
    },
};

/**
 * A FlexibleDialog with a full-bleed background pattern and custom contents.
 *
 * Avoid a CSS background image behind text: in dark mode the image stays the
 * same while the text color inverts, which can make the text illegible.
 * Instead, paint the panel with a semantic background color and layer the
 * background pattern on top with a CSS `mask-image` filled with a semantic
 * color token, so both the background color and the pattern adapt across
 * themes. See the
 * [Dark Mode best practices](./?path=/docs/best-practices-dark-mode--docs) for
 * more details.
 */
const modalBgStyle = {
    position: "relative",
    overflow: "hidden",
    backgroundColor: semanticColor.graphics.gems.background.default,
} as const;

export const WithBackgroundImage: StoryComponentType = {
    render: () => (
        <View style={styles.previewSizer}>
            <View style={styles.modalPositioner}>
                <FlexibleDialog
                    title={
                        <Heading
                            size="xlarge"
                            weight="bold"
                            id="gem-challenge-completed-modal-heading"
                            tag="h2"
                        >
                            Congrats Rainier McCheddarton!
                        </Heading>
                    }
                    styles={{
                        panel: modalBgStyle,
                    }}
                    content={({title}) => (
                        <>
                            <View
                                style={styles.celebrationPattern}
                                tag="span"
                                aria-hidden={true}
                            />
                            <View style={styles.centered}>
                                <img
                                    src={celebrationChest}
                                    style={{maxInlineSize: "240px"}}
                                    alt=""
                                />
                                {title}
                                <Heading
                                    size="large"
                                    weight="bold"
                                    style={{
                                        marginBlock: sizing.size_240,
                                        textAlign: "center",
                                    }}
                                >
                                    Your class, Advanced Calculus, reached 1500
                                    of 1500 gems
                                </Heading>
                                <ActivityButton
                                    kind="primary"
                                    styles={{
                                        root: {
                                            marginBlockStart: 20,
                                            alignSelf: "center",
                                        },
                                    }}
                                    onClick={() => {}}
                                >
                                    Continue
                                </ActivityButton>
                            </View>
                        </>
                    )}
                />
            </View>
        </View>
    ),
};

/**
 *
 * A FlexibleDialog can have zeroed out padding.
 */
// TODO (WB-2080): Use media query tokens here and in ModalContent
const small = "@media (max-width: 767px)" as any;
export const WithNoPadding: StoryComponentType = {
    render: () => (
        <View style={styles.previewSizer}>
            <View style={styles.modalPositioner}>
                <FlexibleDialog
                    styles={{
                        content: {
                            padding: 0,
                            maxWidth: "90%",
                            [small]: {
                                paddingInline: 0,
                            },
                        },
                    }}
                    title="Dogz are the best"
                    content={
                        <View>
                            <BodyText>{longText}</BodyText>
                            <BodyText>{longText}</BodyText>
                            <BodyText>{longText}</BodyText>
                        </View>
                    }
                />
            </View>
        </View>
    ),
};

/**
 *
 * A FlexibleDialog can have a movable title via the
  `content` and its `title` render prop, so it doesn't have to be the first
  element. It will also label the dialog as its accessible name.
 */
export const WithTitleRenderProp: StoryComponentType = {
    render: () => (
        <View style={styles.previewSizer}>
            <View style={styles.modalPositioner}>
                <FlexibleDialog
                    title={<Heading tag="h2">Hey, Bagley!</Heading>}
                    content={({title}) => (
                        <View>
                            <img src={celebrationChest} alt="" />
                            {title}
                            <Heading
                                size="large"
                                weight="bold"
                                tag="h3"
                                style={{
                                    marginBlock: sizing.size_240,
                                    textAlign: "center",
                                }}
                            >
                                Your class, Advanced Calculus, reached 1500 of
                                1500 gems
                            </Heading>
                        </View>
                    )}
                />
            </View>
        </View>
    ),
};

/**
 *
 * A FlexibleDialog can have an aria-label as its accessible name.
 */
export const WithAriaLabel: StoryComponentType = {
    render: () => (
        <View style={styles.previewSizer}>
            <View style={styles.modalPositioner}>
                <FlexibleDialog
                    aria-label="Catz are the best"
                    content={
                        <View>
                            <BodyText>This is some text</BodyText>
                        </View>
                    }
                />
            </View>
        </View>
    ),
};

/**
 *
 * A FlexibleDialog can derive its accessible name from aria-labelledby.
 */
export const WithAriaLabelledby: StoryComponentType = {
    render: () => (
        <View style={styles.previewSizer}>
            <View style={styles.modalPositioner}>
                <FlexibleDialog
                    aria-labelledby="main-heading"
                    title={
                        <Heading id="main-heading">Dogz are the best</Heading>
                    }
                    content={
                        <View>
                            <BodyText>This is some text</BodyText>
                        </View>
                    }
                />
            </View>
        </View>
    ),
};

/**
 *
 * A FlexibleDialog can have custom styles via the
  `style` prop. Here, the modal has a `maxWidth: 1000` and
  `color: Color.blue` in its custom styles.
 */
export const WithStyle: StoryComponentType = {
    render: () => (
        <View style={styles.previewSizer}>
            <View style={styles.modalPositioner}>
                <FlexibleDialog
                    title={<Heading>Hello, world!</Heading>}
                    content={
                        <>
                            <BodyText>{reallyLongText}</BodyText>
                        </>
                    }
                    styles={{
                        root: {
                            color: semanticColor.status.notice.foreground,
                            maxWidth: 1000,
                        },
                        panel: {
                            backgroundColor:
                                semanticColor.status.notice.background,
                        },
                    }}
                />
            </View>
        </View>
    ),
};

/**
 *
 * A FlexibleDialog will adjust with long contents, instead of fixing its height.
 */
export const WithLongContents: StoryComponentType = {
    render: () => (
        <View style={styles.previewSizer}>
            <View style={styles.modalPositioner}>
                <FlexibleDialog
                    title={<Heading>Hello, world!</Heading>}
                    content={
                        <>
                            <BodyText>{reallyLongText}</BodyText>
                            <BodyText>{reallyLongText}</BodyText>
                            <BodyText>{reallyLongText}</BodyText>
                            <BodyText>{reallyLongText}</BodyText>
                            <BodyText>{reallyLongText}</BodyText>
                            <BodyText>{reallyLongText}</BodyText>
                            <BodyText>{reallyLongText}</BodyText>
                            <BodyText>{reallyLongText}</BodyText>
                            <BodyText style={{display: "flex"}}>
                                <Button
                                    style={{
                                        marginInlineStart: "auto",
                                        marginBlockStart: sizing.size_100,
                                    }}
                                >
                                    A button
                                </Button>
                            </BodyText>
                        </>
                    }
                />
            </View>
        </View>
    ),
};

/**
 *
 * A modal can be launched using a launcher. Here,
   the launcher is a `<Button>` element whose `onClick` function
   opens the modal. The modal passed into the `modal` prop of
   the `<ModalLauncher>` element is a `<FlexibleDialog>`.
   To turn an element into a launcher, wrap the element in a
   `<ModalLauncher>` element.
 */
export const WithLauncher: StoryComponentType = () => {
    type MyModalProps = {
        closeModal: () => void;
    };

    const MyModal = ({closeModal}: MyModalProps): React.ReactElement => (
        <FlexibleDialog
            title={<Heading>Single-line title</Heading>}
            content={
                <>
                    <BodyText>{reallyLongText}</BodyText>
                    <View style={styles.launcherButton}>
                        <Button onClick={closeModal}>Close</Button>
                    </View>
                </>
            }
        />
    );

    return (
        <ModalLauncher modal={MyModal}>
            {({openModal}) => (
                <Button onClick={openModal}>Click me to open the modal</Button>
            )}
        </ModalLauncher>
    );
};

WithLauncher.parameters = {
    chromatic: {
        // Don't take screenshots of this story since it would only show a
        // button and not the actual modal.
        disableSnapshot: true,
    },
};

/**
 * A FlexibleDialog can be positioned full-screen by overriding the root styles.
 * This creates a clean, full-viewport experience.
 */
export const WithFullScreenStyling: StoryComponentType = () => {
    type MyModalProps = {
        closeModal: () => void;
    };

    const FullScreenModal = ({
        closeModal,
    }: MyModalProps): React.ReactElement => (
        <FlexibleDialog
            title={
                <Heading
                    size="xxlarge"
                    style={{
                        marginBlockEnd: sizing.size_320,
                    }}
                >
                    Full-Screen Dialog
                </Heading>
            }
            styles={{
                root: {
                    // Make the dialog take up the full viewport
                    width: "100vw",
                    maxWidth: "none",
                    maxHeight: "none",
                    height: "100%",
                    minBlockSize: "100vh",
                    margin: 0,
                },
            }}
            content={({title}) => (
                <View style={styles.fullScreenContent}>
                    {title}
                    <BodyText
                        style={{
                            color: semanticColor.core.foreground.neutral
                                .default,
                            marginBlockEnd: sizing.size_480,
                        }}
                    >
                        This FlexibleDialog demonstrates full-screen
                        positioning. The dialog takes up the entire viewport
                        with clean styling using Wonder Blocks tokens.
                    </BodyText>
                    <View style={styles.fullScreenActions}>
                        <Button
                            kind="primary"
                            size="large"
                            onClick={closeModal}
                        >
                            Continue
                        </Button>
                    </View>
                </View>
            )}
        />
    );

    return (
        <ModalLauncher modal={FullScreenModal}>
            {({openModal}) => (
                <Button onClick={openModal}>Open Full-Screen Dialog</Button>
            )}
        </ModalLauncher>
    );
};

WithFullScreenStyling.parameters = {
    chromatic: {
        // Don't take screenshots of this story since it would only show a
        // button and not the actual modal.
        disableSnapshot: true,
    },
};

/**
 * A FlexibleDialog can have custom close button positioning through the styles prop.
 * This example shows positioning the close button in a novel location.
 */
export const WithCustomCloseButtonPositioning: StoryComponentType = {
    render: () => (
        <View style={styles.previewSizer}>
            <View style={styles.modalPositioner}>
                <FlexibleDialog
                    title={
                        <Heading size="large">
                            Custom Close Button Positioning
                        </Heading>
                    }
                    styles={{
                        closeButton: {
                            // Position close button at bottom left instead of top right
                            position: "absolute",
                            insetBlockEnd: sizing.size_240,
                            insetInlineStart: sizing.size_240,
                            insetBlockStart: "auto",
                            insetInlineEnd: "auto",
                        },
                    }}
                    content={
                        <View>
                            <BodyText>
                                This FlexibleDialog demonstrates custom close
                                button positioning. Instead of the traditional
                                top-right corner, the close button has been
                                moved to the bottom-left corner.
                            </BodyText>

                            <View style={styles.row}>
                                <Button kind="primary">Save Changes</Button>
                                <Button kind="secondary">Cancel</Button>
                            </View>
                        </View>
                    }
                />
            </View>
        </View>
    ),
};

WithCustomCloseButtonPositioning.parameters = {
    chromatic: {
        // Skip a snapshot as this is for docs purposes
        disableSnapshot: true,
    },
};

const styles = StyleSheet.create({
    example: {
        alignItems: "center",
        justifyContent: "center",
    },
    modalPositioner: modalPositionerStyle,
    centered: {
        alignItems: "center",
        justifyContent: "center",
        padding: 0,
        textAlign: "center",
    },
    celebrationPattern: {
        position: "absolute",
        insetBlockStart: 0,
        insetBlockEnd: 0,
        insetInlineStart: 0,
        insetInlineEnd: 0,
        backgroundColor: semanticColor.graphics.gems.background.subtle,
        maskImage: `url(${celebrationPattern})`,
        maskPosition: "center",
        maskRepeat: "no-repeat",
        maskSize: "cover",
        zIndex: -1,
    },
    previewSizer: {
        minBlockSize: "calc(100vh - 1.6rem)",
        width: "100%",
    },
    row: {
        flexDirection: "row",
        justifyContent: "flex-end",
        gap: sizing.size_160,
    },
    footer: {
        alignItems: "center",
        flexDirection: "row",
        justifyContent: "space-between",
        width: "100%",
    },
    launcherButton: {
        marginBlockStart: "auto",
    },
    fullScreenContent: {
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: "100%",
        textAlign: "center",
        minBlockSize: "100vh",
        minInlineSize: "unset",
    },
    fullScreenActions: {
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: sizing.size_160,
    },
});
