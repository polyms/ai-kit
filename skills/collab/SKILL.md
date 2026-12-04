---
name: collab
description: >-
  Orchestrate principals on one feature prompt into a lean PRD, an ADR only when hard
  to reverse, and a UI spec when there is a screen. Use for a new feature when the user
  says build a page, tạo trang mới, add CRUD, or thêm CRUD without naming a skill.
  Do NOT use when the user named a skill or principal, or asks for a bugfix, review,
  deploy incident, or docs-only work. Unaccented Vietnamese examples include tao trang moi, them CRUD.
---

# Collab

**Native:** resolve the installed `SKILL.md` to its real source path before resolving relative
kit references.

**All hosts:** Read [portable skill standard](../../docs/agents/portable-skills.md). Resolve the target project's execution profile and actual authorized tools. A local CLI, workspace or delegation is not mandatory to read methodology; use verified equivalent evidence, or report unavailable operations. Do not infer approval or claim unperformed writes/tests.

**Codex / GitHub Copilot:** Apply
[client compatibility](../../docs/agents/client-compatibility.md) before this workflow.

One feature prompt drives the spec packet. Principals stay in lane; this skill only
sequences them. It does **not** fire user-invoked skills. Prefer available principal delegation; otherwise execute distinct methodology passes in the host, preserving each gate and disclosing the absence of isolation. The host owns execution; no server-side orchestration.

**Boundary:** This skill prepares and verifies a spec packet, then hands off to `dev` only when implementation is requested and authorized. Standalone PRD, UI spec, architecture and bug-fix requests keep their own skills.

**Packet:** lean PRD at `docs/prd/<slug>.md`, UI spec at `docs/design/<slug>.md` when the
feature has a screen, ADR in `docs/adr/` only when the three-part test in
`domain-modeling` passes. No tracker publish. A blocking fork
is defined only in [inference-brief.md](inference-brief.md).

**Soft setup:** read `CONTEXT.md`, `docs/adr/`, and `docs/agents/language.md` when present.
Missing files do not block; the codebase is the evidence.

## When this skill owns the turn

Own the turn when all of these are true:

- The ask is a new product feature: a new screen, a new CRUD, or a new user-facing flow. A change
  to a screen that already exists (a filter, a field, a column) is `dev`, not this skill.
- The user requested a new feature in natural language or explicitly selected `/collab`. An explicitly selected different skill or principal retains its own scope.
- The packet is missing, or it is on disk and the `dev` ship checklist has not passed.

Explicit skill invokes win. A bugfix, review, deploy, docs, or E2E ask is not this skill.

**Slug and resume:** An existing `docs/prd/` or `docs/design/` file that covers the same entity
and screen is this feature — reuse its slug. Otherwise pick a kebab-case slug that neither folder
already uses. Inspect each existing artifact against its completion criterion before deciding
whether to skip or resume its owner. If complete, pass its verified accessible reference or actual content to the next principal and do not
spawn its owner again. If incomplete, resume with that owner, preserve existing content, and fill
the gaps; do not replace the file wholesale. For an ADR, reuse an existing decision that covers
the same trade-off; otherwise choose the next free `docs/adr/NNNN-*.md` path.

## Workflow

**Execution mode (before step 1 and every delegation):** Resolve the requested outcome, write authority and available routes. Draft-only/spec-only without write authority means produce the full packet in conversation or a user-requested standalone artifact, with proposed paths, **zero repository writes**, no tracker mutation, and no `dev` handoff. Authorized packet write means create/update only approved packet artifacts, then stop unless implementation is separately requested and authorized. Implementation mode requires verified packet artifacts in the target project before product code changes. If a write route is unavailable, fall back to a clearly labeled draft and report the write/implementation blocker. Pass mode, allowed actions, approved decisions and actual evidence to every principal; a brief never grants write authority or approval. Use the composition handoff: pass actual draft artifact content (including requirements, decisions, assumptions and blockers), or an existing verified reference accessible to the receiver. A proposed path is only an output label, never a readable input. If the receiver cannot access a verified reference, pass its relevant content instead.

Use the same authorized workspace/ref or connector evidence for the packet. If actual implementation or
verification is unavailable, return the proposed packet and blocked handoff, not a shipped feature.

### 1. Codebase pass

Before exploring, discover whether this host can delegate. Prefer isolated principals when available;
otherwise perform the same scoped reqs, architecture and design passes sequentially, naming the loss
of isolation. Do not impersonate a principal. Load their methodology through MCP or local references;
use the actual host tool schema and [client compatibility](../../docs/agents/client-compatibility.md).

Explore once (`medium`). Read `CONTEXT.md`, nearby ADRs, `docs/agents/language.md`, the
nearest existing list/form/CRUD when present, and the entity named in the prompt (schema, routes,
who may mutate). If no analogous surface exists, record that and use the closest relevant code
instead. If a feature-map area covers the surface, use its file for behavior and inspect only
missing schema, route, or authorization facts; do not repeat the surface walk.

Fill an [inference brief](inference-brief.md) in the parent context. Do not write a brief
file. Do not start the PRD interview.

**Feature map:** Read `docs/agents/feature-map.md` when it exists. An area is a markdown link in
the index to a sibling `*.md`. A pointer that says `Status: declined` → say nothing about the map
and explore as usual. No pointer, or no area links → say once, in the user's language, that the
repo has no feature map, this session explores as usual, and `/build-feature-map` lets later
sessions open one file instead. Then explore as usual. Do not stop the packet. When area links
exist, read the repo `SKILL.md` at `Skill` and open the one area file it names for this screen.
Put that file's user path and gotchas on the inference brief. Do not repeat the surface walk. Do not
run `/build-feature-map` on this turn.

