import {RuleTester} from "@typescript-eslint/rule-tester";

import {rules} from "..";
import {ruleTesterConfig} from "./rule-tester-config";

const ruleTester = new RuleTester(ruleTesterConfig);

const ruleName = "no-raw-switch";
const rule = rules[ruleName];

const error = {
    messageId: "noRawSwitch",
    data: {element: "<input>"},
} as const;

ruleTester.run(ruleName, rule, {
    valid: [
        // Other elements are not flagged
        {code: `<div role="switch" />`},
        {code: `<button role="switch" aria-checked={on} />`},
        // WB components with role="switch" are not flagged
        {
            code: `<IconButton role="switch" aria-checked={on} icon={icon} aria-label="Mute" />`,
        },
        // Inputs that aren't switches are not flagged
        {code: `<input />`},
        {code: `<input type="checkbox" />`},
        {code: `<input type="checkbox" role="menuitemcheckbox" />`},
        {code: `<input role="switch" />`},
        {code: `<input type="radio" role="switch" />`},
        // Dynamic types and roles can't be known, so they're not flagged
        {code: `<input type={inputType} role="switch" />`},
        {code: `<input type="checkbox" role={role} />`},
        // The type or role might come from spread props
        {code: `<input {...props} />`},
        {code: `<input type="checkbox" role="switch" {...props} />`},
        {code: `<input type="checkbox" {...props} role="switch" />`},
        {code: `<input role="switch" {...props} type="checkbox" />`},
        {
            code: `
                const StyledInput = addStyle("input");
                function C() { return <StyledInput type="checkbox" role="switch" {...rest} />; }
            `,
        },
        // WB components are allowed
        {
            code: `<Switch checked={checked} onChange={setChecked} aria-label="Dark mode" />`,
        },
        // Member expressions (e.g. namespaced components) are not flagged
        {code: `<Foo.input type="checkbox" role="switch" />`},
        // addStyle of other elements is allowed
        {
            code: `
                const StyledDiv = addStyle("div");
                function C() { return <StyledDiv type="checkbox" role="switch" />; }
            `,
        },
    ],
    invalid: [
        {
            code: `<input type="checkbox" role="switch" />`,
            errors: [error],
        },
        {
            code: `<input role="switch" type="checkbox" checked={on} onChange={handleChange} />`,
            errors: [error],
        },
        // Values in an expression container and in other cases are matched
        {
            code: `<input type={"checkbox"} role={"switch"} />`,
            errors: [error],
        },
        {
            code: `<input type="CHECKBOX" role="SWITCH" />`,
            errors: [error],
        },
        // A spread before an explicit type and role is still reported
        {
            code: `<input {...props} type="checkbox" role="switch" />`,
            errors: [error],
        },
        {
            code: `
                const StyledInput = addStyle("input");
                function C() { return <StyledInput type="checkbox" role="switch" />; }
            `,
            errors: [
                {
                    messageId: "noRawSwitch",
                    data: {element: "<StyledInput>"},
                },
            ],
        },
        // addStyle("input") declared below where it's used
        {
            code: `
                function C() { return <StyledInput type="checkbox" role="switch" />; }
                const StyledInput = addStyle("input");
            `,
            errors: [
                {
                    messageId: "noRawSwitch",
                    data: {element: "<StyledInput>"},
                },
            ],
        },
        {
            code: `
                function C() {
                    return (
                        <form>
                            <input type="checkbox" role="switch" name="a" />
                            <input type="checkbox" role="switch" name="b" />
                            <input type="checkbox" />
                        </form>
                    );
                }
            `,
            errors: [error, error],
        },
    ],
});
