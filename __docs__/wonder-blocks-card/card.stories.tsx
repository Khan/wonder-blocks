import * as React from "react";
import {StyleSheet} from "aphrodite";
import type {Meta, StoryObj} from "@storybook/react-vite";

import infoIcon from "@phosphor-icons/core/bold/info-bold.svg";
import {addStyle, View} from "@khanacademy/wonder-blocks-core";
import Button from "@khanacademy/wonder-blocks-button";
import {font, semanticColor, sizing} from "@khanacademy/wonder-blocks-tokens";
import {GemIcon, Icon, PhosphorIcon} from "@khanacademy/wonder-blocks-icon";

import packageConfig from "../../packages/wonder-blocks-card/package.json";
import {Card} from "@khanacademy/wonder-blocks-card";
import {BodyText, Heading} from "@khanacademy/wonder-blocks-typography";

import ComponentInfo from "../components/component-info";
import CardArgTypes from "./card.argtypes";
import {GemBadge} from "@khanacademy/wonder-blocks-badge";
import Link from "@khanacademy/wonder-blocks-link";
import eotBackgroundPattern from "../../static/EOT-Background-pattern.svg";
import eotIcon from "../../static/EOT-Icon.svg";
import blooketShapes from "../../static/Blooket-shapes.svg";

type StoryComponentType = StoryObj<typeof Card>;

const StyledImg = addStyle("img");

export default {
    title: "Packages / Card",
    component: Card,
    argTypes: CardArgTypes,
    parameters: {
        docs: {
            description: {
                component: null,
            },
            source: {
                // See https://github.com/storybookjs/storybook/issues/12596
                excludeDecorators: true,
            },
            subtitle: (
                <ComponentInfo
                    name={packageConfig.name}
                    version={packageConfig.version}
                />
            ),
        },
    },
    decorators: [(Story): React.ReactElement => <View>{Story()}</View>],
} as Meta<typeof Card>;

/**
 * The most basic Card has simple contents as `children`.
 */
export const DefaultCard: StoryComponentType = {
    render: (args) => (
        <Card styles={{root: styles.card}} {...args}>
            <Heading>Some Contents</Heading>
            <BodyText>This is a basic card.</BodyText>
        </Card>
    ),
    parameters: {},
};

/**
 * The Gem Challenge Card has more complex content structure including icons,
 * badges, tabular data, and multiple buttons.
 */
export const GemCard: StoryComponentType = {
    args: {},
    parameters: {
        chromatic: {disableSnapshot: true}, // disable snapshot since it is mostly custom contents
    },
    render: () => (
        <Card styles={{root: styles.card}}>
            <View style={[styles.gemRow, styles.gemHeaderRow]}>
                <View style={styles.gemColumn}>
                    <View style={styles.gemRow}>
                        <Heading tag="h3" size="large">
                            Gem challenge
                        </Heading>
                        <PhosphorIcon
                            icon={infoIcon}
                            size="small"
                            color={semanticColor.feedback.info.strong.icon}
                        />
                    </View>
                    <GemBadge label="30 days left" showIcon={false} />
                </View>
                <View style={styles.gemIcon}>
                    <Icon size="large">
                        <GemIcon aria-label="Gem" />
                    </Icon>
                </View>
            </View>
            <View style={styles.gemColumn}>
                {/* progress bar here */}
                <View style={styles.gemRow}>
                    <BodyText size="small" style={{marginInlineEnd: "auto"}}>
                        Class gems
                    </BodyText>
                    <BodyText>
                        <span>0</span> of <span>1500</span>
                    </BodyText>
                </View>
                <View style={styles.gemRow}>
                    <BodyText size="small" style={{marginInlineEnd: "auto"}}>
                        Remaining
                    </BodyText>
                    <BodyText>
                        <span>1500</span>
                    </BodyText>
                </View>
                <View style={styles.gemRow}>
                    <BodyText size="small" style={{marginInlineEnd: "auto"}}>
                        Reward
                    </BodyText>
                    {/* eslint-disable-next-line jsx-a11y/anchor-is-valid */}
                    <Link href="#" style={{fontSize: font.body.size.small}}>
                        Set Reward
                    </Link>
                </View>
                <Button kind="secondary">Learn more about gems</Button>
                <Button kind="tertiary">View previous challenges</Button>
            </View>
        </Card>
    ),
};

/**
 * Cards also have the option to display a "close" button that can dismiss the card from the DOM.
 *
 * The dismiss button has a built-in accessible name ("Close"). It can be
 * overridden using the `labels.dismissButtonAriaLabel` prop.
 *
 * If a Card is removed onDismiss, focus should be moved to a wrapper or neighoring interactive element.
 */
