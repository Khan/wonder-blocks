# Code Connect mechanics

Read this when you need to enumerate, read, verify or repair Code Connect
mappings for the Wonder Blocks Figma libraries. The [SKILL.md](../SKILL.md)
covers what to conclude; this covers how the tools behave.

## Where the mappings live

Figma, not the repo. There is no `figma.config.json`, no `*.figma.ts` and no
`@figma/code-connect` dependency in `Khan/wonder-blocks` (verified on `main`,
17 December 2026). The templates were hand-authored in Figma — several contain
prose addressed to the reader (`// Only include attr if props.onDismiss==true`)
rather than compiled expressions, which is not what the CLI emits from source.

So: they are not version-controlled, not code-reviewed, and not tested against
the components they describe. Expect rot, and verify rather than trust.

## Anatomy of a mapping

`get_code_connect_map` returns entries keyed by Figma node id:

| Field | What to check |
| --- | --- |
| `componentName` | Is it exported from its package's `index.ts`? |
| `source` | Must be a `github.com/Khan/wonder-blocks` URL to a real file |
| `label` | Usually `React` |
| `hasTemplate` | `false` means auto-generated — see below |
| `snippetImports` | Must be the package specifier |
| `snippet` | The JSX handed to the reader. May be absent even when the rest is present |

**`hasTemplate: false` is a red flag.** Those mappings were generated from a
local experiment, not authored. They emit Figma variant names as if they were
React props — `<LabeledField variantWritingDirection="Left-to-Right"
booleanTopLabel={false} />`, none of which exist — and ship a second import
option that is an absolute path on one contributor's machine. They should be
deleted, not corrected.

## Tool behaviour you need to know

These cost real time to rediscover.

- **`get_code_connect_map` does not recurse.** Query a page and you get `{}`,
  however many mapped components sit under it. There is no "everything below
  this node" mode.
- **Querying a component set returns one entry per variant.** The Utility
  Button set returns 144 node entries, ~118 KB — enough to blow a context
  window, and the result gets spilled to a file on disk.
- **Query a single variant node instead.** One mapping, ~850 bytes. This is
  what makes a full sweep affordable. Pick any one variant; take the first
  grandchild `<symbol>` of the set.

  A mapping attached to one sibling variant and nowhere else would be missed
  this way. None observed so far behave like that, but say so when reporting
  coverage.
- **`get_code_connect_suggestions` is not a coverage tool.** With
  `excludeMappingPrompt: true` it lists *unmapped nested instances* inside a
  selection. On a page it just reports "No published components found in this
  selection."
- **`get_libraries` returns library keys** (`lk-…`). These are not file keys
  and cannot be turned into a URL.
- **`create_session` first.** Call it with the file key before
  `search_design_system`, `get_libraries` or other file tools, read-only work
  included, and reuse the returned UUID as `sessionId`.

### Reading `get_metadata`

With no `nodeId` it lists the file's top-level pages. With a page's `nodeId` it
returns that page's XML tree:

| XML element | Means |
| --- | --- |
| `<frame>` at top level, with `Prop=Value`-named `<symbol>` children | A component set |
| `<symbol>` at top level | A plain component (no variants) |
| `<section>` | A grouping, usually of subcomponents |

Naming conventions in ⚡️ Components:

- `🧊` prefix — a published, WB-facing component. These are the ones that matter.
- `_Base/`, `_Modal/` — internal subcomponents. Not API; exclude from counts.
- `Component Overview`, `Guidance`, `Links`, `Component Playground` — doc
  frames, not components. Exclude.

Excluding doc frames and `_Base/` leaves roughly 100 top-level published
components. The file's larger "219 component sets" figure is mostly internals.

## Enumerating coverage

1. `get_metadata` with no `nodeId` → the list of pages.
2. `get_metadata` per page. Large pages spill to disk; parse the file rather
   than re-reading it into context. Match top-level
   `^  <(frame|symbol|section) id="…" name="…"` and, for each set, grab the
   first grandchild `<symbol>` as the probe node.
3. Drop doc frames, `_Base/` and `_Modal/` entries.
4. `get_code_connect_map` on each probe node, one at a time.
5. Classify each result by the four resolution rules in
   [SKILL.md](../SKILL.md):

   | Bucket | Meaning |
   | --- | --- |
   | Correct | Own mapping, `Khan/wonder-blocks` source, exported component |
   | No template | Mapped and named, but no `snippet` |
   | Bleed-through | Entries keyed only to descendant nodes |
   | Wrong repo | `source` under `Khan/frontend` |
   | Generated stub | `hasTemplate: false` |
   | Unmapped | Empty result |

6. Report **correct ÷ queried**, and say which components you queried. Counting
   "returned a mapping" scores bleed-through, wrong-repo and stub mappings all
   as passes, which is how the problem stayed invisible.

Step 4 is the slow part — one call per component. Enumerate a page at a time
and keep a running table rather than trying to hold it all at once.

## Repairing

Repairs land in the shared Figma library, so **confirm with the user before
writing**, and name the nodes you intend to touch. Use
`add_code_connect_map` / `send_code_connect_mappings`.

In priority order, highest harm first:

1. **Bleed-through** — give the component its own mapping, or an explicit empty
   one, so it stops impersonating a child. This is the biggest group and the
   most actively misleading.
2. **Wrong repo** — repoint `source` at `Khan/wonder-blocks` and replace the
   bare `<Tooltip />`-style template with one that carries the component's real
   variant axis.
3. **Generated stubs** — delete. Don't try to fix invented props.
4. **Import lines** — a mechanical sweep across every mapping: replace the
   relative or `node_modules` path with the package specifier. The
   named-vs-default form in the existing templates is generally right; only the
   module specifier is wrong.

Before writing a template, read the component's real contract from the
Storybook MCP (`pnpm start`, `http://localhost:6061/mcp`) or its `Props` type.
Don't write props from the Figma variant names.

## The structural fix

Repairing in place leaves the mappings where nothing can review or test them,
which is how all of them drifted. The durable fix is to author them as
`.figma.ts` files beside the components and publish with the Code Connect CLI:
imports then come from real source, the templates go through PR review, and a
component rename breaks the build instead of silently misleading Dev Mode.

Raise this whenever the user is deciding what to do about Code Connect. It is
the real body of WB-2405.
