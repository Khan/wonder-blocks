/**
 * This file demonstrates the wonder-blocks ESLint rule:
 * `@khanacademy/wonder-blocks/no-raw-checkbox-input`
 * Run `pnpm lint` in this directory to see the errors.
 */

import * as React from "react";

import {addStyle} from "@khanacademy/wonder-blocks-core";
import {Checkbox, CheckboxGroup, Choice} from "@khanacademy/wonder-blocks-form";

// ✅ Valid: WB Checkbox handles labels, focus styles, and theming
export function ValidCheckboxExample() {
    const [checked, setChecked] = React.useState(false);
    return (
        <Checkbox label="Remember me" checked={checked} onChange={setChecked} />
    );
}

// ✅ Valid: WB CheckboxGroup for a group of options
export function ValidCheckboxGroupExample() {
    const [values, setValues] = React.useState<Array<string>>([]);
    return (
        <CheckboxGroup
            groupName="fruits"
            label="Fruits"
            selectedValues={values}
            onChange={setValues}
        >
            <Choice label="Apple" value="apple" />
            <Choice label="Banana" value="banana" />
        </CheckboxGroup>
    );
}

// ❌ Invalid: raw <input type="checkbox">
export function InvalidRawCheckboxExample() {
    return <input type="checkbox" />;
}

// ❌ Invalid: addStyle("input") wrapper used as a checkbox
const StyledInput = addStyle("input");

export function InvalidStyledCheckboxExample() {
    return <StyledInput type="checkbox" />;
}
