/* eslint-disable max-lines */
import * as React from "react";
import {StyleSheet} from "aphrodite";

import type {Meta, StoryObj} from "@storybook/react-vite";
import {PropsFor, View} from "@khanacademy/wonder-blocks-core";
import Button from "@khanacademy/wonder-blocks-button";
import {PhosphorIcon} from "@khanacademy/wonder-blocks-icon";
import {Checkbox} from "@khanacademy/wonder-blocks-form";
import {OnePaneDialog, ModalLauncher} from "@khanacademy/wonder-blocks-modal";
import {border, semanticColor, sizing} from "@khanacademy/wonder-blocks-tokens";
import {
    MultiSelect,
    OptionItem,
    CustomOpener,
} from "@khanacademy/wonder-blocks-dropdown";
import {BodyText} from "@khanacademy/wonder-blocks-typography";
import type {LabelsValues} from "@khanacademy/wonder-blocks-dropdown";

import ComponentInfo from "../components/component-info";
import packageConfig from "../../packages/wonder-blocks-dropdown/package.json";
import multiSelectArgtypes from "./multi-select.argtypes";
import {
    allCountries,
    allProfilesWithPictures,
    locales,
    chatIcon,
} from "./option-item-examples";

import {LabeledField} from "@khanacademy/wonder-blocks-labeled-field";
import {StatusBadge} from "@khanacademy/wonder-blocks-badge";
import {IconMappings} from "../wonder-blocks-icon/phosphor-icon.argtypes";

type StoryComponentType = StoryObj<typeof MultiSelect>;

type MultiSelectArgs = Partial<typeof MultiSelect>;

/**
 * A dropdown that consists of multiple selection items. This select allows
 * multiple options to be selected. Clients are responsible for keeping track of
 * the selected items.
 *
 * The multi select stays open until closed by the user. The onChange callback
 * happens every time there is a change in the selection of the items.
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
 * ```tsx
 * import {OptionItem, MultiSelect} from "@khanacademy/wonder-blocks-dropdown";
 *
 * <MultiSelect aria-label="Fruits" onChange={setSelectedValues} selectedValues={selectedValues}>
 *  <OptionItem value="pear">Pear</OptionItem>
 *  <OptionItem value="mango">Mango</OptionItem>
 * </MultiSelect>
 * ```
 */
export default {
    title: "Packages / Dropdown / MultiSelect",
    component: MultiSelect as unknown as React.ComponentType<any>,
    argTypes: multiSelectArgtypes,
    args: {
        isFilterable: false,
        error: false,
        opened: false,
        disabled: false,
        readOnly: false,
        shortcuts: false,
        implicitAllEnabled: false,
        id: "",
        testId: "",
        "aria-label": "Planets",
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
            ) as any,
        },
    },
} as Meta<typeof MultiSelect>;

