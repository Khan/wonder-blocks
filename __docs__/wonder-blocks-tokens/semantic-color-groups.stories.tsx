import * as React from "react";
import {StyleSheet} from "aphrodite";
import {semanticColor, sizing} from "@khanacademy/wonder-blocks-tokens";
import {ActionColorGroup, ColorGroup} from "../components/color";
import {GraphicsPaletteGrid} from "../components/graphics-palette-grid";
import {PropsFor, View} from "@khanacademy/wonder-blocks-core";
import {BodyText, Heading} from "@khanacademy/wonder-blocks-typography";

export default {
    title: "Packages/Tokens/Semantic Colors/Groups",
    parameters: {
        chromatic: {
            disableSnapshot: true,
        },
    },
    tags: ["!dev", "!autodocs", "!manifest"],
};

const valuePrefix = "semanticColor.";

const ColorGroupStory = ({
    category,
    group,
    includeExample = false,
}: PropsFor<typeof ActionColorGroup>) => {
    return (
        <View style={styles.gridCompact}>
            <ActionColorGroup
                category={category}
                group={group}
                includeExample={includeExample}
                valuePrefix={valuePrefix}
            />
        </View>
    );
};

export const CoreBorder = () => {
    return (
        <ColorGroupStory
            category={semanticColor.core.border}
            group="core.border"
        />
    );
};

export const CoreBackground = () => {
    return (
        <ColorGroupStory
            category={semanticColor.core.background}
            group="core.background"
        />
    );
};

export const CoreForeground = () => {
    return (
        <ColorGroupStory
            category={semanticColor.core.foreground}
            group="core.foreground"
        />
    );
};

export const CoreShadow = () => {
    return (
        <ColorGroupStory
            category={{
                transparent: {
                    low: semanticColor.core.shadow.transparent.low,
                    mid: semanticColor.core.shadow.transparent.mid,
                    high: semanticColor.core.shadow.transparent.high,
                },
                "transparent.color":
                    semanticColor.core.shadow.transparent.color,
                "chonky.instructive":
                    semanticColor.core.shadow.chonky.instructive,
                "chonky.neutral": semanticColor.core.shadow.chonky.neutral,
            }}
            group="core.shadow"
        />
    );
};

export const FeedbackInfo = () => {
    return (
        <ColorGroupStory
            category={semanticColor.feedback.info}
            group="feedback.info"
        />
    );
};

export const FeedbackSuccess = () => {
    return (
        <ColorGroupStory
            category={semanticColor.feedback.success}
            group="feedback.success"
        />
    );
};

export const FeedbackWarning = () => {
    return (
        <ColorGroupStory
            category={semanticColor.feedback.warning}
            group="feedback.warning"
        />
    );
};

export const FeedbackCritical = () => {
    return (
        <ColorGroupStory
            category={semanticColor.feedback.critical}
            group="feedback.critical"
        />
    );
};

export const FeedbackNeutral = () => {
    return (
        <ColorGroupStory
            category={semanticColor.feedback.neutral}
            group="feedback.neutral"
        />
    );
};

export const Focus = () => {
    return (
        <ColorGroup
            colors={semanticColor.focus}
            group="focus"
            valuePrefix={valuePrefix}
        />
    );
};

export const Input = {
    render: () => {
        return (
            <ColorGroupStory
                category={semanticColor.input}
                group="input"
                includeExample={true}
            />
        );
    },
    parameters: {
        a11y: {
            config: {
                rules: [
                    {
                        // Disabled state intentionally doesn't meet color contrast requirements. This is the intended design.
                        id: "color-contrast",
                        enabled: false,
                    },
                ],
            },
        },
    },
};

export const LearningMath = () => {
    return (
        <ColorGroup
            colors={semanticColor.learning.math.foreground}
            group="learning.math.foreground"
        />
    );
};

export const LearningBorder = () => {
    return (
        <View style={styles.groupOfColorGroupStory}>
            <ColorGroupStory
                category={{
                    gems: semanticColor.learning.border.gems,
                    streaks: semanticColor.learning.border.streaks,
                    due: semanticColor.learning.border.due,
                }}
                group="learning.border"
            />
        </View>
    );
};

export const LearningBackground = () => {
    return (
        <View style={styles.groupOfColorGroupStory}>
            <ColorGroupStory
                category={{
                    gems: semanticColor.learning.background.gems,
                    streaks: semanticColor.learning.background.streaks,
                    due: semanticColor.learning.background.due,
                }}
                group="learning.background"
            />
            <Heading size="medium">Progress</Heading>
            <ColorGroupStory
                category={semanticColor.learning.background.progress}
                group="learning.background.progress"
            />
        </View>
    );
};

export const LearningForeground = () => {
    return (
        <View style={styles.groupOfColorGroupStory}>
            <ColorGroupStory
                category={{
                    gems: semanticColor.learning.foreground.gems,
                    streaks: semanticColor.learning.foreground.streaks,
                    due: semanticColor.learning.foreground.due,
                }}
                group="learning.foreground"
            />
            <Heading size="medium">Progress</Heading>
            <ColorGroupStory
                category={semanticColor.learning.foreground.progress}
                group="learning.foreground.progress"
            />
        </View>
    );
};

export const LearningShadow = () => {
    return (
        <ColorGroupStory
            category={semanticColor.learning.shadow.progress}
            group="learning.shadow.progress"
        />
    );
};

export const LearningEmbeddedContent = () => {
    return (
        <ColorGroupStory
            category={semanticColor.learning.embeddedContent}
            group="learning.embeddedContent"
        />
    );
};

