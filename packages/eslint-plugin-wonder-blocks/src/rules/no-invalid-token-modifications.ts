import {ASTUtils, ESLintUtils} from "@typescript-eslint/utils";

import type {TSESLint, TSESTree} from "@typescript-eslint/utils";

import type {WonderBlocksPluginDocs} from "../types";
import {findImportedBinding, getStaticPropertyName} from "./import-utils";

const createRule = ESLintUtils.RuleCreator<WonderBlocksPluginDocs>(
    (name) =>
        `https://github.com/Khan/wonder-blocks/blob/main/packages/eslint-plugin-wonder-blocks/docs/${name}.md`,
);

type Options = [];
type MessageIds =
    | "negation"
    | "unitSuffix"
    | "colorSuffix"
    | "arithmetic"
    | "numberConversion";

const TOKENS_PACKAGE = "@khanacademy/wonder-blocks-tokens";

// The token exports whose values are CSS variable strings, e.g.
// `var(--wb-sizing-size_080)`. The deprecated `spacing` and `color` exports
// are plain numbers and hex strings, so they aren't listed.
const CSS_VAR_TOKEN_EXPORTS = [
    "border",
    "boxShadow",
    "font",
    "graphicsPalette",
    "semanticColor",
    "sizing",
];

// CSS units that are sometimes appended to a token by mistake. The token
// already includes its unit, e.g. `${sizing.size_080}px`.
const UNIT_SUFFIX_RE =
    /^(?:px|rem|em|%|vh|vw|vmin|vmax|ch|ex|pt)(?![a-zA-Z0-9_-])/;

// The token exports whose values are colors.
const COLOR_TOKEN_EXPORTS = new Set(["graphicsPalette", "semanticColor"]);

// A hex alpha channel appended to a color token by mistake, assuming the
// token is a hex color, e.g. `${semanticColor.core.border.neutral.default}FF`.
const HEX_SUFFIX_RE = /^[0-9a-fA-F]{1,2}(?![a-zA-Z0-9_-])/;

// Global functions that convert a string to a number. They return `NaN` for
// a token.
const NUMBER_CONVERSION_FUNCTIONS = new Set([
    "Number",
    "parseFloat",
    "parseInt",
]);

const ARITHMETIC_OPERATORS = new Set(["+", "-", "*", "/", "%", "**"]);

const TOKEN_IS_A_STRING =
    "Wonder Blocks tokens are CSS variable strings (e.g. `var(--wb-sizing-size_080)`), not numbers, so this produces invalid CSS that the browser drops.";

/**
 * A `calc()` expression built from token arithmetic, or null when the
 * expression can't be converted safely (e.g. a token plus a unitless number).
 */
type CalcExpression = {
    /** The text inside `calc(...)`, with tokens as `${...}` placeholders. */
    text: string;
    /** Whether the expression has a CSS length (a token) or is a number. */
    kind: "length" | "number";
    /** Whether `text` has an operator and needs parentheses when nested. */
    compound: boolean;
};

/**
 * Remove TypeScript-only wrappers, e.g. `sizing.size_080 as any`.
 */
function unwrap(node: TSESTree.Node): TSESTree.Node {
    let current = node;
    while (
        current.type === "TSAsExpression" ||
        current.type === "TSNonNullExpression" ||
        current.type === "TSSatisfiesExpression" ||
        current.type === "TSTypeAssertion"
    ) {
        current = current.expression;
    }
    return current;
}

/**
 * Whether `node` is a number literal, e.g. `2` or `-2`.
 */
function isNumber(node: TSESTree.Node): boolean {
    const current = unwrap(node);
    if (current.type === "Literal") {
        return typeof current.value === "number";
    }
    return (
        current.type === "UnaryExpression" &&
        (current.operator === "-" || current.operator === "+") &&
        isNumber(current.argument)
    );
}

