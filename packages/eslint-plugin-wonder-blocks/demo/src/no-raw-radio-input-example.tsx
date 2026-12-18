/**
 * This file demonstrates the wonder-blocks ESLint rule:
 * `@khanacademy/wonder-blocks/no-raw-radio-input`
 * Run `pnpm lint` in this directory to see the errors.
 */

import * as React from "react";

import {addStyle} from "@khanacademy/wonder-blocks-core";
import {Choice, RadioGroup} from "@khanacademy/wonder-blocks-form";

// ✅ Valid: WB RadioGroup handles labels, focus styles, and theming
export function ValidRadioGroupExample() {
    const [size, setSize] = React.useState("small");
    return (
        <RadioGroup
            groupName="size"
            label="Size"
            selectedValue={size}
            onChange={setSize}
        >
            <Choice label="Small" value="small" />
            <Choice label="Large" value="large" />
        </RadioGroup>
    );
}

// ✅ Valid: other input types aren't flagged
export function ValidHiddenInputExample() {
    return <input type="hidden" name="hiddenField" value="value" />;
}

// ❌ Invalid: raw <input type="radio">
export function InvalidRawRadioExample() {
    return <input type="radio" name="size" value="small" />;
}

// ❌ Invalid: addStyle("input") wrapper used as a radio button
const StyledInput = addStyle("input");

export function InvalidStyledRadioExample() {
    return <StyledInput type="radio" name="size" value="large" />;
}
