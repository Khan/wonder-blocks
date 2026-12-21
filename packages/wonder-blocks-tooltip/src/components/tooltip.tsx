/**
 * The Tooltip component provides the means to anchor some additional
 * information to some content. The additional information is shown in a
 * callout that hovers above the page content. This additional information is
 * invoked by hovering over the anchored content, or focusing all or part of the
 * anchored content.
 *
 * This component is structured as follows:
 *
 * Tooltip (this component)
 * - TooltipAnchor (provides hover/focus behaviors on anchored content)
 *   - TooltipPortalMounter (creates portal into which the callout is rendered)
 * --------------------------- [PORTAL BOUNDARY] ------------------------------
 * - TooltipPopper (provides positioning for the callout using react-popper)
 *   - TooltipBubble (renders the callout borders, background and shadow)
 *     - TooltipContent (renders the callout content; the actual information)
 *     - TooltipTail (renders the callout tail and shadow that points from the
 *                     callout to the anchor content)
 */
import * as React from "react";
import * as ReactDOM from "react-dom";

import {Id} from "@khanacademy/wonder-blocks-core";
import {maybeGetPortalMountedModalHostElement} from "@khanacademy/wonder-blocks-modal";
import type {Typography} from "@khanacademy/wonder-blocks-typography";
import type {AriaProps} from "@khanacademy/wonder-blocks-core";
import {color} from "@khanacademy/wonder-blocks-tokens";

import TooltipAnchor from "./tooltip-anchor";
import TooltipBubble from "./tooltip-bubble";
import TooltipContent from "./tooltip-content";
import TooltipPopper from "./tooltip-popper";
import type {ContentStyle, Placement, TooltipVariant} from "../util/types";

type Props = AriaProps &
    Readonly<{
        /**
         * The content for anchoring the tooltip.
         * This component will be used to position the tooltip.
         */
        children: React.ReactElement<any> | string;
        /**
         * Optional title for the tooltip content.
         */
        title?: string | React.ReactElement<React.ComponentProps<Typography>>;

        /**
         * Whether the tooltip should update its position when the anchor
         * element changes size or position. Defaults to false.
         */
        autoUpdate?: boolean;
        /**
         * The content to render in the tooltip.
         */
        content:
            | string
            | React.ReactElement<React.ComponentProps<typeof TooltipContent>>;
        /**
         * The unique identifier to give to the tooltip. Provide this in cases where
         * you want to override the default accessibility solution. This identifier
         * will be applied to the tooltip bubble content.
         *
         * By providing this identifier, the children that this tooltip anchors to
         * will not be automatically given the aria-desribedby attribute. Instead,
         * the accessibility solution is the responsibility of the caller.
         *
         * If this is not provided, the aria-describedby attribute will be added
         * to the children with a unique identifier pointing to the tooltip bubble
         * content.
         */
        id?: string;
        /**
         * When true, if a tabindex attribute is not already present on the element
         * wrapped by the anchor, the element will be given tabindex=0 to make it
         * keyboard focusable; otherwise, does not attempt to change the ability to
         * focus the anchor element.
         *
         * Defaults to true.
         *
         * One might set this to false in circumstances where the wrapped component
         * already can receive focus or contains an element that can.
         * Use good judgement when overriding this value, the tooltip content should
         * be accessible via keyboard in all circumstances where the tooltip would
         * appear using the mouse, so verify those use-cases.
         *
         * Also, note that the aria-describedby attribute is attached to the root
         * anchor element, so you may need to implement an additional accessibility
         * solution when overriding anchor focusivity.
         */
        forceAnchorFocusivity?: boolean;
        /**
         * Where the tooltip should appear in relation to the anchor element.
         * Defaults to "top".
         */
        placement: Placement;
        /**
         * Renders the tooltip when true, renders nothing when false.
         *
         * Using this prop makes the component behave as a controlled component. The
         * parent is responsible for managing the opening/closing of the tooltip
         * when using this prop.
         */
        opened?: boolean;
        /**
         * Test ID used for e2e testing.
         */
        testId?: string;
        /**
         * The visual style of the tooltip.
         *
         * - `subtle` (default): the standard tooltip styling, used for most
         *   cases.
         * - `strong`: a higher-emphasis tooltip that uses an inverse/knockout
         *   treatment. Its colors are defined with semantic tokens, so they
         *   adapt to the active theme.
         *
         * Defaults to `subtle`.
         */
        variant?: TooltipVariant;
        /**
         * Optional custom styles for the tooltip content which are a subset of valid CSS styles.
         */
        contentStyle?: ContentStyle;
        /**
         * Optional background color.
         */
        backgroundColor?: keyof typeof color;
        /**
         * If `rootBoundary` is `viewport`, this padding value is used to provide
         * spacing between the popper and the viewport. If not provided, default
         * spacing of 12px is applied.
         */
        viewportPadding?: number;
    }>;

