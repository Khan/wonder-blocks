import * as React from "react";
import {StyleSheet} from "aphrodite";
import type {Meta, StoryObj} from "@storybook/react-vite";

import {
    Accordion,
    AccordionSection,
} from "@khanacademy/wonder-blocks-accordion";
import Button from "@khanacademy/wonder-blocks-button";
import {View} from "@khanacademy/wonder-blocks-core";
import {Strut} from "@khanacademy/wonder-blocks-layout";
import {semanticColor, sizing} from "@khanacademy/wonder-blocks-tokens";
import {BodyText} from "@khanacademy/wonder-blocks-typography";
import {
    MultiSelect,
    OptionItem,
    SingleSelect,
} from "@khanacademy/wonder-blocks-dropdown";

import ComponentInfo from "../components/component-info";
import packageConfig from "../../packages/wonder-blocks-accordion/package.json";

import AccordionArgtypes from "./accordion.argtypes";

/**
 * An accordion displays a vertically stacked list of sections, each of which
 * contains content that can be shown or hidden by clicking its header.
 *
 * The Wonder Blocks Accordion component is a styled wrapper for a list of
 * AccordionSection components. It also wraps the AccordionSection
 * components in list items.
 *
 * ### Usage
 *
 * ```jsx
 * import {
 *      Accordion,
 *      AccordionSection
 * } from "@khanacademy/wonder-blocks-accordion";
 *
 * <Accordion>
 *   <AccordionSection header="First section">
 *       This is the information present in the first section
 *   </AccordionSection>
 *   <AccordionSection header="Second section">
 *       This is the information present in the second section
 *   </AccordionSection>
 *   <AccordionSection header="Third section">
 *       This is the information present in the third section
 *   </AccordionSection>
 * </Accordion>
 * ```
 */
export default {
    title: "Packages / Accordion / Accordion",
    component: Accordion,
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
    argTypes: AccordionArgtypes,
} as Meta<typeof Accordion>;

type StoryComponentType = StoryObj<typeof Accordion>;

const exampleSections = [
    <AccordionSection key="first" header="First section">
        This is the information present in the first section
    </AccordionSection>,
    <AccordionSection key="second" header="Second section">
        This is the information present in the second section
    </AccordionSection>,
    <AccordionSection key="third" header="Third section">
        This is the information present in the third section
    </AccordionSection>,
];

/**
 * By default, an accordion has a caret at the end of the header block and
 * rounded corners.
 */
export const Default: StoryComponentType = {
    args: {
        children: exampleSections,
        caretPosition: "end",
        cornerKind: "rounded",
        allowMultipleExpanded: true,
    },
};

/**
 * An accordion allows multiple sections to be expanded at the same time
 * by default. However, if `allowMultipleExpanded` is set to `false`, only
 * one section can be expanded at a time.
 */
export const AllowMultipleExpanded: StoryComponentType = {
    render: () => (
        <View>
            <View style={{maxInlineSize: 500, marginBlockEnd: sizing.size_240}}>
                <BodyText weight="bold">
                    Allow multiple expanded (default)
                </BodyText>
                <Accordion allowMultipleExpanded>{exampleSections}</Accordion>
            </View>
            <View style={styles.sideBySide}>
                <View style={[styles.fullWidth, styles.space]}>
                    <BodyText weight="bold">Allow only one expanded</BodyText>
                    <Accordion
                        allowMultipleExpanded={false}
                        cornerKind="square"
                    >
                        {exampleSections}
                    </Accordion>
                </View>
                <View style={[styles.fullWidth, styles.space]}>
                    <BodyText weight="bold">Allow only one expanded</BodyText>
                    <Accordion
                        allowMultipleExpanded={false}
                        cornerKind="rounded"
                    >
                        {exampleSections}
                    </Accordion>
                </View>
                <View style={[styles.fullWidth, styles.space]}>
                    <BodyText weight="bold">Allow only one expanded</BodyText>
                    <Accordion
                        allowMultipleExpanded={false}
                        cornerKind="rounded-per-section"
                    >
                        {exampleSections}
                    </Accordion>
                </View>
            </View>
        </View>
    ),
};

AllowMultipleExpanded.parameters = {
    chromatic: {
        // Disabling because this snapshot isn't helpful for visual testing.
        disableSnapshot: true,
    },
};

