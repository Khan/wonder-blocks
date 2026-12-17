import {RuleTester} from "@typescript-eslint/rule-tester";

import {rules} from "..";
import {ruleTesterConfig} from "./rule-tester-config";

const ruleTester = new RuleTester(ruleTesterConfig);

const ruleName = "no-raw-paragraph";
const rule = rules[ruleName];

ruleTester.run(ruleName, rule, {
    valid: [
        // Other elements are not flagged
        {code: `<div />`},
        {code: `<span>text</span>`},
        {code: `<pre>code</pre>`},
        {code: `<h1>Title</h1>`},
        // WB BodyText is allowed
        {code: `<BodyText>Hello</BodyText>`},
        {code: `<BodyText tag="span">Hello</BodyText>`},
        // Member expressions (e.g. namespaced components) are not flagged
        {code: `<Foo.p>x</Foo.p>`},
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
            code: `<p>Hello</p>`,
            errors: [{messageId: "noRawParagraph", data: {element: "<p>"}}],
        },
        {
            code: `<p className="intro">Hello</p>`,
            errors: [{messageId: "noRawParagraph", data: {element: "<p>"}}],
        },
        {
            code: `<div><p>A</p><p>B</p></div>`,
            errors: [
                {messageId: "noRawParagraph", data: {element: "<p>"}},
                {messageId: "noRawParagraph", data: {element: "<p>"}},
            ],
        },
        // addStyle versions
        {
            code: `
                const StyledP = addStyle("p");
                function C() { return <StyledP>Hi</StyledP>; }
            `,
            errors: [
                {messageId: "noRawParagraph", data: {element: "<StyledP>"}},
            ],
        },
        {
            // Declared below where it's used
            code: `
                function C() { return <Intro>Hi</Intro>; }
                const Intro = addStyle("p");
            `,
            errors: [{messageId: "noRawParagraph", data: {element: "<Intro>"}}],
        },
    ],
});
