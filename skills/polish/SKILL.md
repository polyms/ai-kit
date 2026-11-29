---
name: polish
description: >-
  Improve the visual quality of an existing UI without changing functionality or brand.
  Use for polish, unslop, AI-looking or generic UI, visual hierarchy, spacing, density,
  layout or typography refinement, làm đẹp giao diện, chỉnh UI, bớt giống AI, giao diện
  nhìn chưa đẹp, chinh giao dien, lam dep UI. Select for relevant natural-language intent
  or explicit /polish, including a page-level visual audit and solution proposal. Do not use
  for new screen specifications, feature implementation,
  functional bugs, or a general design score without a refinement goal.
---

# Polish

A focused daily workflow for existing interfaces: inspect the full visual scope, establish a
product-specific direction, choose a concrete solution, implement within authority, compare and stop.
Minimize unnecessary changes, not design ambition. A good screen can be a successful no-op after
adequate assessment. Do not require a new PRD, design spec or feature pipeline for visual debt.

**Routing:** Enter this workflow for visual improvement of an existing screen, from local craft
fixes to page-level visual redesign. Do not
route through a new spec or the full feature pipeline. An explicit user-selected workflow wins.
Audit-only requests stay read-only. Selection alone never authorizes edits.

**Default execution mode:** In a writable development workspace, an imperative request such as
"Polish knowledge page", "$polish dashboard", or "chỉnh giao diện này cho đẹp hơn" asks for
implementation of the scoped visual changes, not an audit-only report. The request supplies
intent; verify the actual target, write permission and project policy before editing. Do not
require "implement", "apply" or a second confirmation when the requested change is already
authorized. Explicit audit-only, proposal-only, draft-only and no-edit instructions win.
A skill mention without a requested action is not write authority.

**Native:** resolve the installed SKILL.md to its real checkout path before resolving relative kit
references. **All hosts:** apply [portable skill standard](../../docs/agents/portable-skills.md) and
the target execution profile. Codex/Copilot: apply
[client compatibility](../../docs/agents/client-compatibility.md).
The host owns execution. Preserve the existing design system; product-specific implementation
guidance is optional and comes from the adopted library/project, never a mandatory dependency.

## 1. Establish scope and baseline

Identify the target screen, task, audience, existing identity, constraints and permission.
Establish the repo design baseline before proposing changes: read applicable project design
instructions, shared theme/tokens, component and layout conventions, and inspect representative
comparable screens in the same product. Follow the owning app's conventions in a monorepo.
For a narrow fix, inspect only the relevant shared pattern and local context. Do not audit the
entire repository or edit other pages merely to establish consistency.
Use the actual rendered screen and source when available. For a whole-page request, inspect the
desktop composition and relevant mobile view, supported themes and representative content states.
Use existing browser/preview tools; inspect computed styles or resolved tokens when they clarify
a visual issue. Do not reduce a whole-page audit to a mobile check or a code-style scan.
For an explicitly local issue, assess its surrounding context and affected views only.
If rendering fails, identify which evidence and checks are blocked. Use the existing running
preview, supplied captures, source, tokens and component definitions as available, without
changing infrastructure or data outside the request. A broken render is a verification
blocker, not automatic conversion to audit-only. In authorized implementation mode, continue
safe, evidence-supported source changes and independent checks; defer changes whose correctness
requires missing visual evidence. If source or write access is unavailable, return a concrete
proposal or patch with that limitation. Never claim rendered acceptance without evidence.
Read relevant sibling screens as comparison evidence, not as additional implementation scope.
Do not fetch unrelated routes or install a new harness by default.

- Audit/draft: return findings and proposed fixes; no repository writes.
- Direct refinement: implement the authorized visual solution; do not infer commit, merge or deploy.
- New design spec or material brand/IA redesign: propose the appropriate design workflow;
  do not expand scope without approval.

Preserve routes, data, API contracts, permissions, analytics, meaningful copy, legal content,
accessibility and interaction states. Reuse approved decisions. Ask only for a material unresolved
fork, not confirmation of every small adjustment.

