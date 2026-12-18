import {RuleTester} from "@typescript-eslint/rule-tester";

import {rules} from "..";
import {ruleTesterConfig} from "./rule-tester-config";

const ruleTester = new RuleTester(ruleTesterConfig);

const ruleName = "no-raw-textarea";
const rule = rules[ruleName];

ruleTester.run(ruleName, rule, {
    valid: [
        // Other elements are not flagged
        {code: `<div />`},
        {code: `<input />`},
        {code: `<select />`},
        // WB components are allowed
        {code: `<TextArea value={value} onChange={setValue} />`},
        {
            code: `<TextArea value={value} onChange={setValue} autoResize={true} />`,
        },
        // Member expressions (e.g. namespaced components) are not flagged
        {code: `<Foo.textarea />`},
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
            code: `<textarea />`,
            errors: [
                {messageId: "noRawTextarea", data: {element: "<textarea>"}},
            ],
        },
        {
            code: `<textarea value={value} onChange={handleChange} rows={4} />`,
            errors: [
                {messageId: "noRawTextarea", data: {element: "<textarea>"}},
            ],
        },
        {
            code: `<textarea {...props}>Default text</textarea>`,
            errors: [
                {messageId: "noRawTextarea", data: {element: "<textarea>"}},
            ],
        },
        {
            code: `
                const StyledTextarea = addStyle("textarea");
                function C() { return <StyledTextarea />; }
            `,
            errors: [
                {
                    messageId: "noRawTextarea",
                    data: {element: "<StyledTextarea>"},
                },
            ],
        },
        // addStyle("textarea") declared below where it's used
        {
            code: `
                function C() { return <StyledTextarea />; }
                const StyledTextarea = addStyle("textarea");
            `,
            errors: [
                {
                    messageId: "noRawTextarea",
                    data: {element: "<StyledTextarea>"},
                },
            ],
        },
        {
            code: `
                function C() {
                    return (
                        <form>
                            <textarea name="one" />
                            <textarea name="two" />
                        </form>
                    );
                }
            `,
            errors: [
                {messageId: "noRawTextarea", data: {element: "<textarea>"}},
                {messageId: "noRawTextarea", data: {element: "<textarea>"}},
            ],
        },
    ],
});
