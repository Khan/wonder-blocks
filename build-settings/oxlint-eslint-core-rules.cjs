/**
 * Exposes ESLint core rules that oxlint doesn't implement natively, so oxlint
 * can run them as a JS plugin (see `jsPlugins` in .oxlintrc.json, where this
 * plugin is aliased to `eslint-js`).
 *
 * Remove a rule from here once oxlint supports it natively.
 */
const {builtinRules} = require("eslint/use-at-your-own-risk");

module.exports = {
    meta: {name: "eslint-js"},
    rules: {
        camelcase: builtinRules.get("camelcase"),
    },
};
