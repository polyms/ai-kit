---
name: reqs
description: Requirements — discovery interview, enterprise PRD, user stories, acceptance criteria, scope,
  MVP, MoSCoW, RICE. Invoke with /reqs, requirements, user stories, PRD generator, FRD, functional
  requirements, đặc tả chức năng, ưu tiên backlog, or stakeholder alignment, BRD, business requirements.
  Also synthesize aligned decisions into lean PRDs and publish when explicitly requested. Plan grill → /align.
disable-model-invocation: true
---

# Reqs — Requirements

**Native:** resolve the installed `SKILL.md` to its real source path before resolving relative
kit references.

**Codex / GitHub Copilot:** Apply [client compatibility](../../docs/agents/client-compatibility.md) before this workflow.

**All hosts:** Read [portable skill standard](../../docs/agents/portable-skills.md) and the target project's execution profile. Choose actual authorized tools for the same source, preserve project policy and verify writes. Draft unless publication or mutation is explicitly requested. Missing access blocks only the affected action.

Turn ideas into engineering-ready artifacts. Read this skill fully before producing output.

Read `docs/agents/language.md` when present — write PRDs and stories in that language (**one prose language**;
**English thrift** — prefer confirmed language for ordinary words; only pure-tech / specialty tokens stay
English — no mid-sentence EN/VI mix; VI SSOT `skills/setup/language.md`). No file: match the issue tracker's
existing language; same prose-vs-token bar.

Read `docs/agents/requirements.md` when present — follow its **Confirmed default** (Standard, MVP, or
AI-optimized). No file: Standard, the enterprise template; the kit copy of that catalog is
`skills/setup/requirements.md`.

## Choose one workflow

- Missing problem or scope → discovery and enterprise PRD.
- Scope already established → codebase-first or [lean PRD synthesis](lean-prd-workflow.md); no repeat interview.
- Explicit publish request → [lean PRD synthesis and publication](lean-prd-workflow.md), with test-seam,
  open-question, authorization, tracker/label and mirror gates. A draft request never publishes.
- Design-tree forks or terminology alignment → `align` only if materially needed.

Legacy `/to-prd` means the lean synthesis/publication workflow of `reqs`, subject to the same
approval gates. Do not load another skill or rewrite approved requirements.

## Assumptions and changes

Use [assumptions-and-change.md](assumptions-and-change.md) when the request involves validating
premises, revising approved requirements, or tracing requirements to tasks and QA. Preserve agreed
scope and identifiers; do not treat unvalidated assertions as accepted requirements.

When a QA question, environment observation or draft feature map raises a possible business
rule change, keep that material **Pending** until the authorized product decision owner confirms
it. Existing approved requirements remain the baseline; a confirmed answer that changes
behavior needs a traceable approved revision, not a silent rewrite. Environment verification
alone does not approve requirements or documentation completeness.

## Business requirements workflow

When the user explicitly requests a business-facing BRD or business requirement ticket, use
[business-requirements-template.md](business-requirements-template.md) and the shared work artifact
standard (`docs/agents/work-artifact-standard.md`, bundled by the MCP provider). Focus on business
outcomes and rules; use the enterprise PRD for detailed product behavior. Do not create a second
artifact unless requested. If project context is unavailable, use supplied inputs and flag unknowns.
The skill drafts requirements; publishing requires explicit user direction and an authorized integration; apply the relevant readiness and destination gates.
The existing PRD and engineering handoff workflows below remain unchanged.

## Document types

Default requirements artifact: the enterprise PRD. An explicit business-facing BRD uses the business
requirements workflow above. Other requests (FRD, SRS, QRD, MRD, TRD) land in a section of that PRD
or outside this skill — the **Other families** table in the requirements catalog (see
top) names which. Do not open a second document.

## Quick Router

For aligned synthesis/publication, follow [lean PRD workflow](lean-prd-workflow.md) rather than repeating discovery.

