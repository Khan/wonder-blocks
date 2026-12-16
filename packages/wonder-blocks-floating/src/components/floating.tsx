import * as React from "react";
import {
    useFloating,
    autoUpdate,
    offset,
    flip,
    hide,
    shift,
    size,
    arrow,
    Placement,
    useDismiss,
    useInteractions,
    useRole,
    useMergeRefs,
    FloatingFocusManager,
} from "@floating-ui/react";
import type {UseRoleProps} from "@floating-ui/react";
import {addStyle, StyleType} from "@khanacademy/wonder-blocks-core";
import {FloatingReferenceAttributeName} from "../util/constants";
import {Arrow, type ArrowStyles} from "./floating-arrow";
import {Portal} from "./floating-portal";
import {rtlMirror} from "../util/rtl-mirror-middleware";
import {tallerThanViewport} from "../util/taller-than-viewport-middleware";
import {canAcceptRef, getElementRef} from "../util/trigger-refs";
import {mergeAriaProps} from "../util/merge-aria-props";
import styles from "./floating.module.css";

const StyledDiv = addStyle("div");

type TriggerProps = {
    /**
     * The reference (or anchored) element that is used to calculate the
     * position of the floating element.
     *
     * No wrapper element is rendered around the trigger, so the DOM hierarchy
     * stays exactly as the consumer wrote it.
     *
     * The trigger has to do one of two things for the floating element to be
     * anchored to it, and most triggers already do both:
     *
     * - Attach the ref it is given to its element. `Floating` only injects a
     *   ref into triggers that can receive one (host elements such as
     *   `<button>`, and `React.forwardRef` components), so triggers that can't
     *   (e.g. plain function components) never get a React warning about it.
     * - Spread the props it is given (which it needs to do anyway for the
     *   interaction and ARIA props) onto its element. `Floating` then finds
     *   that element in the DOM by the attribute it injected.
     *
     * A trigger that renders several elements chooses the one to anchor to by
     * attaching the ref (or spreading the props) onto it.
     *
     * Required, unless `reference` is used instead (when the element to anchor
     * to is rendered somewhere else).
     */
    children?: React.ReactElement;
    /**
     * An element that is already rendered elsewhere, used (instead of
     * `children`) to calculate the position of the floating element.
     *
     * Use it when the component that owns the floating element doesn't
     * render the element it is anchored to as a single child (e.g.
     * Dropdown, whose opener is rendered by the select components).
     *
     * It is ignored when `children` is set. The floating element is only
     * rendered once this element is set.
     */
    reference?: Element | null;
};

