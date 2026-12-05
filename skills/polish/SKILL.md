---
name: polish
description: >-
  Visually improve or redesign an existing UI while preserving functionality and the repo design
  language. Use for UI polish, visual unslop, generic or poor-looking UI, hierarchy, layout, color,
  typography, spacing, làm đẹp giao diện, chỉnh UI, bớt giống AI, chinh giao dien, lam dep UI.
  Also help establish or update scoped visual preferences. Select by intent or explicit invocation.
  Use copyedit for wording. Clarify whether "unslop this page" means copy or visuals if unclear.
  New feature specs, functional bugs and rebrands have separate workflows.
---

# Polish

**Native:** resolve the installed `SKILL.md` to its real source path before resolving relative
kit references.

Make the interface visibly better, not merely cleaner in code. For broad requests, **design
before building; judge the rendered design before accepting it**. For a narrow fix, skip
unnecessary exploration. Preserve the design system, not a weak page composition.
Reuse the user's established visual preferences for the owning product; see
[building visual preferences](visual-preferences.md). Optional [prompt recipes](prompt-recipes.md)
express ambition, not a fixed aesthetic. A short prompt remains valid; infer depth from the debt.

**Mode:** An imperative request to polish an existing screen asks for implementation in an
authorized writable workspace. Check target, permissions and project policy. Explicit audit-only,
proposal-only, draft-only and no-edit instructions win; skill selection alone is not write authority.
Do not infer commit, merge, deploy or changes to external systems.

**Preference-only requests:** Help establish, review or update visual preferences using the
[preference guide](visual-preferences.md); stop after the requested draft or authorized record
update. No existing screen, UI edit, mockup or render verification is required for this task.
Confirm only unresolved durable choices; do not turn preference approval into UI edit authority.
For a combined request, establish the applicable context and continue the requested polish.

**References:** Apply the [portable skill standard](../../docs/agents/portable-skills.md) and
execution profile; Codex/Copilot use [client compatibility](../../docs/agents/client-compatibility.md). Load
[visual craft](visual-craft.md) for broad or repeated polish; MCP starter includes it. For systemic
or repeated visual debt also read [art direction](art-direction.md); MCP request the exact path
`skills/polish/art-direction.md` if not loaded. For preference discovery, creation or updates,
read `skills/polish/visual-preferences.md` from the same pack (native: adjacent file).
Keep narrow fixes lightweight.
Use the host's available visual tools and authorized delegation. Do not require a vendor,
install a new runtime or transmit private project data to an unapproved service.

## 1. Context and baseline

Inspect the real page at normal scale and capture representative desktop/mobile, theme and
content states. Read relevant source, actual shared tokens, component APIs, project instructions
and comparable pages in the owning app. Identify the primary task, brand, layout conventions,
and what must stay: routes, data, API contracts, permissions, analytics, meaningful copy, legal
content, controls, accessibility and behavior.
A local request needs only relevant context; do not audit or edit unrelated pages.
A screenshot or live URL without writable source supports a bounded audit or proposal, not a claim
of changing the real app. Escalate material unresolved brand, information architecture, feature or
library decisions before the affected edits; continue independent authorized work. Do not ask for
approval of each ordinary visual decision.
Discover applicable visual preferences in the target project's existing design guidance or
`docs/agents/visual-preferences.md` (optional, not AI Kit storage). Reuse supplied preferences and
available native conversation context; respect their scope and confirmation status. Do not ask
again or require setup. If preferences are absent, infer a provisional direction from the repo
and continue; offer to establish preferences when useful, without blocking implementation.

Determine depth using the craft guide:
- Sound: an evidenced no-op is valid.
- Localized: a targeted fix and comparison.
- Systemic: page-level visual redesign within the repo design language.
Repeated dissatisfaction reopens the visual target and makes systemic redesign the working
hypothesis until evidence supports a narrower fix. Do not infer readiness from missing evidence.

Record baseline capture/reference paths and the unresolved design problem. When preview
fails, continue safe, evidence-supported source work and independent checks; do not claim
rendered acceptance or silently switch to audit-only. Missing source or authority blocks edits.

## 2. Design: explore, critique, select

For systemic debt, prioritize task-relevant user-approved preferences and inspect a strong
comparable quality reference when available, in addition to the repo design baseline.
Use art direction to translate its visual relationships into the repo's actual tokens and patterns.
Record the source, what to borrow and what not to borrow.
Explore two materially different visual directions for the same task and repo design language.
Use actual visual candidates when feasible: rendered scratch prototypes with existing primitives,
editable mockups or permitted generated concepts. If the host cannot
create separate previews, sketch concrete region proportions, token roles and type hierarchy,
then use the first authorized implementation as the visual candidate. Do not install a new
runtime or wait for unavailable tools. Text-only alternatives are not rendered candidates.

Use independent designers and a fresh design director when authorized and available; otherwise
work inline, in sequence, and disclose the lack of independence. Compare candidates against the
baseline and approved repo references for task priority, composition, palette, type and character.
Reject weak directions and pivot rather than faithfully implementing a known bad concept.
Use the craft and art direction guides; neither direction is constrained to the current layout.
Compare against the quality reference for the specific design qualities it demonstrates, not
visual resemblance. If no suitable reference can be inspected, proceed with the repo baseline
and source-supported art direction; disclose the missing comparison, not a new execution blocker.

