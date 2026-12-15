/**
 * This file demonstrates the wonder-blocks ESLint rule:
 * `@khanacademy/wonder-blocks/no-raw-text-input`
 * Run `pnpm lint` in this directory to see the errors.
 */

import * as React from "react";

import {addStyle} from "@khanacademy/wonder-blocks-core";
import {TextField} from "@khanacademy/wonder-blocks-form";

// ✅ Valid: WB TextField handles focus styles, validation, and theming
export function ValidTextFieldExample() {
    const [value, setValue] = React.useState("");
    return <TextField value={value} onChange={setValue} />;
}

// ✅ Valid: input types TextField doesn't replace aren't flagged
export function ValidHiddenInputExample() {
    return <input type="hidden" name="courseId" value="course-123" />;
}

// ❌ Invalid: raw <input> without a type is a text input
export function InvalidRawInputExample() {
    return <input />;
}

// ❌ Invalid: raw <input type="email">
export function InvalidRawEmailInputExample() {
    return <input type="email" />;
}

// ❌ Invalid: addStyle("input") wrapper used as a text input
const StyledInput = addStyle("input");

export function InvalidStyledInputExample() {
    return <StyledInput type="password" />;
}