type FloatingProps = {
    /**
     * The content to display in the floating element.
     */
    content: React.ReactNode;

    /**
     * The placement of the floating element relative to the reference element.
     * @default "top"
     * @see https://floating-ui.com/docs/useFloating#placement
     */
    placement?: Placement;

    /**
     * The strategy to use for positioning the floating element.
     * @default "absolute"
     * @see https://floating-ui.com/docs/useFloating#strategy
     */
    strategy?: "fixed" | "absolute";

    /**
     * Whether the floating element is open.
     * @default false
     */
    open: boolean;
    /**
     * Callback for when the floating element is opened or closed.
     */
    onOpenChange?: (open: boolean) => void;

    /**
     * The styles to use for the floating element.
     *
     * - `root`: The styles to use for the floating element.
     * - `arrow`: The styles to use for the arrow of the floating element.
     */
    styles?: {
        root?: StyleType;
        arrow?: ArrowStyles;
    };

    /**
     * The test ID to use for the floating element.
     */
    testId?: string;

    /**
     * The id of the floating element (the root element that renders the
     * background, border and arrow).
     *
     * When `role` is set, the reference element's ARIA attributes (e.g.
     * `aria-describedby` or `aria-controls`) point at this id. If it isn't
     * provided, a unique id is generated.
     */
    id?: string;

    /**
     * The role of the floating element (the root element that renders the
     * background, border and arrow), e.g. `"tooltip"` or `"dialog"`.
     *
     * Set it here, rather than on an element inside `content`, so that the
     * element with the role covers the whole floating element.
     *
     * Setting it also wires up the reference element's ARIA attributes, and
     * keeps them in sync with the floating element's id and open state:
     *
     * - `"tooltip"`: the reference element gets `aria-describedby` while the
     *   floating element is open.
     * - `"dialog"` (and other popup roles): the reference element gets
     *   `aria-expanded` and `aria-haspopup`, plus `aria-controls` while the
     *   floating element is open.
     *
     * The trigger has to pass these props along to its element (see
     * `children`). The trigger's own attributes are kept: its own ids are
     * added to the injected `aria-describedby` and `aria-controls`, and its
     * own `aria-haspopup` takes precedence.
     *
     * @see https://floating-ui.com/docs/useRole
     */
    role?: UseRoleProps["role"];

    /**
     * The accessible name of the floating element. Only use it when there is
     * no visible label to point at with `aria-labelledby`.
     */
    "aria-label"?: string;

    /**
     * The id of the element (usually inside `content`) that labels the
     * floating element, e.g. a dialog's title.
     */
    "aria-labelledby"?: string;

    /**
     * The id of the element (usually inside `content`) that describes the
     * floating element.
     */
    "aria-describedby"?: string;

    // ----- Middleware specific props -----
    /**
     * Whether to flip the floating element to the opposite side if there's not
     * enough space.
     *
     * This middleware hanges the placement of the floating element to keep it
     * in view.
     * @default true
     */
    flip?: boolean;

    /**
     * Whether to hide the floating element when the reference element is
     * hidden.
     *
     * Allows to visually hide the floating element when it is out of bounds.
     *
     * NOTE: The floating element is not hidden while a text field inside of it
     * has focus (e.g. the user is typing in it). Hiding it would make the
     * browser drop focus, which on mobile devices also closes the virtual
     * keyboard.
     *
     * It is also not hidden when it and the reference element together are
     * taller than the viewport (e.g. on very small screens or at high zoom
     * levels), so that users can scroll through it without it disappearing.
     * @default true
     */
    hide?: boolean;

    /**
     * The offset of the floating element from the reference element.
     * @default 20
     */
    offset?: number;

    /**
     * Whether to shift the floating element along the axis to keep it in view.
     * @default true
     */
    shift?: boolean;

    /**
     * The padding (in pixels) between the floating element and the boundary
     * when it is shifted to stay in view.
     * @default 12
     */
    shiftPadding?: number;

    /**
     * Whether to constrain the floating element's size to the space available
     * within the boundary.
     *
     * When enabled, the floating element gets a `max-inline-size` and
     * `max-block-size` that match the available space between the reference
     * element and the boundary (minus `shiftPadding`). This keeps the floating
     * element from being cut off when there isn't enough room for it, e.g. on
     * small screens or at high zoom levels.
     *
     * The floating element is also laid out as a flex column so its content
     * can shrink. The content is responsible for scrolling when it doesn't fit
     * (e.g. by wrapping it in a `ScrollableView` from
     * `@khanacademy/wonder-blocks-layout`).
     *
     * NOTE: Use it together with `shift`, so the floating element moves to
     * stay in view. Without `shift`, it stays centered on the reference
     * element and shrinks on both sides to fit instead, so it can get very
     * narrow when the reference element is near the edge of the boundary.
     * @default false
     * @see https://floating-ui.com/docs/size
     */
    constrainSize?: boolean;

    /**
     * The boundary that the floating element should be kept within by the
     * `flip`, `shift` and `size` middleware.
     *
     * - `"viewport"`: keep the element within the user's viewport.
     * - `"document"`: keep the element within the document body.
     *
     * @default "viewport"
     * @see https://floating-ui.com/docs/detectOverflow#rootboundary
     */
    rootBoundary?: "viewport" | "document";

    /**
     * Whether to show the arrow on the floating element.
     * @default true
     */
    showArrow?: boolean;

    /**
     * Whether to render the floating element in a portal.
     *
     * This is useful when the floating element needs to be rendered outside the
     * current DOM hierarchy and instead be rendered in the uppermost DOM
     * hierarchy. This allows us to prevent clipping issues with the floating
     * element.
     *
     * @default true
     */
    portal?: boolean;

    /**
     * When enabled, user can hide the floating element by pressing the `esc`
     * key or clicking/tapping outside of it.
     * @default false
     */
    dismissEnabled?: boolean;

    /**
     * Called with the resolved placement of the floating element whenever it
     * changes. Unlike the `placement` prop (the requested placement), this
     * reports the placement actually used after middleware such as `flip` has
     * run.
     *
     * This is useful for consumers that need to adapt their content based on
     * the final placement (e.g. repositioning an illustration).
     */
    onPlacementChange?: (placement: Placement) => void;

    /**
     * Whether focus should be returned to the reference element once the
     * floating element closes/unmounts. Can also be set to a ref to explicitly
     * control which element receives focus on close (e.g. when focus should
     * move somewhere other than the trigger).
     *
     * Only relevant when `focusManagerEnabled` is `true`.
     * @default true
     */
    returnFocus?: boolean | React.MutableRefObject<HTMLElement | null>;

    /**
     * Whether the floating element should close when focus moves outside of it
     * (e.g. the user tabs past the last focusable element). Only relevant for
     * non-modal focus management (i.e. when `focusManagerEnabled` is `true`).
     * @default false
     */
    closeOnFocusOut?: boolean;

    /**
     * Called when the pointer enters the floating element, including its
     * border and arrow.
     */
    onMouseEnter?: (event: React.MouseEvent) => void;

    /**
     * Called when the pointer leaves the floating element, including its
     * border and arrow.
     */
    onMouseLeave?: (event: React.MouseEvent) => void;
};