**Execution rule:** Design critique is not a permission gate. If source and write authority
exist, select a grounded provisional direction and implement an in-scope, reversible improvement
in the current run. Missing separate mockups or independent reviewers alone do not block
execution or acceptance. Missing required rendered evidence or unresolved quality findings block
acceptance; disclose degraded exploration and review modes. If both concepts fail, pivot to a
better grounded direction and build it provisionally; do not knowingly apply the rejected choices. If only
some changes are supported, implement those and report the rest as blocked. Only stop without
edits for a justified no-op, explicit read-only mode, a real authority/safety/evidence blocker
to all changes, or exhausted execution resources. Do not stop at a design report or handoff.

Keep the chosen target and concrete layout, token and component decisions in session context.
A local fix needs one target, not alternative concepts. Audit-only stays read-only.

## 3. Build against the visual target

Implement the selected design in the authorized target, not just the easiest CSS fixes.
Reuse existing components, variants, fonts and semantic tokens. Recompose weak pages around
the primary task; preserve information access, interaction semantics and approved app shell.
Check shared consumers before changing common components or tokens; keep broader changes
outside scope unless separately authorized. No parallel design system or unrelated restyling.

Translate concept-only visuals into real supported components and truthful content rather than
copying impossible controls or invented data. Keep evidence-supported existing work. Audit-only
returns the chosen solution without production edits; isolated visual artifacts must also honor
the user's read-only constraints. Inspect the actual diff and distinguish this run's changes
from pre-existing edits. Do not stop at a recommendation when implementation is authorized
and feasible.

## 4. Judge the result, refine or pivot

Render the actual implementation. Compare matched before/after and chosen target at the same
viewport, theme, locale, content and state. Use a fresh visual reviewer when the host supports
authorized independent review; provide actual views, repo references and target criteria,
not the implementer's self-assessment. Otherwise review inline and disclose the limitation.
Inline critique can accept a result when required rendered and behavior evidence supports it,
unless project policy requires independent review.

Assess independently:
- **Visual quality:** the primary task leads; composition, color, type, rhythm and character
  form a coherent whole. Compare the specific qualities of the inspected reference with the
  before/after and candidate. Identify remaining craft gaps, not merely improvements over a weak
  baseline. Use the art direction diagnostics and make concrete refinements within the loop.
  A passing test or different layout alone is not visual improvement.
- **Target fidelity and repo fit:** the chosen design is realized with actual approved tokens,
  components and patterns; intentional task-specific differences are justified.
- **Behavior:** relevant responsive, theme, keyboard/focus, accessibility (including affected
  contrast), states and functional checks pass; no unintended shared-style impact.

Return actionable visual findings and a verdict: accept, refine, pivot or blocked. If the concept
itself fails, return to Design, not another micro-fix. If implementation diverges, fix the build.
For systemic work, inspect the full page, not cropped defects alone. A mobile tweak cannot
close desktop hierarchy or palette findings.

Use one bounded parent loop. Reserve capacity for an initial implementation and final check;
do not spend the entire budget on planning or concept critique. Count subsequent revisions
against the owning budget. When source review is required/requested, follow the
[Review-Fix Protocol](../../docs/agents/review-fix-protocol.md) (MCP: request that exact path).
Share its budget and use code-review/dev only as needed; do not start nested loops. Otherwise,
allow at most three fix batches with a final review, unless the user/project specifies another
finite budget. Stop on acceptance, exhausted budget/tools, no material progress or an out-of-scope
decision. Missing evidence blocks affected readiness, not independent safe work.

## 5. Deliver

Report the mode, depth, chosen visual target and whether provisional; link available candidates
and matched renders; list actual changes, repo and quality references, transferred design decisions,
remaining quality gaps, applicable preference source, reviewer mode, visual verdict, functional
checks and unresolved issues. Keep the report concise. A no-op requires adequate evidence. A broad
implementation cannot be ready without the required visual comparison and quality verdict,
repo consistency and functional gates. If only a sketch or source evidence was possible, report
the affected visual gates unverified. In implementation mode report actual edited files or the
specific blocker to all edits, not merely a plan. Never fabricate artifacts, screenshots, delegation,
tests or acceptance. No arbitrary quality scores.
When feedback reveals a reusable taste preference, distinguish it from a one-off page decision.
Offer a concise preference update if useful; persist only confirmed preferences with authorized
writes to the target project's chosen record, never to shared AI Kit skill files, the Knowledge
CMS or a separate memory service. AI Kit's own app may have consumer-scoped preferences.

## Provenance

Informed by [Unslop](https://github.com/heydamir/unslop/tree/620163eedb3529d9cd23a3994ed8d287d06f760d)
by Damir Sokolovsky (CC BY 4.0).
See the [license](https://github.com/heydamir/unslop/blob/620163eedb3529d9cd23a3994ed8d287d06f760d/LICENSE).
Independently written; no upstream code, assets, tokens or skill text imported.
