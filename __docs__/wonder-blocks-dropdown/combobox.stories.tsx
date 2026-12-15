import {action} from "storybook/actions";
import {useArgs} from "storybook/preview-api";
import {Meta, StoryObj} from "@storybook/react-vite";
import {expect, userEvent, within} from "storybook/test";
import {StyleSheet} from "aphrodite";
import * as React from "react";
import magnifyingGlassIcon from "@phosphor-icons/core/bold/magnifying-glass-bold.svg";

import {BodyText} from "@khanacademy/wonder-blocks-typography";
import {semanticColor, sizing} from "@khanacademy/wonder-blocks-tokens";
import {Checkbox} from "@khanacademy/wonder-blocks-form";
import {Combobox, OptionItem} from "@khanacademy/wonder-blocks-dropdown";
import {PhosphorIcon} from "@khanacademy/wonder-blocks-icon";
import {PropsFor, View} from "@khanacademy/wonder-blocks-core";
import {allProfilesWithPictures} from "./option-item-examples";

import argTypes from "./combobox.argtypes";

import packageConfig from "../../packages/wonder-blocks-dropdown/package.json";

import ComponentInfo from "../components/component-info";

const items = [
    <OptionItem label="Banana" value="banana" key={0} />,
    <OptionItem label="Strawberry" value="strawberry" disabled key={1} />,
    <OptionItem label="Pear" value="pear" key={2} />,
    <OptionItem label="Pineapple" value="pineapple" key={3} />,
    <OptionItem label="Orange" value="orange" key={4} />,
    <OptionItem label="Watermelon" value="watermelon" key={5} />,
    <OptionItem label="Apple" value="apple" key={6} />,
    <OptionItem label="Grape" value="grape" key={7} />,
    <OptionItem label="Lemon" value="lemon" key={8} />,
    <OptionItem label="Mango" value="mango" key={9} />,
];

const customItems = allProfilesWithPictures.map((user, index) => (
    <OptionItem
        key={user.id}
        value={user.id}
        horizontalRule="full-width"
        label={<BodyText weight="bold">{user.name}</BodyText>}
        // TODO(WB-1752): Refactor API and types to enforce this prop when
        // `label` is not a string.
        labelAsText={user.name}
        leftAccessory={user.picture}
        subtitle2={user.email}
    />
));

const styles = StyleSheet.create({
    example: {
        background: semanticColor.core.background.base.subtle,
        padding: sizing.size_160,
        width: 300,
    },
    wrapper: {
        height: 550,
    },
    customLabelsGrid: {
        padding: sizing.size_160,
        // Leaves room for the opened listbox, so it doesn't overlap the
        // comboboxes in the next row.
        gap: `calc(${sizing.size_960} * 2)`,
    },
    customLabelsRow: {
        flexDirection: "row",
        alignItems: "flex-start",
        gap: sizing.size_160,
    },
    customLabelsColumn: {
        width: 300,
        gap: sizing.size_120,
    },
});

const defaultArgs = {
    children: items,
    disabled: false,
    placeholder: "Select an item",
    testId: "",
    autoComplete: "none",
    loading: false,
    "aria-label": "", // Setting to empty string to avoid SB control showing as an object to represent undefined
};

export default {
    title: "Packages / Dropdown / Combobox",
    component: Combobox,
    args: defaultArgs,
    argTypes,
    decorators: [
        (Story, {parameters}): React.ReactElement =>
            // Stories with the fullscreen layout set up their own layout.
            parameters.layout === "fullscreen" ? (
                <Story />
            ) : (
                <View style={styles.example}>
                    <Story />
                </View>
            ),
    ],
    parameters: {
        docs: {
            subtitle: (
                <ComponentInfo
                    name={packageConfig.name}
                    version={packageConfig.version}
                />
            ),
        },
    },
} as Meta<typeof Combobox>;

type Story = StoryObj<typeof Combobox>;

/**
 * The default Combobox with a list of items.
 */
export const Default: Story = {
    render: function Render(args: PropsFor<typeof Combobox>) {
        const [{selectionType, value}, updateArgs] = useArgs();
        const prevSelectionTypeRef = React.useRef(args.selectionType);

        // Allows switching between single and multiple selection types without
        // losing the selected value.
        React.useEffect(() => {
            // Try to keep the value in sync with the selection type
            if (selectionType !== prevSelectionTypeRef.current) {
                if (selectionType === "single") {
                    updateArgs({
                        value: Array.isArray(value) ? value[0] : value,
                    });
                } else if (selectionType === "multiple") {
                    updateArgs({value: Array.isArray(value) ? value : [value]});
                }
            }
            prevSelectionTypeRef.current = selectionType;
        }, [updateArgs, selectionType, value]);

        return (
            <Combobox
                {...args}
                key={prevSelectionTypeRef.current}
                value={value}
                onChange={(newValue) => {
                    updateArgs({value: newValue});
                    action("onChange")(newValue);
                }}
            />
        );
    },
    args: {
        children: items,
        selectionType: "single",
    },
    // Hide the story in the Docs page (useful for snapshots).
    tags: ["!autodocs"],
};

