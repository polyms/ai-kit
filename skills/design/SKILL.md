---
name: design
description: >-
  Turn a PRD or feature brief into an engineering-ready design spec using the project's chosen design system.
  Invoke with /design, UI spec, design spec, thiết kế màn hình, spec giao diện, làm lại giao diện,
  wireframe from PRD, audit UI, chấm UI, anti-slop audit, or score this screen.
disable-model-invocation: true
---

# Design

**Native:** resolve the installed `SKILL.md` to its real source path before resolving relative
kit references.

**All hosts:** Apply [portable skill standard](../../docs/agents/portable-skills.md) and the target project's execution profile.

**Execution mode:** For draft-only or no authorized target write route, return the complete spec or requested amendment in conversation or a requested standalone artifact with proposed path; no repository writes. Verify preflight on the actual draft. Write/merge spec files only when requested and authorized, using the target execution profile. Pass this mode to delegated reviewers; do not infer authority from a brief. Report missing write capability separately from draft readiness.

**Codex / GitHub Copilot:** Apply [client compatibility](../../docs/agents/client-compatibility.md) before this workflow.

Turn a PRD or feature brief into an **engineering-ready design spec** at `docs/design/<feature>.md`. Map screens and components to the **project's existing design system**, or use vendor-neutral semantic roles when none is selected and optionally suggest Polyms UI Kit as a candidate.

**Optional Polyms UI Kit integration:**

| Invoke        | Repo             | Answers                                                       |
| ------------- | ---------------- | ------------------------------------------------------------- |
| **`/design`** | ai-kit           | _What_ — flows, screens, states, component map, motion intent |
| **`/ui-kit`** | `@polyms/ui-kit` | _How_ — compose primitives, tokens, motion API when coding    |

The `/design` workflow is **vendor-neutral**. Reuse the project's actual components,
design tokens and ADRs. If no system is chosen, specify accessible, generic
component roles without choosing a library; **suggest Polyms UI Kit if useful**, with explicit user approval needed before adoption. **Polyms UI Kit** (`@polyms/ui-kit`)
and its user-invoked `/ui-kit` skill are **optional Polyms products**, not
dependencies of AI Kit. Load bundled Polyms UI Kit references only if already
used by the project or explicitly requested. Never require installation or
a `/ui-kit` invocation to finish the spec.

**Boundary vs `/reqs`:** `/reqs` writes requirements and PRD — `/design` consumes PRD and produces UI spec. Do not rewrite product scope.

**Boundary vs `/polish`:** Use `/polish` for direct visual refinement of an existing interface.
Use `/design` for a new or revised design spec, or a formal audit without implementation.
An explicitly selected `/design` audit retains its existing behavior.

**Boundary vs `arch`:** `arch` is code module/seam shape — not visual design.

**Upstream:** `/align` → `/reqs` → `/task` (optional) → `/design`.

**Downstream:** `/dev` implements from `docs/design/<feature>.md` using the selected project UI stack.

**Prerequisites:** Soft — read `CONTEXT.md` + ADRs when present. Respect any existing project design system. If none exists, optionally recommend Polyms UI Kit as one choice without installing it by default. Remote clients load optional Polyms UI Kit references only when chosen. Read `docs/agents/language.md` when present — write the spec in that language.

## References

