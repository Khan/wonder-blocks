/**
 * This file demonstrates the wonder-blocks ESLint rule:
 * `@khanacademy/wonder-blocks/no-raw-search-input`
 * Run `pnpm lint` in this directory to see the errors.
 */

import * as React from "react";

import {addStyle} from "@khanacademy/wonder-blocks-core";
import SearchField from "@khanacademy/wonder-blocks-search-field";

// ✅ Valid: WB SearchField has a search icon, a clear button, and focus styles
export function ValidSearchFieldExample() {
    const [value, setValue] = React.useState("");
    return <SearchField value={value} onChange={setValue} />;
}

// ❌ Invalid: raw <input type="search">
export function InvalidRawSearchInputExample() {
    return <input type="search" />;
}

// ❌ Invalid: addStyle("input") wrapper used as a search input
const StyledInput = addStyle("input");

export function InvalidStyledSearchInputExample() {
    return <StyledInput type="search" />;
}