export const WithDismissButton: StoryComponentType = {
    parameters: {
        chromatic: {disableSnapshot: true}, // disable snapshot since it is covered by the testing snapshots stories
    },
    render: () => {
        const CardWithRef = ({
            dismissButtonAriaLabel,
            heading,
        }: {
            dismissButtonAriaLabel?: string;
            heading: string;
        }) => {
            const bodyId = React.useId();
            const wrapperRef = React.useRef<HTMLDivElement>(null);
            const cardRef = React.useRef<HTMLDivElement>(null);
            const onDismiss = () => {
                // Remove the card from the DOM
                cardRef.current?.remove();

                // Ensure focus is handled gracefully across browsers
                wrapperRef.current?.focus();
            };

            return (
                <View ref={wrapperRef} tabIndex={-1}>
                    <Card
                        labels={{
                            dismissButtonAriaLabel,
                            dismissButtonAriaDescribedBy: bodyId,
                        }}
                        onDismiss={onDismiss}
                        ref={cardRef}
                        styles={{root: styles.card}}
                    >
                        <Heading>{heading}</Heading>
                        <BodyText id={bodyId}>
                            This is a card with a close button. Click the button
                            to dismiss.
                        </BodyText>
                    </Card>
                </View>
            );
        };

        return (
            <View style={{gap: sizing.size_160}}>
                <CardWithRef heading="Dismissable Card" />
                <CardWithRef
                    heading="Dismissable Card with a custom dismiss button label"
                    dismissButtonAriaLabel="Dismiss"
                />
            </View>
        );
    },
};
/**
 * Cards can be marked up with different HTML tags via the `tag` prop.
 *
 * Any HTML tag is allowed except for `button` and `a` tags, which should use
 * Wonder Blocks Button and Link components as children instead.
 *
 * When using `section` or `figure` tags, a label must be provided for accessibility
 * via the `labels.cardAriaLabel` prop.
 *
 * See the "In a Stack" story for an example of using listitems with Cards.
 */
export const WithTag: StoryComponentType = {
    parameters: {
        chromatic: {disableSnapshot: true}, // disable snapshot since doesn't have a meaningful visual effect
    },
    render: () => (
        <View tag="ul">
            <Card tag="li" styles={{root: styles.card}}>
                <Heading>Card 1</Heading>
            </Card>
            <Card tag="li" styles={{root: styles.card}}>
                <Heading>Card 2</Heading>
            </Card>
        </View>
    ),
};

/**
 * Avoid using a CSS background image with text placed on top. In dark mode the
 * image stays the same while the text color inverts, which can make the text
 * illegible.
 *
 * Instead, paint the card with a semantic background color and layer the
 * background pattern on top with a CSS `mask-image` filled with a semantic
 * color token. This way both the background color and the pattern adapt across
 * themes, keeping the text legible. See the
 * [Dark Mode best practices](./?path=/docs/best-practices-dark-mode--docs) for
 * more details.
 */
export const WithBackgroundImage: StoryComponentType = {
    render: () => (
        <Card styles={{root: [styles.card, styles.eotCard]}}>
            <View style={styles.eotPattern} tag="span" aria-hidden={true} />
            <View
                style={{
                    alignItems: "center",
                }}
            >
                <Heading size="small" style={styles.eotCardText}>
                    Practice
                </Heading>
                <img
                    src={eotIcon}
                    alt=""
                    style={{maxInlineSize: sizing.size_640}}
                />
                <Heading
                    size="small"
                    weight="semi"
                    tag="h3"
                    style={styles.eotCardText}
                >
                    Proficient
                </Heading>
                <Heading size="xxlarge" tag="h4" style={styles.eotCardText}>
                    100%
                </Heading>
            </View>
        </Card>
    ),
};

/**
 * When a card has a decorative header illustration, avoid painting it with a
 * CSS background image: it stays the same in dark mode while the rest of the
 * card adapts, so the header can look out of place.
 *
 * Instead, paint the header with a semantic background color and place the
 * illustration on top as a decorative (`aria-hidden`) graphic. The illustration
 * has its baked-in background removed so the semantic color shows through and
 * adapts across themes. See the
 * [Dark Mode best practices](./?path=/docs/best-practices-dark-mode--docs) for
 * more details.
 */
export const WithSplitBackgroundImage: StoryComponentType = {
    render: () => (
        <Card paddingSize="none" styles={{root: styles.card}}>
            <View style={styles.blooketStrip}>
                <StyledImg
                    src={blooketShapes}
                    alt=""
                    aria-hidden={true}
                    style={styles.blooketShapes}
                />
            </View>
            <View
                style={{
                    padding: sizing.size_160,
                }}
            >
                <Heading size="medium">Khanmigo and Blooket</Heading>
                <BodyText>
                    Gamify learning without adding more work to your plate!
                </BodyText>
                <View
                    style={{
                        insetBlockStart: sizing.size_160,
                        marginBlockEnd: sizing.size_160,
                        flexDirection: "unset",
                    }}
                >
                    <Button kind="secondary">Try it out</Button>
                </View>
            </View>
        </Card>
    ),
};

