/**
 * Types for our rstest setup. This is a type package in the `types/` type root
 * so that `packages/tsconfig-shared.json` can list it in `types`.
 */

// Our rstest config sets `globals: true`, so tests can use `describe`, `it`,
// `expect`, `rs`, etc. without importing them.
/// <reference types="@rstest/core/globals" />

// The custom matchers that our setup files add with `expect.extend()`.
/// <reference path="./jest-extended.d.ts" />
/// <reference path="./matchers.d.ts" />
