/**
 * Types for the parts of `jest-axe` that we use. We don't use `@types/jest-axe`
 * because it depends on `@types/jest`, whose global `expect` would replace
 * rstest's.
 */
declare module "jest-axe" {
    type AxeResults = Record<string, unknown>;

    export function configureAxe(options?: {
        globalOptions?: {
            rules?: Array<{id: string; enabled: boolean}>;
        };
        [option: string]: unknown;
    }): (html: Element | string) => Promise<AxeResults>;

    export const toHaveNoViolations: {
        toHaveNoViolations(results: AxeResults): {
            pass: boolean;
            message: () => string;
        };
    };
}
