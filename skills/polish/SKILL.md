---
name: polish
description: >-
  Improve the visual quality of an existing UI without changing functionality or brand.
  Use for polish, unslop, AI-looking or generic UI, visual hierarchy, spacing, density,
  layout or typography refinement, làm đẹp giao diện, chỉnh UI, bớt giống AI, giao diện
  nhìn chưa đẹp, chinh giao dien, lam dep UI. Select for relevant natural-language intent
  or explicit /polish. Do not use for new screen specifications, feature implementation,
  functional bugs, or a general design score without a refinement goal.
---

# Polish

A focused daily workflow for existing interfaces: inspect, choose the smallest justified change,
apply if authorized, compare, and stop. A good screen can be a successful no-op. Do not require a
new PRD, design spec, brand strategy or pipeline for targeted visual debt.

**Routing:** Enter this workflow for targeted visual improvement of an existing screen. Do not
route through a new spec or the full feature pipeline. An explicit user-selected workflow wins.
Audit-only requests stay read-only. Selection alone never authorizes edits.

**Native:** resolve the installed SKILL.md to its real checkout path before resolving relative kit
references. **All hosts:** apply [portable skill standard](../../docs/agents/portable-skills.md) and
the target execution profile. Codex/Copilot: apply
[client compatibility](../../docs/agents/client-compatibility.md).
The host owns execution. Preserve the existing design system; product-specific implementation
guidance is optional and comes from the adopted library/project, never a mandatory dependency.

## 1. Establish scope and baseline

Identify the target screen, task, audience, existing identity, constraints and permission.
Use available source and rendered screen; capture relevant viewport, theme, state and data
when possible. A screenshot or live URL without source supports a bounded audit, not a claim
of modifying the real app. Do not fetch unrelated routes or install a new harness by default.

- Audit/draft: return findings and proposed fixes; no repository writes.
- Direct refinement: edit only the authorized visual scope; do not infer commit, merge or deploy.
- New design spec or material brand/IA redesign: propose the appropriate design workflow;
  do not expand scope without approval.

Preserve routes, data, API contracts, permissions, analytics, meaningful copy, legal content,
accessibility and interaction states. Reuse approved decisions. Ask only for a material unresolved
fork, not confirmation of every small adjustment.

**Done when:** target, mode, baseline evidence and preservation constraints are explicit.

## 2. Diagnose and choose depth

Inspect rendered hierarchy and source together when available. Record concrete findings with
location, observed effect, severity, proposed correction and evidence. Separate real defects
from aesthetic preference. A pattern is a signal, not proof of bad design.

- **Sound:** no justified changes; report why and stop.
- **Localized drift:** preserve identity and composition; fix only affected elements.
- **Systemic visual debt:** propose a coherent visual direction and sequence of changes within
  authorized scope. Escalate a new brand, IA, feature or library decision; do not assume approval.

**Done when:** each proposed fix addresses an observed issue; unnecessary changes are excluded.

## 3. Make the visual intent concrete

Derive a short direction from the product and its existing brand: what users need to accomplish,
what character suits that task, which content should lead, and whether a recognizable detail
already expresses that character. Do not force a signature flourish, hero image or decorative
metaphor into a dense form or operational screen. Quiet controls can make useful content clearer.
For marketing surfaces, prefer a truthful product demonstration or relevant imagery over filler;
do not invent metrics, proof, testimonials or functionality. Preserve intentional, accessible
brand colors and expressive choices.

For a small fix, use existing tokens and direction without a separate approval ceremony. For broad
changes, show the proposed direction before editing when it represents an unresolved material fork.

**Done when:** each change has a reason tied to user task, existing identity or visual evidence.

## 4. Refine

Use the project's current component APIs, theme, scale and conventions. Work in coherent passes
as needed, skipping unaffected dimensions:

- Correct component/token drift, alignment, grouping and density.
- Clarify visual priority through type, semantic color, surfaces and contrast.
- Remove nonfunctional ornament or redundant wrappers; keep meaningful icons, copy and states.
- Adjust composition and responsive behavior only within the approved visual scope.
- Refine imagery and motion only when useful; preserve reduced-motion, focus and keyboard behavior.

No arbitrary universal font, radius, color or layout rules. Do not rewrite a working app for taste.
If a visual fix exposes a functional defect, record it separately and resolve only within authority.
Use existing project-specific guides to implement; no forced invocation of another skill.

**Done when:** targeted changes are traceable to findings, or a bounded proposal/no-op is returned.

## 5. Compare and finish

Compare before/after with matching viewport, theme, content and state whenever possible.
Check affected responsive sizes, relevant supported themes, focus/keyboard paths and key existing
interactions. Use the project's existing tests/browser tools where authorized. Review the diff
for scope and unintended changes. For authorized source changes with a required or requested
review gate, read and follow the
[Review-Fix Protocol](../../docs/agents/review-fix-protocol.md). MCP: request that exact path from
this pack. Native: resolve it from the real skill directory. Use `code-review` for the review axes
and `dev` for bounded fixes only when needed; keep the approved polish scope and return to the
parent loop after each fix batch. Do not stop after findings while authorized fixes remain feasible.
Without a required or requested review gate, verify the scoped changes and stop. Do not invent a
separate runtime or force an unrelated workflow.

Report the target, depth, direction, resolved/remaining findings, actual changes, before/after
evidence, functional regression checks and limitations. Distinguish visual observations from
source-only inference. Missing capture or tests means the affected acceptance is unverified;
never claim rendered success or a test pass without evidence. Stop when scoped acceptance is
met; do not continue restyling good UI.

**Done when:** requested audit/proposal is delivered, or authorized changes and evidence are
reported with remaining blockers. Implementation is ready only when applicable acceptance gates
pass or are explicitly not applicable; unverified gates block readiness. A no-op is valid when
no change is justified by the available evidence.

## Provenance

Methodology research: Damir Sokolovsky's
[Unslop](https://github.com/heydamir/unslop/tree/620163eedb3529d9cd23a3994ed8d287d06f760d)
(CC BY 4.0). Independently written guidance informed by the audit, product-specific intent
and incremental refinement concepts; no upstream code, assets, tokens or skill text imported.
See the [license](https://github.com/heydamir/unslop/blob/620163eedb3529d9cd23a3994ed8d287d06f760d/LICENSE).
