---
name: code-review
description: Review code changes since a pinned git fixed point — Standards, Spec, and
  Simplify axes. Use for review code, review PR, review diff, review fix loop, review and fix
  until ready, rà soát code, review rồi sửa đến khi ready, xem diff, over-engineered or cắt bớt.
  Unaccented Vietnamese examples include ra soat code, review roi sua, xem diff.
---

# Code Review

Review source changes only. For product requirements, proposals, delivery plans or other non-code artifacts use `review`. Do not invoke both unless the user requests both distinct reviews.

**Native:** resolve the installed `SKILL.md` to its real source path before resolving relative
kit references. Codex / GitHub Copilot: apply
[client compatibility](../../docs/agents/client-compatibility.md).

**All hosts:** Read [portable skill standard](../../docs/agents/portable-skills.md). Resolve target
project context and execution routes from `docs/agents/execution-profile.md` when available. CLI
commands are operation examples, not mandatory tools. Retain evidence and approval gates; use a
bounded draft or blocked handoff for unavailable actions.

## Select execution mode before review

- Review-only: inspect and return findings; do not fix, commit, comment or approve.
- Review and fix / review-fix until ready: the parent host loads the
  [Review-Fix Protocol](../../docs/agents/review-fix-protocol.md) **before step 1**, then coordinates
  the bounded loop in the same run. The requested fixes are scoped to the authorized target;
  actual write and execution permissions still apply. This does not authorize merge or deploy.
- Delegated reviewer inside a loop: return findings only to the coordinator. Do not start a loop.

For native clients use the installed skill source directory for the protocol link. For MCP,
request its exact path from the code-review pack. If required methodology is inaccessible,
report the missing reference and incomplete gate; never substitute a one-pass review for the
requested loop and mark it ready. Do not run setup merely to enter this mode; load `dev` only
when a fix is required.

Three-axis review of the diff between `HEAD` and a fixed point the user supplies:

- **Standards** — does the code conform to this repo's documented coding standards?
- **Spec** — does the code faithfully implement the originating issue / PRD / spec?
- **Simplify** — what surplus complexity can the diff delete without losing the ask?

Review all three axes independently. Prefer parallel sub-agents when supported; otherwise perform
separate checklist passes in the host and disclose missing isolation. Aggregate without merging axes.

**Issue fetch (soft):** If `docs/agents/issue-tracker.md` exists, follow it for
`gh issue view` / `gh pr view`. If missing, use an available authorized tracker route to the same source — no `/setup` gate unless
you need to publish or write to the tracker.

## Process

### 1. Pin the fixed point

Whatever the user said is the fixed point — a commit SHA, branch name, tag, `main`,
`HEAD~5`, etc. For a named PR use its verified base/head and PR comparison semantics. Ask for a fixed point only when the target cannot resolve it.

Capture the exact comparison once: local `git diff <fixed-point>...HEAD` (three-dot, merge-base)
or equivalent PR/compare operation through authorized source control. Record base/head, merge-base
semantics, change set and commit list; disclose incomplete or truncated patches.

For a Review-Fix Protocol iteration, retain the pinned merge base and refresh the comparison
against the current snapshot. For a local worktree, use `git diff <merge-base>` for tracked
changes plus inspect authorized untracked files; include their contents and size in the review.
Do not stage or commit merely to review. Exclude unrelated edits and disclose any inseparable
or inaccessible changes. Record exactly what was reviewed.

Confirm the fixed point resolves (e.g. `git rev-parse <fixed-point>` or provider metadata) and the
diff is non-empty. A bad ref or empty diff fails here — not inside parallel sub-agents. In the
loop, an empty diff is a no-change outcome to reconcile against the original ask, not a clean review.

Check the size of the actual reviewed snapshot (sum of `+N/-M`, including authorized new files).
Under 10 changed lines: use inline review. Otherwise prefer independent reviewers when available.
Both branches continue to steps 2–3 to identify the spec and standards sources before review.
A small diff does not bypass acceptance criteria, baseline checklists or verification.

**Completion criterion:** Valid ref, non-empty comparison against the merge base, exact snapshot
and commit list captured; diff-size branch decided (inline vs spawn).

### 2. Identify the spec source

Look for the originating spec, in this order:

1. Issue references in commit messages (`#123`, `Closes #45`, `Refs #123`) — fetch with
   `gh issue view <number> --comments`. When the issue has an agent brief comment
   (`ready-for-agent`), treat the brief as authoritative over the issue body (triage
   convention).
