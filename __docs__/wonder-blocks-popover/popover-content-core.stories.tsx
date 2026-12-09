import * as React from "react";
import {StyleSheet} from "aphrodite";

import type {Meta, StoryObj} from "@storybook/react-vite";
import {View} from "@khanacademy/wonder-blocks-core";
import {PhosphorIcon} from "@khanacademy/wonder-blocks-icon";
import {semanticColor, sizing} from "@khanacademy/wonder-blocks-tokens";
import {BodyText} from "@khanacademy/wonder-blocks-typography";

import {PopoverContentCore} from "@khanacademy/wonder-blocks-popover";
import packageConfig from "../../packages/wonder-blocks-popover/package.json";
import ComponentInfo from "../components/component-info";
import {IconMappings} from "../wonder-blocks-icon/phosphor-icon.argtypes";

import popoverContentCoreArgtypes from "./popover-content-core.argtypes";
import {DetailCell} from "@khanacademy/wonder-blocks-cell";

export default {
    title: "Packages / Popover / PopoverContentCore",
    component: PopoverContentCore,
    argTypes: popoverContentCoreArgtypes,
    parameters: {
        docs: {
            subtitle: (
                <ComponentInfo
                    name={packageConfig.name}
                    version={packageConfig.version}
                />
            ),
        },
    },
    decorators: [
        (Story: any): React.ReactElement<React.ComponentProps<typeof View>> => (
            <View style={styles.example}>{Story()}</View>
        ),
    ],
} as Meta<typeof PopoverContentCore>;

const styles = StyleSheet.create({
    example: {
        alignItems: "center",
        justifyContent: "center",
    },
    popoverWithIcon: {
        alignItems: "center",
        flexDirection: "row",
        gap: sizing.size_160,
    },
    popoverWithCell: {
        padding: 0,
    },
    customPopover: {
        maxInlineSize: `calc(${sizing.size_160} * 25)`,
        width: `calc(${sizing.size_160} * 25)`,
        textAlign: "center",
    },
    row: {
        flexDirection: "row",
        justifyContent: "center",
        padding: `${sizing.size_120} 0`,
    },
    action: {
        backgroundColor: semanticColor.core.transparent,
        border: "none",
        color: semanticColor.core.foreground.knockout.default,
        cursor: "pointer",
        margin: sizing.size_120,
        padding: sizing.size_060,
        alignItems: "center",
        justifyContent: "center",
    },
});

type StoryComponentType = StoryObj<typeof PopoverContentCore>;

export const WithIcon: StoryComponentType = {
    args: {
        children: (
            <>
                <PhosphorIcon size="large" icon={IconMappings.article} />
                <View>
                    <BodyText weight="bold" id="custom-popover-title">
                        This is an article
                    </BodyText>
                    <BodyText id="custom-popover-content">
                        With the content
                    </BodyText>
                </View>
            </>
        ),
        closeButtonVisible: true,
        style: styles.popoverWithIcon,
    },
    render: (args) => <PopoverContentCore {...args} />,
};

/**
 * Popovers can also benefit from other Wonder Blocks components. In this
 * example, we are using the `DetailCell` component embedded as part of the
 * popover contents.
 */
export const WithDetailCell: StoryComponentType = {
    args: {
        // use the composed DetailCell component
        children: (
            <DetailCell
                title="Title for article item"
                subtitle1="Subtitle for article item"
                subtitle2="Subtitle for article item"
                leftAccessory={
                    <PhosphorIcon
                        icon={IconMappings.playCircle}
                        size="medium"
                    />
                }
                rightAccessory={<PhosphorIcon icon={IconMappings.caretRight} />}
                onClick={() => {}}
                aria-label="Press to navigate to the article"
            />
        ),
        style: styles.popoverWithCell,
    },
    render: (args) => <PopoverContentCore {...args} />,
};