**Done when:** target, mode, baseline evidence, repo design references and preservation constraints
are explicit. Record unavailable design evidence rather than inventing conventions. Keep the
selected mode through implementation and verification; report any real blocker instead of silently
switching to audit-only.

## 2. Diagnose and choose depth

For a whole-page request or repeated feedback that the existing UI still looks poor, read
[visual craft guide](visual-craft.md) before choosing depth. Use it to produce a visual target,
not merely a list of defects. Native: read the adjacent file; MCP: use the starter or request
`skills/polish/visual-craft.md`. For a genuinely local fix, read only relevant guidance.

Assess the whole requested surface before choosing the fix depth. For each applicable dimension
below, record the actual issue or what is working, using screen/source evidence. Mark unavailable
evidence as unverified and genuinely irrelevant dimensions as not applicable. A scoped single-issue
request needs only affected dimensions; a broad polish request requires a full visual pass.

| Dimension | What to assess | Concrete design levers |
| --- | --- | --- |
| Composition and hierarchy | Focal point, reading order, column balance, content versus chrome, repeated card weights | Rebalance widths, group sections, establish primary and secondary zones, change surface hierarchy |
| Color and surfaces | Palette coherence, brand accent placement, neutral/surface relationships, text and status contrast, light/dark consistency | Map background, surface, border, text, accent and semantic roles to actual tokens; correct competing accents or weak contrast |
| Typography | Heading/body/meta roles, size and weight contrast, line length, line height, wrapping | Establish a readable type hierarchy and measure; use existing font roles and scale |
| Spacing and density | Alignment, rhythm, proximity, whitespace, control density | Normalize gaps, padding and baselines using the project scale; distinguish within-group from between-group spacing |
| Components and icons | Control priority, component consistency, icon role and alignment, unnecessary nested containers | Reuse primitives; simplify repeated wrappers, make primary actions and selection legible |
| Content and character | Generic copy, empty decoration, distinct product purpose, relevant content | Preserve facts; emphasize the most useful content, reduce visual noise and establish a purposeful product detail |
| Responsive composition | Reflow, ordering, overflow, touch targets, readable content across sizes | Adapt the actual layout for each relevant width, not just shrink or hide content |
| States, accessibility and motion | Hover/focus/disabled, loading/empty/error, contrast, keyboard use, reduced motion | Preserve behavior, make states recognizable, fix affected accessibility and purposeful motion |

Record prioritized findings with location, observation, user impact and proposed correction.
Assess the color relationships and overall composition explicitly even if no change is needed.
Separate genuine craft issues from aesthetic preference; a pattern alone is not proof of bad design.
A missing visual capture cannot establish that the page is already visually sound. When supplied
visual evidence is adequate, an audit may conclude no change is needed within that evidence.

- **Sound:** no justified changes; report why and stop.
- **Localized drift:** correct affected elements once the broader context supports this diagnosis.
- **Systemic visual debt: page-level visual redesign.** When the composition fails the primary
  task, several regions compete for attention, or visual hierarchy remains poor after local fixes,
  recompose the page as a whole. Preserving the design system does not mean preserving the
  existing page composition. Change relative column widths, visual grouping, alignment, surface
  strategy, hierarchy and density as needed within the requested page. Preserve behavior,
  information meaning, access to controls and the repo design language. Reuse approved primitives;
  a new brand, navigation semantics, feature or library decision still needs authority.

**Done when:** all applicable dimensions are assessed or explicitly unverified, the depth is justified
by evidence, and no-op or localized drift is not inferred from a superficial/mobile-only scan.
If material dimensions are unverified, keep the depth provisional and report incomplete assessment.
When the user reports a previous polish was visually insufficient, reopen the visual target and
reassess the entire requested surface. Treat page-level redesign as the working hypothesis until
visual evidence supports a narrower fix. Do not simply repeat the last fix category. Preserve
existing work that succeeds. A usability fix alone is not evidence of improved visual craft.

## 3. Make the visual intent concrete

