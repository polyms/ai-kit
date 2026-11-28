# Design It Twice

When the user wants to explore alternative interfaces for a chosen deepening candidate, compare
distinct design passes. Based on "Design It Twice" (Ousterhout) — your first idea is unlikely to be
the best.

Uses the vocabulary in [SKILL.md](SKILL.md) — **module**, **interface**, **seam**, **adapter**, **leverage**.

## Process

### 1. Frame the problem space

Before exploring alternatives, write a user-facing explanation of the chosen candidate's problem space:

- The constraints any new interface would need to satisfy
- The dependencies it would rely on, and which category they fall into (see [DEEPENING.md](DEEPENING.md))
- A rough illustrative code sketch to ground the constraints — not a proposal, just a way to make the constraints concrete

Show this to the user, then proceed to Step 2 without another confirmation unless a material
decision blocks the analysis.

**Completion criterion:** Problem-space framing shown to user; constraints and dependency categories named.

### 2. Explore distinct interfaces

Explore at least two genuinely different interfaces when viable; add more only when they expose a
material trade-off. Do not invent alternatives when constraints leave only one viable design;
explain the eliminated choices instead.

Prefer independent parallel delegation when supported and appropriate. Otherwise use separate
inline design passes (or queue within available slots). Disclose the actual execution route and
reduced isolation for inline passes; never claim independent agents that did not run.

Use separate technical briefs with accessible evidence, coupling details, dependency category from
[DEEPENING.md](DEEPENING.md) and what sits behind the seam. Vary the design constraint, for example:

- Minimize the interface — aim for 1–3 entry points; maximize leverage per entry point.
- Maximize flexibility for genuine use cases and extension needs.
- Optimize for the most common caller — make the default case trivial.
- Design around ports and adapters when cross-seam dependencies warrant them.

Use [SKILL.md](SKILL.md) vocabulary and available project domain vocabulary consistently in each
brief. Keep the comparison read-only unless implementation is separately authorized.

Each design pass outputs:

1. Interface (types, methods, params — plus invariants, ordering, error modes)
2. Usage example showing how callers use it
3. What the implementation hides behind the seam
4. Dependency strategy and adapters (see [DEEPENING.md](DEEPENING.md))
5. Trade-offs — where leverage is high, where it's thin

**Completion criterion:** Evidence-grounded, distinct interface designs and their trade-offs are
available for comparison (or constraints explain why only one is viable). Actual delegation or
inline execution and its isolation limits are explicit.

### 3. Present and compare

Present designs sequentially so the user can absorb each one, then compare them in prose. Contrast by **depth** (leverage at the interface), **locality** (where change concentrates), and **seam placement**.

After comparing, give your own recommendation: which design you think is strongest and why. If elements from different designs would combine well, propose a hybrid. Be opinionated — the user wants a strong read, not a menu.

**Completion criterion:** User has a recommended interface (or hybrid) to implement or hand off to `/dev`.
