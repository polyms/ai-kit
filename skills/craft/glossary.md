# Glossary — Crafting Great Skills

Domain model for what makes a skill great. Root virtue: **Predictability**. Disclosed reference for [`craft`](SKILL.md).

Terms grouped by axis: **Invocation**, **Information Hierarchy**, **Steering**, **Pruning**. Each **failure mode** lives beside the lever that cures it.

## Predictability

Same _way_ on every run — same process, not same output. Root virtue every other term serves.

_Avoid_: consistency, reliability, robustness, output-determinism

## Invocation

### Model-Invoked

Keeps the required **description**; the client may select the skill when the task matches it.
The user can also select it explicitly. Other skills can reach it within the authorized workflow.

### User-Invoked

Requires explicit user selection instead of automatic selection by the client. Keep both
`name` and `description`. Cursor, Claude, and Copilot use `disable-model-invocation: true`;
Codex uses `policy.allow_implicit_invocation: false` in `agents/openai.yaml`.
Metadata visibility and **context load** depend on the client; this is not a zero-cost guarantee.
An explicitly delegated principal may still read its playbook as a reference.

### Description

Required metadata explaining what a skill does and when to use it. Keep it for both
invocation modes. Change invocation policy, never remove the description, to make a skill user-invoked.

### Context Pointer

Reference naming out-of-context material + condition for reaching it. Wording decides _when_ and _how reliably_.

### Context Load

Tokens spent on discovered metadata and selected skill instructions. The client controls
when and how much is loaded. Consider this cost when splitting skills; do not assume
user-invoked metadata is invisible or free.

### Cognitive Load

Cost on human to remember user-invoked skills. Price of human agency — spend where judgement matters.

### Router Skill

A skill that selects among materially distinct workflow branches when existing discovery and
routing are insufficient. Catalog size alone does not justify a new router.

### Granularity

How workflows are divided. Balance intent, deliverables, handoffs, invocation, context cost and
human control; neither a larger nor smaller catalog is inherently better.

## Information Hierarchy

### Steps

Ordered actions — primary tier when present. Each ends on **completion criterion**.

### Reference

Material consulted on demand. Prime candidate for **progressive disclosure**.

### External Reference

Reference outside skill system — plain file, not invocable. Shared home for user-invoked skills.

### Progressive Disclosure

Move **reference** behind **context pointer** so top stays legible.

### Co-location

Definition, rules, caveats under one heading — not scattered.

### Sprawl

_Failure mode._ Excess instruction load. Cure: hierarchy and selective references; split only for
a distinct workflow that earns its load cost.

## Steering

### Branch

Distinct invocation path through a skill.

### Leading Word

Pretrained concept anchoring behaviour (_tight_, _red_, _tracer bullets_). Serves predictability in body (execution) and description (invocation).

### Completion Criterion

Done condition for a unit of work. **Clarity** resists **premature completion**. **Demand** sets **legwork**.

### Legwork

Behind-the-scenes work within a step — reading, exploring, digging. Controlled by criterion demand and leading words.

### Post-Completion Steps

Later steps that can distract from the current gate. Use explicit completion criteria and
progressive disclosure before considering a workflow split.

### Premature Completion

_Failure mode._ Ending a step before genuinely done. Sharpen the criterion first; disclose later
references only when needed.

## Pruning

### Single Source of Truth

Each meaning in exactly one authoritative place.

### Duplication

_Failure mode._ Same meaning in multiple places. Costs maintenance and tokens.

### Relevance

Does the line still bear on what the skill does?

### Sediment

_Failure mode._ Stale layers never cleared. Default fate without pruning discipline.

### No-Op

_Failure mode._ Instruction that changes nothing vs default. Test: does it change behaviour?
