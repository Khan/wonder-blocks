import {renderHook} from "@testing-library/react";
import {
    renderHookStatic,
    testHarness,
} from "@khanacademy/wonder-blocks-testing-core";

import {Server} from "@khanacademy/wonder-blocks-core";

import TrackData from "../../components/track-data";
import {RequestFulfillment} from "../../util/request-fulfillment";
import {SsrCache} from "../../util/ssr-cache";
import {RequestTracker} from "../../util/request-tracking";
import {DataError} from "../../util/data-error";
import * as UseRequestInterception from "../use-request-interception";

import {useServerEffect} from "../use-server-effect";

rs.mock("../use-request-interception");

describe("#useServerEffect", () => {
    beforeEach(() => {
        rs.resetAllMocks();

        const responseCache = new SsrCache();
        rs.spyOn(SsrCache, "Default", "get").mockReturnValue(responseCache);
        rs.spyOn(RequestFulfillment, "Default", "get").mockReturnValue(
            new RequestFulfillment(),
        );
        rs.spyOn(RequestTracker, "Default", "get").mockReturnValue(
            new RequestTracker(responseCache),
        );

        // Simple implementation of request interception that just returns
        // the handler.
        rs.spyOn(
            UseRequestInterception,
            "useRequestInterception",
        ).mockImplementation((_: any, handler: any) => handler);
    });

    it("should call useRequestInterception", () => {
        // Arrange
        const useRequestInterceptSpy = rs
            .spyOn(UseRequestInterception, "useRequestInterception")
            .mockReturnValue(rs.fn());
        const fakeHandler = rs.fn();

        // Act
        renderHookStatic(() => useServerEffect("ID", fakeHandler));

        // Assert
        expect(useRequestInterceptSpy).toHaveBeenCalledWith("ID", fakeHandler);
    });

    describe("when server-side", () => {
        beforeEach(() => {
            rs.spyOn(Server, "isServerSide").mockReturnValue(true);
        });

        it("should return null if no cached result", () => {
            // Arrange
            const fakeHandler = rs.fn();

            // Act
            const {
                result: {current: result},
            } = renderHookStatic(() => useServerEffect("ID", fakeHandler));

            // Assert
            expect(result).toBeNull();
        });

        it("should not directly request fulfillment", () => {
            // Arrange
            const fakeHandler = rs.fn();
            const fulfillRequestSpy = rs.spyOn(
                RequestFulfillment.Default,
                "fulfill",
            );

            // Act
            renderHookStatic(() => useServerEffect("ID", fakeHandler));

            // Assert
            expect(fulfillRequestSpy).not.toHaveBeenCalled();
        });

        it("should track the intercepted request", () => {
            // Arrange
            const fakeHandler = rs.fn();
            const interceptedHandler = rs.fn();
            rs.spyOn(
                UseRequestInterception,
                "useRequestInterception",
            ).mockReturnValue(interceptedHandler);
            const trackDataRequestSpy = rs.spyOn(
                RequestTracker.Default,
                "trackDataRequest",
            );

            // Act
            renderHookStatic(() => useServerEffect("ID", fakeHandler), {
                wrapper: TrackData,
            });

            // Assert
            expect(trackDataRequestSpy).toHaveBeenCalledWith(
                "ID",
                interceptedHandler,
                true,
            );
        });

        it("should not track the intercepted request if skip is true", () => {
            // Arrange
            const fakeHandler = rs.fn();
            const interceptedHandler = rs.fn();
            rs.spyOn(
                UseRequestInterception,
                "useRequestInterception",
            ).mockReturnValue(interceptedHandler);
            const trackDataRequestSpy = rs.spyOn(
                RequestTracker.Default,
                "trackDataRequest",
            );

            // Act
            renderHookStatic(
                () => useServerEffect("ID", fakeHandler, {skip: true}),
                {
                    wrapper: TrackData,
                },
            );

            // Assert
            expect(trackDataRequestSpy).not.toHaveBeenCalled();
        });

        it("should not track the intercepted request if there is a cached result", () => {
            // Arrange
            const fakeHandler = rs.fn();
            const interceptedHandler = rs.fn();
            rs.spyOn(SsrCache.Default, "getEntry").mockReturnValueOnce({
                data: "DATA",
                error: undefined,
            });
            rs.spyOn(
                UseRequestInterception,
                "useRequestInterception",
            ).mockReturnValue(interceptedHandler);
            const trackDataRequestSpy = rs.spyOn(
                RequestTracker.Default,
                "trackDataRequest",
            );

            // Act
            renderHookStatic(() => useServerEffect("ID", fakeHandler), {
                wrapper: TrackData,
            });

            // Assert
            expect(trackDataRequestSpy).not.toHaveBeenCalled();
        });

        it("should return data cached result", () => {
            // Arrange
            const fakeHandler = rs.fn();
            rs.spyOn(SsrCache.Default, "getEntry").mockReturnValueOnce({
                data: "DATA",
                error: undefined,
            });

            // Act
            const {
                result: {current: result},
            } = renderHookStatic(() => useServerEffect("ID", fakeHandler));

            // Assert
            expect(result).toEqual({status: "success", data: "DATA"});
        });

        it("should return error cached result", () => {
            // Arrange
            const fakeHandler = rs.fn();
            rs.spyOn(SsrCache.Default, "getEntry").mockReturnValueOnce({
                error: "ERROR",
            });

            // Act
            const {
                result: {current: result},
            } = renderHookStatic(() => useServerEffect("ID", fakeHandler));

            // Assert
            expect(result).toEqual({
                status: "error",
                error: expect.any(DataError),
            });
        });
    });

    describe("when client-side", () => {
        beforeEach(() => {
            rs.spyOn(Server, "isServerSide").mockReturnValue(false);
        });

        it("should return null if no cached result", () => {
            // Arrange
            const fakeHandler = rs.fn();

            // Act
            const {
                result: {current: result},
            } = renderHook(() => useServerEffect("ID", fakeHandler));

            // Assert
            expect(result).toBeNull();
        });

        it("should return data cached result", () => {
            // Arrange
            const fakeHandler = rs.fn();
            rs.spyOn(SsrCache.Default, "getEntry").mockReturnValueOnce({
                data: "DATA",
                error: undefined,
            });

            // Act
            const {
                result: {current: result},
            } = renderHook(() => useServerEffect("ID", fakeHandler));

            // Assert
            expect(result).toEqual({status: "success", data: "DATA"});
        });

        it("should return error cached result", () => {
            // Arrange
            const fakeHandler = rs.fn();
            rs.spyOn(SsrCache.Default, "getEntry").mockReturnValueOnce({
                error: "ERROR",
            });

            // Act
            const {
                result: {current: result},
            } = renderHook(() => useServerEffect("ID", fakeHandler));

            // Assert
            expect(result).toEqual({
                status: "error",
                error: expect.any(DataError),
            });
        });

        it("should not track the request", () => {
            // Arrange
            const fakeHandler = rs.fn().mockReturnValue(
                new Promise(() => {
                    /*prevent act() warning*/
                }),
            );
            const trackDataRequestSpy = rs.spyOn(
                RequestTracker.Default,
                "trackDataRequest",
            );
            const HarnessedTrackData = testHarness(TrackData, {
                // We don't care about the error that can get thrown.
                boundary: rs.fn(),
            });

            // Act
            renderHook(() => useServerEffect("ID", fakeHandler), {
                wrapper: HarnessedTrackData,
            });

            // Assert
            expect(trackDataRequestSpy).not.toHaveBeenCalled();
        });

        it("should not request fulfillment", () => {
            // Arrange
            const fakeHandler = rs.fn().mockReturnValue(
                new Promise(() => {
                    /*prevent act() warning*/
                }),
            );
            const fulfillRequestSpy = rs.spyOn(
                RequestFulfillment.Default,
                "fulfill",
            );

            // Act
            renderHook(() => useServerEffect("ID", fakeHandler));

            // Assert
            expect(fulfillRequestSpy).not.toHaveBeenCalled();
        });
    });
});
