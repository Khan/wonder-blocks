/* eslint-disable max-lines */
import * as React from "react";
import {StyleSheet} from "aphrodite";
import planetIcon from "@phosphor-icons/core/regular/planet.svg";

import type {Meta, StoryObj} from "@storybook/react-vite";

import Button from "@khanacademy/wonder-blocks-button";
import {border, semanticColor, sizing} from "@khanacademy/wonder-blocks-tokens";
import {PropsFor, View} from "@khanacademy/wonder-blocks-core";
import {TextField} from "@khanacademy/wonder-blocks-form";
import {PhosphorIcon} from "@khanacademy/wonder-blocks-icon";
import {OnePaneDialog, ModalLauncher} from "@khanacademy/wonder-blocks-modal";
import {BodyText} from "@khanacademy/wonder-blocks-typography";
import {
    SingleSelect,
    OptionItem,
    SeparatorItem,
    CustomOpener,
} from "@khanacademy/wonder-blocks-dropdown";

import type {SingleSelectLabelsValues} from "@khanacademy/wonder-blocks-dropdown";
import packageConfig from "../../packages/wonder-blocks-dropdown/package.json";

import ComponentInfo from "../components/component-info";
import singleSelectArgtypes from "./single-select.argtypes";
import {IconMappings} from "../wonder-blocks-icon/phosphor-icon.argtypes";
import {
    allCountries,
    allProfilesWithPictures,
    currencies,
} from "./option-item-examples";

import {LabeledField} from "@khanacademy/wonder-blocks-labeled-field";
import {StatusBadge} from "@khanacademy/wonder-blocks-badge";

type StoryComponentType = StoryObj<typeof SingleSelect>;
type SingleSelectArgs = Partial<typeof SingleSelect>;

/**
 * The single select allows the selection of one item. Clients are responsible
 * for keeping track of the selected item in the select.
 *
 * The single select dropdown closes after the selection of an item. If the same
 * item is selected, there is no callback.
 *
 * **NOTE:** If there are more than 125 items, the component automatically uses
 * [react-window](https://github.com/bvaughn/react-window) to improve
 * performance when rendering these elements and is capable of handling many
 * hundreds of items without performance problems.
 *
 * Make sure to provide a label for the field. This can be done by either:
 * - (recommended) Using the **LabeledField** component to provide a label,
 * description, and/or error message for the field
 * - Using a `label` html tag with the `htmlFor` prop set to the unique id of
 * the field
 * - Using an `aria-label` attribute on the field
 * - Using an `aria-labelledby` attribute on the field
 *
 * ### Usage
 *
 * #### General usage
 *
 * ```tsx
 * import {OptionItem, SingleSelect} from "@khanacademy/wonder-blocks-dropdown";
 *
 * const [selectedValue, setSelectedValue] = React.useState("");
 *
 * <SingleSelect aria-label="Fruit" placeholder="Choose a fruit" onChange={setSelectedValue} selectedValue={selectedValue}>
 *     <OptionItem label="Pear" value="pear" />
 *     <OptionItem label="Mango" value="mango" />
 * </SingleSelect>
 * ```
 */
