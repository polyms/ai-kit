---
name: polish
description: >-
  Visually improve or redesign an existing UI while preserving functionality and the repo design
  language. Use for polish, unslop, generic or poor-looking UI, hierarchy, layout, color,
  typography, spacing, làm đẹp giao diện, chỉnh UI, bớt giống AI, chinh giao dien, lam dep UI.
  Select by intent or explicit invocation. Not for new feature specs, functional bugs or rebrands.
---

# Polish

Make the interface visibly better, not merely cleaner in code. For broad requests, **design
before building; judge the rendered design before accepting it**. For a narrow fix, skip
unnecessary exploration. Preserve the design system, not a weak page composition.

**Mode:** An imperative request to polish an existing screen asks for implementation in an
authorized writable workspace. Check target, permissions and project policy. Explicit audit-only,
proposal-only, draft-only and no-edit instructions win; skill selection alone is not write authority.
Do not infer commit, merge, deploy or changes to external systems.

**References:** Native hosts resolve the real installed SKILL.md path before resolving kit links.
Apply the [portable skill standard](../../docs/agents/portable-skills.md) and execution profile;
Codex/Copilot use [client compatibility](../../docs/agents/client-compatibility.md). Load
[visual craft](visual-craft.md) for broad or repeated polish; MCP starter includes it.
Use the host's available visual tools and authorized delegation. Do not require a vendor,
install a new runtime or transmit private project data to an unapproved service.

## 1. Context and baseline

Inspect the real page at normal scale and capture representative desktop/mobile, theme and
content states. Read relevant source, actual shared tokens, component APIs, project instructions
and comparable pages in the owning app. Identify the primary task, brand, layout conventions,
and what must stay: routes, data, permissions, content meaning, controls, accessibility and behavior.
A local request needs only relevant context; do not audit or edit unrelated pages.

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

For systemic debt, create two materially different **visual candidates** for the same task,
content and brand before editing the target implementation. Prefer real visual artifacts:
rendered scratch prototypes using the app's primitives, editable mockups, or generated concepts
if permitted. Use existing preview tools and a disposable isolated surface when available.
A diagram or source-supported sketch is a fallback when visual tooling is unavailable; label
candidate comparison unverified. Text-only alternatives are not rendered candidates.

Give each designer the same baseline, repo references and constraints. If authorized host
subagents are available, delegate independent candidate creation in isolated contexts; otherwise
create candidates sequentially and disclose the lack of independence. Do not have agents edit
the same files concurrently. Neither candidate is constrained to the current column arrangement.
Use the craft guide to design the entire composition: task priority, region proportions, actual
palette roles, type hierarchy, surfaces, rhythm, component treatment and responsive adaptation.

**Design director gate:** Compare the actual candidates against the original and comparable repo
screens, ideally in a fresh reviewer context. Judge visible hierarchy, composition, color harmony,
type/readability, purposeful character and consistency. Identify specific regions and choices
that work or fail. Choose a candidate only if it offers a convincing task-appropriate improvement.
Reject both if neither is strong enough; pivot the concept rather than selecting the least bad.
Count redesign iterations against the same finite loop budget. If no adequate candidate is
available, report incomplete rather than ship a weak design as polished.

Keep the chosen visual target and its concrete decisions (region roles, proportions, token
mappings, type and component choices) as session-local handoff evidence. No formal spec required.
For a localized fix, use one concrete target; do not manufacture alternative concepts.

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

Assess independently:
- **Visual quality:** the primary task leads; composition, color, type, rhythm and character
  form a coherent whole. A passing test or different layout alone is not visual improvement.
- **Target fidelity and repo fit:** the chosen design is realized with actual approved tokens,
  components and patterns; intentional task-specific differences are justified.
- **Behavior:** relevant responsive, theme, keyboard/focus, accessibility (including affected
  contrast), states and functional checks pass; no unintended shared-style impact.

Return actionable visual findings and a verdict: accept, refine, pivot or blocked. If the concept
itself fails, return to Design, not another micro-fix. If implementation diverges, fix the build.
For systemic work, inspect the full page, not cropped defects alone. A mobile tweak cannot
close desktop hierarchy or palette findings.

Use one bounded parent loop. When source review is required/requested, follow the
[Review-Fix Protocol](../../docs/agents/review-fix-protocol.md) (MCP: request that exact path).
Share its budget and use code-review/dev only as needed; do not start nested loops. Otherwise,
allow at most three fix batches with a final review, unless the user/project specifies another
finite budget. Stop on acceptance, exhausted budget/tools, no material progress or an out-of-scope
decision. Missing evidence blocks affected readiness, not independent safe work.

## 5. Deliver

Report the mode, depth, chosen visual target and why it won; link available candidates and matched
renders; list actual changes, repo references, reviewer mode, visual verdict, functional checks
and unresolved issues. Keep the report concise. A no-op requires adequate evidence. A broad
implementation cannot be ready without the required visual comparison and quality verdict,
repo consistency and functional gates. If only a sketch or source evidence was possible, report
the affected visual gates unverified. Never fabricate artifacts, screenshots, delegation,
tests or acceptance. No arbitrary quality scores.

## Provenance

Informed by [Unslop](https://github.com/heydamir/unslop/tree/620163eedb3529d9cd23a3994ed8d287d06f760d)
by Damir Sokolovsky (CC BY 4.0).
See the [license](https://github.com/heydamir/unslop/blob/620163eedb3529d9cd23a3994ed8d287d06f760d/LICENSE).
Independently written; no upstream code, assets, tokens or skill text imported.
