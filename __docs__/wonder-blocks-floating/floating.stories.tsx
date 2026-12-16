import type {Meta, StoryObj} from "@storybook/react-vite";
import {StyleSheet} from "aphrodite";
import * as React from "react";

import Button from "@khanacademy/wonder-blocks-button";
import {PropsFor, View} from "@khanacademy/wonder-blocks-core";
import {Floating} from "@khanacademy/wonder-blocks-floating";
import Switch from "@khanacademy/wonder-blocks-switch";
import {border, semanticColor, sizing} from "@khanacademy/wonder-blocks-tokens";
import {BodyText, Heading} from "@khanacademy/wonder-blocks-typography";

import packageConfig from "../../packages/wonder-blocks-floating/package.json";
import ComponentInfo from "../components/component-info";
import {longText} from "../components/text-for-testing";
import floatingArgtypes from "./floating.argtypes";
import {ModalLauncher, OnePaneDialog} from "@khanacademy/wonder-blocks-modal";
import {PhosphorIcon} from "@khanacademy/wonder-blocks-icon";
import {IconMappings} from "../wonder-blocks-icon/phosphor-icon.argtypes";
import IconButton from "@khanacademy/wonder-blocks-icon-button";

type StoryComponentType = StoryObj<typeof Floating>;

export default {
    title: "Packages / Floating",
    component: Floating,
    argTypes: floatingArgtypes,
    parameters: {
        chromatic: {
            // See floating-testing-snapshots.stories.tsx for the snapshot
            // stories for the different middlewares.
            disableSnapshot: true,
        },
        docs: {
            subtitle: (
                <ComponentInfo
                    name={packageConfig.name}
                    version={packageConfig.version}
                />
            ),
        },
    },
    decorators: [
        (Story): React.ReactElement => (
            <View style={styles.storyCanvas}>{Story()}</View>
        ),
    ],
    args: {
        content: (
            <View style={{padding: sizing.size_160}}>Floating content</View>
        ),
        focusManagerEnabled: false,
    },
} as Meta<typeof Floating>;

/**
 * Dhis is the most minimal example for Floating. In this case, we use it to
 * launch a popup that is triggered when the button is clicked.
 */
export const Default: StoryComponentType = {
    render: function Render(args) {
        const [isOpen, setIsOpen] = React.useState(args.open ?? true);

        React.useEffect(() => {
            if (args.open !== undefined) {
                setIsOpen(args.open);
            }
        }, [args.open]);

        const buttonLabel = isOpen ? "Close" : "Open";

        return (
            <Floating {...args} open={isOpen} onOpenChange={setIsOpen}>
                <Button
                    kind="primary"
                    onClick={() => setIsOpen((state) => !state)}
                >
                    {buttonLabel}
                </Button>
            </Floating>
        );
    },
};

/**
 * A custom trigger implemented as a plain function component.
 *
 * It doesn't need to accept or forward a ref: it only spreads the props it is
 * given onto the element it renders, which it needs to do anyway for the props
 * `Floating` injects into the trigger (e.g. the ones needed for dismissal).
 * `Floating` then uses that element as the reference (anchor) element.
 */
function CustomTrigger({
    label,
    onClick,
    ...otherProps
}: {
    label: string;
    onClick: () => void;
}) {
    return (
        <View
            {...otherProps}
            tag="button"
            onClick={onClick}
            style={styles.customTrigger}
        >
            <PhosphorIcon icon={IconMappings.cookie} />
            <BodyText>{label}</BodyText>
        </View>
    );
}

/**
 * Any custom component can be used as the trigger (and therefore as the
 * reference element that the floating element is positioned against). `Floating`
 * doesn't render a wrapper element around the trigger, so the DOM stays exactly
 * as you wrote it.
 *
 * The trigger's type doesn't matter: host elements, `React.forwardRef`
 * components (such as `Button` or `IconButton`) and plain function components
 * all work the same way. It only has to do one of two things, and most triggers
 * already do both:
 *
 * - Attach the ref it receives to its element. `Floating` only injects a ref
 *   into triggers that can receive one, so a plain function component never gets
 *   a React warning about it.
 * - Spread the props it receives onto its element, which it needs to do anyway
 *   (`Floating` injects props into the trigger, e.g. to support dismissal).
 *   `CustomTrigger` below is a plain function component that does exactly that.
 *
 * A trigger that renders several elements picks the one to anchor to by
 * attaching the ref (or spreading the props) onto it.
 */
