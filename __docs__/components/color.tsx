import * as React from "react";
import {StyleSheet} from "aphrodite";

import {StyleType, View} from "@khanacademy/wonder-blocks-core";
import {BodyText} from "@khanacademy/wonder-blocks-typography";
import {
    border,
    color,
    font,
    semanticColor,
    sizing,
} from "@khanacademy/wonder-blocks-tokens";
import {getTokenName, maybeGetCssVariableInfo} from "./tokens-util";
import {CopyButton} from "./copy-button";

type Variant = "primitive" | "semantic" | "compact";

type Props = {
    /**
     * A dictionary of colors to display.
     */
    colors: Record<string, string>;
    /**
     * The type of color group to display.
     */
    variant?: Variant;
    /**
     * The group name to use as a prefix for the color names.
     */
    group: string;
    /**
     * Custom styles for the component.
     */
    style?: StyleType;
    /**
     * The prefix to use for the color value.
     */
    valuePrefix?: string;
    /**
     * Optional function to build the full token path for a color, for groups
     * where the token path doesn't follow the `group.name` structure. When
     * set, the color's key is used as its label.
     */
    getTokenPath?: (name: string) => string;
};

export function ColorGroup({
    colors,
    group,
    style,
    variant = "semantic",
    valuePrefix,
    getTokenPath,
}: Props) {
    return (
        <View style={[styles.group, style]}>
            {Object.entries(colors).map(([name, value]) => (
                <Color
                    key={name}
                    name={
                        getTokenPath ? getTokenPath(name) : group + "." + name
                    }
                    label={getTokenPath ? name : undefined}
                    value={value}
                    variant={variant}
                    valuePrefix={valuePrefix}
                />
            ))}
        </View>
    );
}

type ColorProps = {
    name: string;
    /**
     * The label to show in the compact variant. Defaults to the last segment
     * of the name.
     */
    label?: string;
    value: string;
    variant: Variant;
    valuePrefix?: string;
};

function Color({name, label, value, variant, valuePrefix}: ColorProps) {
    function renderInfo() {
        const rawValue = maybeGetCssVariableInfo(value).value;

        if (variant === "compact") {
            const tokenName = name.toString().split(".");
            return (
                <View style={styles.card}>
                    <BodyText weight="bold" style={styles.capitalized}>
                        {label ?? tokenName.at(tokenName.length - 1)}
                    </BodyText>
                    <BodyText size="small">{name}</BodyText>

                    <BodyText size="xsmall">
                        <em>{getTokenName(color, rawValue) || rawValue}</em>
                    </BodyText>
                </View>
            );
        }

        if (variant === "primitive") {
            return (
                <>
                    <BodyText
                        size="small"
                        style={{
                            fontWeight: font.weight.bold,
                        }}
                    >
                        {name}
                    </BodyText>
                    <BodyText size="xsmall" style={styles.code}>
                        {value}
                    </BodyText>
                </>
            );
        }

        return (
            <View
                style={{
                    paddingInlineEnd: sizing.size_120,
                    paddingBlockEnd: sizing.size_080,
                    paddingBlockStart: sizing.size_040,
                    paddingInlineStart: sizing.size_040,
                }}
            >
                <BodyText
                    size="small"
                    style={{
                        fontWeight: font.weight.bold,
                    }}
                >
                    {name}
                </BodyText>
                <BodyText size="xsmall">
                    <em>{getTokenName(color, rawValue) || rawValue}</em>
                </BodyText>
            </View>
        );
    }

    return (
        <View style={[styles.item, styles[variant + "Item"]]}>
            <View
                style={[
                    styles.thumbnail,
                    styles[variant + "Thumbnail"],
                    styles.pattern,
                ]}
            >
                <View
                    style={{
                        backgroundColor: value,
                        boxShadow: `inset 0 0 1px 0 ${semanticColor.core.border.neutral.subtle}`,
                        // Expand to fill the parent container
                        alignSelf: "stretch",
                        flex: 1,
                    }}
                />
            </View>

            <View style={styles.info}>{renderInfo()}</View>
            <View style={styles.copyButtonContainer}>
                <CopyButton value={`${valuePrefix}${name}`} kind="tertiary" />
            </View>
        </View>
    );
}