export default {
    title: "Packages / Dropdown / SingleSelect",
    component: SingleSelect as unknown as React.ComponentType<any>,
    subcomponents: {OptionItem, SeparatorItem},
    argTypes: {
        ...singleSelectArgtypes,
    },
    args: {
        error: false,
        isFilterable: true,
        opened: false,
        disabled: false,
        readOnly: false,
        "aria-label": "Fruit",
        placeholder: "Choose a fruit",
        selectedValue: "",
    },
    globals: {
        backgrounds: {
            value: "baseDefault",
        },
    },
    parameters: {
        backgrounds: {
            value: "baseSubtle",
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
} as Meta<typeof SingleSelect>;

const styles = StyleSheet.create({
    rowRight: {
        flexDirection: "row",
        justifyContent: "flex-end",
    },
    row: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
    },
    dropdown: {
        maxBlockSize: 200,
    },
    /**
     * Custom opener styles
     */
    customOpener: {
        display: "inline-flex",
        alignItems: "center",
        gap: sizing.size_080,
        height: sizing.size_400,
        paddingInline: sizing.size_160,
        border: `${border.width.thin} solid ${semanticColor.core.border.instructive.default}`,
        borderInlineStart: `${border.width.thick} solid ${semanticColor.core.border.instructive.default}`,
        borderRadius: border.radius.radius_040,
        color: semanticColor.core.foreground.instructive.default,
        background: semanticColor.core.background.base.default,
    },
    customOpenerHovered: {
        background: semanticColor.core.background.instructive.subtle,
    },
    customOpenerPressed: {
        background: semanticColor.core.background.instructive.default,
    },
    customOpenerDisabled: {
        color: semanticColor.core.foreground.neutral.subtle,
        borderColor: semanticColor.core.border.neutral.subtle,
        background: semanticColor.core.background.base.default,
        cursor: "not-allowed",
    },

    fullBleed: {
        width: "100%",
    },
    wrapper: {
        height: "500px",
        width: "600px",
    },
    labelsContainer: {
        flexDirection: "row",
        alignItems: "flex-start",
        gap: sizing.size_200,
    },
    // Wide enough to fit the opened dropdown menu, so the menu doesn't
    // overlap the select next to it.
    customLabelsSelect: {
        minInlineSize: 300,
        flexShrink: 0,
        alignItems: "flex-start",
    },
    centered: {
        alignItems: "center",
        justifyContent: "center",
        height: `calc(100vh - 16px)`,
    },
    scrollableArea: {
        height: "200vh",
    },
    // AutoFocus
    icon: {
        position: "absolute",
        insetInlineEnd: sizing.size_160,
    },
});

const items = [
    <OptionItem label="Banana" value="banana" key={0} />,
    <OptionItem label="Strawberry" value="strawberry" disabled key={1} />,
    <OptionItem label="Pear" value="pear" key={2} />,
    <OptionItem label="Orange" value="orange" key={3} />,
    <OptionItem label="Watermelon" value="watermelon" key={4} />,
    <OptionItem label="Apple" value="apple" key={5} />,
    <OptionItem label="Grape" value="grape" key={6} />,
    <OptionItem label="Lemon" value="lemon" key={7} />,
    <OptionItem label="Mango" value="mango" key={8} />,
];

const Template = (args: any) => {
    const [selectedValue, setSelectedValue] = React.useState(
        args.selectedValue,
    );
    const [opened, setOpened] = React.useState(args.opened);
    React.useEffect(() => {
        // Only update opened if the args.opened prop changes (using the
        // controls panel).
        setOpened(args.opened);
    }, [args.opened]);

    return (
        <SingleSelect
            {...args}
            aria-label={args["aria-label"]}
            onChange={setSelectedValue}
            selectedValue={selectedValue}
            opened={opened}
            onToggle={setOpened}
        >
            {items}
        </SingleSelect>
    );
};

export const Default: StoryComponentType = {
    render: Template,
};

/**
 * This example demonstrates how SingleSelect behaves with an initial value.
 * The screen reader will not announce the initial value on mount, but will
 * announce when the value changes through user interaction.
 */
export const WithInitialValue: StoryComponentType = {
    render: Template,
    args: {
        selectedValue: "banana",
    },
    parameters: {
        chromatic: {
            // Disabling because this is for manual testing purposes
            disableSnapshot: true,
        },
    },
};

/**
 * The field can be used with the LabeledField component to provide a label,
 * description, required indicator, and/or error message for the field.
 *
 * Using the field with the LabeledField component will ensure that the field
 * has the relevant accessibility attributes set.
 */
export const WithLabeledField: StoryComponentType = {
    render: function LabeledFieldStory(args) {
        const [value, setValue] = React.useState(args.selectedValue || "");
        const [errorMessage, setErrorMessage] = React.useState<
            string | null | undefined
        >();
        return (
            <LabeledField
                label="Label"
                field={
                    <SingleSelect
                        {...args}
                        selectedValue={value}
                        onChange={setValue}
                        onValidate={setErrorMessage}
                        required={true}
                    >
                        {optionItems}
                    </SingleSelect>
                }
                description="Description"
                errorMessage={errorMessage}
                contextLabel="required"
            />
        );
    },
    parameters: {
        chromatic: {
            // Disabling because this is for documentation purposes and is
            // covered by the LabeledField stories
            disableSnapshot: true,
        },
    },
};

/**
 * Controlled SingleSelect
 */
const ControlledOpenedWrapper = (args: any) => {
    const [selectedValue, setSelectedValue] = React.useState("pear");
    const [opened, setOpened] = React.useState(args.opened);
    React.useEffect(() => {
        // Only update opened if the args.opened prop changes (using the
        // controls panel).
        setOpened(args.opened);
    }, [args.opened]);

    return (
        <View style={styles.wrapper}>
            <SingleSelect
                {...args}
                onChange={setSelectedValue}
                selectedValue={selectedValue}
                opened={opened}
                onToggle={setOpened}
            >
                {items}
            </SingleSelect>
        </View>
    );
};

/**
 * Sometimes you'll want to trigger a dropdown programmatically. This can be
 * done by setting a value to the `opened` prop (`true` or `false`). In this
 * situation the `SingleSelect` is a controlled component. The parent is
 * responsible for managing the opening/closing of the dropdown when using this
 * prop.
 *
 * This means that you'll also have to update `opened` to the value triggered by
 * the `onToggle` prop.
 */
export const ControlledOpened: StoryComponentType = {
    render: (args) => <ControlledOpenedWrapper {...args} />,
    args: {
        opened: true,
    } as SingleSelectArgs,
    name: "Controlled (opened)",
    parameters: {
        // Added to ensure that the dropdown menu is positioned by Floating.
        chromatic: {delay: 500},
    },
};

/**
 * The dropdown menu stays anchored to the opener when the opener moves, e.g.
 * when content is added above it after the menu is opened (a layout shift).
 *
 * In this example, the content above the opener grows and shrinks every two
 * seconds while the menu is open, and the menu follows the opener.
 */
export const OpenerMoves: StoryComponentType = {
    name: "When the opener moves",
    render: function Render(args) {
        const [selectedValue, setSelectedValue] = React.useState("pear");
        const [opened, setOpened] = React.useState(true);
        const [expanded, setExpanded] = React.useState(false);

        React.useEffect(() => {
            if (!opened) {
                return;
            }

            const intervalId = window.setInterval(() => {
                setExpanded((expanded) => !expanded);
            }, 2000);

            return () => window.clearInterval(intervalId);
        }, [opened]);

        return (
            <View>
                <View
                    style={{
                        blockSize: expanded ? sizing.size_960 : sizing.size_0,
                    }}
                />
                <SingleSelect
                    {...args}
                    aria-label="Fruit"
                    placeholder="Choose a fruit"
                    onChange={setSelectedValue}
                    selectedValue={selectedValue}
                    opened={opened}
                    onToggle={setOpened}
                >
                    {items}
                </SingleSelect>
            </View>
        );
    },
    parameters: {
        chromatic: {
            // Disabling because the opener moves over time, which would make
            // the snapshots flaky.
            disableSnapshot: true,
        },
    },
};

/**
 * If the label for the opener or the OptionItem(s) is longer than its bounding
 * box, it will be truncated with an ellipsis at the end.
 */
export const LongOptionLabels: StoryComponentType = {
    render: function Render() {
        const [selectedValue, setSelectedValue] = React.useState("");
        const [opened, setOpened] = React.useState(false);

        const smallWidthStyle = {width: 200};

        return (
            <SingleSelect
                aria-label="Fruit"
                onChange={setSelectedValue}
                selectedValue={selectedValue}
                opened={opened}
                onToggle={setOpened}
                placeholder="Fruit placeholder is also long"
                style={smallWidthStyle}
            >
                <OptionItem
                    label="Bananas are the most amazing fruit I've ever had in my entire life."
                    value="banana"
                    key={0}
                    style={smallWidthStyle}
                />
                <OptionItem
                    label="Strawberries are the most amazing fruit I've ever had in my entire life."
                    value="strawberry"
                    disabled
                    key={1}
                    style={smallWidthStyle}
                />
                <OptionItem
                    label="Pears are the most amazing fruit I've ever had in my entire life."
                    value="pear"
                    key={2}
                    style={smallWidthStyle}
                />
                <OptionItem
                    label="Oranges are the most amazing fruit I've ever had in my entire life."
                    value="orange"
                    key={3}
                    style={smallWidthStyle}
                />
                <OptionItem
                    label="Watermelons are the most amazing fruit I've ever had in my entire life."
                    value="watermelon"
                    key={4}
                    style={smallWidthStyle}
                />
                <OptionItem
                    label="Apples are the most amazing fruit I've ever had in my entire life."
                    value="apple"
                    key={5}
                    style={smallWidthStyle}
                />
                <OptionItem
                    label="Grapes are the most amazing fruit I've ever had in my entire life."
                    value="grape"
                    key={6}
                    style={smallWidthStyle}
                />
                <OptionItem
                    label="Lemons are the most amazing fruit I've ever had in my entire life."
                    value="lemon"
                    key={7}
                    style={smallWidthStyle}
                />
                <OptionItem
                    label="Mangos are the most amazing fruit I've ever had in my entire life."
                    value="mango"
                    key={8}
                    style={smallWidthStyle}
                />
            </SingleSelect>
        );
    },
};

/**
 * `SingleSelect` can be disabled by passing `disabled={true}`. This can be
 * useful when you want to disable a control temporarily. It is also disabled
 * when:
 * - there are no items
 * - there are items and they are all disabled
 *
 * Note: The `disabled` prop sets the `aria-disabled` attribute to `true`
 * instead of setting the `disabled` attribute. This is so that the component
 * remains focusable while communicating to screen readers that it is disabled.
 */
export const Disabled: StoryComponentType = {
    render: () => (
        <View style={{gap: sizing.size_320}}>
            <LabeledField
                label="Disabled prop is set to true"
                field={
                    <SingleSelect
                        placeholder="Choose a fruit"
                        onChange={() => {}}
                        selectedValue=""
                        disabled={true}
                    >
                        {items}
                    </SingleSelect>
                }
            />
            <LabeledField
                label="No items"
                field={
                    <SingleSelect
                        placeholder="Choose a fruit"
                        onChange={() => {}}
                    />
                }
            />
            <LabeledField
                label="All items are disabled"
                field={
                    <SingleSelect
                        placeholder="Choose a fruit"
                        onChange={() => {}}
                    >
                        <OptionItem label="Apple" value="1" disabled={true} />
                        <OptionItem label="Orange" value="2" disabled={true} />
                    </SingleSelect>
                }
            />
        </View>
    ),
};

/**
 * A SingleSelect can be set to read-only by passing `readOnly` to `true`.
 * When `true`, read-only styling is applied and the aria-disabled attribute is
 * set to "true". A user won't be able to open the dropdown or change the
 * selected value.
 *
 * We recommend using the SingleSelect with `LabeledField`. The
 * `readOnlyMessage` prop in `LabeledField` can be set so that users know why
 * the field is marked as read only.
 *
 * Note: We set `aria-disabled` instead of `aria-readonly` due to low
 * browser + screen reader support for `aria-readonly`.
 */
export const ReadOnly: StoryComponentType = {
    render: function ReadOnlyStory(args) {
        const [selectedValue, setSelectedValue] = React.useState(
            items[0].props.value,
        );
        return (
            <LabeledField
                label="Example Label"
                field={
                    <SingleSelect
                        {...args}
                        placeholder="Choose a fruit"
                        readOnly={true}
                        onChange={setSelectedValue}
                        selectedValue={selectedValue}
                    >
                        {items}
                    </SingleSelect>
                }
                readOnlyMessage="Message about why it is read only"
            />
        );
    },
    parameters: {
        chromatic: {
            // Disabling because this is covered in testing snapshots story
            disableSnapshot: true,
        },
    },
};

const ControlledSingleSelect = (
    storyArgs: PropsFor<typeof SingleSelect> & {label?: string},
) => {
    const {label, ...args} = storyArgs;
    const [opened, setOpened] = React.useState(false);
    const [selectedValue, setSelectedValue] = React.useState(
        args.selectedValue,
    );
    const [errorMessage, setErrorMessage] = React.useState<
        null | string | void
    >(null);
    return (
        <LabeledField
            label={label || "SingleSelect"}
            errorMessage={
                errorMessage || (args.error && "Error from error prop")
            }
            field={
                <SingleSelect
                    {...args}
                    opened={opened}
                    onToggle={setOpened}
                    selectedValue={selectedValue}
                    onChange={setSelectedValue}
                    placeholder="Choose a fruit"
                    validate={(value) => {
                        if (value === "lemon") {
                            return "Pick another option!";
                        }
                    }}
                    onValidate={setErrorMessage}
                >
                    {items}
                </SingleSelect>
            }
        />
    );
};

/**
 * If the `error` prop is set to true, the field will have error styling and
 * `aria-invalid` set to `true`.
 *
 * This is useful for scenarios where we want to show an error on a
 * specific field after a form is submitted (server validation).
 *
 * Note: The `required` and `validate` props can also put the field in an
 * error state.
 */
export const Error: StoryComponentType = {
    render: ControlledSingleSelect,
    args: {
        error: true,
    },
    parameters: {
        chromatic: {
            // Disabling because this is covered by variants story
            disableSnapshot: true,
        },
    },
};

/**
 * A required field will have error styling and aria-invalid set to true if the
 * select is left blank.
 *
 * When `required` is set to `true`, validation is triggered:
 * - When a user tabs away from the select (opener's onBlur event)
 * - When a user closes the dropdown without selecting a value
 * (either by pressing escape, clicking away, or clicking on the opener).
 *
 * Validation errors are cleared when a valid value is selected. The component
 * will set aria-invalid to "false" and call the onValidate prop with null.
 *
 */
export const Required: StoryComponentType = {
    render: ControlledSingleSelect,
    args: {
        required: "Custom required error message",
    },
    parameters: {
        chromatic: {
            // Disabling because this doesn't test anything visual.
            disableSnapshot: true,
        },
    },
};

/**
 * If a selected value fails validation, the field will have error styling.
 *
 * This is useful for scenarios where we want to show errors while a
 * user is filling out a form (client validation).
 *
 * Note that we will internally set the correct `aria-invalid` attribute to the
 * field:
 * - aria-invalid="true" if there is an error.
 * - aria-invalid="false" if there is no error.
 *
 * Validation is triggered:
 * - On mount if the `value` prop is not empty and it is not required
 * - When an option is selected
 *
 * Validation errors are cleared when a valid value is selected. The component
 * will set aria-invalid to "false" and call the onValidate prop with null.
 */
export const ErrorFromValidation: StoryComponentType = {
    render: (args: PropsFor<typeof SingleSelect>) => {
        return (
            <View style={{gap: sizing.size_240}}>
                <ControlledSingleSelect
                    {...args}
                    label="Validation example (try picking lemon to trigger an error)"
                    validate={(value) => {
                        if (value === "lemon") {
                            return "Pick another option!";
                        }
                    }}
                >
                    {items}
                </ControlledSingleSelect>
                <ControlledSingleSelect
                    {...args}
                    label="Validation example (on mount)"
                    validate={(value) => {
                        if (value === "lemon") {
                            return "Pick another option!";
                        }
                    }}
                    selectedValue="lemon"
                >
                    {items}
                </ControlledSingleSelect>
            </View>
        );
    },
};

/**
 * This story has two selects nested inline within text.
 */
export const TwoWithText: StoryComponentType = {
    render: function Render(args: any) {
        const [selectedValue, setSelectedValue] = React.useState(
            args.selectedValue,
        );
        const [secondSelectedValue, setSecondSelectedValue] = React.useState(
            args.selectedValue,
        );
        const [opened, setOpened] = React.useState(args.opened);
        const [secondOpened, setSecondOpened] = React.useState(args.opened);
        React.useEffect(() => {
            // Only update opened if the args.opened prop changes (using the
            // controls panel).
            setOpened(args.opened);
        }, [args.opened]);

        return (
            <div>
                Here is some text to nest the dropdown
                <SingleSelect
                    {...args}
                    onChange={setSelectedValue}
                    selectedValue={selectedValue}
                    opened={opened}
                    onToggle={setOpened}
                    style={{display: "inline-block"}}
                >
                    {[...items, <OptionItem label="" value="" key={9} />]}
                </SingleSelect>
                . And here is more text to compare!
                <SingleSelect
                    {...args}
                    onChange={setSecondSelectedValue}
                    selectedValue={secondSelectedValue}
                    opened={secondOpened}
                    onToggle={setSecondOpened}
                    style={{display: "inline-block"}}
                >
                    {[...items, <OptionItem label="" value="" key={9} />]}
                </SingleSelect>
            </div>
        );
    },
};

const optionItems = allCountries.map(([code, translatedName]) => (
    <OptionItem key={code} value={code} label={translatedName} />
));

type Props = {
    enableTypeAhead?: boolean;
    selectedValue?: string | null | undefined;
    opened?: boolean;
};

const VirtualizedSingleSelect = function (props: Props): React.ReactElement {
    const [selectedValue, setSelectedValue] = React.useState(
        props.selectedValue,
    );
    const [opened, setOpened] = React.useState(props.opened || false);

    return (
        <View style={styles.wrapper}>
            <SingleSelect
                aria-label="Country"
                onChange={setSelectedValue}
                isFilterable={true}
                opened={opened}
                onToggle={setOpened}
                placeholder="Select a country"
                selectedValue={selectedValue}
                dropdownStyle={styles.fullBleed}
                style={styles.fullBleed}
                enableTypeAhead={props.enableTypeAhead}
            >
                {optionItems}
            </SingleSelect>
        </View>
    );
};

/**
 * When there are many options, you could use a search filter in the
 * SingleSelect. The search filter will be performed toward the labels of the
 * option items. Note that this example shows how we can add custom styles to
 * the dropdown as well.
 */
export const VirtualizedFilterableWithoutEnableTypeAhead: StoryComponentType = {
    name: "Virtualized (isFilterable:true, enableTypeAhead:false)",
    render: () => (
        <VirtualizedSingleSelect enableTypeAhead={false} selectedValue={"ZW"} />
    ),
    parameters: {
        chromatic: {
            // we don't need screenshots because this story only tests behavior.
            disableSnapshot: true,
        },
    },
};

/**
 * When there are many options, you could use a search filter in the
 * SingleSelect. The search filter will be performed toward the labels of the
 * option items. The enableTypeAhead will focus on the first dropdown item
 * whose label starts with the search filter.
 * Note that this example shows how we can add custom styles to the dropdown
 * as well.
 */
export const VirtualizedFilterable: StoryComponentType = {
    name: "Virtualized (isFilterable:true, enableTypeAhead:true)",
    render: () => <VirtualizedSingleSelect enableTypeAhead={true} />,
    parameters: {
        chromatic: {
            // we don't need screenshots because this story only tests behavior.
            disableSnapshot: true,
        },
    },
};

/**
 * This example shows how to use the `opened` prop to open the dropdown.
 */
export const VirtualizedOpened: StoryComponentType = {
    render: () => <VirtualizedSingleSelect opened={true} />,
    name: "Virtualized (opened)",
};

/**
 * This example shows how the focus is set to the search field if there's no
 * current selection.
 */
export const VirtualizedOpenedNoSelection: StoryComponentType = {
    render: () => (
        <VirtualizedSingleSelect opened={true} selectedValue={null} />
    ),
    name: "Virtualized (opened, no selection)",
};

/**
 * Sometimes we want to include Dropdowns inside a Modal, and these controls can
 * be accessed only by scrolling down. This example help us to demonstrate that
 * `SingleSelect` components can correctly be displayed within the visible
 * scrolling area.
 */
export const DropdownInModal: StoryComponentType = {
    name: "Dropdown in a modal",
    render: function Render() {
        const [value, setValue] = React.useState<any>(null);
        const [opened, setOpened] = React.useState(true);

        const modalContent = (
            <View style={styles.scrollableArea}>
                <View style={{gap: sizing.size_240}}>
                    <BodyText>
                        Sometimes we want to include Dropdowns inside a Modal,
                        and these controls can be accessed only by scrolling
                        down. This example help us to demonstrate that
                        SingleSelect components can correctly be displayed
                        within the visible scrolling area.
                    </BodyText>
                    <SingleSelect
                        onChange={(selected) => setValue(selected)}
                        isFilterable={true}
                        opened={opened}
                        onToggle={(opened) => setOpened(opened)}
                        placeholder="Select a country"
                        selectedValue={value}
                    >
                        {optionItems}
                    </SingleSelect>
                </View>
            </View>
        );

        const modal = (
            <OnePaneDialog title="Dropdown in a Modal" content={modalContent} />
        );

        return (
            <View style={styles.centered}>
                <ModalLauncher modal={modal}>
                    {({openModal}) => (
                        <Button onClick={openModal}>Click here!</Button>
                    )}
                </ModalLauncher>
            </View>
        );
    },
    parameters: {
        chromatic: {
            // We don't need screenshots because this story can be tested after
            // the modal is opened.
            disableSnapshot: true,
        },
    },
};

/**
 * When you need a fully custom-styled opener, use `CustomOpener`. It provides
 * a blank-slate `<button>` with the WB focus ring baked in and correct ref
 * forwarding for the dropdown's focus management wiring.
 *
 * The `opener` render prop receives `hovered`, `focused`, `pressed`, `text`,
 * and `opened` values that can be passed to child content for conditional
 * styling. Focus ring styles are handled automatically by `CustomOpener` via
 * CSS — you do not need to apply `focusStyles` yourself.
 *
 * **Note:** Pass `testId` directly to `CustomOpener` for e2e test targeting.
 *
 * **Accessibility:** When a custom opener is used, `aria-expanded`,
 * `aria-haspopup`, and `aria-controls` are added automatically.
 */
export const WithCustomOpener: StoryComponentType = {
    render: function Render(args) {
        const [selectedValue, setSelectedValue] = React.useState(
            args.selectedValue ?? "",
        );
        return (
            <SingleSelect
                {...args}
                selectedValue={selectedValue}
                onChange={setSelectedValue}
                opener={({hovered, pressed, text}) => (
                    <CustomOpener
                        testId="single-select-custom-opener"
                        styles={{
                            root: [
                                styles.customOpener,
                                hovered && styles.customOpenerHovered,
                                pressed && styles.customOpenerPressed,
                                args.disabled && styles.customOpenerDisabled,
                            ],
                        }}
                    >
                        <PhosphorIcon
                            icon={IconMappings.plusCircle}
                            size="small"
                        />
                        <BodyText tag="span" weight="bold">
                            {text}
                        </BodyText>
                    </CustomOpener>
                )}
            >
                {items}
            </SingleSelect>
        );
    },
    args: {
        selectedValue: "",
        disabled: false,
    } as SingleSelectArgs,
    name: "With custom opener",
};

/**
 * When in the right-to-left direction, the single select is mirrored.
 */
export const RightToLeft: StoryComponentType = {
    ...ControlledOpened,
    name: "Right to Left",
    globals: {
        direction: "rtl",
    },
};

/**
 * Custom labels
 */
const customLabelsItems = [
    <OptionItem label="Banana" value="banana" key={0} />,
    <OptionItem label="Strawberry" value="strawberry" disabled key={1} />,
    <OptionItem label="Pear" value="pear" key={2} />,
    <OptionItem label="Orange" value="orange" key={3} />,
    <OptionItem label="Watermelon" value="watermelon" key={4} />,
    <OptionItem label="Apple" value="apple" key={5} />,
    <OptionItem label="Grape" value="grape" key={6} />,
    <OptionItem label="Lemon" value="lemon" key={7} />,
    <OptionItem label="Mango" value="mango" key={8} />,
];

/**
 * The labels used inside `SingleSelect` (e.g. the search placeholder and the
 * clear search button) are built-in, and are translated using the strings
 * provided by `WonderBlocksConfigProvider`.
 *
 * This example illustrates how you can override them by passing custom labels
 * to the `SingleSelect` component using the `labels` prop. The first dropdown
 * uses the built-in labels, and the second one uses custom labels.
 */
export const CustomLabels: StoryComponentType = {
    render: function Render() {
        const [defaultValue, setDefaultValue] = React.useState<any>(null);
        const [defaultOpened, setDefaultOpened] = React.useState(true);
        const [value, setValue] = React.useState<any>(null);
        const [opened, setOpened] = React.useState(true);

        const customLabels: SingleSelectLabelsValues = {
            clearSearch: "Custom clear search",
            filter: "Custom filter",
            noResults: "Custom no results",
            someResults: (numResults: number) => `Custom ${numResults} results`,
        };

        return (
            <View style={[styles.wrapper, styles.labelsContainer]}>
                <View style={styles.customLabelsSelect}>
                    <SingleSelect
                        aria-label="Fruit"
                        isFilterable={true}
                        onChange={setDefaultValue}
                        selectedValue={defaultValue}
                        opened={defaultOpened}
                        onToggle={setDefaultOpened}
                        placeholder="Select a fruit"
                    >
                        {customLabelsItems}
                    </SingleSelect>
                </View>
                <View style={styles.customLabelsSelect}>
                    <SingleSelect
                        aria-label="Fruit with custom labels"
                        isFilterable={true}
                        onChange={setValue}
                        selectedValue={value}
                        labels={customLabels}
                        opened={opened}
                        onToggle={setOpened}
                        placeholder="Select a fruit"
                    >
                        {customLabelsItems}
                    </SingleSelect>
                </View>
            </View>
        );
    },
};

/**
 * Auto focus disabled
 */
const timeSlots = [
    "12:00 AM",
    "2:00 AM",
    "4:00 AM",
    "6:00 AM",
    "8:00 AM",
    "10:00 AM",
    "12:00 PM",
    "2:00 PM",
    "4:00 PM",
    "6:00 PM",
    "8:00 PM",
    "10:00 PM",
    "11:59 PM",
];

const timeSlotOptions = timeSlots.map((timeSlot, index) => (
    <OptionItem label={timeSlot} value={timeSlot} key={index} />
));

/**
 * This example illustrates how you can disable the auto focus of the
 * `SingleSelect` component. Note that for this example, we are using a
 * `TextField` component as a custom opener to ilustrate how the focus remains
 * on the opener.
 *
 * **Note:** We also disabled the `enableTypeAhead` prop to be able to use the
 * textbox properly.
 */
export const AutoFocusDisabled: StoryComponentType = {
    render: function Render() {
        const textFieldRef = React.useRef(null);
        const [value, setValue] = React.useState<any>(null);
        const [opened, setOpened] = React.useState(false);

        return (
            <View style={styles.wrapper}>
                <SingleSelect
                    autoFocus={false}
                    enableTypeAhead={false}
                    onChange={setValue}
                    selectedValue={value}
                    opened={opened}
                    onToggle={setOpened}
                    placeholder="Choose a time"
                    opener={({focused, hovered, pressed, text}) => (
                        <View style={styles.row}>
                            <TextField
                                placeholder="Choose a time"
                                id="single-select-opener"
                                onChange={setValue}
                                value={value ?? ""}
                                ref={textFieldRef}
                                autoComplete="off"
                                style={styles.fullBleed}
                            />
                            <PhosphorIcon
                                color={semanticColor.status.notice.foreground}
                                icon={IconMappings.clockBold}
                                size="small"
                                style={styles.icon}
                            />
                        </View>
                    )}
                >
                    {timeSlotOptions}
                </SingleSelect>
            </View>
        );
    },
    parameters: {
        chromatic: {
            // we don't need screenshots because this story only tests focus +
            // keyboard behavior.
            disableSnapshot: true,
        },
    },
};

/**
 * Custom option items
 */

/**
 * This example illustrates how you can use the `OptionItem` component to
 * display a list with custom option items. Note that in this example, we are
 * using `leftAccessory` to display a custom icon for each option item,
 * `subtitle1` to optionally display a pill and `subtitle2` to display the
 * email.
 *
 * **Note:** As these are custom option items, we strongly recommend to pass the
 * `labelAsText` prop to display a summarized label in the menu.
 */
export const CustomOptionItems: StoryComponentType = {
    render: function Render() {
        const [opened, setOpened] = React.useState(true);
        const [selectedValue, setSelectedValue] = React.useState("");

        const handleChange = (selectedValue: string) => {
            setSelectedValue(selectedValue);
        };

        const handleToggle = (opened: boolean) => {
            setOpened(opened);
        };

        return (
            <View style={styles.wrapper}>
                <SingleSelect
                    aria-label="Profile"
                    placeholder="Select a profile"
                    onChange={handleChange}
                    selectedValue={selectedValue}
                    onToggle={handleToggle}
                    opened={opened}
                >
                    {allProfilesWithPictures.map((user, index) => (
                        <OptionItem
                            key={user.id}
                            value={user.id}
                            horizontalRule="full-width"
                            label={user.name}
                            leftAccessory={user.picture}
                            subtitle1={
                                index === 1 ? (
                                    <StatusBadge label="New" kind="info" />
                                ) : undefined
                            }
                            subtitle2={user.email}
                        />
                    ))}
                </SingleSelect>
            </View>
        );
    },
};

/**
 * This example illustrates how a JSX Element can appear as the label if
 * `labelAsText` is undefined. Note that in this example, we define `labelAsText`
 * on the OptionItems to ensure that filtering works correctly.
 */
export const CustomOptionItemWithNodeLabel: StoryComponentType = {
    render: function Render() {
        const [opened, setOpened] = React.useState(true);
        const [selectedValue, setSelectedValue] = React.useState("");

        const handleChange = (selectedValue: string) => {
            setSelectedValue(selectedValue);
        };

        const handleToggle = (opened: boolean) => {
            setOpened(opened);
        };

        return (
            <View style={styles.wrapper}>
                <SingleSelect
                    aria-label="Currency"
                    placeholder="Select your currency"
                    onChange={handleChange}
                    selectedValue={selectedValue}
                    onToggle={handleToggle}
                    opened={opened}
                    showOpenerLabelAsText={false}
                    isFilterable={true}
                >
                    {currencies.map((currency, index) => (
                        <OptionItem
                            key={index}
                            value={String(index)}
                            horizontalRule="full-width"
                            label={
                                <span>
                                    <PhosphorIcon
                                        icon={currency.icon}
                                        size={"small"}
                                    />
                                    {currency.name}
                                </span>
                            }
                            labelAsText={currency.name}
                        />
                    ))}
                </SingleSelect>
            </View>
        );
    },
};

/**
 * This example illustrates how you can use the `OptionItem` component to
 * display a virtualized list with custom option items. Note that in this
 * example, we are using `leftAccessory` to display a custom icon for each
 * option item.
 *
 * **Note:** The virtualized version doesn't support custom option items with
 * multiple lines at the moment. This is a known issue and we are working on
 * fixing it.
 */
export const CustomOptionItemsVirtualized: StoryComponentType = {
    name: "Custom option items (virtualized)",
    render: function Render() {
        const [opened, setOpened] = React.useState(true);
        const [selectedValue, setSelectedValue] = React.useState(
            allCountries[0][0],
        );

        const handleToggle = (opened: boolean) => {
            setOpened(opened);
        };

        const handleChange = (selectedValue: string) => {
            setSelectedValue(selectedValue);
        };

        return (
            <SingleSelect
                aria-label="Country"
                placeholder="Select a country"
                isFilterable={true}
                onChange={handleChange}
                selectedValue={selectedValue}
                onToggle={handleToggle}
                opened={opened}
            >
                {allCountries.map(([code, translatedName]) => (
                    <OptionItem
                        key={code}
                        value={code}
                        label={translatedName}
                        leftAccessory={
                            <PhosphorIcon
                                icon={planetIcon}
                                role="img"
                                size="medium"
                                aria-hidden={true}
                            />
                        }
                    />
                ))}
            </SingleSelect>
        );
    },
    decorators: [
        (Story): React.ReactElement<React.ComponentProps<typeof View>> => (
            <View style={styles.wrapper}>{Story()}</View>
        ),
    ],
};