/**
 * An accordion can have the caret at the start or the end of the header block.
 * "start" means it’s on the left of a left-to-right language (and on the
 * right of a right-to-left language), and "end" means it’s on the right of
 * a left-to-right language (and on the left of a right-to-left language).
 *
 * If the `caretPosition` prop is specified both here in the Accordion and
 * within a child AccordionSection component, the AccordionSection's
 * `caretPosition` value is prioritized.
 */
export const CaretPositions: StoryComponentType = {
    render: () => {
        return (
            <View>
                {/* Left-to-right */}
                <View style={styles.sideBySide}>
                    <View style={styles.fullWidth}>
                        <BodyText weight="bold">
                            Caret position: end, language direction: left to
                            right
                        </BodyText>
                        <Accordion caretPosition="end">
                            {exampleSections}
                        </Accordion>
                    </View>
                    <Strut size={32} />
                    <View style={styles.fullWidth}>
                        <BodyText weight="bold">
                            Caret position: start, language direction: left to
                            right
                        </BodyText>
                        <Accordion caretPosition="start">
                            {exampleSections}
                        </Accordion>
                    </View>
                </View>
                {/* Right-to-left */}
                <View dir="rtl" style={styles.sideBySide}>
                    <View style={styles.fullWidth}>
                        <BodyText weight="bold">
                            Caret position: end, language direction: right to
                            left
                        </BodyText>
                        <Accordion caretPosition="end">
                            <AccordionSection header="پہلا سیکشن">
                                یہ کچھ معلومات ہے۔
                            </AccordionSection>

                            <AccordionSection header="دوسرا سیکشن">
                                یہ کچھ معلومات ہے۔
                            </AccordionSection>

                            <AccordionSection header="تیسرا حصہ">
                                یہ کچھ معلومات ہے۔
                            </AccordionSection>
                        </Accordion>
                    </View>
                    <Strut size={32} />
                    <View style={styles.fullWidth}>
                        <BodyText weight="bold">
                            Caret position: start, language direction: right to
                            left
                        </BodyText>
                        <Accordion caretPosition="start">
                            <AccordionSection header="پہلا سیکشن">
                                یہ کچھ معلومات ہے۔
                            </AccordionSection>

                            <AccordionSection header="دوسرا سیکشن">
                                یہ کچھ معلومات ہے۔
                            </AccordionSection>

                            <AccordionSection header="تیسرا حصہ">
                                یہ کچھ معلومات ہے۔
                            </AccordionSection>
                        </Accordion>
                    </View>
                </View>
            </View>
        );
    },
};

/**
 * An accordion can have different corner kinds. If `cornerKind` is `square`,
 * the corners have no border radius. If `cornerKind` is `rounded`,
 * the overall container's corners are rounded. If `cornerKind` is
 * `rounded-per-section`, each section's corners are rounded, and there is
 * vertical white space between each section.
 *
 * If `cornerKind` is specified both here in the Accordion and within
 * a child AccordionSection component, the AccordionSection’s `cornerKind`
 * value is prioritized.
 */
export const CornerKinds: StoryComponentType = {
    render: () => {
        return (
            <View style={styles.sideBySide}>
                <View style={[styles.fullWidth, styles.space]}>
                    <BodyText weight="bold">Corner kind: square</BodyText>
                    <Accordion cornerKind="square">{exampleSections}</Accordion>
                </View>
                <View style={[styles.fullWidth, styles.space]}>
                    <BodyText weight="bold">Corner kind: rounded</BodyText>
                    <Accordion cornerKind="rounded">
                        {exampleSections}
                    </Accordion>
                </View>
                <View style={[styles.fullWidth, styles.space]}>
                    <BodyText weight="bold">
                        Corner kind: rounded-per-section
                    </BodyText>
                    <Accordion cornerKind="rounded-per-section">
                        {exampleSections}
                    </Accordion>
                </View>
            </View>
        );
    },
};

/**
 * An Accordion can have an initial expanded index. If this prop is specified,
 * the AccordionSection at that index will be expanded when the Accordion
 * is first rendered. If this prop is not specified, no AccordionSections
 * will be expanded when the Accordion is first rendered. In this example,
 * the AccordionSection at index 1 (the second section) is expanded by default.
 */
export const WithInitialExpandedIndex: StoryComponentType = {
    render: () => {
        return (
            <Accordion initialExpandedIndex={1}>{exampleSections}</Accordion>
        );
    },
};

