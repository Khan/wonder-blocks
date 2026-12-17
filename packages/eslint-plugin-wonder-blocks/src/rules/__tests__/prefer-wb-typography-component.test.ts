import {RuleTester} from "@typescript-eslint/rule-tester";

import {rules} from "..";
import {ruleTesterConfig} from "./rule-tester-config";

const ruleTester = new RuleTester(ruleTesterConfig);

const ruleName = "prefer-wb-typography-component";
const rule = rules[ruleName];

ruleTester.run(ruleName, rule, {
    valid: [
        // Other elements are not flagged
        {code: `<div />`},
        {code: `<span>text</span>`},
        {code: `<pre>code</pre>`},
        {code: `<header />`},
        // WB typography components are allowed
        {code: `<BodyText>Hello</BodyText>`},
        {code: `<Heading tag="h2">Title</Heading>`},
        // Member expressions (e.g. namespaced components) are not flagged
        {code: `<Foo.p>x</Foo.p>`},
        {code: `<Foo.h1>x</Foo.h1>`},
        // addStyle of other elements is allowed
        {
            code: `
                const StyledDiv = addStyle("div");
                function C() { return <StyledDiv />; }
            `,
        },
        // Text from other packages is not flagged
        {
            code: `
                import {Text} from "./my-text";
                function C() { return <Text>Hi</Text>; }
            `,
        },
        {code: `<Text>Hi</Text>`},
        {
            code: `
                import * as core from "@khanacademy/wonder-blocks-core";
                function C() { return <core.View>Hi</core.View>; }
            `,
        },
        // Other core exports are not flagged
        {
            code: `
                import {View} from "@khanacademy/wonder-blocks-core";
                function C() { return <View>Hi</View>; }
            `,
        },
        // A local Text that shadows the import is not flagged
        {
            code: `
                import {Text} from "@khanacademy/wonder-blocks-core";
                function C({Text}) { return <Text>Hi</Text>; }
            `,
        },
    ],
    invalid: [
        {
            code: `<p>Hello</p>`,
            errors: [{messageId: "rawParagraph", data: {element: "<p>"}}],
        },
        {
            code: `<h1>Title</h1>`,
            errors: [
                {
                    messageId: "rawHeading",
                    data: {element: "<h1>", tag: "h1"},
                },
            ],
        },
        {
            code: `<h6 className="x">Title</h6>`,
            errors: [
                {
                    messageId: "rawHeading",
                    data: {element: "<h6>", tag: "h6"},
                },
            ],
        },
        {
            code: `<div><h2>A</h2><p>B</p><h3>C</h3></div>`,
            errors: [
                {messageId: "rawHeading", data: {element: "<h2>", tag: "h2"}},
                {messageId: "rawParagraph", data: {element: "<p>"}},
                {messageId: "rawHeading", data: {element: "<h3>", tag: "h3"}},
            ],
        },
        // addStyle versions
        {
            code: `
                const StyledP = addStyle("p");
                function C() { return <StyledP>Hi</StyledP>; }
            `,
            errors: [{messageId: "rawParagraph", data: {element: "<StyledP>"}}],
        },
        {
            // Declared below where it's used
            code: `
                function C() { return <StyledTitle>Hi</StyledTitle>; }
                const StyledTitle = addStyle("h4");
            `,
            errors: [
                {
                    messageId: "rawHeading",
                    data: {element: "<StyledTitle>", tag: "h4"},
                },
            ],
        },
        // Text from wonder-blocks-core
        {
            code: `
                import {Text} from "@khanacademy/wonder-blocks-core";
                function C() { return <Text>Hi</Text>; }
            `,
            errors: [{messageId: "coreText", line: 3}],
        },
        {
            code: `
                import {Text as CoreText, View} from "@khanacademy/wonder-blocks-core";
                function C() {
                    return <View><CoreText tag="h2">A</CoreText><CoreText>B</CoreText></View>;
                }
            `,
            errors: [{messageId: "coreText"}, {messageId: "coreText"}],
        },
        {
            code: `
                import * as core from "@khanacademy/wonder-blocks-core";
                function C() { return <core.Text>Hi</core.Text>; }
            `,
            errors: [{messageId: "coreText", line: 3}],
        },
        // Raw elements inside core Text are reported too
        {
            code: `
                import {Text} from "@khanacademy/wonder-blocks-core";
                function C() { return <Text><p>Hi</p></Text>; }
            `,
            errors: [{messageId: "coreText"}, {messageId: "rawParagraph"}],
        },
    ],
});
