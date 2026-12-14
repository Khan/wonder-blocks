import {RuleTester} from "@typescript-eslint/rule-tester";
import {ESLintUtils} from "@typescript-eslint/utils";

import {createRawElementListeners} from "../raw-element-utils";

const ruleTester = new RuleTester({
    languageOptions: {
        parserOptions: {
            ecmaVersion: 6,
            sourceType: "module",
            ecmaFeatures: {
                jsx: true,
            },
        },
    },
});

// A rule that reports every raw element the helper finds, with its tag and
// display name, so the tests can check what the helper passes to rules.
const testRule = ESLintUtils.RuleCreator.withoutDocs({
    meta: {
        messages: {
            rawElement: "{{tagName}} {{displayName}}",
        },
        schema: [],
        type: "suggestion",
    },
    create(context) {
        return createRawElementListeners(
            ["a", "input"],
            ({node, tagName, displayName}) => {
                context.report({
                    node,
                    messageId: "rawElement",
                    data: {tagName, displayName},
                });
            },
        );
    },
    defaultOptions: [],
});

ruleTester.run("createRawElementListeners", testRule, {
    valid: [
        // Tags that weren't asked for
        {code: `<div />`},
        {code: `<button />`},
        // Components, including ones named like a tag in another case
        {code: `<Link href="/x" />`},
        {code: `<A />`},
        // Member expressions
        {code: `<Foo.a />`},
        // addStyle of tags that weren't asked for
        {
            code: `
                const StyledDiv = addStyle("div");
                function C() { return <StyledDiv />; }
            `,
        },
        // addStyle with a non-literal tag
        {
            code: `
                const Styled = addStyle(tag);
                function C() { return <Styled />; }
            `,
        },
        // Other functions called with a tag
        {
            code: `
                const Styled = makeStyled("a");
                function C() { return <Styled />; }
            `,
        },
    ],
    invalid: [
        {
            code: `<a />`,
            errors: [
                {
                    messageId: "rawElement",
                    data: {tagName: "a", displayName: "<a>"},
                },
            ],
        },
        {
            code: `<input type="text" />`,
            errors: [
                {
                    messageId: "rawElement",
                    data: {tagName: "input", displayName: "<input>"},
                },
            ],
        },
        {
            code: `
                const StyledLink = addStyle("a");
                function C() { return <StyledLink />; }
            `,
            errors: [
                {
                    messageId: "rawElement",
                    data: {tagName: "a", displayName: "<StyledLink>"},
                },
            ],
        },
        {
            code: `
                const StyledInput = addStyle("input", styles.input);
                function C() { return <StyledInput />; }
            `,
            errors: [
                {
                    messageId: "rawElement",
                    data: {tagName: "input", displayName: "<StyledInput>"},
                },
            ],
        },
        // addStyle component declared below where it's used
        {
            code: `
                function C() { return <StyledLink />; }
                const StyledLink = addStyle("a");
            `,
            errors: [
                {
                    messageId: "rawElement",
                    data: {tagName: "a", displayName: "<StyledLink>"},
                },
            ],
        },
    ],
});
