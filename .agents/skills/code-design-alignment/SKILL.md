---
name: code-design-alignment
description: >
  Keeps the Wonder Blocks Figma libraries and the `Khan/wonder-blocks` packages
  agreeing with each other. Use when the user asks to audit or check alignment
  between design and code; to add, repair, verify or enumerate Code Connect
  mappings; to check whether a Figma component has a code counterpart or the
  reverse; to compare prop names, variants, states or token values across the
  two; or to decide which side wins when they disagree. Also use before trusting
  anything Figma Dev Mode says a Wonder Blocks component is — most of its
  answers for this library are currently wrong. Do NOT trigger for building UI
  with Wonder Blocks (use `wonder-blocks`), for taking a new component from a
  ticket and designs to a spec and a PR stack (use `component-spec`), or for
  writing stories and tests (`storybook`, `unit-tests`).
---

# Code ↔ Design alignment

The Figma libraries and the `Khan/wonder-blocks` packages are maintained
separately and kept in step by hand. Nothing in CI compares them, and the one
machine-readable link between them — Code Connect — lives entirely in Figma,
where it is neither reviewed nor tested.

This skill covers checking that the two sides agree, repairing the links meant
to hold them together, and deciding what to do when they don't. It is for
components that **already exist on both sides**. It does not cover building
anything.

| Task | Skill |
| --- | --- |
| Build or change UI with Wonder Blocks | `wonder-blocks` |
| New component or large change: ticket → spec → PR stack | `component-spec` |
| Stories, unit tests | `storybook`, `unit-tests` |
| Adding or renaming tokens | `wonder-blocks/references/adding-tokens.md` |
| **Do Figma and code agree? Where don't they? Which side wins?** | **this skill** |

`component-spec` Phase 1 already covers reading a Figma component page for a
component being built — variants, states, token mapping. Point at it rather
than repeating it.

---

## Before anything else: Dev Mode's answer is probably wrong

**This is the most important thing in this skill.** When a Figma component has
no Code Connect mapping of its own, Dev Mode does not say "unmapped" — it
answers with a mapping inherited from a child instance. The component silently
impersonates something it contains.

Ask Dev Mode about an Accordion and it replies `<PhosphorIcon />`. Ask about a
Toast, a Modal, a Toolbar or an Empty State and it replies `<Button />`. Ask
about the Select Menu and it offers eight identical `CompactCell` mappings.

So: **never relay a Dev Mode snippet without resolving it first.** A wrong
answer delivered confidently is worse than no answer, and every coverage metric
that counts mapped nodes scores these as a pass.

### The four resolution rules

Apply all four to any mapping before you trust it, quote it, or count it:

1. **Own node.** `get_code_connect_map` must return an entry keyed to *the node
   you asked about*, not to a descendant. Entries under other node ids are
   bleed-through — treat the component as unmapped.
2. **Right repo.** `source` must be under `github.com/Khan/wonder-blocks`.
   Anything pointing at `Khan/frontend` is stale.
3. **Really exported.** The component the template names must be in its
   package's `index.ts`. A file existing is not enough.
4. **Usable import.** The snippet's import must be the package specifier
   (`@khanacademy/wonder-blocks-banner`), not a relative path, not a path into
   `node_modules`.

Rules 1–3 are the audit assertions worth automating; see
[references/code-connect.md](references/code-connect.md) for the enumeration
recipe. Rule 4 currently fails on *every* mapping in the library.

---

## Checking one component

The common request: "is `X` aligned?" Work outward from the code, because the
code side is the one with a reliable machine-readable contract.

1. **Find the code.** `packages/wonder-blocks-*/src/index.ts` is the public API.
   Anything not exported there does not exist as far as a consumer is concerned.
2. **Get the real prop contract.** Prefer the Storybook MCP (`pnpm start`, then
   `http://localhost:6061/mcp`) — prop docs are extracted from JSDoc via
   `react-docgen-typescript`, so it is accurate and current. Fall back to the
   component's `*.types.ts` / `Props` type. Never guess prop names.