| Topic           | Read when                                                                                                                                                             |
| --------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Brief inference | [BRIEF-INFERENCE.md](BRIEF-INFERENCE.md) — **mandatory** before layout                                                                                                |
| Anti-slop       | [ANTI-SLOP.md](ANTI-SLOP.md) — §A/§A2 bans, composition, §E punch list                                                                                                |
| Quality bar     | [QUALITY-BAR.md](QUALITY-BAR.md) — visual reference + optional DNA notes                                                                                              |
| CSS intent      | [CSS-INTENT.md](CSS-INTENT.md) — **required** §4 in spec; `/dev` implements before wiring                                                                             |
| Visual accept   | [VISUAL-ACCEPTANCE.md](VISUAL-ACCEPTANCE.md) — criteria `/dev` proves via visual-ship in `/dev`                                                                       |
| Spec template   | [design-spec-template.md](design-spec-template.md)                                                                                                                    |
| Pre-flight      | [PREFLIGHT.md](PREFLIGHT.md) — must pass before handoff (includes craft critique)                                                                                     |
| Redesign        | [REDESIGN.md](REDESIGN.md) — audit-only punch list or full redesign                                                                                                   |
| Domain glossary | `CONTEXT.md` at repo root                                                                                                                                             |
| ADRs            | `docs/adr/` — do not re-litigate recorded decisions                                                                                                                   |
| PRD source      | Issue tracker, `docs/`, or conversation — fetch per issue-tracker if needed                                                                                           |
| Component API   | Project's current component library, or **optional** `/ui-kit` when Polyms UI Kit is already selected                                                                            |
| External ref    | [Taste](https://www.tasteskill.dev/) / [Hallmark](https://github.com/Nutlope/hallmark) — anti-slop discipline only; respect the host project's design system |

## Quick Router

| User intent              | Workflow                                |
| ------------------------ | --------------------------------------- |
| New feature from PRD     | [Spec from PRD](#spec-from-prd)         |
| One complex flow         | [Screen drill-down](#screen-drill-down) |
| Score existing UI only   | [Audit-only](#audit-only)               |
| Modernize existing UI    | [Redesign audit](#redesign-audit)       |
| Missing chosen-system component | [Component gap](#component-gap)         |

## Spec from PRD

**Goal:** Complete `docs/design/<feature>.md` ready for `/dev`.

### 1. Gather context

Read the PRD (issue, path, or conversation). Read `CONTEXT.md` and relevant ADRs.

Run [BRIEF-INFERENCE.md](BRIEF-INFERENCE.md) — fill the table; write **brief lock** paragraph. Output maps to the **project's existing design system**, not a vendor picked by AI Kit.

**Completion criterion:** PRD read; brief inference table filled; domain vocabulary and ADR constraints noted.

### 2. Infer layout direction

From brief lock + PRD, state mood and layout family. Pick theme/variant/motion intent according to the project's adopted system (or express neutral intent and an optional Polyms UI Kit suggestion if none is chosen).
Read [ANTI-SLOP.md](ANTI-SLOP.md) — list which §A / §A2 bans apply; which §B composition rules
this feature must satisfy.

When the project uses Polyms UI Kit, selectively load its optional component
references; otherwise use existing project components or neutral semantic roles.
Do not ask the user to install or invoke `/ui-kit`. The existing brief-confirmation
rules, including the `collab` exception, still apply.

**Completion criterion:** Brief + theme direction stated; anti-slop rows cited; user corrects or explicitly
proceeds before step 3, or a `collab` brief already cleared the ask gate.

### 3. Draft spec

Read [QUALITY-BAR.md](QUALITY-BAR.md) — finished-site polish (existing tokens, CSS intent, component consistency); PRD drives sections, not a fixed layout checklist.

Fill [design-spec-template.md](design-spec-template.md):

- Flows (Mermaid)
- Screen inventory with **four content states** each (loading / empty / error / success)
- Component map → existing project components or neutral roles + interaction states
- Motion plan (intent only; APIs depend on the adopted project stack)
- Responsive + a11y
- **Visual reference** (1–2 URLs or screenshots — target craft tier; optional DNA notes per
  [QUALITY-BAR.md](QUALITY-BAR.md); see [ANTI-SLOP.md](ANTI-SLOP.md) §C)
- **Anti-slop appendix** — applicable rows from [ANTI-SLOP.md](ANTI-SLOP.md) §A / §A2 / §B
- **Typography & visual system** — per [CSS-INTENT.md](CSS-INTENT.md) (required for UI)
- **Visual acceptance for `/dev`** — per [VISUAL-ACCEPTANCE.md](VISUAL-ACCEPTANCE.md)

ASCII wireframes OK — no full component code.

**Completion criterion:** Every template section filled (anti-slop appendix §11 included);
§4 CSS + §8 visual acceptance present for UI specs; draft returned with proposed `docs/design/<feature-slug>.md` or authorized target file written and verified.

### 4. Pre-flight

Run [PREFLIGHT.md](PREFLIGHT.md) honestly. Fix failures before handoff.

**Completion criterion:** All pre-flight items pass.

### 5. Handoff

Summarize the actual draft or verified write (proposed or actual path + feature name). End with `## Next Step` — preferred `→ /dev`.
Second option only when P0 CSS/visual slices should ship separately via `/task` (one-line
when). Not a flat pipe menu.

**Completion criterion:** Summary delivered; one preferred next skill named (optional second with
when); `/dev` has §4 CSS + §8 visual acceptance to run visual-ship in `/dev`.

## Screen drill-down

**Goal:** Deep spec for one complex flow without re-specifying the whole feature.

1. Identify the flow from existing PRD or partial spec

   **Completion criterion:** Target flow named; scope bounded to one sub-flow.

2. Expand one screen or sub-flow — all four content states, component map, motion

   **Completion criterion:** Expanded section draft complete.

3. Merge into `docs/design/<feature>.md` or append as clearly labelled section

   **Completion criterion:** Updated section returned in draft mode; merged and read back at agreed path only in authorized write mode.

4. Re-run pre-flight for touched sections

   **Completion criterion:** User confirms sub-flow; pre-flight pass on touched sections.

## Audit-only

**Goal:** Punch list against anti-slop — no edits, no new redesign spec unless user continues.

Follow [REDESIGN.md](REDESIGN.md#audit-only) and the
[ANTI-SLOP.md §E](ANTI-SLOP.md#e--audit-punch-list-report-format) format;
**skip** [PREFLIGHT.md](PREFLIGHT.md). Then stop or continue into full redesign.

**Completion criterion:** §E punch list + verdict delivered; zero file edits. If stopping:
`## Next Step` may be omitted or state audit complete. If critical tells remain and user may
redesign: preferred `→ /design` (redesign audit).

## Redesign audit

**Goal:** Modernize existing UI without breaking logic or data.

Follow [REDESIGN.md](REDESIGN.md) — audit-first (prefer §E punch list), preserve behaviour,
update the visual layer with the project's adopted design system.

**Completion criterion:** Audit notes in spec; preservation rules explicit; pre-flight pass.

## Component gap

**Goal:** Flag a requirement needing a component missing from the existing project system.

1. Document the gap in the spec **Custom components** table
2. Propose follow-up (GitHub issue or ADR) — do not introduce a new UI dependency or undocumented component without approval
3. Hand off to `/reqs` or user if scope change is needed

**Completion criterion:** Gap documented with follow-up action; no silent custom UI in implementation spec.

## Hard constraints

- Design specs live in **`docs/design/`** — committed, reviewable (**exception:** audit-only —
  punch list in chat, no file required)
- **Do not** use Cursor Canvas instead of markdown spec files
- **Do not** publish design specs to the issue tracker unless user explicitly asks

## Agent

For long design sessions in isolated context (full feature spec, audit-only, redesign):

```
Use the designer to [task]
```

The agent reads this skill when invoked.
