import {RuleTester} from "@typescript-eslint/rule-tester";

import {rules} from "..";
import {ruleTesterConfig} from "./rule-tester-config";

const ruleTester = new RuleTester(ruleTesterConfig);

const ruleName = "no-deprecated-wb-api";
const rule = rules[ruleName];

const importTextArea = `import {TextArea} from "@khanacademy/wonder-blocks-form";\n`;
const importPopover = `import {Popover} from "@khanacademy/wonder-blocks-popover";\n`;
const experimental = [{experimental: true}] as const;

ruleTester.run(ruleName, rule, {
    valid: [
        // Other exports of the same package
        {
            code: `import {View, useOnMountEffect} from "@khanacademy/wonder-blocks-core";`,
        },
        // An `Id` that isn't from Wonder Blocks
        {code: `import {Id} from "./id";\nconst x = <Id>{(id) => id}</Id>;`},
        {code: `import * as core from "./core";\nconst x = core.Id;`},
        // Other members of a namespace import
        {
            code: `import * as core from "@khanacademy/wonder-blocks-core";\nconst x = <core.View />;`,
        },
        // Re-exporting something else
        {code: `export {View} from "@khanacademy/wonder-blocks-core";`},
        // Supported props
        {
            code: `${importTextArea}const x = <TextArea autoResize={true} value="" onChange={f} />;`,
        },
        {
            code: `${importPopover}const x = <Popover content={c} placement="top" />;`,
        },
        // The same prop on a component that isn't from Wonder Blocks
        {
            code: `import {TextArea} from "./text-area";\nconst x = <TextArea resizeType="none" />;`,
        },
        {code: `const x = <textarea resizeType="none" />;`},
        // A local variable that shadows the import
        {
            code: `${importTextArea}function f(TextArea) { return <TextArea resizeType="none" />; }`,
        },
        // Experimental entries are only reported with the `experimental`
        // option
        {
            code: `import {Strut, Spring} from "@khanacademy/wonder-blocks-layout";`,
        },
        {
            code: `import {LabeledTextField} from "@khanacademy/wonder-blocks-form";`,
            options: [{experimental: false}],
        },
        {
            code: `import * as layout from "@khanacademy/wonder-blocks-layout";\nconst x = <layout.Strut size={8} />;`,
        },
        {
            code: `import {Text} from "@khanacademy/wonder-blocks-core";`,
        },
        // Non-deprecated exports with the `experimental` option
        {
            code: `import {View} from "@khanacademy/wonder-blocks-core";\nimport {TextField} from "@khanacademy/wonder-blocks-form";`,
            options: experimental,
        },
    ],
    invalid: [
        // Deprecated exports
        {
            code: `import {Id, View} from "@khanacademy/wonder-blocks-core";`,
            errors: [
                {
                    messageId: "deprecatedExport",
                    data: {
                        name: "Id",
                        replacement: "Use React's `useId` hook instead.",
                    },
                },
            ],
        },
        {
            // The message names the export, not the local alias
            code: `import {Id as WBId} from "@khanacademy/wonder-blocks-core";`,
            errors: [
                {
                    messageId: "deprecatedExport",
                    data: {
                        name: "Id",
                        replacement: "Use React's `useId` hook instead.",
                    },
                },
            ],
        },
        {
            code: `import * as core from "@khanacademy/wonder-blocks-core";\nconst x = <core.Id>{(id) => id}</core.Id>;\nconst y = core.Id;`,
            errors: [
                {messageId: "deprecatedExport", line: 2},
                {messageId: "deprecatedExport", line: 3},
            ],
        },
        {
            code: `export {Id} from "@khanacademy/wonder-blocks-core";`,
            errors: [{messageId: "deprecatedExport"}],
        },
        // Experimental entries with the `experimental` option
        {
            code: `import {Strut, Spring} from "@khanacademy/wonder-blocks-layout";`,
            options: experimental,
            errors: [
                {
                    messageId: "deprecatedExport",
                    data: {
                        name: "Strut",
                        replacement:
                            "Use the CSS `gap` property on a parent with a flex layout instead.",
                    },
                },
                {
                    messageId: "deprecatedExport",
                    data: {
                        name: "Spring",
                        replacement:
                            "Use CSS flexbox or grid properties on the parent instead, e.g. `justify-content: space-between`.",
                    },
                },
            ],
        },
        {
            code: `import {LabeledTextField} from "@khanacademy/wonder-blocks-form";`,
            options: experimental,
            errors: [
                {
                    messageId: "deprecatedExport",
                    data: {
                        name: "LabeledTextField",
                        replacement:
                            "Use `LabeledField` from `@khanacademy/wonder-blocks-labeled-field` with `TextField` instead.",
                    },
                },
            ],
        },
        {
            code: `import * as layout from "@khanacademy/wonder-blocks-layout";\nconst x = <layout.Strut size={8} />;`,
            options: experimental,
            errors: [{messageId: "deprecatedExport", line: 2}],
        },
        {
            code: `export {LabeledTextField} from "@khanacademy/wonder-blocks-form";`,
            options: experimental,
            errors: [{messageId: "deprecatedExport"}],
        },
        {
            code: `import {Text, View} from "@khanacademy/wonder-blocks-core";`,
            options: experimental,
            errors: [
                {
                    messageId: "deprecatedExport",
                    data: {
                        name: "Text",
                        replacement:
                            "Use `BodyText` or `Heading` from `@khanacademy/wonder-blocks-typography` instead. These components apply font tokens for styling.",
                    },
                },
            ],
        },
        {
            code: `import * as core from "@khanacademy/wonder-blocks-core";\nconst x = <core.Text>Hi</core.Text>;`,
            options: experimental,
            errors: [{messageId: "deprecatedExport", line: 2}],
        },
        // Non-experimental entries are still reported with the option
        {
            code: `import {Id} from "@khanacademy/wonder-blocks-core";`,
            options: experimental,
            errors: [{messageId: "deprecatedExport"}],
        },
        // Deprecated props
        {
            code: `${importTextArea}const x = <TextArea resizeType="vertical" value="" onChange={f} />;`,
            output: null,
            errors: [
                {
                    messageId: "deprecatedProp",
                    data: {
                        prop: "resizeType",
                        component: "TextArea",
                        replacement: "Use the `autoResize` prop instead.",
                    },
                },
            ],
        },
        {
            code: `import {TextArea as Area} from "@khanacademy/wonder-blocks-form";\nconst x = <Area resizeType="none" />;`,
            errors: [{messageId: "deprecatedProp"}],
        },
        {
            code: `import * as form from "@khanacademy/wonder-blocks-form";\nconst x = <form.TextArea resizeType="none" />;`,
            errors: [{messageId: "deprecatedProp"}],
        },
        // Props with no effect are removed by autofix
        {
            code: `${importPopover}const x = <Popover content={c} autoUpdate={true} />;`,
            output: `${importPopover}const x = <Popover content={c} />;`,
            errors: [{messageId: "deprecatedProp"}],
        },
        {
            code: `${importPopover}const x = (
    <Popover
        content={c}
        initialFocusDelay={0}
        autoUpdate
    >
        {child}
    </Popover>
);`,
            // Adjacent fixes are applied over two passes.
            output: [
                `${importPopover}const x = (
    <Popover
        content={c}
        autoUpdate
    >
        {child}
    </Popover>
);`,
                `${importPopover}const x = (
    <Popover
        content={c}
    >
        {child}
    </Popover>
);`,
            ],
            errors: [
                {messageId: "deprecatedProp", line: 5},
                {messageId: "deprecatedProp", line: 6},
            ],
        },
    ],
});
