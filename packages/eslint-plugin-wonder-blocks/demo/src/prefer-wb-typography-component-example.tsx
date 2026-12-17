/**
 * This file demonstrates the wonder-blocks ESLint rule:
 * `@khanacademy/wonder-blocks/prefer-wb-typography-component`
 * Run `pnpm lint` in this directory to see the errors.
 */

import * as React from "react";

import {addStyle, Text} from "@khanacademy/wonder-blocks-core";
import {BodyText, Heading} from "@khanacademy/wonder-blocks-typography";

// ✅ Valid: BodyText renders a <p> with the font tokens
export function ValidBodyTextExample() {
    return <BodyText>Practice makes progress.</BodyText>;
}

// ✅ Valid: Heading with a tag for the document outline
export function ValidHeadingExample() {
    return (
        <Heading tag="h2" size="xlarge">
            Unit 1
        </Heading>
    );
}

// ❌ Invalid: raw <p>
export function InvalidRawParagraphExample() {
    return <p>Practice makes progress.</p>;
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

// ❌ Invalid: Text from wonder-blocks-core
export function InvalidCoreTextExample() {
    return <Text tag="p">Practice makes progress.</Text>;
}