export const CustomTriggerComponent: StoryComponentType = {
    args: {
        focusManagerEnabled: true,
        dismissEnabled: true,
    },
    render: function Render(args) {
        const [open, setOpen] = React.useState(args.open ?? false);

        return (
            <Floating
                {...args}
                open={open}
                onOpenChange={setOpen}
                content={
                    <View style={styles.contentContainer}>
                        <Heading size="small">Custom trigger</Heading>
                        <BodyText>
                            This floating element is anchored to a custom
                            trigger component that only spreads the props it is
                            given onto the element it renders.
                        </BodyText>
                    </View>
                }
            >
                <CustomTrigger
                    label={open ? "Close" : "Open"}
                    onClick={() => setOpen(!open)}
                />
            </Floating>
        );
    },
};

/**
 * When the element to anchor to is rendered somewhere else (and not as the
 * trigger passed in `children`), pass it in the `reference` prop instead.
 *
 * `Floating` doesn't render anything in place of a trigger in this case, and
 * the floating element is only rendered once the reference element is set.
 * This is what `Dropdown` uses to anchor its menu to its opener.
 */
export const ExternalReference: StoryComponentType = {
    render: function Render(args) {
        const [open, setOpen] = React.useState(args.open ?? true);
        const [reference, setReference] = React.useState<Element | null>(null);

        return (
            <View style={styles.row}>
                <Button
                    ref={(node) => setReference(node as Element | null)}
                    onClick={() => setOpen(!open)}
                >
                    {open ? "Close" : "Open"}
                </Button>
                <Floating
                    {...args}
                    reference={reference}
                    open={open}
                    onOpenChange={setOpen}
                    content={
                        <View style={styles.contentContainer}>
                            <BodyText>
                                This floating element is anchored to a button
                                rendered outside of Floating.
                            </BodyText>
                        </View>
                    }
                />
            </View>
        );
    },
};

function SwitchWithLabel({
    checked,
    onChange,
    label,
}: {
    checked: boolean;
    onChange: (checked: boolean) => void;
    label: string;
}) {
    const id = React.useId();
    return (
        <View style={styles.row}>
            <Switch checked={checked} onChange={onChange} id={id} />
            <BodyText tag="label" htmlFor={id}>
                {label}
            </BodyText>
        </View>
    );
}

/**
 * Floating relies on floating-ui's middlewares, which can be configured to
 * control the positioning and behavior of the floating element:
 *
 * - `shift`: Shift the floating element along the axis to keep it in view.
 * - `flip`: Flip the floating element to the opposite side if there's not enough space.
 * - `offset`: Offset the floating element from the reference element.
 * - `hide`: Hide the floating element when the reference element is hidden.
 * - `showArrow`: Show the arrow on the floating element.
 *
 * You can configure these middlewares to suit your needs. You'll need to scroll
 * the container to see the effect of the middlewares.
 */
