import {mergeTheme} from "@khanacademy/wonder-blocks-theming";
import {color, graphicsPalette} from "./internal/primitive-color-thunderblocks";
import {createSemanticColor} from "./semantic-color-thunderblocks";
import type {SemanticColorCore} from "./semantic-color-thunderblocks";

const transparent = "transparent";

const transparentShadowColor = color.black_20;

/**
 * The core tokens for the LoFi theme.
 *
 * LoFi is a grayscale, low-fidelity version of Thunder Blocks, so most of
 * the core tokens map to the gray scale.
 */
const core: SemanticColorCore = {
    transparent,
    border: {
        instructive: {
            subtle: color.gray_60,
            default: color.gray_40,
            strong: color.gray_10,
        },
        neutral: {
            subtle: color.gray_60,
            default: color.gray_30,
            strong: color.gray_10,
        },
        critical: {
            subtle: color.gray_60,
            default: color.gray_30,
            strong: color.gray_10,
        },
        success: {
            subtle: color.gray_60,
            default: color.gray_30,
            strong: color.gray_10,
        },
        warning: {
            subtle: color.gray_60,
            default: color.gray_40,
            strong: color.gray_10,
        },
        disabled: {
            subtle: transparent,
            default: color.gray_70,
            strong: color.gray_60,
        },
        knockout: {
            default: color.white_100,
        },
    },
    background: {
        base: {
            subtle: color.gray_90,
            default: color.white_100,
            strong: color.black_100,
        },
        instructive: {
            subtle: color.gray_80,
            // NOTE: Darker than the LoFi Figma tokens (gray_30 / gray_10) so
            // that white text on primary buttons meets WCAG AA contrast.
            default: color.gray_10,
            strong: color.gray_05,
        },
        neutral: {
            subtle: color.gray_80,
            default: color.gray_20,
            strong: color.gray_10,
        },
        critical: {
            subtle: color.gray_80,
            default: color.gray_20,
            strong: color.gray_05,
        },
        success: {
            subtle: color.gray_80,
            default: color.gray_30,
            strong: color.gray_20,
        },
        warning: {
            subtle: color.gray_80,
            default: color.gray_60,
            strong: color.gray_10,
        },
        disabled: {
            subtle: transparent,
            default: color.gray_80,
            strong: color.gray_70,
        },
        overlay: {
            default: color.black_60,
        },
    },

    /**
     * Used for text and icons.
     */
    foreground: {
        instructive: {
            subtle: color.gray_50,
            // NOTE: Darker than the LoFi Figma tokens (gray_30 / gray_10) so
            // that text meets WCAG AA contrast on white and on the subtle
            // gray backgrounds.
            default: color.gray_10,
            strong: color.gray_05,
        },
        neutral: {
            subtle: color.gray_20,
            default: color.gray_10,
            strong: color.black_100,
        },
        critical: {
            subtle: color.gray_50,
            // NOTE: Darker than the LoFi Figma tokens (gray_20 / gray_10) so
            // that text meets WCAG AA contrast on the critical subtle
            // background.
            default: color.gray_10,
            strong: color.gray_05,
        },
        success: {
            subtle: color.gray_50,
            default: color.gray_20,
            strong: color.gray_05,
        },
        warning: {
            subtle: color.gray_50,
            default: color.gray_10,
            strong: color.gray_05,
        },
        disabled: {
            subtle: color.gray_60,
            default: color.gray_50,
            strong: color.gray_40,
        },
        knockout: {
            default: color.white_100,
        },
    },
    shadow: {
        transparent: {
            low: transparentShadowColor,
            mid: transparentShadowColor,
            high: transparentShadowColor,
            color: {
                subtle: color.black_20,
                strong: color.black_20,
            },
        },
        chonky: {
            instructive: {
                subtle: color.gray_60,
                // NOTE: Darker than the LoFi Figma tokens (gray_10) to keep
                // the shadow darker than the (darker) instructive background.
                default: color.gray_05,
            },
            neutral: {
                subtle: color.gray_60,
                default: color.gray_30,
                strong: color.gray_10,
            },
            disabled: {
                subtle: color.gray_60,
                default: color.gray_30,
            },
        },
    },
};

/**
 * Grayscale tokens for the character flesh colors.
 *
 * All the character colors use the same grays, except for the strong green
 * background.
 */
