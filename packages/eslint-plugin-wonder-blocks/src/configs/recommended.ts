export default {
    plugins: ["@khanacademy/wonder-blocks"],
    rules: {
        "@khanacademy/wonder-blocks/no-heading-in-accordion-header": "error",
        "@khanacademy/wonder-blocks/no-invalid-bodytext-children": "error",
        "@khanacademy/wonder-blocks/require-logical-properties-for-rtl":
            "error",
        "@khanacademy/wonder-blocks/prefer-semantic-color-over-graphics-palette":
            "error",
        "@khanacademy/wonder-blocks/no-invalid-token-modifications": "error",
    },
};
