import {RuleTester} from "@typescript-eslint/rule-tester";

import {rules} from "..";
import {ruleTesterConfig} from "./rule-tester-config";

const ruleTester = new RuleTester(ruleTesterConfig);

const ruleName = "no-raw-radio-input";
const rule = rules[ruleName];

const error = {
    messageId: "noRawRadioInput",
    data: {element: "<input>"},
} as const;

ruleTester.run(ruleName, rule, {
    valid: [
        // Other elements are not flagged
        {code: `<div />`},
        {code: `<button type="radio" />`},
        // Other input types are not flagged
        {code: `<input />`},
        {code: `<input type="text" />`},
        {code: `<input type="checkbox" />`},
        {code: `<input type="hidden" />`},
        // Dynamic types can't be known, so they're not flagged
        {code: `<input type={inputType} />`},
        {code: `<input type={isRadio ? "radio" : "checkbox"} />`},
        // The type might come from spread props
        {code: `<input {...props} />`},
        {code: `<input type="radio" {...props} />`},
        {
            code: `
                const StyledInput = addStyle("input");
                function C() { return <StyledInput type="radio" {...rest} />; }
            `,
        },
        // WB components are allowed
        {
            code: `
                <RadioGroup groupName="size" selectedValue={value} onChange={setValue}>
                    <Choice label="Small" value="small" />
                </RadioGroup>
            `,
        },
        // Member expressions (e.g. namespaced components) are not flagged
        {code: `<Foo.input type="radio" />`},
        // addStyle of other elements is allowed
        {
            code: `
                const StyledDiv = addStyle("div");
                function C() { return <StyledDiv type="radio" />; }
            `,
        },
        // addStyle("input") with another type is allowed
        {
            code: `
                const StyledInput = addStyle("input");
                function C() { return <StyledInput type="text" />; }
            `,
        },
    ],
    invalid: [
        {
            code: `<input type="radio" />`,
            errors: [error],
        },
        {
            code: `<input type="radio" name="size" value="small" checked={checked} onChange={handleChange} />`,
            errors: [error],
        },
        // Types in an expression container and in other cases are matched
        {
            code: `<input type={"radio"} />`,
            errors: [error],
        },
        {
            code: `<input type="RADIO" />`,
            errors: [error],
        },
        // A spread with an explicit radio type is still reported
        {
            code: `<input {...props} type="radio" />`,
            errors: [error],
        },
        {
            code: `
                const StyledInput = addStyle("input");
                function C() { return <StyledInput type="radio" />; }
            `,
            errors: [
                {
                    messageId: "noRawRadioInput",
                    data: {element: "<StyledInput>"},
                },
            ],
        },
        // addStyle("input") declared below where it's used
        {
            code: `
                function C() { return <StyledInput type="radio" />; }
                const StyledInput = addStyle("input");
            `,
            errors: [
                {
                    messageId: "noRawRadioInput",
                    data: {element: "<StyledInput>"},
                },
            ],
        },
        {
            code: `
                function C() {
                    return (
                        <form>
                            <input type="radio" name="size" value="small" />
                            <input type="radio" name="size" value="large" />
                            <input type="checkbox" />
                        </form>
                    );
                }
            `,
            errors: [error, error],
        },
    ],
});
