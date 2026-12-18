/**
 * Configuration of storybook addons.
 */
import {addons} from "storybook/manager-api";
import {THEME_DATA_ATTRIBUTE} from "@khanacademy/wonder-blocks-theming";
import {DEFAULT_WB_THEME, getStorybookTheme} from "./storybook-theme";

/**
 * Applies the given Wonder Blocks theme to the Storybook UI.
 *
 * The theme is also set on the `<html>` element, so the WB tokens used in
 * `manager-head.html` match the theme selected in the toolbar.
 */
function applyTheme(theme) {
    const storybookTheme = getStorybookTheme(theme);
    document.documentElement.setAttribute(
        THEME_DATA_ATTRIBUTE,
        theme ?? DEFAULT_WB_THEME,
    );
    return storybookTheme;
}

/**
 * Configures a custom theme to add some WB branding to our Storybook
 * instance. The theme is created from the WB tokens, so the Storybook UI looks
 * like the theme selected in the "Theme" toolbar.
 * @see https://storybook.js.org/docs/react/configure/theming
 */
addons.setConfig({
    theme: applyTheme(),
    sidebar: {
        showRoots: true,
    },
});

// Listen to theme changes and update the Storybook UI theme dynamically
addons.register("theme", (api) => {
    api.on("globalsUpdated", ({globals}) => {
        addons.setConfig({theme: applyTheme(globals.theme)});
    });
});
