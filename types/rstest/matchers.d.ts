/**
 * Adds the custom matchers that our test setup files register with
 * `expect.extend()` (see `config/rstest/`) to rstest's `expect` types.
 */
import type {TestingLibraryMatchers} from "@testing-library/jest-dom/matchers";

declare module "@rstest/core" {
    interface Assertion<T = any>
        extends TestingLibraryMatchers<any, void>,
            JestExtendedMatchers<void> {
        /**
         * Check that the element has no accessibility violations, using axe.
         *
         * From: config/rstest/matchers/to-have-no-a11y-violations.ts
         */
        toHaveNoA11yViolations(): Promise<void>;
    }

    interface AsymmetricMatchersContaining
        extends TestingLibraryMatchers<any, any>,
            JestExtendedMatchers<any> {}
}
