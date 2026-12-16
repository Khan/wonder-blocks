import * as React from "react";
import {render, screen} from "@testing-library/react";
import {StyleSheetTestUtils} from "aphrodite";

import Floating from "../floating";

// Consumer test setups (e.g. frontend's rstest config) suppress Aphrodite's
// style injection and mock CSS, and don't set `SNAPSHOT_INLINE_APHRODITE`.
// WB's own rstest config sets it, which inlines every style either way, so these
// tests turn it off to check what consumers see.
//
// jsdom has no layout, so floating-ui's `hide` middleware always reports the
// reference element as hidden. The floating content must still be visible to
// Testing Library queries in that environment.
describe("Floating (consumer test environment)", () => {
    let SNAPSHOT_INLINE_APHRODITE: unknown;

    beforeAll(() => {
        // @ts-expect-error: globalThis index signature
        SNAPSHOT_INLINE_APHRODITE = global.SNAPSHOT_INLINE_APHRODITE;
        // @ts-expect-error: globalThis index signature
        global.SNAPSHOT_INLINE_APHRODITE = false;
        StyleSheetTestUtils.suppressStyleInjection();
    });

    afterAll(() => {
        StyleSheetTestUtils.clearBufferAndResumeStyleInjection();
        // @ts-expect-error: globalThis index signature
        global.SNAPSHOT_INLINE_APHRODITE = SNAPSHOT_INLINE_APHRODITE;
    });

    it("should not hide the floating element with an inline style", async () => {
        // Arrange
        render(
            <Floating
                content="Floating content"
                open={true}
                focusManagerEnabled={false}
                testId="floating"
            >
                <button>Trigger</button>
            </Floating>,
        );

        // Act
        const floating = await screen.findByTestId("floating");

        // Assert
        expect(floating.style.visibility).toBe("");
    });

    it("should keep the floating content accessible by role", async () => {
        // Arrange
        render(
            <Floating
                content={<button>Inside</button>}
                open={true}
                focusManagerEnabled={false}
            >
                <button>Trigger</button>
            </Floating>,
        );

        // Act
        const button = await screen.findByRole("button", {name: "Inside"});

        // Assert
        expect(button).toBeVisible();
    });
});