/**
 * An Accordion can be controlled by passing in the `expandedIndices` prop
 * along with the `onToggle` prop. In controlled mode, the parent owns the
 * expanded state: clicking a section header does not expand or collapse it
 * on its own, it calls `onToggle` so the parent can decide what happens.
 *
 * `onToggle` is passed the index of the section that was toggled, along with
 * the indices of every section that would be expanded as a result of the
 * toggle. That second argument is the value to pass back in as
 * `expandedIndices`.
 *
 * This is useful when something outside of the Accordion needs to change
 * which sections are expanded, like the "Expand all" and "Collapse all"
 * buttons in this example.
 *
 * NOTE: `expandedIndices` cannot be used with `initialExpandedIndex`. Use
 * `initialExpandedIndex` when the Accordion should manage its own state.
 */
export const Controlled: StoryComponentType = {
    parameters: {
        chromatic: {
            disableSnapshot: true,
        },
    },
    render: function Render() {
        const [expandedIndices, setExpandedIndices] = React.useState<
            Array<number>
        >([1]);

        return (
            <View>
                <View style={styles.controlButtons}>
                    <Button
                        kind="secondary"
                        onClick={() =>
                            setExpandedIndices(
                                exampleSections.map((_, index) => index),
                            )
                        }
                    >
                        Expand all
                    </Button>
                    <Button
                        kind="secondary"
                        onClick={() => setExpandedIndices([])}
                    >
                        Collapse all
                    </Button>
                </View>
                <Accordion
                    expandedIndices={expandedIndices}
                    onToggle={(_, allExpandedIndices) =>
                        setExpandedIndices(allExpandedIndices)
                    }
                >
                    {exampleSections}
                </Accordion>
            </View>
        );
    },
};

/**
 * An Accordion can be animated using the `animated` prop. This
 * animation includes the caret, the expansion/collapse, and the last
 * section's border radius. In this example, animated accordions with
 * different corner kinds are shown to demonstrate the border radius transition,
 * as well as accordions with `allowMultipleExpanded` set to `false`, and
 * an accordion with sections of different heights.
 *
 * If the user has `prefers-reduced-motion` opted in, this animation should
 * be disabled. This can be done by passing `animated={false}` to
 * the Accordion.
 *
 * If `animated` is specified both here in the Accordion
 * and within a child AccordionSection component, the AccordionSection's
 * `animated` value is prioritized.
 *
 * **NOTE: HEIGHT ANIMATIONS ARE INHERENTLY NOT PERFORMANT.** USING ANIMATIONS
 * *WILL* DECREASE PERFORMANCE. It is recommended that animations be used
 * sparingly for this reason, and only on lighter accordions.
 */
export const WithAnimation: StoryComponentType = {
    render: () => {
        return (
            <View>
                <View style={styles.sideBySide}>
                    <View style={[styles.fullWidth, styles.space]}>
                        <BodyText weight="bold">cornerKind: square</BodyText>
                        <Accordion cornerKind="square" animated={true}>
                            {exampleSections}
                        </Accordion>
                    </View>
                    <View style={[styles.fullWidth, styles.space]}>
                        <BodyText weight="bold">cornerKind: rounded</BodyText>
                        <Accordion cornerKind="rounded" animated={true}>
                            {exampleSections}
                        </Accordion>
                    </View>
                    <View style={[styles.fullWidth, styles.space]}>
                        <BodyText weight="bold">
                            cornerKind: rounded-per-section
                        </BodyText>
                        <Accordion
                            cornerKind="rounded-per-section"
                            animated={true}
                        >
                            {exampleSections}
                        </Accordion>
                    </View>
                </View>
                <View style={styles.sideBySide}>
                    <View style={[styles.fullWidth, styles.space]}>
                        <BodyText weight="bold">
                            cornerKind: square, allowMultipleExpanded: false
                        </BodyText>
                        <Accordion
                            cornerKind="square"
                            animated={true}
                            allowMultipleExpanded={false}
                        >
                            {exampleSections}
                        </Accordion>
                    </View>
                    <View style={[styles.fullWidth, styles.space]}>
                        <BodyText weight="bold">
                            cornerKind: rounded, allowMultipleExpanded: false
                        </BodyText>
                        <Accordion
                            cornerKind="rounded"
                            animated={true}
                            allowMultipleExpanded={false}
                        >
                            {exampleSections}
                        </Accordion>
                    </View>
                    <View style={[styles.fullWidth, styles.space]}>
                        <BodyText weight="bold">
                            cornerKind: rounded-per-section,
                            allowMultipleExpanded: false
                        </BodyText>
                        <Accordion
                            cornerKind="rounded-per-section"
                            animated={true}
                            allowMultipleExpanded={false}
                        >
                            {exampleSections}
                        </Accordion>
                    </View>
                </View>
                <View style={{maxInlineSize: 500}}>
                    <BodyText weight="bold">
                        With unevenly sided sections, allowMultipleExpanded:
                        false
                    </BodyText>
                    <Accordion animated={true} allowMultipleExpanded={false}>
                        <AccordionSection header="First section">
                            <View
                                style={{
                                    height: 500,
                                    padding: sizing.size_240,
                                }}
                            >
                                This is the information present in the first
                                section
                            </View>
                        </AccordionSection>
                        <AccordionSection header="Second section">
                            <View
                                style={{
                                    height: 100,
                                    padding: sizing.size_240,
                                }}
                            >
                                This is the information present in the second
                                section
                            </View>
                        </AccordionSection>
                        <AccordionSection header="Second section">
                            <View
                                style={{
                                    height: 300,
                                    padding: sizing.size_240,
                                }}
                            >
                                This is the information present in the third
                                section
                            </View>
                        </AccordionSection>
                    </Accordion>
                </View>
            </View>
        );
    },
};

