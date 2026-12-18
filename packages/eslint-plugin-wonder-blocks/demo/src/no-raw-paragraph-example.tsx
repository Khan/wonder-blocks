/**
 * This file demonstrates the wonder-blocks ESLint rule:
 * `@khanacademy/wonder-blocks/no-raw-paragraph`
 * Run `pnpm lint` in this directory to see the errors.
 */

import * as React from "react";

import {addStyle} from "@khanacademy/wonder-blocks-core";
import {BodyText} from "@khanacademy/wonder-blocks-typography";

// ✅ Valid: BodyText renders a <p> with the font tokens
export function ValidBodyTextExample() {
    return <BodyText>Practice makes progress.</BodyText>;
}

// ❌ Invalid: raw <p>
export function InvalidRawParagraphExample() {
    return <p>Practice makes progress.</p>;
}

// ❌ Invalid: addStyle("p") wrapper
const StyledP = addStyle("p");

export function InvalidStyledParagraphExample() {
    return <StyledP>Practice makes progress.</StyledP>;
}
