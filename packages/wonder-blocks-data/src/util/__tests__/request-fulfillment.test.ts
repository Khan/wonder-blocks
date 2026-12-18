import {RequestFulfillment} from "../request-fulfillment";
import {DataError} from "../data-error";

describe("RequestFulfillment", () => {
    it("should provide static default instance", () => {
        // Arrange

        // Act
        const defaultInstance = RequestFulfillment.Default;

        // Assert
        expect(defaultInstance).toBe(RequestFulfillment.Default);
        expect(defaultInstance).toBeInstanceOf(RequestFulfillment);
    });

    describe("#fulfill", () => {
        it("should resolve to an error result", async () => {
            // Arrange
            const requestFulfillment = new RequestFulfillment();
            const fakeBadRequestHandler = () => Promise.reject("OH NO!");

            // Act
            const result = await requestFulfillment.fulfill("ID", {
                handler: fakeBadRequestHandler,
            });

            // Assert
            expect(result).toStrictEqual({
                status: "error",
                error: expect.any(DataError),
            });
        });

        it("should resolve to an aborted result", async () => {
            // Arrange
            const requestFulfillment = new RequestFulfillment();
            const abortError = new Error("abort abort abort, awoooga");
            abortError.name = "AbortError";
            const fakeBadRequestHandler = () => Promise.reject(abortError);

            // Act
            const result = await requestFulfillment.fulfill("ID", {
                handler: fakeBadRequestHandler,
            });

            // Assert
            expect(result).toStrictEqual({
                status: "aborted",
            });
        });

        it("should resolve to a data result", async () => {
            // Arrange
            const requestFulfillment = new RequestFulfillment();
            const fakeRequestHandler = () => Promise.resolve("DATA!");

            // Act
            const result = await requestFulfillment.fulfill("ID", {
                handler: fakeRequestHandler,
            });

            // Assert
            expect(result).toStrictEqual({
                status: "success",
                data: "DATA!",
            });
        });

        it("should resolve to an error result when the handler throws", async () => {
            // Arrange
            const requestFulfillment = new RequestFulfillment();
            const error = new Error("OH NO!");
            const fakeRequestHandler = () => {
                throw error;
            };

            // Act
            const result = await requestFulfillment.fulfill("ID", {
                handler: fakeRequestHandler,
            });

            // Assert
            expect(result).toStrictEqual({status: "error", error});
        });

        it("should resolve to an error result when the handler rejects with nothing", async () => {
            // Arrange
            const requestFulfillment = new RequestFulfillment();
            const fakeRequestHandler = () => Promise.reject(undefined);

            // Act
            const result = await requestFulfillment.fulfill("ID", {
                handler: fakeRequestHandler,
            });

            // Assert
            expect(result).toHaveProperty("status", "error");
        });

        it("should keep tracking a request made after an abort when the aborted request ends", async () => {
            // Arrange
            const requestFulfillment = new RequestFulfillment();
            const fakeRequestHandler = rs
                .fn()
                .mockResolvedValueOnce("ABORTED")
                .mockReturnValue(new Promise(() => {}));
            const aborted = requestFulfillment.fulfill("ID", {
                handler: fakeRequestHandler,
            });
            requestFulfillment.abort("ID");
            const promise = requestFulfillment.fulfill("ID", {
                handler: fakeRequestHandler,
            });
            await aborted;

            // Act
            const result = requestFulfillment.fulfill("ID", {
                handler: fakeRequestHandler,
            });

            // Assert
            expect(result).toBe(promise);
        });

        it("should reuse inflight requests", () => {
            // Arrange
            const requestFulfillment = new RequestFulfillment();
            const fakeRequestHandler = () => Promise.resolve("DATA!");

            // Act
            const promise = requestFulfillment.fulfill("ID", {
                handler: fakeRequestHandler,
            });
            const result = requestFulfillment.fulfill("ID", {
                handler: fakeRequestHandler,
            });

            // Assert
            expect(result).toBe(promise);
        });

        it("should remove inflight requests upon completion", async () => {
            // Arrange
            const requestFulfillment = new RequestFulfillment();
            const fakeRequestHandler = () => Promise.resolve("DATA!");

            // Act
            const promise = requestFulfillment.fulfill("ID", {
                handler: fakeRequestHandler,
            });
            await promise;
            const result = requestFulfillment.fulfill("ID", {
                handler: fakeRequestHandler,
            });

            // Assert
            expect(result).not.toBe(promise);
        });
    });

    describe("#fulfill with the fresh option", () => {
        it("should make a new request when there is no inflight request", () => {
            // Arrange
            const requestFulfillment = new RequestFulfillment();
            const fakeRequestHandler = rs.fn(() => Promise.resolve("DATA"));

            // Act
            void requestFulfillment.fulfill("ID", {
                handler: fakeRequestHandler,
                fresh: true,
            });

            // Assert
            expect(fakeRequestHandler).toHaveBeenCalledTimes(1);
        });

        it("should make a new request when the inflight request started in an earlier tick", async () => {
            // Arrange
            const requestFulfillment = new RequestFulfillment();
            const fakeRequestHandler = rs.fn(
                () => new Promise<string>(() => {}),
            );
            const inflight = requestFulfillment.fulfill("ID", {
                handler: fakeRequestHandler,
            });
            await Promise.resolve();

            // Act
            const result = requestFulfillment.fulfill("ID", {
                handler: fakeRequestHandler,
                fresh: true,
            });

            // Assert
            expect(result).not.toBe(inflight);
        });

        it("should share the inflight request when it started in the same tick", () => {
            // Arrange
            const requestFulfillment = new RequestFulfillment();
            const fakeRequestHandler = rs.fn(
                () => new Promise<string>(() => {}),
            );
            const inflight = requestFulfillment.fulfill("ID", {
                handler: fakeRequestHandler,
                fresh: true,
            });

            // Act
            const result = requestFulfillment.fulfill("ID", {
                handler: fakeRequestHandler,
                fresh: true,
            });

            // Assert
            expect(result).toBe(inflight);
        });

        it("should not share a request for a different ID that started in the same tick", () => {
            // Arrange
            const requestFulfillment = new RequestFulfillment();
            const fakeRequestHandler = rs.fn(
                () => new Promise<string>(() => {}),
            );
            void requestFulfillment.fulfill("ID1", {
                handler: fakeRequestHandler,
                fresh: true,
            });

            // Act
            void requestFulfillment.fulfill("ID2", {
                handler: fakeRequestHandler,
                fresh: true,
            });

            // Assert
            expect(fakeRequestHandler).toHaveBeenCalledTimes(2);
        });

        it("should share the new request with later calls that do not use the option", async () => {
            // Arrange
            const requestFulfillment = new RequestFulfillment();
            const fakeRequestHandler = rs.fn(
                () => new Promise<string>(() => {}),
            );
            void requestFulfillment.fulfill("ID", {
                handler: fakeRequestHandler,
            });
            await Promise.resolve();
            const fresh = requestFulfillment.fulfill("ID", {
                handler: fakeRequestHandler,
                fresh: true,
            });

            // Act
            const result = requestFulfillment.fulfill("ID", {
                handler: fakeRequestHandler,
            });

            // Assert
            expect(result).toBe(fresh);
        });

        it("should keep sharing the new request once the request it replaced ends", async () => {
            // Arrange
            const requestFulfillment = new RequestFulfillment();
            const fakeRequestHandler = rs
                .fn()
                .mockResolvedValueOnce("OLDER")
                .mockReturnValueOnce(new Promise<string>(() => {}));
            const older = requestFulfillment.fulfill("ID", {
                handler: fakeRequestHandler,
            });
            await Promise.resolve();
            const fresh = requestFulfillment.fulfill("ID", {
                handler: fakeRequestHandler,
                fresh: true,
            });
            await older;

            // Act
            const result = requestFulfillment.fulfill("ID", {
                handler: fakeRequestHandler,
            });

            // Assert
            expect(result).toBe(fresh);
        });
    });

    describe("#claimResult", () => {
        /**
         * Make two requests for the same ID, in separate ticks.
         *
         * @returns The fulfillment, and the two requests in the order they
         * were made.
         */
        const makeTwoRequests = async () => {
            const requestFulfillment = new RequestFulfillment();
            const handler = () => new Promise<string>(() => {});
            const older = requestFulfillment.fulfill("ID", {handler});
            await Promise.resolve();
            const newer = requestFulfillment.fulfill("ID", {
                handler,
                fresh: true,
            });
            return {requestFulfillment, older, newer};
        };

        it("should return true for the first request to be claimed", async () => {
            // Arrange
            const {requestFulfillment, older} = await makeTwoRequests();

            // Act
            const result = requestFulfillment.claimResult("ID", older);

            // Assert
            expect(result).toBe(true);
        });

        it("should return true for a request that is newer than the last one claimed", async () => {
            // Arrange
            const {requestFulfillment, older, newer} = await makeTwoRequests();
            requestFulfillment.claimResult("ID", older);

            // Act
            const result = requestFulfillment.claimResult("ID", newer);

            // Assert
            expect(result).toBe(true);
        });

        it("should return false for a request that is older than the last one claimed", async () => {
            // Arrange
            const {requestFulfillment, older, newer} = await makeTwoRequests();
            requestFulfillment.claimResult("ID", newer);

            // Act
            const result = requestFulfillment.claimResult("ID", older);

            // Assert
            expect(result).toBe(false);
        });

        it("should return true for a request that has already been claimed", async () => {
            // Arrange
            const {requestFulfillment, newer} = await makeTwoRequests();
            requestFulfillment.claimResult("ID", newer);

            // Act
            const result = requestFulfillment.claimResult("ID", newer);

            // Assert
            expect(result).toBe(true);
        });

        it("should return true for an older request with a different ID", async () => {
            // Arrange
            const {requestFulfillment, older, newer} = await makeTwoRequests();
            requestFulfillment.claimResult("ID", newer);

            // Act
            const result = requestFulfillment.claimResult("OTHER_ID", older);

            // Assert
            expect(result).toBe(true);
        });

        it("should return false for an older request after all requests are aborted", async () => {
            // Arrange
            const {requestFulfillment, older, newer} = await makeTwoRequests();
            requestFulfillment.claimResult("ID", newer);
            requestFulfillment.abortAll();

            // Act
            const result = requestFulfillment.claimResult("ID", older);

            // Assert
            expect(result).toBe(false);
        });

        it("should return true for a promise that is not one of its requests", () => {
            // Arrange
            const requestFulfillment = new RequestFulfillment();

            // Act
            const result = requestFulfillment.claimResult(
                "ID",
                Promise.resolve({status: "success", data: "DATA"}),
            );

            // Assert
            expect(result).toBe(true);
        });
    });

    describe("#abort", () => {
        it("should delete the given request from the inflight requests", () => {
            // Arrange
            const requestFulfillment = new RequestFulfillment();
            const fakeRequestHandler = () => Promise.resolve("DATA!");
            const promise = requestFulfillment.fulfill("ID", {
                handler: fakeRequestHandler,
            });

            // Act
            requestFulfillment.abort("ID");
            const result = requestFulfillment.fulfill("ID", {
                handler: fakeRequestHandler,
            });

            // Assert
            expect(result).not.toBe(promise);
        });
    });

    describe("#abortAll", () => {
        it("should abort all inflight requests", () => {
            // Arrange
            const requestFulfillment = new RequestFulfillment();
            const abortSpy = rs.spyOn(requestFulfillment, "abort");
            const fakeRequestHandler = () => Promise.resolve("DATA!");
            requestFulfillment.fulfill("ID1", {
                handler: fakeRequestHandler,
            });
            requestFulfillment.fulfill("ID2", {
                handler: fakeRequestHandler,
            });

            // Act
            requestFulfillment.abortAll();

            // Assert
            expect(abortSpy).toHaveBeenCalledWith("ID1");
            expect(abortSpy).toHaveBeenCalledWith("ID2");
        });
    });
});
