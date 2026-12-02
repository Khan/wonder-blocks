import * as React from "react";
import {render} from "@testing-library/react";
import {StyleSheetTestUtils} from "aphrodite";

import TooltipPopper from "../tooltip-popper";

// Consumer test setups (e.g. frontend's rstest config) suppress Aphrodite's
// style injection and mock CSS, and don't set `SNAPSHOT_INLINE_APHRODITE`.
// WB's own jest config sets it, which inlines every style either way, so this
// test turns it off to check what consumers see.
describe("TooltipPopper (consumer test environment)", () => {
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

    it("should hide the bubble with a class, not an inline style, until it is ready", () => {
        // Arrange
        const anchor = document.createElement("div");
        document.body.appendChild(anchor);
        const children = jest.fn().mockReturnValue(null);

        // Act
        render(
            <TooltipPopper anchorElement={anchor} placement="top">
                {children}
            </TooltipPopper>,
        );

        // Assert
        const bubbleProps = children.mock.calls[0][0];
        expect(bubbleProps.style).toEqual([
            expect.not.objectContaining({visibility: expect.anything()}),
            "hidden",
        ]);
    });
});
