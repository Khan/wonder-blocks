import {create} from "storybook/theming";
import type {ThemeVars, ThemeVarsPartial} from "storybook/theming";
import {THEME_DATA_ATTRIBUTE} from "@khanacademy/wonder-blocks-theming";
import {
    border,
    font,
    semanticColor,
    tokenValue,
} from "@khanacademy/wonder-blocks-tokens";

/**
 * The Wonder Blocks theme the site uses by default: the initial value of the
 * "Theme" toolbar, used by both the preview and the manager UI.
 */
export const DEFAULT_WB_THEME = "thunderblocks";

const {background, foreground} = semanticColor.core;
const borderColor = semanticColor.core.border;

/**
 * Maps the options of the Storybook theme to Wonder Blocks tokens.
 *
 * @see https://storybook.js.org/docs/configure/user-interface/theming
 */
const themeTokens = {
    colorPrimary: background.instructive.default,
    colorSecondary: foreground.instructive.default,

    // UI
    appBg: background.base.subtle,
    appContentBg: background.base.default,
    appPreviewBg: background.base.default,
    appBorderColor: borderColor.neutral.subtle,
    appBorderRadius: border.radius.radius_080,

    // Typography
    fontBase: font.family.sans,
    fontCode: font.family.mono,

    // Text colors
    textColor: foreground.neutral.strong,
    textInverseColor: foreground.knockout.default,
    textMutedColor: foreground.neutral.subtle,

    // Toolbar default and active colors
    barTextColor: foreground.neutral.default,
    barHoverColor: foreground.instructive.default,
    barSelectedColor: foreground.instructive.default,
    barBg: background.base.default,

    // Form colors
    buttonBg: background.base.default,
    buttonBorder: borderColor.neutral.subtle,
    booleanBg: background.neutral.subtle,
    booleanSelectedBg: background.base.default,
    inputBg: background.base.default,
    inputBorder: borderColor.neutral.default,
    inputTextColor: foreground.neutral.strong,
    inputBorderRadius: border.radius.radius_080,
} satisfies Partial<Record<keyof ThemeVarsPartial, string>>;

/**
 * Options that Storybook expects as numbers (in pixels).
 */
const numericOptions = new Set<keyof typeof themeTokens>([
    "appBorderRadius",
    "inputBorderRadius",
]);

/**
 * Resolves the value of every token in `themeTokens` for the given WB theme.
 *
 * Storybook needs raw values (it runs some of the colors through `polished`),
 * so the tokens can't be passed as `var(--wb-...)` strings. Instead, they're
 * read from a hidden element that uses the given theme. This requires the
 * Wonder Blocks tokens CSS to be loaded in the current document.
 *
 * Tokens that can't be resolved (e.g. if the CSS isn't loaded yet) are left
 * out, so Storybook uses its default value for them.
 */
function resolveThemeTokens(wbTheme: string): ThemeVarsPartial {
    const probe = document.createElement("div");
    probe.setAttribute(THEME_DATA_ATTRIBUTE, wbTheme);
    probe.hidden = true;
    document.body.appendChild(probe);

    try {
        const options: Record<string, string | number> = {};
        for (const [option, token] of Object.entries(themeTokens)) {
            const value = tokenValue(token, probe);
            if (value) {
                options[option] = numericOptions.has(
                    option as keyof typeof themeTokens,
                )
                    ? parseFloat(value)
                    : value;
            }
        }
        return options as ThemeVarsPartial;
    } finally {
        probe.remove();
    }
}

const cache = new Map<string, ThemeVars>();

/**
 * Returns the theme of the Storybook UI (the manager and the docs pages) for
 * the given Wonder Blocks theme, so Storybook looks like the theme selected in
 * the "Theme" toolbar.
 *
 * @param wbTheme The Wonder Blocks theme (e.g. `"thunderblocks"`). Defaults to
 * `DEFAULT_WB_THEME`, the initial theme of the site.
 */
export function getStorybookTheme(wbTheme = DEFAULT_WB_THEME): ThemeVars {
    const cached = cache.get(wbTheme);
    if (cached) {
        return cached;
    }

    const isDark = wbTheme.endsWith("-dark");
    const tokens = resolveThemeTokens(wbTheme);
    const theme = create({
        base: isDark ? "dark" : "light",
        brandTitle: "Wonder Blocks",
        brandUrl: "/",
        brandImage: isDark
            ? "./logo-with-text--dark.svg"
            : "./logo-with-text.svg",
        ...tokens,
    });

    // Only cache the theme if the tokens were resolved. Otherwise, try again
    // next time (e.g. once the tokens CSS has loaded).
    if (tokens.colorPrimary) {
        cache.set(wbTheme, theme);
    }

    return theme;
}
