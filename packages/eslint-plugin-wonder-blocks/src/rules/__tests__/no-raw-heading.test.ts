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
        // addStyle versions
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
