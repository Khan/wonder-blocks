/**
 * This file demonstrates the wonder-blocks ESLint rule:
 * `@khanacademy/wonder-blocks/no-deprecated-wb-token`
 * Run `pnpm lint` in this directory to see the errors.
 */

import * as React from "react";
import {StyleSheet} from "aphrodite";

import {View} from "@khanacademy/wonder-blocks-core";
// ❌ Invalid: `color`, `spacing` and `fade` are deprecated
import {
    color,
    fade,
    semanticColor,
    sizing,
    spacing,
} from "@khanacademy/wonder-blocks-tokens";

// ✅ Valid: semanticColor and sizing tokens
export function ValidExample() {
    return <View style={styles.valid}>Valid</View>;
}

// ❌ Invalid: deprecated tokens
export function InvalidExample() {
    return <View style={styles.invalid}>Invalid</View>;
}

const styles = StyleSheet.create({
    valid: {
        color: semanticColor.core.foreground.neutral.strong,
        backgroundColor: semanticColor.feedback.critical.subtle.background,
        padding: sizing.size_160,
    },
    invalid: {
        color: color.offBlack,
        // ❌ Invalid: `semanticColor.status` is deprecated
        backgroundColor: semanticColor.status.critical.background,
        borderColor: fade(color.blue, 0.16),
        padding: spacing.medium_16,
    },
});
