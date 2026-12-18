import * as React from "react";

import {addStyle, View} from "@khanacademy/wonder-blocks-core";
import {ThemeSwitcher} from "@khanacademy/wonder-blocks-theming";
import {Heading} from "@khanacademy/wonder-blocks-typography";

import styles from "./overview-banner.module.css";

/**
 * Path of the banner images (exported from the Figma design), served from
 * `static/overview-banner`.
 */
const assetPath = "./overview-banner";

const StyledImg = addStyle("img");

/**
 * The banner at the top of the "Overview" page. It's based on the cover of the
 * "⚡️ Components" Figma library.
 *
 * The banner is artwork, so it always uses the `thunderblocks` theme (like the
 * design), and it scales with its width. Its title is the main heading (`h1`)
 * of the page.
 */
export function OverviewBanner() {
    return (
        <ThemeSwitcher theme="thunderblocks">
            {/* `sb-unstyled` opts the banner out of the Storybook docs styles
                (e.g. the font size and color of paragraphs). */}
            <View className={`sb-unstyled ${styles.banner}`}>
                <Heading
                    tag="h1"
                    size="xxlarge"
                    weight="semi"
                    style={styles.title}
                >
                    Wonder Blocks
                </Heading>
                {/* The illustration is decorative. */}
                <StyledImg
                    alt=""
                    style={styles.illustration}
                    src={`${assetPath}/illustration.svg`}
                />
            </View>
        </ThemeSwitcher>
    );
}
