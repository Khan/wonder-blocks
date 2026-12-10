import * as React from "react";
import {StyleSheet, css} from "aphrodite";
import type {Meta, StoryObj} from "@storybook/react-vite";

import {View} from "@khanacademy/wonder-blocks-core";
import {semanticColor, sizing} from "@khanacademy/wonder-blocks-tokens";
import {BodyText} from "@khanacademy/wonder-blocks-typography";
import {CircularSpinner} from "@khanacademy/wonder-blocks-progress-spinner";

import AriaArgTypes from "../wonder-blocks-core/aria.argtypes";
import ComponentInfo from "../components/component-info";
import packageConfig from "../../packages/wonder-blocks-progress-spinner/package.json";

export default {
    title: "Packages / ProgressSpinner / CircularSpinner",
    component: CircularSpinner,
    argTypes: {
        ...AriaArgTypes,
    },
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
            ) as any,
        },
        chromatic: {
            // Disable snapshots for this component because it is covered by StateSheet snapshots
            disableSnapshot: true,
        },
    },
    decorators: [
        (Story: any): React.ReactElement<React.ComponentProps<typeof View>> => (
            <View style={styles.example}>
                <Story />
            </View>
        ),
    ],
} as Meta<typeof CircularSpinner>;

type StoryComponentType = StoryObj<typeof CircularSpinner>;

export const Default: StoryComponentType = {};

export const Sizes: StoryComponentType = () => (
    <table>
        <tbody>
            <tr>
                <th>
                    <BodyText tag="span" weight="bold">
                        xsmall
                    </BodyText>
                </th>
                <th>
                    <BodyText tag="span" weight="bold">
                        small
                    </BodyText>
                </th>
                <th>
                    <BodyText tag="span" weight="bold">
                        medium
                    </BodyText>
                </th>
                <th>
                    <BodyText tag="span" weight="bold">
                        large
                    </BodyText>
                </th>
            </tr>
            <tr>
                <td>
                    <CircularSpinner size={"xsmall"} style={styles.distanced} />
                </td>
                <td>
                    <CircularSpinner size={"small"} style={styles.distanced} />
                </td>
                <td>
                    <CircularSpinner size={"medium"} style={styles.distanced} />
                </td>
                <td>
                    <CircularSpinner size={"large"} style={styles.distanced} />
                </td>
            </tr>
            <tr className={css(styles.darkBackground)}>
                <td>
                    <CircularSpinner
                        light={true}
                        size={"xsmall"}
                        style={styles.distanced}
                    />
                </td>
                <td>
                    <CircularSpinner
                        light={true}
                        size={"small"}
                        style={styles.distanced}
                    />
                </td>
                <td>
                    <CircularSpinner
                        light={true}
                        size={"medium"}
                        style={styles.distanced}
                    />
                </td>
                <td>
                    <CircularSpinner
                        light={true}
                        size={"large"}
                        style={styles.distanced}
                    />
                </td>
            </tr>
        </tbody>
    </table>
);

Sizes.parameters = {
    docs: {
        description: {
            story: `The available sizes for progress spinner are
            \`"xsmall"\`, \`"small"\`, \`"medium"\`, and \`"large"\`.
            This is set with the \`size\` prop. In the Thunderblocks theme,
            \`"medium"\` renders at 36px instead of 48px so that it fits
            inside large buttons.`,
        },
    },
};

export const Light: StoryComponentType = () => <CircularSpinner light={true} />;

Light.globals = {
    backgrounds: {
        value: "neutralStrong",
    },
};

Light.parameters = {
    docs: {
        description: {
            story: `This is a progress spinner with its \`light\`
            prop set to true. This is for use on dark backgrounds.`,
        },
    },
};

export const Inline: StoryComponentType = () => (
    <BodyText>
        Inline inside{" "}
        <CircularSpinner size="xsmall" style={{display: "inline"}} /> some text.
    </BodyText>
);

Inline.parameters = {
    docs: {
        description: {story: `Circular spinners also work inline.`},
    },
    chromatic: {
        // Re-enable snapshots for this story since it shows the spinner in
        // the context of text.
        disableSnapshot: false,
    },
};

export const WithStyle: StoryComponentType = () => {
    const spinnerStyle = {
        border: `solid 5px ${semanticColor.core.border.instructive.default}`,
        borderRadius: "50%",
        backgroundColor: semanticColor.core.background.base.subtle,
    } as const;

    return <CircularSpinner style={spinnerStyle} />;
};

WithStyle.parameters = {
    docs: {
        description: {
            story: `\`<CircularSpinner>\` has \`style\` prop
            that can be used to apply styles to the spinner's container.
            Here, it has been given a style that includes \`border\` that
            is \`solid 5px \${Color.teal}\` as well as a \`borderRadius\`
            of \`50%\`.`,
        },
    },
    chromatic: {
        // Re-enable snapshots for this story since it shows the spinner in
        // the context of custom styles.
        disableSnapshot: false,
    },
};

const styles = StyleSheet.create({
    darkBackground: {
        background: semanticColor.core.background.instructive.strong,
        padding: sizing.size_320,
        width: "100%",
        alignItems: "center",
        justifyContent: "center",
    },
    distanced: {
        margin: sizing.size_240,
    },
    example: {
        alignItems: "center",
        justifyContent: "center",
    },
    row: {
        flexDirection: "row",
        marginBlockEnd: sizing.size_320,
    },
});
