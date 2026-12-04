---
name: craft
description: Reference for writing and editing ai-kit skills — predictability, invocation, pruning. Invoke with /craft, viết skill, chỉnh skill, audit skill, review skill, rà soát skill, authoring SKILL.md, or editing skills in this repo.
disable-model-invocation: true
---

# Craft — Writing Great Skills

**Native:** resolve the installed `SKILL.md` to its real source path before resolving relative
kit references.

**Codex / GitHub Copilot:** Apply [client compatibility](../../docs/agents/client-compatibility.md) before this workflow.

**All hosts:** Read [portable skill standard](../../docs/agents/portable-skills.md). Use the target project execution profile for read/write/test routes. For delegated hosts, return a proposed patch or branch/PR when authorized; do not claim unrun checks.

Adapted from
[Matt Pocock's writing-great-skills](https://github.com/mattpocock/skills/blob/6bcbcb09e2f1ed5fa20b4e890c732ecbb58c6b64/skills/productivity/writing-great-skills/SKILL.md)
(MIT, copyright Matt Pocock). **Predictability** means a repeatable process, not identical output.

**Bold terms** are defined in [glossary.md](glossary.md).

## ai-kit Conventions

When authoring skills in this repo:

| Rule                       | Example                                                                                                                         |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| Short invoke name          | `/reqs`, `/align`, `/dev` — not `/product-management`                                                                           |
| Slash in invoke context    | `/name` in pipeline, handoffs, Invoke column — all skills                                                                       |
| No slash in delegation     | `Run align-loop`, `Use arch`, reaches `dev` — model-invoked only                                                                |
| Folder = skill name        | `skills/reqs/SKILL.md` → `name: reqs`                                                                                           |
| Optional agent             | `agents/<role>.md` for isolated deep work — org role (`pm`, `designer`, `developer`, `tester`, `techlead`); not 1:1 with skills |
| Templates in sibling files | `enterprise-prd-template.md`, linked from `SKILL.md`                                                                            |
| Invocation follows intent  | Native manual-only where explicit selection matters; MCP selection follows its own policy                                        |
| Bilingual descriptions     | WHAT in English; triggers in EN + VI (users mix both languages)                                                                 |
| No Cursor built-ins        | Do not copy `skills-cursor/` content                                                                                            |
| Host authority             | Preserve approved scope, project policy, evidence and side-effect gates                                                         |
| Handoff `## Next Step`     | Stage end: one preferred `→ /skill` (two max with when/why) — SSOT CONTEXT.md **Handoff**                                       |

Structure:

```
skills/<name>/
├── SKILL.md          # required
├── *.md              # optional reference/templates
└── scripts/          # optional utilities
```

## Invocation

For Codex, pair every `disable-model-invocation: true` skill with
`agents/openai.yaml` containing `policy: { allow_implicit_invocation: false }`.
Keep the existing frontmatter for Cursor, Claude, and Copilot. Runtime differences
are defined in [client compatibility](../../docs/agents/client-compatibility.md).

Repo rules: [docs/agents/invocation.md](../../docs/agents/invocation.md). Setup deps: [ADR-0001](../../docs/adr/0001-skill-setup-dependencies.md).

Choose invocation from the recurring workflow and the need for explicit user control, not a default
bias toward either mode. Distinguish native invocation from conversational MCP selection; preserve
the actual host policy. Classify **hard vs soft** `/setup` dependencies before writing prerequisites.
Use existing discovery, descriptions, quick routers and composition before proposing a new router.
Catalog growth alone is not a reason to add a router. See [glossary.md](glossary.md).

## Writing the Description

**Bilingual triggers (ai-kit):** State WHAT in English for precision. Add WHEN triggers in **both English and Vietnamese** — users switch languages mid-session. One trigger per branch; collapse synonyms.

Model-invoked descriptions do two jobs — state what the skill is, list **branches** that trigger it:

- **Name the user outcome and workflow** before generic expertise labels.
- **One trigger per branch** — collapse synonym duplication.
- State important boundaries: when another skill owns the outcome, or a mode is read-only.
- Keep descriptions concise, without relying on a keyword alone to determine intent.

## Information Hierarchy

Content ranked by how immediately the agent needs it:

1. **In-skill step** — ordered action in `SKILL.md`. Each step ends on a **completion criterion** — checkable and, where it matters, exhaustive.
2. **In-skill reference** — definition, rule, or fact in `SKILL.md`, consulted on demand.
3. **External reference** — sibling file reached by **context pointer**, loaded only when pointer fires.

**Progressive disclosure** — push reference down the ladder so the top stays legible. Inline what every **branch** needs; pointer what only some branches reach.

**Co-location** — keep a concept's definition, rules, and caveats under one heading.

## Workflow boundaries

Start from recurring user jobs, not a taxonomy of professional expertise. Inspect existing skills,
their routes, deliverables, context and handoffs before proposing an addition or consolidation.

- Extend a branch or reference when it shares the same outcome, evidence and completion gates.
- Separate skills when user intent, deliverables, invocation, ownership, context or handoffs are
  materially different and independent use justifies the added load.
- Prevent premature completion with explicit gates and progressive disclosure before splitting.
- Neither adding nor reducing the skill count is a quality objective.
- Keep reusable methodology and general expertise in core; product-specific APIs, domain rules
  and private context belong to the consumer. The host owns execution, permissions and memory.

Retain established skill boundaries and compatibility unless the requested change explicitly
requires revising them. Check both direct use and consumer inheritance.

## Pruning

- **Single source of truth** — one authoritative place per meaning
- **Relevance** — does the line still bear on what the skill does?
- **No-op test** — does the line change behaviour vs the default? Delete whole sentences that fail.

## Leading Words

Compact pretrained concepts the agent thinks with (_tight_, _red_, _tracer bullets_). Anchor execution in the body; anchor invocation in the description. Collapse restated triads into one token.

## Failure Modes

| Mode                     | Cure                                                                     |
| ------------------------ | ------------------------------------------------------------------------ |
| **Premature completion** | Sharpen the gate; disclose later references only when needed |
| **Duplication**          | Single source of truth                                                   |
| **Sediment**             | Prune stale layers aggressively                                          |
| **Sprawl**               | Disclose references; split only for a distinct workflow                  |
| **No-op**                | Stronger leading word or delete the line                                 |

## Workflow — Edit or Create a Skill

1. Inspect the recurring user workflow, existing skill boundaries and relevant project contracts.

   **Completion criterion:** Outcome, inputs, deliverables, handoffs and appropriate owner
   established; existing scope preserved or a material boundary change justified.

2. Draft `name` + `description` (third person, WHAT + WHEN)

   **Completion criterion:** Frontmatter has valid `name`, bilingual WHEN triggers, and correct invoke mode.

3. Outline steps with completion criteria, or flat reference if no sequence

   **Completion criterion:** Every step has a checkable completion criterion, or reference-only
   layout is justified. Read-only, draft, authorized write and evidence gates remain distinct.

4. Push detail to sibling files — keep `SKILL.md` under 500 lines

   **Completion criterion:** `SKILL.md` under 500 lines; references one level deep.

5. Run the failure-mode checklist and verify references, invocation metadata, starter/branch paths,
   relevant handoffs and regression scenarios. Use existing tests rather than a new framework.

   **Completion criterion:** No unresolved material duplication, scope drift or broken active
   references; actual checks and their limits recorded.

## Evaluate changes

For work skills, use the fixtures and rubric in `evals/work-skills/`. Compare the same prompts with
and without the skill on the same client/model. Record output evidence, failures and measurements when
available; do not claim evaluation success without running cases. Add anonymized regression cases
for observed failures. Keep evaluation fixtures separate from runtime skill instructions.
