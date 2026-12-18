import {
    applyExperimentalConfigPatch,
    applyReadmePatch,
    applyRulesIndexPatch,
} from "../patches";

// Minimal fixtures that match the regex patterns each patch function expects.

const RULES_INDEX_SRC = `import {TSESLint} from "@typescript-eslint/utils";

import noExistingRule from "./no-existing-rule";

const rules: Record<string, TSESLint.RuleModule<string, readonly unknown[]>> = {
    "no-existing-rule": noExistingRule,
};

export {rules};
`;

const RULES_INDEX_WITH_WRAPPED_ENTRY_SRC = `import {TSESLint} from "@typescript-eslint/utils";

import aVeryLongExistingRuleName from "./a-very-long-existing-rule-name";
import noExistingRule from "./no-existing-rule";

const rules: Record<string, TSESLint.RuleModule<string, readonly unknown[]>> = {
    "a-very-long-existing-rule-name":
        aVeryLongExistingRuleName,
    "no-existing-rule": noExistingRule,
};

export {rules};
`;

const EXPERIMENTAL_CONFIG_SRC = `import strict from "./strict";

export default {
    ...strict,
    rules: {
        ...strict.rules,
        "@khanacademy/wonder-blocks/no-existing-rule": "error",
    },
};
`;

const README_SRC = `## Rules

| Rule | Enabled in \`recommended\`| Enabled in \`strict\` | Enabled in \`experimental\` |
|------|-------------------------|---------------------|---------------------------|
| [\`no-existing-rule\`](docs/no-existing-rule.md)| |✅|✅|
`;

describe("applyRulesIndexPatch", () => {
    it("should add the import for the new rule", () => {
        // Arrange
        const ruleName = "no-new-rule";

        // Act
        const result = applyRulesIndexPatch(RULES_INDEX_SRC, ruleName);

        // Assert
        expect(result).toContain(`import noNewRule from "./no-new-rule";`);
    });

    it("should add the map entry for the new rule", () => {
        // Arrange
        const ruleName = "no-new-rule";

        // Act
        const result = applyRulesIndexPatch(RULES_INDEX_SRC, ruleName);

        // Assert
        expect(result).toContain(`"no-new-rule": noNewRule,`);
    });

    it("should insert imports in alphabetical order", () => {
        // Arrange
        const ruleName = "no-alpha-rule";

        // Act
        const result = applyRulesIndexPatch(RULES_INDEX_SRC, ruleName);

        // Assert
        const alphaPos = result.indexOf("no-alpha-rule");
        const existingPos = result.indexOf("no-existing-rule");
        expect(alphaPos).toBeLessThan(existingPos);
    });

    it("should keep wrapped map entries together when sorting", () => {
        // Arrange
        const ruleName = "b-new-rule";

        // Act
        const result = applyRulesIndexPatch(
            RULES_INDEX_WITH_WRAPPED_ENTRY_SRC,
            ruleName,
        );

        // Assert
        expect(result).toContain(`    "a-very-long-existing-rule-name":
        aVeryLongExistingRuleName,
    "b-new-rule": bNewRule,
    "no-existing-rule": noExistingRule,
};`);
    });

    it("should throw if the rule already exists", () => {
        // Arrange
        const ruleName = "no-existing-rule";

        // Act
        const underTest = () => applyRulesIndexPatch(RULES_INDEX_SRC, ruleName);

        // Assert
        expect(underTest).toThrow(`"no-existing-rule" already appears`);
    });
});

describe("applyExperimentalConfigPatch", () => {
    it("should enable the new rule", () => {
        // Arrange
        const ruleName = "no-new-rule";

        // Act
        const result = applyExperimentalConfigPatch(
            EXPERIMENTAL_CONFIG_SRC,
            ruleName,
        );

        // Assert
        expect(result).toContain(
            `        "@khanacademy/wonder-blocks/no-new-rule": "error",\n    },`,
        );
    });

    it("should keep the existing rules", () => {
        // Arrange
        const ruleName = "no-new-rule";

        // Act
        const result = applyExperimentalConfigPatch(
            EXPERIMENTAL_CONFIG_SRC,
            ruleName,
        );

        // Assert
        expect(result).toContain(
            `"@khanacademy/wonder-blocks/no-existing-rule": "error",`,
        );
    });

    it("should throw if the rule already exists", () => {
        // Arrange
        const ruleName = "no-existing-rule";

        // Act
        const underTest = () =>
            applyExperimentalConfigPatch(EXPERIMENTAL_CONFIG_SRC, ruleName);

        // Assert
        expect(underTest).toThrow(`"no-existing-rule" already appears`);
    });
});

describe("applyReadmePatch", () => {
    it("should add a row for the new rule to the rules table", () => {
        // Arrange
        const ruleName = "no-new-rule";

        // Act
        const result = applyReadmePatch(README_SRC, ruleName);

        // Assert
        expect(result).toContain(
            "| [`no-new-rule`](docs/no-new-rule.md)| | |✅|",
        );
    });

    it("should insert rows in alphabetical order", () => {
        // Arrange
        const ruleName = "no-alpha-rule";

        // Act
        const result = applyReadmePatch(README_SRC, ruleName);

        // Assert
        const alphaPos = result.indexOf("no-alpha-rule");
        const existingPos = result.indexOf("no-existing-rule");
        expect(alphaPos).toBeLessThan(existingPos);
    });

    it("should throw if the rule already exists", () => {
        // Arrange
        const ruleName = "no-existing-rule";

        // Act
        const underTest = () => applyReadmePatch(README_SRC, ruleName);

        // Assert
        expect(underTest).toThrow(`"no-existing-rule" already appears`);
    });
});
