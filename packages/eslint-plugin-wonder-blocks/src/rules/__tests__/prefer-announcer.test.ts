import {RuleTester} from "@typescript-eslint/rule-tester";

import {rules} from "..";
import {ruleTesterConfig} from "./rule-tester-config";

const ruleTester = new RuleTester(ruleTesterConfig);

const ruleName = "prefer-announcer";
const rule = rules[ruleName];

ruleTester.run(ruleName, rule, {
    valid: [
        // Live regions that are always rendered, with content that changes
        {code: `<div aria-live="polite">{message}</div>`},
        {code: `<View role="status">{count} results</View>`},
        {code: `<ul role="log">{items}</ul>`},
        {
            code: `<div aria-live="polite">{error && <BodyText>{error}</BodyText>}</div>`,
        },
        {
            code: `<View role="alert">{error ? <BodyText>{error}</BodyText> : null}</View>`,
        },
        {
            code: `function C() { return <div role="status">{message}</div>; }`,
        },
        {code: `const C = () => <div role="alert">{error}</div>;`},
        // Elements that aren't live regions, even when rendered conditionally
        {code: `<>{show && <div />}</>`},
        {code: `<>{show && <div role="button" />}</>`},
        {code: `<>{show && <View role="region" aria-label="Results" />}</>`},
        // aria-live="off" turns announcements off, including for live roles
        {code: `<>{show && <div aria-live="off" />}</>`},
        {code: `<>{show && <div aria-live="OFF" />}</>`},
        {code: `<>{show && <ul role="log" aria-live="off" />}</>`},
        // Dynamic values can't be known
        {code: `<>{show && <div aria-live={politeness} />}</>`},
        {code: `<>{show && <div role={role} />}</>`},
        // Spread props after the attribute might override it
        {code: `<>{show && <div role="alert" {...props} />}</>`},
        // The condition itself isn't rendered
        {code: `<>{(<div role="alert" />) ? a : b}</>`},
        // Roles that only mention a live region role later
        {code: `<>{show && <div role="presentation status" />}</>`},
        // Callbacks other than .map
        {
            code: `items.forEach((item) => <div role="status">{item}</div>);`,
        },
    ],
    invalid: [
        // Rendered with &&, || and ??
        {
            code: `<>{error && <div role="alert">{error}</div>}</>`,
            errors: [
                {
                    messageId: "preferAnnouncer",
                    data: {attribute: `role="alert"`},
                },
            ],
        },
        {
            code: `<>{message || <span aria-live="assertive">Empty</span>}</>`,
            errors: [
                {
                    messageId: "preferAnnouncer",
                    data: {attribute: `aria-live="assertive"`},
                },
            ],
        },
        {
            code: `<>{message ?? <div role="status">Loading</div>}</>`,
            errors: [
                {
                    messageId: "preferAnnouncer",
                    data: {attribute: `role="status"`},
                },
            ],
        },
        // Either branch of a ternary
        {
            code: `<>{isError ? <View role="status">Failed</View> : <Results />}</>`,
            errors: [
                {
                    messageId: "preferAnnouncer",
                    data: {attribute: `role="status"`},
                },
            ],
        },
        {
            code: `<>{isLoading ? <Spinner /> : <BodyText aria-live="polite">Done</BodyText>}</>`,
            errors: [
                {
                    messageId: "preferAnnouncer",
                    data: {attribute: `aria-live="polite"`},
                },
            ],
        },
        // A conditional return
        {
            code: `function C() { return isError ? <div role="alert">Failed</div> : null; }`,
            errors: [
                {
                    messageId: "preferAnnouncer",
                    data: {attribute: `role="alert"`},
                },
            ],
        },
        // Nested inside a conditionally rendered element
        {
            code: `<>{error && <View><div role="alert">{error}</div></View>}</>`,
            errors: [
                {
                    messageId: "preferAnnouncer",
                    data: {attribute: `role="alert"`},
                },
            ],
        },
        {
            code: `<>{error && (<><Icon /><div aria-live="polite">{error}</div></>)}</>`,
            errors: [
                {
                    messageId: "preferAnnouncer",
                    data: {attribute: `aria-live="polite"`},
                },
            ],
        },
        // Rendered from a .map callback
        {
            code: `<>{items.map((item) => <div key={item.id} role="status">{item.text}</div>)}</>`,
            errors: [
                {
                    messageId: "preferAnnouncer",
                    data: {attribute: `role="status"`},
                },
            ],
        },
        {
            code: `<>{items.map(function (item) { return <div role="alert">{item}</div>; })}</>`,
            errors: [
                {
                    messageId: "preferAnnouncer",
                    data: {attribute: `role="alert"`},
                },
            ],
        },
        // Fallback roles: the first role is used
        {
            code: `<>{show && <div role="status alert" />}</>`,
            errors: [
                {
                    messageId: "preferAnnouncer",
                    data: {attribute: `role="status alert"`},
                },
            ],
        },
        {
            code: `<>{show && <ul role={"log"} />}</>`,
            errors: [
                {messageId: "preferAnnouncer", data: {attribute: `role="log"`}},
            ],
        },
        // Spread props before the attribute don't override it
        {
            code: `<>{show && <div {...props} role="alert" />}</>`,
            errors: [
                {
                    messageId: "preferAnnouncer",
                    data: {attribute: `role="alert"`},
                },
            ],
        },
        // An element with both is reported once
        {
            code: `<>{show && <div role="status" aria-live="polite" />}</>`,
            errors: [
                {
                    messageId: "preferAnnouncer",
                    data: {attribute: `aria-live="polite"`},
                },
            ],
        },
    ],
});
