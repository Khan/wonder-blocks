import {expect} from "@rstest/core";
import * as jestDomMatchers from "@testing-library/jest-dom/matchers";
import * as jestExtendedMatchers from "jest-extended";

expect.extend(jestDomMatchers);

// rstest has its own versions of these jest-extended matchers, so keep those.
const {
    toBeNaN,
    toBeOneOf,
    toHaveBeenCalledAfter,
    toHaveBeenCalledBefore,
    toHaveBeenCalledExactlyOnceWith,
    toHaveBeenCalledOnce,
    toSatisfy,
    ...otherJestExtendedMatchers
} = jestExtendedMatchers;
expect.extend(otherJestExtendedMatchers);
