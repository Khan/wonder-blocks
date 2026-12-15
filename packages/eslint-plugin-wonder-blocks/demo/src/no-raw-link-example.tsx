/**
 * This file demonstrates the wonder-blocks ESLint rule:
 * `@khanacademy/wonder-blocks/no-raw-link`
 * Run `pnpm lint` in this directory to see the errors.
 */

import * as React from "react";

import Button from "@khanacademy/wonder-blocks-button";
import {addStyle} from "@khanacademy/wonder-blocks-core";
import Link from "@khanacademy/wonder-blocks-link";

// ✅ Valid: WB Link handles focus styles, routing, and external links
export function ValidLinkExample() {
    return <Link href="/courses">Courses</Link>;
}

// ✅ Valid: WB Button with href for a link that looks like a button
export function ValidButtonLinkExample() {
    return <Button href="/signup">Sign up</Button>;
}

// ✅ Valid: anchor targets without href aren't links
export function ValidAnchorTargetExample() {
    return <a id="section-1" />;
}

// ❌ Invalid: raw <a href>
export function InvalidRawLinkExample() {
    return <a href="/courses">Courses</a>;
}

// ❌ Invalid: addStyle("a") wrapper with href
const StyledLink = addStyle("a");

export function InvalidStyledLinkExample() {
    return <StyledLink href="/courses">Courses</StyledLink>;
}
