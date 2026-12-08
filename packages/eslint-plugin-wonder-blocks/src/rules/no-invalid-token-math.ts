import {ESLintUtils} from "@typescript-eslint/utils";

import type {TSESLint, TSESTree} from "@typescript-eslint/utils";

import type {WonderBlocksPluginDocs} from "../types";
import {findImportedBinding, getStaticPropertyName} from "./import-utils";

const createRule = ESLintUtils.RuleCreator<WonderBlocksPluginDocs>(
    (name) =>
        `https://github.com/Khan/wonder-blocks/blob/main/packages/eslint-plugin-wonder-blocks/docs/${name}.md`,
);

type Options = [];
type MessageIds = "negation" | "unitSuffix" | "arithmetic";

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
    name: "no-invalid-token-math",
    meta: {
        docs: {
            description:
                "Disallow math on Wonder Blocks tokens, which are CSS variable strings.",
            recommended: true,
        },
        messages: {
            negation: `Don't negate a Wonder Blocks token. ${TOKEN_IS_A_STRING} Use \`calc(-1 * \${token})\` instead.`,
            unitSuffix: `Don't add a unit after a Wonder Blocks token. ${TOKEN_IS_A_STRING} The token already includes its unit, so remove \`{{unit}}\`.`,
            arithmetic: `Don't use math operators on Wonder Blocks tokens. ${TOKEN_IS_A_STRING} Use \`calc()\` instead, e.g. \`calc(\${sizing.size_080} * 2)\`.`,
        },
        fixable: "code",
        schema: [],
        type: "problem",
    },
    create(context) {
        const sourceCode = context.sourceCode;

        // The outermost member expression of each token value in the file,
        // e.g. `sizing.size_080` or `tokens.border.radius.radius_080`.
        const tokenValues = new Set<TSESTree.Node>();

        /**
         * Record the token value that starts at `node`, an expression that
         * evaluates to a token object (`sizing` or `tokens.sizing`).
         */
        function addTokenValue(node: TSESTree.Node) {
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
                tokenValues.add(current);
            }
        }

        function isTokenValue(node: TSESTree.Node): boolean {
            return tokenValues.has(unwrap(node));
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
                            addTokenValue(reference.identifier);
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
                                addTokenValue(parent);
                            }
                        }
                    }
                }
            },

            UnaryExpression: checkMath,

            BinaryExpression(node) {
                // `sizing.size_080 + "px"`
                if (
                    node.operator === "+" &&
                    isTokenValue(node.left) &&
                    node.right.type === "Literal" &&
                    typeof node.right.value === "string"
                ) {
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
                    const unit = quasi.value.cooked?.match(UNIT_SUFFIX_RE)?.[0];
                    if (!unit) {
                        return;
                    }
                    // The quasi's range starts at the `}` that closes the
                    // expression.
                    const start = quasi.range[0] + 1;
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