type ActionColorGroupProps = {
    /**
     * A dictionary of colors to display.
     */
    category: Record<string, Record<string, string>>;
    /**
     * The group name to use as a prefix for the color names.
     */
    group: string;
    /**
     * Whether to include an example of the color.
     * This is useful for showing how the color looks in a UI context.
     */
    includeExample?: boolean;
    /**
     * The prefix to use for the color value.
     */
    valuePrefix?: string;
    /**
     * Optional function to build the full token path for a color in a state,
     * for groups where the token path doesn't follow the
     * `group.state.name` structure (e.g. `group.name.state`).
     */
    getTokenPath?: (state: string, name: string) => string;
    /**
     * Whether to show a dashed border around each state's group of colors.
     * Defaults to `true`.
     */
    bordered?: boolean;
};

export function ActionColorGroup({
    category,
    group,
    includeExample = true,
    valuePrefix,
    getTokenPath,
    bordered = true,
}: ActionColorGroupProps) {
    return Object.entries(category).map(([state, colorGroup], index) => (
        <View
            style={[styles.actionGroup, bordered && styles.actionGroupBorder]}
            key={index}
        >
            <BodyText weight="bold" style={styles.capitalized}>
                {state}
            </BodyText>
            {includeExample && <Example style={colorGroup} />}
            <ColorGroup
                colors={colorGroup}
                group={group + "." + state}
                variant="compact"
                valuePrefix={valuePrefix}
                getTokenPath={
                    getTokenPath
                        ? (name) => getTokenPath(state, name)
                        : undefined
                }
            />
        </View>
    ));
}

function Example({style}: {style?: any}) {
    return (
        <>
            <View
                style={{
                    marginBlock: sizing.size_080,
                    marginInline: sizing.size_160,
                    padding: sizing.size_160,
                    backgroundColor: style.background,
                    color: style.foreground,
                    // Only show the outline if the group has a border color.
                    outline: style.border
                        ? `4px solid ${style.border}`
                        : undefined,
                    outlineOffset: 3,
                    textAlign: "center",
                }}
            >
                Some Text
            </View>
        </>
    );
}

const itemWidth = 200;
const itemHeight = 120;

const styles = StyleSheet.create({
    group: {
        flexDirection: "row",
        flexWrap: "wrap",
        marginBlock: sizing.size_160,
    },
    actionGroup: {
        margin: sizing.size_040,
        padding: sizing.size_040,
        gap: sizing.size_040,
    },
    actionGroupBorder: {
        border: `1px dashed ${semanticColor.core.border.neutral.subtle}`,
    },
    item: {
        maxInlineSize: itemWidth,
        overflowWrap: "break-word",
    },
    compactItem: {
        marginBlockEnd: sizing.size_080,
        maxInlineSize: "100%",
        width: "100%",

        backgroundColor: semanticColor.core.background.base.subtle,
        border: `1px solid ${semanticColor.core.border.neutral.subtle}`,
        borderRadius: border.radius.radius_040,
    },
    pattern: {
        backgroundImage: `radial-gradient(${semanticColor.core.background.instructive.default} 0.5px, ${semanticColor.core.background.base.subtle} 0.5px)`,
        backgroundSize: `${sizing.size_120} ${sizing.size_120}`,
        boxShadow: `0 0 1px 0 ${semanticColor.core.border.neutral.subtle}`,
    },
    thumbnail: {
        width: itemWidth,
        height: itemHeight,
    },
    primitiveThumbnail: {
        width: 160,
        height: sizing.size_640,
    },
    compactThumbnail: {
        justifyContent: "space-between",
        width: "100%",
        height: sizing.size_640,
    },
    info: {
        paddingInlineEnd: sizing.size_160,
    },
    card: {
        paddingInline: sizing.size_080,
    },
    code: {
        alignSelf: "flex-start",
        color: semanticColor.core.foreground.neutral.strong,
        display: "inline-flex",
        backgroundColor: semanticColor.core.background.base.subtle,
        border: `1px solid ${semanticColor.core.border.neutral.subtle}`,
        padding: sizing.size_020,
        borderRadius: border.radius.radius_040,
    },
    capitalized: {
        textTransform: "capitalize",
    },
    copyButtonContainer: {
        position: "absolute",
        insetBlockEnd: sizing.size_040,
        insetInlineEnd: sizing.size_040,
    },
});