type State = Readonly<{
    /**
     * Whether the tooltip is open by hovering/focusing on the anchor element.
     */
    active: boolean;
    /**
     * Whether the tooltip is open by hovering on the tooltip bubble.
     */
    activeBubble: boolean;
    /**
     * The element that activates the tooltip.
     */
    anchorElement?: HTMLElement;
}>;

type DefaultProps = {
    forceAnchorFocusivity: Props["forceAnchorFocusivity"];
    placement: Props["placement"];
    variant: Props["variant"];
};

/**
 * Tracks whether a tooltip-dismissing Escape keydown has armed suppression for
 * its paired keyup and any auto-repeated Escape keydowns. Kept at module scope
 * so unmounting or reopening a Tooltip between Escape keydown and keyup still
 * prevents the same keypress from closing an enclosing overlay.
 */
let isSuppressingEscapeKeyUp = false;
let armedEscapeKeyDownEvent: KeyboardEvent | null = null;

function clearEscapeKeyUpSuppression() {
    if (isSuppressingEscapeKeyUp) {
        window.removeEventListener("keyup", handleSuppressedEscapeKeyUp, true);
        window.removeEventListener(
            "keydown",
            handleEscapeKeyDownWhileSuppressing,
            true,
        );
        window.removeEventListener("blur", clearEscapeKeyUpSuppression);
        isSuppressingEscapeKeyUp = false;
        armedEscapeKeyDownEvent = null;
    }
}

function handleSuppressedEscapeKeyUp(e: KeyboardEvent) {
    if (e.key === "Escape") {
        e.preventDefault();
        e.stopPropagation();
        clearEscapeKeyUpSuppression();
    }
}

function handleEscapeKeyDownWhileSuppressing(e: KeyboardEvent) {
    if (e === armedEscapeKeyDownEvent || e.key !== "Escape") {
        return;
    }
    if (e.repeat) {
        // Keep suppressing auto-repeated Escape keydowns from the same
        // held keypress so keydown-based enclosing overlays stay open.
        e.preventDefault();
        e.stopPropagation();
    } else {
        // If a fresh non-repeat Escape keydown arrives before the paired
        // keyup (e.g. synthetic keydown-only dispatch), clear the stale
        // suppressor so it cannot swallow the subsequent Escape keyup.
        clearEscapeKeyUpSuppression();
    }
}

function armEscapeKeyUpSuppression(event: KeyboardEvent) {
    armedEscapeKeyDownEvent = event;
    if (!isSuppressingEscapeKeyUp) {
        window.addEventListener("keyup", handleSuppressedEscapeKeyUp, true);
        window.addEventListener(
            "keydown",
            handleEscapeKeyDownWhileSuppressing,
            true,
        );
        window.addEventListener("blur", clearEscapeKeyUpSuppression);
        isSuppressingEscapeKeyUp = true;
    }
}

