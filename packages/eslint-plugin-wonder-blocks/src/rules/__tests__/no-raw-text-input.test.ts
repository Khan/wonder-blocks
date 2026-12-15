import {RuleTester} from "@typescript-eslint/rule-tester";

import {rules} from "..";
import {ruleTesterConfig} from "./rule-tester-config";

const ruleTester = new RuleTester(ruleTesterConfig);

const ruleName = "no-raw-text-input";
const rule = rules[ruleName];

ruleTester.run(ruleName, rule, {
    valid: [
        // Other elements are not flagged
        {code: `<div />`},
        {code: `<textarea />`},
        {code: `<select />`},
        // Input types that TextField doesn't replace are not flagged
        {code: `<input type="search" />`},
        {code: `<input type="checkbox" />`},
        {code: `<input type="radio" />`},
        {code: `<input type="hidden" name="hiddenField" value={value} />`},
        {code: `<input type="file" />`},
        {code: `<input type="range" />`},
        {code: `<input type="color" />`},
        {code: `<input type="date" />`},
        {code: `<input type="time" />`},
        {code: `<input type="url" />`},
        {code: `<input type="submit" value="Save" />`},
        {code: `<input type="button" value="Click" />`},
        {code: `<input type="image" src="/x.png" alt="Go" />`},
        // Dynamic types can't be known, so they're not flagged
        {code: `<input type={inputType} />`},
        {code: `<input type={isPassword ? "password" : "text"} />`},
        // The type might come from spread props
        {code: `<input {...props} />`},
        {code: `<input type="text" {...props} />`},
        {
            code: `
                const StyledInput = addStyle("input");
                function C() { return <StyledInput type="email" {...rest} />; }
            `,
        },
        // WB components are allowed
        {code: `<TextField value={value} onChange={setValue} />`},
        {
            code: `<TextField type="password" value={value} onChange={setValue} />`,
        },
        {code: `<SearchField value={value} onChange={setValue} />`},
        // Member expressions (e.g. namespaced components) are not flagged
        {code: `<Foo.input type="text" />`},
        // addStyle of other elements is allowed
        {
            code: `
                const StyledDiv = addStyle("div");
                function C() { return <StyledDiv type="text" />; }
            `,
        },
        // addStyle("input") with a type TextField doesn't replace is allowed
        {
            code: `
                const StyledInput = addStyle("input");
                function C() { return <StyledInput type="checkbox" />; }
            `,
        },
    ],
    invalid: [
        // An input without a type is a text input
        {
            code: `<input />`,
            errors: [{messageId: "noRawTextInput", data: {element: "<input>"}}],
        },
        {
            code: `<input value={value} onChange={handleChange} />`,
            errors: [{messageId: "noRawTextInput", data: {element: "<input>"}}],
        },
        {
            code: `<input type="text" />`,
            errors: [{messageId: "noRawTextInput", data: {element: "<input>"}}],
        },
        {
            code: `<input type="password" />`,
            errors: [{messageId: "noRawTextInput", data: {element: "<input>"}}],
        },
        {
            code: `<input type="email" />`,
            errors: [{messageId: "noRawTextInput", data: {element: "<input>"}}],
        },
        {
            code: `<input type="tel" />`,
            errors: [{messageId: "noRawTextInput", data: {element: "<input>"}}],
        },
        {
            code: `<input type="number" min={0} />`,
            errors: [{messageId: "noRawTextInput", data: {element: "<input>"}}],
        },
        // Types in an expression container and in other cases are matched
        {
            code: `<input type={"text"} />`,
            errors: [{messageId: "noRawTextInput", data: {element: "<input>"}}],
        },
        {
            code: `<input type="TEXT" />`,
            errors: [{messageId: "noRawTextInput", data: {element: "<input>"}}],
        },
        // A spread with an explicit text type is still reported
        {
            code: `<input {...props} type="text" />`,
            errors: [{messageId: "noRawTextInput", data: {element: "<input>"}}],
        },
        {
            code: `
                const StyledInput = addStyle("input");
                function C() { return <StyledInput type="text" />; }
            `,
            errors: [
                {
                    messageId: "noRawTextInput",
                    data: {element: "<StyledInput>"},
                },
            ],
        },
        // addStyle("input") declared below where it's used
        {
            code: `
                function C() { return <StyledInput />; }
                const StyledInput = addStyle("input");
            `,
            errors: [
                {
                    messageId: "noRawTextInput",
                    data: {element: "<StyledInput>"},
                },
            ],
        },
        {
            code: `
                function C() {
                    return (
                        <form>
                            <input type="email" />
                            <input type="password" />
                            <input type="checkbox" />
                        </form>
                    );
                }
            `,
            errors: [
                {messageId: "noRawTextInput", data: {element: "<input>"}},
                {messageId: "noRawTextInput", data: {element: "<input>"}},
            ],
        },
    ],
});