| User intent                       | Workflow                                            | Reference                                                |
| --------------------------------- | --------------------------------------------------- | -------------------------------------------------------- |
| Discovery + formal enterprise PRD | [PRD workflow](#prd-workflow)                       | [enterprise-prd-template.md](enterprise-prd-template.md) |
| User stories / backlog            | [User story workflow](#user-story-workflow)         | [user-story-guide.md](user-story-guide.md)               |
| Làm rõ req / clarify              | [Discovery workflow](#discovery-workflow)           | [prd-interview.md](prd-interview.md)                     |
| Codebase đã đủ, đừng phỏng vấn    | [Codebase-first](#codebase-first)                   | [lean-prd-template.md](lean-prd-template.md)   |
| Ưu tiên / prioritize              | [Prioritization workflow](#prioritization-workflow) | —                                                        |
| Review req hiện có                | [Refinement workflow](#refinement-workflow)         | —                                                        |

## Discovery Workflow

**Goal:** Problem statement + scope boundary before any spec.

When either is missing, use the relevant questions in [prd-interview.md](prd-interview.md) to
resolve material gaps. Reuse approved context and confirm only new or changed scope decisions;
do not require the entire interview when existing evidence already settles most of it.

**Completion criterion:** User confirms problem statement and scope boundary (in scope and out of scope,
including who is not a user).

## Codebase-first

**Goal:** Lean PRD from the repo when `collab` passes an inference brief, or the user says to
draft from the codebase without an interview.

1. Do **not** run [prd-interview.md](prd-interview.md), the confirmation turn, or the behavior-pass
   questions. The brief already settled scope.
2. Draft content from [lean-prd-template.md](lean-prd-template.md) with proposed `docs/prd/<slug>.md`. Write to the target only when requested and authorized. Fill a
   section or delete it. Do **not** publish a tracker issue.
3. Put inferences under **Assumptions**. Cite the product pattern in prose ("same as the member
   list"), not a repo path, unless the user asked for paths.
4. Use `[NEEDS CLARIFICATION]` only for a blocking fork the brief left open. Do not invent a
   threshold the brief did not infer.
5. Return the actual draft or verified file path and any markers to the parent. Do not ask the user a second interview.

**Completion criterion:** Required lean PRD content is complete (with explicit blocking markers if any); actual file verified only for authorized writes, otherwise draft returned with proposed path; no tracker issue or repeated interview.

When the user invoked `/reqs` this way themselves (no `collab` parent), end with `## Next Step`
→ `/design` if the feature has a screen, otherwise → `/reqs` (publish the approved lean PRD if requested).

## PRD Workflow

**Goal:** Complete enterprise PRD ready for engineering + design review — delivered in chat (and optionally
`docs/prd/`), **not** published to the issue tracker.

1. Run the [Discovery Workflow](#discovery-workflow) if the problem statement or scope boundary is missing
2. Run the behavior pass in [prd-interview.md](prd-interview.md) when its gate applies
3. Fill [enterprise-prd-template.md](enterprise-prd-template.md), shaped by the confirmed default in
   `docs/agents/requirements.md` — no empty headers: fill a section with real thinking or delete it and note
   the deletion in Appendix
4. Mark unresolved details inline with `[NEEDS CLARIFICATION: …]` — never invent a threshold, method,
   recovery behavior, market size, or capacity number the user didn't settle
5. End with open questions (collected markers) and `## Next Step` (see [Handoff](#handoff))
6. Re-read as an outsider / non-builder (any role, no repo knowledge) and run the
   [quality checklist](#quality-checklist). When prose language is Vietnamese, also run the English-thrift
   read-aloud test in `skills/setup/language.md`.

**Completion criterion:** Every checklist row passes; no tracker issue created by this skill.

## User Story Workflow

**Goal:** Epic → stories → acceptance criteria, ready for sprint planning.

1. Identify epics from PRD or feature description
2. Break into INVEST stories per [user-story-guide.md](user-story-guide.md)
3. Write acceptance criteria (Gherkin for complex flows, checklist for simple)
4. Tag priority (P0/P1/P2) and estimate hint (S/M/L) if context allows
5. Flag dependencies between stories

**Completion criterion:** Every story has testable acceptance criteria; no story spans multiple user goals.

## Prioritization Workflow

**Goal:** Ranked backlog with MVP cut line.

Choose framework based on context:

- **MoSCoW** — fast scope negotiation, good for fixed deadlines
- **RICE** — data-driven when reach/impact/confidence are estimable

Output table:

| Item | Score/Priority | Rationale |
| ---- | -------------- | --------- |
| ...  | ...            | ...       |

Mark **MVP line** clearly. List items deferred with reason.

**Completion criterion:** User can identify what ships in v1 vs later.

## Refinement Workflow

**Goal:** Improve existing requirements document.

1. Read provided material completely
2. Produce **gap analysis**:
   - Ambiguous language (quote + suggested rewrite)
   - Missing edge cases
   - Missing NFRs
   - Untestable acceptance criteria
   - Hidden dependencies
3. Provide revised sections, not just criticism

**Completion criterion:** Every gap has a concrete fix or open question.

## Quality Checklist

This checklist applies to enterprise/discovery drafts. Lean synthesis uses its own preserved
human-readable checklist and the shared work artifact standard; publication gates are separate.

Before delivering any artifact, verify:

- [ ] Problem statement answers "why" before "what"
- [ ] Success metrics are measurable (number, threshold, or binary outcome)
- [ ] Scope has explicit out-of-scope section
- [ ] Stories are prioritized (P0/P1/P2) and each is independently testable — P0 set alone is a shippable
      slice; every P0 story has Given/When/Then; story titles name the outcome (not `US#n` alone)
- [ ] Acceptance criteria are testable (no "user-friendly", "fast", "easy" without definition)
- [ ] Each functional requirement names how it is verified; a row too broad for one check is split
- [ ] Functional requirements and user flows state behavior. Colors, layout, and visual design are not there
      — that is `/design`
- [ ] Each primary workflow has an error behavior, or a `[NEEDS CLARIFICATION]` marker
- [ ] **Model behavior** is filled only when output can be wrong on the same input — otherwise the subsection
      is deleted and noted in the Appendix
- [ ] Kept NFR rows have a measurable target or a marker, and a blocking or advisory ship gate
- [ ] Accessibility and security considered where applicable
- [ ] Who is not a user is named, or marked `[NEEDS CLARIFICATION]`
- [ ] Assumptions and constraints sit in their own section when any exist — separate from facts
- [ ] Out of scope is a list of specific exclusions
- [ ] Priority cut, drafted stories, and any proposed metric targets are labeled as a proposal pending user
      review
- [ ] No silent guesses — unresolved details carry `[NEEDS CLARIFICATION]` markers, collected under open
      questions
- [ ] **Human + AI readable** — any role understands scope from the body alone; plain language (define domain
      terms once); no wave-rollup or agent-only shorthand; no repo-path banner; cut scope deleted or under Out
      of scope (no strikethrough) — see Audience on [enterprise-prd-template.md](enterprise-prd-template.md)
- [ ] **Prose language** — native in `docs/agents/language.md`; **English thrift** when Vietnamese (prefer VI
      for ordinary words; only pure-tech / specialty tokens stay English — no flavor English / mid-clause
      mix; SSOT `skills/setup/language.md`)
- [ ] **No internal repo links** — no repo paths, blob URLs, or `docs/…` / `CONTEXT.md` links in body or
      Appendix unless the user asked; tracker issue keys/URLs and opaque ids (`FR-01`, open-question markers)
      are fine
- [ ] **No publish** — this skill did not create a tracker issue; publication is a separate explicitly authorized lean workflow

## Handoff

End with `## Next Step` — CONTEXT.md **Handoff** (one preferred; two max). Cue defaults:

| Next step | When                                                              |
| --------- | ----------------------------------------------------------------- |
| `/reqs` (publish) | Enterprise draft ready to publish as a lean tracker PRD (default) |
| `/design` | UI flows / design specs are the clear next work                   |
| `/align`  | Plan or domain still fuzzy — need grill before publish            |

```
## Open Questions
- [list unresolved items]

## Next Step
→ /reqs — publish the approved lean PRD if requested
```

**Completion criterion:** `## Next Step` names one preferred skill (two max with when/why).

## Anti-Patterns

| Avoid                                          | Do instead                                         |
| ---------------------------------------------- | -------------------------------------------------- |
| Feature list without problem                   | Lead with user problem + outcome                   |
| Vague AC: "works well"                         | "Loads in <2s on 3G; shows skeleton while loading" |
| One giant story                                | Split by user goal (INVEST)                        |
| Solution in req before validation              | Problem + options + recommendation                 |
| Missing error flows                            | Include failure/empty/loading states               |
| Unrequested second BRD, FRD, MRD, TRD, QRD     | One PRD — [Document types](#document-types)        |
| Publishing PRD via `gh` here                   | Use the lean publication workflow only when authorized                      |
| Repo/code links in body or Appendix by default | Write the requirement; omit paths unless asked     |
| Flavor English in a Vietnamese body            | Prefer VI; keep only tech specialty tokens         |

Human-readable PRD anti-patterns (repo-path banner, `US#n`-only titles, strikethrough cut scope, English
thrift) live in [enterprise-prd-template.md](enterprise-prd-template.md) — single source of truth; do not
restate the full tables here.

## Agent

For deep PM work in an isolated context, delegate to the **pm**:

```
Use the pm to [task]
```

The agent reads this skill when invoked (`skills/reqs/`).
