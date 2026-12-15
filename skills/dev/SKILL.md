---
name: dev
description: Fullstack implementation with TDD and disciplined debugging. Use when user mentions /dev,
  implement from spec, fix bug, sửa lỗi, red-green-refactor, test-first, triển khai, or ship from
  spec. For a new page or CRUD without a spec packet, use `collab` unless explicitly selecting
  `/dev` or the developer workflow with clear scope. Unaccented Vietnamese examples include
  sua loi, trien khai theo spec. For visual-only refinement of existing UI use polish,
  unless explicitly assigned dev.
---

# Dev — Fullstack Implementation

**Native:** resolve the installed `SKILL.md` to its real source path before resolving relative
kit references.

**All hosts:** Read [portable skill standard](../../docs/agents/portable-skills.md) and the target execution profile. Use actual authorized tools and verified target revision. If a gate cannot be performed, report it as blocked; do not invent execution, approval or delegation.

Default to `collab` for a new feature without a spec packet; explicit implementation follows the
spec-packet gate below. This skill owns implementation and disciplined debugging. Never invent missing
business scope.

**Codex / GitHub Copilot:** Apply [client compatibility](../../docs/agents/client-compatibility.md) before this workflow.

Ship production code from specs. Read `CONTEXT.md` and relevant ADRs before touching code.

**Execution mode:** Only implement/debug with target writes when the user requests the change and the actual route is authorized under project policy. Draft patch, analysis-only and read-only requests return proposed changes, tests and limitations without repository writes, commit/PR creation or CI/deploy mutation. A skill selection, spec packet, or green check is not authorization. If write or execution is unavailable, return a bounded proposal and mark tests Not run or cite matching existing evidence; do not enter the ship gate as if a change landed.

## Quick Router

- Existing UI, visual-only refinement (hierarchy, spacing, density, typography) → `polish`.
  Follow that workflow unless the user explicitly selects `/dev`; functional defects stay here.
  If assigned a bounded fix batch by the parent polish loop, fix only that batch and return evidence.
