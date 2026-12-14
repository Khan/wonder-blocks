import {rules} from "../../rules";
import {configs} from "..";

const PLUGIN_PREFIX = "@khanacademy/wonder-blocks/";

describe("configs", () => {
    describe("experimental", () => {
        it.each(Object.keys(rules))("should enable %s", (ruleName) => {
            // Arrange
            const ruleId = `${PLUGIN_PREFIX}${ruleName}`;

            // Act
            const severity = (
                configs.experimental.rules as Record<string, unknown>
            )[ruleId];

            // Assert
            expect(severity).toBe("error");
        });

        it("should include every rule in strict", () => {
            // Arrange
            const strictRules = configs.strict.rules;

            // Act
            const experimentalRules = configs.experimental.rules;

            // Assert
            expect(experimentalRules).toMatchObject(strictRules);
        });
    });

    describe("strict", () => {
        it("should include every rule in recommended", () => {
            // Arrange
            const recommendedRules = configs.recommended.rules;

            // Act
            const strictRules = configs.strict.rules;

            // Assert
            expect(strictRules).toMatchObject(recommendedRules);
        });
    });
});
