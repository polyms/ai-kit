---
name: devops
description: Deploy, CI, and infra — symptom → fix via Knowledge retrieval. Use when a deploy/CI/infra symptom is reported cold (no `/dev` slice in progress) — deploy failure, Vercel build failed, CI broken, sửa deploy, lỗi build, infra fix. Invoke with /devops, or use developer (executor) / techlead (SEV) for long incident sessions. Unaccented Vietnamese examples include loi build, sua deploy.
---

# DevOps — Deploy, CI & Infra

**Native:** resolve the installed `SKILL.md` to its real source path before resolving relative
kit references.

**Codex / GitHub Copilot:** Apply [client compatibility](../../docs/agents/client-compatibility.md) before this workflow.

**All hosts:** Read [portable skill standard](../../docs/agents/portable-skills.md). Resolve target
project context and execution routes from `docs/agents/execution-profile.md` when available. CLI
commands are operation examples, not mandatory tools. Retain evidence and approval gates; use a
bounded draft or blocked handoff for unavailable actions.

Resolve deploy/CI/infra incidents via **Knowledge** retrieval — symptom → cause → fix → verify. Do not guess config.

**Boundary vs `/dev`:** a deploy/CI symptom reported cold — no `/dev` slice already in progress — routes here automatically. One surfacing mid-slice (deploy-aware `/dev` touching infra config inside a feature slice) stays in `/dev`. **`/devops`** owns operational incidents end-to-end otherwise. Hand off app feature work to `/dev`.

**Boundary vs `/e2e`:** flaky or slow **test** jobs, Playwright config, sharding → **`/e2e`**
(`tester`). Deploy/build/install Knowledge matches stay here.

**Boundary vs `arch`:** design seams and module shape → **`arch`** + `intent: design`. Irreversible **why** → `docs/adr/`. This skill applies **symptom → fix** only.

## Quick Router

