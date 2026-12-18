/**
 * This file demonstrates the wonder-blocks ESLint rule:
 * `@khanacademy/wonder-blocks/no-deprecated-wb-token`
 * Run `pnpm lint` in this directory to see the errors.
 */

import * as React from "react";
import {StyleSheet} from "aphrodite";

import {View} from "@khanacademy/wonder-blocks-core";
// ❌ Invalid: `color` and `spacing` are deprecated
import {
    color,
    semanticColor,
    sizing,
    spacing,
} from "@khanacademy/wonder-blocks-tokens";

// ✅ Valid: semanticColor and sizing tokens
export function ValidExample() {
    return <View style={validStyles.root}>Valid</View>;
}

const validStyles = StyleSheet.create({
    root: {
        color: semanticColor.core.foreground.neutral.strong,
        backgroundColor: semanticColor.feedback.critical.subtle.background,
        padding: sizing.size_160,
    },
});

// ❌ Invalid: `color` and `spacing` are deprecated (reported on the import)
export function InvalidExample() {
    return <View style={invalidStyles.root}>Invalid</View>;
}

const invalidStyles = StyleSheet.create({
    root: {
        color: color.offBlack,
        padding: spacing.medium_16,
    },
});

// ❌ Invalid: `semanticColor.status` is deprecated
export function InvalidStatusExample() {
    return <View style={invalidStatusStyles.root}>Invalid status</View>;
}

const invalidStatusStyles = StyleSheet.create({
    root: {
        backgroundColor: semanticColor.status.critical.background,
    },
});