/**
 * Combobox supports by default single selection. This means that only one
 * element can be selected from the listbox at a time. In this example, we show
 * how this is done by setting a state variable in the parent component.
 */
export const SingleSelectCombobox = {
    name: "Combobox with single selection",
    args: {
        children: items,
        value: "pear",
    },
};

/**
 * `Combobox` can also be used in controlled mode. In this example, the selected
 * value is "pear". If another item is selected, the previously selected item is
 * deselected. This is the default selection type, and it is also set by
 * specifying value as a `string`.
 */
export const SingleSelection: Story = {
    name: "Single selection (Controlled input)",
    render: function Render(args: PropsFor<typeof Combobox>) {
        const [value, setValue] = React.useState(args.value);

        return (
            <Combobox
                {...args}
                value={value}
                onChange={(newValue) => {
                    setValue(newValue);
                    action("onChange")(newValue);
                }}
            />
        );
    },
    args: {
        children: items,
        value: "pear",
    },
    parameters: {
        chromatic: {
            // we don't need screenshots because this story only tests behavior.
            disableSnapshot: true,
        },
    },
};

/**
 * `Combobox` can work as a controlled component. This can be done by setting a
 * value to the `opened` prop (`true` or `false`). In this case, the parent is
 * responsible for managing the opening/closing of the listbox when using this
 * prop.
 *
 * This means that you'll also have to update `opened` to the value triggered by
 * the `onToggle` prop.
 */
export const ControlledCombobox: Story = {
    name: "Controlled Combobox (opened state)",
    render: function Render(args: PropsFor<typeof Combobox>) {
        const [opened, setOpened] = React.useState(args.opened);
        const [value, setValue] = React.useState(args.value);

        React.useEffect(() => {
            setOpened(args.opened);
        }, [args.opened]);

        return (
            <View style={{gap: sizing.size_160}}>
                <Checkbox label="Open" onChange={setOpened} checked={opened} />
                <Combobox
                    {...args}
                    opened={opened}
                    onToggle={() => {
                        setOpened(!opened);
                        action("onToggle")();
                    }}
                    onChange={(newValue) => {
                        setValue(newValue);
                        action("onChange")(newValue);
                    }}
                    value={value}
                />
            </View>
        );
    },
    args: {
        children: items,
        opened: false,
    },
    decorators: [
        (Story): React.ReactElement<React.ComponentProps<typeof View>> => (
            <View style={styles.wrapper}>{Story()}</View>
        ),
    ],
    play: async ({canvasElement}) => {
        // Arrange
        const canvas = within(canvasElement.ownerDocument.body);

        // Act
        // Open the combobox by clicking the checkbox
        await userEvent.click(canvas.getByRole("checkbox"));

        // Assert
        await expect(canvas.getByRole("listbox")).toBeVisible();
    },
};

/**
 * A Combobox can be disabled. When disabled, the Combobox cannot be interacted
 * with.
 */
export const Disabled = {
    args: {
        disabled: true,
        value: "pear",
    },
};

/**
 * Combobox supports multiple selection. This means that more than one element
 * can be selected from the listbox at a time. In this example, we show how this
 * is done by using an array of strings as the value and setting the
 * `selectionType` prop to "multiple".
 *
 * To navigate using the keyboard, use:
 * - Arrow keys (`up`, `down`) to navigate through the listbox.
 * - `Enter` to select an item.
 * - Arrow keys (`left`, `right`) to navigate through the selected items.
 */
export const MultipleSelection: Story = {
    render: function Render(args: PropsFor<typeof Combobox>) {
        const [value, setValue] = React.useState(args.value);

        return (
            <Combobox
                {...args}
                value={value}
                onChange={(newValue) => {
                    setValue(newValue);
                    action("onChange")(newValue);
                }}
            />
        );
    },
    args: {
        children: items,
        value: ["pear", "grape"],
        selectionType: "multiple",
    },
    parameters: {
        chromatic: {
            // we don't need screenshots because this story only tests behavior.
            disableSnapshot: true,
        },
    },
};

/**
 * This example shows how to use the multi-select `Combobox` component in
 * controlled mode.
 */
