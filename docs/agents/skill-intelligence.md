# Skill intelligence (V0.3)

## Baseline and scope

V0.2 is merged (PR #5, commit 85dacd4). Its production smoke tests returned content for all
13 packs, and manifest-only, selected, duplicate and invalid paths behaved as expected. The design
pack's full response contained 207,654 characters; entry-only contained 15,522 characters in that
session. These are payload sizes, not token counts or latency measurements.

V0.3 starts with metadata-driven client routing, entry-first loading, known reference closure and
routing evaluation fixtures. It does not introduce a server-side classifier, model calls, vector
search, orchestration runtime, analytics database or a new MCP tool.

## Client discovery contract

`list_skill_packs({view: "routing"})` is the preferred discovery projection. It keeps all routing,
invocation, starter-path, optional handoff, composition and alias metadata but defers full contracts
until the selected `get_skill_pack` call. The default/full view retains the existing complete
contract and raw URL shape. Both serialize compact JSON. The full catalog provides:

- `useWhen`: compact English/Vietnamese intent examples.
- `avoidWhen`: boundary against neighboring skills.
- `starterPaths`: trusted manifest paths for the first retrieval.
- `nativeInvocation`: installed skill policy (`explicit` or `model`); `mcpSelection`: conversational routing
  (`intent` or `explicit-intent`). Ordinary natural-language intent can select reqs/design/polish/docs;
  special workflows require a clearly requested outcome or bounded assignment, not literal slash syntax.
  Neither grants write authority.
- `relatedSkills`: optional handoffs, not dependency or execution authorization.
- `contract`: accepted/produced artifact kinds, a semantic completion gate, context needs and
  optional Knowledge search hints. SDK catalogs also expose composition recipes.

The top-level `composition` catalog advertises a shared protocol path and optional recipe metadata
(hostPack, path and suggested stages). Existing packs and retrieval calls stay compatible.

When a relevant request arrives, select the smallest set of matching packs. Honor explicit user
selection and the client's invocation policy. For trivial questions or out-of-catalog work, do not
force a work pack. The client reasons about user intent; the server returns deterministic metadata.

```ts
const catalog = await list_skill_packs({ view: 'routing' })
// After selecting design from catalog.packs:
const design = catalog.packs.find(pack => pack.name === 'design')!
await get_skill_pack({ name: design.name, paths: design.starterPaths })
// After reading the workflow, load only the references for the active branch:
await get_skill_pack({
  name: 'design',
  paths: ['skills/design/REDESIGN.md', 'skills/design/ANTI-SLOP.md'],
})
```

The first retrieval already returns other files' metadata; a separate manifest-only call is usually
unnecessary. Short work packs start with workflow, shared standard, context guidance and default template;
reqs/docs start with workflow, standard and context guidance; design starts with workflow and context
guidance. Research includes its short evidence guide with the output template; the legacy
`to-issues` starter loads the vertical slicing workflow and slice template instead of the generic
task template. Full retrieval and canonical task starters remain unchanged. Load additional
templates/references before the step that needs them. Reuse files within the current session. No server-side session state.
If a single skill is known, `get_skill_pack({name, strategy: "starter"})` skips catalog discovery.
For multi-skill composition, discover recipe metadata if it is not already available.
For composition, use explicit starter paths minus still-applicable shared files already loaded
in the task; refresh when freshness matters because mutable main is not revision-pinned.
Omitting both paths and strategy preserves legacy full-core retrieval; `strategy: "manifest"` or
empty paths remain metadata-only. Never combine strategy and paths.

## Dependency closure

All direct relative Markdown links in published packs should resolve inside their own manifest.
The manifest's explicit references include design's client compatibility and visual-ship documents,
and docs' client compatibility document. Cross-skill workflows and project-owned ADRs, requirements,
and repo context are not copied into the pack; retrieve those only when available and appropriate.
Avoid adding arbitrary fetch URLs. Vitest checks file existence, nonempty contents, relative Markdown
links and starter-path allowlisting. These checks do not prove completeness of prose-only references.

## Composition and evaluation

See [capabilities](skill-capabilities.md), [context contract](context-contract.md) and
[composition protocol](skill-composition.md).
For multi-skill work, load the protocol through any selected pack and only the applicable recipe
through its hostPack. Keep a shared session-local context and use evidence-backed handoffs,
conditional gates and bounded revision. The recipe host is only a retrieval location.
Do not treat related skills as a chain or duplicate accepted decisions. Draft by default and verify
authorized writes.

The 13 output cases, 38 routing fixtures and 17 composition cases in `evals/` cover work intent,
overlap, composition and opt-out. The [local evaluation runner](../../evals/README.md) runs paired
baseline/assisted cases with an explicitly configured compatible model endpoint, records local
retrieval traces and optional blind-judge scores. It does not test native client integrations. Unit tests validate fixture integrity and retrieval behavior; actual client
routing, quality, token consumption and latency require separate evaluation runs. Record the model,
client, revision, chosen route, requests and evidence. See the evaluation README.

## Handoff

This V0.3 slice includes composition contracts, protocol and five recipes. After merge/deploy, confirm catalog metadata in actual MCP tools,
load starter paths for representative packs, then test real natural-language routing and multi-skill
handoffs across compatible clients. Remaining scope: landing-site catalog, comparative eval runs
on real models/native clients and any measured improvement needs. Do not claim automatic invocation works on every client.