const styles = StyleSheet.create({
    setWidth: {
        minInlineSize: 170,
        width: "100%",
    },
    twoSelectsContainer: {
        flexDirection: "row",
        gap: sizing.size_080,
        alignItems: "flex-start",
    },
    // Wide enough to fit the opened dropdown menu, so the menu doesn't
    // overlap the select next to it.
    customLabelsSelect: {
        minInlineSize: 300,
        flexShrink: 0,
        alignItems: "flex-start",
    },
    fullWidth: {
        inlineSize: "100%",
    },
    customDropdown: {
        maxBlockSize: 200,
    },
    wrapper: {
        height: "600px",
        width: "600px",
    },
    gap: {
        gap: sizing.size_010,
    },
    centered: {
        alignItems: "center",
        justifyContent: "center",
    },
    scrolledWrapper: {
        height: 200,
        overflow: "auto",
        border: `1px solid ${semanticColor.core.border.neutral.subtle}`,
        borderRadius: border.radius.radius_040,
        margin: sizing.size_080,
        padding: sizing.size_160,
    },
    scrollableArea: {
        height: "200vh",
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
});

const items = [
    <OptionItem label="Mercury" value="mercury" key={1} />,
    <OptionItem label="Venus" value="venus" key={2} />,
    <OptionItem label="Earth" value="earth" disabled key={3} />,
    <OptionItem label="Mars" value="mars" key={4} />,
    <OptionItem label="Jupiter" value="jupiter" key={5} />,
    <OptionItem label="Saturn" value="saturn" key={6} />,
    <OptionItem label="Neptune" value="neptune" key={7} />,
    <OptionItem label="Uranus" value="uranus" key={8} />,
];

const Template = (args: any) => {
    const [selectedValues, setSelectedValues] = React.useState(
        args.selectedValues,
    );
    const [opened, setOpened] = React.useState(args.opened);
    React.useEffect(() => {
        // Only update opened if the args.opened prop changes (using the
        // controls panel).
        setOpened(args.opened);
    }, [args.opened]);

    return (
        <MultiSelect
            {...args}
            aria-label={args["aria-label"]}
            onChange={setSelectedValues}
            selectedValues={selectedValues}
            opened={opened}
            onToggle={setOpened}
        >
            {items}
        </MultiSelect>
    );
};

export const Default: StoryComponentType = {
    render: Template,
    parameters: {
        chromatic: {
            // We don't need screenshots b/c the dropdown is initially closed.
            disableSnapshot: true,
        },
    },
};

const studentData = [
    {kaid: "kaid_1", coachNickname: "Alice Smith"},
    {kaid: "kaid_2", coachNickname: "Bob Jones"},
    {kaid: "kaid_3", coachNickname: "Carol Wilson"},
    {kaid: "kaid_4", coachNickname: "David Brown"},
    {kaid: "kaid_5", coachNickname: "Eve Taylor"},
];

const studentLabels: LabelsValues = {
    clearSearch: "Clear search",
    filter: "Search",
    noResults: "None found",
    selectAllLabel: (count) =>
        count === 1 ? "Select 1 student" : `Select all ${count} students`,
    selectNoneLabel: "Clear selection",
    noneSelected: "No students",
    someSelected: (numSelected) =>
        numSelected === 1 ? "1 student" : `${numSelected} students`,
    allSelected: "All students",
};

/**
 * This example demonstrates a StudentMultiSelect with all students initially selected.
 * The screen reader will not announce the initial values on mount, but will
 * announce when values change through user interaction.
 */
export const StudentMultiSelect: StoryComponentType = {
    render: function Render() {
        const [selectedValues, setSelectedValues] = React.useState(
            studentData.map((student) => student.kaid),
        );
        const [opened, setOpened] = React.useState(false);

        return (
            <MultiSelect
                aria-label="Students"
                id="students-multiselect"
                onChange={setSelectedValues}
                selectedValues={selectedValues}
                shortcuts={true}
                isFilterable={true}
                labels={studentLabels}
                opened={opened}
                onToggle={setOpened}
            >
                {studentData.map((student) => (
                    <OptionItem
                        key={student.kaid}
                        label={student.coachNickname}
                        value={student.kaid}
                    />
                ))}
            </MultiSelect>
        );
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
        const [value, setValue] = React.useState(args.selectedValues || []);
        const [errorMessage, setErrorMessage] = React.useState<
            string | null | undefined
        >();
        return (
            <LabeledField
                label="Label"
                field={
                    <MultiSelect
                        {...args}
                        selectedValues={value}
                        onChange={setValue}
                        onValidate={setErrorMessage}
                        required={true}
                    >
                        {optionItems}
                    </MultiSelect>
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

const ControlledWrapper = (args: any) => {
    const [selectedValues, setSelectedValues] = React.useState<Array<string>>(
        [],
    );
    const [opened, setOpened] = React.useState(Boolean(args.opened));
    React.useEffect(() => {
        // Only update opened if the args.opened prop changes (using the
        // controls panel).
        setOpened(Boolean(args.opened));
    }, [args.opened]);

    return (
        <View style={[styles.wrapper, styles.gap]}>
            <Checkbox label="Open" onChange={setOpened} checked={opened} />
            <MultiSelect
                {...args}
                onChange={setSelectedValues}
                selectedValues={selectedValues}
                opened={opened}
                onToggle={setOpened}
            >
                {items}
            </MultiSelect>
        </View>
    );
};

/**
 * Sometimes you'll want to trigger a dropdown programmatically. This can be
 * done by `MultiSelect` is a controlled component. The parent is responsible
 * for managing the opening/closing of the dropdown when using this prop.
 *
 * This means that you'll also have to update `opened` to the value triggered by
 * the `onToggle` prop.
 */
export const ControlledOpened: StoryComponentType = {
    name: "Controlled (opened)",
    render: (args) => <ControlledWrapper {...args} />,
    args: {
        opened: true,
    } as MultiSelectArgs,
    parameters: {
        // Added to ensure that the dropdown menu is rendered using PopperJS.
        chromatic: {delay: 500},
    },
};

// Custom MultiSelect labels
const dropdownLabels: Partial<LabelsValues> = {
    noneSelected: "Solar system",
    someSelected: (numSelectedValues: number) => `${numSelectedValues} planets`,
};

/**
 * Sometimes, we may want to customize the dropdown style (for example, to limit
 * the height of the list). For this purpose, we have the `dropdownStyle` prop.
 *
 * **NOTE:** We are overriding the max height of the dropdown in this example
 * but we recommend letting the dropdown calculate its own height, as we already
 * have a max height set for the dropdown internally.
 */
export const CustomStyles: StoryComponentType = {
    render: Template,
    args: {
        labels: dropdownLabels,
        dropdownStyle: styles.customDropdown,
        style: styles.setWidth,
    } as MultiSelectArgs,
    parameters: {
        chromatic: {
            // we don't need screenshots because this story only tests behavior.
            disableSnapshot: true,
        },
    },
};

/**
 * Here you can see an example of the previous dropdown opened.
 */
export const CustomStylesOpened: StoryComponentType = {
    render: Template,
    args: {
        labels: dropdownLabels,
        dropdownStyle: styles.customDropdown,
        style: styles.setWidth,
        opened: true,
    } as MultiSelectArgs,
    name: "Custom styles (opened)",
    decorators: [
        (Story): React.ReactElement<React.ComponentProps<typeof View>> => (
            <View style={styles.wrapper}>
                <Story />
            </View>
        ),
    ],
};

const ControlledMultiSelect = (
    storyArgs: PropsFor<typeof MultiSelect> & {label?: string},
) => {
    const {label, ...args} = storyArgs;
    const [opened, setOpened] = React.useState(false);
    const [selectedValues, setSelectedValues] = React.useState<string[]>(
        args.selectedValues || [],
    );
    const [errorMessage, setErrorMessage] = React.useState<
        null | string | void
    >(null);
    return (
        <LabeledField
            label={label || "MultiSelect"}
            errorMessage={
                errorMessage || (args.error && "Error from error prop")
            }
            field={
                <MultiSelect
                    {...args}
                    opened={opened}
                    onToggle={setOpened}
                    selectedValues={selectedValues}
                    onChange={setSelectedValues}
                    validate={(values) => {
                        if (values.includes("jupiter")) {
                            return "Don't pick jupiter!";
                        }
                    }}
                    onValidate={setErrorMessage}
                >
                    {items}
                </MultiSelect>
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
    render: ControlledMultiSelect,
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
    render: ControlledMultiSelect,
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
 * - When the dropdown is closed after updating the selected values
 *
 * Validation errors are cleared when the value is updated. The component
 * will set aria-invalid to "false" and call the onValidate prop with null.
 */
export const ErrorFromValidation: StoryComponentType = {
    render: (args: PropsFor<typeof MultiSelect>) => {
        return (
            <View style={{gap: sizing.size_240}}>
                <ControlledMultiSelect
                    {...args}
                    label="Validation example (try picking jupiter)"
                >
                    {items}
                </ControlledMultiSelect>
                <ControlledMultiSelect
                    {...args}
                    label="Validation example (on mount)"
                    selectedValues={["jupiter"]}
                >
                    {items}
                </ControlledMultiSelect>
            </View>
        );
    },
    args: {
        shortcuts: true,
    },
};

/**
 * This example starts with one item selected and has selection shortcuts for
 * select all and select none. This one does not have a predefined placeholder.
 */
export const Shortcuts: StoryComponentType = {
    render: Template,
    args: {
        shortcuts: true,
        opened: true,
    } as MultiSelectArgs,
    decorators: [
        (Story): React.ReactElement<React.ComponentProps<typeof View>> => (
            <View style={styles.wrapper}>
                <Story />
            </View>
        ),
    ],
};

/**
 * In a Modal
 */
const DropdownInModalWrapper = (args: MultiSelectArgs) => {
    const [selectedValues, setSelectedValues] = React.useState<Array<string>>(
        [],
    );
    const [opened, setOpened] = React.useState(true);

    const modalContent = (
        <View style={styles.scrollableArea}>
            <View style={styles.scrolledWrapper}>
                <View style={{minBlockSize: "100vh"}}>
                    <MultiSelect
                        {...args}
                        onChange={setSelectedValues}
                        isFilterable={true}
                        opened={opened}
                        onToggle={setOpened}
                        selectedValues={selectedValues}
                    >
                        {items}
                    </MultiSelect>
                </View>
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
};

/**
 * Sometimes we want to include Dropdowns inside a Modal, and these controls can
 * be accessed only by scrolling down. This example help us to demonstrate that
 * `MultiSelect` components can correctly be displayed within the visible
 * scrolling area.
 */
export const DropdownInModal: StoryComponentType = {
    render: (args) => <DropdownInModalWrapper {...args} />,
    name: "Dropdown in a modal",
    parameters: {
        chromatic: {
            // We don't need screenshots because this story can be tested after
            // the modal is opened.
            disableSnapshot: true,
        },
    },
};

/**
 * `MultiSelect` can be disabled by passing `disabled={true}`. This can be
 * useful when you want to disable a control temporarily. It is also disabled
 * when:
 * - there are no items
 * - there are items and they are all disabled
 *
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
                    <MultiSelect disabled={true} onChange={() => {}}>
                        <OptionItem label="Mercury" value="1" />
                        <OptionItem label="Venus" value="2" />
                    </MultiSelect>
                }
            />
            <LabeledField
                label="No items"
                field={<MultiSelect onChange={() => {}} />}
            />

            <LabeledField
                label="All items are disabled"
                field={
                    <MultiSelect onChange={() => {}}>
                        <OptionItem label="Mercury" value="1" disabled={true} />
                        <OptionItem label="Venus" value="2" disabled={true} />
                    </MultiSelect>
                }
            />
        </View>
    ),
};

/**
 * A MultiSelect can be set to read-only by passing `readOnly` to `true`.
 * When `true`, read-only styling is applied and the aria-disabled attribute is
 * set to "true". A user won't be able to open the dropdown or change the
 * selected values.
 *
 * We recommend using the MultiSelect with `LabeledField`. The
 * `readOnlyMessage` prop in `LabeledField` can be set so that users know why
 * the field is marked as read only.
 *
 * Note: We set `aria-disabled` instead of `aria-readonly` due to low
 * browser + screen reader support for `aria-readonly`.
 *
 * If it is expected that the user will select multiple values, consider using
 * a custom opener to display the selected values.
 */
export const ReadOnly: StoryComponentType = {
    render: function ReadOnlyStory(args) {
        const [selectedValue, setSelectedValue] = React.useState([
            items[0].props.value,
        ]);
        return (
            <LabeledField
                field={
                    <MultiSelect
                        {...args}
                        readOnly={true}
                        onChange={setSelectedValue}
                        selectedValues={selectedValue}
                    >
                        {items}
                    </MultiSelect>
                }
                label="Example Label"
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

/**
 * When nothing is selected, show the menu text as "All selected". Note that the
 * actual selection logic doesn't change. (Only the menu text)
 */
export const ImplicitAllEnabled: StoryComponentType = {
    render: Template,
    args: {
        implicitAllEnabled: true,
        labels: {
            someSelected: (numSelectedValues: number) =>
                `${numSelectedValues} fruits`,
            allSelected: "All planets selected",
        },
    } as MultiSelectArgs,
    parameters: {
        chromatic: {
            // We don't need screenshots b/c the dropdown is initially closed.
            disableSnapshot: true,
        },
    },
};

/**
 * Virtualized with search filter
 */
const optionItems = allCountries.map(([code, translatedName]) => (
    <OptionItem key={code} value={code} label={translatedName} />
));

type Props = {
    opened?: boolean;
};

const VirtualizedMultiSelect = function (props: Props): React.ReactElement {
    const [selectedValues, setSelectedValues] = React.useState<Array<string>>(
        [],
    );
    const [opened, setOpened] = React.useState(props.opened || false);

    return (
        <View style={styles.wrapper}>
            <MultiSelect
                aria-label="Countries"
                onChange={setSelectedValues}
                shortcuts={true}
                isFilterable={true}
                opened={opened}
                onToggle={setOpened}
                selectedValues={selectedValues}
            >
                {optionItems}
            </MultiSelect>
        </View>
    );
};

/**
 * When there are many options, you could use a search filter in the
 * `MultiSelect`. The search filter will be performed toward the labels of the
 * option items. Note that this example shows how we can add custom styles to
 * the dropdown as well.
 */
export const VirtualizedFilterable: StoryComponentType = {
    name: "Virtualized (isFilterable)",
    render: () => <VirtualizedMultiSelect opened={true} />,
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
 * `aria-haspopup`, and `aria-controls` are added automatically. You are still
 * responsible for labeling the `MultiSelect` by wrapping it in a `LabeledField`
 * or using `aria-label` on the parent component, because a combobox's value
 * cannot double as its label.
 */
export const WithCustomOpener: StoryComponentType = {
    render: function Render(args) {
        const [selectedValues, setSelectedValues] = React.useState<string[]>(
            args.selectedValues ?? [],
        );
        return (
            <MultiSelect
                {...args}
                selectedValues={selectedValues}
                onChange={setSelectedValues}
                opener={({hovered, pressed, text}) => (
                    <CustomOpener
                        testId="multi-select-custom-opener"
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
            </MultiSelect>
        );
    },
    args: {
        selectedValues: [],
        "aria-label": "Custom opener",
        disabled: false,
    } as MultiSelectArgs,
    name: "With custom opener",
};

/**
 * Custom labels
 */
const customLabelsItems = new Array(10)
    .fill(null)
    .map((_, i) => (
        <OptionItem
            key={i}
            value={(i + 1).toString()}
            label={`School ${i + 1}`}
        />
    ));

/**
 * The labels used inside `MultiSelect` (e.g. the opener text, the shortcuts and
 * the search placeholder) are built-in, and are translated using the strings
 * provided by `WonderBlocksConfigProvider`.
 *
 * This example illustrates how you can override them by passing custom labels
 * to the `MultiSelect` component using the `labels` prop. The first dropdown
 * uses the built-in labels, and the second one uses custom labels.
 */
export const CustomLabels: StoryComponentType = {
    render: function Render() {
        const [defaultSelectedValues, setDefaultSelectedValues] =
            React.useState<Array<string>>([]);
        const [defaultOpened, setDefaultOpened] = React.useState(true);
        const [selectedValues, setSelectedValues] = React.useState<
            Array<string>
        >([]);
        const [opened, setOpened] = React.useState(true);

        const labels: LabelsValues = {
            clearSearch: "Custom clear search",
            filter: "Custom filter",
            noResults: "Custom no results",
            selectAllLabel: (numOptions: number) =>
                `Custom select all (${numOptions})`,
            selectNoneLabel: "Custom select none",
            noneSelected: "Custom none selected",
            allSelected: "Custom all selected",
            someSelected: (numSelectedValues: number) =>
                `Custom ${numSelectedValues} selected`,
        };

        return (
            <View style={[styles.wrapper, styles.twoSelectsContainer]}>
                <View style={styles.customLabelsSelect}>
                    <MultiSelect
                        aria-label="Schools"
                        shortcuts={true}
                        isFilterable={true}
                        onChange={setDefaultSelectedValues}
                        selectedValues={defaultSelectedValues}
                        opened={defaultOpened}
                        onToggle={setDefaultOpened}
                    >
                        {customLabelsItems}
                    </MultiSelect>
                </View>
                <View style={styles.customLabelsSelect}>
                    <MultiSelect
                        aria-label="Schools with custom labels"
                        shortcuts={true}
                        isFilterable={true}
                        onChange={setSelectedValues}
                        selectedValues={selectedValues}
                        labels={labels}
                        opened={opened}
                        onToggle={setOpened}
                    >
                        {customLabelsItems}
                    </MultiSelect>
                </View>
            </View>
        );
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
        const [selectedValues, setSelectedValues] = React.useState<
            Array<string>
        >([]);

        const handleChange = (selectedValues: Array<string>) => {
            setSelectedValues(selectedValues);
        };

        const handleToggle = (opened: boolean) => {
            setOpened(opened);
        };

        return (
            <MultiSelect
                aria-label="Users"
                onChange={handleChange}
                selectedValues={selectedValues}
                onToggle={handleToggle}
                opened={opened}
            >
                {allProfilesWithPictures.map((user, index) => (
                    <OptionItem
                        key={user.id}
                        value={user.id}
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
            </MultiSelect>
        );
    },
    decorators: [
        (Story): React.ReactElement<React.ComponentProps<typeof View>> => (
            <View style={styles.wrapper}>{Story()}</View>
        ),
    ],
};

/**
 * This example illustrates how a JSX Element can appear as the label by setting
 * `showOpenerLabelAsText` to false. Note that in this example, we define
 * `labelAsText` on the OptionItems to ensure that filtering works correctly.
 */
export const CustomOptionItemsWithNodeLabel: StoryComponentType = {
    render: function Render() {
        const [opened, setOpened] = React.useState(true);
        const [selectedValues, setSelectedValues] = React.useState<
            Array<string>
        >([]);

        const handleChange = (selectedValues: Array<string>) => {
            setSelectedValues(selectedValues);
        };

        const handleToggle = (opened: boolean) => {
            setOpened(opened);
        };

        return (
            <MultiSelect
                aria-label="Languages"
                onChange={handleChange}
                selectedValues={selectedValues}
                onToggle={handleToggle}
                opened={opened}
                showOpenerLabelAsText={false}
                isFilterable={true}
            >
                {locales.map((locale, index) => (
                    <OptionItem
                        key={index}
                        value={String(index)}
                        label={
                            <span>
                                {chatIcon} {locale}
                            </span>
                        }
                        labelAsText={locale}
                    />
                ))}
            </MultiSelect>
        );
    },
    decorators: [
        (Story): React.ReactElement<React.ComponentProps<typeof View>> => (
            <View style={styles.wrapper}>{Story()}</View>
        ),
    ],
};

/**
 * Two MultiSelects side by side for manual screen reader testing.
 * - Only the interacted select announces — the neighboring select stays silent
 *   even as the parent re-renders.
 * - Selecting items announces the updated count while the dropdown is open.
 * - Closing the dropdown after making selections announces the final state
 *   (VoiceOver/Safari workaround for stale combobox values).
 */
export const TwoMultiSelects: StoryComponentType = {
    render: function Render() {
        const [gradeValues, setGradeValues] = React.useState<Array<string>>([
            "6",
            "7",
        ]);
        const [categoryValues, setCategoryValues] = React.useState<
            Array<string>
        >([]);

        return (
            <View style={styles.twoSelectsContainer}>
                <LabeledField
                    label="Grade Level"
                    field={
                        <MultiSelect
                            aria-label="Select grade levels"
                            isFilterable={true}
                            labels={{
                                noneSelected: "All grades",
                                someSelected: (n: number) =>
                                    n === 1
                                        ? "1 grade selected"
                                        : `${n} grades selected`,
                            }}
                            onChange={setGradeValues}
                            selectedValues={gradeValues}
                            style={styles.fullWidth}
                        >
                            <OptionItem label="Grade 3" value="3" />
                            <OptionItem label="Grade 4" value="4" />
                            <OptionItem label="Grade 5" value="5" />
                            <OptionItem label="Grade 6" value="6" />
                            <OptionItem label="Grade 7" value="7" />
                            <OptionItem label="Grade 8" value="8" />
                        </MultiSelect>
                    }
                />
                <LabeledField
                    label="Categories"
                    field={
                        <MultiSelect
                            aria-label="Select categories"
                            labels={{
                                noneSelected: "All categories",
                                someSelected: (n: number) =>
                                    n === 1
                                        ? "1 category selected"
                                        : `${n} categories selected`,
                            }}
                            onChange={setCategoryValues}
                            selectedValues={categoryValues}
                            style={styles.fullWidth}
                        >
                            <OptionItem label="Argumentative" value="arg" />
                            <OptionItem label="Expository" value="exp" />
                            <OptionItem label="Narrative" value="nar" />
                            <OptionItem label="Persuasive" value="per" />
                        </MultiSelect>
                    }
                />
            </View>
        );
    },
    parameters: {
        chromatic: {
            // Manual screen reader testing story — no snapshot needed
            disableSnapshot: true,
        },
    },
};
