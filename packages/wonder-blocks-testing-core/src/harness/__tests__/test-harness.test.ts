import * as MTH from "../make-test-harness";
import {DefaultAdapters, DefaultConfigs} from "../adapters/adapters";

rs.mock("../make-test-harness", () => {
    const returnValueFake = {
        thisisa: "PRETEND REACT COMPONENT",
    } as const;
    const harnessFake = rs.fn().mockReturnValue(returnValueFake);
    return {
        harnessFake,
        returnValueFake,
        makeTestHarness: rs.fn().mockReturnValue(harnessFake),
    };
});

describe("#testHarness", () => {
    it("should be created by calling makeTestHarness with the DefaultAdapters and DefaultConfigs", async () => {
        // Arrange
        const makeTestHarnessSpy = rs.spyOn(MTH, "makeTestHarness");

        // Act
        await import("../test-harness");

        // Assert
        expect(makeTestHarnessSpy).toHaveBeenCalledWith(
            DefaultAdapters,
            DefaultConfigs,
        );
    });

    it("should invoke the function made by makeTestHarness", async () => {
        // Arrange
        const Component = () => null;
        const config = {
            router: "/boo",
        } as const;
        // @ts-expect-error We know harnessFake isn't real, we add it in the
        // mocks at the top of this file.
        const [{harnessFake}, {testHarness}] = await Promise.all([
            import("../make-test-harness"),
            import("../test-harness"),
        ]);

        // Act
        testHarness(Component, config);

        // Assert
        expect(harnessFake).toHaveBeenCalledWith(Component, config);
    });

    it("should return the returned value of the function made by makeTestHarness", async () => {
        // Arrange
        const Component = () => null;
        const config = {
            router: "/boo",
        } as const;
        // @ts-expect-error We know harnessFake isn't real, we add it in the
        // mocks at the top of this file.
        const [{returnValueFake}, {testHarness}] = await Promise.all([
            import("../make-test-harness"),
            import("../test-harness"),
        ]);

        // Act
        const result = testHarness(Component, config);

        // Assert
        expect(result).toBe(returnValueFake);
    });
});