export const Middlewares: StoryComponentType = {
    ...Default,
    render: function Render(args) {
        const [shift, setShift] = React.useState(true);
        const [flip, setFlip] = React.useState(true);
        const [offset, setOffset] = React.useState(20);
        const [hide, setHide] = React.useState(true);
        const [showArrow, setShowArrow] = React.useState(true);

        return (
            <View
                style={[
                    {
                        flexDirection: "row",
                        justifyContent: "flex-start",
                        margin: sizing.size_120,
                        gap: sizing.size_120,
                    },
                ]}
            >
                <View
                    style={styles.scrollableContainer}
                    // See https://dequeuniversity.com/rules/axe/4.10/scrollable-region-focusable
                    // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
                    tabIndex={0}
                >
                    <View style={styles.scrollableContentArea}>
                        <BodyText>{longText}</BodyText>
                        <BodyText>{longText}</BodyText>
                        <BodyText>{longText}</BodyText>
                        <div style={{textAlign: "center"}}>
                            <Floating
                                {...args}
                                shift={shift}
                                flip={flip}
                                offset={offset}
                                hide={hide}
                                showArrow={showArrow}
                                // NOTE: The strategy is set to absolute to
                                // ensure that the floating element applies
                                // middlewares correctly within the scrolling
                                // container.
                                strategy="absolute"
                                // Also portal is set to false to ensure that
                                // the floating element boundaries are set to
                                // the scrolling container.
                                portal={false}
                                open
                            >
                                <View style={styles.reference}>Ref</View>
                            </Floating>
                        </div>

                        <BodyText>{longText}</BodyText>
                        <BodyText>{longText}</BodyText>
                        <BodyText>{longText}</BodyText>
                        <BodyText>{longText}</BodyText>
                        <BodyText>{longText}</BodyText>
                        <BodyText>{longText}</BodyText>
                        <BodyText>{longText}</BodyText>
                    </View>
                </View>
                <View style={{gap: sizing.size_160}}>
                    <SwitchWithLabel
                        checked={shift}
                        onChange={() => setShift(!shift)}
                        label="Shift"
                    />
                    <SwitchWithLabel
                        checked={flip}
                        onChange={() => setFlip(!flip)}
                        label="Flip"
                    />
                    <SwitchWithLabel
                        checked={hide}
                        onChange={() => setHide(!hide)}
                        label="Hide"
                    />
                    <SwitchWithLabel
                        checked={showArrow}
                        onChange={() => setShowArrow(!showArrow)}
                        label="Show Arrow"
                    />
                    <View style={styles.row}>
                        <input
                            id="offset"
                            type="range"
                            min={0}
                            max={100}
                            value={offset}
                            onChange={(e) =>
                                setOffset(parseInt(e.target.value))
                            }
                        />
                        <BodyText tag="label" htmlFor="offset">
                            Offset
                        </BodyText>
                    </View>
                </View>
            </View>
        );
    },
};

/**
 * This story demonstrates how to render the floating element in a portal.
 * This is useful when the floating element needs to be rendered outside the
 * parent component.
 *
 * For example, if the reference element is inside a modal, Floating will
 * automatically render the floating element inside the modal launcher portal,
 * so it does not get clipped by the dialog and or the overlay.
 */
export const Portal: StoryComponentType = {
    ...Default,
    args: {
        open: false,
    },
    render: function Render(args) {
        const [open, setOpen] = React.useState(args.open);

        React.useEffect(() => {
            if (args.open !== undefined) {
                setOpen(args.open);
            }
        }, [args.open]);

        const exampleModal = (
            <OnePaneDialog
                title="Using Floating in a Modal"
                content={
                    <View style={styles.dialogContent}>
                        <BodyText>
                            When the reference is inside the Modal, its floating
                            element is rendered but outside the Dialog element,
                            so it does not get clipped by the dialog and or the
                            overlay.
                        </BodyText>

                        <Floating
                            {...args}
                            portal={true}
                            open={true}
                            placement="left"
                        >
                            <View style={styles.reference}>Reference</View>
                        </Floating>
                    </View>
                }
            />
        );
        return (
            <View style={styles.portalContainer}>
                <ModalLauncher
                    modal={exampleModal}
                    opened={open}
                    onClose={() => setOpen(false)}
                >
                    {() => (
                        <Button
                            style={styles.button}
                            onClick={() => setOpen(true)}
                        >
                            Open Modal
                        </Button>
                    )}
                </ModalLauncher>
            </View>
        );
    },
};

/**
 * This story demonstrates how to manage the focus of the floating element when
 * it is opened. This can be done with the `focusManagerEnabled`prop, which
 * allows you to handle focus programmatically. The focus should continue
 * flowing from the reference element to the floating element and back to the
 * reference element when the floating element is closed.
 *
 * By default, the first focusable element inside the floating element will
 * receive focus when it is opened. You can set the initial focus to an element
 * inside the floating element by passing a ref to the element that should
 * receive focus when the floating element is opened via the `initialFocusRef`
 * prop.
 */
export const FocusManager: StoryComponentType = {
    ...Default,
    args: {
        open: false,
        focusManagerEnabled: true,
        dismissEnabled: true,
    },
    render: function Render(args) {
        const [open, setOpen] = React.useState(args.open);

        return (
            <View style={styles.row}>
                <Button kind="secondary">Before floating</Button>
                <Floating
                    {...args}
                    open={open}
                    onOpenChange={setOpen}
                    content={
                        <View style={styles.contentContainer}>
                            <Heading>Title</Heading>
                            <BodyText>Floating content</BodyText>
                            <Button
                                kind="secondary"
                                onClick={() => setOpen(false)}
                            >
                                Dismiss
                            </Button>
                            <Button onClick={() => {}}>Another action</Button>
                        </View>
                    }
                >
                    <Button onClick={() => setOpen(!open)}>Open</Button>
                </Floating>
                <Button kind="secondary">After floating</Button>
            </View>
        );
    },
};