type FocusManagerProps =
    | {
          /**
           * Whether to enable the FocusManager component to manage the focus of
           * the floating element.
           *
           * When enabled, the focus will continue flowing from the reference
           * element to the floating element and back to the reference element
           * when the floating element is closed.
           *
           * This should be enabled in most cases, but it can be disabled if you
           * want to handle the focus manually or use it in a non-interactive
           * context (e.g. tooltips).
           *
           * NOTE: FloatingUI might not preserve tab order with FloatingPortal.
           * @see https://github.com/floating-ui/floating-ui/issues/2988
           *
           * @default true
           */
          focusManagerEnabled?: true;
          /**
           * The element that will receive focus when the floating element is
           * opened.
           *
           * This is useful when you want to set the initial focus to an element
           * inside the floating element when it is opened.
           *
           * If not provided, the first focusable element inside the floating
           * element will receive focus when it is opened.
           */
          initialFocusRef?: React.RefObject<HTMLElement>;
      }
    | {
          focusManagerEnabled: false;
          initialFocusRef?: never;
      };

type Props = TriggerProps & FloatingProps & FocusManagerProps;

/**
 * The padding to use for the shift middleware. This is useful to avoid the
 * floating element to be near the edges of the viewport.
 */
const SHIFT_PADDING = 12;

// Input types that don't open a virtual keyboard when focused.
const NON_TEXT_INPUT_TYPES = new Set([
    "button",
    "checkbox",
    "color",
    "file",
    "hidden",
    "image",
    "radio",
    "range",
    "reset",
    "submit",
]);

/**
 * Whether the element opens a virtual keyboard on mobile devices when focused
 * (e.g. text fields). Read-only and disabled fields don't open one.
 *
 * NOTE: Wonder Blocks fields are marked as disabled with `aria-disabled` (so
 * they stay focusable), so we check for both.
 */
function opensVirtualKeyboard(element: Element): boolean {
    if (
        element instanceof HTMLTextAreaElement ||
        element instanceof HTMLInputElement
    ) {
        if (
            element.readOnly ||
            element.disabled ||
            element.getAttribute("aria-disabled") === "true"
        ) {
            return false;
        }
        return (
            element instanceof HTMLTextAreaElement ||
            !NON_TEXT_INPUT_TYPES.has(element.type)
        );
    }
    return element instanceof HTMLElement && element.isContentEditable;
}

/**
 * A component that uses the Floating UI library to position a floating element
 * relative to a reference element.
 *
 * **NOTE:** `Floating` is a low-level building block. Before using it
 * directly, check whether a higher-level Wonder Blocks component already
 * covers the use case, since those handle positioning, focus, keyboard
 * interactions and ARIA wiring for you:
 *
 * - Tooltips: `Tooltip` (`@khanacademy/wonder-blocks-tooltip`).
 * - Popovers and non-modal dialogs: `Popover`
 *   (`@khanacademy/wonder-blocks-popover`).
 * - Menus and selects: `ActionMenu`, `SingleSelect`, `MultiSelect` or
 *   `Combobox` (`@khanacademy/wonder-blocks-dropdown`).
 *
 * Only use `Floating` directly when none of them fit, and reach out to the
 * Wonder Blocks team first.
 *
 * Please take a look at the
 * [Accessibility](?path=/docs/packages-floating-accessibility--docs)
 * section for more information.
 *
 * ## Usage
 * ```tsx
 * import {Floating} from "@khanacademy/wonder-blocks-floating";
 *
 * <Floating content="Floating content" open={true}>
 *     <Button>Trigger</Button>
 * </Floating>
 * ```
 */
