import {RuleTester} from "@typescript-eslint/rule-tester";

import {rules} from "..";
import {ruleTesterConfig} from "./rule-tester-config";

const ruleTester = new RuleTester(ruleTesterConfig);

const ruleName = "no-internal-wb-token";
const rule = rules[ruleName];

const importSemanticColor = `import {semanticColor} from "@khanacademy/wonder-blocks-tokens";\n`;
const importTokens = `import * as tokens from "@khanacademy/wonder-blocks-tokens";\n`;

const actionReplacement =
    "Use a Wonder Blocks component (e.g. `Button`, `IconButton` or `Link`) instead of rebuilding its styles, or use `semanticColor.core` tokens.";

ruleTester.run(ruleName, rule, {
    valid: [
        // Importing semanticColor is fine
        {
            code: `import {semanticColor, sizing} from "@khanacademy/wonder-blocks-tokens";`,
        },
        // Other semanticColor groups
        {
            code: `${importSemanticColor}const a = semanticColor.core.background.instructive.default;\nconst b = semanticColor.feedback.critical.subtle.background;`,
        },
        {code: `${importSemanticColor}const {core, feedback} = semanticColor;`},
        // Other members of a namespace import
        {
            code: `${importTokens}const a = tokens.semanticColor.core;\nconst b = tokens.sizing.size_080;`,
        },
        // Same names from somewhere else
        {
            code: `import {semanticColor} from "./tokens";\nconst x = semanticColor.action;`,
        },
        // An `action` key on another object
        {code: `${importSemanticColor}const x = props.action.primary;`},
        // A local variable that shadows the import
        {
            code: `${importSemanticColor}function f(semanticColor) { return semanticColor.action; }`,
        },
        // Type-only uses
        {
            code: `${importSemanticColor}type Action = keyof typeof semanticColor.action;`,
        },
        // Other groups of semanticColor destructured from a namespace import
        {
            code: `${importTokens}const {semanticColor} = tokens;\nconst x = semanticColor.core;`,
        },
    ],
    invalid: [
        // semanticColor.action
        {
            code: `${importSemanticColor}const x = semanticColor.action.primary.progressive.default.background;`,
            errors: [
                {
                    messageId: "internalToken",
                    data: {
                        name: "semanticColor.action",
                        replacement: actionReplacement,
                    },
                    line: 2,
                },
            ],
        },
        {
            code: `${importSemanticColor}const x = semanticColor["action"];`,
            errors: [{messageId: "internalToken"}],
        },
        // Destructured
        {
            code: `${importSemanticColor}const {action, core} = semanticColor;`,
            errors: [
                {
                    messageId: "internalToken",
                    data: {
                        name: "semanticColor.action",
                        replacement: actionReplacement,
                    },
                },
            ],
        },
        // Aliased import
        {
            code: `import {semanticColor as sc} from "@khanacademy/wonder-blocks-tokens";\nconst x = sc.action.secondary.progressive.hover.border;`,
            errors: [
                {
                    messageId: "internalToken",
                    data: {
                        name: "semanticColor.action",
                        replacement: actionReplacement,
                    },
                    line: 2,
                },
            ],
        },
        // Namespace import
        {
            code: `${importTokens}const x = tokens.semanticColor.action.primary;`,
            errors: [{messageId: "internalToken", line: 2}],
        },
        // semanticColor destructured from a namespace import
        {
            code: `${importTokens}const {semanticColor} = tokens;\nconst x = semanticColor.action;`,
            errors: [{messageId: "internalToken", line: 3}],
        },
        {
            code: `${importTokens}const {semanticColor: sc} = tokens;\nconst {action} = sc;`,
            errors: [{messageId: "internalToken", line: 3}],
        },
        // Each use is reported
        {
            code: `${importSemanticColor}const styles = {\n    a: {color: semanticColor.action.primary.progressive.default.foreground},\n    b: {color: semanticColor.action.secondary.progressive.default.foreground},\n};`,
            errors: [
                {messageId: "internalToken", line: 3},
                {messageId: "internalToken", line: 4},
            ],
        },
    ],
});
