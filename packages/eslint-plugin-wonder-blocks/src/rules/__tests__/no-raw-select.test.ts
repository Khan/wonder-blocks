import {RuleTester} from "@typescript-eslint/rule-tester";

import {rules} from "..";
import {ruleTesterConfig} from "./rule-tester-config";

const ruleTester = new RuleTester(ruleTesterConfig);

const ruleName = "no-raw-select";
const rule = rules[ruleName];

const single = {element: "<select>", component: "SingleSelect"};
const multi = {element: "<select>", component: "MultiSelect"};

ruleTester.run(ruleName, rule, {
    valid: [
        // Other elements are not flagged
        {code: `<div />`},
        {code: `<input />`},
        {code: `<textarea />`},
        {code: `<option value="a">A</option>`},
        // WB components are allowed
        {
            code: `
                <SingleSelect placeholder="Choose" selectedValue={value} onChange={setValue}>
                    <OptionItem label="A" value="a" />
                </SingleSelect>
            `,
        },
        {
            code: `
                <MultiSelect selectedValues={values} onChange={setValues}>
                    <OptionItem label="A" value="a" />
                </MultiSelect>
            `,
        },
        // Member expressions (e.g. namespaced components) are not flagged
        {code: `<Foo.select />`},
        // addStyle of other elements is allowed
        {
            code: `
                const StyledDiv = addStyle("div");
                function C() { return <StyledDiv multiple />; }
            `,
        },
    ],
    invalid: [
        {
            code: `<select />`,
            errors: [{messageId: "noRawSelect", data: single}],
        },
        {
            code: `
                <select value={value} onChange={handleChange}>
                    <option value="a">A</option>
                    <option value="b">B</option>
                </select>
            `,
            errors: [{messageId: "noRawSelect", data: single}],
        },
        // multiple suggests MultiSelect
        {
            code: `<select multiple />`,
            errors: [{messageId: "noRawSelect", data: multi}],
        },
        {
            code: `<select multiple={true} />`,
            errors: [{messageId: "noRawSelect", data: multi}],
        },
        {
            code: `<select multiple={allowMany} />`,
            errors: [{messageId: "noRawSelect", data: multi}],
        },
        {
            code: `<select multiple={false} />`,
            errors: [{messageId: "noRawSelect", data: single}],
        },
        {
            code: `
                const StyledSelect = addStyle("select");
                function C() { return <StyledSelect />; }
            `,
            errors: [
                {
                    messageId: "noRawSelect",
                    data: {
                        element: "<StyledSelect>",
                        component: "SingleSelect",
                    },
                },
            ],
        },
        // addStyle("select") declared below where it's used
        {
            code: `
                function C() { return <StyledSelect multiple />; }
                const StyledSelect = addStyle("select");
            `,
            errors: [
                {
                    messageId: "noRawSelect",
                    data: {element: "<StyledSelect>", component: "MultiSelect"},
                },
            ],
        },
        {
            code: `
                function C() {
                    return (
                        <form>
                            <select name="one" />
                            <select name="two" multiple />
                        </form>
                    );
                }
            `,
            errors: [
                {messageId: "noRawSelect", data: single},
                {messageId: "noRawSelect", data: multi},
            ],
        },
    ],
});
