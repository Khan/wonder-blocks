import {mergeTheme} from "@khanacademy/wonder-blocks-theming";
import {font as thunderblocksFont} from "./primitive-font-thunderblocks";

/**
 * The font family for the LoFi theme. It's used for all the font families
 * (sans, serif and mono).
 *
 * NOTE: Special Elite only ships a regular (400) weight. We keep the Thunder
 * Blocks font weights, so heavier weights (semi, bold, black) are synthesized
 * by the browser and lighter weights render as regular.
 */
const fontFamily = '"Special Elite", monospace';

export const font = mergeTheme(thunderblocksFont, {
    family: {
        sans: fontFamily,
        serif: fontFamily,
        mono: fontFamily,
    },
});