3. **Find the Figma component.** `search_design_system`, or `get_metadata` on
   the ⚡️ Components file. Published WB components are prefixed `🧊`; names
   starting `_Base/` or `_Modal/` are internal subcomponents, not API.
4. **Resolve its mapping** against the four rules above.
5. **Compare, in this order** — and expect the first two to be the real finds:

   | Compare | Looking for |
   | --- | --- |
   | Component identity | Does the Figma component map to the component a consumer would actually import? |
   | Names | Figma property vs. prop name; Figma variant value vs. union member |
   | Defaults | Figma's default variant vs. the prop's default |
   | States | See the caveat below |
   | Token values | Figma variable vs. the theme file |

6. **Report deltas with both sides cited** — the Figma node id and the code
   path. A delta nobody can re-check is not a finding.

### Axes that must never become props

Four Figma variant properties exist on purpose and have no prop counterpart.
Filter them out before comparing, or every component looks broken:

| Figma property | Code equivalent |
| --- | --- |
| `State` | `:hover`, `:active` pseudo-classes |
| `Focus` | `:focus-visible` |
| `Writing Direction` | CSS logical properties |
| `Viewport` | breakpoint media queries |

`Writing Direction` is the single most common property in the Figma file. A
naive prop-vs-variant diff drowns in it.

---

## Sweeping the library

For "how much of the library is aligned?", enumerate rather than sample — a
sample of well-known components reads far healthier than the library is.

The procedure, the Figma MCP's non-obvious behaviours (the map tool does not
recurse into a page; query a single variant node, never a whole set), and the
parse recipe are in [references/code-connect.md](references/code-connect.md).

Report coverage as **what resolves correctly**, never as what returns a
mapping. The two numbers are very far apart.

---

## Authoring and repairing Code Connect

**There is no Code Connect in this repo.** No `figma.config.json`, no
`*.figma.ts`, no `@figma/code-connect` dependency — verified again on
`main`, 17 December 2026. Every mapping was authored Figma-side, which is why
none of them are reviewed, tested, or caught when a component changes.

Two consequences for how you work:

- **Repairs happen in Figma**, via `add_code_connect_map` /
  `send_code_connect_mappings`. There is no file in the repo to edit. Treat any
  repair as a change to a shared library: confirm with the user first, and say
  which nodes you are touching.
- **The structural fix is to move them into the repo** — `.figma.ts` files
  beside the components, published with the CLI, imports coming from real
  source instead of memory. If the user is deciding what to do about Code
  Connect, this is the recommendation; repairing in place without it means the
  same breakage returns.

When writing a template, the import is the package specifier a consumer would
really type. Check the named-vs-default form against the package's `index.ts`,
because it varies — `wonder-blocks-search-field` default-exports `SearchField`,
while most packages use named exports.

---

## Tokens

Naming is the one layer where alignment genuinely works, and it is worth not
breaking. A Figma variable path maps one-to-one onto the token path:

```
TypeScript    semanticColor.core.background.instructive.subtle
CSS variable  --wb-semanticColor-core-background-instructive-subtle
Figma         1 - Core / Background / Instructive / Subtle
```

The intent segment — `instructive`, `neutral`, `critical`, `success`,
`warning`, `disabled` — is shared vocabulary between designers and engineers.
Preserve it.

**Normalize the tier prefix before comparing.** Figma names tiers `1 - Core`,
`5 - Graphics`; code has plain `core`, `graphics`. A naive string comparison
finds zero matches.

**Values are a different story.** There is no sync in either direction: the
tokens package has one dependency, no Style Dictionary and no Figma REST
client, and the theme files under `src/theme/` are hand-authored TypeScript
(`generate-css-variables.ts` only walks those files). Every "sync colors with
Figma" changelog entry is a person transcribing numbers. When checking a value,
read the Figma variable live — do not assume the last sync held.

---

## When the two disagree

