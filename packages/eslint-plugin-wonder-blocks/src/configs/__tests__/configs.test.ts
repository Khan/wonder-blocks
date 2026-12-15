import {rules} from "../../rules";
import {configs} from "..";

const PLUGIN_PREFIX = "@khanacademy/wonder-blocks/";

/**
 * Get the severity of a rule's setting, e.g. "error" for both `"error"` and
 * `["error", {...options}]`.
 */
const getSeverity = (setting: unknown): unknown =>
    Array.isArray(setting) ? setting[0] : setting;

/**
 * Get the severity of each rule in a config.
 */
const getSeverities = (configRules: Record<string, unknown>) =>
    Object.fromEntries(
        Object.entries(configRules).map(([ruleId, setting]) => [
            ruleId,
            getSeverity(setting),
        ]),
    );

describe("configs", () => {
    describe("experimental", () => {
        it.each(Object.keys(rules))("should enable %s", (ruleName) => {
            // Arrange
            const ruleId = `${PLUGIN_PREFIX}${ruleName}`;

            // Act
            const severity = getSeverity(
                (configs.experimental.rules as Record<string, unknown>)[ruleId],
            );

            // Assert
            expect(severity).toBe("error");
        });

        it("should include every rule in strict", () => {
            // Arrange
            const strictRules = getSeverities(configs.strict.rules);

            // Act
            const experimentalRules = getSeverities(configs.experimental.rules);

            // Assert
            expect(experimentalRules).toMatchObject(strictRules);
        });

        it("should turn on the experimental option of no-deprecated-wb-api", () => {
            // Arrange
            const ruleId = `${PLUGIN_PREFIX}no-deprecated-wb-api`;

            // Act
            const setting = (
                configs.experimental.rules as Record<string, unknown>
            )[ruleId];

            // Assert
            expect(setting).toEqual(["error", {experimental: true}]);
        });
    });

    describe("strict", () => {
        it("should not turn on the experimental option of no-deprecated-wb-api", () => {
            // Arrange
            const ruleId = `${PLUGIN_PREFIX}no-deprecated-wb-api`;

            // Act
            const setting = (configs.strict.rules as Record<string, unknown>)[
                ruleId
            ];

            // Assert
            expect(setting).toBe("error");
        });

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
