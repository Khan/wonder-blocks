import * as React from "react";
import type {Meta, StoryObj} from "@storybook/react-vite";
import {action} from "storybook/actions";
import {expect, within} from "storybook/test";
import ComponentInfo from "../components/component-info";
import packageConfig from "../../packages/wonder-blocks-tabs/package.json";
import {
    Tab,
    TabItem,
    TabRenderProps,
    Tabs,
} from "@khanacademy/wonder-blocks-tabs";
import argTypes from "./tabs.argtypes";
import Button from "@khanacademy/wonder-blocks-button";
import Link from "@khanacademy/wonder-blocks-link";
import {TextField} from "@khanacademy/wonder-blocks-form";
import {View} from "@khanacademy/wonder-blocks-core";
import {Placeholder} from "../components/placeholder";
import {generateTabs, ControlledTabs} from "./tabs-utils";
import {semanticColor, sizing} from "@khanacademy/wonder-blocks-tokens";
import Tooltip from "@khanacademy/wonder-blocks-tooltip";
import {Popover, PopoverContent} from "@khanacademy/wonder-blocks-popover";
import {Icon, PhosphorIcon} from "@khanacademy/wonder-blocks-icon";
import {IconMappings} from "../wonder-blocks-icon/phosphor-icon.argtypes";

const tabs: TabItem[] = [
    {
        label: "Tab 1",
        id: "tab-1",
        panel: <Placeholder>Tab contents 1</Placeholder>,
    },
    {
        label: "Tab 2",
        id: "tab-2",
        panel: <Placeholder>Tab contents 2</Placeholder>,
    },
    {
        label: "Tab 3",
        id: "tab-3",
        panel: <Placeholder>Tab contents 3</Placeholder>,
    },
];

export default {
    title: "Packages / Tabs / ResponsiveTabs / Subcomponents / Tabs",
    component: Tabs,
    subcomponents: {Tab},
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
    args: {
        tabs,
        selectedTabId: tabs[0].id,
        "aria-label": "Tabs Example",
    },
    argTypes,
    render: ControlledTabs,
} as Meta<typeof Tabs>;

type StoryComponentType = StoryObj<typeof Tabs>;

export const Default: StoryComponentType = {
    args: {},
};

/**
 * When `activationMode` is set to `manual`, the tab will only be activated
 * via keyboard when a tab receives focus and is selected by pressing `Space`
 * or `Enter`.
 */
export const ManualActivation: StoryComponentType = {
    args: {
        activationMode: "manual",
    },
    parameters: {
        chromatic: {
            // Disabling because this doesn't test anything visual.
            disableSnapshot: true,
        },
    },
};

/**
 * When `activationMode` is set to `automatic`, the tab will be activated via
 * keyboard when a tab receives focus.
 */
export const AutomaticActivation: StoryComponentType = {
    args: {
        activationMode: "automatic",
    },
    parameters: {
        chromatic: {
            // Disabling because this doesn't test anything visual.
            disableSnapshot: true,
        },
    },
};

/**
 * Tab items support an `icon` prop to display in the tab. This should use a
 * `PhosphorIcon` or `Icon` component. Prefer using the `icon`
 * prop over providing a custom element in the `label` prop.
 */
export const WithIcons: StoryComponentType = {
    args: {
        tabs: [
            {
                label: "Tab 1",
                id: "tab-1",
                panel: <Placeholder>Tab contents 1</Placeholder>,
                icon: <PhosphorIcon icon={IconMappings.cookie} />,
            },
            {
                label: "Tab 2",
                id: "tab-2",
                panel: <Placeholder>Tab contents 2</Placeholder>,
                icon: <PhosphorIcon icon={IconMappings.iceCream} />,
            },
            {
                label: "Tab 3",
                id: "tab-3",
                panel: <Placeholder>Tab contents 3</Placeholder>,
                icon: (
                    <Icon>
                        <img src="logo.svg" alt="Wonder Blocks" />
                    </Icon>
                ),
            },
        ],
        selectedTabId: "tab-1",
    },
    parameters: {
        chromatic: {
            // Disabling because this doesn't test anything visual.
            disableSnapshot: true,
        },
    },
};

