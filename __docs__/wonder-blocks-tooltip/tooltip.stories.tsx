import * as React from "react";
import {StyleSheet} from "aphrodite";
import type {Meta, StoryObj} from "@storybook/react-vite";

import {expect, within, userEvent, waitFor} from "storybook/test";

import magnifyingGlass from "@phosphor-icons/core/regular/magnifying-glass.svg";
import info from "@phosphor-icons/core/regular/info.svg";

import Button from "@khanacademy/wonder-blocks-button";
import Link from "@khanacademy/wonder-blocks-link";
import {PropsFor, View} from "@khanacademy/wonder-blocks-core";
import {TextField} from "@khanacademy/wonder-blocks-form";
import IconButton from "@khanacademy/wonder-blocks-icon-button";
import {LabeledField} from "@khanacademy/wonder-blocks-labeled-field";
import {OnePaneDialog, ModalLauncher} from "@khanacademy/wonder-blocks-modal";
import {semanticColor, sizing} from "@khanacademy/wonder-blocks-tokens";
import {BodyText} from "@khanacademy/wonder-blocks-typography";
import {PhosphorIcon} from "@khanacademy/wonder-blocks-icon";

import Tooltip from "@khanacademy/wonder-blocks-tooltip";
import type {TooltipAnchorProps} from "@khanacademy/wonder-blocks-tooltip";
import packageConfig from "../../packages/wonder-blocks-tooltip/package.json";

import ComponentInfo from "../components/component-info";
import TooltipArgTypes from "./tooltip.argtypes";

const styles = StyleSheet.create({
    storyCanvas: {
        // NOTE: This is needed for Chromatic to include the tooltip bubble.
        minBlockSize: 280,
        padding: sizing.size_640,
        justifyContent: "center",
        textAlign: "center",
    },
    row: {
        flexDirection: "row",
    },
    centered: {
        alignItems: "center",
        justifyContent: "center",
        gap: sizing.size_160,
        padding: sizing.size_480,
    },
    scrollbox: {
        height: 100,
        overflow: "auto",
        border: `1px solid ${semanticColor.core.border.neutral.strong}`,
        margin: sizing.size_120,
    },
    hostbox: {
        minBlockSize: "200vh",
    },
    modalbox: {
        height: "200vh",
    },
    block: {
        border: `solid 1px ${semanticColor.mastery.primary}`,
        width: sizing.size_320,
        height: sizing.size_320,
        alignItems: "center",
        justifyContent: "center",
    },
});

type StoryComponentType = StoryObj<typeof Tooltip>;

