/**
 * This file demonstrates the wonder-blocks ESLint rule:
 * `@khanacademy/wonder-blocks/no-raw-label`
 * Run `pnpm lint` in this directory to see the errors.
 */

import * as React from "react";

import {addStyle} from "@khanacademy/wonder-blocks-core";
import {Checkbox, TextField} from "@khanacademy/wonder-blocks-form";
import {LabeledField} from "@khanacademy/wonder-blocks-labeled-field";
import {BodyText} from "@khanacademy/wonder-blocks-typography";

// ✅ Valid: LabeledField connects the label, description and error to the field
export function ValidLabeledFieldExample() {
    const [name, setName] = React.useState("");
    return (
        <LabeledField
            label="Name"
            field={<TextField value={name} onChange={setName} />}
        />
    );
}

// ✅ Valid: Checkbox takes its own label prop
export function ValidCheckboxExample() {
    const [checked, setChecked] = React.useState(false);
    return (
        <Checkbox label="Remember me" checked={checked} onChange={setChecked} />
    );
}

// ❌ Invalid: raw <label>
export function InvalidRawLabelExample() {
    const [name, setName] = React.useState("");
    return (
        <>
            <label htmlFor="name">Name</label>
            <TextField id="name" value={name} onChange={setName} />
        </>
    );
}

// ❌ Invalid: addStyle("label") wrapper
const StyledLabel = addStyle("label");

export function InvalidStyledLabelExample() {
    return <StyledLabel htmlFor="email">Email</StyledLabel>;
}

// ❌ Invalid: tag="label"
export function InvalidLabelTagExample() {
    return (
        <BodyText tag="label" htmlFor="email">
            Email
        </BodyText>
    );
}