export const ControlledMultilpleCombobox: Story = {
    name: "Controlled Multi-select Combobox (opened state)",
    render: function Render(args: PropsFor<typeof Combobox>) {
        const [opened, setOpened] = React.useState(args.opened);
        const [value, setValue] = React.useState(args.value);

        return (
            <Combobox
                {...args}
                testId="test-combobox"
                opened={opened}
                onToggle={() => {
                    setOpened(!opened);
                    action("onToggle")();
                }}
                onChange={(newValue) => {
                    setValue(newValue);
                    action("onChange")(newValue);
                }}
                value={value}
            />
        );
    },
    args: {
        children: items,
        opened: true,
        value: ["pear", "grape"],
        selectionType: "multiple",
    },
    decorators: [
        (Story): React.ReactElement<React.ComponentProps<typeof View>> => (
            <View style={styles.wrapper}>{Story()}</View>
        ),
    ],

    play: async ({canvasElement}) => {
        const canvas = within(canvasElement.ownerDocument.body);

        // Move to second option item
        await userEvent.keyboard("{ArrowDown}");

        // Act
        // Select the second option item
        await userEvent.keyboard("{Enter}");

        // Assert
        expect(canvas.getByTestId("test-combobox-status")).toHaveTextContent(
            "Pineapple selected, 4 of 10. 10 results available.",
        );
    },
    // Hide the story in the Docs page (useful for snapshots).
    tags: ["!autodocs"],
};

/**
 * `Combobox` supports autocompletion. This means that the listbox will show
 * options that match the user's input. Note that the search is case-insensitive
 * and it will match any part of the option item's label. This is useful when
 * using custom option items that could contain Typography components or other
 * elements.
 *
 * In this example, we show how this is done by setting the `autoComplete` prop
 * to "list".
 */
export const AutoComplete: Story = {
    args: {
        children: items,
        placeholder: "Type to search",
        autoComplete: "list",
    },
    name: "Autocomplete",
    parameters: {
        chromatic: {
            // Disabling because this doesn't test anything visual.
            disableSnapshot: true,
        },
    },
};

/**
 * Below you can see an example of a multi-select `Combobox` with custom option
 * items and autocompletion. This means that the listbox will show options that
 * match the user's input.
 *
 * **NOTE:** If you want to use a custom Typography component in the option
 * label, you'll need to set the `labelAsText` prop to the text you want to
 * search for.
 */
export const AutoCompleteMultiSelect: Story = {
    args: {
        children: customItems,
        placeholder: "Type to search",
        autoComplete: "list",
        selectionType: "multiple",
    },
    name: "Autocomplete (Multi-select)",
    parameters: {
        chromatic: {
            // Disabling because this doesn't test anything visual.
            disableSnapshot: true,
        },
    },
};

/**
 * This `Combobox` is in an error state. Selecting any option will clear the
 * error state by updating the `error` prop to `false`.
 *
 * **NOTE:** We internally apply the correct `aria-invalid` attribute based on
 * the `error` prop.
 */

export const Error: Story = {
    render: function Render(args: PropsFor<typeof Combobox>) {
        const [error, setError] = React.useState(args.error);
        const [value, setValue] = React.useState(args.value);

        return (
            <Combobox
                {...args}
                error={error}
                value={value}
                onChange={(newValue) => {
                    setValue(newValue);
                    setError(newValue !== "" ? false : true);
                    action("onChange")(newValue);
                }}
            />
        );
    },
    args: {
        children: items,
        error: true,
    },
};

/**
 * With `startIcon`, you can customize the icon that appears at the beginning of
 * the Combobox. This is useful when you want to add a custom icon to the
 * component.
 *
 * **NOTE:** When `startIcon` is set, we set some default values for the icon:
 * - `size`: "small"
 * - `color`: `semanticColor.core.foreground.neutral.default`
 *
 * You can customize the size and color of the icon by passing the `size` and
 * `color` props to the `PhosphorIcon` component.
 */
