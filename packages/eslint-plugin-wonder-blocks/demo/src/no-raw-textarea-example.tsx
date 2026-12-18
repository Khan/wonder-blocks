/**
 * This file demonstrates the wonder-blocks ESLint rule:
 * `@khanacademy/wonder-blocks/no-raw-textarea`
 * Run `pnpm lint` in this directory to see the errors.
 */

import * as React from "react";

import {addStyle} from "@khanacademy/wonder-blocks-core";
import {TextArea} from "@khanacademy/wonder-blocks-form";

// ✅ Valid: WB TextArea handles focus styles, validation, and theming
export function ValidTextAreaExample() {
    const [value, setValue] = React.useState("");
    return <TextArea value={value} onChange={setValue} />;
}

// ❌ Invalid: raw <textarea>
export function InvalidRawTextareaExample() {
    return <textarea />;
}

// ❌ Invalid: addStyle("textarea") wrapper
const StyledTextarea = addStyle("textarea");

export function InvalidStyledTextareaExample() {
    return <StyledTextarea rows={4} />;
}
