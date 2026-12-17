/**
 * This file demonstrates the wonder-blocks ESLint rule:
 * `@khanacademy/wonder-blocks/no-raw-heading`
 * Run `pnpm lint` in this directory to see the errors.
 */

import * as React from "react";

import {addStyle} from "@khanacademy/wonder-blocks-core";
import {Heading} from "@khanacademy/wonder-blocks-typography";

// ✅ Valid: Heading with a tag for the document outline
export function ValidHeadingExample() {
    return (
        <Heading tag="h2" size="xlarge">
            Unit 1
        </Heading>
    );
}

// ❌ Invalid: raw <h2>
export function InvalidRawHeadingExample() {
    return <h2>Unit 1</h2>;
}

// ❌ Invalid: addStyle("h3") wrapper
const StyledHeading = addStyle("h3");

export function InvalidStyledHeadingExample() {
    return <StyledHeading>Lesson 1</StyledHeading>;
}
