import * as path from "node:path";

import type {Config, LinterResult, PublicApi} from "stylelint";

// Stylelint and `stylelint.config.ts` are ES modules that we want Node to load
// as-is, not through the test runner's bundler. Node can `require()` them, so
// load them with Node's own `require`. Get `createRequire` from
// `process.getBuiltinModule()` so the test runner can't swap it for its own.
const {createRequire} = process.getBuiltinModule("node:module");
const rootDir = path.join(__dirname, "../../..");
const nodeRequire = createRequire(path.join(rootDir, "package.json"));

const stylelint: PublicApi = nodeRequire("stylelint");
const config: Config = nodeRequire(
    path.join(rootDir, "stylelint.config.ts"),
).default;

const RULE = "declaration-property-value-disallowed-list";

const VAR_SUFFIX_MESSAGE = `Text right after \`var(…)\` (e.g. \`var(--wb-sizing-size_080)px\`) is invalid CSS, so browsers drop the whole declaration. Tokens already include their unit; use \`calc()\` for math and \`color-mix()\` to change a color's opacity. (${RULE})`;

/**
 * Lint `code` with only the repo's setting for this rule, so the other rules
 * (and the token CSS that some of them read) don't affect the results.
 */
const lintCss = async (code: string) => {
    const result: LinterResult = await stylelint.lint({
        code,
        config: {rules: {[RULE]: config.rules?.[RULE]}},
    });
    return result.results[0].warnings.filter(
        (warning) => warning.rule === RULE,
    );
};

describe("stylelint config: text after var()", () => {
    it.each([
        "margin: var(--wb-sizing-size_040)px",
        "padding: var(--wb-sizing-size_040)rem 0",
        "border-color: var(--wb-semanticColor-core-border-neutral-default)80",
        "inline-size: var(--wb-sizing-size_080)%",
    ])("reports `%s`", async (declaration) => {
        // Arrange
        const code = `.a { ${declaration}; }`;

        // Act
        const warnings = await lintCss(code);

        // Assert
        expect(warnings.map((warning) => warning.text)).toEqual([
            VAR_SUFFIX_MESSAGE,
        ]);
    });

    it.each([
        "margin: var(--wb-sizing-size_040)",
        "margin-inline: var(--wb-sizing-size_040) var(--wb-sizing-size_080)",
        "inline-size: calc(var(--wb-sizing-size_080) * 2)",
        "border: var(--wb-border-width-thin) solid var(--wb-semanticColor-core-border-neutral-default)",
        "border-color: color-mix(in srgb, var(--wb-semanticColor-core-border-neutral-default) 50%, transparent)",
    ])("allows `%s`", async (declaration) => {
        // Arrange
        const code = `.a { ${declaration}; }`;

        // Act
        const warnings = await lintCss(code);

        // Assert
        expect(warnings).toEqual([]);
    });
});
