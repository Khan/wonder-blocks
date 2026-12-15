import {RuleTester} from "@typescript-eslint/rule-tester";

import {rules} from "..";
import {ruleTesterConfig} from "./rule-tester-config";

const ruleTester = new RuleTester(ruleTesterConfig);

const ruleName = "no-raw-search-input";
const rule = rules[ruleName];

ruleTester.run(ruleName, rule, {
    valid: [
        // Other elements are not flagged
        {code: `<div type="search" />`},
        {code: `<form role="search" />`},
        // Other input types are not flagged
        {code: `<input />`},
        {code: `<input type="text" />`},
        {code: `<input type="checkbox" />`},
        {code: `<input type="hidden" />`},
        // Dynamic types can't be known, so they're not flagged
        {code: `<input type={inputType} />`},
        {code: `<input type={isSearch ? "search" : "text"} />`},
        // The type might come from spread props, but can't be known
        {code: `<input {...props} />`},
        // A spread after the type might override it
        {code: `<input type="search" {...props} />`},
        {
            code: `
                const StyledInput = addStyle("input");
                function C() { return <StyledInput type="search" {...rest} />; }
            `,
        },
        // WB components are allowed
        {code: `<SearchField value={value} onChange={setValue} />`},
        {code: `<TextField type="search" value={value} onChange={setValue} />`},
        // Member expressions (e.g. namespaced components) are not flagged
        {code: `<Foo.input type="search" />`},
        // addStyle of other elements is allowed
        {
            code: `
                const StyledDiv = addStyle("div");
                function C() { return <StyledDiv type="search" />; }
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
            code: `<input type="search" />`,
            errors: [
                {messageId: "noRawSearchInput", data: {element: "<input>"}},
            ],
        },
        {
            code: `<input type="search" value={query} onChange={handleChange} placeholder="Search" />`,
            errors: [
                {messageId: "noRawSearchInput", data: {element: "<input>"}},
            ],
        },
        // Types in an expression container and in other cases are matched
        {
            code: `<input type={"search"} />`,
            errors: [
                {messageId: "noRawSearchInput", data: {element: "<input>"}},
            ],
        },
        {
            code: `<input type="SEARCH" />`,
            errors: [
                {messageId: "noRawSearchInput", data: {element: "<input>"}},
            ],
        },
        // A spread with an explicit search type is still reported
        {
            code: `<input {...props} type="search" />`,
            errors: [
                {messageId: "noRawSearchInput", data: {element: "<input>"}},
            ],
        },
        {
            code: `
                const StyledInput = addStyle("input");
                function C() { return <StyledInput type="search" />; }
            `,
            errors: [
                {
                    messageId: "noRawSearchInput",
                    data: {element: "<StyledInput>"},
                },
            ],
        },
        // addStyle("input") declared below where it's used
        {
            code: `
                function C() { return <StyledInput type="search" />; }
                const StyledInput = addStyle("input");
            `,
            errors: [
                {
                    messageId: "noRawSearchInput",
                    data: {element: "<StyledInput>"},
                },
            ],
        },
        {
            code: `
                function C() {
                    return (
                        <div>
                            <input type="search" />
                            <input type="text" />
                            <input type="search" />
                        </div>
                    );
                }
            `,
            errors: [
                {messageId: "noRawSearchInput", data: {element: "<input>"}},
                {messageId: "noRawSearchInput", data: {element: "<input>"}},
            ],
        },
    ],
});
