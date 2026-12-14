import * as React from "react";
import * as ReactDOM from "react-dom";

import {
    withActionScheduler,
    type WithActionSchedulerProps,
    SchedulePolicy,
    ClearPolicy,
} from "@khanacademy/wonder-blocks-timing";
import {FloatingReferenceAttributeName} from "@khanacademy/wonder-blocks-core";
import type {
    FloatingReferenceProps,
    StyleType,
} from "@khanacademy/wonder-blocks-core";

import FocusTrap from "./focus-trap";
import ModalBackdrop from "./modal-backdrop";
import ScrollDisabler from "./scroll-disabler";
import type {ModalElement} from "../util/types";
import {isFocusLost} from "../util/is-focus-lost";
import ModalContext from "./modal-context";
import styles from "./modal-launcher.module.css";

// `FloatingReferenceProps` are applied to the element rendered by `children`
// (the opener), so that the opener is the anchor of floating components (e.g.
// `Tooltip`).
type Props = Readonly<{
    /**
     * The modal to render.
     *
     * The modal will be rendered inside of a container whose parent is
     * document.body. This allows us to use ModalLauncher within menus and
     * other components that clip their content. If the modal needs to close
     * itself by some other means than tapping the backdrop or the default
     * close button a render callback can be passed. The closeModal function
     * provided to this callback can be called to close the modal.
     *
     * Note: Don't call `closeModal` while rendering! It should be used to
     * respond to user intearction, like `onClick`.
     *
     * Note: When the modal changes while it's open (e.g. the steps of a
     * multi-step flow), focus moves into the new dialog when its component
     * type or `key` changes. If the steps use the same dialog component, give
     * each step a different `key` (e.g. `<OnePaneDialog key="step-2" ... />`).
     * Otherwise, React keeps the same dialog, and if the focused element is
     * removed, focus is lost.
     */
    modal: ModalElement | ((props: {closeModal: () => void}) => ModalElement);
    /**
     * Enables the backdrop to dismiss the modal on click/tap
     */
    backdropDismissEnabled?: boolean;
    /**
     * Optional custom styles.
     */
    styles?: {
        backdrop?: StyleType;
    };
    /**
     * The selector for the element that will be focused when the dialog shows.
     * When not set, the first tabbable element within the dialog will be used,
     * which usually is the dismiss button (X).
     */
    initialFocusId?: string;
    /**
     * The selector for the element that will be focused after the dialog
     * closes. When not set, the last element focused outside the modal will
     * be used if it exists.
     */
    closedFocusId?: string;
    /**
     * Test ID used for e2e testing. It's set on the ModalBackdrop
     */
    testId?: string;

    /**
     * Renders the modal when true, renders nothing when false.
     *
     * Using this prop makes the component behave as a controlled component.
     * The parent is responsible for managing the opening/closing of the modal
     * when using this prop.  `onClose` should always be used and `children`
     * should never be used with this prop.  Not doing so will result in an
     * error being thrown.
     *
     * When `opened` changes from `true` to `false`, focus returns to
     * `closedFocusId` or to the element that opened the modal. If focus has
     * already moved to another element by then, it's left there.
     */
    opened?: boolean;

    /**
     * If the parent needs to be notified when the modal is closed, use this
     * prop. You probably want to use this instead of `onClose` on the modals
     * themselves, since this will capture a more complete set of close events.
     *
     * Called when the modal needs to notify the parent component that it should
     * be closed.
     *
     * This prop must be used when the component is being used as a controlled
     * component.
     */
    onClose?: () => unknown;

    /**
     * WARNING: This props should only be used when using the component as a
     * controlled component.
     */
    children?: (arg1: {openModal: () => unknown}) => React.ReactNode;
}> &
    WithActionSchedulerProps &
    FloatingReferenceProps;

/**
 * This component enables you to launch a modal, covering the screen.
 *
 * Children have access to `openModal` function via the function-as-children
 * pattern, so one common use case is for this component to wrap a button:
 *
 * ```js
 * <ModalLauncher modal={<TwoColumnModal ... />}>
 *     {({openModal}) => <button onClick={openModal}>Learn more</button>}
 * </ModalLauncher>
 * ```
 *
 * The actual modal itself is constructed separately, using a layout component
 * like OnePaneDialog and is provided via
 * the `modal` prop.
 */