const ComponentWithInitialLoad = () => {
    const [isLoading, setIsLoading] = React.useState(true);

    React.useEffect(() => {
        // On mount, trigger setting loading to false after 5 seconds
        setTimeout(() => {
            setIsLoading(false);
        }, 5000);
    }, []);

    React.useEffect(() => {
        // Whenever isLoading changes, trigger setting loading to false after 5 seconds
        if (isLoading) {
            setTimeout(() => {
                setIsLoading(false);
            }, 5000);
        }
    }, [isLoading]);

    return (
        <div>
            {isLoading ? (
                <>Loading...</>
            ) : (
                <>
                    Loaded{" "}
                    <Button onClick={() => setIsLoading(true)}>
                        Reset Loading
                    </Button>
                </>
            )}
        </div>
    );
};

const ComponentWithInitialLoadWrapper = () => {
    return (
        <div>
            <ComponentWithInitialLoad />
        </div>
    );
};
/**
 * When a tab panel has focusable elements, pressing `Tab` from the tablist
 * will move focus to the first focusable element in the tab panel. If there
 * are no focusable elements in the active tab panel, the tab panel will be
 * focusable instead.
 *
 * Note: When any descendant elements of the tab panel change, the focusability
 * of the tab panel will be updated to reflect if it has focusable elements.
 * This applies to when the tab panel changes from having no
 * focusable elements in a loading state to having focusable elements once loading
 * is complete.
 */
export const WithFocusableContent: StoryComponentType = {
    render: function WithFocusableContent() {
        const [selectedTabId, setSelectedTabId] =
            React.useState("tab-wb-button");

        const tabs = [
            {
                label: "Content with WB Button",
                id: "tab-wb-button",
                panel: (
                    <div>
                        Tab contents with button{" "}
                        <Button>Focusable Button</Button>
                    </div>
                ),
            },
            {
                label: "Content with WB Link",
                id: "tab-wb-link",
                panel: (
                    <div>
                        Tab contents with link{" "}
                        <Link href="#link">Focusable Link</Link>
                    </div>
                ),
            },
            {
                label: "Content with WB TextField",
                id: "tab-wb-textfield",
                panel: (
                    <div>
                        Tab contents with WB TextField{" "}
                        <TextField
                            value=""
                            onChange={() => {}}
                            aria-label="Focusable TextField"
                        />
                    </div>
                ),
            },
            {
                label: "Content with button",
                id: "tab-button",
                panel: (
                    <div>
                        Tab contents with button{" "}
                        {/* eslint-disable-next-line @khanacademy/wonder-blocks/no-raw-button -- raw <button> is intentional here to verify focus management works with native HTML elements, not just WB components */}
                        <button>Focusable Button</button>
                    </div>
                ),
            },
            {
                label: "Content with link",
                id: "tab-link",
                panel: (
                    <div>
                        Tab contents with link{" "}
                        <a href="#link">Focusable Link</a>
                    </div>
                ),
            },
            {
                label: "Content with input",
                id: "tab-input",
                panel: (
                    <div>
                        Tab contents with input{" "}
                        <input type="text" aria-label="Focusable input" />
                    </div>
                ),
            },
            {
                label: "Content with no focusable elements",
                id: "tab-no-focusable-elements",
                panel: <div>No focusable elements. Tab panel is focusable</div>,
            },
            {
                label: "Content with no focusable elements at first",
                id: "tab-no-focusable-elements-at-first",
                panel: (
                    <View>
                        <ComponentWithInitialLoadWrapper />
                    </View>
                ),
            },
        ];
        return (
            <Tabs
                aria-label="Tabs Example"
                tabs={tabs}
                selectedTabId={selectedTabId}
                onTabSelected={setSelectedTabId}
            />
        );
    },
    parameters: {
        chromatic: {
            // Disabling because this doesn't test anything visual.
            disableSnapshot: true,
        },
    },
};