**Check for a written rule before applying one.** As of December 2026 there
isn't one: `__docs__/_get-started_.mdx` says only that "for the most part, the
Figma components should have an equivalent code component" and to ask the team
otherwise. WB-1792, "Write a Working with Figma for Developers guide", is still
To Do. If it has shipped since, that page wins over this section.

Until then, the working split — proposed, not ratified:

| Side | Owns |
| --- | --- |
| **Figma** | Visual spec, layout intent, spacing, the set of variants a component offers |
| **Code** | API shape, prop names, accessibility behaviour, keyboard interaction, semantics |

And the cases that rule doesn't settle:

- **Both sides are inconsistent in the same way.** `kind` vs `variant` is the
  example: code uses `kind` on Button and the Badges, `variant` on Tooltip and
  the Selects — and Figma makes *exactly the same split*, with matching values.
  Nothing is out of sync, so there is nothing to "fix" on one side. This needs a
  joint naming decision landed in both places at once, not a patch.
- **A Figma component with no code counterpart** may be a gap, a product
  composition that was never meant to be a package, or a name mismatch. Check
  for the same thing under a different name before reporting it missing —
  Figma's "Segmented Control" is `ExclusiveCategoryFilter` in
  `wonder-blocks-filters`.
- **Anything needing a product call** (which theme is the default, whether a
  deprecated library still has consumers) goes to the user. Don't resolve it in
  a PR.

Surface a disagreement you can't settle; don't pick a side silently.

---

## Known divergences

From the December 2026 audit of the ⚡️ Components library against this repo.
**Re-verify before quoting any of it** — Figma-side mappings can change without
a commit, and the code side moves fast.

| # | Divergence | Still true on `main` 2026-12-17 |
| --- | --- | --- |
| Bleed-through | ~14 of 51 top-level components answer with a child's mapping | Figma-side; re-check |
| Wrong repo | `Tooltip`, `Link`, `ActionMenu`, `DropdownCore` name `Khan/frontend` | Figma-side; re-check |
| Private component | Figma `🧊 Select` → `DropdownCore`, which is **not exported**; the package publishes `SingleSelect`, `MultiSelect`, `Combobox`, `Listbox` | ✅ confirmed |
| Name mismatch | Figma `Segmented Control` → `ExclusiveCategoryFilter` in `wonder-blocks-filters` | ✅ confirmed |
| Broken imports | Every mapping's import line is a relative or `node_modules` path | Figma-side; re-check |
| Generated stubs | 3 mappings have `hasTemplate: false`, invent props from Figma variant names, and embed a contributor's absolute laptop path | Figma-side; re-check |
| No value sync | Token values are transcribed by hand in both directions | ✅ confirmed |
| State matrix | `__docs__/catalog/components-config.tsx` holds typed `variantProps` × `states` configs that are never diffed against Handshake | ✅ confirmed |

Roughly 39% of enumerated mappings resolved correctly. Treat that as an order
of magnitude, not a current number.

---

## Where this work belongs

File against the existing tree rather than starting beside it:

- **WB-2403** · Initiative — Design and Code alignment (P1)
- **WB-2210** · Epic — Code Alignment (in construction)
- **WB-2404** · Epic — Figma and WB Component Analysis (document deltas)
- **WB-2405** · Epic — Figma Alignment (parity, then finish Code Connect)
- **WB-1792** — the "who wins" guide

The team's measuring stick is a fifteen-point checklist in the WB Confluence
space. Item 10, "Figma components use Code Connect w/ MCP integration", is the
one this skill mostly serves.

## Finding the Figma files

File keys are not recorded in this repo. Get them from the **Figma Libraries**
page in the WB Confluence space, which lists the four current libraries
(⚡️ Foundations, ⚡️ Components, ⚡️ Handshake, Perseus Widgets), or ask the
user. `get_libraries` returns library keys (`lk-…`), which are *not* file keys
and cannot be turned into a URL.

Components live in ⚡️ Components; tokens and variables in ⚡️ Foundations;
interaction-state sheets in ⚡️ Handshake. The older "Main Components" library
is deprecated and is not on the Libraries page.