export const Khanmigo = () => {
    return (
        <ColorGroup
            colors={semanticColor.khanmigo}
            group="khanmigo"
            valuePrefix={valuePrefix}
        />
    );
};

export const Mastery = () => {
    return (
        <ColorGroup
            colors={semanticColor.mastery}
            group="mastery"
            valuePrefix={valuePrefix}
        />
    );
};

/**
 * A preview of all the heatmap mastery bands next to each other, so the
 * gradient between them can be seen. Each band uses its background and
 * foreground colors together.
 */
export const DataVisualizationHeatmapMasteryPreview = () => {
    const {background, foreground} =
        semanticColor.dataVisualization.heatmap.mastery;

    return (
        <View style={styles.heatmapPreview}>
            {Object.keys(background).map((band) => (
                <View
                    key={band}
                    style={[
                        styles.heatmapPreviewBand,
                        {
                            backgroundColor:
                                background[band as keyof typeof background],
                            color: foreground[band as keyof typeof foreground],
                        },
                    ]}
                >
                    {/* e.g. "band_010" -> "10%" */}
                    <BodyText tag="span" size="small" style={styles.inherit}>
                        {`${parseInt(band.replace("band_", ""), 10)}%`}
                    </BodyText>
                </View>
            ))}
        </View>
    );
};

export const DataVisualizationHeatmapMastery = () => {
    const {background, foreground} =
        semanticColor.dataVisualization.heatmap.mastery;
    // Group the tokens by band so that the background and foreground colors
    // of each band are shown (and previewed) together.
    const bands = Object.fromEntries(
        Object.keys(background).map((band) => [
            band,
            {
                background: background[band as keyof typeof background],
                foreground: foreground[band as keyof typeof foreground],
            },
        ]),
    );

    return (
        <View style={[styles.gridCompact, styles.heatmapGrid]}>
            <ActionColorGroup
                bordered={false}
                category={bands}
                group="dataVisualization.heatmap.mastery"
                includeExample={true}
                valuePrefix={valuePrefix}
                getTokenPath={(band, name) =>
                    `dataVisualization.heatmap.mastery.${name}.${band}`
                }
            />
        </View>
    );
};

export const GraphicsCharactersFlesh = () => {
    return (
        <View style={styles.groupOfColorGroupStory}>
            {Object.entries(semanticColor.graphics.characters.flesh).map(
                ([colorName, colorGroup]) => (
                    <React.Fragment key={colorName}>
                        <Heading
                            size="medium"
                            style={styles.capitalized}
                            tag="h5"
                        >
                            Characters Flesh {colorName}
                        </Heading>
                        <ColorGroupStory
                            category={colorGroup}
                            group={`graphics.characters.flesh.${colorName}`}
                        />
                    </React.Fragment>
                ),
            )}
        </View>
    );
};

export const GraphicsGems = () => {
    return (
        <ColorGroupStory
            category={semanticColor.graphics.gems}
            group="graphics.gems"
        />
    );
};

export const GraphicsStreaks = () => {
    return (
        <ColorGroupStory
            category={semanticColor.graphics.streaks}
            group="graphics.streaks"
        />
    );
};

export const GraphicsProgress = () => {
    return (
        <View style={styles.groupOfColorGroupStory}>
            {Object.entries(semanticColor.graphics.progress).map(
                ([state, colorGroup]) => (
                    <React.Fragment key={state}>
                        <Heading size="medium" style={styles.capitalized}>
                            {state}
                        </Heading>
                        <ColorGroupStory
                            category={colorGroup}
                            group={`graphics.progress.${state}`}
                        />
                    </React.Fragment>
                ),
            )}
        </View>
    );
};

export const GraphicsRole = () => {
    return (
        <ColorGroupStory
            category={{
                "all.current": semanticColor.graphics.role.all.current,
                administrator: semanticColor.graphics.role.administrator,
                learner: semanticColor.graphics.role.learner,
                parent: semanticColor.graphics.role.parent,
                teacher: semanticColor.graphics.role.teacher,
            }}
            group="graphics.role"
        />
    );
};

export const GraphicsNeutral = () => {
    return (
        <ColorGroupStory
            category={semanticColor.graphics.neutral}
            group="graphics.neutral"
        />
    );
};

export const GraphicsExternalBrands = () => {
    return (
        <ColorGroupStory
            category={semanticColor.graphics.externalBrands}
            group="graphics.externalBrands"
        />
    );
};

export const GraphicsPalette = () => {
    return <GraphicsPaletteGrid />;
};

const styles = StyleSheet.create({
    groupOfColorGroupStory: {
        gap: sizing.size_080,
    },
    capitalized: {
        textTransform: "capitalize",
    },
    grid: {
        display: "grid",
        gridTemplateColumns: "repeat(2, minmax(100px, auto))",
    },
    gridSmall: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, 160px)",
    },
    gridCompact: {
        display: "grid",
        // Always lay out 3 equal-width columns so items stay the same size
        // regardless of how many are in the group (e.g. a group with 2 items
        // matches the size of a group with 3).
        gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
    },

    heatmapGrid: {
        gap: sizing.size_160,
    },
    heatmapPreview: {
        flexDirection: "row",
    },
    heatmapPreviewBand: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        minBlockSize: sizing.size_640,
    },
    inherit: {
        color: "inherit",
    },

    banner: {
        marginBlockEnd: sizing.size_320,
    },
});
