import * as React from "react";
import {
    renderHook as clientRenderHook,
    act,
    render,
    waitFor,
} from "@testing-library/react";
import {renderHookStatic} from "@khanacademy/wonder-blocks-testing-core";
import {values} from "@khanacademy/wonder-stuff-core";

import {Server} from "@khanacademy/wonder-blocks-core";
import {Status} from "../../util/status";

import {RequestFulfillment} from "../../util/request-fulfillment";
import * as UseRequestInterception from "../use-request-interception";
import * as UseSharedCache from "../use-shared-cache";

import {useCachedEffect} from "../use-cached-effect";

import {FetchPolicy} from "../../util/types";

rs.mock("../use-request-interception");
rs.mock("../use-shared-cache");

const allPolicies = Array.from(values(FetchPolicy));
const allPoliciesBut = (
    ...policies: Array<(typeof FetchPolicy)[keyof typeof FetchPolicy]>
) => allPolicies.filter((p: any) => !policies.includes(p));

describe("#useCachedEffect", () => {
    // What the fake cache holds, by request ID.
    let fakeCache: Record<string, any> = {};

    beforeEach(() => {
        rs.resetAllMocks();

        // Clear out inflight requests between tests.
        RequestFulfillment.Default.abortAll();

        // Simple implementation of request interception that just returns
        // the handler.
        rs.spyOn(
            UseRequestInterception,
            "useRequestInterception",
        ).mockImplementation((_: any, handler: any) => handler);

        // We need the cache to work a little so that we get our result.
        const cache: Record<string, any> = {};
        fakeCache = cache;
        rs.spyOn(UseSharedCache, "useSharedCache").mockImplementation(
            (id: any, _: any, defaultValue: any) => {
                const setCache = React.useCallback(
                    (v: any) => (cache[id] = v),
                    [id],
                );
                return [cache[id] ?? defaultValue, setCache];
            },
        );
        rs.spyOn(UseSharedCache.SharedCache, "get").mockImplementation(
            (_: any, id: any) => cache[id],
        );
    });

    describe("when server-side", () => {
        beforeEach(() => {
            rs.spyOn(Server, "isServerSide").mockReturnValue(true);
        });

        it("should call useRequestInterception", () => {
            // Arrange
            const useRequestInterceptSpy = rs
                .spyOn(UseRequestInterception, "useRequestInterception")
                .mockReturnValue(rs.fn());
            const fakeHandler = rs.fn();

            // Act
            renderHookStatic(() => useCachedEffect("ID", fakeHandler));

            // Assert
            expect(useRequestInterceptSpy).toHaveBeenCalledWith(
                "ID",
                fakeHandler,
            );
        });

        it.each`
            scope        | expectedScope
            ${undefined} | ${"useCachedEffect"}
            ${"foo"}     | ${"foo"}
        `(
            "should call useSharedCache with id, scope=$scope, without a default",
            ({scope, cachedResult, expectedScope}: any) => {
                const fakeHandler = rs.fn();
                const useSharedCacheSpy = rs.spyOn(
                    UseSharedCache,
                    "useSharedCache",
                );

                // Act
                renderHookStatic(() =>
                    useCachedEffect("ID", fakeHandler, {scope}),
                );

                // Assert
                expect(useSharedCacheSpy).toHaveBeenCalledWith(
                    "ID",
                    expectedScope,
                );
            },
        );

        it.each(allPolicies)(
            "should not request data for FetchPolicy.%s",
            (fetchPolicy: any) => {
                // Arrange
                const fakeHandler = rs.fn().mockResolvedValue("data");

                // Act
                renderHookStatic(() =>
                    useCachedEffect("ID", fakeHandler, {fetchPolicy}),
                );

                // Assert
                expect(fakeHandler).not.toHaveBeenCalled();
            },
        );

        describe.each(allPoliciesBut(FetchPolicy.CacheOnly))(
            "with FetchPolicy.%s without cached result",
            (fetchPolicy: any) => {
                it("should return a loading result", () => {
                    // Arrange
                    const fakeHandler = rs.fn();

                    // Act
                    const {
                        result: {
                            current: [result],
                        },
                    } = renderHookStatic(() =>
                        useCachedEffect("ID", fakeHandler, {fetchPolicy}),
                    );

                    // Assert
                    expect(result).toStrictEqual(Status.loading());
                });
            },
        );

        describe("with FetchPolicy.CacheOnly without cached result", () => {
            it("should return a no-data result", () => {
                // Arrange
                const fakeHandler = rs.fn();

                // Act
                const {
                    result: {
                        current: [result],
                    },
                } = renderHookStatic(() =>
                    useCachedEffect("ID", fakeHandler, {
                        fetchPolicy: FetchPolicy.CacheOnly,
                    }),
                );

                // Assert
                expect(result).toStrictEqual(Status.noData());
            });
        });

        describe.each(allPoliciesBut(FetchPolicy.NetworkOnly))(
            "with FetchPolicy.%s with cached result",
            (fetchPolicy: any) => {
                it("should return the result", () => {
                    // Arrange
                    const fakeHandler = rs.fn();
                    const cachedResult = Status.success("data");
                    rs.spyOn(UseSharedCache, "useSharedCache").mockReturnValue([
                        cachedResult,
                        rs.fn(),
                    ]);

                    // Act
                    const {
                        result: {
                            current: [result],
                        },
                    } = renderHookStatic(() =>
                        useCachedEffect("ID", fakeHandler, {fetchPolicy}),
                    );

                    // Assert
                    expect(result).toEqual(cachedResult);
                });
            },
        );

        describe("with FetchPolicy.NetworkOnly with cached result", () => {
            it("should return a loading result", () => {
                // Arrange
                const fakeHandler = rs.fn();
                rs.spyOn(UseSharedCache, "useSharedCache").mockReturnValue([
                    Status.success("data"),
                    rs.fn(),
                ]);

                // Act
                const {
                    result: {
                        current: [result],
                    },
                } = renderHookStatic(() =>
                    useCachedEffect("ID", fakeHandler, {
                        fetchPolicy: FetchPolicy.NetworkOnly,
                    }),
                );

                // Assert
                expect(result).toStrictEqual(Status.loading());
            });
        });
    });

    describe("when client-side", () => {
        beforeEach(() => {
            rs.spyOn(Server, "isServerSide").mockReturnValue(false);
        });

        it("should call useRequestInterception", () => {
            // Arrange
            const useRequestInterceptSpy = rs
                .spyOn(UseRequestInterception, "useRequestInterception")
                .mockReturnValue(rs.fn().mockResolvedValue("data"));
            const fakeHandler = rs.fn();

            // Act
            clientRenderHook(() => useCachedEffect("ID", fakeHandler));

            // Assert
            expect(useRequestInterceptSpy).toHaveBeenCalledWith(
                "ID",
                fakeHandler,
            );
        });

        it("should share inflight requests for the same requestId", () => {
            // Arrange
            const pending = new Promise((resolve: any, reject: any) => {
                /*pending*/
            });
            const fakeHandler = rs.fn().mockReturnValue(pending);

            // Act
            clientRenderHook(() => useCachedEffect("ID", fakeHandler));
            clientRenderHook(() => useCachedEffect("ID", fakeHandler));

            // Assert
            expect(fakeHandler).toHaveBeenCalledTimes(1);
        });

        it.each(allPoliciesBut(FetchPolicy.CacheOnly))(
            "should provide function that causes refetch with FetchPolicy.%s",
            async (fetchPolicy: any) => {
                // Arrange
                const response: any = Promise.resolve("DATA1");
                const fakeHandler = rs.fn().mockReturnValue(response);

                // Act
                const {
                    result: {
                        current: [, refetch],
                    },
                } = clientRenderHook(() =>
                    useCachedEffect("ID", fakeHandler, {fetchPolicy}),
                );
                fakeHandler.mockClear();
                await act(() => response);
                act(() => {
                    void refetch();
                });
                await act(() => response);

                // Assert
                expect(fakeHandler).toHaveBeenCalledTimes(1);
            },
        );

        describe("refetch", () => {
            /**
             * Render the hook and wait for its initial request to settle.
             *
             * @param fakeHandler The handler for the hook to use.
             * @param options Options for the hook.
             * @returns The hook render result.
             */
            const renderSettledHook = async (
                fakeHandler: () => Promise<string>,
                options: Parameters<typeof useCachedEffect<string>>[2] = {},
            ) => {
                const hook = clientRenderHook(
                    ({requestId}: {requestId: string}) =>
                        useCachedEffect(requestId, fakeHandler, options),
                    {initialProps: {requestId: "ID"}},
                );
                await act(async () => {
                    await RequestFulfillment.Default.fulfill(
                        `ID|${options.scope ?? "useCachedEffect"}`,
                        {handler: fakeHandler},
                    );
                });
                return hook;
            };

            it("should return a promise of the refetched result", async () => {
                // Arrange
                const fakeHandler = rs
                    .fn()
                    .mockResolvedValueOnce("DATA1")
                    .mockResolvedValueOnce("DATA2");
                const {result} = await renderSettledHook(fakeHandler);

                // Act
                const refetched = await act(() => result.current[1]());

                // Assert
                expect(refetched).toStrictEqual(Status.success("DATA2"));
            });

            it("should return a promise of an error result when the refetch fails", async () => {
                // Arrange
                const error = new Error("OH NO!");
                const fakeHandler = rs
                    .fn()
                    .mockResolvedValueOnce("DATA1")
                    .mockRejectedValueOnce(error);
                const {result} = await renderSettledHook(fakeHandler);

                // Act
                const refetched = await act(() => result.current[1]());

                // Assert
                expect(refetched).toStrictEqual(Status.error(error));
            });

            it("should return the refetched result from the hook once rendered", async () => {
                // Arrange
                const fakeHandler = rs
                    .fn()
                    .mockResolvedValueOnce("DATA1")
                    .mockResolvedValueOnce("DATA2");
                const {result} = await renderSettledHook(fakeHandler);

                // Act
                await act(() => result.current[1]());

                // Assert
                expect(result.current[0]).toStrictEqual(
                    Status.success("DATA2"),
                );
            });

            /**
             * Let the current tick end.
             *
             * Refetches made in the same tick share a request, so tests
             * that need separate requests have to let the tick end between
             * them.
             */
            const endTick = () => act(() => Promise.resolve());

            /**
             * Make a handler whose requests are resolved by the test.
             *
             * @returns The handler, and a function for each request made so
             * far, in the order they were made, that resolves that request.
             */
            const makeDeferredHandler = () => {
                const resolvers: Array<(data: string) => void> = [];
                const handler = rs.fn(
                    () =>
                        new Promise<string>((resolve) => {
                            resolvers.push(resolve);
                        }),
                );
                return {handler, resolvers};
            };

            it("should make a new request when one is already inflight", async () => {
                // Arrange
                const {handler, resolvers} = makeDeferredHandler();
                const {result} = clientRenderHook(() =>
                    useCachedEffect("ID", handler),
                );
                await act(async () => resolvers[0]("DATA1"));
                act(() => {
                    void result.current[1]();
                });
                await endTick();

                // Act
                act(() => {
                    void result.current[1]();
                });

                // Assert
                expect(handler).toHaveBeenCalledTimes(3);
            });

            it("should share one request between refetches made in the same tick", async () => {
                // Arrange
                const {handler, resolvers} = makeDeferredHandler();
                const {result} = clientRenderHook(() =>
                    useCachedEffect("ID", handler),
                );
                await act(async () => resolvers[0]("DATA1"));

                // Act
                act(() => {
                    void result.current[1]();
                    void result.current[1]();
                });

                // Assert
                expect(handler).toHaveBeenCalledTimes(2);
            });

            it("should apply the result of each request when they end in the order they were made", async () => {
                // Arrange
                const {handler, resolvers} = makeDeferredHandler();
                const onResultChanged = rs.fn();
                const {result} = clientRenderHook(() =>
                    useCachedEffect("ID", handler, {onResultChanged}),
                );
                await act(async () => resolvers[0]("DATA1"));
                act(() => {
                    void result.current[1]();
                });
                await endTick();
                act(() => {
                    void result.current[1]();
                });

                // Act
                await act(async () => resolvers[1]("EARLIER"));
                await act(async () => resolvers[2]("LATER"));

                // Assert
                expect(onResultChanged.mock.calls).toStrictEqual([
                    [Status.success("DATA1")],
                    [Status.success("EARLIER")],
                    [Status.success("LATER")],
                ]);
            });

            it("should not apply the result of a request that ends after a newer request", async () => {
                // Arrange
                const {handler, resolvers} = makeDeferredHandler();
                const onResultChanged = rs.fn();
                const {result} = clientRenderHook(() =>
                    useCachedEffect("ID", handler, {onResultChanged}),
                );
                await act(async () => resolvers[0]("DATA1"));
                act(() => {
                    void result.current[1]();
                });
                await endTick();
                act(() => {
                    void result.current[1]();
                });

                // Act
                await act(async () => resolvers[2]("LATER"));
                await act(async () => resolvers[1]("EARLIER"));

                // Assert
                expect(onResultChanged.mock.calls).toStrictEqual([
                    [Status.success("DATA1")],
                    [Status.success("LATER")],
                ]);
            });

            it("should return the result of the newest request when an older request ends after it", async () => {
                // Arrange
                const {handler, resolvers} = makeDeferredHandler();
                const {result} = clientRenderHook(() =>
                    useCachedEffect("ID", handler),
                );
                await act(async () => resolvers[0]("DATA1"));
                act(() => {
                    void result.current[1]();
                });
                await endTick();
                act(() => {
                    void result.current[1]();
                });

                // Act
                await act(async () => resolvers[2]("LATER"));
                await act(async () => resolvers[1]("EARLIER"));

                // Assert
                expect(result.current[0]).toStrictEqual(
                    Status.success("LATER"),
                );
            });

            it.each(allPoliciesBut(FetchPolicy.CacheOnly))(
                "should give a hook the cached result when its request ends after a newer request from another hook for FetchPolicy.%s",
                async (fetchPolicy: any) => {
                    // Arrange
                    const {handler, resolvers} = makeDeferredHandler();
                    const older = clientRenderHook(() =>
                        useCachedEffect("ID", handler, {fetchPolicy}),
                    );
                    await endTick();
                    const newer = clientRenderHook(() =>
                        useCachedEffect("ID", handler, {
                            fetchPolicy: FetchPolicy.NetworkOnly,
                        }),
                    );
                    act(() => {
                        void newer.result.current[1]();
                    });

                    // Act
                    await act(async () => resolvers[1]("NEWER"));
                    await act(async () => resolvers[0]("OLDER"));

                    // Assert
                    expect(older.result.current[0]).toStrictEqual(
                        Status.success("NEWER"),
                    );
                },
            );

            it("should call onResultChanged with the cached result when the request ends after a newer request from another hook", async () => {
                // Arrange
                const {handler, resolvers} = makeDeferredHandler();
                const onResultChanged = rs.fn();
                clientRenderHook(() =>
                    useCachedEffect("ID", handler, {onResultChanged}),
                );
                await endTick();
                const newer = clientRenderHook(() =>
                    useCachedEffect("ID", handler, {
                        fetchPolicy: FetchPolicy.NetworkOnly,
                    }),
                );
                act(() => {
                    void newer.result.current[1]();
                });

                // Act
                await act(async () => resolvers[1]("NEWER"));
                await act(async () => resolvers[0]("OLDER"));

                // Assert
                expect(onResultChanged.mock.calls).toStrictEqual([
                    [Status.success("NEWER")],
                ]);
            });

            it("should resolve an earlier refetch with the result of its own request", async () => {
                // Arrange
                const fakeHandler = rs
                    .fn()
                    .mockResolvedValueOnce("DATA1")
                    .mockResolvedValueOnce("STALE")
                    .mockResolvedValueOnce("FRESH");
                const {result} = await renderSettledHook(fakeHandler);

                // Act
                const refetched = await act(() => {
                    const earlier = result.current[1]();
                    void result.current[1]();
                    return earlier;
                });

                // Assert
                expect(refetched).toStrictEqual(Status.success("STALE"));
            });

            it("should share one request between hooks that refetch one after another", async () => {
                // Arrange
                const {handler, resolvers} = makeDeferredHandler();
                const first = clientRenderHook(() =>
                    useCachedEffect("ID", handler),
                );
                const second = clientRenderHook(() =>
                    useCachedEffect("ID", handler),
                );
                await act(async () => resolvers[0]("DATA1"));

                // Act
                act(() => {
                    void first.result.current[1]();
                    void second.result.current[1]();
                });

                // Assert
                expect(handler).toHaveBeenCalledTimes(2);
            });

            it.each(["first", "second"] as const)(
                "should return the refetched result from the %s of two hooks that share a refetch request",
                async (which) => {
                    // Arrange
                    const {handler, resolvers} = makeDeferredHandler();
                    const hooks = {
                        first: clientRenderHook(() =>
                            useCachedEffect("ID", handler),
                        ),
                        second: clientRenderHook(() =>
                            useCachedEffect("ID", handler),
                        ),
                    };
                    await act(async () => resolvers[0]("DATA1"));
                    act(() => {
                        void hooks.first.result.current[1]();
                        void hooks.second.result.current[1]();
                    });

                    // Act
                    await act(async () => resolvers[1]("DATA2"));

                    // Assert
                    expect(hooks[which].result.current[0]).toStrictEqual(
                        Status.success("DATA2"),
                    );
                },
            );

            it.each(allPoliciesBut(FetchPolicy.CacheOnly))(
                "should fetch again when a request ends after a newer request and the cache has since been cleared for FetchPolicy.%s",
                async (fetchPolicy: any) => {
                    // Arrange
                    const {handler, resolvers} = makeDeferredHandler();
                    const {result} = clientRenderHook(() =>
                        useCachedEffect("ID", handler, {fetchPolicy}),
                    );
                    await act(async () => resolvers[0]("DATA1"));
                    act(() => {
                        void result.current[1]();
                    });
                    await endTick();
                    act(() => {
                        void result.current[1]();
                    });
                    await act(async () => resolvers[2]("LATER"));
                    delete fakeCache["ID"];

                    // Act
                    await act(async () => resolvers[1]("EARLIER"));

                    // Assert
                    expect(handler).toHaveBeenCalledTimes(4);
                },
            );

            it("should resolve with the refetched result when refetch is called from the effect of a child in strict mode", async () => {
                // Arrange
                const fakeHandler = rs.fn().mockResolvedValue("DATA");
                const refetched: Array<Promise<unknown>> = [];
                const Child = ({
                    refetch,
                }: {
                    refetch: () => Promise<unknown>;
                }) => {
                    React.useEffect(() => {
                        refetched.push(refetch());
                    }, [refetch]);
                    return null;
                };
                const Parent = () => {
                    const [, refetch] = useCachedEffect("ID", fakeHandler);
                    return <Child refetch={refetch} />;
                };

                // Act
                render(
                    <React.StrictMode>
                        <Parent />
                    </React.StrictMode>,
                );
                const result = await act(() => refetched.at(-1));

                // Assert
                expect(result).toStrictEqual(Status.success("DATA"));
            });

            it("should not abort the request when skip becomes true and a refetch is sharing the request the hook made", async () => {
                // Arrange
                const {handler, resolvers} = makeDeferredHandler();
                const {result, rerender} = clientRenderHook(
                    ({skip}: {skip: boolean}) =>
                        useCachedEffect("ID", handler, {skip}),
                    {initialProps: {skip: false}},
                );
                let promise: Promise<unknown> | undefined;
                act(() => {
                    promise = result.current[1]();
                });
                rerender({skip: true});

                // Act
                const refetched = await act(() => {
                    resolvers[0]("DATA");
                    return promise;
                });

                // Assert
                expect(refetched).toStrictEqual(Status.success("DATA"));
            });

            it("should resolve with an aborted result when the fetchPolicy changes", async () => {
                // Arrange
                const {handler, resolvers} = makeDeferredHandler();
                const {result, rerender} = clientRenderHook(
                    ({fetchPolicy}: {fetchPolicy: any}) =>
                        useCachedEffect("ID", handler, {fetchPolicy}),
                    {
                        initialProps: {
                            fetchPolicy: FetchPolicy.CacheBeforeNetwork,
                        },
                    },
                );
                await act(async () => resolvers[0]("DATA1"));
                let promise: Promise<unknown> | undefined;
                act(() => {
                    promise = result.current[1]();
                });

                // Act
                rerender({fetchPolicy: FetchPolicy.CacheAndNetwork});
                const refetched = await act(() => promise);

                // Assert
                expect(refetched).toStrictEqual(Status.aborted());
            });

            it("should return the initial result while a refetch made during the initial request is pending", async () => {
                // Arrange
                const {handler, resolvers} = makeDeferredHandler();
                const {result} = clientRenderHook(() =>
                    useCachedEffect("ID", handler),
                );
                await endTick();

                // Act
                act(() => {
                    void result.current[1]();
                });
                await act(async () => resolvers[0]("DATA1"));

                // Assert
                expect(result.current[0]).toStrictEqual(
                    Status.success("DATA1"),
                );
            });

            it("should return a promise of an error result when the handler rejects with nothing", async () => {
                // Arrange
                const fakeHandler = rs
                    .fn()
                    .mockResolvedValueOnce("DATA1")
                    .mockRejectedValueOnce(undefined);
                const {result} = await renderSettledHook(fakeHandler);

                // Act
                const refetched = await act(() => result.current[1]());

                // Assert
                expect(refetched).toHaveProperty("status", "error");
            });

            it("should return a promise of an error result when the handler throws", async () => {
                // Arrange
                const error = new Error("OH NO!");
                const fakeHandler = rs
                    .fn()
                    .mockResolvedValueOnce("DATA1")
                    .mockImplementationOnce(() => {
                        throw error;
                    });
                const {result} = await renderSettledHook(fakeHandler);

                // Act
                const refetched = await act(() => result.current[1]());

                // Assert
                expect(refetched).toStrictEqual(Status.error(error));
            });

            it("should resolve with an aborted result when called with a function from before the requestId changed", async () => {
                // Arrange
                const fakeHandler = rs.fn().mockResolvedValue("DATA");
                const {result, rerender} = await renderSettledHook(fakeHandler);
                const staleRefetch = result.current[1];
                rerender({requestId: "ID2"});

                // Act
                const refetched = await act(() => staleRefetch());

                // Assert
                expect(refetched).toStrictEqual(Status.aborted());
            });

            it("should resolve with an aborted result when the hook unmounts", async () => {
                // Arrange
                const fakeHandler = rs
                    .fn()
                    .mockResolvedValueOnce("DATA1")
                    .mockReturnValueOnce(new Promise(() => {}));
                const {result, unmount} = await renderSettledHook(fakeHandler);

                // Act
                let promise: Promise<unknown> | undefined;
                act(() => {
                    promise = result.current[1]();
                });
                unmount();
                // The request never ends, so this only resolves if the hook
                // gives up on it.
                const refetched = await promise;

                // Assert
                expect(refetched).toStrictEqual(Status.aborted());
            });

            it("should resolve with an aborted result when the requestId changes", async () => {
                // Arrange
                const fakeHandler = rs
                    .fn()
                    .mockResolvedValueOnce("DATA1")
                    .mockReturnValueOnce(new Promise(() => {}))
                    .mockReturnValue(new Promise(() => {}));
                const {result, rerender} = await renderSettledHook(fakeHandler);

                // Act
                let promise: Promise<unknown> | undefined;
                act(() => {
                    promise = result.current[1]();
                });
                rerender({requestId: "ID2"});
                // The request never ends, so this only resolves if the hook
                // gives up on it.
                const refetched = await promise;

                // Assert
                expect(refetched).toStrictEqual(Status.aborted());
            });

            it("should not abort an inflight refetch when skip becomes true", async () => {
                // Arrange
                let resolveInitial: (value: string) => void = () => {};
                const fakeHandler = rs
                    .fn()
                    .mockReturnValueOnce(
                        new Promise<string>((resolve) => {
                            resolveInitial = resolve;
                        }),
                    )
                    .mockResolvedValueOnce("DATA2");
                // The initial request is still inflight when we refetch, so
                // that the hook's own fetch is what skip cancels.
                const {result, rerender} = clientRenderHook(
                    ({skip}: {skip: boolean}) =>
                        useCachedEffect("ID", fakeHandler, {skip}),
                    {initialProps: {skip: false}},
                );

                // Act
                await endTick();
                let promise: Promise<unknown> | undefined;
                act(() => {
                    promise = result.current[1]();
                });
                rerender({skip: true});
                const refetched = await act(() => {
                    resolveInitial("DATA1");
                    return promise;
                });

                // Assert
                expect(refetched).toStrictEqual(Status.success("DATA2"));
            });
        });

        it("should throw with FetchPolicy.CacheOnly", () => {
            // Arrange
            const fakeHandler = rs.fn();

            // Act
            const {
                result: {
                    current: [, refetch],
                },
            } = clientRenderHook(() =>
                useCachedEffect("ID", fakeHandler, {
                    fetchPolicy: FetchPolicy.CacheOnly,
                }),
            );
            const underTest = () => refetch();

            // Assert
            expect(underTest).toThrowErrorMatchingInlineSnapshot(
                `[NotAllowedDataError: Cannot fetch with CacheOnly policy]`,
            );
        });

        it.each(allPoliciesBut(FetchPolicy.CacheOnly))(
            "should fulfill request when there is no cached value and FetchPolicy.%s",
            (fetchPolicy: any) => {
                // Arrange
                const fakeHandler = rs.fn().mockResolvedValue("data");
                rs.spyOn(UseSharedCache, "useSharedCache").mockReturnValue([
                    null,
                    rs.fn(),
                ]);

                // Act
                clientRenderHook(() =>
                    useCachedEffect("ID", fakeHandler, {fetchPolicy}),
                );

                // Assert
                expect(fakeHandler).toHaveBeenCalled();
            },
        );

        it.each([FetchPolicy.CacheAndNetwork, FetchPolicy.NetworkOnly])(
            "should fulfill request when there is a cached value and FetchPolicy.%s",
            (fetchPolicy: any) => {
                // Arrange
                const fakeHandler = rs.fn().mockResolvedValue("data");
                rs.spyOn(UseSharedCache, "useSharedCache").mockReturnValue([
                    Status.success("data"),
                    rs.fn(),
                ]);

                // Act
                clientRenderHook(() =>
                    useCachedEffect("ID", fakeHandler, {
                        fetchPolicy,
                    }),
                );

                // Assert
                expect(fakeHandler).toHaveBeenCalled();
            },
        );

        it.each`
            cachedResult
            ${Status.error(new Error("some error"))}
            ${Status.success("data")}
            ${Status.aborted()}
        `(
            "should not fulfill request when there is a cached response of $cachedResult and FetchPolicy.CacheBeforeNetwork",
            ({cachedResult}: any) => {
                const fakeHandler = rs.fn();
                rs.spyOn(UseSharedCache, "useSharedCache").mockReturnValue([
                    cachedResult,
                    rs.fn(),
                ]);

                // Act
                clientRenderHook(() =>
                    useCachedEffect("ID", fakeHandler, {
                        fetchPolicy: FetchPolicy.CacheBeforeNetwork,
                    }),
                );

                // Assert
                expect(fakeHandler).not.toHaveBeenCalled();
            },
        );

        it.each`
            cachedResult
            ${null}
            ${Status.error(new Error("some error"))}
            ${Status.success("data")}
            ${Status.aborted()}
        `(
            "should not fulfill request when there is a cached response of $cachedResult and FetchPolicy.CacheOnly",
            ({cachedResult}: any) => {
                const fakeHandler = rs.fn();
                rs.spyOn(UseSharedCache, "useSharedCache").mockReturnValue([
                    cachedResult,
                    rs.fn(),
                ]);

                // Act
                clientRenderHook(() =>
                    useCachedEffect("ID", fakeHandler, {
                        fetchPolicy: FetchPolicy.CacheOnly,
                    }),
                );

                // Assert
                expect(fakeHandler).not.toHaveBeenCalled();
            },
        );

        it("should fulfill request once-only if requestId does not change", async () => {
            // Arrange
            const fakeHandler = rs.fn().mockResolvedValue("data");

            // Act
            const {rerender} = clientRenderHook(() =>
                useCachedEffect("ID", fakeHandler),
            );
            rerender();

            // Assert
            await waitFor(() => {
                expect(fakeHandler).toHaveBeenCalledTimes(1);
            });
        });

        it("should fulfill request again if requestId changes", async () => {
            // Arrange
            const fakeHandler = rs.fn().mockResolvedValue("data");

            // Act
            const {rerender} = clientRenderHook(
                ({requestId}: any) => useCachedEffect(requestId, fakeHandler),
                {
                    initialProps: {requestId: "ID"},
                },
            );
            rerender({requestId: "ID2"});

            // Assert
            await waitFor(() => {
                expect(fakeHandler).toHaveBeenCalledTimes(2);
            });
        });

        it("should update shared cache with result when request is fulfilled", async () => {
            // Arrange
            const setCacheFn = rs.fn();
            rs.spyOn(UseSharedCache, "useSharedCache").mockReturnValue([
                null,
                setCacheFn,
            ]);
            const fakeHandler = rs.fn().mockResolvedValue("DATA");

            // Act
            clientRenderHook(() => useCachedEffect("ID", fakeHandler));

            // Assert
            await waitFor(() => {
                expect(setCacheFn).toHaveBeenCalledWith(Status.success("DATA"));
            });
        });

        it("should ignore inflight request if requestId changes", async () => {
            // Arrange
            const response1: any = Promise.resolve("DATA1");
            const response2 = Promise.resolve("DATA2");
            const fakeHandler = rs
                .fn()
                .mockReturnValueOnce(response1)
                .mockReturnValueOnce(response2);

            // Act
            const {rerender, result} = clientRenderHook(
                ({requestId}: any) => useCachedEffect(requestId, fakeHandler),
                {
                    initialProps: {requestId: "ID"},
                },
            );
            rerender({requestId: "ID2"});
            await act((): Promise<any> => Promise.all([response1, response2]));

            // Assert
            expect(result.current).not.toContainEqual(Status.success("DATA1"));
        });

        it("should return result of fulfilled request for current requestId", async () => {
            // Arrange
            const response1: any = Promise.resolve("DATA1");
            const response2 = Promise.resolve("DATA2");
            const fakeHandler = rs
                .fn()
                .mockReturnValueOnce(response1)
                .mockReturnValueOnce(response2);

            // Act
            const {rerender, result} = clientRenderHook(
                ({requestId}: any) => useCachedEffect(requestId, fakeHandler),
                {
                    initialProps: {requestId: "ID"},
                },
            );
            rerender({requestId: "ID2"});
            await act((): Promise<any> => Promise.all([response1, response2]));

            // Assert
            expect(result.current[0]).toStrictEqual(Status.success("DATA2"));
        });

        it("should not fulfill request when skip is true", () => {
            // Arrange
            const fakeHandler = rs.fn();

            // Act
            clientRenderHook(() =>
                useCachedEffect("ID", fakeHandler, {skip: true}),
            );

            // Assert
            expect(fakeHandler).not.toHaveBeenCalled();
        });

        it("should ignore result of inflight request if skip changes", async () => {
            // Arrange
            const response1: any = Promise.resolve("DATA1");
            const fakeHandler = rs.fn().mockReturnValueOnce(response1);

            // Act
            const {rerender, result} = clientRenderHook(
                ({skip}: any) => useCachedEffect("ID", fakeHandler, {skip}),
                {
                    initialProps: {skip: false},
                },
            );
            rerender({skip: true});
            await act(() => response1);

            // Assert
            expect(result.current).not.toContainEqual(Status.success("DATA1"));
        });

        it("should not ignore result of inflight request if handler changes", async () => {
            // Arrange
            const response1: any = Promise.resolve("DATA1");
            const response2 = Promise.resolve("DATA2");
            const fakeHandler1 = rs.fn().mockReturnValueOnce(response1);
            const fakeHandler2 = rs.fn().mockReturnValueOnce(response2);

            // Act
            const {rerender, result} = clientRenderHook(
                ({handler}: any) => useCachedEffect("ID", handler),
                {
                    initialProps: {handler: fakeHandler1},
                },
            );
            rerender({handler: fakeHandler2});
            await act((): Promise<any> => Promise.all([response1, response2]));

            // Assert
            expect(result.current[0]).toStrictEqual(Status.success("DATA1"));
        });

        it("should not ignore inflight request if options (other than skip) change", async () => {
            // Arrange
            const response1: any = Promise.resolve("DATA1");
            const fakeHandler = rs.fn().mockReturnValueOnce(response1);

            // Act
            const {rerender, result} = clientRenderHook(
                ({options}: any) => useCachedEffect("ID", fakeHandler),
                {
                    initialProps: {options: undefined},
                },
            );
            rerender({
                options: {
                    scope: "BLAH!",
                },
            } as any);
            await act(() => response1);

            // Assert
            expect(result.current[0]).toStrictEqual(Status.success("DATA1"));
        });

        it("should return previous result when requestId changes and retainResultOnChange is true", async () => {
            // Arrange
            const response1: any = Promise.resolve("DATA1");
            const response2 = Promise.resolve("DATA2");
            const fakeHandler = rs
                .fn()
                .mockReturnValueOnce(response1)
                .mockReturnValueOnce(response2);

            // Act
            const {rerender, result: hookResult} = clientRenderHook(
                ({requestId}: any) =>
                    useCachedEffect(requestId, fakeHandler, {
                        retainResultOnChange: true,
                    }),
                {
                    initialProps: {requestId: "ID"},
                },
            );
            await act(() => response1);
            rerender({requestId: "ID2"});
            const [result] = hookResult.current;

            // Assert
            await waitFor(() => {
                expect(result).toStrictEqual(Status.success("DATA1"));
            });
        });

        it("should return loading status when requestId changes and retainResultOnChange is false", async () => {
            // Arrange
            const response1: any = Promise.resolve("DATA1");
            const response2 = new Promise(() => {
                /*pending*/
            });
            const fakeHandler = rs
                .fn()
                .mockReturnValueOnce(response1)
                .mockReturnValueOnce(response2);

            // Act
            const {rerender, result} = clientRenderHook(
                ({requestId}: any) =>
                    useCachedEffect(requestId, fakeHandler, {
                        retainResultOnChange: false,
                    }),
                {
                    initialProps: {requestId: "ID"},
                },
            );
            await act(() => response1);
            rerender({requestId: "ID2"});

            // Assert
            expect(result.current[0]).toStrictEqual(Status.loading());
        });

        it("should return no-data status when requestId changes, retainResultOnChange is false, and skip is true", async () => {
            // Arrange
            const response1: any = Promise.resolve("DATA1");
            const response2 = new Promise(() => {
                /*pending*/
            });
            const fakeHandler = rs
                .fn()
                .mockReturnValueOnce(response1)
                .mockReturnValueOnce(response2);

            // Act
            const {rerender, result} = clientRenderHook(
                ({requestId}: any) =>
                    useCachedEffect(requestId, fakeHandler, {
                        retainResultOnChange: false,
                        skip: true,
                    }),
                {
                    initialProps: {requestId: "ID"},
                },
            );
            await act(() => response1);
            rerender({requestId: "ID2"});

            // Assert
            expect(result.current[0]).toStrictEqual(Status.noData());
        });

        it.each(allPoliciesBut(FetchPolicy.CacheOnly))(
            "should trigger render when request is fulfilled and onResultChanged is undefined for FetchPolicy.%s",
            async (fetchPolicy: any) => {
                // Arrange
                const response: any = Promise.resolve("DATA");
                const fakeHandler = rs.fn().mockReturnValue(response);
                let renderCount = 0;
                const Component = React.memo(() => {
                    useCachedEffect("ID", fakeHandler, {fetchPolicy});
                    renderCount++;
                    return <div>Hello :)</div>;
                });

                // Act
                render(<Component />);
                await act(() => response);

                // Assert
                expect(renderCount).toBe(2);
            },
        );

        it.each(allPoliciesBut(FetchPolicy.CacheOnly))(
            "should trigger render once per inflight request being fulfilled and onResultChanged is undefined for FetchPolicy.%s",
            async (fetchPolicy: any) => {
                // Arrange
                const response: any = Promise.resolve("DATA");
                const fakeHandler = rs.fn().mockReturnValue(response);
                let renderCount = 0;
                const Component = React.memo(() => {
                    const [, refetch] = useCachedEffect("ID", fakeHandler, {
                        fetchPolicy,
                    });
                    React.useEffect(() => {
                        refetch();
                        refetch();
                        refetch();
                        refetch();
                    }, [refetch]);
                    renderCount++;
                    return <div>Hello :)</div>;
                });

                // Act
                render(<Component />);
                await act(() => response);

                // Assert
                expect(renderCount).toBe(2);
            },
        );

        it.each(allPoliciesBut(FetchPolicy.CacheOnly))(
            "should not trigger render when request is fulfilled and onResultChanged is defined for FetchPolicy.%s",
            async (fetchPolicy: any) => {
                // Arrange
                const response: any = Promise.resolve("DATA");
                const fakeHandler = rs.fn().mockReturnValue(response);
                let renderCount = 0;
                const Component = React.memo(() => {
                    useCachedEffect("ID", fakeHandler, {
                        onResultChanged: () => {},
                        fetchPolicy,
                    });
                    renderCount++;
                    return <div>Hello :)</div>;
                });

                // Act
                render(<Component />);
                await act(() => response);

                // Assert
                expect(renderCount).toBe(1);
            },
        );

        it.each(allPoliciesBut(FetchPolicy.CacheOnly))(
            "should call onResultChanged when request is fulfilled and onResultChanged is defined for FetchPolicy.%s",
            async (fetchPolicy: any) => {
                // Arrange
                const response: any = Promise.resolve("DATA");
                const fakeHandler = rs.fn().mockReturnValue(response);
                const onResultChanged = rs.fn();

                // Act
                clientRenderHook(() =>
                    useCachedEffect("ID", fakeHandler, {
                        onResultChanged,
                        fetchPolicy,
                    }),
                );
                await act(() => response);

                // Assert
                expect(onResultChanged).toHaveBeenCalledWith(
                    Status.success("DATA"),
                );
            },
        );

        it.each(allPoliciesBut(FetchPolicy.CacheOnly))(
            "should call onResultChanged once per inflight request being fulfilled and onResultChanged is defined for FetchPolicy.%s",
            async (fetchPolicy: any) => {
                // Arrange
                const response: any = Promise.resolve("DATA");
                const fakeHandler = rs.fn().mockReturnValue(response);
                const onResultChanged = rs.fn();

                // Act
                const {
                    result: {
                        current: [, refetch],
                    },
                } = clientRenderHook(() =>
                    useCachedEffect("ID", fakeHandler, {
                        onResultChanged,
                        fetchPolicy,
                    }),
                );
                act(() => {
                    void refetch();
                });
                act(() => {
                    void refetch();
                });
                act(() => {
                    void refetch();
                });
                act(() => {
                    void refetch();
                });
                await act(() => response);

                // Assert
                expect(onResultChanged).toHaveBeenCalledTimes(1);
            },
        );

        it.each([FetchPolicy.CacheAndNetwork, FetchPolicy.NetworkOnly])(
            "should not restart the inflight fetch when onResultChanged identity changes for FetchPolicy.%s",
            async (fetchPolicy: any) => {
                // Arrange
                let resolveResponse: (value: string) => void;
                const response: any = new Promise((resolve) => {
                    resolveResponse = resolve;
                });
                const fakeHandler = rs.fn().mockReturnValue(response);
                const {rerender} = clientRenderHook(
                    () =>
                        useCachedEffect("ID", fakeHandler, {
                            // A fresh callback identity on every render, as
                            // an unmemoized consumer would pass.
                            onResultChanged: () => {},
                            fetchPolicy,
                        }),
                    {initialProps: {}},
                );

                // Act
                rerender({});
                rerender({});
                await act(async () => {
                    resolveResponse("DATA");
                    await response;
                });

                // Assert
                expect(fakeHandler).toHaveBeenCalledTimes(1);
            },
        );

        it.each([FetchPolicy.CacheAndNetwork, FetchPolicy.NetworkOnly])(
            "should invoke the most recently supplied onResultChanged for FetchPolicy.%s",
            async (fetchPolicy: any) => {
                // Arrange
                let resolveResponse: (value: string) => void;
                const response: any = new Promise((resolve) => {
                    resolveResponse = resolve;
                });
                const fakeHandler = rs.fn().mockReturnValue(response);
                const firstCallback = rs.fn();
                const latestCallback = rs.fn();
                const {rerender} = clientRenderHook(
                    ({onResultChanged}: any) =>
                        useCachedEffect("ID", fakeHandler, {
                            onResultChanged,
                            fetchPolicy,
                        }),
                    {initialProps: {onResultChanged: firstCallback}},
                );

                // Act
                rerender({onResultChanged: latestCallback});
                await act(async () => {
                    resolveResponse("DATA");
                    await response;
                });

                // Assert
                expect(latestCallback).toHaveBeenCalledWith(
                    Status.success("DATA"),
                );
            },
        );

        it.each([FetchPolicy.CacheAndNetwork, FetchPolicy.NetworkOnly])(
            "should not invoke a replaced onResultChanged for FetchPolicy.%s",
            async (fetchPolicy: any) => {
                // Arrange
                let resolveResponse: (value: string) => void;
                const response: any = new Promise((resolve) => {
                    resolveResponse = resolve;
                });
                const fakeHandler = rs.fn().mockReturnValue(response);
                const firstCallback = rs.fn();
                const latestCallback = rs.fn();
                const {rerender} = clientRenderHook(
                    ({onResultChanged}: any) =>
                        useCachedEffect("ID", fakeHandler, {
                            onResultChanged,
                            fetchPolicy,
                        }),
                    {initialProps: {onResultChanged: firstCallback}},
                );

                // Act
                rerender({onResultChanged: latestCallback});
                await act(async () => {
                    resolveResponse("DATA");
                    await response;
                });

                // Assert
                expect(firstCallback).not.toHaveBeenCalled();
            },
        );
    });
});
