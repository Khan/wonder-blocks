/**
 * This file demonstrates the wonder-blocks ESLint rule:
 * `@khanacademy/wonder-blocks/prefer-announcer`
 * Run `pnpm lint` in this directory to see the errors.
 */

import * as React from "react";

import {announceMessage} from "@khanacademy/wonder-blocks-announcer";
import Button from "@khanacademy/wonder-blocks-button";
import {View} from "@khanacademy/wonder-blocks-core";
import {BodyText} from "@khanacademy/wonder-blocks-typography";

// ✅ Valid: announceMessage announces the message to screen readers
export function ValidAnnouncerExample() {
    return (
        <Button onClick={() => announceMessage({message: "Saved"})}>
            Save
        </Button>
    );
}

// ✅ Valid: the live region is always rendered, and only its content changes
export function ValidPersistentLiveRegionExample({error}: {error?: string}) {
    return (
        <View aria-live="polite">{error && <BodyText>{error}</BodyText>}</View>
    );
}

// ❌ Invalid: the live region mounts with its content
export function InvalidConditionalAlertExample({error}: {error?: string}) {
    return <>{error && <View role="alert">{error}</View>}</>;
}

// ❌ Invalid: the live region mounts with its content in a ternary
export function InvalidTernaryStatusExample({isLoading}: {isLoading: boolean}) {
    return isLoading ? <div role="status">Loading…</div> : <div>Done</div>;
}
