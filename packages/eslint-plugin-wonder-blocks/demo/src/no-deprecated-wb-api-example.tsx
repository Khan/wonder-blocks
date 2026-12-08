/**
 * This file demonstrates the wonder-blocks ESLint rule:
 * `@khanacademy/wonder-blocks/no-deprecated-wb-api`
 * Run `pnpm lint` in this directory to see the errors.
 */

import * as React from "react";

// ❌ Invalid: `Id` is deprecated
import {Id} from "@khanacademy/wonder-blocks-core";
import {TextArea} from "@khanacademy/wonder-blocks-form";

// ✅ Valid: React's useId hook and TextArea's autoResize prop
export function ValidExample() {
    const id = React.useId();
    const [value, setValue] = React.useState("");
    return (
        <TextArea id={id} value={value} onChange={setValue} autoResize={true} />
    );
}

export function InvalidIdExample() {
    return <Id>{(id) => <input id={id} />}</Id>;
}

// ❌ Invalid: TextArea's `resizeType` prop is deprecated
export function InvalidTextAreaExample() {
    const [value, setValue] = React.useState("");
    return <TextArea value={value} onChange={setValue} resizeType="vertical" />;
}
