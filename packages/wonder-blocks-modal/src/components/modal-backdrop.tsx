import * as React from "react";
import * as ReactDOM from "react-dom";

import {View} from "@khanacademy/wonder-blocks-core";
import type {StyleType} from "@khanacademy/wonder-blocks-core";

import {ModalLauncherPortalAttributeName} from "../util/constants";
import {findFocusableNodes} from "../util/find-focusable-nodes";
import {isFocusLost} from "../util/is-focus-lost";
import type {ModalElement} from "../util/types";
import styles from "./modal-backdrop.module.css";

type Props = {
    children: ModalElement;
    onCloseModal: () => unknown;
    /**
     * The selector for the element that will be focused when the dialog shows.
     * When not set, the first tabbable element within the dialog will be used,
     * which usually is the dismiss button (X).
     */
    initialFocusId?: string;
    /**
     * Test ID used for e2e testing.
     */
    testId?: string;
    /**
     * Optional custom styles.
     */
    style?: StyleType;
};

/**
 * A private component used by ModalLauncher. This is the fixed-position
 * container element that gets mounted outside the DOM. It overlays the modal
 * content (provided as `children`) over the content, with a gray backdrop
 * behind it.
 *
 * This component is also responsible for cloning the provided modal `children`,
 * and adding an `onClose` prop that will call `onCloseModal`. If an
 * `onClose` prop is already provided, the two are merged.
 */
/**
 * Returns an element specified by the user
 */
const getInitialFocusElement = (
    node: HTMLElement,
    initialFocusId: string | undefined,
): HTMLElement | null => {
    if (!initialFocusId) {
        return null;
    }

    // eslint-disable-next-line import/no-deprecated
    return ReactDOM.findDOMNode(
        node.querySelector(`#${initialFocusId}`),
    ) as HTMLElement | null;
};

/**
 * Returns the first focusable element found inside the Dialog
 */
const getFirstFocusableElement = (node: HTMLElement): HTMLElement | null => {
    // get a collection of elements that can be focused
    const focusableElements = findFocusableNodes(node);

    if (!focusableElements) {
        return null;
    }

    // if found, return the first focusable element
    return focusableElements[0];
};

/**
 * Returns the dialog element
 */
const getDialogElement = (node: HTMLElement): HTMLElement | null => {
    // If no focusable elements are found,
    // the dialog content element itself will receive focus.
    // eslint-disable-next-line import/no-deprecated
    const dialogElement = ReactDOM.findDOMNode(
        node.querySelector('[role="dialog"]'),
    ) as HTMLElement | null;
    // add tabIndex to make the Dialog focusable
    dialogElement?.setAttribute("tabindex", "-1");

    return dialogElement;
};

const ModalBackdrop = ({
    children,
    initialFocusId,
    onCloseModal,
    testId,
    style,
}: Props): React.ReactElement => {
    const backdropRef = React.useRef<HTMLElement | null>(null);
    const [mousePressedOutside, setMousePressedOutside] = React.useState(false);

    // React replaces the dialog (and removes the focused element with it)
    // when the dialog's component type or `key` changes, e.g. when one step
    // of a flow swaps in a different dialog. Tracking both lets us move focus
    // into the new dialog, as we do when the modal first opens. We can only
    // see the root element here, not what it renders, so steps that reuse the
    // same dialog component need a different `key` each.
    const dialogType = children?.type;
    const dialogKey = children?.key;
    const prevDialogRef = React.useRef({type: dialogType, key: dialogKey});

    React.useEffect(() => {
        const prevDialog = prevDialogRef.current;
        prevDialogRef.current = {type: dialogType, key: dialogKey};
        const dialogChanged =
            prevDialog.type !== dialogType || prevDialog.key !== dialogKey;

        // eslint-disable-next-line import/no-deprecated
        const node = ReactDOM.findDOMNode(backdropRef.current) as HTMLElement;
        if (!node) {
            return;
        }

        const firstFocusableElement =
            // 1. try to get element specified by the user
            getInitialFocusElement(node, initialFocusId) ||
            // 2. get first occurrence from list of focusable elements
            getFirstFocusableElement(node) ||
            // 3. get the dialog itself
            getDialogElement(node);

        // wait for styles to applied
        setTimeout(() => {
            // When the dialog changes, keep focus that the new dialog set
            // itself (e.g. a field with `autoFocus`). Only move focus if it
            // was lost or isn't inside the modal.
            if (
                dialogChanged &&
                !isFocusLost() &&
                node.contains(document.activeElement)
            ) {
                return;
            }
            firstFocusableElement?.focus();
        }, 0);
    }, [initialFocusId, dialogType, dialogKey]);

    /**
     * When the user clicks on the gray backdrop area (i.e., the click came
     * _directly_ from the positioner or the padding layer, not bubbled up
     * from the modal content), close the modal.
     */
    const handleMouseDown = React.useCallback((e: React.SyntheticEvent) => {
        const target = e.target as HTMLElement;
        // Confirm that it is the backdrop or the padding layer being clicked
        const isBackdropClick = e.target === e.currentTarget;
        const isPaddingLayerClick = target?.hasAttribute?.(
            "data-modal-padding-layer",
        );
        setMousePressedOutside(isBackdropClick || isPaddingLayerClick);
    }, []);

    const handleMouseUp = React.useCallback(
        (e: React.SyntheticEvent) => {
            const target = e.target as HTMLElement;
            // Confirm that it is the backdrop or padding layer being clicked
            // and that the mouse was pressed outside the modal content first.
            const isBackdropClick = e.target === e.currentTarget;
            const isPaddingLayerClick = target?.hasAttribute?.(
                "data-modal-padding-layer",
            );
            if (
                (isBackdropClick || isPaddingLayerClick) &&
                mousePressedOutside
            ) {
                onCloseModal();
            }
            setMousePressedOutside(false);
        },
        [mousePressedOutside, onCloseModal],
    );

    const backdropProps = {
        [ModalLauncherPortalAttributeName]: true,
    } as const;

    return (
        <View
            ref={backdropRef}
            style={[styles.root, styles.modalPositioner, style]}
            onMouseDown={handleMouseDown}
            onMouseUp={handleMouseUp}
            testId={testId}
            {...backdropProps}
        >
            {children}
        </View>
    );
};

export default ModalBackdrop;
