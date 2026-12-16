import {RuleTester} from "@typescript-eslint/rule-tester";

import {rules} from "..";
import {ruleTesterConfig} from "./rule-tester-config";

const ruleTester = new RuleTester(ruleTesterConfig);

const ruleName = "no-raw-checkbox-input";
const rule = rules[ruleName];

const error = {
    messageId: "noRawCheckboxInput",
    data: {element: "<input>"},
} as const;

ruleTester.run(ruleName, rule, {
    valid: [
        // Other elements are not flagged
        {code: `<div />`},
        {code: `<button type="checkbox" />`},
        // Other input types are not flagged
        {code: `<input />`},
        {code: `<input type="text" />`},
        {code: `<input type="radio" />`},
        {code: `<input type="hidden" />`},
        // Switches are not flagged
        {code: `<input type="checkbox" role="switch" />`},
        {code: `<input role="SWITCH" type="checkbox" />`},
        // Dynamic types and roles can't be known, so they're not flagged
        {code: `<input type={inputType} />`},
        {code: `<input type={isCheckbox ? "checkbox" : "radio"} />`},
        {code: `<input type="checkbox" role={role} />`},
        // The type might come from spread props
        {code: `<input {...props} />`},
        {code: `<input type="checkbox" {...props} />`},
        {
            code: `
                const StyledInput = addStyle("input");
                function C() { return <StyledInput type="checkbox" {...rest} />; }
            `,
        },
        // WB components are allowed
        {
            code: `<Checkbox checked={checked} onChange={setChecked} label="Agree" />`,
        },
        {
            code: `
                <CheckboxGroup groupName="fruits" selectedValues={values} onChange={setValues}>
                    <Choice label="Apple" value="apple" />
                </CheckboxGroup>
            `,
        },
        // Member expressions (e.g. namespaced components) are not flagged
        {code: `<Foo.input type="checkbox" />`},
        // addStyle of other elements is allowed
        {
            code: `
                const StyledDiv = addStyle("div");
                function C() { return <StyledDiv type="checkbox" />; }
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
            code: `<input type="checkbox" />`,
            errors: [error],
        },
        {
            code: `<input type="checkbox" checked={checked} onChange={handleChange} />`,
            errors: [error],
        },
        // Types in an expression container and in other cases are matched
        {
            code: `<input type={"checkbox"} />`,
            errors: [error],
        },
        {
            code: `<input type="CHECKBOX" />`,
            errors: [error],
        },
        // Roles other than switch are still reported
        {
            code: `<input type="checkbox" role="menuitemcheckbox" />`,
            errors: [error],
        },
        // A spread with an explicit checkbox type is still reported
        {
            code: `<input {...props} type="checkbox" />`,
            errors: [error],
        },
        {
            code: `
                const StyledInput = addStyle("input");
                function C() { return <StyledInput type="checkbox" />; }
            `,
            errors: [
                {
                    messageId: "noRawCheckboxInput",
                    data: {element: "<StyledInput>"},
                },
            ],
        },
        // addStyle("input") declared below where it's used
        {
            code: `
                function C() { return <StyledInput type="checkbox" />; }
                const StyledInput = addStyle("input");
            `,
            errors: [
                {
                    messageId: "noRawCheckboxInput",
                    data: {element: "<StyledInput>"},
                },
            ],
        },
        {
            code: `
                function C() {
                    return (
                        <form>
                            <input type="checkbox" name="a" />
                            <input type="checkbox" name="b" />
                            <input type="checkbox" role="switch" />
                            <input type="text" />
                        </form>
                    );
                }
            `,
            errors: [error, error],
        },
    ],
});
