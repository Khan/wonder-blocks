/**
 * This file demonstrates the wonder-blocks ESLint rule:
 * `@khanacademy/wonder-blocks/no-invalid-token-modifications`
 * Run `pnpm lint` in this directory to see the errors.
 */

import {StyleSheet} from "aphrodite";

import {semanticColor, sizing} from "@khanacademy/wonder-blocks-tokens";

// ✅ Valid: tokens used directly, or combined with calc()
export const validStyles = StyleSheet.create({
    container: {
        marginBlock: `calc(-1 * ${sizing.size_080})`,
        padding: `${sizing.size_040} ${sizing.size_080}`,
        width: `calc(${sizing.size_080} * 2)`,
        border: `1px solid ${semanticColor.core.border.neutral.default}`,
        borderColor: `color-mix(in srgb, ${semanticColor.core.border.neutral.default} 50%, transparent)`,
    },
});

// ❌ Invalid: negating a token
export const negatedStyles = StyleSheet.create({
    container: {marginBlock: -sizing.size_080},
});

// ❌ Invalid: a unit after a token
export const unitStyles = StyleSheet.create({
    container: {padding: `${sizing.size_040}px ${sizing.size_080}px`},
});

// ❌ Invalid: math operators on tokens
export const mathStyles = StyleSheet.create({
    container: {
        // @ts-expect-error - TypeScript reports `-`, `*`, `/` and `%` on strings too
        width: sizing.size_080 * 2,
        height: sizing.size_160 + sizing.size_080,
    },
});

// ❌ Invalid: converting a token to a number
export const numberStyles = StyleSheet.create({
    container: {width: Number(sizing.size_080) * 2},
});

// ❌ Invalid: a hex alpha after a color token
export const colorStyles = StyleSheet.create({
    container: {
        borderColor: `${semanticColor.core.border.neutral.default}80`,
    },
});