export const StartIcon: Story = {
    render: function Render(args: PropsFor<typeof Combobox>) {
        const [_, updateArgs] = useArgs();

        return (
            <View style={{gap: sizing.size_160}}>
                <BodyText>With default size and color:</BodyText>
                <Combobox
                    {...args}
                    startIcon={<PhosphorIcon icon={magnifyingGlassIcon} />}
                    onChange={(newValue) => {
                        updateArgs({value: newValue});
                        action("onChange")(newValue);
                    }}
                />
                <BodyText>With custom size:</BodyText>
                <Combobox
                    {...args}
                    startIcon={
                        <PhosphorIcon
                            icon={magnifyingGlassIcon}
                            size="medium"
                        />
                    }
                    onChange={(newValue) => {
                        updateArgs({value: newValue});
                        action("onChange")(newValue);
                    }}
                />
                <BodyText>With custom color:</BodyText>
                <Combobox
                    {...args}
                    startIcon={
                        <PhosphorIcon
                            icon={magnifyingGlassIcon}
                            size="small"
                            color={
                                semanticColor.core.foreground.instructive.strong
                            }
                        />
                    }
                    onChange={(newValue) => {
                        updateArgs({value: newValue});
                        action("onChange")(newValue);
                    }}
                />
                <BodyText>Disabled (overrides color prop):</BodyText>
                <Combobox
                    {...args}
                    startIcon={
                        <PhosphorIcon
                            icon={magnifyingGlassIcon}
                            size="small"
                            color={
                                semanticColor.core.foreground.instructive.strong
                            }
                        />
                    }
                    disabled={true}
                    onChange={(newValue) => {
                        updateArgs({value: newValue});
                        action("onChange")(newValue);
                    }}
                />
            </View>
        );
    },
    args: {
        children: items,
    },
};

/**
 * The labels used inside `Combobox` (e.g. the button labels, the listbox label
 * and the screen reader announcements) are built-in, and are translated using
 * the strings provided by `WonderBlocksConfigProvider`.
 *
 * This example illustrates how you can override them by passing custom labels
 * to the `Combobox` component using the `labels` prop. For both single and
 * multi-select, the first combobox uses the built-in labels, and the second one
 * uses custom labels.
 */
export const CustomLabels: Story = {
    render: function Render(args: PropsFor<typeof Combobox>) {
        type Value = PropsFor<typeof Combobox>["value"];
        const [singleDefaultValue, setSingleDefaultValue] =
            React.useState<Value>("pear");
        const [singleValue, setSingleValue] = React.useState<Value>("pear");
        const [multipleDefaultValue, setMultipleDefaultValue] =
            React.useState<Value>(["banana", "pear"]);
        const [multipleValue, setMultipleValue] = React.useState<Value>([
            "banana",
            "pear",
        ]);

        const customLabels: PropsFor<typeof Combobox>["labels"] = {
            clearSelection: "Custom clear selection",
            closedState: "Custom combobox closed",
            comboboxButton: "Custom toggle listbox",
            listbox: "Custom options list",
            removeSelected: (label) => `Custom remove ${label}`,
            liveRegionCurrentItem: ({current, index, total}) =>
                `Custom ${current}, ${index + 1} of ${total}`,
            liveRegionMultipleSelectionTotal: (total) =>
                `Custom ${total} selected`,
            liveRegionListboxTotal: (total) => `Custom ${total} results`,
            noItems: "Custom no results",
            selected: (labels) => `Custom ${labels} selected`,
            selectionCleared: "Custom selection cleared",
            unselected: (labels) => `Custom ${labels} not selected`,
        };

        return (
            <View style={styles.customLabelsGrid}>
                <View style={styles.customLabelsRow}>
                    <View style={styles.customLabelsColumn}>
                        <BodyText>Single select with built-in labels:</BodyText>
                        <Combobox
                            {...args}
                            selectionType="single"
                            value={singleDefaultValue}
                            onChange={setSingleDefaultValue}
                        />
                    </View>
                    <View style={styles.customLabelsColumn}>
                        <BodyText>Single select with custom labels:</BodyText>
                        <Combobox
                            {...args}
                            selectionType="single"
                            labels={customLabels}
                            value={singleValue}
                            onChange={setSingleValue}
                        />
                    </View>
                </View>
                <View style={styles.customLabelsRow}>
                    <View style={styles.customLabelsColumn}>
                        <BodyText>Multi-select with built-in labels:</BodyText>
                        <Combobox
                            {...args}
                            selectionType="multiple"
                            value={multipleDefaultValue}
                            onChange={setMultipleDefaultValue}
                        />
                    </View>
                    <View style={styles.customLabelsColumn}>
                        <BodyText>Multi-select with custom labels:</BodyText>
                        <Combobox
                            {...args}
                            selectionType="multiple"
                            labels={customLabels}
                            value={multipleValue}
                            onChange={setMultipleValue}
                        />
                    </View>
                </View>
            </View>
        );
    },
    args: {
        // Only a few options, so the opened listbox fits between the rows.
        children: items.slice(0, 4),
    },
    parameters: {
        layout: "fullscreen",
        chromatic: {
            // we don't need screenshots because this story only shows labels.
            disableSnapshot: true,
        },
    },
};
