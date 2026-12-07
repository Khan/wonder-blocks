/* eslint-disable max-lines */
// This import is valid as this is the only place in the codebase where we
// should import/reference primitive colors.
/* eslint-disable import/no-deprecated */
import {color} from "../../tokens/color";
// NOTE: This import is only to provide backwards compatibility with some
// colors that don't exist in the OG primitives.
import {
    graphicsPalette,
    color as thunderBlocksColor,
} from "./internal/primitive-color-thunderblocks";

const transparent = "transparent";

const transparentShadowColor = color.offBlack16;

const core = {
    transparent,
    border: {
        instructive: {
            subtle: color.fadedBlue,
            default: color.blue,
            strong: color.activeBlue,
        },
        neutral: {
            subtle: color.fadedOffBlack16,
            default: color.fadedOffBlack50,
            strong: color.fadedOffBlack72,
        },
        critical: {
            subtle: color.fadedRed24,
            default: color.red,
            strong: color.activeRed,
        },
        success: {
            subtle: color.fadedGreen24,
            default: color.green,
            strong: color.activeGreen,
        },
        warning: {
            subtle: color.fadedGold24,
            default: color.gold,
            strong: color.activeGold,
        },
        disabled: {
            subtle: transparent,
            default: color.fadedOffBlack16,
            strong: color.fadedOffBlack32,
        },
        knockout: {
            default: color.white,
        },
    },
    background: {
        base: {
            subtle: color.offWhite,
            default: color.white,
            strong: color.darkBlue,
        },
        instructive: {
            subtle: color.fadedBlue8,
            default: color.blue,
            strong: color.activeBlue,
        },
        neutral: {
            subtle: color.fadedOffBlack8,
            default: color.fadedOffBlack72,
            strong: color.offBlack,
        },
        critical: {
            subtle: color.fadedRed8,
            default: color.red,
            strong: color.activeRed,
        },
        success: {
            subtle: color.fadedGreen8,
            default: color.green,
            strong: color.activeGreen,
        },
        warning: {
            subtle: color.fadedGold8,
            default: color.gold,
            strong: color.activeGold,
        },
        disabled: {
            subtle: transparent,
            default: color.fadedOffBlack8,
            strong: color.fadedOffBlack16,
        },
        overlay: {
            default: color.offBlack50,
        },
    },

    /**
     * Used for text and icons.
     */
    foreground: {
        instructive: {
            subtle: color.fadedBlue,
            default: color.blue,
            strong: color.activeBlue,
        },
        neutral: {
            subtle: color.fadedOffBlack64,
            default: color.fadedOffBlack72,
            strong: color.offBlack,
        },
        critical: {
            subtle: color.fadedRed,
            default: color.red,
            strong: color.activeRed,
        },
        success: {
            subtle: color.fadedGreen24,
            default: color.green,
            strong: color.activeGreen,
        },
        warning: {
            subtle: color.fadedGold24,
            default: color.gold,
            strong: color.activeGold,
        },
        disabled: {
            subtle: color.fadedOffBlack16,
            default: color.fadedOffBlack32,
            strong: color.fadedOffBlack50,
        },
        knockout: {
            default: color.white,
        },
    },
    shadow: {
        transparent: {
            low: transparentShadowColor,
            mid: transparentShadowColor,
            high: transparentShadowColor,
            color: {
                subtle: color.blue_alpha20,
                strong: color.offBlack16,
            },
        },
        chonky: {
            instructive: {
                subtle: color.fadedBlue,
                default: color.activeBlue,
            },
            neutral: {
                subtle: color.fadedOffBlack32,
                default: color.fadedOffBlack50,
                strong: color.offBlack,
            },
            disabled: {
                subtle: transparent,
                default: color.fadedOffBlack32,
            },
        },
    },
};

const sharedFeedbackStrongTokens = {
    background: core.background.neutral.strong,
    border: core.border.neutral.strong,
    text: core.foreground.knockout.default,
};

/**
 * Graphics tokens are used for illustrative and decorative elements such as
 * character art, gems, streaks, progress indicators, role badges, and
 * external brand colors.
 */