export default function Floating({
    content,
    children,
    reference: referenceProp,
    placement = "top",
    open = false,
    onOpenChange,
    portal = true,
    strategy = "absolute",
    testId,
    id,
    role,
    "aria-label": ariaLabel,
    "aria-labelledby": ariaLabelledBy,
    "aria-describedby": ariaDescribedBy,
    // focus management
    focusManagerEnabled = true,
    initialFocusRef,
    returnFocus = true,
    closeOnFocusOut = false,
    onMouseEnter,
    onMouseLeave,
    dismissEnabled = false,
    onPlacementChange,
    // middleware specific
    hide: hideProp = true,
    offset: offsetProp = 20,
    flip: flipProp = true,
    shift: shiftProp = true,
    shiftPadding = SHIFT_PADDING,
    constrainSize = false,
    rootBoundary = "viewport",
    showArrow = true,
    styles: stylesProp,
}: Props) {
    const arrowRef = React.useRef(null);
    const prevOpenRef = React.useRef(open ?? false);
    // The focused text field inside of the floating element (if any).
    const [focusedField, setFocusedField] = React.useState<Element | null>(
        null,
    );

    // Calculate the floating styles and context
    const {
        elements,
        refs,
        floatingStyles,
        context,
        middlewareData,
        placement: resolvedPlacement,
    } = useFloating({
        open,
        onOpenChange,
        placement,
        strategy,
        // Ensure the floating element stays in sync with the reference element
        whileElementsMounted: autoUpdate,
        middleware: [
            // Add offset from the reference element
            offset({mainAxis: offsetProp}),
            // Flip to the opposite side if there's not enough space
            flipProp ? flip({rootBoundary}) : undefined,
            // Shift along the axis to keep it in view
            shiftProp
                ? shift({
                      padding: shiftPadding,
                      crossAxis: true,
                      rootBoundary,
                  })
                : undefined,
            // Constrain the size to the available space so the floating
            // element is never cut off (e.g. on small screens or when zoomed
            // in). This must run after `flip` and `shift`.
            constrainSize
                ? size({
                      padding: shiftPadding,
                      rootBoundary,
                      apply({availableWidth, availableHeight, elements}) {
                          Object.assign(elements.floating.style, {
                              maxInlineSize: `${Math.max(0, availableWidth)}px`,
                              maxBlockSize: `${Math.max(0, availableHeight)}px`,
                          });
                      },
                  })
                : undefined,
            showArrow ? arrow({element: arrowRef}) : undefined,
            hideProp ? hide() : undefined,
            // Keep the floating element visible when it doesn't fit in the
            // viewport anyway (see the `hide` prop).
            hideProp ? tallerThanViewport() : undefined,
            // Mirror the floating element in RTL when placement is left/right
            rtlMirror(),
        ],
    });

    // Closes the floating element when a dismissal is requested.
    const dismiss = useDismiss(context, {
        enabled: dismissEnabled,
    });

    // Adds the ARIA attributes for `role` to the reference and floating
    // elements (e.g. `aria-describedby` for tooltips, `aria-expanded` and
    // `aria-controls` for dialogs), and keeps them in sync with the floating
    // element's id and open state.
    const ariaRole = useRole(context, {enabled: !!role, role});

    const {getReferenceProps, getFloatingProps} = useInteractions([
        dismiss,
        ariaRole,
    ]);

    // call onOpenChange when the floating element is opened or closed
    React.useEffect(() => {
        // only trigger when the open value changes and is controlled mode
        if (prevOpenRef.current !== open) {
            onOpenChange?.(open);
            // update the previous open value
            prevOpenRef.current = open;
        }
    }, [onOpenChange, open]);

    // The floating element unmounts when closed (without firing blur events),
    // so reset the focus state to start fresh the next time it opens.
    React.useEffect(() => {
        if (!open) {
            setFocusedField(null);
        }
    }, [open]);

    // Whether a pointer press started inside of the floating element (and
    // hasn't been released yet).
    const isPressingInsideRef = React.useRef(false);

    /**
     * Tracks when focus moves to a text field inside of the floating element.
     * Once a text field has focus, moving focus to other elements inside of
     * the floating element (e.g. a Submit button) keeps tracking it, so the
     * floating element isn't hidden in the middle of the interaction.
     */
    const handleFocus = React.useCallback((event: React.FocusEvent) => {
        // NOTE: React focus events bubble through portals, so ignore elements
        // that aren't part of the floating element in the DOM (e.g. a field in
        // a nested, portaled popover).
        if (
            event.currentTarget.contains(event.target) &&
            opensVirtualKeyboard(event.target)
        ) {
            setFocusedField(event.target);
        }
    }, []);

    /**
     * Tracks when focus moves out of the floating element (and not just
     * between elements inside of it).
     */
    const handleBlur = React.useCallback((event: React.FocusEvent) => {
        const {relatedTarget, currentTarget} = event;
        const movesInside =
            relatedTarget instanceof Node
                ? currentTarget.contains(relatedTarget)
                : // Some browsers (e.g. Safari) don't focus buttons when
                  // they're clicked, so focus moves to nothing. Treat it as
                  // staying inside when the press started inside.
                  isPressingInsideRef.current;
        isPressingInsideRef.current = false;

        if (!movesInside) {
            setFocusedField(null);
        }
    }, []);

    const handlePointerDown = React.useCallback(() => {
        isPressingInsideRef.current = true;
    }, []);

    const handlePointerUp = React.useCallback(() => {
        isPressingInsideRef.current = false;
    }, []);

    // A focused element that gets removed from the DOM doesn't fire a blur
    // event, so watch for the focused text field being removed (e.g. when a
    // form is replaced by a confirmation message).
    React.useEffect(() => {
        const floating = elements.floating;
        if (!focusedField || !floating) {
            return;
        }

        const observer = new MutationObserver(() => {
            if (!focusedField.isConnected) {
                setFocusedField(null);
            }
        });
        observer.observe(floating, {childList: true, subtree: true});

        return () => observer.disconnect();
    }, [elements.floating, focusedField]);

    // Hide the floating element when the reference element is out of view
    // (e.g. scrolled away), unless the user is typing in it. On mobile,
    // opening the virtual keyboard shrinks the visual viewport, which can push
    // the reference element out of view. Hiding the floating element then
    // would blur the focused field and close the keyboard again.
    // It also stays visible when it and the reference element don't fit in
    // the viewport together, since it would otherwise disappear while the
    // user scrolls through it (e.g. at high zoom levels).
    const isHidden =
        !!middlewareData.hide?.referenceHidden &&
        !focusedField &&
        !middlewareData.tallerThanViewport?.isTaller;

    // Notify consumers of the resolved placement (after middleware such as
    // `flip` has run) so they can adapt their content accordingly.
    React.useEffect(() => {
        onPlacementChange?.(resolvedPlacement);
    }, [onPlacementChange, resolvedPlacement]);

    const {setReference} = refs;

    // Identifies this instance's trigger in the DOM, so that we can look up its
    // element (see `resolveReference` below).
    // `React.useId` values are unique for every component instance, so
    // instances never resolve each other's trigger.
    const referenceId = React.useId();

    // The element the trigger attached the injected ref to, if any. It is kept
    // in a ref (rather than in state) because it is only read to resolve the
    // reference element below; `setReference` already re-renders when the
    // reference element changes.
    const referenceFromRef = React.useRef<Element | null>(null);

    /**
     * Resolves the trigger's reference (anchor) element: the element that
     * received the injected attribute (preferred), or the element the trigger
     * attached the injected ref to.
     *
     * The attribute is preferred so that components whose ref points at an
     * inner element (e.g. `Switch`, whose ref points at its `<input>`) can
     * anchor the floating element to their root element, by passing the
     * attribute to it.
     */
    const resolveReference = React.useCallback(
        (): Element | null =>
            // An element rendered elsewhere is used as is (see `reference`).
            !children
                ? (referenceProp ?? null)
                : (document.querySelector(
                      `[${FloatingReferenceAttributeName}="${referenceId}"]`,
                  ) ?? referenceFromRef.current),
        [children, referenceProp, referenceId],
    );

    /**
     * Registers the element the trigger attached the injected ref to.
     *
     * Triggers that forward their ref to a component instance rather than to an
     * element are ignored here, and resolved from the DOM instead.
     */
    const setReferenceFromTrigger = React.useCallback(
        (node: unknown) => {
            referenceFromRef.current = node instanceof Element ? node : null;
            setReference(resolveReference());
        },
        [resolveReference, setReference],
    );

    // Give the trigger's own ref (if it has one) back to its owner, so that
    // injecting ours doesn't take it away.
    const triggerRef = useMergeRefs([
        setReferenceFromTrigger,
        children ? getElementRef(children) : undefined,
    ]);

    // Clone the trigger to inject the interaction props, the attribute that
    // identifies its DOM element, and the ref (only when the trigger can
    // receive one: giving a ref to a plain function component would log a React
    // error and never resolve an element).
    const trigger = React.useMemo(() => {
        // There's no trigger to render when the floating element is anchored
        // to an element rendered elsewhere (see `reference`).
        if (!children) {
            return null;
        }

        return React.cloneElement(children, {
            [FloatingReferenceAttributeName]: referenceId,
            ...(canAcceptRef(children) ? {ref: triggerRef} : undefined),
            // Keep the trigger's own ARIA attributes (e.g. its own
            // `aria-describedby`) instead of replacing them with the ones
            // `useRole` injects.
            ...mergeAriaProps(children.props, getReferenceProps()),
        });
    }, [children, getReferenceProps, referenceId, triggerRef]);

    // Resolve the reference element for every trigger, including the ones the
    // ref above doesn't resolve: the ones that can't receive a ref, and the ones
    // that don't attach the one they are given. Those only have to spread the
    // props they are given (which they need to do anyway for the interaction
    // and ARIA props) onto the element the floating element is anchored to, and
    // we find that element by the attribute injected above.
    //
    // NOTE: This runs after every render (no dependency array) so that the
    // reference element stays in sync if the trigger renders a different DOM
    // element. Setting the same element again is a no-op in floating-ui.
    React.useLayoutEffect(() => {
        const node = resolveReference();

        if (node !== elements.reference) {
            setReference(node);
        }

        if (
            process.env.NODE_ENV !== "production" &&
            open &&
            !node &&
            children
        ) {
            // eslint-disable-next-line no-console
            console.warn(
                "Floating: could not find the trigger's element in the DOM, " +
                    "so the floating element can't be positioned. Make sure " +
                    "the trigger either attaches the ref it is given or " +
                    "spreads the props it is given onto the element the " +
                    "floating element should be anchored to.",
            );
        }
    });

    return (
        <>
            {trigger}
            {open && elements.reference && (
                <Portal
                    portal={portal}
                    reference={elements.reference as Element}
                >
                    <FloatingFocusManager
                        disabled={!focusManagerEnabled}
                        context={context}
                        modal={false}
                        initialFocus={initialFocusRef}
                        returnFocus={returnFocus}
                        closeOnFocusOut={closeOnFocusOut}
                        visuallyHiddenDismiss={dismissEnabled}
                    >
                        <StyledDiv
                            data-testid={testId}
                            data-placement={placement}
                            ref={refs.setFloating}
                            style={[
                                styles.floating,
                                constrainSize && styles.constrained,
                                floatingStyles,
                                stylesProp?.root,
                                // A class, not an inline style, so consumer
                                // tests (which mock CSS) aren't affected by
                                // jsdom always reporting the reference as
                                // hidden. See `.hidden` in floating.module.css.
                                isHidden && styles.hidden,
                            ]}
                            {...getFloatingProps({
                                // Passed here (rather than as an attribute)
                                // so that a custom `id` takes precedence over
                                // the one `useRole` generates, and `useRole`
                                // points the reference element at it.
                                // NOTE: Only passed when set, since an
                                // `undefined` value would also take
                                // precedence and remove the generated id.
                                ...(id ? {id} : undefined),
                                // The role is set by `useRole` when `role` is
                                // provided.
                                // NOTE: Like `id`, the labels are only passed
                                // when set, so they don't remove the ones
                                // `useRole` generates (e.g. a menu is
                                // labelled by its trigger).
                                ...(ariaLabel
                                    ? {"aria-label": ariaLabel}
                                    : undefined),
                                ...(ariaLabelledBy
                                    ? {"aria-labelledby": ariaLabelledBy}
                                    : undefined),
                                ...(ariaDescribedBy
                                    ? {"aria-describedby": ariaDescribedBy}
                                    : undefined),
                                onFocus: handleFocus,
                                onBlur: handleBlur,
                                onPointerDown: handlePointerDown,
                                onPointerUp: handlePointerUp,
                                onPointerCancel: handlePointerUp,
                                onMouseEnter,
                                onMouseLeave,
                            })}
                        >
                            {content}
                            {showArrow && (
                                <Arrow
                                    ref={arrowRef}
                                    context={context}
                                    style={stylesProp?.arrow}
                                    testId={
                                        testId ? `${testId}-arrow` : undefined
                                    }
                                />
                            )}
                        </StyledDiv>
                    </FloatingFocusManager>
                </Portal>
            )}
        </>
    );
}