- New feature from spec → [Implement workflow](#implement-workflow);
  reference: [tdd-guide.md](tdd-guide.md), [solution-ladder.md](solution-ladder.md)
- Touch untested shipping code → [characterization.md](characterization.md) before
  red-green (Implement step 3b / Debug)
- Bug / regression with clear expected behavior, a confirmed reproduction and a verified cause →
  [Small Fix](#small-fix) if the current behavior at the affected interface is already covered.
  Otherwise use [Debug workflow](#debug-workflow).
- Branch / PR review → **`code-review`** (pre-merge gate, not red-green loop)

## UI locators

When implementing or fixing an in-scope control or form field, give it a stable locator in the
same code change, even if the repo has no feature map yet. Reuse existing locator contracts.
Prefer a stable `id` unique in the document, then a stable native `name` within scope, especially
for form fields. Preserve the field names used for form submission. Use role and accessible name
when they reliably identify the target.

- Add `data-testid` when a hard-to-name or reused control has no reliable locator by those means.
  Follow the repo's naming convention. By default, use kebab-case based on the feature or surface
  and the action, for example `items-row-delete` and `items-bulk-delete`. Keep the value independent
  of translated labels, CSS classes, generated IDs, and list positions.
- Attach the attribute to the rendered element that receives the action, such as the button that
  opens a menu. With a shared component, use its existing attribute or slot API to reach that
  element. For repeated rows, reuse the same test ID for the same action and scope it by a stable
  row key, for example `[data-item-key="item-42"] [data-testid="items-row-delete"]`.
- Use the [visual evidence route](visual-ship.md#evidence-required-for-ui-slices) to verify that each
  changed locator reaches exactly one intended element in scope, including when similar controls are
  visible. Record rendered uniqueness as unverified if only source inspection was possible. Update
  `Driving it` if an existing feature-map area covers the change.

## Implement Workflow

**Goal:** Vertical slice shipped with tests at the locked seam.

### 0. Spec packet

An explicit `/dev` (or "use developer") selects this workflow, not additional authority. It may
skip formal PRD or design-spec creation when scope and behavior are clear and project policy permits.
Read available specifications and approved decisions; record nonblocking assumptions. Continue to
Orient without duplicate confirmation when authorized. Do not invent material business behavior,
permission rules or acceptance criteria to compensate for a missing document.

Without explicit selection of the developer workflow, route a new screen or CRUD missing its
applicable spec-packet artifacts to `collab`; reuse whichever artifacts exist. Do not start
dependent tests or production code until the authorized implementation gate is met.

A verified written `collab` packet with no `[NEEDS CLARIFICATION]` and no blocking fork enters here in the same turn only when implementation was requested and authorized. Do not wait for a second confirm of the same authorized action. A draft packet alone never starts implementation. A packet that still has a blocking marker stays in
`collab` until that question is answered.

Other asks (a field, an endpoint, a refactor, a change to an existing screen) need no formal
PRD or design spec when their scope is clear. Go to Orient.

For every branch, resolve material gaps from approved evidence first. If a material scope,
behavior, authorization or acceptance decision remains unresolved, ask only for that decision or
return a conditional handoff when no decision owner is available. Stop dependent tests and
implementation; continue independent authorized work only when its scope is clear.

**Completion criterion:** The selected branch has sufficient confirmed scope and evidence to
proceed, or the affected work is explicitly blocked/handed off. Formal documents are required
only by the applicable branch or project policy; missing documents do not excuse material gaps.

### 1. Orient

- Read PRD, user stories, `/design` spec at `docs/design/<feature>.md`, or `/align` decisions
- Read `CONTEXT.md` — use glossary vocabulary in code and tests
- **Feature map:** Read `docs/agents/feature-map.md` when it exists. An area is a markdown link in
  the index to a sibling `*.md`. When area links exist, read the repo `SKILL.md` at `Skill` and
  open the one area file for this slice before locking the seam. Its user path and gotchas are the
  behavior contract. Still read the module this slice edits. The area file does not replace that
  read, and it is not a reason to stop and retell the gotchas. Do not run `/build-feature-map`.
  Do not suggest the map when it is missing — `collab` and `e2e` own that suggestion. Glossary,
  ADRs, the PRD, and `docs/design/<feature>.md` are still read in full.
- Read **`docs/agents/stack-profile.md`** when present — pass `axes` on Knowledge searches below
- **Deploy/CI slice (only when it surfaces mid-implementation):** [Knowledge pointer](../../docs/agents/knowledge.md)
  — MCP `search_knowledge` with `intent: incident` and `q` = symptom (no MCP: browse
  `/knowledge?q=…&intent=incident`). Confirm symptom + cause before fix. A deploy/CI symptom
  reported cold, opening the session with no slice already in progress, hands off to `/devops`
  instead.
- **Design + stack slice:** Search only when this slice chooses a router, a store, a module
  boundary, or other stack the repo has not already locked. An Accepted ADR plus a design spec for
  an existing screen is that lock — do not search, and do not retell a design article in chat.
  When the slice does choose stack, MCP `search_knowledge` with `intent: design` and `q` = the seam
  topic — see [Knowledge pointer](../../docs/agents/knowledge.md). No MCP:
  `/knowledge?q=…&intent=design`. Open the best match in `sortOrder`. No match →
  [stack-defaults.md](stack-defaults.md) and ADRs.
- **Toolchain / formatter setup:** MCP `search_knowledge` with `intent: toolchain` and `q` =
  tool/config need (e.g. biome, prettier) — see [Knowledge pointer](../../docs/agents/knowledge.md).
  Open best match; use `get_knowledge_chunk` before copying config. No MCP: browse
  `/knowledge?q=…&intent=toolchain`. No match → report search terms; do not invent formatter config
- Identify modules and **seams** (public interfaces to test at)
- **Greenfield UI with routing:** only after the design Knowledge search above (or confirmed
  stack-defaults fallback) — **TanStack Router** default; **TanStack Start** when the user needs
  SSR or server routes ([stack-defaults.md](stack-defaults.md))

**Completion criterion:** Spec source and relevant glossary terms identified; the seam for this
slice chosen; any material gap discovered during Orient blocks dependent tests and implementation
until resolved. For any design, toolchain, or deploy Knowledge path that fired — article opened or
no-match search terms recorded, not pasted into chat; routing branch noted when applicable (only
after Knowledge or an explicit stack-defaults fallback).

### 2. Lock seams

Name the public interface under test. Prefer an existing seam. Add a seam only when no existing
public interface reaches the behavior. For module vocabulary, use **`arch`** — do not stop the
slice to invoke it.

When implementation is already authorized and the approved scope and existing module agree on
the seam, record it in one line and continue to the ladder and tests in this same turn. Do not
ask the user to confirm it again. Neither a packet nor explicit invocation grants authority.

Ask once, then stop, only when two existing public interfaces both match and picking one changes
what the tests lock. Recommend one option, with the repo fact that supports it. Do not ask about
copy, CSS classes, or which file to open.

Do not paste an interview question. Do not narrate Knowledge hits, feature-map gotchas, or the
ladder in the user reply.

**Completion criterion:** The seam is named from the spec and the existing module, or the user
answered the one blocking seam fork. No test is written before that. A settled seam does not end
the turn.

When implementing UI, reuse the **project's adopted design system and components**.
Read applicable design spec **§4 CSS** and **§8 visual acceptance** when present; otherwise use
confirmed behavior and the existing design system. Run [visual-ship.md](visual-ship.md) for UI
changes (CSS before wiring). Polyms `@polyms/ui-kit`
is an optional integration: consult its skill only when the user selects it or
the project already uses it. Never require `/ui-kit` installation/invocation
or replace a project's library merely to implement a screen. Use accessible
semantic controls when no library has been chosen.

### 3. Solution ladder

Before writing production code, climb the ladder — stop at the first rung that holds.
Read [solution-ladder.md](solution-ladder.md). Trace the flow the change touches first;
do not climb instead of reading. Repo / design / ADR stack choices override "prefer
native" for that stack.

**Completion criterion:** Chosen rung named (YAGNI / reuse / stdlib / native / installed
dep / one-liner / minimum); path that would over-build relative to that rung discarded;
single-call-site helpers stay colocated (solution-ladder **Colocate**), not in helpers/utils.

### 3b. Characterization (legacy / untested only)

When the change touches **existing shipping behavior** with **no test covering that
seam**, capture as-is first — see [characterization.md](characterization.md). Skip for
new seams with clear AC and no prior behavior to preserve.

**Completion criterion:** Characterization PASS before the first production edit, or
explicit skip (new seam / covered already) recorded.

### 4. Red-green loop

One vertical slice at a time — see [tdd-guide.md](tdd-guide.md):

1. Write failing test at confirmed seam (desired behavior — after 3b when it fired)
2. Minimal code to pass **at the rung chosen in step 3**. Apply [UI locators](#ui-locators)
   when the slice adds or changes controls or form fields.
3. Repeat for next slice
4. Refactor only after green (not during the loop)

**Completion criterion:** All acceptance criteria covered; tests pass on disk (see ship
**Disk gate**); no speculative code; WRITE-delta / RUN-all per
[characterization.md](characterization.md) when that branch fired.

### 4b. Status (multi-slice only)

When the feature has **more than one** seam slice, or the session uses `developer` for a long
implement: refresh [status-report.md](status-report.md) after each green slice and when
blocked. Skip for single-slice one-liners.

**Completion criterion:** Status table lists every planned slice; **Next** is one action; blockers
name an upstream skill when blocked.

### 5. Ship checklist

When source review is required or requested, enter the
[Review-Fix Protocol](../../docs/agents/review-fix-protocol.md) as soon as the implementation is
reviewable, unless already inside a fix batch. Apply this checklist during the loop; a repairable
failed check is a finding, not a reason to end the turn. Missing authority or a material
prerequisite still blocks the affected action.

- [ ] Types complete — no `any` without justification
- [ ] Error, empty, and loading states handled
- [ ] API error surfaces return friendly end-user messages; raw technical errors stay in logs/telemetry
- [ ] Accessibility considered (labels, focus, contrast)
- [ ] No secrets or credentials in code
- [ ] Conventional commit ready
- [ ] **Disk gate** — re-run the **gate-deciding** test/typecheck (and build if that is the
      ship gate) in the matching checkout yourself, or inspect authorized matching CI evidence; read real exit code/logs. A sub-agent or prior turn saying
      "green" is not enough — see [invocation.md](../../docs/agents/invocation.md)
      (**Verification after delegation**). Skip only for diffs with no runnable gate
      (e.g. docs-only).
- [ ] **Scope self-check** — fill [scope-self-check.md](scope-self-check.md); shrink
      any line that fails the pass rule (incl. **Colocate** / single-call helpers/utils)
      before declaring done
- [ ] **UI changes:** apply [visual-ship.md](visual-ship.md); verify applicable
      checks with matching rendered or static evidence as appropriate. Missing required rendered
      evidence blocks readiness. Record an authorized, policy-permitted exception separately;
      never mark an unverified check as passed
- [ ] **UI locators:** verify changed locators as described in [UI locators](#ui-locators).
- [ ] **Feature map:** when the index already has an area this diff touches, update that one
      `references/features/` file in this PR, including changed scopes and selectors in `Driving it`.
      Do not start a seed or run `/build-feature-map`.

**Completion criterion:** Every required ship gate verified; a policy-permitted exception to a
nonmandatory check is recorded separately from a pass. Disk gate exit code recorded
(or docs-only skip); scope self-check filled; diff passes the line-by-line pass rule.

### 6. Handoff

For authorized source changes with a required or requested pre-merge review, continue the
Review-Fix Protocol from step 5 with `code-review` in the same execution flow. Do not stop at a
review recommendation while the host can continue within scope. A fix batch, delegated or inline,
must return to the parent loop instead of starting another loop.

When/why cues (not a pasteable menu). End with `## Next Step` (CONTEXT.md **Handoff**) after the
ship checklist — prefer **exactly one**:

- `/code-review` — only if required review remains and the host cannot execute it in this run;
  provide the exact snapshot, specification or assumptions, and actual test evidence. Mark review
  incomplete. When the protocol completes, report readiness for approval, not merge authorization.
- Ship / done — implementation checks passed and no applicable review or other gate remains
- `/docs` — public integrator surface (API, MCP, CLI) just shipped
- `/e2e` — critical browser journey needs CI coverage (not a substitute for seam TDD)

Run the protocol when source changes are reviewable; required implementation and verification
checks must pass before readiness. If browser coverage or another prerequisite cannot be completed,
report that gate as blocked while continuing independent in-scope fixes. Do not force a full
review for a trivial change when policy and user scope do not require it, and do not skip a required review.
Name the higher-priority one when both `/docs` and `/e2e` could apply; two only if both surfaces
genuinely apply (each with when). When blocked: single escalate to the owner of the blocking gate.

**Completion criterion:** `## Next Step` names one preferred next action (two max with when/why).

## Small Fix

Use only for an authorized, bounded bug fix when scope and expected behavior are settled, the
failure and cause are confirmed at an existing public interface, and tests already capture the
relevant current behavior. Judge by impact, not diff size. Use the full Debug workflow when the
cause is uncertain, existing behavior lacks coverage, or the fix changes a cross-module contract
or a high-impact surface (such as payments, permissions, or data integrity). If a material
behavior choice is unresolved, ask only that question before editing the affected code.

1. At the existing interface, run or add a focused regression check and confirm it fails for
   the reported reason before changing production code.
2. Fix only the confirmed cause. Keep nearby code, comments, and formatting unchanged unless
   required by the fix. If the evidence no longer supports the cause, return to Debug.
3. Re-run the regression and relevant existing checks in the matching checkout, then inspect the
   complete diff. Apply the relevant [ship checks](#5-ship-checklist) and required review/handoff;
   the small-fix route does not waive test, UI, policy, or review gates. Report observed results
   and flag anything not run. Do not force a PRD or a ranked hypothesis list for this route.

## Debug Workflow

**Goal:** Fix with a tight feedback loop — see [debug-loop.md](debug-loop.md).

1. **Untested shipping code:** [characterization.md](characterization.md) PASS at the
   seam before editing production (skip if coverage already captures as-is)
2. Build a **tight** red-capable loop (failing test, curl, script)
3. Reproduce and minimise
4. Hypothesise (3–5 ranked, falsifiable)
5. Instrument one variable at a time
6. Fix + regression test at correct seam. Apply [UI locators](#ui-locators) when the fix adds
   or changes controls or form fields.
7. Cleanup debug logs; state hypothesis in commit message
8. **Disk gate** — run the gate-deciding command in the matching workspace or verify authorized matching CI evidence (same rule as Implement ship)
9. Run [scope-self-check.md](scope-self-check.md) — bug-fix diffs stay minimal; list
   cleanup temptations as follow-ups, do not sneak them in

**Completion criterion:** Loop goes green on matching workspace/CI evidence; regression test exists or seam gap
documented; characterization done or skipped with reason; scope self-check filled. For a
source-changing fix with an applicable pre-merge review gate, follow Implement steps 5–6 and the
Review-Fix Protocol; do not claim merge approval.

## Stack Defaults

Fallback tables only — when design Knowledge **search returns no match** (or the repo already chose
a stack). Do not skip search. Details: [stack-defaults.md](stack-defaults.md).

**Routing**

- Default: **TanStack Router** (`@tanstack/react-router`) — typed routes, search params
- SSR / fullstack greenfield: **TanStack Start** (Router included)
- Match existing project conventions when the repo already chose a stack

**State**

- Default: **Zustand** — UI chrome and cross-route client state; small domain-split stores
- Shareable/bookmarkable state → router search params, not Zustand
- Not Redux on greenfield

**React**

- Functional components + hooks (no class components unless error boundary)
- Type-safe, accessible, performance-focused

Match project conventions when they exist — these are fallbacks only.

## Agent

For large refactors or multi-file implementation in isolated context:

```
Use the developer to [task]
```

The agent reads this skill when invoked.
