import * as React from "react";

import {View} from "@khanacademy/wonder-blocks-core";

import type {Placement} from "../util/types";

import PopoverContent from "./popover-content";
import PopoverContentCore from "./popover-content-core";

type Props = {
    /**
     * The content to render inside the dialog.
     */
    children:
        | React.ReactElement<React.ComponentProps<typeof PopoverContent>>
        | React.ReactElement<React.ComponentProps<typeof PopoverContentCore>>;
    /**
     * The current placement of the popover, reflected on the `data-placement`
     * attribute.
     */
    placement: Placement;
};

/**
 * This is an internal component that we use to render the dialog wrapper that
 * appears when a popover shows. It wraps the popover content (of type
 * [PopoverContent](#PopoverContent) or
 * [PopoverContentCore](#PopoverContentCore)).
 *
 * Positioning, the tail/arrow and the `dialog` role (along with its
 * accessibility wiring) are handled by the `Floating` component, so that the
 * element exposed as the dialog covers the whole popover. This component only
 * lays out the content and reflects the current placement.
 */
const PopoverDialog = React.forwardRef<HTMLElement, Props>(
    function PopoverDialog(props: Props, ref) {
        const {children, placement} = props;

        return (
            <View ref={ref} data-placement={placement}>
                {children}
            </View>
        );
    },
);

PopoverDialog.displayName = "PopoverDialog";

export default PopoverDialog;
