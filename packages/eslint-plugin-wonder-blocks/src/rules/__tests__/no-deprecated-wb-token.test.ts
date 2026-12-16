import {RuleTester} from "@typescript-eslint/rule-tester";

import {rules} from "..";
import {ruleTesterConfig} from "./rule-tester-config";

const ruleTester = new RuleTester(ruleTesterConfig);

const ruleName = "no-deprecated-wb-token";
const rule = rules[ruleName];

const importSemanticColor = `import {semanticColor} from "@khanacademy/wonder-blocks-tokens";\n`;
const importTokens = `import * as tokens from "@khanacademy/wonder-blocks-tokens";\n`;

const statusReplacement = "Use `semanticColor.feedback` tokens instead.";

ruleTester.run(ruleName, rule, {
    valid: [
        // Other token exports
        {
            code: `import {semanticColor, sizing, font, border} from "@khanacademy/wonder-blocks-tokens";`,
        },
        // Other semanticColor groups
        {
            code: `${importSemanticColor}const a = semanticColor.feedback.critical.subtle.background;\nconst b = semanticColor.core.foreground.neutral.default;`,
        },
        {code: `${importSemanticColor}const {feedback, core} = semanticColor;`},
        // Other members of a namespace import
        {
            code: `${importTokens}const a = tokens.sizing.size_080;\nconst b = tokens.semanticColor.feedback;`,
        },
        // Same names from somewhere else
        {code: `import {color, spacing} from "./tokens";`},
        {
            code: `import {semanticColor} from "./tokens";\nconst x = semanticColor.status;`,
        },
        {code: `const color = "red";\nconst spacing = 8;`},
        // A `status` key on another object
        {code: `${importSemanticColor}const x = props.status;`},
        // A local variable that shadows the import
        {
            code: `${importSemanticColor}function f(semanticColor) { return semanticColor.status; }`,
        },
        // Re-exporting something else
        {
            code: `export {semanticColor} from "@khanacademy/wonder-blocks-tokens";`,
        },
        // Type-only uses
        {
            code: `${importTokens}type Size = keyof typeof tokens.spacing;`,
        },
        {
            code: `import {spacing} from "@khanacademy/wonder-blocks-tokens";\ntype Size = keyof typeof spacing;`,
        },
        // Other groups of semanticColor destructured from a namespace import
        {
            code: `${importTokens}const {semanticColor} = tokens;\nconst x = semanticColor.feedback;`,
        },
    ],
    invalid: [
        // semanticColor destructured from a namespace import
        {
            code: `${importTokens}const {semanticColor} = tokens;\nconst x = semanticColor.status;`,
            errors: [
                {
                    messageId: "deprecatedToken",
                    data: {
                        name: "semanticColor.status",
                        replacement: statusReplacement,
                    },
                },
            ],
        },
        {
            code: `${importTokens}const {semanticColor: sc} = tokens;\nconst {status} = sc;`,
            errors: [
                {
                    messageId: "deprecatedToken",
                    data: {
                        name: "semanticColor.status",
                        replacement: statusReplacement,
                    },
                },
            ],
        },
        // Deprecated exports
        {
            code: `import {color} from "@khanacademy/wonder-blocks-tokens";`,
            errors: [
                {
                    messageId: "deprecatedToken",
                    data: {
                        name: "color",
                        replacement: "Use `semanticColor` tokens instead.",
                    },
                },
            ],
        },
        {
            code: `import {spacing, sizing} from "@khanacademy/wonder-blocks-tokens";`,
            errors: [
                {
                    messageId: "deprecatedToken",
                    data: {
                        name: "spacing",
                        replacement: "Use `sizing` tokens instead.",
                    },
                },
            ],
        },
        {
            // The message names the export, not the local alias.
            // The import is reported once, not each use.
            code: `import {spacing as space} from "@khanacademy/wonder-blocks-tokens";\nconst a = space.medium_16;\nconst b = space.large_24;`,
            errors: [
                {
                    messageId: "deprecatedToken",
                    data: {
                        name: "spacing",
                        replacement: "Use `sizing` tokens instead.",
                    },
                    line: 1,
                },
            ],
        },
        // Deprecated exports through a namespace import
        {
            code: `${importTokens}const a = tokens.color.blue;\nconst b = tokens["spacing"].medium_16;`,
            errors: [
                {messageId: "deprecatedToken", line: 2},
                {messageId: "deprecatedToken", line: 3},
            ],
        },
        {
            code: `${importTokens}const {color, sizing} = tokens;`,
            errors: [{messageId: "deprecatedToken", line: 2}],
        },
        // Re-exports
        {
            code: `export {spacing, sizing} from "@khanacademy/wonder-blocks-tokens";`,
            errors: [{messageId: "deprecatedToken"}],
        },
        // semanticColor.status
        {
            code: `${importSemanticColor}const x = semanticColor.status.critical.background;`,
            errors: [
                {
                    messageId: "deprecatedToken",
                    data: {
                        name: "semanticColor.status",
                        replacement: statusReplacement,
                    },
                },
            ],
        },
        {
            code: `${importSemanticColor}const x = semanticColor["status"];`,
            errors: [{messageId: "deprecatedToken"}],
        },
        {
            code: `${importSemanticColor}const {status, core} = semanticColor;`,
            errors: [{messageId: "deprecatedToken"}],
        },
        {
            code: `import {semanticColor as sc} from "@khanacademy/wonder-blocks-tokens";\nconst x = sc.status.warning.foreground;`,
            errors: [
                {
                    messageId: "deprecatedToken",
                    data: {
                        name: "semanticColor.status",
                        replacement: statusReplacement,
                    },
                    line: 2,
                },
            ],
        },
        {
            code: `${importTokens}const x = tokens.semanticColor.status.success.background;`,
            errors: [{messageId: "deprecatedToken", line: 2}],
        },
        {
            code: `${importSemanticColor}const styles = {\n    a: {color: semanticColor.status.critical.foreground},\n    b: {color: semanticColor.status.warning.foreground},\n};`,
            errors: [
                {messageId: "deprecatedToken", line: 3},
                {messageId: "deprecatedToken", line: 4},
            ],
        },
    ],
});