/**
 * This story demonstrates how to enable the dismissal of the floating element
 * when the user clicks/taps outside of it or presses the `esc` key.
 */
export const DismissEnabled: StoryComponentType = {
    ...Default,
    args: {
        focusManagerEnabled: true,
        dismissEnabled: true,
    },
    render: function Render(args) {
        const [open, setOpen] = React.useState(args.open);

        return (
            <Floating
                {...args}
                open={open}
                onOpenChange={setOpen}
                content={
                    <View style={styles.contentContainer}>
                        <Heading>Title</Heading>
                        <BodyText>Floating content</BodyText>
                        <Button kind="secondary" onClick={() => setOpen(false)}>
                            Dismiss
                        </Button>
                        <Button onClick={() => {}}>Another action</Button>
                    </View>
                }
            >
                <Button onClick={() => setOpen(!open)}>Open</Button>
            </Floating>
        );
    },
};

/**
 * This story demonstrates how to set the initial focus to an element inside the
 * floating element when opened. This can be done by passing a ref to the
 * element that should receive focus when the floating element is opened via the
 * `initialFocusRef` prop.
 *
 * If not provided, the first focusable element inside the floating element
 * will receive focus when it is opened.
 */
export const InitialFocus: StoryComponentType = {
    ...Default,
    args: {
        open: false,
        portal: true,
        strategy: "fixed",
    },
    render: function Render(args) {
        const [open, setOpen] = React.useState(args.open);
        const initialFocusRef = React.useRef(null);
        const {focusManagerEnabled, ...rest} = args;

        return (
            <Floating
                {...rest}
                open={open}
                onOpenChange={setOpen}
                focusManagerEnabled={focusManagerEnabled ? true : undefined}
                initialFocusRef={initialFocusRef}
                content={
                    <View style={styles.contentContainer}>
                        <Heading>Title</Heading>
                        <BodyText>Floating content</BodyText>
                        <Button kind="secondary" onClick={() => setOpen(false)}>
                            Dismiss
                        </Button>
                        <Button
                            ref={initialFocusRef}
                            onClick={() => setOpen(false)}
                        >
                            Receive focus
                        </Button>
                    </View>
                }
            >
                <Button onClick={() => setOpen(!open)}>Open</Button>
            </Floating>
        );
    },
};

/**
 * Floating allows you to customize the styles of the floating element using the
 * `styles` prop. This is useful when you want to override the default styles of
 * the floating element.
 *
 * Styles can be set for the following elements:
 * - `root`: The styles to use for the floating element.
 * - `arrow`: The styles to use for the arrow of the floating element.
 *
 * **NOTE:** The arrow styles object is different as it uses internally an SVG
 * element, so it needs to be a bit different.
 * - `fill`: The fill color of the arrow.
 * - `stroke`: The stroke color of the arrow.
 * - `strokeWidth`: The width of the stroke (border) of the arrow.
 * - `width`: The width of the arrow.
 * - `height`: The height of the arrow.
 */
export const CustomStyles: StoryComponentType = {
    args: {
        open: true,
        placement: "right-end",
        styles: {
            root: {
                background: semanticColor.feedback.critical.subtle.background,
                color: semanticColor.feedback.critical.subtle.text,
                border: `${border.width.thick} solid ${semanticColor.feedback.critical.subtle.border}`,
            },
            arrow: {
                fill: semanticColor.feedback.critical.subtle.background,
                stroke: semanticColor.feedback.critical.subtle.border,
                strokeWidth: 4,
            },
        },
    },
    render: function Render(args) {
        return (
            <View style={{alignSelf: "flex-start"}}>
                <Floating
                    {...args}
                    content={
                        <View style={[styles.contentContainer, styles.row]}>
                            <BodyText>Floating content</BodyText>
                            <PhosphorIcon icon={IconMappings.cookie} />
                        </View>
                    }
                >
                    <View style={styles.reference}>Ref</View>
                </Floating>
            </View>
        );
    },
};

