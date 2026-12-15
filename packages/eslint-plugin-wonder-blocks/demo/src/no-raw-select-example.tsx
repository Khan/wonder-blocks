/**
 * This file demonstrates the wonder-blocks ESLint rule:
 * `@khanacademy/wonder-blocks/no-raw-select`
 * Run `pnpm lint` in this directory to see the errors.
 */

import * as React from "react";

import {addStyle} from "@khanacademy/wonder-blocks-core";
import {OptionItem, SingleSelect} from "@khanacademy/wonder-blocks-dropdown";

// ✅ Valid: WB SingleSelect handles focus styles, keyboard navigation, and theming
export function ValidSingleSelectExample() {
    const [value, setValue] = React.useState("");
    return (
        <SingleSelect
            placeholder="Choose a fruit"
            selectedValue={value}
            onChange={setValue}
        >
            <OptionItem label="Pear" value="pear" />
            <OptionItem label="Mango" value="mango" />
        </SingleSelect>
    );
}

// ❌ Invalid: raw <select>, use SingleSelect
export function InvalidRawSelectExample() {
    return (
        <select>
            <option value="pear">Pear</option>
            <option value="mango">Mango</option>
        </select>
    );
}

// ❌ Invalid: raw <select multiple>, use MultiSelect
export function InvalidRawMultipleSelectExample() {
    return (
        <select multiple>
            <option value="pear">Pear</option>
            <option value="mango">Mango</option>
        </select>
    );
}

// ❌ Invalid: addStyle("select") wrapper
const StyledSelect = addStyle("select");

export function InvalidStyledSelectExample() {
    return <StyledSelect />;
}
