import {mergeTheme} from "@khanacademy/wonder-blocks-theming";

import thunderblocksTheme from "./thunderblocks";
import {semanticColor} from "./semantic/semantic-color-lofi";
import {font} from "./semantic/internal/primitive-font-lofi";
import {boxShadow} from "./semantic/box-shadow";

export default mergeTheme(thunderblocksTheme, {
    // We need to pass semanticColor to have access to the correct shadow
    // colors defined in the LoFi theme.
    boxShadow: boxShadow(semanticColor),
    semanticColor,
    font,
});
