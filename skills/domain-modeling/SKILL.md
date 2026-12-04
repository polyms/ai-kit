---
name: domain-modeling
description: Build and sharpen a project's domain model. Use when the user wants to pin down domain terminology, thống nhất thuật ngữ, maintain CONTEXT.md, record an ADR, or when another skill needs to update the domain model. Unaccented Vietnamese examples include thong nhat thuat ngu nghiep vu.
---

# Domain Modeling

**Native:** resolve the installed `SKILL.md` to its real source path before resolving relative
kit references.

**Codex / GitHub Copilot:** Apply [client compatibility](../../docs/agents/client-compatibility.md) before this workflow.

**All hosts:** Read [portable skill standard](../../docs/agents/portable-skills.md). Resolve target
project context and execution routes from `docs/agents/execution-profile.md` when available. CLI
commands are operation examples, not mandatory tools. Retain evidence and approval gates; use a
bounded draft or blocked handoff for unavailable actions.

Actively build and sharpen the project's domain model as you design. This is the active discipline: challenge terms, probe edge-case scenarios, and write glossary entries or decisions down the moment they crystallize.

Merely reading `CONTEXT.md` for vocabulary is not this skill. This skill is for changing the model.

## File Structure

Per-repo layout: `docs/agents/domain.md`. Scaffold template: [domain.md](../setup/domain.md).

Create files lazily. If no `CONTEXT.md` exists, create it when the first term is resolved. If no `docs/adr/` exists, create it when the first ADR is needed.

Read `docs/agents/language.md` when present — write glossary entries and ADRs in that language. No file: match `CONTEXT.md`'s existing language, or ask once when creating it fresh.

## During The Session

### Challenge glossary

When the user uses a term that conflicts with `CONTEXT.md`, call it out immediately:

> Your glossary defines "Customer" as X, but here you seem to mean Y — which one is canonical?

### Sharpen fuzzy language

When the user uses vague or overloaded terms, propose a precise canonical term:

> You're saying "account" — do you mean Customer or User? Those are different things.

### Probe edge-case scenarios

When domain relationships are discussed, invent concrete scenarios that force precision at the boundary.

### Cross-reference code

When the user states how something works, check whether code agrees. If code contradicts the stated model, surface it rather than silently choosing one.

## Update CONTEXT.md Inline

When a term resolves, record it immediately in the session and update the canonical glossary through
the configured authorized route only when the task authorizes the write. For a repository this may be a workspace edit or branch/PR; in draft-only mode or if writing is unavailable, return the glossary delta and mark it proposed/pending. Never create files in draft-only mode. Do not create a second
canonical file or overwrite concurrent changes. Use the context-format guide in `setup`.

`CONTEXT.md` is glossary only: no implementation details, no specs, no scratch notes.

## Offer ADRs Sparingly

Offer an ADR only when all three are true:

1. **Hard to reverse** — changing later is costly
2. **Surprising without context** — future readers will ask "why?"
3. **Real trade-off** — genuine alternatives existed

If any condition is missing, skip the ADR. Use the adr-format guide in `setup`. A three-part test establishes that an ADR is warranted, not that its decision is approved. Draft as Proposed unless actual approval is evidenced; write only when separately authorized.

## During align-loop

When `/align`, track triage, or `/arch-refactor` runs align-loop, stay active for the **whole session** — not only when the user says "domain":

- Challenge overloaded terms **in the grill question itself** before offering lettered options
- Invent concrete edge-case scenarios as lettered options when domain boundaries are fuzzy (see [GRILL-FORMAT.md](../align-loop/GRILL-FORMAT.md))
- After the user picks, record the glossary delta **immediately**, apply it if authorized, and show the line and actual write status
- Cross-reference code when a pick implies behavior — surface contradictions as the next grill question

**Completion criterion:** Every overloaded term is resolved or logged as Open Question; each resolution is recorded and canonical updates are verified or explicitly pending; ADRs are created only for decisions that pass the three-part test.
