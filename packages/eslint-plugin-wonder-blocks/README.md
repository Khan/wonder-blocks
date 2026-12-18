# eslint-plugin-wonder-blocks

`@khanacademy/eslint-plugin-wonder-blocks` is an ESLint plugin that includes
lint rules that encourage correct usage of the Wonder Blocks design system.
It helps catch common mistakes and guides developers toward using the right
Wonder Blocks APIs.

## Installation

1. Install the package:

    ```sh
    pnpm add -D @khanacademy/eslint-plugin-wonder-blocks
    ```

2. Add the plugin to your ESLint configuration and extend the `strict`,
`recommended` or `experimental` config from the plugin:

    ```js
    // .eslintrc.js
    module.exports = {
        extends: ["plugin:@khanacademy/wonder-blocks/strict"],
    };
    ```

    Or configure specific rules from the plugin:

    ```js
    // .eslintrc.js
    module.exports = {
        plugins: ["@khanacademy/wonder-blocks"],
        rules: {
            "@khanacademy/wonder-blocks/no-custom-tab-role": "error",
        },
    };
    ```

## Config

The plugin provides three configs with different levels:

### `recommended`

Includes rules marked as `recommended`. This includes base rules for using
Wonder Blocks.

```js
// .eslintrc.js
module.exports = {
    extends: ["plugin:@khanacademy/wonder-blocks/recommended"],
};
```

### `strict`

Includes all `recommended` rules plus additional opinionated rules that enforce
stricter Wonder Blocks usage patterns. Intended for projects that want to fully
align with Wonder Blocks best practices.

```js
// .eslintrc.js
module.exports = {
    extends: ["plugin:@khanacademy/wonder-blocks/strict"],
};
```

### `experimental`

Includes every rule in the plugin: all `strict` rules, opt-in rules, and new
rules that aren't in `strict` or `recommended` yet. It also turns on stricter
rule options, like the `experimental` option of `no-deprecated-wb-api`.
Intended for new projects
that start with no existing code, especially ones where most of the code is
written by AI agents.

New rules are added to this config first, so a minor release can add new
errors. Rules move to `strict` or `recommended` once existing codebases are
ready for them.

```js
// .eslintrc.js
module.exports = {
    extends: ["plugin:@khanacademy/wonder-blocks/experimental"],
};
```

## Rules

The following shows what rules are enabled in each config:

| Rule | Enabled in `recommended`| Enabled in `strict` | Enabled in `experimental` |
|------|-------------------------|---------------------|---------------------------|
| [`no-custom-tab-role`](docs/no-custom-tab-role.md)| |✅|✅|
| [`no-deprecated-wb-api`](docs/no-deprecated-wb-api.md)| |✅|✅|
| [`no-deprecated-wb-token`](docs/no-deprecated-wb-token.md)| | |✅|
| [`no-excessive-bodytext-children`](docs/no-excessive-bodytext-children.md)| |✅|✅|
| [`no-hardcoded-color`](docs/no-hardcoded-color.md)| |✅|✅|
| [`no-heading-in-accordion-header`](docs/no-heading-in-accordion-header.md)|✅|✅|✅|
| [`no-invalid-bodytext-children`](docs/no-invalid-bodytext-children.md)|✅|✅|✅|
| [`no-invalid-bodytext-parent`](docs/no-invalid-bodytext-parent.md)| |✅|✅|
| [`no-invalid-token-modifications`](docs/no-invalid-token-modifications.md)|✅|✅|✅|
| [`no-raw-button`](docs/no-raw-button.md)| |✅|✅|
| [`no-raw-checkbox-input`](docs/no-raw-checkbox-input.md)| | |✅|
| [`no-raw-heading`](docs/no-raw-heading.md)| | |✅|
| [`no-raw-link`](docs/no-raw-link.md)| | |✅|
| [`no-raw-paragraph`](docs/no-raw-paragraph.md)| | |✅|
| [`no-raw-radio-input`](docs/no-raw-radio-input.md)| | |✅|
| [`no-raw-search-input`](docs/no-raw-search-input.md)| | |✅|
| [`no-raw-select`](docs/no-raw-select.md)| | |✅|
| [`no-raw-switch`](docs/no-raw-switch.md)| | |✅|
| [`no-raw-text-input`](docs/no-raw-text-input.md)| | |✅|
| [`no-raw-textarea`](docs/no-raw-textarea.md)| | |✅|
| [`prefer-semantic-color-over-graphics-palette`](docs/prefer-semantic-color-over-graphics-palette.md)|✅|✅|✅|
| [`require-logical-properties-for-rtl`](docs/require-logical-properties-for-rtl.md)| opt-in | opt-in |✅|
