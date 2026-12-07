import * as React from "react";
import * as ReactDOM from "react-dom";
import {StyleSheet} from "aphrodite";

import {View} from "@khanacademy/wonder-blocks-core";
import {border, semanticColor, sizing} from "@khanacademy/wonder-blocks-tokens";
import {BodyText} from "@khanacademy/wonder-blocks-typography";

const styles = StyleSheet.create({
    // Shown above the modal (which uses z-index 1080), so the focused element
    // is visible while the modal is open. `FocusReadout` renders into a portal
    // on `document.body` so this z-index isn't limited by the stacking context
    // of a parent `View`.
    focusReadout: {
        position: "fixed",
        insetInlineStart: sizing.size_160,
        insetBlockEnd: sizing.size_160,
        zIndex: 2000,
        padding: sizing.size_080,
        background: semanticColor.core.background.base.default,
        border: `${border.width.thin} solid ${semanticColor.core.border.neutral.default}`,
        borderRadius: border.radius.radius_040,
    },
});

const describeElement = (element: Element | null): string => {
    if (!element || element === document.body) {
        return "<body> (focus is lost)";
    }
    const text = element.textContent?.trim();
    const label = element.getAttribute("aria-label");
    return `<${element.tagName.toLowerCase()}> ${label || text || ""}`.trim();
};

/**
 * Shows which element has focus, for the modal playtesting stories.
 *
 * Focus moving to `<body>` when an element is removed doesn't reliably fire
 * focus events, so this polls `document.activeElement`.
 */
export const FocusReadout = () => {
    const [focused, setFocused] = React.useState(() =>
        describeElement(document.activeElement),
    );

    React.useEffect(() => {
        const intervalId = window.setInterval(() => {
            setFocused(describeElement(document.activeElement));
        }, 100);
        return () => window.clearInterval(intervalId);
    }, []);

    return ReactDOM.createPortal(
        <View style={styles.focusReadout}>
            <BodyText size="small">
                <strong>Focused:</strong> {focused}
            </BodyText>
        </View>,
        document.body,
    );
};