type Placement = NonNullable<PropsFor<typeof Floating>["placement"]>;

/**
 * This story demonstrates how to render the floating element in different
 * placements.
 *
 * By default, we set `top` as the placement, but this can be changed by passing
 * the `placement` prop.
 *
 * For more information about the placements, please check the [Floating UI
 * documentation](https://floating-ui.com/docs/useFloating#placement).
 *
 * **NOTE:** In RTL mode, the horizontal placements are mirrored. For example,
 * the "left" placement will be rendered as "right" and vice versa.
 */
export const Placements: StoryComponentType = {
    args: {
        open: true,
    },
    render: function Render(args) {
        const placements: Array<{name: Placement; icon: PhosphorRegular}> = [
            {
                name: "top-start",
                icon: IconMappings.arrowElbowLeftUp,
            },
            {name: "top", icon: IconMappings.arrowUp},
            {
                name: "top-end",
                icon: IconMappings.arrowElbowRightUp,
            },
            {
                name: "right-start",
                icon: IconMappings.arrowElbowUpRight,
            },
            {
                name: "right",
                icon: IconMappings.arrowRight,
            },
            {
                name: "right-end",
                icon: IconMappings.arrowElbowDownRight,
            },
            {
                name: "bottom-start",
                icon: IconMappings.arrowElbowLeftDown,
            },
            {name: "bottom", icon: IconMappings.arrowDown},
            {
                name: "bottom-end",
                icon: IconMappings.arrowElbowRightDown,
            },
            {
                name: "left-start",
                icon: IconMappings.arrowElbowUpLeft,
            },
            {
                name: "left",
                icon: IconMappings.arrowLeft,
            },
            {
                name: "left-end",
                icon: IconMappings.arrowElbowDownLeft,
            },
        ];

        return (
            <View style={styles.placementsContainer}>
                {placements.map(({name, icon}) => (
                    <Floating
                        {...args}
                        content={
                            <View style={[styles.contentContainer, styles.row]}>
                                <BodyText>{name}</BodyText>
                                <PhosphorIcon icon={IconMappings.cookie} />
                            </View>
                        }
                        placement={name}
                        key={name}
                    >
                        <IconButton
                            actionType="neutral"
                            aria-label={name}
                            icon={<PhosphorIcon icon={icon} />}
                        />
                    </Floating>
                ))}
            </View>
        );
    },
};

const styles = StyleSheet.create({
    storyCanvas: {
        minBlockSize: 200,
        padding: sizing.size_640,
        justifyContent: "center",
        alignItems: "center",
    },
    row: {
        flexDirection: "row",
        gap: sizing.size_160,
        alignItems: "center",
    },
    reference: {
        display: "inline-flex",
        background: semanticColor.action.primary.progressive.default.background,
        color: semanticColor.action.primary.progressive.default.foreground,
        height: sizing.size_440,
        padding: sizing.size_160,
        justifyContent: "center",
    },
    scrollableContainer: {
        border: `${border.width.medium} dashed ${semanticColor.core.border.neutral.default}`,
        height: 300,
        width: 300,
        overflow: "scroll",
        // Makes it a boundary for the floating element
        position: "relative",
        padding: sizing.size_040,
    },
    scrollableContentArea: {
        gap: sizing.size_080,
        width: 500,
    },
    dialogContent: {
        gap: sizing.size_160,
    },
    portalContainer: {
        paddingBlock: sizing.size_480,
        placeContent: "center",
    },
    button: {
        placeSelf: "center",
    },
    contentContainer: {
        padding: sizing.size_160,
        gap: sizing.size_160,
    },
    customTrigger: {
        flexDirection: "row",
        alignItems: "center",
        gap: sizing.size_080,
        background: semanticColor.action.primary.progressive.default.background,
        color: semanticColor.action.primary.progressive.default.foreground,
        border: "none",
        borderRadius: border.radius.radius_040,
        paddingBlock: sizing.size_080,
        paddingInline: sizing.size_160,
        cursor: "pointer",
    },
    placementsContainer: {
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        gridTemplateRows: "repeat(4, 150px)",
        placeItems: "center",
        inlineSize: "100%",
        blockSize: "100%",
    },
});
