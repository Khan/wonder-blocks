/**
 * Patches that update existing files in the plugin to register a newly
 * scaffolded lint rule (rules index, experimental config, README).
 */
import * as path from "path";

import {patchFile, PLUGIN_DIR, toCamelCase} from "./utils";

/**
 * Returns the rules index source with the new rule registered.
 */
export function applyRulesIndexPatch(src: string, ruleName: string): string {
    const camel = toCamelCase(ruleName);

    if (src.includes(`"${ruleName}"`)) {
        throw new Error(
            `Rule "${ruleName}" already appears in src/rules/index.ts.`,
        );
    }

    // Insert the import alphabetically among existing rule imports.
    const importLine = `import ${camel} from "./${ruleName}";`;
    const importBlockRegex = /(import .+ from "\.\/[a-z0-9-]+";\n)+/m;
    const importBlockMatch = src.match(importBlockRegex);
    if (!importBlockMatch) {
        throw new Error("Could not locate rule imports in src/rules/index.ts");
    }
    const imports = importBlockMatch[0].split("\n").filter(Boolean);
    imports.push(importLine);
    imports.sort();
    const newImportBlock = imports.join("\n") + "\n";
    let updated = src.replace(importBlockMatch[0], newImportBlock);

    // Insert the rules-map entry alphabetically.
    const mapLine = `    "${ruleName}": ${camel},`;
    const mapRegex =
        /(const rules: Record<string, TSESLint\.RuleModule<string, readonly unknown\[\]>> = \{\n)([\s\S]*?)(\n\};)/;
    const mapMatch = updated.match(mapRegex);
    if (!mapMatch) {
        throw new Error("Could not locate the rules map in src/rules/index.ts");
    }
    // Group each entry's lines so entries that Prettier wrapped onto several
    // lines stay together when sorted, e.g.
    //     "long-rule-name":
    //         longRuleName,
    const entries: Array<string> = [];
    for (const line of mapMatch[2].split("\n")) {
        if (line.trim().length === 0) {
            continue;
        }
        if (/^ {4}\S/.test(line) || entries.length === 0) {
            entries.push(line);
        } else {
            entries[entries.length - 1] += `\n${line}`;
        }
    }
    entries.push(mapLine);
    entries.sort();
    updated = updated.replace(mapRegex, `$1${entries.join("\n")}$3`);
    return updated;
}

/**
 * Returns the experimental config source with the new rule enabled.
 *
 * New rules only go in the experimental config. Moving a rule into `strict` or
 * `recommended` is done by hand once existing codebases are ready for it.
 */
export function applyExperimentalConfigPatch(
    src: string,
    ruleName: string,
): string {
    if (src.includes(`"@khanacademy/wonder-blocks/${ruleName}"`)) {
        throw new Error(
            `Rule "${ruleName}" already appears in src/configs/experimental.ts.`,
        );
    }
    const ruleLine = `        "@khanacademy/wonder-blocks/${ruleName}": "error",`;
    const ruleBlockRegex = /(rules: \{\n)([\s\S]*?)(\n {4}\},)/;
    const match = src.match(ruleBlockRegex);
    if (!match) {
        throw new Error(
            "Could not locate the rules block in src/configs/experimental.ts",
        );
    }
    return src.replace(ruleBlockRegex, `$1${match[2]}\n${ruleLine}$3`);
}

/**
 * Returns the README source with a row for the new rule added.
 */
export function applyReadmePatch(src: string, ruleName: string): string {
    if (src.includes(`docs/${ruleName}.md`)) {
        throw new Error(`Rule "${ruleName}" already appears in README.md.`);
    }
    const newRow = `| [\`${ruleName}\`](docs/${ruleName}.md)| | |✅|`;
    const tableRegex =
        /(\| Rule \| Enabled in `recommended`\| Enabled in `strict` \| Enabled in `experimental` \|\n\|[^\n]*\|\n)((?:\|[^\n]*\|\n)*)/;
    const match = src.match(tableRegex);
    if (!match) {
        throw new Error("Could not locate the rules table in README.md");
    }
    const rows = match[2].split("\n").filter((l) => l.trim().startsWith("|"));
    rows.push(newRow);
    rows.sort();
    return src.replace(tableRegex, `$1${rows.join("\n")}\n`);
}

/**
 * Patches the rules index file on disk to register the new rule.
 */
export function updateRulesIndex(ruleName: string): void {
    patchFile(path.join(PLUGIN_DIR, "src/rules/index.ts"), (src) =>
        applyRulesIndexPatch(src, ruleName),
    );
}

/**
 * Patches the experimental config file on disk to enable the new rule.
 */
export function updateConfigs(ruleName: string): void {
    patchFile(path.join(PLUGIN_DIR, "src/configs/experimental.ts"), (src) =>
        applyExperimentalConfigPatch(src, ruleName),
    );
}

/**
 * Patches the README on disk to add a row for the new rule.
 */
export function updateReadme(ruleName: string): void {
    patchFile(path.join(PLUGIN_DIR, "README.md"), (src) =>
        applyReadmePatch(src, ruleName),
    );
}
