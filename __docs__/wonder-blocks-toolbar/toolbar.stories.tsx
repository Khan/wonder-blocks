import * as React from "react";
import {StyleSheet} from "aphrodite";
import type {Meta, StoryObj} from "@storybook/react-vite";

import {View} from "@khanacademy/wonder-blocks-core";
import {semanticColor, sizing} from "@khanacademy/wonder-blocks-tokens";

import Toolbar from "@khanacademy/wonder-blocks-toolbar";
import packageConfig from "../../packages/wonder-blocks-toolbar/package.json";

import ComponentInfo from "../components/component-info";
import ToolbarArgtypes, {
    leftContentMappings,
    rightContentMappings,
} from "./toolbar.argtypes";
import {allModes} from "../../.storybook/modes";

type StoryComponentType = StoryObj<typeof Toolbar>;

export default {
    title: "Packages / Toolbar",
    component: Toolbar,
    argTypes: ToolbarArgtypes,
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
            // Disable snapshots because it is covered by testing snapshots
            disableSnapshot: true,
        },
    },
    decorators: [
        (Story: any): React.ReactElement<React.ComponentProps<typeof View>> => (
            <View style={styles.example}>{Story()}</View>
        ),
    ],
} as Meta<typeof Toolbar>;

const styles = StyleSheet.create({
    example: {
        padding: sizing.size_240,
        alignItems: "center",
        justifyContent: "center",
    },
});

/**
 * Default example (interactive).
 *
 * A toolbar with left and right content.
 */
export const Default: StoryComponentType = {
    args: {
        title: "Counting with small numbers",
        leftContent: leftContentMappings.dismissButton,
        rightContent: rightContentMappings.nextVideoButton,
    },
};

/**
 * Small toolbar with multiple left side buttons.
 */
export const Small: StoryComponentType = {
    args: {
        size: "small",
        leftContent: leftContentMappings.multipleContent,
        rightContent: rightContentMappings.tertiaryButton,
    },
};

Small.parameters = {
    docs: {
        description: {
            story:
                "A small toolbar with content on both sides.\n\n" +
                "**Note:** The `IconButton`s are nudged to the left by 1px to match designs.",
        },
    },
};

/**
 * Toolbar with left icon button and right primary button.
 */
export const Medium: StoryComponentType = {
    args: {
        leftContent: leftContentMappings.hintButton,
        rightContent: rightContentMappings.primaryButton,
    },
};

Medium.parameters = {
    docs: {
        description: {
            story:
                "A toolbar with content on both sides. Note that for this example, we are using the default size (`medium`).\n\n" +
                "**Note:** The `IconButton` is nudged to the left by 6px to match designs.",
        },
    },
};

/**
 * Toolbar with title.
 */
export const WithTitle: StoryComponentType = {
    args: {
        leftContent: leftContentMappings.dismissButton,
        title: "Counting with small numbers",
    },
};

WithTitle.parameters = {
    docs: {
        description: {
            story:
                "A toolbar that shows how we can combine a title and a dismiss button on the left side.\n\n" +
                "**Note:** The `IconButton` is nudged to the left by 6px to match designs.",
        },
    },
};

/**
 * Toolbar with multiple elements on the right.
 */
export const WithMultipleElements: StoryComponentType = {
    args: {
        rightContent: rightContentMappings.multipleContent,
    },
};

WithMultipleElements.parameters = {
    docs: {
        description: {
            story: "This toolbar includes multiple elements on the right.",
        },
    },
};

/**
 * Header overflow text.
 */
export const HeaderOverflowText: StoryComponentType = {
    args: {
        leftContent: leftContentMappings.dismissButton,
        subtitle: "1 of 14 questions answered",
        title: "Patterns of migration and communal bird-feeding given the serious situation of things that will make this string long and obnoxious",
        rightContent: rightContentMappings.link,
    },
};

HeaderOverflowText.parameters = {
    docs: {
        description: {
            story:
                "This example illustrates how the toolbar can work in situations where we include multiple lines of text.\n\n" +
                "**Note:** The `IconButton` is nudged to the left by 6px to match designs.",
        },
    },
};

/**
 * Flexible toolbars.
 */
export const Responsive: StoryComponentType = {
    args: {
        leftContent: leftContentMappings.hintButton,
        rightContent: rightContentMappings.responsive,
    },
};

Responsive.parameters = {
    docs: {
        description: {
            story: "Sometimes there will be cases where we want to fill the content of one of the sides of the toolbar. This example demonstrates how toolbars can be used flexibly without breaking your layouts.",
        },
    },
    chromatic: {
        // Test responsiveness of the toolbar.
        modes: {
            small: allModes.small,
            medium: allModes.medium,
            large: allModes.large,
        },
        disableSnapshot: false,
    },
};

/**
 * Inverted dark-color scheme
 */
export const Dark: StoryComponentType = {
    args: {
        color: "dark",
        title: "Title",
        leftContent: leftContentMappings.lightButton,
        rightContent: rightContentMappings.lightButton,
    },
};

Dark.globals = {
    backgrounds: {
        value: "neutralStrong",
    },
};

Dark.parameters = {
    docs: {
        description: {
            story:
                "A toolbar can be also used in a dark color scheme.\n\n" +
                "**Note:** Notice that there's a white hairline in this case, and that the background is transparent (to allow the Dark Blue or illustrated background to come through).",
        },
    },
};

/**
 * Sometimes we need to have a custom toolbar to include a custom component or a
 * more complex layout in the center of the toolbar. This can be achieved by
 * passing a React node to the `title` prop.
 *
 * **NOTE:** This approach should be used with caution, as it may break the
 * layout of the toolbar.
 */
export const CustomToolbar: StoryComponentType = {
    args: {
        leftContent: leftContentMappings.exitWithTitle,
        rightContent: rightContentMappings.primaryButton,
        title: (
            <View
                style={{
                    width: 300,
                    maxInlineSize: "100%",
                    height: sizing.size_080,
                    background: semanticColor.mastery.primary,
                }}
            />
        ),
    },
};