export default createRule<Options, MessageIds>({
    name: "no-invalid-token-modifications",
    meta: {
        docs: {
            description:
                "Disallow math, unit or hex suffixes and number conversion on Wonder Blocks tokens, which are CSS variable strings.",
            recommended: true,
        },
        messages: {
            negation: `Don't negate a Wonder Blocks token. ${TOKEN_IS_A_STRING} Use \`calc(-1 * \${token})\` instead.`,
            unitSuffix: `Don't add a unit after a Wonder Blocks token. ${TOKEN_IS_A_STRING} The token already includes its unit, so remove \`{{unit}}\`.`,
            colorSuffix: `Don't add \`{{suffix}}\` after a Wonder Blocks color token. ${TOKEN_IS_A_STRING} To change a color's opacity, use \`color-mix()\`, e.g. \`color-mix(in srgb, \${semanticColor.core.border.neutral.default} 50%, transparent)\`.`,
            numberConversion: `Don't convert a Wonder Blocks token to a number. ${TOKEN_IS_A_STRING} \`{{name}}()\` returns \`NaN\`. Use \`calc()\` for math, e.g. \`calc(\${sizing.size_080} * 2)\`.`,
            arithmetic: `Don't use math operators on Wonder Blocks tokens. ${TOKEN_IS_A_STRING} Use \`calc()\` instead, e.g. \`calc(\${sizing.size_080} * 2)\`.`,
        },
        fixable: "code",
        schema: [],
        type: "problem",
    },
    create(context) {
        const sourceCode = context.sourceCode;

        // The outermost member expression of each token value in the file,
        // e.g. `sizing.size_080` or `tokens.border.radius.radius_080`, mapped
        // to the name of the token export it comes from.
        const tokenValues = new Map<TSESTree.Node, string>();

        /**
         * Record the token value that starts at `node`, an expression that
         * evaluates to a token object (`sizing` or `tokens.sizing`).
         */
        function addTokenValue(node: TSESTree.Node, exportName: string) {
            let current: TSESTree.Node = node;
            while (
                current.parent?.type === "MemberExpression" &&
                current.parent.object === current
            ) {
                current = current.parent;
            }
            // The token object itself (e.g. `Object.keys(sizing)`) isn't a
            // value.
            if (current !== node) {
                tokenValues.set(current, exportName);
            }
        }

        function isTokenValue(node: TSESTree.Node): boolean {
            return tokenValues.has(unwrap(node));
        }

        function isColorToken(node: TSESTree.Node): boolean {
            const exportName = tokenValues.get(unwrap(node));
            return exportName != null && COLOR_TOKEN_EXPORTS.has(exportName);
        }

        /**
         * The name of the global number conversion function that `node`
         * calls, e.g. `Number` or `parseInt` (also as `Number.parseInt`), or
         * null.
         */
        function getNumberConversionName(
            node: TSESTree.CallExpression,
        ): string | null {
            const callee = node.callee;
            let name: string | null = null;
            let globalName: string;
            if (callee.type === "Identifier") {
                name = callee.name;
                globalName = callee.name;
            } else if (
                callee.type === "MemberExpression" &&
                callee.object.type === "Identifier" &&
                callee.object.name === "Number"
            ) {
                const property = getStaticPropertyName(callee);
                name = property && `Number.${property}`;
                globalName = "Number";
                if (property !== "parseFloat" && property !== "parseInt") {
                    return null;
                }
            } else {
                return null;
            }
            if (!name || !NUMBER_CONVERSION_FUNCTIONS.has(globalName)) {
                return null;
            }
            // A local function or variable with the same name isn't the
            // global.
            const variable = ASTUtils.findVariable(
                sourceCode.getScope(node),
                globalName,
            );
            if (variable && variable.defs.length > 0) {
                return null;
            }
            return name;
        }

        /**
         * Whether `node` is a token, or math that includes a token, e.g.
         * `sizing.size_080 * 2` or `-sizing.size_080`.
         */
        function containsToken(node: TSESTree.Node): boolean {
            const current = unwrap(node);
            if (isTokenValue(current)) {
                return true;
            }
            if (
                current.type === "BinaryExpression" &&
                ARITHMETIC_OPERATORS.has(current.operator)
            ) {
                // `sizing.size_080 + " "` is a string, not math on a token.
                if (current.operator === "+") {
                    return isInvalidMath(current);
                }
                return (
                    containsToken(current.left) || containsToken(current.right)
                );
            }
            if (
                current.type === "UnaryExpression" &&
                (current.operator === "-" || current.operator === "+")
            ) {
                return containsToken(current.argument);
            }
            return false;
        }

        /**
         * Whether `node` is math on a token that produces invalid CSS.
         */
        function isInvalidMath(node: TSESTree.Node): boolean {
            if (node.type === "UnaryExpression") {
                return (
                    (node.operator === "-" || node.operator === "+") &&
                    containsToken(node.argument)
                );
            }
            if (
                node.type !== "BinaryExpression" ||
                !ARITHMETIC_OPERATORS.has(node.operator) ||
                node.left.type === "PrivateIdentifier"
            ) {
                return false;
            }
            if (node.operator !== "+") {
                return containsToken(node.left) || containsToken(node.right);
            }
            // `+` with a string is concatenation, e.g.
            // `"1px solid " + semanticColor.core.border.neutral.default`.
            // Only report it when both sides are tokens or numbers.
            const {left, right} = node;
            return (
                (containsToken(left) &&
                    (containsToken(right) || isNumber(right))) ||
                (containsToken(right) && isNumber(left))
            );
        }

        function wrap(expression: CalcExpression): string {
            return expression.compound
                ? `(${expression.text})`
                : expression.text;
        }

        /**
         * Convert math on tokens into the text of a `calc()` expression, or
         * return null when there's no safe conversion.
         */
        function toCalc(node: TSESTree.Node): CalcExpression | null {
            const current = unwrap(node);

            if (isTokenValue(current)) {
                return {
                    text: `\${${sourceCode.getText(current)}}`,
                    kind: "length",
                    compound: false,
                };
            }

            if (
                current.type === "Literal" &&
                typeof current.value === "number"
            ) {
                return {text: current.raw, kind: "number", compound: false};
            }

            if (
                current.type === "UnaryExpression" &&
                current.operator === "-"
            ) {
                const argument = toCalc(current.argument);
                if (!argument) {
                    return null;
                }
                if (argument.kind === "number") {
                    return {
                        text: `-${wrap(argument)}`,
                        kind: "number",
                        compound: argument.compound,
                    };
                }
                return {
                    text: `-1 * ${wrap(argument)}`,
                    kind: "length",
                    compound: true,
                };
            }

            if (
                current.type !== "BinaryExpression" ||
                current.left.type === "PrivateIdentifier"
            ) {
                return null;
            }

            const left = toCalc(current.left);
            const right = toCalc(current.right);
            if (!left || !right) {
                return null;
            }

            switch (current.operator) {
                case "+":
                case "-": {
                    // A length plus a unitless number (e.g.
                    // `sizing.size_080 + 2`) needs a unit we can't guess.
                    if (left.kind !== right.kind) {
                        return null;
                    }
                    const rightText =
                        current.operator === "-" ? wrap(right) : right.text;
                    return {
                        text: `${left.text} ${current.operator} ${rightText}`,
                        kind: left.kind,
                        compound: true,
                    };
                }
                case "*":
                    // Two lengths can't be multiplied in CSS.
                    if (left.kind === "length" && right.kind === "length") {
                        return null;
                    }
                    return {
                        text: `${wrap(left)} * ${wrap(right)}`,
                        kind:
                            left.kind === "length" || right.kind === "length"
                                ? "length"
                                : "number",
                        compound: true,
                    };
                case "/":
                    // CSS can only divide by a number.
                    if (right.kind !== "number") {
                        return null;
                    }
                    return {
                        text: `${wrap(left)} / ${wrap(right)}`,
                        kind: left.kind,
                        compound: true,
                    };
                default:
                    return null;
            }
        }

        /**
         * Report math on a token, with a `calc()` fix when there's a safe one.
         * Only the outermost expression is reported, so
         * `sizing.size_080 * 2 + sizing.size_040` is one error.
         */
        function checkMath(
            node: TSESTree.BinaryExpression | TSESTree.UnaryExpression,
        ) {
            if (!isInvalidMath(node)) {
                return;
            }
            const parent = node.parent;
            if (
                (parent.type === "BinaryExpression" ||
                    parent.type === "UnaryExpression") &&
                isInvalidMath(parent)
            ) {
                return;
            }

            const calc = toCalc(node);
            const fix =
                calc && calc.kind === "length"
                    ? (fixer: TSESLint.RuleFixer) =>
                          fixer.replaceText(node, `\`calc(${calc.text})\``)
                    : null;

            const isNegation =
                node.type === "UnaryExpression" &&
                node.operator === "-" &&
                isTokenValue(node.argument);

            context.report({
                node,
                messageId: isNegation ? "negation" : "arithmetic",
                fix,
            });
        }

        return {
            Program() {
                for (const exportName of CSS_VAR_TOKEN_EXPORTS) {
                    const binding = findImportedBinding(
                        sourceCode,
                        TOKENS_PACKAGE,
                        exportName,
                    );
                    for (const variable of binding.named) {
                        for (const reference of variable.references) {
                            addTokenValue(reference.identifier, exportName);
                        }
                    }
                    for (const variable of binding.namespace) {
                        for (const reference of variable.references) {
                            const parent = reference.identifier.parent;
                            if (
                                parent?.type === "MemberExpression" &&
                                parent.object === reference.identifier &&
                                getStaticPropertyName(parent) === exportName
                            ) {
                                addTokenValue(parent, exportName);
                            }
                        }
                    }
                }
            },

            UnaryExpression: checkMath,

            // `Number(sizing.size_080)`
            CallExpression(node) {
                const [argument] = node.arguments;
                // Math inside the call, e.g. `Number(-sizing.size_080)`, is
                // reported on its own.
                if (!argument || !isTokenValue(argument)) {
                    return;
                }
                const name = getNumberConversionName(node);
                if (name) {
                    context.report({
                        node,
                        messageId: "numberConversion",
                        data: {name},
                    });
                }
            },

            BinaryExpression(node) {
                // `sizing.size_080 + "px"`
                if (
                    node.operator === "+" &&
                    isTokenValue(node.left) &&
                    node.right.type === "Literal" &&
                    typeof node.right.value === "string"
                ) {
                    // `semanticColor.core.border.neutral.default + "80"`
                    const hex = isColorToken(node.left)
                        ? node.right.value.match(HEX_SUFFIX_RE)?.[0]
                        : undefined;
                    if (hex) {
                        context.report({
                            node: node.right,
                            messageId: "colorSuffix",
                            data: {suffix: hex},
                        });
                        return;
                    }
                    const unit = node.right.value.match(UNIT_SUFFIX_RE)?.[0];
                    if (unit) {
                        const left = node.left;
                        context.report({
                            node: node.right,
                            messageId: "unitSuffix",
                            data: {unit},
                            // Only fix when the string is just the unit, e.g.
                            // `sizing.size_080 + "px"` -> `sizing.size_080`.
                            fix:
                                node.right.value === unit
                                    ? (fixer) =>
                                          fixer.replaceText(
                                              node,
                                              sourceCode.getText(left),
                                          )
                                    : null,
                        });
                        return;
                    }
                }
                checkMath(node);
            },

            // `${sizing.size_080}px`
            TemplateLiteral(node) {
                node.expressions.forEach((expression, index) => {
                    if (!isTokenValue(expression)) {
                        return;
                    }
                    const quasi = node.quasis[index + 1];
                    // The quasi's range starts at the `}` that closes the
                    // expression.
                    const start = quasi.range[0] + 1;
                    const hex = isColorToken(expression)
                        ? quasi.value.cooked?.match(HEX_SUFFIX_RE)?.[0]
                        : undefined;
                    if (hex) {
                        context.report({
                            loc: {
                                start: sourceCode.getLocFromIndex(start),
                                end: sourceCode.getLocFromIndex(
                                    start + hex.length,
                                ),
                            },
                            messageId: "colorSuffix",
                            data: {suffix: hex},
                        });
                        return;
                    }
                    const unit = quasi.value.cooked?.match(UNIT_SUFFIX_RE)?.[0];
                    if (!unit) {
                        return;
                    }
                    const end = start + unit.length;
                    context.report({
                        loc: {
                            start: sourceCode.getLocFromIndex(start),
                            end: sourceCode.getLocFromIndex(end),
                        },
                        messageId: "unitSuffix",
                        data: {unit},
                        fix: (fixer) => fixer.removeRange([start, end]),
                    });
                });
            },
        };
    },
    defaultOptions: [],
});
