import * as React from "react";
import {StyleSheet} from "aphrodite";
import {MemoryRouter} from "react-router-dom";
import {
    CompatRouter,
    createMemoryRouter,
    Outlet,
    Route,
    RouterProvider,
    Routes,
    useViewTransitionState,
} from "react-router-dom-v5-compat";
import type {Meta, StoryObj} from "@storybook/react-vite";

import {View} from "@khanacademy/wonder-blocks-core";
import {PhosphorIcon} from "@khanacademy/wonder-blocks-icon";
import {Strut} from "@khanacademy/wonder-blocks-layout";
import {border, semanticColor, sizing} from "@khanacademy/wonder-blocks-tokens";
import {BodyText, Heading} from "@khanacademy/wonder-blocks-typography";
import Link from "@khanacademy/wonder-blocks-link";
import packageConfig from "../../packages/wonder-blocks-link/package.json";

import ComponentInfo from "../components/component-info";
import LinkArgTypes from "./link.argtypes";
import {IconMappings} from "../wonder-blocks-icon/phosphor-icon.argtypes";
import {actionStyles} from "@khanacademy/wonder-blocks-styles";

const meta = {
    title: "Packages / Link",
    component: Link,
    parameters: {
        chromatic: {
            // These stories are being tested in link-variants.stories.tsx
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
    argTypes: LinkArgTypes,
} satisfies Meta<typeof Link>;
export default meta;

type StoryComponentType = StoryObj<typeof Link>;

/**
 * By default the link uses a color that communicates the presence and meaning
 * of interaction.
 */
export const Default: StoryComponentType = {
    args: {
        href: "/",
        children: "The quick brown fox jumps over the lazy dog.",
    },
};

/**
 * When a link is external and target="_blank", the external icon is
 * automatically added to the end of the link. This indicates that the link will
 * open in a new tab.
 *
 * The icon's accessible name is built-in: "(opens in a new tab)". It can be
 * overridden using the `labels.externalIconAriaLabel` prop.
 */
export const OpensInANewTab: StoryComponentType = {
    render: (args) => (
        <View style={styles.container}>
            <Link href="https://cat-bounce.com/" target="_blank">
                This is an external link
            </Link>

            <Link
                href="https://cat-bounce.com/"
                target="_blank"
                labels={{
                    externalIconAriaLabel: "Custom label: Opens in a new tab!",
                }}
            >
                This is an external link with a custom aria-label for the
                external icon
            </Link>
        </View>
    ),
};

/**
 * Link can take an optional `startIcon` and/or `endIcon`. If `target="_blank"`
 * and an `endIcon` prop is passed in, then `endIcon` will override the default
 * `externalIcon`.
 */
export const StartAndEndIcons: StoryComponentType = {
    render: () => (
        <View>
            {/* Default (dark) */}
            <View style={{padding: sizing.size_240}}>
                <Link
                    href="#link"
                    startIcon={
                        <PhosphorIcon icon={IconMappings.plusCircleBold} />
                    }
                    style={styles.standaloneLinkWrapper}
                >
                    This link has a start icon
                </Link>
                <Link
                    href="#link"
                    endIcon={
                        <PhosphorIcon icon={IconMappings.magnifyingGlassBold} />
                    }
                    style={styles.standaloneLinkWrapper}
                >
                    This link has an end icon
                </Link>
                <Link
                    href="https://stuffonmycat.com/"
                    endIcon={<PhosphorIcon icon={IconMappings.infoBold} />}
                    target="_blank"
                    style={styles.standaloneLinkWrapper}
                >
                    This external link has an end icon that is overrides the
                    default external icon
                </Link>
                <Link
                    href="#link"
                    startIcon={
                        <PhosphorIcon icon={IconMappings.caretLeftBold} />
                    }
                    endIcon={
                        <PhosphorIcon icon={IconMappings.caretRightBold} />
                    }
                    style={styles.standaloneLinkWrapper}
                >
                    This link has a start icon and an end icon
                </Link>
                <Link
                    href="#link"
                    startIcon={
                        <PhosphorIcon icon={IconMappings.caretLeftBold} />
                    }
                    endIcon={
                        <PhosphorIcon icon={IconMappings.caretRightBold} />
                    }
                    style={styles.multiLine}
                >
                    This is a multi-line link with start and end icons
                </Link>
                <BodyText>
                    This is an inline{" "}
                    <Link
                        href="#link"
                        inline={true}
                        startIcon={
                            <PhosphorIcon icon={IconMappings.caretLeftBold} />
                        }
                    >
                        link with a start icon
                    </Link>{" "}
                    and an inline{" "}
                    <Link
                        href="#link"
                        inline={true}
                        target="_blank"
                        endIcon={
                            <PhosphorIcon icon={IconMappings.caretRightBold} />
                        }
                    >
                        link with an end icon
                    </Link>
                    .
                </BodyText>
            </View>
            {/* Light */}
            <View
                style={{
                    backgroundColor:
                        semanticColor.core.background.neutral.strong,
                    padding: sizing.size_240,
                }}
            >
                <Link
                    href="#link"
                    startIcon={
                        <PhosphorIcon icon={IconMappings.plusCircleBold} />
                    }
                    style={[styles.standaloneLinkWrapper, actionStyles.inverse]}
                >
                    This link has a start icon
                </Link>
                <Link
                    href="#link"
                    endIcon={
                        <PhosphorIcon icon={IconMappings.magnifyingGlassBold} />
                    }
                    style={[styles.standaloneLinkWrapper, actionStyles.inverse]}
                >
                    This link has an end icon
                </Link>
                <Link
                    href="https://stuffonmycat.com/"
                    endIcon={<PhosphorIcon icon={IconMappings.infoBold} />}
                    target="_blank"
                    style={[styles.standaloneLinkWrapper, actionStyles.inverse]}
                >
                    This external link has an end icon that is overrides the
                    default external icon
                </Link>
                <Link
                    href="#link"
                    startIcon={
                        <PhosphorIcon icon={IconMappings.caretLeftBold} />
                    }
                    endIcon={
                        <PhosphorIcon icon={IconMappings.caretRightBold} />
                    }
                    style={[styles.standaloneLinkWrapper, actionStyles.inverse]}
                >
                    This link has a start icon and an end icon
                </Link>
                <Link
                    href="#link"
                    startIcon={
                        <PhosphorIcon icon={IconMappings.caretLeftBold} />
                    }
                    endIcon={
                        <PhosphorIcon icon={IconMappings.caretRightBold} />
                    }
                    style={[styles.multiLine, actionStyles.inverse]}
                >
                    This is a multi-line link with start and end icons
                </Link>
                <BodyText
                    style={{
                        color: semanticColor.core.foreground.knockout.default,
                    }}
                >
                    This is an inline{" "}
                    <Link
                        href="#link"
                        startIcon={
                            <PhosphorIcon icon={IconMappings.caretLeftBold} />
                        }
                        inline={true}
                        style={actionStyles.inverse}
                    >
                        link with a start icon
                    </Link>{" "}
                    and an inline{" "}
                    <Link
                        href="#link"
                        endIcon={
                            <PhosphorIcon icon={IconMappings.caretRightBold} />
                        }
                        inline={true}
                        style={actionStyles.inverse}
                        target="_blank"
                    >
                        link with an end icon
                    </Link>
                    .
                </BodyText>
            </View>
        </View>
    ),
};

/**
 * Inline links include an underline to distinguish them from the surrounding
 * text. Make a link inline by setting the `inline` prop to `true`. It is
 * recommended to use inline links within paragraphs and sentences.
 */
export const Inline: StoryComponentType = {
    render: (args, {globals}) => (
        <BodyText
            style={{
                // Wraps the external link between "external" and "link". The
                // themes use fonts with different widths (Lato in "default",
                // Plus Jakarta Sans in the others), so each needs its own
                // width for the line to break there.
                width: globals.theme === "default" ? 536 : 564,
            }}
        >
            This is an inline{" "}
            <Link href="#link" inline={true}>
                regular link
            </Link>
            . In this sentence, there is also an inline{" "}
            <Link
                href="https://www.procatinator.com/"
                inline={true}
                target="_blank"
            >
                external link
            </Link>
            .
        </BodyText>
    ),
    parameters: {
        chromatic: {
            // Re-enable snapshots for this story since it shows the links in
            // the context of paragraphs.
            disableSnapshot: false,
        },
        pseudo: {visited: true},
    },
};

/**
 * Wonder Blocks Typography elements can be used with Links instead of plain
 * text. We recommend that `Typography` is always the parent element of `Link`
 * to avoid styling issues. Here, we have a `HeadingSmall` containing a `Link`
 */
export const WithTypography: StoryComponentType = {
    render: () => (
        <Heading size="medium">
            <Link href="#nonexistent-link" id="typography-link">
                Link inside a Heading element
            </Link>
        </Heading>
    ),
    parameters: {
        chromatic: {
            // Re-enable snapshots for this story since it's verifying that
            // the styles on typography elements are applied
            disableSnapshot: false,
        },
    },
};

/**
 * Link can take a `style` prop. Here, the Link has been given a style in which
 * the `color` field has been set to `semanticColor.status.critical.foreground`.
 */
export const WithStyle: StoryComponentType = {
    render: () => (
        <Link href="#link" style={styles.customLink}>
            This link has a style.
        </Link>
    ),
    parameters: {
        chromatic: {
            // Re-enable snapshots for this story since it's verifying that
            // custom styles are applied (one-off)
            disableSnapshot: false,
        },
    },
};

/**
 * If you want to navigate to an external URL and/or reload the window, make
 * sure to use `href` and `skipClientNav={true}`, as shown in this example.
 * **For navigation callbacks:** The `onClick`, `beforeNav`, and `safeWithNav`
 * props can be used to run callbacks when navigating to the new URL. Which prop
 * to use depends on the use case. See the [Button
 * documentation](/story/button-navigation-callbacks--before-nav-callbacks&viewMode=docs)
 * for details.
 */
export const Navigation: StoryComponentType = {
    render: () => (
        <MemoryRouter>
            <CompatRouter>
                <View>
                    <View style={styles.row}>
                        <Link
                            href="/foo"
                            style={styles.heading}
                            onClick={() => {
                                // eslint-disable-next-line no-console
                                console.log("I'm still on the same page!");
                            }}
                        >
                            <BodyText weight="bold">
                                Uses Client-side Nav
                            </BodyText>
                        </Link>
                        <Link
                            href="/iframe.html?id=link--default&viewMode=story"
                            style={styles.heading}
                            skipClientNav
                        >
                            <BodyText weight="bold">
                                Avoids Client-side Nav
                            </BodyText>
                        </Link>
                    </View>
                    <View style={styles.navigation}>
                        <Routes>
                            <Route
                                path="/foo"
                                element={
                                    <View id="foo">
                                        The first link does client-side
                                        navigation here.
                                    </View>
                                }
                            />
                            <Route
                                path="*"
                                element={
                                    <View>See navigation changes here</View>
                                }
                            />
                        </Routes>
                    </View>
                </View>
            </CompatRouter>
        </MemoryRouter>
    ),
};

/**
 * An example of a React Router root component.
 */
function Layout() {
    return (
        <View>
            <View style={styles.row}>
                <Link href="/one" style={styles.heading} viewTransition>
                    <BodyText weight="bold">First Page</BodyText>
                </Link>
                <Link href="/two" style={styles.heading} viewTransition>
                    <BodyText weight="bold">Second Page</BodyText>
                </Link>
            </View>
            <View style={[styles.navigation]}>
                <Outlet />
            </View>
        </View>
    );
}

/**
 * `Link` can be used with `viewTransition` to animate between pages. The
 * `viewTransition` prop is a boolean that indicates whether the link should use
 * the View Transition API. See the [View Transition API
 * documentation](https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API)
 * for more information.
 *
 * This example uses the ReactRouter's `useViewTransitionState` hook to
 * determine if the link is currently transitioning, then applies the
 * `viewTransitionName` style to the link and the card. The `viewTransitionName`
 * style is a CSS property that specifies the name of the transition. The
 * transition name is used to match the elements that should be animated between
 * the two pages.
 *
 * You can take a look at the code snippet below to see how this example works
 * (click on the "Show code" button).
 */
export const ViewTransition: StoryComponentType = {
    name: "ViewTransition",
    // NOTE: This story is not a part of the main storybook. It is created this
    // way to allow including the whole code snippet and avoid recreating the
    // FirstPage and SecondPage components in the storybook's render cycle.
    decorators: [
        () => {
            function FirstPage() {
                const to = "/two";
                const isTransitioning = useViewTransitionState(to);

                return (
                    <View
                        style={[
                            styles.card,
                            {
                                width: "fit-content",
                                // 1️⃣ A transition name is only applied when
                                // the link is clicked (transition starts)👇.
                                viewTransitionName: isTransitioning
                                    ? "card-expand"
                                    : "none",
                            },
                        ]}
                    >
                        <BodyText>
                            The first link opens the second tab.
                        </BodyText>

                        <Link
                            href={to}
                            viewTransition
                            style={{
                                viewTransitionName: isTransitioning
                                    ? "card-link"
                                    : "none",
                            }}
                            startIcon={
                                <PhosphorIcon
                                    icon={IconMappings.caretRightBold}
                                />
                            }
                        >
                            Go to second page
                        </Link>
                    </View>
                );
            }

            function SecondPage() {
                const to = "/one";
                const isTransitioning = useViewTransitionState(to);

                return (
                    <View
                        style={[
                            styles.card,
                            {
                                // 2️⃣ This is how View Transitions connect
                                // elements between pages (using the same
                                // name)👇.
                                viewTransitionName: isTransitioning
                                    ? "card-expand"
                                    : "none",
                                // 3️⃣ Any CSS properties that change are
                                // transitioned between states/pages 👇.
                                width: 480,
                                height: 400,
                                justifyContent: "space-between",
                                marginInline: "auto",
                            },
                        ]}
                    >
                        <Heading size="large">This is the Detail page</Heading>
                        <img
                            src="./km-ready.svg"
                            alt="detail screenshot"
                            height={150}
                        />
                        <Link
                            href={to}
                            style={[
                                {
                                    // 4️⃣ We can assign different VT names in
                                    // any page, so different DOM elements can
                                    // have different transitions 👇.
                                    viewTransitionName: isTransitioning
                                        ? "card-link"
                                        : "none",
                                    alignSelf: "flex-end",
                                },
                            ]}
                            viewTransition
                            startIcon={
                                <PhosphorIcon
                                    icon={IconMappings.caretLeftBold}
                                />
                            }
                        >
                            Go back to first page
                        </Link>
                    </View>
                );
            }

            const router = createMemoryRouter(
                [
                    {
                        path: "/",
                        element: <Layout />,
                        children: [
                            {path: "/one", element: <FirstPage />},
                            {path: "/two", element: <SecondPage />},
                        ],
                    },
                ],
                {
                    initialEntries: ["/", "/one"],
                    initialIndex: 1,
                },
            );
            return <RouterProvider router={router} />;
        },
    ],
};

/**
 * Link can take a title prop. Give a link a title by setting the `title` prop
 * to a string. Hover over the link to see its title.
 */
export const WithTitle: StoryComponentType = {
    render: () => (
        <BodyText>
            <Link href="#link" title="I am a title 😎">
                This link has a title.
            </Link>
        </BodyText>
    ),
};

/**
 * Link can take a `state` prop that adds persistent client side routing state
 * to the next location. See https://reactrouter.com/api/components/Link#state
 */
export const WithState: StoryComponentType = {
    render: () => (
        <MemoryRouter>
            <CompatRouter>
                <View>
                    <Link href="/foo" state={{from: "wonder-blocks-link"}}>
                        Link with state
                    </Link>
                </View>
            </CompatRouter>
        </MemoryRouter>
    ),
};

/**
 * `Link` guarantees a minimum 24x24 pointer target, satisfying
 * [WCAG 2.5.8 (Target Size, Minimum)](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html).
 * The hit area is expanded with a transparent `::before` pseudo-element rather
 * than by growing the element, so the visual layout is unchanged. Note that
 * this also makes the link a containing block (`position: relative`).
 *
 * This applies to standalone links only. `inline` links are exempt: WCAG 2.5.8
 * excludes targets whose size is constrained by the line-height of the
 * surrounding text, and expanding an inline link would steal clicks from
 * adjacent lines. The `disableMinTargetSize` prop opts a standalone link out,
 * which is useful when the expanded hit area would overlap an adjacent target.
 */
export const MinimumTargetSize: StoryComponentType = {
    render: () => (
        <View style={{gap: sizing.size_160}}>
            <View style={styles.standaloneLinkWrapper}>
                <Link href="#link">Standalone link (24px hit area)</Link>
            </View>
            <View style={styles.standaloneLinkWrapper}>
                <Link href="#link" disableMinTargetSize={true}>
                    Standalone link (hit area disabled)
                </Link>
            </View>
            <BodyText>
                An{" "}
                <Link href="#link" inline={true}>
                    inline link
                </Link>{" "}
                inside a sentence keeps its natural height, so it never steals
                clicks from the lines above or below it.
            </BodyText>
        </View>
    ),
};

/**
 * When in the right-to-left direction, `startIcon` / `endIcon` placement flips
 * via logical layout, and directional caret glyphs mirror via PhosphorIcon.
 * Pass the same LTR-facing icons as elsewhere — do not swap left/right carets
 * for RTL (that double-flips with auto-mirroring).
 */
export const RightToLeftWithIcons: StoryComponentType = {
    render: () => (
        <View style={{padding: sizing.size_160}}>
            <View dir="rtl">
                <Link
                    href="/"
                    startIcon={
                        <PhosphorIcon icon={IconMappings.caretLeftBold} />
                    }
                >
                    هذا الرابط مكتوب باللغة العربية
                </Link>
                <Strut size={16} />
                <Link
                    href="/"
                    endIcon={
                        <PhosphorIcon icon={IconMappings.caretRightBold} />
                    }
                >
                    هذا الرابط مكتوب باللغة العربية
                </Link>
                <Strut size={16} />
                <Link
                    href="/"
                    startIcon={
                        <PhosphorIcon icon={IconMappings.caretLeftBold} />
                    }
                    endIcon={
                        <PhosphorIcon icon={IconMappings.caretRightBold} />
                    }
                >
                    هذا الرابط مكتوب باللغة العربية
                </Link>
            </View>
        </View>
    ),
    parameters: {
        chromatic: {
            // Re-enable snapshots for this story since it's RTL
            disableSnapshot: false,
        },
    },
};

const styles = StyleSheet.create({
    heading: {
        marginInlineEnd: sizing.size_240,
    },
    navigation: {
        border: `1px dashed ${semanticColor.core.border.neutral.subtle}`,
        marginBlockStart: sizing.size_240,
        padding: sizing.size_240,
    },
    customLink: {
        color: semanticColor.status.critical.foreground,
    },
    row: {
        flexDirection: "row",
        alignItems: "center",
    },
    standaloneLinkWrapper: {
        // Use inline-block so the outline wraps only the text
        // instead of taking the full width of the parent
        // container.
        display: "inline-block",
        marginBlockEnd: sizing.size_080,
    },

    multiLine: {
        display: "inline-block",
        marginBlockEnd: sizing.size_080,
        maxInlineSize: "15%",
    },
    card: {
        background: semanticColor.core.background.base.subtle,
        border: `${border.width.thin} solid ${semanticColor.core.border.neutral.subtle}`,
        borderRadius: border.radius.radius_040,
        width: "100%",
        height: "100%",
        padding: sizing.size_160,
    },
    container: {
        gap: sizing.size_200,
    },
});