/**
 * Use a tooltip to help describe an on screen object.
 *
 * Tooltips:
 *  - contain text
 *  - (optional) contain small graphic elements to complement the text
 *  - appear on hover or focus (for non-assistive tech keyboard users)
 *  - must have a tail that points to a parent object
 *  - DO NOT include actions
 *
 * For more rich content see Popovers, for taking action on an object, see
 * Snackbars (proposed).
 *
 * ### Usage
 *
 * ```jsx
 * import Tooltip from "@khanacademy/wonder-blocks-tooltip";
 *
 * <Tooltip content="This is a text tooltip">
 *  Tooltip anchor
 * </Tooltip>
 * ```
 *
 */
export default class Tooltip extends React.Component<Props, State> {
    static defaultProps: DefaultProps = {
        forceAnchorFocusivity: true,
        placement: "top",
        variant: "subtle",
    };

    /**
     * Used to sync the `opened` state when Tooltip acts as a controlled
     * component
     */
    static getDerivedStateFromProps(
        props: Props,
        state: State,
    ): Partial<State> | null {
        if (typeof props.opened === "boolean") {
            return {
                active: props.opened,
                activeBubble: props.opened ? state.activeBubble : false,
            };
        }
        return null;
    }

    state: State = {
        active: false,
        activeBubble: false,
    };

    componentDidMount() {
        this._updateEscapeListener();
    }

    componentDidUpdate() {
        this._updateEscapeListener();
    }

    componentWillUnmount() {
        this._removeEscapeListener();
    }

    _anchorRef: React.RefObject<TooltipAnchor> = React.createRef();
    _isEscapeListenerAttached = false;

    _isControlled(): boolean {
        return typeof this.props.opened === "boolean";
    }

    _shouldBeVisible(): boolean {
        const {autoUpdate} = this.props;
        const {active, activeBubble, anchorElement} = this.state;
        const popperHost = this._getHost();

        // Only render the popper if the anchor element is available so that we
        // can position the popper correctly. If autoUpdate is false, we don't
        // need to wait for the anchor element to render the popper.
        const shouldAnchorExist = autoUpdate ? anchorElement : true;
        return Boolean(
            popperHost && (active || activeBubble) && shouldAnchorExist,
        );
    }

    _hasExpandedAnchorPopup(): boolean {
        const {anchorElement} = this.state;
        return Boolean(
            anchorElement &&
            (anchorElement.getAttribute("aria-expanded") === "true" ||
                anchorElement.querySelector('[aria-expanded="true"]')),
        );
    }

    _updateEscapeListener() {
        const shouldListen = !this._isControlled() && this._shouldBeVisible();
        if (shouldListen && !this._isEscapeListenerAttached) {
            window.addEventListener("keydown", this._handleKeyDown, true);
            document.addEventListener("keyup", this._handleKeyUp, true);
            this._isEscapeListenerAttached = true;
        } else if (!shouldListen && this._isEscapeListenerAttached) {
            this._removeEscapeListener();
        }
    }

    _removeEscapeListener() {
        if (this._isEscapeListenerAttached) {
            window.removeEventListener("keydown", this._handleKeyDown, true);
            document.removeEventListener("keyup", this._handleKeyUp, true);
            this._isEscapeListenerAttached = false;
        }
    }

    _dismiss() {
        this._removeEscapeListener();
        this.setState({
            active: false,
            activeBubble: false,
        });
        this._anchorRef.current?.dismiss();
    }

    _handleKeyDown: (e: KeyboardEvent) => void = (e) => {
        if (e.isComposing || (isSuppressingEscapeKeyUp && e.repeat)) {
            return;
        }
        // We check the key as that's keyboard layout agnostic and also avoids
        // the minefield of deprecated number type properties like keyCode.
        if (
            e.key === "Escape" &&
            !this._isControlled() &&
            this._shouldBeVisible()
        ) {
            if (this._hasExpandedAnchorPopup()) {
                // When the anchor owns an expanded popup (e.g. SingleSelect,
                // ActionMenu, DatePicker), dismiss the tooltip without
                // stopping propagation so Escape still closes the popup.
                this._dismiss();
                return;
            }
            // Stop the event going any further in the capture phase so
            // keydown-based overlays (e.g. Popover / Floating useDismiss) do
            // not also close on the same Escape press. Also suppress the paired
            // keyup so keyup-based overlays (e.g. ModalLauncher /
            // DrawerLauncher) do not close when the key is released.
            e.preventDefault();
            e.stopPropagation();
            this._dismiss();
            armEscapeKeyUpSuppression(e);
        }
    };

