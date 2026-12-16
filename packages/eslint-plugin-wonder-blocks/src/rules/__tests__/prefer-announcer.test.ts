import {RuleTester} from "@typescript-eslint/rule-tester";

import {rules} from "..";
import {ruleTesterConfig} from "./rule-tester-config";

const ruleTester = new RuleTester(ruleTesterConfig);

const ruleName = "prefer-announcer";
const rule = rules[ruleName];

ruleTester.run(ruleName, rule, {
    valid: [
        // Elements that aren't live regions
        {code: `<div />`},
        {code: `<div role="button" />`},
        {code: `<View role="region" aria-label="Results" />`},
        // aria-live="off" isn't a live region
        {code: `<div aria-live="off" />`},
        {code: `<div aria-live="OFF" />`},
        // Dynamic values can't be known
        {code: `<div aria-live={politeness} />`},
        {code: `<div role={role} />`},
        // Spread props after the attribute might override it
        {code: `<div role="alert" {...props} />`},
        {code: `<div aria-live="polite" {...props} />`},
        // Other aria attributes
        {code: `<div aria-atomic="true" aria-relevant="additions" />`},
        // Roles that only mention a live region role later
        {code: `<div role="presentation status" />`},
    ],
    invalid: [
        {
            code: `<div aria-live="polite">{message}</div>`,
            errors: [
                {
                    messageId: "preferAnnouncer",
                    data: {attribute: `aria-live="polite"`},
                },
            ],
        },
        {
            code: `<span aria-live="assertive" />`,
            errors: [
                {
                    messageId: "preferAnnouncer",
                    data: {attribute: `aria-live="assertive"`},
                },
            ],
        },
        {
            code: `<div role="alert">{error}</div>`,
            errors: [
                {
                    messageId: "preferAnnouncer",
                    data: {attribute: `role="alert"`},
                },
            ],
        },
        {
            code: `<div role="status">Saved</div>`,
            errors: [
                {
                    messageId: "preferAnnouncer",
                    data: {attribute: `role="status"`},
                },
            ],
        },
        {
            code: `<ul role="log" />`,
            errors: [
                {messageId: "preferAnnouncer", data: {attribute: `role="log"`}},
            ],
        },
        {
            code: `<div role={"alert"} />`,
            errors: [
                {
                    messageId: "preferAnnouncer",
                    data: {attribute: `role="alert"`},
                },
            ],
        },
        // Fallback roles: the first role is used
        {
            code: `<div role="status alert" />`,
            errors: [
                {
                    messageId: "preferAnnouncer",
                    data: {attribute: `role="status alert"`},
                },
            ],
        },
        // WB components that pass the attribute through to the DOM
        {
            code: `<View role="alert">{error}</View>`,
            errors: [
                {
                    messageId: "preferAnnouncer",
                    data: {attribute: `role="alert"`},
                },
            ],
        },
        {
            code: `<BodyText aria-live="polite">{status}</BodyText>`,
            errors: [
                {
                    messageId: "preferAnnouncer",
                    data: {attribute: `aria-live="polite"`},
                },
            ],
        },
        // Spread props before the attribute don't override it
        {
            code: `<div {...props} role="alert" />`,
            errors: [
                {
                    messageId: "preferAnnouncer",
                    data: {attribute: `role="alert"`},
                },
            ],
        },
        // An element with both is reported once
        {
            code: `<div role="status" aria-live="polite" />`,
            errors: [
                {
                    messageId: "preferAnnouncer",
                    data: {attribute: `aria-live="polite"`},
                },
            ],
        },
    ],
});
