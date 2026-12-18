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

    describe("#refulfill", () => {
        it("should make a new request when there is no inflight request", () => {
            // Arrange
            const requestFulfillment = new RequestFulfillment();
            const fakeRequestHandler = rs.fn().mockResolvedValue("DATA!");

            // Act
            requestFulfillment.refulfill("ID", {handler: fakeRequestHandler});

            // Assert
            expect(fakeRequestHandler).toHaveBeenCalledTimes(1);
        });

        it("should not make a new request while a request is inflight", () => {
            // Arrange
            const requestFulfillment = new RequestFulfillment();
            const fakeRequestHandler = rs
                .fn()
                .mockReturnValue(new Promise(() => {}));
            requestFulfillment.fulfill("ID", {handler: fakeRequestHandler});

            // Act
            requestFulfillment.refulfill("ID", {handler: fakeRequestHandler});

            // Assert
            expect(fakeRequestHandler).toHaveBeenCalledTimes(1);
        });

        it("should resolve to the result of a request made after the inflight request ends", async () => {
            // Arrange
            const requestFulfillment = new RequestFulfillment();
            const fakeRequestHandler = rs
                .fn()
                .mockResolvedValueOnce("STALE")
                .mockResolvedValueOnce("FRESH");
            requestFulfillment.fulfill("ID", {handler: fakeRequestHandler});

            // Act
            const result = await requestFulfillment.refulfill("ID", {
                handler: fakeRequestHandler,
            });

            // Assert
            expect(result).toStrictEqual({status: "success", data: "FRESH"});
        });

        it("should share one new request between calls that wait on the same inflight request", () => {
            // Arrange
            const requestFulfillment = new RequestFulfillment();
            const fakeRequestHandler = () => new Promise<string>(() => {});
            requestFulfillment.fulfill("ID", {handler: fakeRequestHandler});

            // Act
            const promise = requestFulfillment.refulfill("ID", {
                handler: fakeRequestHandler,
            });
            const result = requestFulfillment.refulfill("ID", {
                handler: fakeRequestHandler,
            });

            // Assert
            expect(result).toBe(promise);
        });

        it("should not share the new request with calls made once it is inflight", async () => {
            // Arrange
            const requestFulfillment = new RequestFulfillment();
            const fakeRequestHandler = rs
                .fn()
                .mockResolvedValueOnce("FIRST")
                .mockReturnValue(new Promise(() => {}));
            const first = requestFulfillment.fulfill("ID", {
                handler: fakeRequestHandler,
            });
            const promise = requestFulfillment.refulfill("ID", {
                handler: fakeRequestHandler,
            });
            // Let the first request end, so that the second one starts.
            await first;
            await Promise.resolve();

            // Act
            const result = requestFulfillment.refulfill("ID", {
                handler: fakeRequestHandler,
            });

            // Assert
            expect(result).not.toBe(promise);
        });
    });

    describe("#refulfill when aborted", () => {
        it("should resolve a waiting request to an aborted result", async () => {
            // Arrange
            const requestFulfillment = new RequestFulfillment();
            const fakeRequestHandler = rs.fn().mockResolvedValue("DATA!");
            requestFulfillment.fulfill("ID", {handler: fakeRequestHandler});
            const promise = requestFulfillment.refulfill("ID", {
                handler: fakeRequestHandler,
            });

            // Act
            requestFulfillment.abort("ID");
            const result = await promise;

            // Assert
            expect(result).toStrictEqual({status: "aborted"});
        });

        it("should not make the waiting request", async () => {
            // Arrange
            const requestFulfillment = new RequestFulfillment();
            const fakeRequestHandler = rs.fn().mockResolvedValue("DATA!");
            requestFulfillment.fulfill("ID", {handler: fakeRequestHandler});
            const promise = requestFulfillment.refulfill("ID", {
                handler: fakeRequestHandler,
            });

            // Act
            requestFulfillment.abort("ID");
            await promise;

            // Assert
            expect(fakeRequestHandler).toHaveBeenCalledTimes(1);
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