Derive a short direction from the product, audience and existing brand: identify the primary task,
the character appropriate to it, the content that should lead, the supporting visual language,
and a recognizable detail if useful. Avoid generic adjectives without design consequences. Do not
force a signature flourish, hero image or decorative metaphor into a dense form or operational
screen. Quiet controls can make useful content clearer.
For marketing surfaces, prefer a truthful product demonstration or relevant imagery over filler;
do not invent metrics, proof, testimonials or functionality. Preserve intentional, accessible
brand colors and expressive choices.

Convert the direction into an actionable visual solution before editing or returning a proposal:

- Describe the intended composition: focal area, supporting regions, reading order, responsive
  behavior, and which existing content/controls remain. For systemic issues, compare plausible
  arrangements briefly and select the one that best supports the task. Describe the proposed
  relative widths, alignment, grouping and visual weights, not just a different grid class.
- Describe actual color roles: background and surface levels, text hierarchy, border, accent,
  semantic colors and their contrast. Inspect the current palette; cite existing token names or
  measured colors where available. Specify current-to-proposed mappings for affected roles rather
  than saying "improve colors". Check actual foreground/background pairs against the project's
  applicable accessibility requirements; use measured contrast when possible. Review the palette
  as a system: use shared neutral roles, accent where emphasis or selection needs it, and distinct
  semantic/data roles where meaning requires them. Respect intentional brand expression; do not
  force monochrome or a single accent when the content needs more. Do not fabricate inspection.
- Name affected elements and propose exact token/component/size/layout changes where known;
  explain the intended visual result. For broad changes, describe a coherent page-level visual
  composition and show how the proposed palette, type and spacing reinforce it. If values cannot
  be determined, state what needs inspection.
- Preserve approved brand and design-system foundations. Reorganizing local layout, token usage
  and visual emphasis is allowed within the requested visual scope; a global brand/theme change
  is a separate decision. Both candidate treatments must inherit the repo design baseline.
  Do not introduce page-specific styling that conflicts with the common visual language.
  Never create an arbitrary parallel design system.

For example, for a knowledge catalog with several equally emphasized panels and competing accents,
a possible solution is to make search and results the main reading region, keep filters secondary,
use quiet surfaces with semantic selection/status colors, and establish a clear title/metadata
hierarchy. On mobile, reflow filters without sacrificing search or result access. This is an
illustration of the reasoning, not a default layout or an observation about a real project.

For systemic debt, develop at least two materially different page compositions of the same content
using the task-specific guidance in the craft guide. A color swap or spacing tweak is not a
different composition. Compare region roles and visual weights; choose by the primary task and
repo design baseline, not implementation convenience. Establish a visual target (a rough sketch,
actual layout/color values or rendered candidate) before editing. No separate deliverable required.
A small fix needs only a concise solution. In authorized implementation mode, proceed with the
chosen page-level redesign without asking for approval of layout choices already in scope. Ask
only about a material unresolved fork. Read-only requests still return the solution.

**Done when:** the selected direction and actionable changes address the prioritized findings, including
color and composition for broad requests. Vague recommendations or a mobile tweak alone do not
complete a whole-page polish.

## 4. Refine

Use the project's current component APIs, theme, scale and conventions. Apply the selected solution
in coherent passes across affected elements; skip edits to sound dimensions, not their assessment:

- Correct component/token drift, alignment, grouping and density.
- Clarify visual priority through type, semantic color, surfaces and contrast; verify role mappings.
- Remove nonfunctional ornament or redundant wrappers; keep meaningful icons, copy and states.
- For systemic debt, implement the chosen page composition across affected regions, not just
  isolated class changes. Preserve access to existing information, controls and interactions.
- Refine imagery and motion only when useful; preserve reduced-motion, focus and keyboard behavior.

No arbitrary universal font, radius, color or layout rules. Do not rewrite a working app for taste.
If a visual fix exposes a functional defect, record it separately and resolve only within authority.
Use existing project-specific guides to implement; no forced invocation of another skill.
Prefer existing shared components, variants and layout patterns. Inspect consumers before changing
shared primitives or tokens; if effects extend beyond the authorized scope, keep the fix local
using supported composition or propose a separate shared-system change. Do not propagate defects
from sibling pages just to make the target match.