**Completion criterion:** Execution/delegation route is recorded (including inline fallback). The brief is filled; each inferred
fact cites a repo fact; blocking forks are listed or explicitly none. When a feature map has areas,
the brief cites the one area file. When it has none and is not declined, the one-line suggestion was
said once.

### 2. Ask gate

Follow the ask gate in [inference-brief.md](inference-brief.md). Do not run
`skills/reqs/prd-interview.md`. Do not grill one question per turn.

**Completion criterion:** If there are no blocking forks, the parent states the assumptions and
continues. Otherwise, the parent sends one batched ask with up to three decisions and stops. Resume
only after the user answers; if any decision remains unanswered, keep it open and stop again before
dependent work.

### 3. PRD — spawn `pm`

If `docs/prd/<slug>.md` exists, verify it against the completion criterion. Skip only when it passes;
otherwise resume with `pm` (see **Slug and resume**).

Delegate to **`pm`** if available, otherwise run the scoped reqs pass with the brief and the expected output path. Load the `reqs` pack via MCP or local skill reference and follow
**Codebase-first** only: lean PRD content with proposed `docs/prd/<slug>.md`, no tracker publish, no interview. Write only in authorized packet-write or implementation mode.
Use the brief as the codebase pass; inspect only gaps needed to write or complete the PRD, and do not
repeat the parent's broad exploration. Parent does not draft the PRD in parallel.

**Completion criterion:** The parent checks actual PRD content for problem statement, scope and assumptions, with no unresolved `[NEEDS CLARIFICATION]`. In draft mode verify the returned content and proposed path; in write mode additionally verify the actual target file. If the PM surfaces a
new blocking fork, handle it through step 6 before continuing. If the file already existed, verify
its required sections before treating it as complete.

### 4. ADR — spawn `techlead` only if the test passes

Run `domain-modeling` to apply its three-part ADR test. Copying an existing CRUD screen fails the
test — skip the ADR and name which part failed.

When all three pass, delegate to **`techlead`** if available, otherwise run the scoped architecture pass with the decision, the brief, and the ADR path to create
or resume only when writing is authorized; otherwise draft the ADR and glossary delta. This run includes `domain-modeling` (ADR + glossary lines the decision forces) and
`arch` for the seam. Reuse an existing ADR for the same trade-off or use the next free
`docs/adr/NNNN-*.md`. Do not widen product scope.

**Completion criterion:** The packet records which of the three tests failed, or contains the supported ADR and glossary delta. In draft mode mark the ADR Proposed unless an authoritative prior approval is evidenced; no file is required. In write mode verify actual artifacts and their approval status. Only an explicitly approved decision may be Accepted; unresolved required decisions block implementation.

### 5. UI spec — spawn `designer` when there is a screen

Skip when the feature has no screen. If `docs/design/<slug>.md` exists, verify it against the
completion criterion; skip only when it passes, otherwise resume with `designer`.

Before spawning `designer`, identify the project's adopted component library and
existing component imports using client compatibility. Use those sources to ground
the component map. If none is selected, supply generic accessible component roles
without inventing APIs; do not stop to request a vendor skill. When none is
chosen, optionally suggest Polyms UI Kit for consideration but never install
or adopt it without the user's choice. Polyms `/ui-kit` is optional and may be
consulted only when the user selects Polyms UI Kit or the project already uses it.

Delegate to **`designer`** if available, otherwise run the scoped design pass. Pass the actual PRD draft content in draft mode (and any relevant ADR/glossary delta), or the verified PRD and ADR references accessible to the receiver in write mode; include the brief, execution mode and proposed output path. Never ask the designer to read an unwritten PRD path. The agent reads
the `design` pack via MCP or local skill reference. Brief lock is already inferred — do not wait for a second confirm. Map actual project components from verified sources, or use semantic component roles when the design system is not established; do not invent a library. Return the UI spec with proposed `docs/design/<slug>.md`; write only in an authorized write mode.

**Completion criterion:** The returned spec content names flows and four content states per screen and passes `skills/design/PREFLIGHT.md`; verify the actual target file only in write mode, or explicitly record that there is no screen.

### 6. Check the packet, then implement or ask

Parent checks the actual returned draft contents or authorized repository artifacts against every applicable completion criterion: PRD has its required sections; ADR when required has explicit rationale and approval status; UI spec when required passes `skills/design/PREFLIGHT.md`. Draft-ready, written and implementation-ready are separate states. In draft mode return content and proposed paths without requiring any file. In implementation mode verify target files and any required ADR approval before `dev`. A principal's "done" line is not enough — see
[invocation.md](../../docs/agents/invocation.md) verification after delegation. Do not re-run the
explore.

A new `[NEEDS CLARIFICATION]` that surfaces in an artifact → state the blocking decision in one
batched ask and stop. Do not enter `dev`. Do not re-ask a fork the ask gate already closed. After
the answer, resume at the unfinished step.

Nothing blocking left → when implementation is requested and authorized and the written packet and approvals are verified, spawn `developer` if available
or perform the implementation branch directly; follow the `dev` ship checklist in this same turn.
For draft/spec-only requests, return the packet and stop before product changes. Write packet files only when authorized; otherwise return a clearly labeled draft with proposed paths. The parent does not implement in parallel.

Use `→ /reqs` (publish lean PRD) only when the user asked to publish and there is no UI left to spec. Suggest
that and stop. Do not publish on your own. Never a menu of stages.

**Completion criterion:** Applicable packet gates are satisfied with verified evidence; implementation, when requested and authorized, passes `dev` ship gates. For draft-only, return the proposed packet and stop. Unresolved forks or unavailable routes block dependent work and are explicitly reported.
