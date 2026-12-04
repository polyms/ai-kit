---
name: docs
description: Business and developer-facing documentation — proposals, policies, SOPs, reports,
  API reference, tutorials, integration guides, migration notes. Invoke with /docs, write docs, API docs, tutorial, hướng dẫn tích hợp,
  viết tài liệu kỹ thuật, or use techlead for long doc sessions.
disable-model-invocation: true
---

# Docs — Technical Writing

**Native:** resolve the installed `SKILL.md` to its real source path before resolving relative
kit references.

**Codex / GitHub Copilot:** Apply [client compatibility](../../docs/agents/client-compatibility.md) before this workflow.

**All hosts:** Apply the [portable skill standard](../../docs/agents/portable-skills.md) and the target
project execution profile. Preserve draft/write authority and verify actual publication or file changes.

Write business-facing or developer-facing docs according to the requested audience. Not PRDs or UI specs.

For meeting minutes, knowledge capture, session handover and data analysis briefs, select the relevant
format from [work-records.md](work-records.md).

## Business documentation workflow

For proposals, policies, SOPs, reports and internal memos, read
[business-doc-template.md](business-doc-template.md) and the shared work artifact standard
(`docs/agents/work-artifact-standard.md`, bundled by the MCP provider). Identify audience and purpose;
read supplied sources; select relevant headings; distinguish facts from decisions or proposals; verify
claims and return the requested document. Draft by default. Publish only with explicit user direction
and available document integration. For requirements or ticket drafts, use the dedicated workflows.

For developer-facing documentation about existing or shipping systems, follow the workflows below.

**Readable first:** A stranger (new hire, integrator, agent author) must follow the doc without opening
Slack or guessing. Lead with purpose in full sentences; define terms once in prose. Repo paths and schema
names are welcome **after** the idea is clear — docs live in the repo, but path dumps are not a substitute for
explanation. Prefer tracker issue keys when pointing at product decisions (`SPROMPT-1`, `#12`).

**Boundary vs `/reqs`:** `/reqs` owns product requirements (what to build). **`/docs`** owns how
to use/integrate what was built.

**Boundary vs `/dev`:** `/dev` owns production code and TDD. **`/docs`** may cite seams and
examples; does not implement features or rewrite AC.

**Boundary vs `domain-modeling`:** Reading `CONTEXT.md` for vocabulary is fine. Active glossary
or ADR updates → escalate; do not expand product language in docs alone.

**Boundary vs the feature map:** `.agents/skills/feature-map/` (path in `docs/agents/feature-map.md`)
is an agent inventory. Do not rewrite it as a tutorial, and do not edit its four H2 headings.
Drift workflow skips that package. `/build-feature-map` owns it.

## Soft setup dependency

Prefer `docs/agents/language.md` when present for documentation language. No `/setup` gate.

## Quick Router

| Intent                         | Workflow                                  |
| ------------------------------ | ----------------------------------------- |
| API / MCP / CLI reference      | [Reference workflow](#reference-workflow) |
| Tutorial / how-to              | [Tutorial workflow](#tutorial-workflow)   |
| Breaking change / migrate      | [Migration workflow](#migration-workflow) |
| Review existing docs for drift | [Drift workflow](#drift-workflow)         |

## Reference Workflow

**Goal:** Accurate surface docs a stranger can call without Slack.

### 1. Orient

- Name the **public surface** (HTTP routes, MCP tools, CLI, package exports)
- Read types / OpenAPI / MCP schemas / skill frontmatter / ADRs that define contracts
- Note audience (integrator, contributor, agent author)

**Completion criterion:** Surface and audience stated; source-of-truth files listed.

### 2. Draft

For each operation/tool cover:

- Purpose (one sentence a stranger understands)
- Auth / prerequisites
- Inputs (required vs optional) + types
- Outputs / side effects
- Errors callers must handle
- One runnable example (curl, code, or MCP call)

Write the **why/what** before the path or identifier laundry list. If a product decision is tracked, link the
issue — do not say only "see the PRD in `docs/prd/…`".

**Completion criterion:** Every public entry has purpose, auth, I/O, errors, example; prose stands alone.

### 3. Verify

Run or mentally walk each example against current code. Flag undocumented behavior and
undocumented-but-public surface as gaps.

**Human-readable check:** a new integrator can complete the happy path from the doc alone — no required
detour through `CONTEXT.md` or a buried align note for the core flow.

**Completion criterion:** Examples match current contracts; gaps listed or fixed; human-readable check passed.

## Tutorial Workflow

**Goal:** Numbered path from zero to a working outcome.

### 1. Define outcome

One sentence: “After this, the reader can __.” Out of scope listed.

**Completion criterion:** Outcome + out-of-scope confirmed (or assumed and stated).

### 2. Steps

1. Prerequisites (tools, env, access)
2. Ordered steps — each step does one thing and has a **verify** (command, UI check, expected
   output)
3. Common failure paths (short)

Do not invent product behavior — if a step needs undecided product choice → `/reqs`.

**Completion criterion:** Stranger can finish without asking; every step has verify.

## Migration Workflow

**Goal:** Breaking-change readers upgrade without guessing.

- Before / after contracts
- Who is affected
- Step-by-step migrate + verify
- Rollback note when relevant

**Completion criterion:** Migrate path + verify for the happy case; unknowns marked.

## Drift Workflow

**Goal:** Docs match code (or explicit known drift).

1. Diff doc claims vs code/schema
2. Fix docs or file `/dev` issues when code is wrong
3. Do not “fix” product by documenting wishful APIs

**Completion criterion:** Drift list empty or each item assigned (doc fix vs `/dev` bug).

## Output locations

Prefer existing project paths (`docs/`, `apps/*/README`, skill body, kit site content). Ask
before creating a new top-level docs tree.

## Agent

For long doc sets or multi-file reference work:

```
Use the techlead to [task]
```

The agent reads this skill when invoked.

## Handoff

When/why cues (not a pasteable menu). End with `## Next Step` (CONTEXT.md **Handoff**) after docs
ship — prefer **exactly one**:

- Ship / link the doc path — docs done
- `/dev` — drift found that needs code fixes
- `/reqs` — undecided product needs discovery, stories, or enterprise PRD
- `/align` — plan or domain still fuzzy; need design-tree grill before more docs

Pick one preferred next action (two max only when the fork is genuine — each with when).
Escalation cues (cite `/devops` for infra Knowledge; pair with `/e2e` for tester how-to) may appear
in body prose; `## Next Step` still names one preferred.

**Completion criterion:** `## Next Step` names one preferred next action (two max with when/why).
