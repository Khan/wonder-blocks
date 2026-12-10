import {RuleTester} from "@typescript-eslint/rule-tester";

import {rules} from "..";

const ruleTester = new RuleTester({
    languageOptions: {
        parserOptions: {
            ecmaVersion: 2022,
            sourceType: "module",
            ecmaFeatures: {
                jsx: true,
            },
        },
    },
});

const ruleName = "no-invalid-token-modifications";
const rule = rules[ruleName];

const importTokens = `import {
    border,
    font,
    graphicsPalette,
    semanticColor,
    sizing,
} from "@khanacademy/wonder-blocks-tokens";\n`;
const importNamespace = `import * as tokens from "@khanacademy/wonder-blocks-tokens";\n`;

ruleTester.run(ruleName, rule, {
    valid: [
        // Tokens used directly as style values
        {code: `${importTokens}const s = {margin: sizing.size_080};`},
        // calc() with tokens
        {
            code: `${importTokens}const s = {margin: \`calc(-1 * \${sizing.size_080})\`};`,
        },
        {
            code: `${importTokens}const s = {width: \`calc(\${sizing.size_080} + \${sizing.size_040})\`};`,
        },
        // Tokens in a template literal with a space or other text after them
        {
            code: `${importTokens}const s = {padding: \`\${sizing.size_080} \${sizing.size_160}\`};`,
        },
        {
            code: `${importTokens}const s = {border: \`\${border.width.thin} solid \${semanticColor.core.border.neutral.default}\`};`,
        },
        // String concatenation is fine
        {
            code: `${importTokens}const b = "1px solid " + semanticColor.core.border.neutral.default;`,
        },
        {
            code: `${importTokens}const p = sizing.size_080 + " " + sizing.size_040;`,
        },
        // `+` with something that might be a string isn't reported
        {code: `${importTokens}const p = sizing.size_080 + suffix;`},
        // A unit-like word that isn't a unit isn't reported
        {code: `${importTokens}const s = \`\${sizing.size_080}pxl\`;`},
        // Math on the deprecated numeric `spacing` tokens is left to other
        // rules
        {
            code: `import {spacing} from "@khanacademy/wonder-blocks-tokens";
const m = -spacing.small_12;
const p = \`\${spacing.small_12}px\`;`,
        },
        // Identifiers that aren't imported from the tokens package
        {code: `const m = -sizing.size_080;`},
        {
            code: `import {sizing} from "./my-sizing";
const m = -sizing.size_080 * 2;`,
        },
        // A local variable that shadows the import
        {
            code: `${importTokens}function f(sizing) { return -sizing.size_080; }`,
        },
        // Other tokens on a namespace import
        {
            code: `${importNamespace}const m = -tokens.spacing.small_12;`,
        },
        // Math that doesn't involve tokens
        {code: `${importTokens}const m = -8 * 2;`},
        // color-mix() to change a color token's opacity
        {
            code: `${importTokens}const c = \`color-mix(in srgb, \${semanticColor.core.border.neutral.default} 50%, transparent)\`;`,
        },
        // Text after a color token that isn't a hex alpha
        {
            code: `${importTokens}const b = \`\${semanticColor.core.border.neutral.default} solid\`;`,
        },
        {
            code: `${importTokens}const b = semanticColor.core.border.neutral.default + " !important";`,
        },
        // Hex digits after a token that isn't a color
        {code: `${importTokens}const w = \`\${sizing.size_080}80\`;`},
        // Number conversion of something that isn't a token
        {code: `${importTokens}const n = Number("8");`},
        {code: `${importTokens}const n = parseInt(sizing);`},
        // A local function named like a global
        {
            code: `${importTokens}function Number(x) { return x; }
const n = Number(sizing.size_080);`,
        },
    ],
    invalid: [
        // Negation
        {
            code: `${importTokens}const s = {marginBlock: -sizing.size_080};`,
            output: `${importTokens}const s = {marginBlock: \`calc(-1 * \${sizing.size_080})\`};`,
            errors: [{messageId: "negation"}],
        },
        {
            code: `${importTokens}const m = -border.width.thin;`,
            output: `${importTokens}const m = \`calc(-1 * \${border.width.thin})\`;`,
            errors: [{messageId: "negation"}],
        },
        // Namespace import
        {
            code: `${importNamespace}const m = -tokens.sizing.size_080;`,
            output: `${importNamespace}const m = \`calc(-1 * \${tokens.sizing.size_080})\`;`,
            errors: [{messageId: "negation"}],
        },
        // Aliased import
        {
            code: `import {sizing as s} from "@khanacademy/wonder-blocks-tokens";
const m = -s.size_080;`,
            output: `import {sizing as s} from "@khanacademy/wonder-blocks-tokens";
const m = \`calc(-1 * \${s.size_080})\`;`,
            errors: [{messageId: "negation"}],
        },
        // TypeScript cast
        {
            code: `${importTokens}const m = -(sizing.size_080 as any);`,
            output: `${importTokens}const m = \`calc(-1 * \${sizing.size_080})\`;`,
            errors: [{messageId: "negation"}],
        },
        // Unit suffix in a template literal
        {
            code: `${importTokens}const s = {margin: \`\${sizing.size_160}px 0\`};`,
            output: `${importTokens}const s = {margin: \`\${sizing.size_160} 0\`};`,
            errors: [{messageId: "unitSuffix", data: {unit: "px"}}],
        },
        {
            code: `${importTokens}const s = {padding: \`\${sizing.size_040}px \${sizing.size_080}px\`};`,
            output: `${importTokens}const s = {padding: \`\${sizing.size_040} \${sizing.size_080}\`};`,
            errors: [
                {messageId: "unitSuffix", data: {unit: "px"}},
                {messageId: "unitSuffix", data: {unit: "px"}},
            ],
        },
        {
            code: `${importTokens}const s = \`\${sizing.size_080}rem\`;`,
            output: `${importTokens}const s = \`\${sizing.size_080}\`;`,
            errors: [{messageId: "unitSuffix", data: {unit: "rem"}}],
        },
        {
            code: `${importTokens}const s = \`\${sizing.size_080}%\`;`,
            output: `${importTokens}const s = \`\${sizing.size_080}\`;`,
            errors: [{messageId: "unitSuffix", data: {unit: "%"}}],
        },
        // Unit suffix by concatenation
        {
            code: `${importTokens}const s = sizing.size_080 + "px";`,
            output: `${importTokens}const s = sizing.size_080;`,
            errors: [{messageId: "unitSuffix", data: {unit: "px"}}],
        },
        {
            code: `${importTokens}const s = sizing.size_080 + "px solid";`,
            output: null,
            errors: [{messageId: "unitSuffix", data: {unit: "px"}}],
        },
        // Arithmetic that can be converted to calc()
        {
            code: `${importTokens}const w = sizing.size_080 + sizing.size_040;`,
            output: `${importTokens}const w = \`calc(\${sizing.size_080} + \${sizing.size_040})\`;`,
            errors: [{messageId: "arithmetic"}],
        },
        {
            code: `${importTokens}const w = sizing.size_080 * 2;`,
            output: `${importTokens}const w = \`calc(\${sizing.size_080} * 2)\`;`,
            errors: [{messageId: "arithmetic"}],
        },
        {
            code: `${importTokens}const w = 2 * sizing.size_080;`,
            output: `${importTokens}const w = \`calc(2 * \${sizing.size_080})\`;`,
            errors: [{messageId: "arithmetic"}],
        },
        {
            code: `${importTokens}const w = sizing.size_080 / 2;`,
            output: `${importTokens}const w = \`calc(\${sizing.size_080} / 2)\`;`,
            errors: [{messageId: "arithmetic"}],
        },
        // Nested math is reported once, at the outermost expression
        {
            code: `${importTokens}const w = sizing.size_080 * 2 + sizing.size_040;`,
            output: `${importTokens}const w = \`calc(\${sizing.size_080} * 2 + \${sizing.size_040})\`;`,
            errors: [{messageId: "arithmetic"}],
        },
        {
            code: `${importTokens}const w = sizing.size_160 - (sizing.size_080 + sizing.size_040);`,
            output: `${importTokens}const w = \`calc(\${sizing.size_160} - (\${sizing.size_080} + \${sizing.size_040}))\`;`,
            errors: [{messageId: "arithmetic"}],
        },
        {
            code: `${importTokens}const w = -sizing.size_080 * 2;`,
            output: `${importTokens}const w = \`calc((-1 * \${sizing.size_080}) * 2)\`;`,
            errors: [{messageId: "arithmetic"}],
        },
        // Arithmetic without a safe calc() conversion is reported only
        {
            // The number has no unit
            code: `${importTokens}const w = sizing.size_080 + 2;`,
            output: null,
            errors: [{messageId: "arithmetic"}],
        },
        {
            // An unknown operand
            code: `${importTokens}const w = sizing.size_080 * scale;`,
            output: null,
            errors: [{messageId: "arithmetic"}],
        },
        {
            // Lengths can't be multiplied in CSS
            code: `${importTokens}const w = sizing.size_080 * sizing.size_040;`,
            output: null,
            errors: [{messageId: "arithmetic"}],
        },
        {
            code: `${importTokens}const w = 100 / sizing.size_080;`,
            output: null,
            errors: [{messageId: "arithmetic"}],
        },
        {
            code: `${importTokens}const w = sizing.size_080 % 2;`,
            output: null,
            errors: [{messageId: "arithmetic"}],
        },
        {
            // Unary plus converts the token to NaN
            code: `${importTokens}const w = +sizing.size_080;`,
            output: null,
            errors: [{messageId: "arithmetic"}],
        },
        {
            // Subtracting a number always produces NaN
            code: `${importTokens}const w = sizing.size_080 - offset;`,
            output: null,
            errors: [{messageId: "arithmetic"}],
        },
        // Border radius tokens
        {
            code: `${importTokens}const s = {borderRadius: \`\${border.radius.radius_080}px\`};`,
            output: `${importTokens}const s = {borderRadius: \`\${border.radius.radius_080}\`};`,
            errors: [{messageId: "unitSuffix", data: {unit: "px"}}],
        },
        {
            code: `${importTokens}const s = {borderRadius: border.radius.radius_080 * 2};`,
            output: `${importTokens}const s = {borderRadius: \`calc(\${border.radius.radius_080} * 2)\`};`,
            errors: [{messageId: "arithmetic"}],
        },
        // Font size tokens
        {
            code: `${importTokens}const s = {fontSize: \`\${font.body.size.medium}px\`};`,
            output: `${importTokens}const s = {fontSize: \`\${font.body.size.medium}\`};`,
            errors: [{messageId: "unitSuffix", data: {unit: "px"}}],
        },
        {
            code: `${importTokens}const s = {fontSize: font.heading.size.large + font.body.size.small};`,
            output: `${importTokens}const s = {fontSize: \`calc(\${font.heading.size.large} + \${font.body.size.small})\`};`,
            errors: [{messageId: "arithmetic"}],
        },
        {
            code: `${importTokens}const s = {fontSize: font.body.size.medium / 2};`,
            output: `${importTokens}const s = {fontSize: \`calc(\${font.body.size.medium} / 2)\`};`,
            errors: [{messageId: "arithmetic"}],
        },
        // A hex alpha after a color token
        {
            code: `${importTokens}const c = \`\${semanticColor.core.border.neutral.default}FF\`;`,
            output: null,
            errors: [{messageId: "colorSuffix", data: {suffix: "FF"}}],
        },
        {
            code: `${importTokens}const c = \`\${graphicsPalette.blue_30}80\`;`,
            output: null,
            errors: [{messageId: "colorSuffix", data: {suffix: "80"}}],
        },
        {
            code: `${importNamespace}const c = \`0 0 4px \${tokens.semanticColor.core.border.neutral.default}4d\`;`,
            output: null,
            errors: [{messageId: "colorSuffix", data: {suffix: "4d"}}],
        },
        {
            code: `${importTokens}const c = semanticColor.core.border.neutral.default + "80";`,
            output: null,
            errors: [{messageId: "colorSuffix", data: {suffix: "80"}}],
        },
        // Converting a token to a number
        {
            code: `${importTokens}const w = Number(sizing.size_080) * 2;`,
            output: null,
            errors: [{messageId: "numberConversion", data: {name: "Number"}}],
        },
        {
            code: `${importTokens}const w = parseInt(sizing.size_080, 10);`,
            output: null,
            errors: [{messageId: "numberConversion", data: {name: "parseInt"}}],
        },
        {
            code: `${importTokens}const w = parseFloat(font.body.size.medium);`,
            output: null,
            errors: [
                {messageId: "numberConversion", data: {name: "parseFloat"}},
            ],
        },
        {
            code: `${importNamespace}const w = Number.parseFloat(tokens.border.radius.radius_080);`,
            output: null,
            errors: [
                {
                    messageId: "numberConversion",
                    data: {name: "Number.parseFloat"},
                },
            ],
        },
    ],
});
