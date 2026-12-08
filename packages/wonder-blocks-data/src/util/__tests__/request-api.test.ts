// eslint-disable-next-line import/no-unassigned-import
import {jest as wsJest} from "@khanacademy/wonder-stuff-testing";
import {Server} from "@khanacademy/wonder-blocks-core";
import {RequestFulfillment} from "../request-fulfillment";
import {RequestTracker} from "../request-tracking";

import {
    abortInflightRequests,
    fetchTrackedRequests,
    hasTrackedRequestsToBeFetched,
} from "../request-api";

describe("#fetchTrackedRequests", () => {
    describe("when server-side", () => {
        beforeEach(() => {
            rs.spyOn(Server, "isServerSide").mockReturnValue(true);
        });

        it("should call RequestTracker.Default.fulfillTrackedRequests", () => {
            // Arrange
            const fulfillTrackedRequestsSpy = rs.spyOn(
                RequestTracker.Default,
                "fulfillTrackedRequests",
            );

            // Act
            fetchTrackedRequests();

            // Assert
            expect(fulfillTrackedRequestsSpy).toHaveBeenCalled();
        });

        it("should return the response cache", async () => {
            // Arrange
            const responseCache: Record<string, any> = {};
            rs.spyOn(
                RequestTracker.Default,
                "fulfillTrackedRequests",
            ).mockResolvedValue(responseCache);

            // Act
            const result = await fetchTrackedRequests();

            // Assert
            expect(result).toBe(responseCache);
        });
    });

    describe("when client-side", () => {
        beforeEach(() => {
            rs.spyOn(Server, "isServerSide").mockReturnValue(false);
        });

        wsJest.afterEachRestoreEnv("NODE_ENV");

        describe("in production", () => {
            it("should reject with error", async () => {
                // Arrange
                process.env.NODE_ENV = "production";

                // Act
                const result = fetchTrackedRequests();

                // Assert
                await expect(result).rejects.toThrowErrorMatchingInlineSnapshot(
                    `[NotAllowedDataError: No CSR tracking]`,
                );
            });
        });

        describe("not in production", () => {
            it("should reject with error", async () => {
                // Arrange
                process.env.NODE_ENV = "test";

                // Act
                const result = fetchTrackedRequests();

                // Assert
                await expect(result).rejects.toThrowErrorMatchingInlineSnapshot(
                    `[NotAllowedDataError: Data requests are not tracked for fulfillment when when client-side]`,
                );
            });
        });
    });
});

describe("#hasTrackedRequestsToBeFetched", () => {
    describe("when server-side", () => {
        beforeEach(() => {
            rs.spyOn(Server, "isServerSide").mockReturnValue(true);
        });

        it("should call RequestTracker.Default.hasUnfulfilledRequests", () => {
            // Arrange
            const hasUnfulfilledRequestsSpy = rs.spyOn(
                RequestTracker.Default,
                "hasUnfulfilledRequests",
                "get",
            );

            // Act
            hasTrackedRequestsToBeFetched();

            // Assert
            expect(hasUnfulfilledRequestsSpy).toHaveBeenCalled();
        });

        it("should return the boolean value from RequestTracker.Default.hasUnfulfilledRequests", () => {
            // Arrange
            rs.spyOn(
                RequestTracker.Default,
                "hasUnfulfilledRequests",
                "get",
            ).mockReturnValue(true);

            // Act
            const result = hasTrackedRequestsToBeFetched();

            // Assert
            expect(result).toBeTrue();
        });
    });

    describe("when client-side", () => {
        beforeEach(() => {
            rs.spyOn(Server, "isServerSide").mockReturnValue(false);
        });

        wsJest.afterEachRestoreEnv("NODE_ENV");

        describe("in production", () => {
            it("should reject with error", () => {
                // Arrange
                process.env.NODE_ENV = "production";

                // Act
                const underTest = () => hasTrackedRequestsToBeFetched();

                // Assert
                expect(underTest).toThrowErrorMatchingInlineSnapshot(
                    `[NotAllowedDataError: No CSR tracking]`,
                );
            });
        });

        describe("not in production", () => {
            it("should reject with error", () => {
                // Arrange
                process.env.NODE_ENV = "test";

                // Act
                const underTest = () => hasTrackedRequestsToBeFetched();

                // Assert
                expect(underTest).toThrowErrorMatchingInlineSnapshot(
                    `[NotAllowedDataError: Data requests are not tracked for fulfillment when when client-side]`,
                );
            });
        });
    });
});

describe("#abortInflightRequests", () => {
    it("should call RequestFulfillment.Default.abortAll", () => {
        // Arrange
        const abortAllSpy = rs.spyOn(RequestFulfillment.Default, "abortAll");

        // Act
        abortInflightRequests();

        // Assert
        expect(abortAllSpy).toHaveBeenCalled();
    });
});