WithAnimation.parameters = {
    chromatic: {
        // Disabling because we cannot visually test this in chromatic.
        disableSnapshot: true,
    },
};

/**
 * An Accordion with custom styles. The custom styles in this example
 * include a purple border and extra padding.
 * Note that the Accordion's border is different than the AccordionSection
 * border styles. Passing custom styles here will not affect the sections'
 * styles. If you want to change the corner kind of a single section,
 * that can be done using the `cornerKind` prop (as demonstrated here).
 * Passing in a custom border radius to the section is NOT recommended,
 * as it would cause the header's focus outline to no longer match the section.
 */
export const WithStyle: StoryComponentType = {
    render: () => {
        const customStyles = {
            border: `2px solid ${semanticColor.mastery.primary}`,
            padding: sizing.size_320,
        };

        return (
            <Accordion style={customStyles}>
                <AccordionSection
                    header="This section has a custom border radius at the top?"
                    cornerKind="square"
                >
                    Something
                </AccordionSection>
                <AccordionSection header="Just a section">
                    Something
                </AccordionSection>
            </Accordion>
        );
    },
};

/**
 * To use an Accordion with only one section, you must pass in an array
 * of one element. Another approach to displaying a single AccordionSection
 * can be to use the AccordionSection component directly (not as a child
 * of an Accordion).
 */
export const SingleSection: StoryComponentType = {
    render: () => {
        return (
            <Accordion>
                {[
                    <AccordionSection header="First section" key={0}>
                        This is the information present in the first section
                    </AccordionSection>,
                ]}
            </Accordion>
        );
    },
};

SingleSection.parameters = {
    chromatic: {
        // Disabling this story because it's just a usage demo,
        // not testing anything visual.
        disableSnapshot: true,
    },
};

/**
 * This is an example of an Accordion with many sections, as well as
 * a lot of content within each section.
 */
export const LongSections: StoryComponentType = {
    name: "Long sections (performance check)",
    render: function Render() {
        const [shown, setShown] = React.useState(false);

        return (
            <View>
                <Button onClick={() => setShown(!shown)} style={styles.button}>
                    {shown ? "Hide giant Accordion" : "Show giant Accordion"}
                </Button>
                {shown && (
                    <Accordion animated={true}>
                        {Array(20).fill(
                            <AccordionSection
                                header={`This is a section with a really, really, really,
                    really, really, really, really, really, really, really,
                    really, really, really, really, really, really, really,
                    really, really, really, really, really long header`}
                            >
                                <View>
                                    <img
                                        src="logo.svg"
                                        width="100%"
                                        alt="Wonder Blocks logo"
                                    />
                                    <Strut size={32} />
                                    <img
                                        src="logo.svg"
                                        width="100%"
                                        alt="Wonder Blocks logo"
                                    />
                                </View>
                            </AccordionSection>,
                        )}
                    </Accordion>
                )}
            </View>
        );
    },
};

