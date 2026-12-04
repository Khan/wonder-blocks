import * as React from "react";
import {render, screen, waitFor} from "@testing-library/react";
import {userEvent} from "@testing-library/user-event";
import {StyleSheetTestUtils} from "aphrodite";

import Tooltip from "../tooltip";

// Consumer test setups (e.g. frontend's rstest config) suppress Aphrodite's
// style injection and mock CSS, and don't set `SNAPSHOT_INLINE_APHRODITE`.
// WB's own jest config sets it, which inlines every style either way, so this
// test turns it off to check what consumers see.
//
// jsdom has no layout, so floating-ui's `hide` middleware always reports the
// anchor as hidden. The tooltip must still be visible to Testing Library
// queries in that environment, without stubbing element sizes.
describe("Tooltip (consumer test environment)", () => {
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

    it("should keep the open tooltip accessible by role", async () => {
        // Arrange
        render(
            <Tooltip content="Tooltip content">
                <button>Anchor</button>
            </Tooltip>,
        );

        // Act
        await userEvent.hover(screen.getByRole("button", {name: "Anchor"}));
        // Wait for floating-ui to report the anchor as hidden, which it always
        // does in jsdom.
        const tooltip = await screen.findByRole("tooltip");
        // eslint-disable-next-line testing-library/no-node-access -- the floating element has no accessible handle of its own; walk up from the tooltip
        const floating = tooltip.parentElement;
        await waitFor(() => {
            expect(floating).toHaveClass("hidden");
        });

        // Assert
        expect(screen.getByRole("tooltip")).toHaveTextContent(
            "Tooltip content",
        );
    });
});