export default {
    title: "Packages / Tooltip / Tooltip",
    component: Tooltip as unknown as React.ComponentType<any>,
    argTypes: TooltipArgTypes,
    args: {
        forceAnchorFocusivity: true,
        placement: "top",
    },
    parameters: {
        chromatic: {
            // Added to ensure that the tooltip is positioned by floating-ui.
            delay: 500,
            // Visual coverage is provided by the Tooltip StateSheet snapshot.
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
        (Story, {parameters}): React.ReactElement =>
            parameters.layout === "fullscreen" ? (
                Story()
            ) : (
                <View style={styles.storyCanvas}>{Story()}</View>
            ),
    ],
} as Meta<typeof Tooltip>;

// NOTE: Casting the args to make the types work with union types.
type TooltipArgs = Partial<typeof Tooltip>;

/**
 * Default example (interactive).
 */
export const Default: StoryComponentType = {
    args: {
        content: "This is a text tooltip on the top",
        children: "some text",
    } as TooltipArgs,
};

Default.play = async ({canvasElement}) => {
    // Arrange
    // NOTE: Using `body` here to work with React Portals.
    const canvas = within(canvasElement.ownerDocument.body);

    // Act
    // Triggers the hover state
    const text = await canvas.findByText("some text");
    await userEvent.hover(text);

    // Assert
    await expect(
        await canvas.findByText("This is a text tooltip on the top"),
    ).toBeInTheDocument();
};

/**
 * A `TextField` with a tooltip, to use as the `field` of a `LabeledField`.
 *
 * `LabeledField` gives its `field` the `id` and `aria-describedby` that link
 * the field to its label and helper text, along with state props such as
 * `error`. Passing them along to the `TextField`, instead of giving them to
 * `Tooltip`, keeps those links on the input. `Tooltip` then adds its own id to
 * the input's `aria-describedby`.
 */
function TextFieldWithTooltip({
    tooltip,
    ...fieldProps
}: PropsFor<typeof TextField> & {
    /**
     * The props for the `Tooltip` around the `TextField`.
     */
    tooltip: Omit<PropsFor<typeof Tooltip>, "children">;
}) {
    return (
        <Tooltip {...tooltip}>
            <TextField {...fieldProps} />
        </Tooltip>
    );
}

/**
 * In this example, we're no longer forcing the anchor root to be focusable,
 * since the text input can take focus. However, that needs a custom
 * accessibility implementation too (for that, we should use `useId`, but we'll
 * cheat here and give our own identifier).
 *
 * The tooltip is anchored to the text field inside a `LabeledField`, rather
 * than to the `LabeledField` itself: anchor a tooltip to the element people
 * interact with. To do that, the `field` passed to `LabeledField` is a
 * component that renders the `Tooltip` and passes the props it gets from
 * `LabeledField` along to the `TextField` (see `TextFieldWithTooltip` in the
 * code below). The input is then described by both the `LabeledField`
 * description and the tooltip.
 */
export const ComplexAnchorAndTitle: StoryComponentType = {
    args: {
        forceAnchorFocusivity: false,
        placement: "bottom",
        id: "my-a11y-tooltip",
        title: "This tooltip has a title",
        content: "I'm at the bottom!",
    } as TooltipArgs,
    render: function Render(args) {
        const [value, setValue] = React.useState("");

        return (
            <LabeledField
                label="Some text"
                description="The tooltip is anchored to this text field."
                field={
                    <TextFieldWithTooltip
                        tooltip={args}
                        value={value}
                        onChange={setValue}
                    />
                }
            />
        );
    },
    play: async ({canvasElement}) => {
        // Arrange
        // NOTE: Using `body` here to work with React Portals.
        const canvas = within(canvasElement.ownerDocument.body);

        // Act
        // Triggers the hover state
        const field = await canvas.findByRole("textbox", {name: "Some text"});
        await userEvent.hover(field);

        // Assert
        await expect(
            await canvas.findByText("This tooltip has a title"),
        ).toBeInTheDocument();
        // The input keeps the description from `LabeledField` and gets the
        // tooltip's content too, once the bubble is shown.
        await waitFor(() =>
            expect(field).toHaveAccessibleDescription(
                "The tooltip is anchored to this text field. This tooltip has a title I'm at the bottom!",
            ),
        );
    },
    parameters: {
        chromatic: {
            // Snapshot to confirm complex anchor and title
            disableSnapshot: false,
        },
    },
};

/**
 * Tooltips can be used with links as anchors.
 * When a `Link` is the anchor element, set `forceAnchorFocusivity={false}`
 * since the link is already keyboard focusable. The tooltip will appear on
 * hover or focus and the `aria-describedby` attribute is automatically applied
 * to the `Link` element.
 */
export const WithLinkAnchor: StoryComponentType = {
    render: function Render() {
        return (
            <Tooltip
                content="This link navigates to the Khan Academy homepage."
                placement="top"
                forceAnchorFocusivity={false}
            >
                <Link href="https://www.khanacademy.org">Khan Academy</Link>
            </Tooltip>
        );
    },
    play: async ({canvasElement}) => {
        // Arrange
        // NOTE: Using `body` here to work with React Portals.
        const canvas = within(canvasElement.ownerDocument.body);

        // Act
        const link = await canvas.findByRole("link", {name: "Khan Academy"});
        await userEvent.hover(link);

        // Assert
        await expect(
            await canvas.findByText(
                "This link navigates to the Khan Academy homepage.",
            ),
        ).toBeInTheDocument();
    },
    parameters: {
        chromatic: {
            // Snapshot to confirm tooltip with link anchor
            disableSnapshot: false,
        },
    },
};

// The custom anchors below declare the props `Tooltip` gives them
// (`TooltipAnchorProps`), next to their own props.
type CustomAnchorProps = TooltipAnchorProps & {
    /**
     * The text to display in the anchor.
     */
    label: string;
};

/**
 * An anchor that passes the props it is given (`TooltipAnchorProps`) along to
 * its element. It is a plain function component, so it can't receive a ref,
 * and `Tooltip` finds its element in the DOM instead.
 */
function PropsAnchor({label, ...anchorProps}: CustomAnchorProps) {
    return (
        <BodyText {...anchorProps} tag="span">
            {label}
        </BodyText>
    );
}

/**
 * An anchor that forwards the ref it is given to its element, and passes the
 * props it is given (`TooltipAnchorProps`) along to it too.
 */
const ForwardRefAnchor = React.forwardRef(function ForwardRefAnchor(
    {label, ...anchorProps}: CustomAnchorProps,
    ref: React.ForwardedRef<HTMLElement>,
) {
    return (
        <BodyText {...anchorProps} tag="span" ref={ref}>
            {label}
        </BodyText>
    );
});

/**
 * The anchor (`children`) is the element the tooltip is positioned against,
 * so `Tooltip` needs to know which DOM element it renders. It also listens to
 * that element's hover and focus events to show and hide the tooltip. The
 * anchor can be a string or any component type (a host element like `<span>`,
 * a `React.forwardRef` component, a class component or a plain function
 * component), as long as it does **at least one** of the following:
 *
 * 1. **Attach the ref it is given** to its element. `Tooltip` only passes a ref
 *    to anchors that can receive one (host elements and `React.forwardRef`
 *    components).
 * 2. **Pass the props it is given along** to its element. `Tooltip` injects
 *    the `aria-describedby` prop, plus an attribute it uses to find the
 *    element in the DOM. Both are typed by `TooltipAnchorProps`. If the
 *    anchor already has an `aria-describedby` (e.g. an input with a hint),
 *    the tooltip's id is added to it instead of replacing it.
 *
 * Strings are wrapped in an element that does both. Wonder Blocks components
 * such as `Button`, `IconButton`, `Link`, `View` and the typography components
 * do too, so they can be used as anchors directly.
 *
 * **Typing custom anchors:**
 *
 * For custom anchors, add `TooltipAnchorProps` to the component's props type,
 * and pass those props along to the root element:
 *
 * ```tsx
 * import type {TooltipAnchorProps} from "@khanacademy/wonder-blocks-tooltip";
 *
 * type Props = TooltipAnchorProps & {
 *     label: string;
 * };
 *
 * function Badge({label, ...anchorProps}: Props) {
 *     return <View {...anchorProps}>{label}</View>;
 * }
 * ```
 *
 * This documents that the component can be used as an anchor, and lets
 * TypeScript check that only those props are passed along. Avoid spreading
 * untyped rest props (e.g. `{...rest}` with no matching type): it is easy to
 * pass other props along by accident, and nothing tells whether the component
 * can be used as an anchor.
 *
 * We recommend passing these props along even if the ref is forwarded: the
 * `aria-describedby` prop is what links the anchor to the tooltip for screen
 * readers. An anchor's own `ref` keeps working, since `Tooltip` merges it with
 * its own instead of replacing it.
 *
 * **Anchors that don't cooperate:**
 *
 * TypeScript can't check which component an element passed as `children`
 * renders, so it won't catch an anchor that does neither (e.g. a
 * `React.Fragment`, or a function component that ignores the props it is
 * given). In that case, the tooltip has nothing to anchor to, and a warning is
 * logged in development. Wrapping that content in a `View` (or another
 * element) fixes it, as in the last example below, where the content would
 * otherwise be a `React.Fragment` of several elements.
 *
 * **NOTES:**
 * - When the anchor renders several elements, the tooltip is anchored to the
 *   one that receives the props (preferred) or the ref. This lets a component
 *   anchor the tooltip to its root element even when its ref points at an
 *   inner element (e.g. `Switch`).
 * - By default, the anchor is made focusable (`tabindex="0"`) so that keyboard
 *   users can reach the tooltip. If the anchor is (or contains) an element
 *   that is already focusable, set `forceAnchorFocusivity={false}` to avoid an
 *   extra tab stop.
 */
export const CustomAnchors: StoryComponentType = {
    render: function Render() {
        return (
            <View style={[styles.row, {gap: sizing.size_320}]}>
                <Tooltip content="Anchored through the props it passes along to its element.">
                    <PropsAnchor label="Plain function component" />
                </Tooltip>
                <Tooltip content="Anchored through the ref it forwards to its element.">
                    <ForwardRefAnchor label="forwardRef component" />
                </Tooltip>
                <Tooltip content="Anchored to the View that wraps the elements.">
                    <View style={[styles.row, {gap: sizing.size_040}]}>
                        <BodyText tag="span">Several elements</BodyText>
                        <BodyText tag="span">wrapped in a View</BodyText>
                    </View>
                </Tooltip>
            </View>
        );
    },
    play: async ({canvasElement}) => {
        // Arrange
        // NOTE: Using `body` here to work with React Portals.
        const canvas = within(canvasElement.ownerDocument.body);

        // Act
        await userEvent.hover(
            await canvas.findByText("Plain function component"),
        );

        // Assert
        await expect(
            await canvas.findByText(
                "Anchored through the props it passes along to its element.",
            ),
        ).toBeInTheDocument();
    },
};

/**
 * To render rich text in tooltip content, pass a React element as the `content`
 * prop instead of a plain string. When a string is passed it is rendered as
 * plain text — HTML tags in a string will appear literally (e.g.
 * `<i>text</i>`). Use inline HTML elements inside a typography component to
 * control formatting.
 */
export const WithRichTextContent: StoryComponentType = {
    render: function Render() {
        return (
            <Tooltip
                content={
                    <BodyText style={{padding: sizing.size_120}}>
                        Use <strong>bold</strong>, <em>italic</em>, or{" "}
                        <u>underlined</u> text by passing a React element
                        instead of a plain string.
                    </BodyText>
                }
                opened={true}
                forceAnchorFocusivity={false}
            >
                <Link href="https://www.khanacademy.org">Khan Academy</Link>
            </Tooltip>
        );
    },
};

/**
 * In this example, we have the anchor in a scrollable parent. Notice how, when
 * the anchor is focused but scrolled out of bounds, the tooltip disappears.
 */
export const AnchorInScrollableParent: StoryComponentType = {
    render: function Render() {
        return (
            <View style={styles.scrollbox}>
                <View style={styles.hostbox}>
                    <BodyText>
                        This is a big long piece of text with a
                        <Tooltip
                            content="This tooltip will disappear when scrolled out of bounds"
                            placement="bottom"
                        >
                            [tooltip]
                        </Tooltip>{" "}
                        in the middle.
                    </BodyText>
                </View>
            </View>
        );
    },
};

/**
 * This checks that the tooltip works how we want inside a modal. Click the
 * button to take a look.
 */
export const TooltipInModal: StoryComponentType = {
    render: function Render() {
        const scrollyContent = (
            <View style={styles.scrollbox}>
                <View style={styles.hostbox}>
                    <Tooltip content="I'm on the left!" placement="left">
                        tooltip
                    </Tooltip>
                </View>
            </View>
        );

        const modal = (
            <OnePaneDialog
                title="My modal"
                footer="Still my modal"
                content={<View style={styles.modalbox}>{scrollyContent}</View>}
            />
        );

        return (
            <ModalLauncher modal={modal}>
                {({openModal}) => (
                    <Button onClick={openModal}>Click here!</Button>
                )}
            </ModalLauncher>
        );
    },
};

/**
 * Here, we can see that the first tooltip shown has an initial delay before it
 * appears, as does the last tooltip shown, yet when moving between tooltipped
 * items, the transition from one to another is instantaneous.
 */
export const SideBySide: StoryComponentType = {
    render: () => (
        <View style={styles.row}>
            <Tooltip content="Tooltip A" placement="bottom">
                <View style={styles.block}>A</View>
            </Tooltip>
            <Tooltip content="Tooltip B" placement="bottom">
                <View style={styles.block}>B</View>
            </Tooltip>
            <Tooltip content="Tooltip C" placement="bottom">
                <View style={styles.block}>C</View>
            </Tooltip>
            <Tooltip content="Tooltip D" placement="bottom">
                <View style={styles.block}>D</View>
            </Tooltip>
        </View>
    ),
    name: "Side-by-side",
};

/**
 * This example shows tooltips on different types of buttons.
 */
export const TooltipOnButtons: StoryComponentType = {
    render: function Render() {
        return (
            <View style={[styles.centered, styles.row]}>
                <Tooltip content={"This is a tooltip on a button."}>
                    <Button disabled={false}>Example 1</Button>
                </Tooltip>
                <Tooltip
                    content="This is a tooltip on a disabled button."
                    placement="bottom"
                >
                    <Button disabled={true}>Example 2</Button>
                </Tooltip>
                <Tooltip content="Short and stout">
                    <IconButton
                        icon={magnifyingGlass}
                        aria-label="search"
                        kind="tertiary"
                        onClick={() => {}}
                    />
                </Tooltip>
            </View>
        );
    },
};

/**
 * Sometimes you'll want to trigger a tooltip programmatically. This can be done
 * by setting the `opened` prop to `true`. In this situation the `Tooltip` is a
 * controlled component. The parent is responsible for managing the
 * opening/closing of the tooltip when using this prop. This means that you'll
 * also have to update `opened` to `false` in response to the `onClose` callback
 * being triggered.
 */
export const Controlled: StoryComponentType = {
    render: function Render() {
        const [opened, setOpened] = React.useState(true);
        const buttonText = `Click to ${opened ? "close" : "open"} tooltip`;

        return (
            <View style={[styles.centered, styles.row]}>
                <Tooltip
                    content="You opened the tooltip with a button"
                    opened={opened}
                >
                    tooltip
                </Tooltip>
                <Button onClick={() => setOpened(!opened)}>{buttonText}</Button>
            </View>
        );
    },
};

/**
 * Tooltips can be styled with the `backgroundColor` and `contentStyle` props.
 * The example below shows a tooltip with a dark blue background, white text,
 * and 32px of padding.
 */
export const WithStyle: StoryComponentType = {
    render: function Render() {
        return (
            <View style={[styles.centered, styles.row]}>
                <Tooltip
                    contentStyle={{
                        color: "white", // This is a hardcoded color since this example shows a background using a primitive color.
                        padding: sizing.size_320,
                    }}
                    content={`This is a styled tooltip.`}
                    backgroundColor="darkBlue"
                    opened={true}
                    testId="test-tooltip"
                >
                    My tooltip is styled!
                </Tooltip>
            </View>
        );
    },
};

/**
 * Tooltips support two visual variants via the `variant` prop:
 *
 * - `subtle` (default): the standard tooltip styling.
 * - `strong`: a higher-emphasis, inverse/knockout variant whose colors adapt
 *   to the active theme.
 */
export const Strong: StoryComponentType = {
    args: {
        content: "This is a strong tooltip.",
        title: "Strong variant",
        variant: "strong",
        children: "some text",
        opened: true,
        forceAnchorFocusivity: false,
    } as TooltipArgs,
};

/**
 * Tooltip keeps its position in sync with the trigger element: it updates
 * when the window is resized, when the scroll position changes, and when the
 * trigger element changes size or position.
 *
 * **NOTE:** The `autoUpdate` prop is deprecated and is now a no-op, as this is
 * always the case.
 */
export const AutoUpdate: StoryComponentType = {
    render: function Render() {
        const [position, setPosition] = React.useState<{
            x: number;
            y: number;
        } | null>(null);
        return (
            <View style={[styles.centered, styles.row, {position: "relative"}]}>
                <Button
                    onClick={() => {
                        setPosition({
                            x: Math.floor(Math.random() * 200),
                            y: Math.floor(Math.random() * 200),
                        });
                    }}
                >
                    Click to update trigger position (randomly)
                </Button>

                <Button
                    onClick={() => {
                        setPosition({
                            x: 0,
                            y: 0,
                        });
                    }}
                >
                    Click to update trigger position (fixed)
                </Button>
                <Tooltip
                    content="This is a tooltip that auto-updates its position when the trigger element changes."
                    opened={true}
                >
                    <View
                        style={[
                            position && {
                                position: "absolute",
                                insetBlockStart: position.y,
                                insetInlineStart: position.x,
                            },
                        ]}
                    >
                        Trigger element
                    </View>
                </Tooltip>
            </View>
        );
    },
    play: async ({canvasElement}) => {
        // Arrange
        const canvas = within(canvasElement.ownerDocument.body);

        // Get HTML elements
        const tooltip = await canvas.findByRole("tooltip");
        const initialLeft = tooltip.getBoundingClientRect().left;
        const initialTop = tooltip.getBoundingClientRect().top;

        // Act
        await userEvent.click(
            canvas.getByRole("button", {
                name: /fixed/,
            }),
        );

        // Assert
        // The tooltip should have updated its position. floating-ui detects
        // that the trigger moved asynchronously, so we wait for it.
        // NOTE: When the trigger moves before floating-ui first observes it
        // (as it does here, right after mounting), floating-ui retries after
        // 1s, so we wait longer than `waitFor`'s default timeout.
        await waitFor(
            async () => {
                const newTooltip = await canvas.findByRole("tooltip");
                const {left: newLeft, top: newTop} =
                    newTooltip.getBoundingClientRect();

                await expect(initialLeft).not.toEqual(newLeft);
                await expect(initialTop).not.toEqual(newTop);
            },
            {timeout: 3000},
        );
    },
};

/**
 * This story shows the behaviour of the tooltip when it is in the top corner
 */
export const InTopCorner = {
    parameters: {
        layout: "fullscreen",
        chromatic: {
            // Disabling snapshot since this is for testing purposes
            disableSnapshot: true,
        },
    },
    render: () => (
        <View
            style={{
                position: "absolute",
                insetBlockStart: 0,
                insetInlineStart: 0,
            }}
        >
            <Tooltip content="This is an example descriptor that's long with more content to see if it will display properly in different browsers">
                <PhosphorIcon
                    icon={info}
                    size="small"
                    aria-label="Info"
                    style={{
                        ":hover": {
                            backgroundColor:
                                semanticColor.status.critical.foreground,
                        },
                    }}
                />
            </Tooltip>
        </View>
    ),
};

/**
 * If the Tooltip is placed near the edge of the viewport, default spacing of
 * 12px is applied to provide spacing between the Tooltip and the viewport. This
 * spacing value can be overridden using the `viewportPadding` prop.
 */
export const InCorners = {
    parameters: {
        layout: "fullscreen",
        chromatic: {
            // Enable snapshot for corner alignment examples
            disableSnapshot: false,
        },
    },
    render: (args: PropsFor<typeof Tooltip>) => {
        const renderTooltip = () => {
            return (
                <Tooltip
                    {...args}
                    content="This is an example descriptor that's long with more content to see if it will display properly in different browsers"
                    opened={true}
                >
                    <Button>Open tooltip</Button>
                </Tooltip>
            );
        };
        return (
            <View
                style={{
                    height: "100vh",
                    width: "100vw",
                    justifyContent: "space-between",
                }}
            >
                <View
                    style={{
                        flexDirection: "row",
                        justifyContent: "space-between",
                    }}
                >
                    {renderTooltip()}
                    {renderTooltip()}
                </View>
                <View
                    style={{
                        flexDirection: "row",
                        justifyContent: "space-between",
                    }}
                >
                    {renderTooltip()}
                    {renderTooltip()}
                </View>
            </View>
        );
    },
};