    _handleKeyUp: (e: KeyboardEvent) => void = (e) => {
        if (e.isComposing) {
            return;
        }
        // Fallback for synthetic Escape keyup events dispatched without a
        // preceding keydown.
        if (
            e.key === "Escape" &&
            !this._isControlled() &&
            this._shouldBeVisible()
        ) {
            if (this._hasExpandedAnchorPopup()) {
                this._dismiss();
                return;
            }
            e.preventDefault();
            e.stopPropagation();
            this._dismiss();
        }
    };

    _updateAnchorElement(ref?: Element | null) {
        if (ref && ref !== this.state.anchorElement) {
            this.setState({anchorElement: ref as HTMLElement});
        }
    }

    _renderBubbleContent(): React.ReactElement<
        React.ComponentProps<typeof TooltipContent>
    > {
        const {title, content, contentStyle, testId} = this.props;
        if (typeof content === "string") {
            return (
                <TooltipContent
                    title={title}
                    contentStyle={contentStyle}
                    testId={testId ? `${testId}-content` : undefined}
                >
                    {content}
                </TooltipContent>
            );
        } else if (title) {
            return React.cloneElement(content, {title});
        } else {
            return content;
        }
    }

    _renderPopper(ariaContentId: string): React.ReactNode {
        const {backgroundColor, placement, variant} = this.props;
        return (
            <TooltipPopper
                anchorElement={this.state.anchorElement}
                placement={placement}
                autoUpdate={this.props.autoUpdate}
                viewportPadding={this.props.viewportPadding}
            >
                {(props) => (
                    <TooltipBubble
                        id={ariaContentId}
                        style={props.style}
                        backgroundColor={backgroundColor}
                        variant={variant}
                        tailOffset={props.tailOffset}
                        isReferenceHidden={props.isReferenceHidden}
                        placement={props.placement}
                        updateTailRef={props.updateTailRef}
                        updateBubbleRef={props.updateBubbleRef}
                        onActiveChanged={(active) =>
                            this.setState({activeBubble: active})
                        }
                    >
                        {this._renderBubbleContent()}
                    </TooltipBubble>
                )}
            </TooltipPopper>
        );
    }

    _getHost(): Element | null | undefined {
        const {anchorElement} = this.state;

        return (
            maybeGetPortalMountedModalHostElement(anchorElement) ||
            document.body
        );
    }

    _renderTooltipAnchor(uniqueId: string): React.ReactNode {
        const {children, forceAnchorFocusivity} = this.props;
        const popperHost = this._getHost();
        const shouldBeVisible = this._shouldBeVisible();

        const ariaContentId = `${uniqueId}-aria-content`;

        // TODO(kevinb): update to use ReactPopper's React 16-friendly syntax
        return (
            <React.Fragment>
                <TooltipAnchor
                    ref={this._anchorRef}
                    forceAnchorFocusivity={forceAnchorFocusivity}
                    anchorRef={(r) => this._updateAnchorElement(r)}
                    onActiveChanged={(active) => this.setState({active})}
                    aria-describedby={
                        shouldBeVisible ? ariaContentId : undefined
                    }
                >
                    {children}
                </TooltipAnchor>
                {shouldBeVisible &&
                    popperHost &&
                    ReactDOM.createPortal(
                        this._renderPopper(ariaContentId),
                        popperHost,
                    )}
            </React.Fragment>
        );
    }

    render(): React.ReactNode {
        const {id} = this.props;
        return (
            <Id id={id}>{(uniqueId) => this._renderTooltipAnchor(uniqueId)}</Id>
        );
    }
}
