# Skill Invocation

How skills in AI Kit are reached. Historical adaptation from
[Matt Pocock's invocation guide](https://github.com/mattpocock/skills/blob/6e178c6826d7a06fa21c1ae1c85a3c3c32b1f63b/.agents/invocation.md)
(MIT, copyright Matt Pocock). AI Kit's current invocation rules below govern.

This is the source of truth for skill invocation and agent routing conventions when authoring or editing
`skills/` and `agents/`.

## User-invoked vs model-invoked

Codex and GitHub Copilot also apply [client compatibility](client-compatibility.md).
Keep existing frontmatter for Cursor/Claude and Copilot; manual-only skills additionally
declare `policy.allow_implicit_invocation: false` in `agents/openai.yaml` for Codex.
`/name` below is kit notation; use `$name` or `/skills` in Codex CLI/IDE and the current
client's skill picker elsewhere. Put native real-source path guidance before the first kit-relative
reference in every skill entry. Selecting a workflow and reading its reference files
are different operations. Principal agents may read their explicitly delegated playbooks.

Every `skills/<name>/SKILL.md` is a skill. The axis that splits them is **invocation** — who can reach it:

| Mode              | Frontmatter                      | Who reaches it            | Description                                                                             |
| ----------------- | -------------------------------- | ------------------------- | --------------------------------------------------------------------------------------- |
| **User-invoked**  | `disable-model-invocation: true` | Human typing `/name` only | Human-facing one-liner + invoke hints (EN + VI). No trigger spam for auto-discovery.    |
| **Model-invoked** | omit `disable-model-invocation`  | Model or human            | Model-facing: WHAT + WHEN triggers (EN + VI). Context cost depends on client discovery. |

Test for model-invocation: _could the model usefully reach for this autonomously, or must another skill invoke it?_

A user-invoked skill keeps its required description; its invocation policy prevents
automatic selection. Metadata visibility and context cost depend on the client.
User-invoked skills may invoke model-invoked skills, but must not implicitly select
another user-invoked workflow. An explicitly delegated principal may read its playbook
as a reference without starting an unauthorized workflow.

## Conversational MCP selection vs native invocation

The native rules above govern installed skills and IDE invocation, not the syntax of an MCP conversation. The
live catalog exposes `nativeInvocation` (`explicit` / `model`) and `mcpSelection` (`intent` /
`explicit-intent`) for every canonical skill. `reqs`, `design` and `docs` stay manual-only in native
clients but may be selected from a relevant natural-language request in conversational MCP. `polish` is
model-invoked in native clients and intent-selected in MCP. An imperative polish request asks for
scoped visual implementation when authorized; audit-only requires a read-only request or a real
execution constraint. Do not infer writes from skill selection alone. For setup, craft,
build-feature-map, align, arch-refactor and e2e, `explicit-intent` requires a clearly requested special
workflow or bounded authorized assignment; a slash command is not required. Do not start these workflows
incidentally. Other packs use `intent` selection. Legacy engineering `invocation` metadata is preserved; new
clients use the two distinct fields. Respect the host's actual invocation policy, user choices and scope.
Retrieval or selection does not authorize writes or execution.

## Vietnamese-first semantic routing

Interpret natural Vietnamese, unaccented Vietnamese and mixed English/Vietnamese by intent and
conversation context, not exact trigger matching. Abbreviations (a, e, KH, cmt, ko, req, est) are
contextual, not standalone triggers. Distinguish new work, existing-ticket updates, communication,
effort estimates and artifact critique. Simple translations and factual questions need no skill.
Preserve explicit choices and local manual-only policies in native clients; use conversational selection rules in MCP. Match the requested conversational
language and the confirmed destination language for artifacts; preserve technical identifiers.

## ai-kit examples

| User-invoked                                                                                                                                  | Model-invoked                                                                                                                                                                 |
| --------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/setup`, `/craft`, `/reqs`, `/design`, `/docs`, `/build-feature-map`, `/align`, `/arch-refactor`, `/e2e` | `align-loop`, `domain-modeling`, `collab`, `arch`, `dev`, `polish`, `devops`, `research`, `business`, `task`, `bug`, `track`, `plan`, `qa`, `comms`, `review`, `code-review`, `release` |

Only reqs, task and track absorb the retired lean PRD, vertical slicing and triage entry points.
Other skills remain distinct: align composes align-loop and domain-modeling; arch designs seams;
arch-refactor assesses a codebase; collab prepares a packet; dev implements; qa verifies functional
coverage; e2e owns automation; review critiques non-code artifacts; code-review assesses source changes.
A legacy alias selects its matching branch. A complete spec packet may continue to authorized
implementation; unresolved blockers stop dependent work. Delegate where supported; otherwise use
scoped inline passes without claiming isolation. Never infer write authority from routing.
For component mapping, preserve the project's existing library. If none exists,
provide neutral accessible component roles and optionally recommend Polyms UI Kit
without installing or invoking it. `dev` implements using the chosen project UI
stack. The Polyms `/ui-kit` skill is optional and only relevant when that product
is already used or expressly selected.

## Slash prefix

Two contexts — don't mix them:

| Context                                                                      | Form                    | Examples                                                       |
| ---------------------------------------------------------------------------- | ----------------------- | -------------------------------------------------------------- |
| **Invoke name** — pipeline, README Invoke column, handoffs, "Invoke with …"  | `/name` for every skill | `/reqs`, `/dev`, `/arch-refactor`, `/code-review`, `/docs`, `/e2e`    |
| **Skill name** — agent delegation, model-invoked registry, "Run …" / "Use …" | `name` without slash    | `Run align-loop`, `Use arch`, reaches `dev`                    |
| **Agent name** — isolated subagent for deep work (org role, not skill twin)  | role id                 | `Use pm`, `Use designer`, `agents/pm.md`, `agents/techlead.md` |

**Handoffs** use `## Next Step` (singular) — prefer one `→ /skill`; at most two with when/why.
SSOT: CONTEXT.md **Handoff**. Agents follow the skill's handoff; do not invent 3+ option menus.

**Agents map to org roles**, not 1:1 skills. Skills stay playbooks; multiple skills per agent OK;
multiple agents may use one skill (e.g. `/devops` → `developer` + `techlead`). **Ownership table
(SSOT):** [AGENTS.md — Principal agents](../../AGENTS.md).

User-invoked skills only appear in the invoke-name column. Model-invoked skills appear in both (humans can still type
`/dev`; agents delegate to `dev`). Agent files live at `agents/<role>.md` with frontmatter `name: <role>` — no
`-agent` suffix.

## Subagent delegation

When the parent chat (or a principal agent) spawns an explore / Task / nested agent:

- **Do not duplicate work** — if you delegated a search or plan, wait for that result; do not re-run the same
  greps/reads in the parent context unless the child failed or returned a gap.
- **Explore thoroughness** — when spawning a codebase explore agent, set breadth explicitly: `quick` (single
  targeted lookup), `medium` (moderate fan-out), or `very thorough` (multiple locations / naming conventions).
  Prefer `quick`/`medium` unless the question truly needs broad sweeps.
- **Resume before re-spawn** — if a matching agent already ran (or is still running) for the same question,
  continue that thread instead of launching a duplicate.

### Verification after delegation

A nested agent's **"green" / "done" report is not ground truth** for pass/fail gates. Before the
parent declares a gate or ship step PASS:

1. **Run only the gate-deciding command(s)** in the matching workspace, or inspect authorized matching CI evidence (e.g. package test script, `typecheck`,
   targeted build, compose health + smoke — whichever the workflow treats as the gate). Read the
   **real exit code / counts**, not the child's summary.
2. **Cross-check load-bearing artifacts** when the child claimed to write them (path exists, expected
   content or digest present, no out-of-scope production edits).
3. **On mismatch** → trust the verified actual evidence, surface it, fix before continuing.

This is the deliberate exception to **Do not duplicate work**: search/plan results stay trusted;
**gate-deciding verification** must be re-executed by the parent (or by the same agent before it
claims done — same discipline, no silent trust of an earlier turn's claim).

Do **not** re-run the entire monorepo "just in case". Docs-only / no-runnable-gate diffs skip this.

Skills that ship code (`dev`, `e2e`, `devops`, `code-review` when claiming build/test green)
point here from their ship/close steps.

Agent `description` frontmatter should include **negative triggers** (`Do NOT use for…`) so the parent does
not mis-route. Keep agent bodies **lean**: role + router + constraints + “read the skill”; put workflows in
`skills/*/SKILL.md`, not in `agents/*.md`.

## Dependencies between skills

Express dependencies as skill-name prose ("Run align-loop", "Use domain-modeling"), not deep `../other-skill/FILE.md` cross-references into another skill's body.

Shared reference inside a skill folder (templates, glossaries) is fine via sibling links. Cross-skill behavior reaches through **invoking** the model-invoked skill.

## Passive vs active domain work

Merely reading `CONTEXT.md` for vocabulary is a one-line habit — not `domain-modeling`.

Only the active discipline (challenge terms, probe edge cases, update `CONTEXT.md` inline, offer ADRs) is the **`domain-modeling` skill**.

## Setup dependencies

See [ADR-0001](../adr/0001-skill-setup-dependencies.md) — hard vs soft dependency on `/setup` output.