2. A path the user passed as an argument.
3. A PRD/spec file under `docs/`, `docs/design/`, `specs/`, or `.scratch/` matching the
   branch name or feature.

For a bounded change without a formal spec, use the original explicit user request as the Spec
source when its behavior and scope are sufficiently clear. If nothing is found, ask only when an
interactive user can resolve it; otherwise report **no spec available** or **spec inaccessible**
and skip that axis. Never imply spec compliance.

**Completion criterion:** Spec path or fetched contents recorded, or explicit decision to
skip Spec axis.

### 3. Identify the standards sources

Collect anything in the repo that documents how code should be written:

- `CONTEXT.md` — glossary naming and domain vocabulary
- `docs/agents/conventions.md` — commit message format
- `CODING_STANDARDS.md`, `CONTRIBUTING.md`, `AGENTS.md` when present
- Project linter/formatter configs referenced by the repo (ESLint, Prettier, etc.)

On top of repo docs, the Standards axis always carries the **smell baseline** in
[standards-baseline.md](standards-baseline.md) — paste it in full into the Standards
sub-agent prompt if the reviewer cannot read the reference directly; use it in inline review too.

**Completion criterion:** Standards sources identified and smell baseline available to the reviewer.

### 4. Review the three axes

When step 1 selected inline review, apply the same briefs and baseline references below in
separate passes after steps 2–3. Otherwise use available delegation for independent parallel
briefs. If delegation or slots are unavailable, perform separate inline passes or queue within
available slots. Supply actual retrieved diff/spec content or accessible references to each
reviewer; a local command alone is insufficient remotely.

Always include Standards and Simplify. Include Spec when a spec source exists.

**Standards sub-agent prompt** — include:

- The full diff command and commit list.
- The standards sources from step 3 and the smell baseline (actual content or verified readable
  references).
- Brief: "Report — per file/hunk where relevant — (a) every place the diff violates a
  documented standard: cite the standard (file + rule); and (b) any baseline smell you
  spot: name it and quote the hunk. Distinguish hard violations from judgement calls —
  documented-standard breaches can be hard, but baseline smells are always judgement
  calls, and a documented repo standard overrides the baseline. Skip anything tooling
  enforces. Under 400 words."

**Spec sub-agent prompt** — include:

- The diff command and commit list.
- The path or fetched contents of the spec.
- Brief: "Report: (a) requirements the spec asked for that are missing or partial; (b)
  behaviour in the diff that wasn't asked for (scope creep); (c) requirements that look
  implemented but where the implementation looks wrong. Quote the spec line for each
  finding. Under 400 words."

**Simplify sub-agent prompt** — include:

- The full diff command and commit list.
- The [simplify baseline](simplify-baseline.md), as actual content or a verified readable reference.
- Brief: "Hunt over-engineering only. One tagged line per finding
  (`delete:` / `stdlib:` / `native:` / `yagni:` / `shrink:`). End with
  `net: -N lines possible.` or `Lean already. Ship.` Do not use Fowler smell names, do
  not judge spec fidelity, do not apply fixes. Under 400 words."

If the spec is missing, skip that axis and note this in the findings and final report.
Simplify still runs.

**Completion criterion:** Standards + Simplify completed independently; Spec completed when available or skipped with explicit reason; disclose when delegation is unavailable.

### 5. Aggregate

Link findings to verification claim IDs in `.aikit/evidence.json` when available. Report missing evidence
and follow the [evidence schema](../../docs/agents/evidence-schema.md) for each check. Preserve `FAIL`,
`NOT_RUN` and `UNVERIFIED` (including local success). Mark mismatches `STALE`. Never upgrade a claim
to `PASS`. Cite only the exact-head CI artifact for that status. Keep review-only work read-only.

In a delegated review or intermediate review-fix pass, return a compact finding ledger to the
coordinator, not a final user handoff. Keep axes distinct and include evidence, severity and
spec/coverage gaps. The coordinator owns verification, fix batches and the final readiness report.

For a standalone or final user-facing review, present each run axis under `## Standards`,
`## Spec`, and `## Simplify` headings
(`## Spec` states **no spec available** when that axis was skipped). Do **not** merge or
rerank findings across axes.

