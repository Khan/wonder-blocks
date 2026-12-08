import * as React from "react";
import {renderHook} from "@testing-library/react";
import {renderToString} from "react-dom/server";

import Server from "../../util/server";

import {usePreHydrationEffect} from "../use-pre-hydration-effect";

// We need to make useLayoutEffect spy-able.
rs.mock("react", () => {
    const ActualReact = rs.requireActual<typeof React>("react");
    return {
        ...ActualReact,
        // Make sure we call the real useLayoutEffect in our tests so that
        // the development error shows up.
        useLayoutEffect: rs.fn(ActualReact.useLayoutEffect),
    };
});

describe("usePreHydrationEffect", () => {
    beforeEach(() => {
        rs.clearAllMocks();
    });

    describe("client side mode", () => {
        beforeEach(() => {
            rs.spyOn(Server, "isServerSide").mockReturnValue(false);
        });

        it("should invoke React.useLayoutEffect with the given arguments", () => {
            // Arrange
            const useLayoutEffectSpy = rs.spyOn(React, "useLayoutEffect");
            const effect = () => {};

            // Act
            renderHook(() => usePreHydrationEffect(effect));

            // assert
            expect(useLayoutEffectSpy).toHaveBeenCalledWith(effect, []);
        });

        it("should cause an error if statically rendered (i.e. rendered server-side)", () => {
            // Arrange
            // In prod, React throws, but in dev, it just logs a console error.
            const errorSpy = rs
                .spyOn(console, "error")
                .mockImplementation(() => {
                    // We don't want the error to get recorded - we're going to
                    // assert it happens instead.
                    /* no-op */
                });
            const Component = () => {
                usePreHydrationEffect(() => {});
                return null;
            };

            // Act
            renderToString(<Component />);

            // Assert
            expect(errorSpy).toHaveBeenCalled();
        });
    });

    describe("server side mode", () => {
        beforeEach(() => {
            rs.spyOn(Server, "isServerSide").mockReturnValue(true);
        });

        it("should not cause an error if statically rendered (i.e. rendered server-side)", () => {
            // Arrange
            // In prod, React throws, but in dev, it just logs a console error.
            const errorSpy = rs
                .spyOn(console, "error")
                .mockImplementation(() => {
                    // We don't want the error to get recorded - we're going to
                    // assert it happens instead.
                    /* no-op */
                });
            const Component = () => {
                usePreHydrationEffect(() => {});
                return null;
            };

            // Act
            renderToString(<Component />);

            // Assert
            expect(errorSpy).not.toHaveBeenCalled();
        });
    });
});