const ModalLauncher = (props: Props): React.ReactElement | null => {
    const {
        backdropDismissEnabled = true,
        children,
        closedFocusId,
        initialFocusId,
        modal,
        onClose,
        opened: controlledOpened,
        schedule,
        styles: stylesProp,
        testId,
        [FloatingReferenceAttributeName]: floatingReferenceId,
    } = props;

    const lastElementFocusedOutsideModalRef = React.useRef<HTMLElement | null>(
        null,
    );

    const [opened, setOpened] = React.useState(false);
    const isOpened =
        typeof controlledOpened === "boolean" ? controlledOpened : opened;

    React.useEffect(() => {
        if (typeof controlledOpened === "boolean" && children) {
            // eslint-disable-next-line no-console
            console.warn("'children' and 'opened' can't be used together");
        }
        if (typeof controlledOpened === "boolean" && !onClose) {
            // eslint-disable-next-line no-console
            console.warn("'onClose' should be used with 'opened'");
        }
        if (typeof controlledOpened !== "boolean" && !children) {
            // eslint-disable-next-line no-console
            console.warn("either 'children' or 'opened' must be set");
        }
    }, [controlledOpened, children, onClose]);

    const saveLastElementFocused = React.useCallback(() => {
        // keep a reference of the element that triggers the modal
        // @ts-expect-error [FEI-5019] - TS2322 - Type 'Element | null' is not assignable to type 'HTMLElement | null'.
        lastElementFocusedOutsideModalRef.current = document.activeElement;
    }, []);

    React.useEffect(() => {
        if (!opened && controlledOpened) {
            saveLastElementFocused();
        }
    }, [controlledOpened, opened, saveLastElementFocused]);

    const openModal = React.useCallback(() => {
        saveLastElementFocused();
        setOpened(true);
    }, [saveLastElementFocused]);

    // Returns the element with the `closedFocusId` id, if there is one.
    const getClosedFocusElement = React.useCallback((): HTMLElement | null => {
        if (!closedFocusId) {
            return null;
        }
        // eslint-disable-next-line import/no-deprecated
        return ReactDOM.findDOMNode(
            document.getElementById(closedFocusId),
        ) as HTMLElement | null;
    }, [closedFocusId]);

    const returnFocus = React.useCallback(() => {
        // Focus on the specified element after closing the modal.
        if (closedFocusId) {
            const focusElement = getClosedFocusElement();
            if (focusElement) {
                // Wait for the modal to leave the DOM before trying
                // to focus on the specified element.
                schedule.animationFrame(() => focusElement.focus(), {
                    schedulePolicy: SchedulePolicy.Immediately,
                    clearPolicy: ClearPolicy.Resolve,
                });
                return;
            }
        }

        const lastElement = lastElementFocusedOutsideModalRef.current;
        if (lastElement != null) {
            // Wait for the modal to leave the DOM before trying to
            // return focus to the element that triggered the modal.
            schedule.animationFrame(() => {
                lastElement.focus();
            });
        }
    }, [closedFocusId, getClosedFocusElement, schedule]);

    const handleCloseModal = React.useCallback(() => {
        setOpened(false);
        onClose?.();
        returnFocus();
    }, [onClose, returnFocus]);

    // Also return focus when the parent closes a controlled modal by setting
    // `opened` to `false` without calling `closeModal`. Only do it if focus
    // was lost, so we don't take focus away from an element that was focused
    // in the meantime.
    const prevControlledOpenedRef = React.useRef(controlledOpened);
    React.useEffect(() => {
        const wasOpened = prevControlledOpenedRef.current;
        prevControlledOpenedRef.current = controlledOpened;
        if (wasOpened === true && controlledOpened === false) {
            // Wait for the modal to leave the DOM, and for anything else that
            // moves focus at the same time, before checking whether focus was
            // lost. Check and focus in the same frame, so nothing can move
            // focus in between.
            schedule.animationFrame(() => {
                if (!isFocusLost()) {
                    return;
                }
                const focusElement =
                    getClosedFocusElement() ??
                    lastElementFocusedOutsideModalRef.current;
                focusElement?.focus();
            });
        }
    }, [controlledOpened, getClosedFocusElement, schedule]);

    const renderModal = React.useCallback((): ModalElement => {
        if (typeof modal === "function") {
            return modal({
                closeModal: handleCloseModal,
            });
        } else {
            return modal;
        }
    }, [modal, handleCloseModal]);

    const opener = children
        ? children({
              openModal,
          })
        : null;
    // Pass the attribute that identifies a floating element's anchor along to
    // the opener (when there's a single element to pass it to).
    const renderedChildren =
        floatingReferenceId && React.isValidElement(opener)
            ? React.cloneElement(opener, {
                  [FloatingReferenceAttributeName]: floatingReferenceId,
              })
            : opener;

    const {body} = document;
    if (!body) {
        return null;
    }

    return (
        <ModalContext.Provider value={{closeModal: handleCloseModal}}>
            {renderedChildren}
            {isOpened &&
                ReactDOM.createPortal(
                    /* We need the container View that FocusTrap creates to be at the
                       correct z-index so that it'll be above the global nav in webapp. */
                    <FocusTrap style={[styles.root, styles.container]}>
                        <ModalBackdrop
                            initialFocusId={initialFocusId}
                            testId={testId}
                            style={stylesProp?.backdrop}
                            onCloseModal={
                                backdropDismissEnabled
                                    ? handleCloseModal
                                    : () => {}
                            }
                        >
                            {renderModal()}
                        </ModalBackdrop>
                    </FocusTrap>,
                    body,
                )}
            {isOpened && (
                <ModalLauncherKeypressListener onClose={handleCloseModal} />
            )}
            {isOpened && <ScrollDisabler />}
        </ModalContext.Provider>
    );
};

/** A component that, when mounted, calls `onClose` when Escape is pressed. */
const ModalLauncherKeypressListener = ({
    onClose,
}: {
    onClose: () => unknown;
}): null => {
    const handleKeyup = React.useCallback(
        (e: KeyboardEvent) => {
            // We check the key as that's keyboard layout agnostic and also avoids
            // the minefield of deprecated number type properties like keyCode and
            // which, with the replacement code, which uses a string instead.
            if (e.key === "Escape") {
                // Stop the event going any further.
                // For cancellation events, like the Escape key, we generally should
                // air on the side of caution and only allow it to cancel one thing.
                // So, it's polite for us to stop propagation of the event.
                // Otherwise, we end up with UX where one Escape key press
                // unexpectedly cancels multiple things.
                e.preventDefault();
                e.stopPropagation();
                onClose();
            }
        },
        [onClose],
    );

    React.useEffect(() => {
        window.addEventListener("keyup", handleKeyup);
        return () => {
            window.removeEventListener("keyup", handleKeyup);
        };
    }, [handleKeyup]);

    return null;
};

export default withActionScheduler(ModalLauncher);