const graphics = {
    characters: {
        flesh: {
            blue: {
                background: {
                    subtle: graphicsPalette.blue_40,
                    default: graphicsPalette.blue_30,
                    strong: graphicsPalette.blue_20,
                },
                border: {
                    subtle: graphicsPalette.blue_40,
                    default: graphicsPalette.blue_20,
                    strong: graphicsPalette.blue_10,
                },
            },
            cyan: {
                background: {
                    subtle: graphicsPalette.cyan_40,
                    default: graphicsPalette.cyan_30,
                    strong: graphicsPalette.cyan_20,
                },
                border: {
                    subtle: graphicsPalette.cyan_40,
                    default: graphicsPalette.cyan_20,
                    strong: graphicsPalette.cyan_10,
                },
            },
            green: {
                background: {
                    subtle: graphicsPalette.green_40,
                    default: graphicsPalette.green_30,
                    strong: graphicsPalette.green_20,
                },
                border: {
                    subtle: graphicsPalette.green_40,
                    default: graphicsPalette.green_20,
                    strong: graphicsPalette.green_10,
                },
            },
            magenta: {
                background: {
                    subtle: graphicsPalette.magenta_40,
                    default: graphicsPalette.magenta_30,
                    strong: graphicsPalette.magenta_20,
                },
                border: {
                    subtle: graphicsPalette.magenta_40,
                    default: graphicsPalette.magenta_20,
                    strong: graphicsPalette.magenta_10,
                },
            },
            orange: {
                background: {
                    subtle: graphicsPalette.orange_40,
                    default: graphicsPalette.orange_30,
                    strong: graphicsPalette.orange_20,
                },
                border: {
                    subtle: graphicsPalette.orange_40,
                    default: graphicsPalette.orange_20,
                    strong: graphicsPalette.orange_10,
                },
            },
        },
    },
    /**
     * External brand colors are expected to be hardcoded since they are not part
     * of the design system.
     */
    externalBrands: {
        google: {
            red: "#EA4335",
            yellow: "#FBBC05",
            green: "#34A853",
            blue: "#4285F4",
        },
        facebook: {
            blue: "#1877F2",
            white: "#FFFFFF",
        },
        microsoft: {
            red: "#F35325",
            green: "#81BC06",
            blue: "#05A6F0",
            yellow: "#FFBA08",
        },
        apple: {
            brand: "#000000",
        },
    },
    gems: {
        background: {
            subtle: graphicsPalette.magenta_80,
            default: graphicsPalette.magenta_70,
        },
        foreground: {
            subtle: graphicsPalette.magenta_60,
            default: graphicsPalette.magenta_30,
            strong: graphicsPalette.magenta_20,
        },
    },
    progress: {
        attempted: {
            background: {
                subtle: graphicsPalette.yellow_90,
                default: graphicsPalette.yellow_70,
            },
            foreground: {
                subtle: graphicsPalette.yellow_50,
                strong: graphicsPalette.yellow_10,
            },
        },
        notStarted: {
            foreground: {
                subtle: graphicsPalette.gray_50,
                strong: graphicsPalette.gray_10,
            },
        },
        complete: {
            background: {
                subtle: graphicsPalette.green_90,
                default: graphicsPalette.green_70,
            },
            foreground: {
                strong: graphicsPalette.green_10,
            },
        },
    },
    role: {
        all: {
            current: {
                background: graphicsPalette.blue_90,
                foreground: graphicsPalette.blue_80,
            },
        },
        administrator: {
            background: graphicsPalette.cyan_60,
            foreground: graphicsPalette.cyan_40,
        },
        learner: {
            background: graphicsPalette.orange_60,
            foreground: graphicsPalette.orange_30,
        },
        parent: {
            background: graphicsPalette.green_60,
            foreground: graphicsPalette.green_40,
        },
        teacher: {
            background: graphicsPalette.yellow_60,
            foreground: graphicsPalette.yellow_30,
        },
    },
    streaks: {
        background: {
            subtle: graphicsPalette.orange_80,
            default: graphicsPalette.orange_70,
        },
        foreground: {
            subtle: graphicsPalette.orange_60,
            default: graphicsPalette.orange_30,
            strong: graphicsPalette.orange_20,
        },
    },
    neutral: {
        background: {
            subtle: graphicsPalette.white_100,
            default: graphicsPalette.blue_90,
        },
    },
};