export const InAStack: StoryComponentType = {
    parameters: {
        chromatic: {disableSnapshot: true}, // disable snapshot since doesn't have a meaningful visual effect
    },
    render: () => (
        <>
            <Heading>Cards in a stack</Heading>
            <View tag="ul">
                <View tag="li" style={styles.stackedCard}>
                    <Card styles={{root: styles.card}}>
                        <Heading>Active Card</Heading>
                        <Button>CTA</Button>
                    </Card>
                </View>
                <View tag="li" style={[styles.stackedCard, styles.dimmed]}>
                    <Card inert={true} styles={{root: styles.card}}>
                        <Heading>Inactive Card</Heading>
                        <Button>CTA</Button>
                    </Card>
                </View>
            </View>
        </>
    ),
};

export const InAGrid: StoryComponentType = {
    parameters: {
        chromatic: {disableSnapshot: true}, // disable snapshot since doesn't have a meaningful visual effect
    },
    render: () => (
        <>
            <Heading>Cards in a grid</Heading>
            <View
                style={[
                    styles.gemRow,
                    {flexWrap: "wrap", gap: sizing.size_100},
                ]}
            >
                <Card styles={{root: styles.card}}>
                    <Heading>Card 1</Heading>
                    <BodyText>This is a basic card.</BodyText>
                </Card>
                <Card styles={{root: styles.card}}>
                    <Heading>Card 2</Heading>
                    <BodyText>This is a basic card.</BodyText>
                </Card>
                <Card styles={{root: styles.card}}>
                    <Heading>Card 3</Heading>
                    <BodyText>This is a basic card.</BodyText>
                </Card>
                <Card styles={{root: styles.card}}>
                    <Heading>Card 4</Heading>
                    <BodyText>This is a basic card.</BodyText>
                </Card>
            </View>
        </>
    ),
};

export const WithStyleProps: StoryComponentType = {
    render: () => (
        <>
            <Heading>Style props</Heading>
            <View tag="ul">
                <Card
                    styles={{root: styles.card}}
                    tag="li"
                    borderRadius="small"
                >
                    <Heading>borderRadius=small</Heading>
                </Card>
                <Card
                    tag="li"
                    styles={{root: styles.card}}
                    paddingSize="medium"
                >
                    <Heading>paddingSize=medium</Heading>
                </Card>
                <Card
                    tag="li"
                    styles={{root: styles.card}}
                    background="base-subtle"
                >
                    <Heading>background=base-subtle</Heading>
                </Card>
                <Card tag="li" styles={{root: styles.card}} elevation="low">
                    <Heading>elevation=low</Heading>
                </Card>
            </View>
        </>
    ),
};

const styles = StyleSheet.create({
    card: {
        gap: sizing.size_100,
        marginBlockEnd: sizing.size_100,
        width: 320,
    },
    gemRow: {
        flexDirection: "row",
        gap: sizing.size_080,
    },
    gemColumn: {
        flexDirection: "column",
        gap: sizing.size_080,
    },
    gemIcon: {
        alignItems: "center",
        marginInlineStart: "auto",
        width: sizing.size_560,
    },
    gemHeaderRow: {
        marginBlockEnd: sizing.size_160,
    },
    stackedCard: {
        listStyle: "none",
        position: "absolute",
        padding: 0,
        margin: 0,
        width: 320,
    },
    dimmed: {
        opacity: "0.5",
        zIndex: -1,
        marginBlockStart: sizing.size_240,
        marginInlineStart: sizing.size_240,
    },
    eotCardText: {
        marginBlockStart: sizing.size_160,
        marginBlockEnd: sizing.size_160,
    },
    eotCard: {
        position: "relative",
        overflow: "hidden",
        backgroundColor:
            semanticColor.graphics.progress.complete.background.default,
    },
    eotPattern: {
        position: "absolute",
        insetBlockStart: 0,
        insetBlockEnd: 0,
        insetInlineStart: 0,
        insetInlineEnd: 0,
        backgroundColor:
            semanticColor.graphics.progress.complete.background.subtle,
        maskImage: `url(${eotBackgroundPattern})`,
        maskRepeat: "no-repeat",
        maskSize: "cover",
        zIndex: -1,
    },
    blooketStrip: {
        position: "relative",
        overflow: "hidden",
        blockSize: 156,
        backgroundColor: semanticColor.core.background.base.subtle,
    },
    blooketShapes: {
        position: "absolute",
        insetBlockStart: 0,
        insetBlockEnd: 0,
        insetInlineStart: 0,
        insetInlineEnd: 0,
        inlineSize: "100%",
        blockSize: "100%",
        objectFit: "cover",
    },
});