const fleshTokens = {
    background: {
        subtle: graphicsPalette.gray_40,
        default: graphicsPalette.gray_30,
        strong: graphicsPalette.gray_10,
    },
    border: {
        subtle: graphicsPalette.gray_40,
        default: graphicsPalette.gray_30,
        strong: graphicsPalette.gray_10,
    },
};

const greenFleshTokens = {
    ...fleshTokens,
    background: {
        ...fleshTokens.background,
        strong: graphicsPalette.gray_20,
    },
};

/**
 * The semantic color tokens for the LoFi theme.
 *
 * It reuses the Thunder Blocks component token mappings with the LoFi `core`
 * tokens. Tokens that are not defined in the LoFi theme (e.g. the graphics
 * palette and focus colors) inherit their Thunder Blocks values.
 */
export const semanticColor = mergeTheme(createSemanticColor(core), {
    chonky: {
        disabled: {
            // NOTE: In the LoFi designs, disabled chonky buttons use the
            // neutral chonky shadow (instead of the disabled one), so we
            // override it here to match the designs.
            shadow: {
                primary: core.shadow.chonky.neutral.subtle,
                secondary: core.shadow.chonky.neutral.subtle,
                tertiary: transparent,
            },
        },
    },
    status: {
        critical: {
            background: color.gray_90,
            foreground: color.gray_10,
        },
        warning: {
            background: color.gray_90,
            foreground: color.gray_05,
        },
        success: {
            background: color.gray_90,
            foreground: color.gray_10,
        },
        notice: {
            background: color.gray_90,
            foreground: color.gray_10,
        },
    },
    khanmigo: {
        primary: color.gray_05,
        secondary: color.gray_90,
    },
    mastery: {
        primary: color.gray_10,
    },
    learning: {
        math: {
            foreground: {
                blue: color.gray_10,
                gold: color.gray_10,
                green: color.gray_20,
                gray: color.gray_10,
                grayH: color.gray_05,
                grayI: color.black_100,
                purple: color.gray_05,
                purpleD: color.gray_10,
                pink: color.gray_10,
                red: color.gray_20,
            },
        },
        background: {
            gems: {
                subtle: color.gray_90,
                default: color.gray_80,
                strong: color.gray_10,
            },
            due: {
                subtle: color.gray_70,
                default: color.gray_60,
                strong: color.gray_10,
            },
            streaks: {
                subtle: color.gray_80,
                default: color.gray_60,
                strong: color.gray_10,
            },
            progress: {
                notStarted: {
                    default: color.gray_60,
                },
                attempted: {
                    default: color.gray_60,
                },
                complete: {
                    default: color.gray_60,
                },
            },
            // TODO(WB-2380): Remove in favour of the flesh tokens as part of
            // graphics tier
            characters: {
                flesh: {
                    blue: fleshTokens.background,
                    cyan: fleshTokens.background,
                    green: greenFleshTokens.background,
                    magenta: fleshTokens.background,
                    orange: fleshTokens.background,
                },
            },
        },
        border: {
            gems: {
                subtle: color.gray_80,
                default: color.gray_60,
                strong: color.gray_30,
            },
            streaks: {
                subtle: color.gray_80,
                default: color.gray_60,
                strong: color.gray_30,
            },
            due: {
                subtle: color.gray_80,
                default: color.gray_60,
                strong: color.gray_30,
            },
            // TODO(WB-2380): Remove in favour of the flesh tokens as part of
            // graphics tier
            characters: {
                flesh: {
                    blue: fleshTokens.border,
                    cyan: fleshTokens.border,
                    green: greenFleshTokens.border,
                    magenta: fleshTokens.border,
                    orange: fleshTokens.border,
                },
            },
        },
        foreground: {
            gems: {
                subtle: color.gray_60,
                default: color.gray_30,
                // NOTE: Darker than the LoFi Figma tokens (gray_20) so that
                // text meets WCAG AA contrast on the gems background.
                strong: color.gray_10,
            },
            streaks: {
                subtle: color.gray_60,
                default: color.gray_30,
                strong: color.gray_10,
            },
            due: {
                subtle: color.gray_60,
                default: color.gray_20,
                strong: color.gray_10,
            },
            progress: {
                notStarted: {
                    subtle: color.gray_50,
                    strong: color.gray_10,
                },
                attempted: {
                    subtle: color.gray_50,
                    strong: color.gray_10,
                },
                complete: {
                    strong: color.gray_10,
                },
            },
        },
        shadow: {
            progress: {
                notStarted: {
                    default: color.gray_20,
                },
                attempted: {
                    default: color.gray_30,
                },
                complete: {
                    default: color.gray_30,
                },
            },
        },
        // TODO(WB-2380): Remove in favour of the flesh tokens as part of
        // graphics tier
        characters: {
            flesh: {
                blue: {default: fleshTokens.background.default},
                cyan: {default: fleshTokens.background.default},
                green: {default: greenFleshTokens.background.default},
                magenta: {default: fleshTokens.background.default},
                orange: {default: fleshTokens.background.default},
            },
        },
    },
    /**
     * All the graphics tokens are grayscale in LoFi, except for the graphics
     * palette, which keeps the Thunder Blocks colors.
     *
     * NOTE: The gray values for the tokens that are not defined in the LoFi
     * Figma tokens (e.g. backgrounds, roles and external brands) use the gray
     * at the same step as the Thunder Blocks color (e.g. `yellow_70` ->
     * `gray_70`).
     */
    graphics: {
        characters: {
            flesh: {
                blue: fleshTokens,
                cyan: fleshTokens,
                green: greenFleshTokens,
                magenta: fleshTokens,
                orange: fleshTokens,
            },
        },
        /**
         * Each part of a brand logo uses a different gray, so that the logo
         * shapes are still distinguishable.
         */
        externalBrands: {
            google: {
                red: graphicsPalette.gray_20,
                yellow: graphicsPalette.gray_50,
                green: graphicsPalette.gray_30,
                blue: graphicsPalette.gray_10,
            },
            facebook: {
                blue: graphicsPalette.gray_10,
            },
            microsoft: {
                red: graphicsPalette.gray_20,
                green: graphicsPalette.gray_30,
                blue: graphicsPalette.gray_40,
                yellow: graphicsPalette.gray_50,
            },
        },
        gems: {
            background: {
                subtle: graphicsPalette.gray_90,
                default: graphicsPalette.gray_80,
            },
            foreground: {
                subtle: graphicsPalette.gray_60,
                default: graphicsPalette.gray_30,
                strong: graphicsPalette.gray_20,
            },
        },
        progress: {
            attempted: {
                background: {
                    subtle: graphicsPalette.gray_90,
                    default: graphicsPalette.gray_70,
                },
                foreground: {
                    subtle: graphicsPalette.gray_50,
                    strong: graphicsPalette.gray_10,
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
                    subtle: graphicsPalette.gray_90,
                    default: graphicsPalette.gray_70,
                },
                foreground: {
                    strong: graphicsPalette.gray_10,
                },
            },
        },
        role: {
            all: {
                current: {
                    background: graphicsPalette.gray_90,
                    foreground: graphicsPalette.gray_80,
                },
            },
            administrator: {
                background: graphicsPalette.gray_60,
                foreground: graphicsPalette.gray_40,
            },
            learner: {
                background: graphicsPalette.gray_60,
                foreground: graphicsPalette.gray_30,
            },
            parent: {
                background: graphicsPalette.gray_60,
                foreground: graphicsPalette.gray_40,
            },
            teacher: {
                background: graphicsPalette.gray_60,
                foreground: graphicsPalette.gray_30,
            },
        },
        streaks: {
            background: {
                subtle: graphicsPalette.gray_80,
                default: graphicsPalette.gray_70,
            },
            foreground: {
                subtle: graphicsPalette.gray_60,
                default: graphicsPalette.gray_30,
                strong: graphicsPalette.gray_10,
            },
        },
        neutral: {
            background: {
                default: graphicsPalette.gray_90,
            },
        },
    },
    dataVisualization: {
        heatmap: {
            mastery: {
                background: {
                    band_000: color.black_00,
                    band_010: color.black_10,
                    band_020: color.black_20,
                    band_030: color.black_30,
                    band_040: color.black_40,
                    band_050: color.black_50,
                    band_060: color.black_60,
                    band_070: color.black_70,
                    band_080: color.black_80,
                    band_090: color.black_90,
                    band_100: color.black_100,
                },
                foreground: {
                    band_000: color.black_100,
                    band_010: color.black_100,
                    band_020: color.black_100,
                    band_030: color.black_100,
                    band_040: color.black_100,
                    band_050: color.black_100,
                    band_060: color.white_100,
                    band_070: color.white_100,
                    band_080: color.white_100,
                    band_090: color.white_100,
                    band_100: color.white_100,
                },
            },
        },
    },
});