**Done when:** in implementation mode, apply the evidence-supported solution to the authorized
target and inspect the diff; never substitute an audit or an existing worktree change for work
performed in this run. If blocked, report what was actually changed and what remains blocked.
Audit/proposal mode returns the solution without edits. A justified no-op requires adequate
assessment and must distinguish existing satisfactory work from changes made in this run.

## 5. Compare and finish

Compare before/after with matching viewport, theme, content and state whenever possible. Reassess
all applicable original findings and the resulting color, composition and typography as a whole.
A successful mobile fix does not close remaining desktop or palette findings. Functional checks,
metadata additions and responsive metrics do not establish an improvement in visual craft. Reassess the
rendered result against the selected direction and findings, including the visual target and
criteria in the craft guide. Examine the whole page at normal scale, not just cropped defects.
For systemic debt, explicitly verify that the primary task has gained visual priority and that
competing regions no longer overwhelm it. If the original composition still fails the task,
revise the page composition within the loop budget; do not close it with isolated improvements.
Use a fresh visual check rather than source-only approval.
Check affected responsive sizes, relevant supported themes, focus/keyboard paths and key existing
interactions. Compare the refined target against the repo design baseline, including comparable
screens and shared component states where applicable. Check unintended shared-style impact;
reuse of a component library alone does not prove cross-page visual consistency. Document any
intentional, task-specific divergence and why it fits the approved system. Use the project's
existing tests/browser tools where authorized. Review the diff
for scope and unintended changes. For authorized source changes with a required or requested
review gate, follow the [Review-Fix Protocol](../../docs/agents/review-fix-protocol.md).
MCP: request that exact path from this pack. Native: resolve it from the real skill directory.
Use `code-review` for the review axes and `dev` for bounded fixes only when needed; keep the
approved polish scope and return to the parent loop after each fix batch. Do not stop after
findings while authorized fixes remain feasible. Count visual fixes within that loop budget; do
not start a nested loop. Without a required or requested source review gate, use a lightweight
visual fix-and-compare loop with at most three fix batches and a final visual check, unless the
user or project specifies a different finite budget. Stop earlier on no material progress,
exhausted tools or a new decision outside scope. Missing required evidence blocks the affected
iteration and readiness, not independent safe fixes and checks. Report unresolved findings as
incomplete, not ready. Do not invent a runtime or force an unrelated workflow.

Report the target, execution mode, depth, direction, concrete solution, resolved/remaining
findings, files actually changed in this run (or explicit no edits), before/after evidence,
functional regression checks and limitations. For broad work, state what visibly improved in
composition, palette and type hierarchy, or why each did not need change. When captures exist,
provide accessible before/after references and identify residual visual debt. Name the repo design
references used and the consistency check result, including any unresolved mismatch.
Distinguish visual observations from source-only inference. Missing capture or tests means the
affected acceptance is unverified; never claim rendered success or a test pass without evidence.
Stop when scoped acceptance is
met; do not continue restyling good UI.

**Done when:** requested audit/proposal is delivered, or authorized changes and evidence are
reported with remaining blockers. Implementation is ready only when applicable acceptance gates
pass or are explicitly not applicable; unverified gates block readiness. A no-op is valid only after
sufficient assessment of the requested scope establishes that no change is justified; otherwise
report the incomplete assessment and a bounded proposal.

## Provenance

Methodology research: Damir Sokolovsky's
[Unslop](https://github.com/heydamir/unslop/tree/620163eedb3529d9cd23a3994ed8d287d06f760d)
(CC BY 4.0). Independently written guidance informed by the audit, product-specific intent
and incremental refinement concepts; no upstream code, assets, tokens or skill text imported.
See the [license](https://github.com/heydamir/unslop/blob/620163eedb3529d9cd23a3994ed8d287d06f760d/LICENSE).
