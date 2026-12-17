import * as React from "react";

import {View} from "@khanacademy/wonder-blocks-core";
import {ThemeSwitcher} from "@khanacademy/wonder-blocks-theming";

import styles from "./overview-banner.module.css";

/**
 * Path of the banner images (exported from the Figma design), served from
 * `static/overview-banner`.
 */
const assetPath = "./overview-banner";

/**
 * The banner at the top of the "Overview" page. It's based on the cover of the
 * "⚡️ Components" Figma library.
 *
 * The banner is artwork, so it always uses the `thunderblocks` theme (like the
 * design), and it scales with its width.
 */
export function OverviewBanner() {
    return (
        <ThemeSwitcher theme="thunderblocks">
            {/* `sb-unstyled` opts the banner out of the Storybook docs styles
                (e.g. the font size and color of paragraphs). */}
            <View className={`sb-unstyled ${styles.banner}`}>
                <img
                    alt=""
                    className={styles.rule}
                    src={`${assetPath}/rule.svg`}
                />
                <div className={styles.title}>Wonder Blocks Components</div>
                {/* The illustration is decorative. */}
                <img
                    alt=""
                    className={styles.illustration}
                    src={`${assetPath}/illustration.svg`}
                />
            </View>
        </ThemeSwitcher>
    );
}