| Intent                        | Workflow                                                                                      |
| ----------------------------- | --------------------------------------------------------------------------------------------- |
| Deploy/build/CI failure       | [Incident workflow](#incident-workflow)                                                       |
| Proactive infra or CI change  | [Incident workflow](#incident-workflow) — retrieve via search                                 |
| Post-fix confirmation         | Re-run **verify** steps from matched Knowledge chunk                                          |
| SEV classify / status / close | [Close & communicate](#5-close--communicate) + [incident-templates.md](incident-templates.md) |
| Flaky Playwright / E2E job    | User invokes `/e2e` — not this skill                                                          |

## Incident Workflow

**Goal:** Evidence-led diagnosis, and verified green deploy/CI state only when a fix and verification are requested and authorized.

**Execution mode (before step 1):** Diagnose-only or read-only requests (including unclear write intent) permit inspection of existing evidence and a proposed fix, not config edits, commits, PR creation, incident state changes, outbound messages or CI/deployment triggers. Default to diagnose-only unless the user requests a specific change or fix. Explicit fix intent authorizes only the requested scope under project policy; verify actual write permissions and route before editing. A request to fix does not automatically authorize merge, deploy or CI mutations. Pass the same mode to any delegate. If a requested action lacks authority or capability, report it as blocked and return a proposal.

### 1. Orient

- Capture the **symptom** exactly — error message, failing step, platform (Vercel, GitHub Actions, …)
- Classify **severity** from evidence using approved incident policy; otherwise label it provisional
  — [incident-templates.md](incident-templates.md)
- Read **`docs/agents/stack-profile.md`** when present — pass manifest `axes` to search
- Read per-app **`apps/*/DEPLOY.md`** when the incident is app-scoped — env vars, project paths, local repro commands
- Read [Knowledge pointer](../../docs/agents/knowledge.md) (`intent: incident`) — MCP setup at
  [ops-cms-mcp.md](../../docs/agents/ops-cms-mcp.md)

**Completion criterion:** Symptom stated; severity noted when impact unclear; stack axes noted when
manifest exists; app deploy guide located when applicable.

### 2. Retrieve

Call **`search_knowledge`** with `q` (symptom or trigger phrase) and `intent: "incident"` — pass `axes` only when a stack manifest names them. If Knowledge MCP is unavailable and authorized browser access exists, browse `/knowledge?q=…&intent=incident` on the kit site; otherwise use existing evidence, report the missing Knowledge check and continue with bounded hypotheses.

Open **`get_knowledge`** for the best match.

**Completion criterion:** At least one candidate article returned, explicit search exhausted with query terms, or unavailable Knowledge retrieval disclosed. No fabricated match.

### 3. Confirm before fix

For incident chunks (`chunkType: incident`):

- **Symptom** matches what the user sees
- **Cause** is plausible for this repo's stack profile
- Only then read **fix** steps

Use **`get_knowledge_chunk`** to pull a config artifact on its own.

Do **not** apply fixes from a partial symptom match. If no match: say so; do not invent Vercel/Nx/CI config.

**Completion criterion:** Symptom and cause alignment is supported by evidence, or cause remains an explicit hypothesis/unknown. In diagnose-only mode, return findings, proposed fix, verification plan and evidence gaps here and stop before step 4. Existing read-only post-fix evidence may be inspected when requested; never initiate a mutation just to verify.

### 4. Apply + verify

**Authorization gate:** Enter this step only for an explicitly requested fix with verified write authority to the target. If the cause or write route is unresolved, return a bounded proposal and stop. Do not edit configuration or perform any other mutation in diagnose-only mode.

1. Apply **fix** steps minimally — smallest config change that addresses the confirmed cause
2. Run **verify** steps from the same chunk (build, deploy preview, CI green, curl check, …) —
   obtain actual gate-deciding exit codes/logs from the matching workspace or authorized CI run;
   a nested agent's "green" is not enough. Do not trigger deployment or CI mutations without authority
   ([invocation.md](../../docs/agents/invocation.md) **Verification after delegation**)
3. If verify fails, return to **Retrieve** — do not stack speculative changes

**Completion criterion:** Verify steps from Knowledge pass with observed exit codes / logs, or
gap documented with next search terms.

### 5. Close & communicate

Use approved local policy for severity, cadence, escalation and post-mortem requirements. Draft
interim status when useful or required, including before verification is green. Closure requires
matching verification and all applicable local gates.

1. Draft a [status update](incident-templates.md#status-update) when stakeholders need cadence; send only when requested and authorized
2. Run the [close checklist](incident-templates.md#close-checklist); close or update actual incident state only when specifically authorized
3. Draft a [post-mortem](incident-templates.md#post-mortem) when local policy requires it or the
   user asks; recommend one for severe/repeated incidents if policy is unknown. Suggested 48h
   timing, owners and due dates are proposals unless confirmed.
4. Record Knowledge gaps in available context without requiring a file, external feedback or publication.

**Completion criterion:** Applicable verification, communication and closure items have actual
statuses; pending evidence or authority is explicit. A draft or recommendation is not a sent
update, assignment, closure or approved post-mortem.

### 6. Handoff

When/why cues (not a pasteable menu). End with `## Next Step` (CONTEXT.md **Handoff**) — prefer
**exactly one**:

- Diagnosis delivered — findings and proposed fix only; incident remains open/unverified as applicable
- Ship / done — incident resolved with verified evidence; state closed only if authorized; no feature work queued
- `/dev` — feature application work remains after infra is green
- `/docs` — only when process/close-out docs are needed after SEV (not default)

Two max only when feature work and process docs both genuinely apply.

**Completion criterion:** `## Next Step` names one preferred next action (two max with when/why).

If no execution route is available, report diagnosis and proposed fix separately from implementation
and verification. Never close an unverified incident as green. Preserve incident/environment/revision
and actual evidence in the handoff.

## References

| Topic             | Read when                                                                                          |
| ----------------- | -------------------------------------------------------------------------------------------------- |
| Retrieval policy  | [knowledge.md](../../docs/agents/knowledge.md) — `intent: incident`                                |
| MCP tools + OAuth | [knowledge.md](../../docs/agents/knowledge.md), [ops-cms-mcp.md](../../docs/agents/ops-cms-mcp.md) |
| SEV / post-mortem | [incident-templates.md](incident-templates.md)                                                     |
| App context       | `apps/*/DEPLOY.md`                                                                                 |
| Design seams      | **`arch`** + [knowledge.md](../../docs/agents/knowledge.md) (`intent: design`) — not this skill    |

## Agent

For long incident sessions or multi-step deploy debugging — primary executor is **`developer`**; **`techlead`** for SEV / infra ownership:

```
Use the developer to [symptom]
```

```
Use the techlead to [symptom] — SEV ownership
```

The agent reads this skill when invoked.
