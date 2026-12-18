/**
 * This file demonstrates the wonder-blocks ESLint rule:
 * `@khanacademy/wonder-blocks/no-internal-wb-token`
 * Run `pnpm lint` in this directory to see the errors.
 */

import * as React from "react";
import {StyleSheet} from "aphrodite";

import {View} from "@khanacademy/wonder-blocks-core";
import {semanticColor} from "@khanacademy/wonder-blocks-tokens";

// ✅ Valid: semanticColor.core tokens
export function ValidExample() {
    return <View style={validStyles.root}>Valid</View>;
}

const validStyles = StyleSheet.create({
    root: {
        backgroundColor: semanticColor.core.background.instructive.default,
        color: semanticColor.core.foreground.knockout.default,
    },
});

// ❌ Invalid: `semanticColor.action` is meant for WB components only
export function InvalidExample() {
    return <View style={invalidStyles.root}>Invalid</View>;
}

const invalidStyles = StyleSheet.create({
    root: {
        backgroundColor:
            semanticColor.action.primary.progressive.default.background,
        color: semanticColor.action.primary.progressive.default.foreground,
    },
});