export const semanticColor = {
    /**
     * Our core colors are used for the most common elements in our UI. They
     * are the most important colors in our system and should be used
     * consistently across all components.
     */
    core,
    /**
     * Graphics tokens are used for illustrative and decorative elements such
     * as character art, gems, streaks, progress indicators, role badges, and
     * external brand colors.
     */
    graphics,
    /**
     * Learning tokens are used for elements that are related to learning
     * experiences, such as practice and mastery, among others.
     */
    learning: {
        /**
         * These colors are used for MathJax elements, which are used to
         * render mathematical expressions in Khan Academy.
         *
         * NOTE: These colors are extracted from the Khan/mathjax-renderer repo.
         * @see https://github.com/Khan/mathjax-renderer/blob/main/src/ts/tex-input-config.ts#L26-L35
         */
        math: {
            foreground: {
                blue: "#3D7586",
                gold: "#946700",
                green: "#447A53",
                gray: "#5D5F66",
                grayH: "#3B3D45",
                grayI: "#21242C",
                purple: "#594094",
                purpleD: "#8351E8",
                pink: "#B25071",
                red: "#D92916",
            },
        },
        embeddedContent: {
            background: {
                default: thunderBlocksColor.black_100,
            },
            foreground: {
                default: thunderBlocksColor.gray_90,
            },
        },
        background: {
            gems: {
                subtle: thunderBlocksColor.magenta_90,
                default: thunderBlocksColor.magenta_80,
                strong: thunderBlocksColor.magenta_10,
            },
            due: {
                subtle: thunderBlocksColor.cyan_80,
                default: thunderBlocksColor.cyan_60,
                strong: thunderBlocksColor.cyan_10,
            },
            streaks: {
                subtle: thunderBlocksColor.orange_80,
                default: thunderBlocksColor.orange_60,
                strong: thunderBlocksColor.orange_10,
            },
            progress: {
                notStarted: {
                    default: thunderBlocksColor.gray_60,
                },
                attempted: {
                    default: thunderBlocksColor.yellow_60,
                },
                complete: {
                    default: thunderBlocksColor.green_60,
                },
            },
            // TODO(WB-2380): Remove in favour of the flesh tokens as part of
            // graphics tier
            characters: {
                flesh: {
                    blue: {
                        subtle: thunderBlocksColor.blue_40,
                        default: thunderBlocksColor.blue_30,
                        strong: thunderBlocksColor.blue_20,
                    },
                    cyan: {
                        subtle: thunderBlocksColor.cyan_40,
                        default: thunderBlocksColor.cyan_30,
                        strong: thunderBlocksColor.cyan_20,
                    },
                    green: {
                        subtle: thunderBlocksColor.green_40,
                        default: thunderBlocksColor.green_30,
                        strong: thunderBlocksColor.green_20,
                    },
                    magenta: {
                        subtle: thunderBlocksColor.magenta_40,
                        default: thunderBlocksColor.magenta_30,
                        strong: thunderBlocksColor.magenta_20,
                    },
                    orange: {
                        subtle: thunderBlocksColor.orange_40,
                        default: thunderBlocksColor.orange_30,
                        strong: thunderBlocksColor.orange_20,
                    },
                },
            },
        },
        border: {
            gems: {
                subtle: thunderBlocksColor.magenta_80,
                default: thunderBlocksColor.magenta_60,
                strong: thunderBlocksColor.magenta_30,
            },
            streaks: {
                subtle: thunderBlocksColor.orange_80,
                default: thunderBlocksColor.orange_60,
                strong: thunderBlocksColor.orange_30,
            },
            due: {
                subtle: thunderBlocksColor.cyan_80,
                default: thunderBlocksColor.cyan_60,
                strong: thunderBlocksColor.cyan_30,
            },
            // TODO(WB-2380): Remove in favour of the flesh tokens as part of
            // graphics tier
            characters: {
                flesh: {
                    blue: {
                        subtle: thunderBlocksColor.blue_40,
                        default: thunderBlocksColor.blue_20,
                        strong: thunderBlocksColor.blue_10,
                    },
                    cyan: {
                        subtle: thunderBlocksColor.cyan_40,
                        default: thunderBlocksColor.cyan_20,
                        strong: thunderBlocksColor.cyan_10,
                    },
                    green: {
                        subtle: thunderBlocksColor.green_40,
                        default: thunderBlocksColor.green_20,
                        strong: thunderBlocksColor.green_10,
                    },
                    magenta: {
                        subtle: thunderBlocksColor.magenta_40,
                        default: thunderBlocksColor.magenta_20,
                        strong: thunderBlocksColor.magenta_10,
                    },
                    orange: {
                        subtle: thunderBlocksColor.orange_40,
                        default: thunderBlocksColor.orange_20,
                        strong: thunderBlocksColor.orange_10,
                    },
                },
            },
        },
        foreground: {
            gems: {
                subtle: thunderBlocksColor.magenta_60,
                default: thunderBlocksColor.magenta_30,
                strong: thunderBlocksColor.magenta_10,
            },
            streaks: {
                subtle: thunderBlocksColor.orange_60,
                default: thunderBlocksColor.orange_30,
                strong: thunderBlocksColor.orange_10,
            },
            due: {
                subtle: thunderBlocksColor.cyan_60,
                default: thunderBlocksColor.cyan_20,
                strong: thunderBlocksColor.cyan_10,
            },
            progress: {
                notStarted: {
                    subtle: thunderBlocksColor.gray_50,
                    strong: thunderBlocksColor.gray_10,
                },
                attempted: {
                    subtle: thunderBlocksColor.yellow_50,
                    strong: thunderBlocksColor.yellow_10,
                },
                complete: {
                    strong: thunderBlocksColor.green_50,
                },
            },
        },
        shadow: {
            progress: {
                notStarted: {
                    default: thunderBlocksColor.gray_20,
                },
                attempted: {
                    default: thunderBlocksColor.yellow_30,
                },
                complete: {
                    default: thunderBlocksColor.green_30,
                },
            },
        },
        // TODO(WB-2380): Remove in favour of the flesh tokens as part of
        // graphics tier
        characters: {
            flesh: {
                blue: {
                    default: thunderBlocksColor.blue_30,
                },
                cyan: {
                    default: thunderBlocksColor.cyan_30,
                },
                green: {
                    default: thunderBlocksColor.green_30,
                },
                magenta: {
                    default: thunderBlocksColor.magenta_30,
                },
                orange: {
                    default: thunderBlocksColor.orange_30,
                },
            },
        },
    },

    /**
     * For buttons, links, and controls to communicate the presence and meaning
     * of interaction.
     */
    action: {
        primary: {
            progressive: {
                default: {
                    border: core.transparent,
                    background: core.background.instructive.default,
                    foreground: core.foreground.knockout.default,
                },
                hover: {
                    border: core.border.instructive.default,
                    background: core.background.instructive.default,
                    foreground: core.foreground.knockout.default,
                },
                press: {
                    border: core.border.instructive.strong,
                    background: core.background.instructive.strong,
                    foreground: core.foreground.knockout.default,
                },
            },
            destructive: {
                default: {
                    border: core.transparent,
                    background: core.background.critical.default,
                    foreground: core.foreground.knockout.default,
                },
                hover: {
                    border: core.border.critical.default,
                    background: core.background.critical.default,
                    foreground: core.foreground.knockout.default,
                },
                press: {
                    border: core.border.critical.strong,
                    background: core.background.critical.strong,
                    foreground: core.foreground.knockout.default,
                },
            },

            neutral: {
                default: {
                    border: core.transparent,
                    background: core.background.neutral.default,
                    foreground: core.foreground.knockout.default,
                },
                hover: {
                    border: core.border.neutral.default,
                    background: core.background.neutral.default,
                    foreground: core.foreground.knockout.default,
                },
                press: {
                    border: core.border.neutral.strong,
                    background: core.background.neutral.strong,
                    foreground: core.foreground.knockout.default,
                },
            },

            disabled: {
                border: core.border.disabled.strong,
                background: core.border.disabled.strong,
                foreground: core.foreground.knockout.default,
            },
        },

        secondary: {
            progressive: {
                default: {
                    border: core.border.neutral.default,
                    background: core.transparent,
                    foreground: core.foreground.instructive.default,
                },
                hover: {
                    border: core.border.instructive.default,
                    background: core.transparent,
                    foreground: core.foreground.instructive.default,
                },
                press: {
                    border: core.border.instructive.strong,
                    background: core.background.instructive.subtle,
                    foreground: core.foreground.instructive.strong,
                },
            },
            destructive: {
                default: {
                    border: core.border.neutral.default,
                    background: core.transparent,
                    foreground: core.foreground.critical.default,
                },
                hover: {
                    border: core.border.critical.default,
                    background: core.transparent,
                    foreground: core.foreground.critical.default,
                },
                press: {
                    border: core.border.critical.strong,
                    background: core.background.critical.subtle,
                    foreground: core.foreground.critical.strong,
                },
            },
            neutral: {
                default: {
                    border: core.border.neutral.default,
                    background: core.transparent,
                    foreground: core.foreground.neutral.default,
                },
                hover: {
                    border: core.border.neutral.default,
                    background: core.transparent,
                    foreground: core.foreground.neutral.default,
                },
                press: {
                    border: core.border.neutral.strong,
                    background: core.background.neutral.subtle,
                    foreground: core.foreground.neutral.strong,
                },
            },

            disabled: {
                border: core.border.disabled.strong,
                background: core.background.disabled.subtle,
                foreground: core.foreground.disabled.default,
            },
        },

        tertiary: {
            progressive: {
                default: {
                    border: core.transparent,
                    background: core.transparent,
                    foreground: core.foreground.instructive.default,
                },
                hover: {
                    border: core.border.instructive.default,
                    background: core.transparent,
                    foreground: core.foreground.instructive.default,
                },
                press: {
                    border: core.border.instructive.strong,
                    background: core.transparent,
                    foreground: core.foreground.instructive.strong,
                },
            },

            destructive: {
                default: {
                    border: core.transparent,
                    background: core.transparent,
                    foreground: core.foreground.critical.default,
                },
                hover: {
                    border: core.border.critical.default,
                    background: core.transparent,
                    foreground: core.foreground.critical.default,
                },
                press: {
                    border: core.border.critical.strong,
                    background: core.transparent,
                    foreground: core.foreground.critical.strong,
                },
            },
            neutral: {
                default: {
                    border: core.transparent,
                    background: core.transparent,
                    foreground: core.foreground.neutral.default,
                },
                hover: {
                    border: core.border.neutral.default,
                    background: core.transparent,
                    foreground: core.foreground.neutral.default,
                },
                press: {
                    border: core.border.neutral.strong,
                    background: core.transparent,
                    foreground: core.foreground.neutral.strong,
                },
            },

            disabled: {
                border: core.border.disabled.default,
                background: core.background.disabled.subtle,
                foreground: core.foreground.disabled.default,
            },
        },
    },
    /**
     * For activity and conversation buttons.
     */
    chonky: {
        progressive: {
            background: {
                primary: {
                    rest: core.background.instructive.default,
                    hover: core.background.instructive.default,
                    press: core.background.instructive.default,
                    selected: core.background.instructive.default,
                },
                secondary: {
                    rest: core.background.instructive.subtle,
                    hover: core.background.instructive.subtle,
                    press: core.background.instructive.subtle,
                    selected: core.background.instructive.subtle,
                },
                tertiary: {
                    rest: core.transparent,
                    hover: core.transparent,
                    press: core.transparent,
                    selected: core.transparent,
                },
            },
            border: {
                primary: {
                    rest: core.transparent,
                    hover: core.transparent,
                    press: core.transparent,
                    selected: core.transparent,
                },
                secondary: {
                    rest: core.border.instructive.subtle,
                    hover: core.border.instructive.subtle,
                    press: core.border.instructive.subtle,
                    selected: core.border.instructive.subtle,
                },
                tertiary: {
                    rest: core.transparent,
                    hover: core.border.neutral.subtle,
                    press: core.border.neutral.subtle,
                    selected: core.border.instructive.subtle,
                },
            },
            foreground: {
                primary: {
                    rest: core.foreground.knockout.default,
                    hover: core.foreground.knockout.default,
                    press: core.foreground.knockout.default,
                    selected: core.foreground.knockout.default,
                },
                secondary: {
                    rest: core.foreground.instructive.default,
                    hover: core.foreground.instructive.default,
                    press: core.foreground.instructive.strong,
                    selected: core.foreground.instructive.strong,
                },
                tertiary: {
                    rest: core.foreground.instructive.default,
                    hover: core.foreground.instructive.default,
                    press: core.foreground.instructive.strong,
                    selected: core.foreground.instructive.strong,
                },
            },
            shadow: {
                primary: {
                    rest: core.shadow.chonky.instructive.default,
                    hover: core.shadow.chonky.instructive.default,
                    press: core.shadow.chonky.instructive.default,
                    selected: core.shadow.chonky.instructive.default,
                },
                secondary: {
                    rest: core.shadow.chonky.instructive.subtle,
                    hover: core.shadow.chonky.instructive.subtle,
                    press: core.shadow.chonky.instructive.subtle,
                    selected: core.shadow.chonky.instructive.subtle,
                },
                tertiary: {
                    rest: core.transparent,
                    hover: core.shadow.chonky.neutral.subtle,
                    press: core.shadow.chonky.neutral.subtle,
                    selected: core.shadow.chonky.instructive.subtle,
                },
            },
        },
        neutral: {
            background: {
                primary: {
                    rest: core.background.neutral.default,
                    hover: core.background.neutral.default,
                    press: core.background.neutral.default,
                    selected: core.background.neutral.default,
                },
                secondary: {
                    rest: core.transparent,
                    hover: core.transparent,
                    press: core.transparent,
                    selected: core.background.neutral.subtle,
                },
                tertiary: {
                    rest: core.transparent,
                    hover: core.transparent,
                    press: core.transparent,
                    selected: core.transparent,
                },
            },
            border: {
                primary: {
                    rest: core.transparent,
                    hover: core.transparent,
                    press: core.transparent,
                    selected: core.transparent,
                },
                secondary: {
                    rest: core.border.neutral.subtle,
                    hover: core.border.neutral.subtle,
                    press: core.border.neutral.subtle,
                    selected: core.border.neutral.subtle,
                },
                tertiary: {
                    rest: core.transparent,
                    hover: core.border.neutral.subtle,
                    press: core.border.neutral.subtle,
                    selected: core.transparent,
                },
            },
            foreground: {
                primary: {
                    rest: core.foreground.knockout.default,
                    hover: core.foreground.knockout.default,
                    press: core.foreground.knockout.default,
                    selected: core.foreground.knockout.default,
                },
                secondary: {
                    rest: core.foreground.neutral.subtle,
                    hover: core.foreground.neutral.subtle,
                    press: core.foreground.neutral.subtle,
                    selected: core.foreground.neutral.subtle,
                },
                tertiary: {
                    rest: core.foreground.neutral.default,
                    hover: core.foreground.neutral.default,
                    press: core.foreground.neutral.default,
                    selected: core.foreground.neutral.default,
                },
            },
            shadow: {
                primary: {
                    rest: core.shadow.chonky.neutral.strong,
                    hover: core.shadow.chonky.neutral.strong,
                    press: core.transparent,
                    selected: core.shadow.chonky.neutral.strong,
                },
                secondary: {
                    rest: core.shadow.chonky.neutral.subtle,
                    hover: core.shadow.chonky.neutral.subtle,
                    press: core.shadow.chonky.neutral.strong,
                    selected: core.shadow.chonky.neutral.subtle,
                },
                tertiary: {
                    rest: core.transparent,
                    hover: core.shadow.chonky.neutral.subtle,
                    press: core.shadow.chonky.neutral.subtle,
                    selected: core.shadow.chonky.instructive.subtle,
                },
            },
        },
        disabled: {
            background: {
                primary: core.background.disabled.default,
                secondary: core.background.disabled.default,
                tertiary: core.background.disabled.subtle,
            },
            border: {
                primary: core.border.disabled.default,
                secondary: core.border.disabled.default,
                tertiary: core.border.disabled.subtle,
            },
            foreground: {
                primary: core.foreground.disabled.default,
                secondary: core.foreground.disabled.default,
                tertiary: core.foreground.disabled.default,
            },
            shadow: {
                primary: core.shadow.chonky.disabled.default,
                secondary: core.shadow.chonky.disabled.default,
                tertiary: core.shadow.chonky.disabled.subtle,
            },
        },
    },

    /**
     * For inputs, form elements, and other elements that require user input.
     */
    input: {
        default: {
            border: core.border.neutral.default,
            background: core.background.base.default,
            foreground: core.foreground.neutral.strong,
            placeholder: core.foreground.neutral.default,
        },
        checked: {
            border: core.border.instructive.default,
            background: core.background.instructive.default,
            foreground: core.foreground.knockout.default,
        },
        disabled: {
            border: core.border.disabled.default,
            background: color.offWhite,
            foreground: core.foreground.neutral.default,
            placeholder: core.foreground.neutral.default,
        },
        error: {
            border: core.border.critical.default,
            background: core.background.critical.subtle,
            foreground: core.foreground.neutral.strong,
        },
        readOnly: {
            background: core.background.disabled.default,
            // Use a darker text color than Thunderblocks so readonly values
            // stay distinct from placeholder and disabled text, which use
            // `core.foreground.neutral.default` in the default theme.
            text: core.foreground.neutral.strong,
            icon: core.foreground.neutral.subtle,
        },
    },
    /**
     * For labels, icons, filters, alerts, and other elements where color can
     * add meaning to the state of the system or an item in the system.
     */
    status: {
        critical: {
            background: core.background.critical.subtle,
            foreground: core.foreground.critical.default,
        },
        warning: {
            background: core.background.warning.subtle,
            foreground: core.foreground.warning.default,
        },
        success: {
            background: core.background.success.subtle,
            foreground: core.foreground.success.default,
        },
        notice: {
            background: core.background.instructive.subtle,
            foreground: core.foreground.instructive.default,
        },
        neutral: {
            background: core.background.neutral.subtle,
            foreground: core.foreground.neutral.strong,
        },
    },

    focus: {
        outer: color.blue,
        inner: color.white,
    },

    link: {
        rest: core.foreground.instructive.default,
        hover: core.foreground.instructive.default,
        press: core.foreground.instructive.strong,
        disabled: core.foreground.disabled.default,
    },
    /**
     * Colors to be used exclusively for Khanmigo or to communicate a
     * relationship to it.
     */
    khanmigo: {
        primary: color.eggplant,
        secondary: color.fadedEggplant8,
    },
    /**
     * Standalone colors used only for communicating mastery.
     */
    mastery: {
        primary: color.purple,
    },
    /**
     * Colors used in data visualizations.
     */
    dataVisualization: {
        heatmap: {
            /**
             * Colors for a heatmap that shows mastery levels, where each band
             * covers a range of mastery percentages (e.g. `band_010` for 10%).
             */
            mastery: {
                background: {
                    band_000: thunderBlocksColor.red_50,
                    band_010: thunderBlocksColor.red_60,
                    band_020: thunderBlocksColor.orange_60,
                    band_030: thunderBlocksColor.orange_50,
                    band_040: thunderBlocksColor.yellow_40,
                    band_050: thunderBlocksColor.yellow_50,
                    band_060: thunderBlocksColor.yellow_60,
                    band_070: thunderBlocksColor.green_70,
                    band_080: thunderBlocksColor.green_60,
                    band_090: thunderBlocksColor.green_50,
                    band_100: thunderBlocksColor.green_40,
                },
                foreground: {
                    band_000: thunderBlocksColor.black_100,
                    band_010: thunderBlocksColor.black_100,
                    band_020: thunderBlocksColor.black_100,
                    band_030: thunderBlocksColor.black_100,
                    band_040: thunderBlocksColor.black_100,
                    band_050: thunderBlocksColor.black_100,
                    band_060: thunderBlocksColor.black_100,
                    band_070: thunderBlocksColor.black_100,
                    band_080: thunderBlocksColor.black_100,
                    band_090: thunderBlocksColor.black_100,
                    band_100: thunderBlocksColor.black_100,
                },
            },
        },
    },
    /**
     * Colors related to feedback.
     */
    feedback: {
        info: {
            subtle: {
                background: core.background.instructive.subtle,
                border: core.border.instructive.subtle,
                icon: core.foreground.instructive.default,
                text: core.foreground.neutral.strong,
            },
            strong: {
                ...sharedFeedbackStrongTokens,
                icon: core.foreground.instructive.default,
            },
        },
        success: {
            subtle: {
                background: core.background.success.subtle,
                border: core.border.success.subtle,
                icon: core.foreground.success.strong,
                text: core.foreground.neutral.strong,
            },
            strong: {
                ...sharedFeedbackStrongTokens,
                icon: core.foreground.success.default,
            },
        },
        warning: {
            subtle: {
                background: core.background.warning.subtle,
                border: core.border.warning.default,
                icon: core.foreground.warning.strong,
                text: core.foreground.neutral.strong,
            },
            strong: {
                ...sharedFeedbackStrongTokens,
                icon: core.foreground.warning.default,
            },
        },
        critical: {
            subtle: {
                background: core.background.critical.subtle,
                border: core.border.critical.subtle,
                icon: core.foreground.critical.default,
                text: core.foreground.neutral.strong,
            },
            strong: {
                ...sharedFeedbackStrongTokens,
                icon: core.foreground.critical.default,
            },
        },
        neutral: {
            subtle: {
                background: core.background.neutral.subtle,
                border: core.border.neutral.subtle,
                icon: core.foreground.neutral.default,
                text: core.foreground.neutral.strong,
            },
            strong: {
                ...sharedFeedbackStrongTokens,
                icon: core.foreground.neutral.subtle,
            },
        },
    },
};
