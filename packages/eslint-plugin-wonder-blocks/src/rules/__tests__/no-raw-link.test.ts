import {RuleTester} from "@typescript-eslint/rule-tester";

import {rules} from "..";
import {ruleTesterConfig} from "./rule-tester-config";

const ruleTester = new RuleTester(ruleTesterConfig);

const ruleName = "no-raw-link";
const rule = rules[ruleName];

ruleTester.run(ruleName, rule, {
    valid: [
        // Non-anchor elements are not flagged
        {code: `<div />`},
        {code: `<span>text</span>`},
        {code: `<link rel="stylesheet" href="/styles.css" />`},
        // Anchors without href are anchor targets, not links
        {code: `<a id="section-1" />`},
        {code: `<a name="top">Top</a>`},
        // Links inside SVG can't use WB Link
        {code: `<svg><a href="#x"><circle /></a></svg>`},
        {code: `<svg><g><a href="/x"><rect /></a></g></svg>`},
        {
            code: `
                const StyledA = addStyle("a");
                function C() { return <svg><StyledA href="/x"><rect /></StyledA></svg>; }
            `,
        },
        // WB components with href are allowed
        {code: `<Link href="/courses">Courses</Link>`},
        {code: `<Button href="/signup">Sign up</Button>`},
        {
            code: `<IconButton href="/settings" icon={icon} aria-label="Settings" />`,
        },
        {code: `<Link href="https://example.com" target="_blank">Docs</Link>`},
        {code: `<Clickable href="/courses">{() => "Courses"}</Clickable>`},
        // Member expressions (e.g. namespaced components) are not flagged
        {code: `<Foo.a href="/x">x</Foo.a>`},
        // addStyle of other elements is allowed
        {
            code: `
                const StyledDiv = addStyle("div");
                function C() { return <StyledDiv href="/x" />; }
            `,
        },
        // addStyle("a") without href is allowed
        {
            code: `
                const StyledAnchor = addStyle("a");
                function C() { return <StyledAnchor id="target" />; }
            `,
        },
    ],
    invalid: [
        {
            code: `<a href="/courses">Courses</a>`,
            errors: [{messageId: "noRawLink", data: {element: "<a>"}}],
        },
        {
            code: `<a href={url}>Courses</a>`,
            errors: [{messageId: "noRawLink", data: {element: "<a>"}}],
        },
        {
            code: `<a href="https://example.com" target="_blank" rel="noopener noreferrer">Docs</a>`,
            errors: [{messageId: "noRawLink", data: {element: "<a>"}}],
        },
        {
            code: `<a href="#main" className={css(styles.skipLink)}>Skip to content</a>`,
            errors: [{messageId: "noRawLink", data: {element: "<a>"}}],
        },
        {
            code: `<a href="mailto:help@example.com" />`,
            errors: [{messageId: "noRawLink", data: {element: "<a>"}}],
        },
        // HTML inside <foreignObject> is reported, even within an SVG
        {
            code: `<svg><foreignObject><a href="/x">x</a></foreignObject></svg>`,
            errors: [{messageId: "noRawLink", data: {element: "<a>"}}],
        },
        {
            code: `
                const StyledLink = addStyle("a");
                function C() { return <StyledLink href="/x">x</StyledLink>; }
            `,
            errors: [{messageId: "noRawLink", data: {element: "<StyledLink>"}}],
        },
        // addStyle("a") declared below where it's used
        {
            code: `
                function C() { return <StyledLink href="/x">x</StyledLink>; }
                const StyledLink = addStyle("a");
            `,
            errors: [{messageId: "noRawLink", data: {element: "<StyledLink>"}}],
        },
        // Any href attribute counts, even one that's undefined
        {
            code: `<a href={undefined}>Courses</a>`,
            errors: [{messageId: "noRawLink", data: {element: "<a>"}}],
        },
        {
            code: `
                function C() {
                    return (
                        <nav>
                            <a href="/one">One</a>
                            <a href="/two">Two</a>
                        </nav>
                    );
                }
            `,
            errors: [
                {messageId: "noRawLink", data: {element: "<a>"}},
                {messageId: "noRawLink", data: {element: "<a>"}},
            ],
        },
    ],
});
