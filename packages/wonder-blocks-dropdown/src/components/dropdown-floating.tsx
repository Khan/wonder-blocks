import * as React from "react";

import {Floating} from "@khanacademy/wonder-blocks-floating";

import type {Placement} from "../util/types";
import styles from "./dropdown-floating.module.css";

type Props = {
    /**
     * The contents of the dropdown menu.
     */
    children: React.ReactNode;
    /**
     * The reference element used to position the dropdown menu.
     */
    referenceElement?: Element | null;
    /**
     * Whether this menu should be left-aligned or right-aligned with the
     * reference component. Defaults to left-aligned.
     */
    alignment?: "left" | "right" | Placement;
};

/**
 * Maps the dropdown alignment to the placement used by floating-ui.
 *
 * NOTE: floating-ui doesn't have the `auto` placements from PopperJS, so they
 * are placed below the opener instead. The `flip` middleware moves the menu
 * above the opener when there's no room below it.
 */
function getPlacement(
    alignment: "left" | "right" | Placement,
): Exclude<Placement, "auto" | "auto-start" | "auto-end"> {
    switch (alignment) {
        case "left":
            return "bottom-start";
        case "right":
            return "bottom-end";
        case "auto":
            return "bottom";
        case "auto-start":
            return "bottom-start";
        case "auto-end":
            return "bottom-end";
        default:
            return alignment;
    }
}

/**
 * Positions the dropdown menu relative to its opener (the reference element).
 *
 * It uses the `Floating` component from `wonder-blocks-floating`, which:
 * - Renders the menu in a portal (inside the modal if the opener is in one).
 * - Keeps the menu anchored to the opener while the page scrolls or resizes,
 *   and when the opener moves (e.g. after a layout shift).
 * - Flips the menu above the opener and shifts it to keep it in view.
 * - Constrains the menu's height to the available space, so its list can
 *   scroll instead of being cut off.
 * - Hides the menu while the opener is out of view.
 *
 * Focus and dismissal are handled by the dropdown components themselves.
 */
const DropdownFloating = function ({
    children,
    alignment = "left",
    referenceElement,
}: Props): React.ReactElement {
    return (
        <Floating
            reference={referenceElement}
            content={children}
            open={true}
            placement={getPlacement(alignment)}
            strategy="fixed"
            offset={0}
            showArrow={false}
            constrainSize={true}
            // The dropdown components handle focus and dismissal themselves.
            focusManagerEnabled={false}
            dismissEnabled={false}
            styles={{root: styles.floating}}
            // NOTE: This test ID was used by the PopperJS-based version of this
            // component. We keep it so existing consumer (e2e) tests keep
            // working.
            testId="dropdown-popper"
        />
    );
};

export default DropdownFloating;
