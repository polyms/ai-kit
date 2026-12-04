---
name: review
description: Challenge product requirements, business decisions, delivery plans and other work artifacts
  against evidence. Use for adversarial review, gap analysis, risk review, rà soát tài liệu, phản biện. Unaccented Vietnamese examples include ra soat proposal, phan bien.
---

# Review

**Native:** resolve the installed `SKILL.md` to its real source path before resolving relative
kit references.

**Codex / GitHub Copilot:** Apply [client compatibility](../../docs/agents/client-compatibility.md) before this workflow.

**All hosts:** Read [portable skill standard](../../docs/agents/portable-skills.md) and the target execution profile. Use actual authorized tools and verified target revision. If a gate cannot be performed, report it as blocked; do not invent execution, approval or delegation.

Review non-code work artifacts. For source changes, commits, diffs or pull requests use `code-review`; do not substitute this checklist for code-review gates.

Use [review-template.md](review-template.md) and the shared work artifact standard
(`docs/agents/work-artifact-standard.md`).

1. Establish the artifact, its version, intended audience and review goal. Read source requirements
   and agreed decisions before judging the artifact; mark unavailable evidence.
2. Identify ambiguity, contradictions, scope gaps, unverifiable claims, missed exceptions and
   untested assumptions. Check security, accessibility, privacy, migration and cost where relevant.
3. Challenge the strongest premise: what evidence would contradict it, what breaks if it is wrong,
   and what is the smallest useful validation? Consider the status quo and alternatives.
4. Record each material finding with a location or source, impact, confidence, and actionable fix.
   Distinguish blockers, important improvements and optional suggestions. Do not manufacture findings.
5. Recommend proceed, proceed with conditions, revise, or insufficient evidence. Do not imply approval.
   Revise the artifact only if asked; preserve established scope and track suggested changes.

For feature documents or change-impact reviews, check for mismatches among the approved
requirement revision, open Q&A, documentation-completeness decision, environment-specific
feature map and QA evidence. Distinguish an approval gap from an implementation discrepancy
and a stale or missing observation. Do not treat a repository test export as authoritative
when the owning project designates a separate canonical feature map.

## Requested review and revision

Review-only stops at findings. When the user requests a revised artifact, apply confirmed,
in-scope fixes to the draft and recheck affected criteria against the original approved baseline.
If the user explicitly requests iterative review and revision until ready, repeat a fresh review
of the complete revised artifact after each fix batch. Use the same evidence and decision scope;
do not reopen approved decisions or treat a proposed change as approved.

Default to at most three revision batches, with a final review after the last batch. Honor an
explicit tighter or larger finite limit. Stop sooner after two consecutive batches without
material progress, a missing decision or evidence that blocks the remaining work, or exhausted
host budget. Continue useful independent fixes where possible. Do not add cosmetic churn merely
to fill the budget.

Report the final draft, material finding dispositions, evidence and unresolved blockers. Mark
ready for the requested next review only when applicable criteria are satisfied; readiness is
not approval, publication or permission to write. Do not claim independent reviewers unless
they actually ran.

**Done when:** Findings are grounded, prioritized, actionable and independent of the author's
intent; requested revisions are rechecked or their remaining blockers explicitly reported.

Use `code-review` for source-code changes. Use `qa` to execute or assess tests, not to review prose.
