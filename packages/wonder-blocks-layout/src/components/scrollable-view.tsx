import * as React from "react";

import type {AriaProps, StyleType} from "@khanacademy/wonder-blocks-core";
import {View} from "@khanacademy/wonder-blocks-core";

import {useScrollOverflow} from "../hooks/use-scroll-overflow";
import styles from "./scrollable-view.module.css";

type Props = Omit<AriaProps, "aria-label" | "aria-labelledby"> & {
    /**
     * An accessible name for the view. Since the view becomes keyboard
     * focusable while its content overflows, give it a name that describes
     * its content, so screen readers can announce it when it's focused.
     *
     * The name is only applied while the view is focusable (its content
     * overflows) or when it has a `role`, so a view whose content fits
     * doesn't repeat the name of the element around it. While the content
     * overflows, a labeled view is exposed as a `region`.
     */
    "aria-label"?: string;
    /**
     * The id of an element that labels the view (an alternative to
     * `aria-label`).
     */
    "aria-labelledby"?: string;
    /**
     * The content to render inside the scrollable view.
     *
     * NOTE: The children should keep their natural size (e.g. with
     * `flexShrink: 0`) so the content overflows and scrolls, instead of being
     * squashed to fit the view.
     */
    children: React.ReactNode;
    /**
     * Custom styles applied to the scrollable view.
     *
     * NOTE: Avoid setting `gap` on the view itself. The fades are drawn with
     * `::before`/`::after` pseudo-elements, which are laid out as the view's
     * first and last flex items, so a `gap` would also be added between them
     * and the content. Put the layout styles (e.g. `gap`) on a child that
     * wraps the content instead.
     */
    style?: StyleType;
    /**
     * Test ID used for e2e testing.
     */
    testId?: string;
};

/**
 * A view that scrolls its content vertically when it doesn't fit in the
 * available space (e.g. on small screens or at high zoom levels).
 *
 * When its content overflows:
 * - The content fades out at the top and/or bottom edges to hint that there's
 *   more content to scroll to in that direction.
 * - The view becomes keyboard focusable, so keyboard users can scroll it too.
 *   It doesn't add an extra tab stop when everything fits.
 *
 * The fades blend the content into the default background color
 * (`semanticColor.core.background.base.default`), so the view should be
 * placed on that background.
 *
 * ### Usage
 *
 * ```tsx
 * import {ScrollableView} from "@khanacademy/wonder-blocks-layout";
 *
 * <ScrollableView style={{maxBlockSize: 200}}>
 *     <View style={{flexShrink: 0}}>Some long content</View>
 * </ScrollableView>
 * ```
 */
const ScrollableView = React.forwardRef<HTMLElement, Props>(
    function ScrollableView(
        {
            children,
            role,
            style,
            testId,
            "aria-label": ariaLabel,
            "aria-labelledby": ariaLabelledBy,
            ...ariaProps
        }: Props,
        forwardedRef,
    ) {
        // Store the element in state (instead of a ref) so the overflow
        // tracking re-attaches if the element changes.
        const [element, setElement] = React.useState<HTMLElement | null>(null);
        const {isOverflowingVertically, hasContentAbove, hasContentBelow} =
            useScrollOverflow(element);

        // Whether the view itself (not one of its children) has focus.
        const [isFocused, setIsFocused] = React.useState(false);

        // Keep both the internal element (used to track the scroll position)
        // and the forwarded ref in sync.
        const handleRef = React.useCallback(
            (node: HTMLElement | null) => {
                setElement(node);
                if (typeof forwardedRef === "function") {
                    forwardedRef(node);
                } else if (forwardedRef) {
                    forwardedRef.current = node;
                }
            },
            [forwardedRef],
        );

        // Toggle the fades by setting their opacity custom properties directly
        // on the element. This avoids adding/removing elements or generating
        // new styles (as passing them via `style` would) in the middle of a
        // scroll, which can make it glitch.
        // The view is only keyboard focusable (and needs a name) while its
        // content overflows, or while it has focus.
        const isFocusable = isOverflowingVertically || isFocused;
        const isLabeled = !!(ariaLabel || ariaLabelledBy);
        // Only name the view while it can be focused (or when it has an
        // explicit role). Otherwise it's a plain container, and its name
        // would only repeat the name of what's around it (e.g. a popover's
        // dialog).
        const labelProps =
            isFocusable || role
                ? {"aria-label": ariaLabel, "aria-labelledby": ariaLabelledBy}
                : undefined;

        React.useLayoutEffect(() => {
            element?.style.setProperty(
                FADE_TOP_OPACITY,
                hasContentAbove ? "1" : "0",
            );
            element?.style.setProperty(
                FADE_BOTTOM_OPACITY,
                hasContentBelow ? "1" : "0",
            );
        }, [element, hasContentAbove, hasContentBelow]);

        return (
            <View
                {...ariaProps}
                {...labelProps}
                // Expose a labeled view as a region while it's focusable, so
                // screen readers announce its name when it's focused (an
                // `aria-label` on an element without a role isn't reliably
                // announced). When its content fits, it isn't a tab stop, so
                // it doesn't add an extra landmark either.
                role={role ?? (isFocusable && isLabeled ? "region" : undefined)}
                ref={handleRef}
                testId={testId}
                style={[
                    styles.scrollableView,
                    // Render the fades as soon as the content overflows, and
                    // only toggle their opacity while scrolling (see above).
                    isOverflowingVertically && styles.fades,
                    style,
                ]}
                // Make the view keyboard scrollable only when it actually
                // overflows, so it doesn't add an extra tab stop otherwise.
                // While the view itself has focus, keep it focusable even if
                // it stops overflowing (e.g. after zooming out), so focus isn't
                // lost to the page.
                tabIndex={isFocusable ? 0 : undefined}
                onFocus={(event: React.FocusEvent) => {
                    if (event.target === event.currentTarget) {
                        setIsFocused(true);
                    }
                }}
                onBlur={(event: React.FocusEvent) => {
                    if (event.target === event.currentTarget) {
                        setIsFocused(false);
                    }
                }}
            >
                {children}
            </View>
        );
    },
);

ScrollableView.displayName = "ScrollableView";

export default ScrollableView;

// CSS custom properties used to show/hide each fade. Keep these in sync with
// the names read in `scrollable-view.module.css`.
const FADE_TOP_OPACITY = "--wb-scrollable-view-fade-top-opacity";
const FADE_BOTTOM_OPACITY = "--wb-scrollable-view-fade-bottom-opacity";
