/**
 * Returns `true` when keyboard focus isn't on any element in the page: it's
 * on the body, or on an element that was removed from the DOM (e.g. a button
 * inside a modal that just closed).
 *
 * Launchers use this to return focus only when it was lost, so they don't
 * move focus away from an element that something else focused on purpose,
 * like another modal that opened as this one closed.
 */
export function isFocusLost(): boolean {
    const activeElement = document.activeElement;
    return (
        activeElement == null ||
        activeElement === document.body ||
        !activeElement.isConnected
    );
}
