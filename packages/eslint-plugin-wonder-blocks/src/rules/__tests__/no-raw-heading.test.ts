import {RuleTester} from "@typescript-eslint/rule-tester";

import {rules} from "..";
import {ruleTesterConfig} from "./rule-tester-config";

const ruleTester = new RuleTester(ruleTesterConfig);

const ruleName = "no-raw-heading";
const rule = rules[ruleName];

ruleTester.run(ruleName, rule, {
    valid: [
        // Other elements are not flagged
        {code: `<div />`},
        {code: `<p>text</p>`},
        {code: `<header />`},
        {code: `<hgroup />`},
        // WB Heading is allowed
        {code: `<Heading tag="h2">Title</Heading>`},
        // Member expressions (e.g. namespaced components) are not flagged
        {code: `<Foo.h1>x</Foo.h1>`},
        // addStyle of other elements is allowed
        {
            code: `
                const StyledDiv = addStyle("div");
                function C() { return <StyledDiv />; }
            `,
        },
    ],
    invalid: [
        // Each heading level
        {
            code: `<h1>Title</h1>`,
            errors: [
                {
                    messageId: "noRawHeading",
                    data: {element: "<h1>", tag: "h1"},
                },
            ],
        },
        {
            code: `<h2>Title</h2>`,
            errors: [
                {
                    messageId: "noRawHeading",
                    data: {element: "<h2>", tag: "h2"},
                },
            ],
        },
        {
            code: `<h3>Title</h3>`,
            errors: [
                {
                    messageId: "noRawHeading",
                    data: {element: "<h3>", tag: "h3"},
                },
            ],
        },
        {
            code: `<h4>Title</h4>`,
            errors: [
                {
                    messageId: "noRawHeading",
                    data: {element: "<h4>", tag: "h4"},
                },
            ],
        },
        {
            code: `<h5>Title</h5>`,
            errors: [
                {
                    messageId: "noRawHeading",
                    data: {element: "<h5>", tag: "h5"},
                },
            ],
        },
        {
            code: `<h6>Title</h6>`,
            errors: [
                {
                    messageId: "noRawHeading",
                    data: {element: "<h6>", tag: "h6"},
                },
            ],
        },
        // Other props don't change the result
        {
            code: `<h6 className="x">Title</h6>`,
            errors: [
                {
                    messageId: "noRawHeading",
                    data: {element: "<h6>", tag: "h6"},
                },
            ],
        },
        {
            code: `<div><h2>A</h2><h3>B</h3></div>`,
            errors: [
                {messageId: "noRawHeading", data: {element: "<h2>", tag: "h2"}},
                {messageId: "noRawHeading", data: {element: "<h3>", tag: "h3"}},
            ],
        },
        // addStyle versions of each heading level
        {
            code: `
                const StyledH1 = addStyle("h1");
                function C() { return <StyledH1>Hi</StyledH1>; }
            `,
            errors: [
                {
                    messageId: "noRawHeading",
                    data: {element: "<StyledH1>", tag: "h1"},
                },
            ],
        },
        {
            code: `
                const StyledH2 = addStyle("h2");
                function C() { return <StyledH2>Hi</StyledH2>; }
            `,
            errors: [
                {
                    messageId: "noRawHeading",
                    data: {element: "<StyledH2>", tag: "h2"},
                },
            ],
        },
        {
            code: `
                const StyledH3 = addStyle("h3");
                function C() { return <StyledH3>Hi</StyledH3>; }
            `,
            errors: [
                {
                    messageId: "noRawHeading",
                    data: {element: "<StyledH3>", tag: "h3"},
                },
            ],
        },
        {
            code: `
                const StyledH4 = addStyle("h4");
                function C() { return <StyledH4>Hi</StyledH4>; }
            `,
            errors: [
                {
                    messageId: "noRawHeading",
                    data: {element: "<StyledH4>", tag: "h4"},
                },
            ],
        },
        {
            code: `
                const StyledH5 = addStyle("h5");
                function C() { return <StyledH5>Hi</StyledH5>; }
            `,
            errors: [
                {
                    messageId: "noRawHeading",
                    data: {element: "<StyledH5>", tag: "h5"},
                },
            ],
        },
        {
            code: `
                const StyledH6 = addStyle("h6");
                function C() { return <StyledH6>Hi</StyledH6>; }
            `,
            errors: [
                {
                    messageId: "noRawHeading",
                    data: {element: "<StyledH6>", tag: "h6"},
                },
            ],
        },
        {
            // Declared below where it's used
            code: `
                function C() { return <StyledTitle>Hi</StyledTitle>; }
                const StyledTitle = addStyle("h4");
            `,
            errors: [
                {
                    messageId: "noRawHeading",
                    data: {element: "<StyledTitle>", tag: "h4"},
                },
            ],
        },
    ],
});