const PanelExample = ({label}: {label: string}) => {
    React.useEffect(() => {
        action(`Panel mounted`)(label);
    }, [label]);

    return <div>{label}</div>;
};

/**
 * The `animated` prop can be set to `true` to animate the current underline
 * indicator. By default, `animated` is set to `false`.
 */
export const Animated: StoryComponentType = {
    args: {
        animated: true,
    },
    parameters: {
        chromatic: {
            // Disabling because this doesn't test anything visual.
            disableSnapshot: true,
        },
    },
    play: async ({canvasElement}) => {
        // Arrange
        const canvas = within(canvasElement.ownerDocument.body);

        // Act
        const currentIndicator = await canvas.findByRole("presentation");
        const style = window.getComputedStyle(currentIndicator);

        // Assert
        await expect(style.transitionProperty).toMatch(/transform/);
    },
};

/**
 * When the `animated` prop is `false`, there is no animation when the current
 * tab changes.  By default, `animated` is set to `false`.
 */
export const AnimationsDisabled: StoryComponentType = {
    args: {
        animated: false,
    },
    parameters: {
        chromatic: {
            // Disabling because this doesn't test anything visual.
            disableSnapshot: true,
        },
    },
    play: async ({canvasElement}) => {
        // Arrange
        const canvas = within(canvasElement.ownerDocument.body);

        // Act
        const currentIndicator = await canvas.findByRole("presentation");
        const style = window.getComputedStyle(currentIndicator);

        // Assert
        await expect(style.transitionProperty).not.toMatch(/transform/);
    },
};

/**
 * When `mountAllPanels` is `false` or not set, the tab panels are cached and
 * only mounted once a tab is selected to prevent unnecessary mounting/unmounting
 * of tab panel contents.
 *
 * In this example, the panels contain components that print out a message in
 * the Storybook actions panel whenever it is mounted. Notice that a panel is
 * only mounted when it is selected the first time. Visiting a tab that has
 * already been selected will not cause the tab panel to be mounted again.
 */
export const PanelCaching: StoryComponentType = {
    args: {
        tabs: [
            {
                label: "Tab 1",
                id: "tab-1",
                panel: <PanelExample label="Tab 1" />,
            },
            {
                label: "Tab 2",
                id: "tab-2",
                panel: <PanelExample label="Tab 2" />,
            },
            {
                label: "Tab 3",
                id: "tab-3",
                panel: <PanelExample label="Tab 3" />,
            },
        ],
    },
    parameters: {
        chromatic: {
            // Disabling because this doesn't test anything visual.
            disableSnapshot: true,
        },
    },
};

/**
 * If you need to ensure that all tab panels are always in the DOM, you can
 * set the `mountAllPanels` prop to `true`. By default, `mountAllPanels` is
 * set to `false`.
 *
 * This is helpful for tabbed content that needs to be available in the DOM for
 * SEO purposes.
 *
 * In this example, the panels contain components that print out a message in
 * the Storybook actions panel whenever it is mounted. Notice that all panels
 * are mounted when the component mounts. And panels are not remounted when
 * switching tabs. When inspecting the DOM, you will also see that all the
 * panel contents are there.
 */
export const MountAllPanels: StoryComponentType = {
    args: {
        mountAllPanels: true,
        tabs: [
            {
                label: "Tab 1",
                id: "tab-1",
                panel: <PanelExample label="Tab 1" />,
            },
            {
                label: "Tab 2",
                id: "tab-2",
                panel: <PanelExample label="Tab 2" />,
            },
            {
                label: "Tab 3",
                id: "tab-3",
                panel: <PanelExample label="Tab 3" />,
            },
        ],
    },
    parameters: {
        chromatic: {
            // Disabling because this doesn't test anything visual.
            disableSnapshot: true,
        },
    },
};

