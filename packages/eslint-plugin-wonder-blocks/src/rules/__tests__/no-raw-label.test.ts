import {RuleTester} from "@typescript-eslint/rule-tester";

import {rules} from "..";
import {ruleTesterConfig} from "./rule-tester-config";

const ruleTester = new RuleTester(ruleTesterConfig);

const ruleName = "no-raw-label";
const rule = rules[ruleName];

ruleTester.run(ruleName, rule, {
    valid: [
        // Other elements are not flagged
        {code: `<div />`},
        {code: `<legend>Options</legend>`},
        // WB components are allowed
        {
            code: `<LabeledField label="Name" field={<TextField value="" onChange={() => {}} />} />`,
        },
        {
            code: `<Checkbox label="Remember me" checked={false} onChange={() => {}} />`,
        },
        // Other tags are allowed
        {code: `<View tag="section" />`},
        {code: `<BodyText tag="span">Name</BodyText>`},
        // Dynamic tags can't be checked
        {code: `<View tag={tag} />`},
        // A spread after the tag might override it
        {code: `<View tag="label" {...props} />`},
        // Member expressions (e.g. namespaced components) are not flagged
        {code: `<Foo.label>x</Foo.label>`},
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
            code: `<label>Name</label>`,
            errors: [{messageId: "noRawLabel", data: {element: "<label>"}}],
        },
        {
            code: `<label htmlFor="name">Name</label>`,
            errors: [{messageId: "noRawLabel", data: {element: "<label>"}}],
        },
        {
            // Wrapping a raw input
            code: `<label><input type="checkbox" /> Remember me</label>`,
            errors: [{messageId: "noRawLabel", data: {element: "<label>"}}],
        },
        {
            // A raw label with a tag prop is reported once
            code: `<label tag="label">Name</label>`,
            errors: [{messageId: "noRawLabel"}],
        },
        // addStyle versions
        {
            code: `
                const StyledLabel = addStyle("label");
                function C() { return <StyledLabel htmlFor="name">Name</StyledLabel>; }
            `,
            errors: [
                {messageId: "noRawLabel", data: {element: "<StyledLabel>"}},
            ],
        },
        {
            // Declared below where it's used
            code: `
                function C() { return <StyledLabel>Name</StyledLabel>; }
                const StyledLabel = addStyle("label");
            `,
            errors: [
                {messageId: "noRawLabel", data: {element: "<StyledLabel>"}},
            ],
        },
        // tag="label"
        {
            code: `<View tag="label">Name</View>`,
            errors: [{messageId: "noLabelTag", data: {element: "View"}}],
        },
        {
            code: `<BodyText tag={"label"}>Name</BodyText>`,
            errors: [{messageId: "noLabelTag", data: {element: "BodyText"}}],
        },
        {
            code: `<core.Text tag="label">Name</core.Text>`,
            errors: [{messageId: "noLabelTag", data: {element: "core.Text"}}],
        },
        {
            // A spread before the tag can't override it
            code: `<View {...props} tag="label">Name</View>`,
            errors: [{messageId: "noLabelTag", data: {element: "View"}}],
        },
    ],
});