**Never paste raw sub-agent output to the user.** Sub-agents write terse, jargon-dense
English under a word limit — that's fine for their own reasoning, but it isn't the report
a person reads. Rewrite every finding as one full, plain sentence in the requested or project language: what's wrong,
where, why it matters. Keep file paths, identifiers, quoted code, and rule names verbatim —
translate everything around them. Cryptic axis-specific tags never reach the user bare:
turn Simplify's `delete:` / `stdlib:` / `native:` / `yagni:` / `shrink:` into a short
Vietnamese clause (e.g. "xoá được — logic này trùng với X ở dòng Y" instead of a bare
`delete:` line).

**Severity tags** (presentation only — apply when rewriting each axis; do not invent new
findings):

| Tag               | Meaning               | Typical sources                                                                          |
| ----------------- | --------------------- | ---------------------------------------------------------------------------------------- |
| 🔴 **blocker**    | Must fix before merge | Hard Standards violations; Spec missing/wrong AC; data-loss / security / broken contract |
| 🟡 **suggestion** | Should fix soon       | Soft Standards judgement; Spec scope creep; Simplify `yagni:` / `shrink:` with clear win |
| 💭 **nit**        | Nice to have          | Style outside linter; optional Simplify `delete:` / naming polish                        |

Prefix each finding line with one tag. When an axis returns unstructured prose, assign the
strongest justified tag per discrete issue — prefer under-tagging over inflating blockers.
State the legend once, briefly, near the top of the report (in the requested or project language) so 🔴/🟡/💭
don't require the reader to already know this table.

Close the findings with a one-line summary in the requested or project language: total findings per axis **by
severity** (e.g. `Standards: 1🔴 2🟡 · Spec: 0 · Simplify: 3💭`), and the worst issue
_within each axis_ (if any), stated as a plain sentence — not a re-paste of the
sub-agent's shorthand. Don't pick a single winner across axes. Then run **6. Handoff**.

**Completion criterion:** Intermediate findings have axis, evidence, severity and coverage gaps;
final user reports also include the headings, plain-language findings, legend and per-axis
totals above. Continue to step 6 without stopping an authorized loop.

### 6. Handoff

Severity cues are when/why (not a pasteable menu). Review-only does not authorize fixes, PR
comments, approvals or merge. A clean review is a finding, not a merge instruction; if the user
requests fixes, preserve the verified diff/ref and continue the Review-Fix Protocol selected
before step 1, loading `dev` for necessary fixes and including verification even if the first review is clean.
Return findings to an
existing parent loop instead of starting a nested loop. Intermediate handoffs are internal;
do not return control to the user between authorized iterations. The final report ends with
`## Next Step` (CONTEXT.md **Handoff**) — prefer **exactly one** useful next action.
For a completed loop, use the protocol's readiness status rather than recommending another review.

| Next step | When                                                                                                   |
| --------- | ------------------------------------------------------------------------------------------------------ |
| `/dev`    | Confirmed actionable in-scope source findings — fix within the authorized loop, or recommend fixes in review-only mode. Readiness also requires applicable verification. |
| `/reqs`   | Material spec gap — escalate the decision; do not update an issue without separate authority. |

🟡 actionable in-scope suggestions also enter the authorized fix loop. Optional nits stay in the
report body; they do not add another handoff.

Blocker in the code:

```
## Next Step
→ /dev — fix the auth check in mcp.server.ts before merge
```

Spec gap, code is otherwise fine:

```
## Next Step
→ /reqs — acceptance criteria never named the empty state the diff invented
```

Two arrows only when fix vs product-gap is a real fork:

```
## Next Step
→ /reqs — the issue asked for export; the diff only lists the files
→ /dev — after the issue is corrected, implement the missing export
```

**Completion criterion:** Intermediate findings returned to the coordinator without a user stop,
or the final report includes `## Next Step` with one preferred action (two max for a real
fix-vs-product-gap fork). Readiness and separate merge/deploy authority follow the protocol.

## Why three axes

A change can pass one axis and fail another:

- Follows every standard but implements the wrong thing → **Standards pass, Spec fail.**
- Does exactly what the issue asked but breaks project conventions → **Spec pass,
  Standards fail.**
- Meets the spec and standards but still over-builds → **Standards + Spec pass, Simplify
  finds cuts.**
- Speculative Generality on Standards ≠ a tagged `yagni:` delete on Simplify — keep them
  separate so smell framing doesn't blur the delete-list.

Reporting them separately stops one axis from masking the other.

## Agent

For long review sessions or multi-PR review batches:

```
Use the techlead to review diff since main
```

The agent reads this skill when invoked.