/**
 * The following example shows how the `styles` prop can be used to apply
 * custom styles to different elements in the `Tabs` component.
 */
export const CustomStyles: StoryComponentType = {
    args: {
        // These styles are for demo purposes only. We use this story in the
        // visual regression tests to ensure that the custom styles are applied
        // correctly.
        styles: {
            root: {
                border: `2px solid ${semanticColor.learning.border.gems.default}`,
            },
            tablist: {
                backgroundColor:
                    semanticColor.core.background.instructive.subtle,
            },
            tabPanel: {
                backgroundColor: semanticColor.core.background.success.subtle,
            },
            tab: {
                backgroundColor: semanticColor.core.background.base.default,
            },
        },
        tabs: [
            {
                label: "Tab 1",
                id: "tab-1",
                panel: <div>Tab contents 1</div>,
            },
            {
                label: "Tab 2",
                id: "tab-2",
                panel: <div>Tab contents 2</div>,
            },
            {
                label: (
                    <View
                        style={{
                            backgroundColor:
                                semanticColor.core.background.base.strong,
                            color: semanticColor.core.foreground.knockout
                                .default,
                            fontStyle: "italic",
                        }}
                    >
                        Tab with custom style
                    </View>
                ),
                id: "tab-3",
                panel: (
                    <View
                        style={{
                            backgroundColor:
                                semanticColor.core.background.neutral.subtle,
                            fontStyle: "italic",
                        }}
                    >
                        Tab contents with custom style
                    </View>
                ),
            },
        ],
    },
};

/**
 * For specific use cases where the underlying tab element is wrapped
 * by another component (like a `Tooltip` or `Popover`), a render function
 * can be used with the `Tab` component instead. The render function
 * provides the tab props that should be applied to the `Tab` component.
 * You will also need to set a `key` on the root element of the render function
 * since the tabs are rendered in a loop.
 *
 * This story demonstrates how a render function could be used to wrap a `Tab`
 * component in a `Tooltip` and a `Popover`. Please test the accessibility for
 * your use case, especially around focus management, keyboard interactions, and
 * screenreader support!
 *
 * #### Current screenreader behaviour
 *
 * ##### Tooltips
 *
 * ###### ** Expected behaviour: ** The tooltip content is announced when the tab is focused.
 *
 * - Chrome + NVDA, Firefox + NVDA: Works as expected - the tooltip content is
 * announced when the tab is focused (both when a tooltip is already opened and
 * when it is not yet opened)
 * - Safari + VoiceOver: Only announces the tooltip content if the tooltip on
 * the tab was already opened. It does not announce the tooltip content when
 * focusing on a tab that opens a tooltip.
 *
 * ##### Popovers
 *
 * ###### ** Expected behaviour: ** Focusing on a tab with a popover will announce that it is expanded or collapsed.
 *
 * - Chrome + NVDA,Firefox + NVDA, Safari + VoiceOver: Works as expected - it is
 * announced that the tab is expanded or collapsed when it is focused.
 *
 * ###### ** Expected behaviour: ** A popover that is already opened is in the tab order
 *
 * - Chrome + NVDA, Firefox + NVDA, Safari + VoiceOver: The popover contents can
 * be tabbed to.
 * - The popover focus management is handled by the `Popover` component, see the
 * `Popover Accessibility` docs for more details.
 *
 * ###### ** Expected behaviour: ** Selecting a tab with a popover (using `Space` or `Enter`) will open the popover and update the selected tab.
 *
 * - Chrome + NVDA, Firefox + NVDA, Safari + VoiceOver: Works as expected - the
 * popover is opened and the selected tab is updated. The popover contents are
 * announced and can be interacted with.
 * - The popoverfocus management is handled by the `Popover` component, see the
 * `Popover Accessibility` docs for more details.
 */
