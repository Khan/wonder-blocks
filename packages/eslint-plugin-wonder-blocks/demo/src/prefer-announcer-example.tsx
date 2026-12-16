/**
 * This file demonstrates the wonder-blocks ESLint rule:
 * `@khanacademy/wonder-blocks/prefer-announcer`
 * Run `pnpm lint` in this directory to see the errors.
 */

import * as React from "react";

import {announceMessage} from "@khanacademy/wonder-blocks-announcer";
import Button from "@khanacademy/wonder-blocks-button";
import {View} from "@khanacademy/wonder-blocks-core";

// ✅ Valid: announceMessage announces the message to screen readers
export function ValidAnnouncerExample() {
    return (
        <Button onClick={() => announceMessage({message: "Saved"})}>
            Save
        </Button>
    );
}

// ✅ Valid: aria-live="off" isn't a live region
export function ValidAriaLiveOffExample() {
    return <div aria-live="off">Not announced</div>;
}

// ❌ Invalid: hand-made live region with aria-live
export function InvalidAriaLiveExample({message}: {message: string}) {
    return <div aria-live="polite">{message}</div>;
}

// ❌ Invalid: hand-made live region with role="alert"
export function InvalidRoleAlertExample({error}: {error: string}) {
    return <View role="alert">{error}</View>;
}