/**
 * This is an example of an Accordion with a dropdown within each section.
 * This demonstrates how the accordion keyboard interactions do not interfere
 * with the dropdown's keyboard interactions.
 */
export const WithDropdown: StoryComponentType = {
    render: function Render() {
        const [value, setValue] = React.useState<any>(null);
        const [singleOpened, setSingleOpened] = React.useState(false);

        const [values, setValues] = React.useState<any>([]);
        const [multiOpened, setMultiOpened] = React.useState(false);

        const items = [
            <OptionItem label="Banana" value="banana" key={0} />,
            <OptionItem
                label="Strawberry"
                value="strawberry"
                disabled
                key={1}
            />,
            <OptionItem label="Pear" value="pear" key={2} />,
        ];

        return (
            <Accordion animated={true}>
                <AccordionSection header={`Single Select`}>
                    {/* Adding height because overflow hidden in sections. */}
                    <View style={singleOpened && {height: 200}}>
                        <SingleSelect
                            placeholder="Select an option"
                            selectedValue={value}
                            onChange={setValue}
                            opened={singleOpened}
                            onToggle={setSingleOpened}
                        >
                            {items}
                        </SingleSelect>
                    </View>
                </AccordionSection>
                <AccordionSection header={`Multi Select`}>
                    <View style={multiOpened && {height: 200}}>
                        <MultiSelect
                            selectedValues={values}
                            onChange={setValues}
                            opened={multiOpened}
                            onToggle={setMultiOpened}
                        >
                            {items}
                        </MultiSelect>
                    </View>
                </AccordionSection>
            </Accordion>
        );
    },
    parameters: {
        chromatic: {
            // Disabling because this doesn't test anything visual.
            disableSnapshot: true,
        },
    },
};

LongSections.parameters = {
    chromatic: {
        // Disabling because we cannot visually test this in chromatic.
        disableSnapshot: true,
    },
};

// This story can be used to visually check background color overflow behavior.
/**
 * Accordion has a white background color by default. If you want
 * to change the background color, you can pass in a custom style with
 * the desired background color into each individual AccordionSection.
 *
 * NOTE: Passing in a background color to the Accordion itself is NOT
 * recommended, because it will cause the color to overflow into the
 * corners of a rounded Accordion and between the individual sections
 * of a rounded-per-section Accordion.
 */
export const BackgroundColorExample: StoryComponentType = {
    render: () => {
        const accordionSectionStyle = {
            backgroundColor: semanticColor.core.background.instructive.subtle,
            // NOTE: This border color uses the opacity token to match the
            // background color. By default, the border color is
            // `fadedOffBlack16`, which is the HEX value of `offBlack16`.
            borderColor: semanticColor.core.border.neutral.subtle,
        };

        const sections = [
            <AccordionSection
                key="first"
                header="First section"
                style={accordionSectionStyle}
            >
                This is the information present in the first section
            </AccordionSection>,
            <AccordionSection
                key="second"
                header="Second section"
                style={accordionSectionStyle}
            >
                This is the information present in the second section
            </AccordionSection>,
            <AccordionSection
                key="third"
                header="Third section"
                style={accordionSectionStyle}
            >
                This is the information present in the third section
            </AccordionSection>,
        ];

        return (
            <>
                <Accordion cornerKind="rounded">{sections}</Accordion>
                <Strut size={24} />
                <Accordion cornerKind="square">{sections}</Accordion>
                <Strut size={24} />
                <Accordion cornerKind="rounded-per-section">
                    {sections}
                </Accordion>
            </>
        );
    },
};

BackgroundColorExample.globals = {
    backgrounds: {
        value: "neutralStrong",
    },
};

const mobile = "@media (max-width: 1023px)";

const styles = StyleSheet.create({
    sideBySide: {
        flexDirection: "row",

        [mobile]: {
            flexDirection: "column",
        },
    },
    fullWidth: {
        width: "100%",
    },
    space: {
        margin: sizing.size_080,
    },
    button: {
        width: "fit-content",
        marginBlockEnd: sizing.size_160,
    },
    controlButtons: {
        flexDirection: "row",
        gap: sizing.size_080,
        marginBlockEnd: sizing.size_160,
    },
});