export const TabLabelRenderFunction: StoryComponentType = {
    render: function TestComponent() {
        const tabs = [
            {
                label(tabProps: TabRenderProps) {
                    return (
                        <Tooltip
                            content="Contents for the tooltip"
                            key={tabProps.id}
                        >
                            <Tab {...tabProps}>Tab with a tooltip on it</Tab>
                        </Tooltip>
                    );
                },
                id: "tab-1",
                panel: <Placeholder>Tab contents 1</Placeholder>,
                icon: (
                    <PhosphorIcon
                        icon={IconMappings.cookie}
                        aria-label="Cookie"
                    />
                ),
            },
            {
                label(tabProps: TabRenderProps) {
                    return (
                        <Popover
                            initialFocusId="action-button"
                            content={
                                <PopoverContent
                                    title="Title"
                                    content="The popover content."
                                    closeButtonVisible
                                />
                            }
                            key={tabProps.id}
                            initialFocusDelay={100}
                        >
                            <Tab {...tabProps}>Tab with a Popover on it</Tab>
                        </Popover>
                    );
                },
                id: "tab-2",
                panel: <Placeholder>Tab contents 2</Placeholder>,
            },
            {
                label(tabProps: TabRenderProps) {
                    return (
                        <Tooltip
                            content="Contents for the tooltip"
                            opened={true}
                            key={tabProps.id}
                            placement="top"
                        >
                            <Tab {...tabProps}>Tab with an opened tooltip</Tab>
                        </Tooltip>
                    );
                },
                id: "tab-3",
                panel: <Placeholder>Tab contents 3</Placeholder>,
            },
            {
                label(tabProps: TabRenderProps) {
                    return (
                        <Popover
                            initialFocusId="action-button"
                            content={
                                <PopoverContent
                                    title="Title"
                                    content="The popover content."
                                    closeButtonVisible
                                />
                            }
                            opened={true}
                            key={tabProps.id}
                            placement="top"
                            initialFocusDelay={100}
                        >
                            <Tab {...tabProps}>Tab with an opened Popover</Tab>
                        </Popover>
                    );
                },
                id: "tab-4",
                panel: <Placeholder>Tab contents 4</Placeholder>,
            },
        ];
        return (
            <ControlledTabs
                aria-label="Test"
                tabs={tabs}
                selectedTabId={"tab-1"}
                styles={{
                    root: {
                        paddingBlock: sizing.size_960,
                        marginBlock: sizing.size_960,
                    },
                }}
            />
        );
    },
    parameters: {
        a11y: {
            config: {
                rules: [
                    {
                        // The "Tab with an opened Popover" example (tab-4)
                        // anchors an `opened` Popover to a tab inside the
                        // tablist. While the popover is open, floating-ui's
                        // `FloatingFocusManager` inserts a hidden
                        // `<span aria-owns="{floating-id}">` immediately after
                        // the anchor so screen readers place the popover next
                        // to its trigger in the virtual buffer. Because the
                        // anchor is a tab, that span lands inside the tablist
                        // and axe reports "Element has children which are not
                        // allowed: span[aria-owns]". The span is
                        // accessible-by-design, so the rule is disabled here.
                        //
                        // To reproduce: this story only (the popover must be
                        // open — the closed Popover on tab-2 does not render
                        // the span).
                        id: "aria-required-children",
                        enabled: false,
                    },
                ],
            },
        },
    },
};

/**
 * If an ancestor element of the `Tabs` component has `dir="rtl"`, the
 * keyboard arrow navigation will be reversed:
 * - `{ArrowRight}` will move focus to the previous tab
 * - `{ArrowLeft}` will move focus to the next tab
 *
 * `{Home}` continues to move focus to the first tab. `{End}` continues to move
 * focus to the last tab.
 */
export const RightToLeft: StoryComponentType = {
    args: {
        tabs: generateTabs(3, "Tab", false),
        selectedTabId: "tab-1",
    },
    parameters: {
        chromatic: {
            // Disabling because this doesn't test anything visual.
            disableSnapshot: true,
        },
    },
    globals: {
        direction: "rtl",
    },
};
