/**
 * ARIA attributes that hold a space-separated list of ids. The trigger's own
 * ids are kept, and the injected ones are added to them.
 */
const ID_LIST_ATTRIBUTES = new Set([
    "aria-controls",
    "aria-describedby",
    "aria-labelledby",
]);

/**
 * ARIA attributes where the trigger's own value takes precedence, since the
 * trigger may know better (e.g. a popover that contains a `grid` sets
 * `aria-haspopup="grid"`).
 */
const OWN_VALUE_ATTRIBUTES = new Set(["aria-haspopup"]);

/**
 * Returns the value if it is a string, or `undefined` otherwise.
 */
function asString(value: unknown): string | undefined {
    return typeof value === "string" ? value : undefined;
}

/**
 * Joins two space-separated id lists, without duplicates. Returns `undefined`
 * when there are no ids.
 */
function joinIds(
    first: string | undefined,
    second: string | undefined,
): string | undefined {
    const ids = new Set(
        [first, second]
            .flatMap((list) => list?.split(/\s+/) ?? [])
            .filter(Boolean),
    );
    return ids.size > 0 ? [...ids].join(" ") : undefined;
}

/**
 * Merges the props `Floating` injects into a trigger (e.g. the ones
 * floating-ui's `useRole` returns) with the trigger's own props, so that the
 * trigger's own ARIA attributes aren't lost:
 *
 * - Id lists (`aria-describedby`, `aria-controls`, `aria-labelledby`) keep the
 *   trigger's own ids and add the injected ones.
 * - `aria-haspopup` keeps the trigger's own value, if it has one.
 * - Other ARIA attributes (e.g. `aria-expanded`) use the injected value, unless
 *   it is `undefined`, in which case the trigger's own value is kept.
 *
 * Props that aren't ARIA attributes are returned as injected.
 *
 * @param ownProps The trigger's own props.
 * @param injectedProps The props to inject into the trigger.
 * @returns The props to pass to the trigger (e.g. with `React.cloneElement`).
 */
export function mergeAriaProps(
    ownProps: Record<string, unknown>,
    injectedProps: Record<string, unknown>,
): Record<string, unknown> {
    const merged: Record<string, unknown> = {};

    for (const [key, injected] of Object.entries(injectedProps)) {
        if (!key.startsWith("aria-")) {
            merged[key] = injected;
            continue;
        }

        const own = ownProps[key];

        if (ID_LIST_ATTRIBUTES.has(key)) {
            merged[key] = joinIds(asString(own), asString(injected));
        } else if (OWN_VALUE_ATTRIBUTES.has(key)) {
            merged[key] = own ?? injected;
        } else {
            merged[key] = injected ?? own;
        }
    }

    return merged;
}
