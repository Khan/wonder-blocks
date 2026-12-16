/* eslint-disable import/no-commonjs */
const path = require("node:path");

/**
 * A simple loader that returns the basename of the `.svg` file being loaded.
 * This lets tests check that the right icon is used without loading the file.
 *
 * For example:
 *
 * Given the following import statement:
 *
 * import CaretDown from "@phosphor-icons/core/fill/caret-down-fill.svg";
 *
 * This loader will return:
 * module.exports = "caret-down-fill.svg";
 */
module.exports = function svgLoader() {
    return `module.exports = ${JSON.stringify(
        path.basename(this.resourcePath),
    )};`;
};
