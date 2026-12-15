/**
 * This file demonstrates the wonder-blocks ESLint rule:
 * `@khanacademy/wonder-blocks/no-raw-switch-input`
 * Run `pnpm lint` in this directory to see the errors.
 */

import * as React from "react";

import {addStyle} from "@khanacademy/wonder-blocks-core";
import Switch from "@khanacademy/wonder-blocks-switch";

// ✅ Valid: WB Switch handles on/off styles, focus styles, and theming
export function ValidSwitchExample() {
    const [checked, setChecked] = React.useState(false);
    return (
        <Switch
            aria-label="Dark mode"
            checked={checked}
            onChange={setChecked}
        />
    );
}

// ✅ Valid: other input types aren't flagged
export function ValidHiddenInputExample() {
    return <input type="hidden" name="hiddenField" value="value" />;
}

// ❌ Invalid: raw <input type="checkbox" role="switch">
export function InvalidRawSwitchExample() {
    return <input type="checkbox" role="switch" />;
}

// ❌ Invalid: addStyle("input") wrapper used as a switch
const StyledInput = addStyle("input");

export function InvalidStyledSwitchExample() {
    return <StyledInput type="checkbox" role="switch" />;
}
