# Status report — multi-slice /dev

Use on **long** implement or debug sessions (multi-slice feature, `developer`, or when
the user asks for progress). Do **not** spam on every single-line fix.

Pairs with the Implement workflow in [SKILL.md](SKILL.md): refresh when the seam is locked,
after each green slice, and before ship checklist.

## Template

```markdown
## /dev status

**Phase:** Orient | Seams | Ladder | Red-green | Ship | Blocked
**Feature / issue:** [link or title]
**Spec:** [PRD / docs/design/… / issue #]

### Progress

| Slice | Seam | Status                       | Note |
| ----- | ---- | ---------------------------- | ---- |
| 1 …   | …    | pass / in progress / blocked | …    |
| 2 …   | …    | …                            | …    |

**Current:** slice [N] of [M] — [one line]

### Quality gates

- Evidence — `.aikit/evidence.json` [commit or snapshot]
- Related tests — [claim, status, command, exit code or skip reason]
- Full suite — `NOT_RUN (CI)`
- Characterization (if legacy touch) — [status before edit]
- Scope self-check: [pending / filled]
- Visual ship (UI) — [status and evidence if applicable]
- Open 🔴 from `/code-review`: [none / list]

### Blockers

- [none | escalate to `/reqs` | `/design` | `/devops` | user decision]

### Next

[Exactly one next action]
```

## Rules

- Follow the [evidence schema](../../docs/agents/evidence-schema.md). Use `UNVERIFIED` for local success,
  `FAIL` for failure, `NOT_RUN` with a reason for skips and `STALE` for revision mismatch.
  Only cite `PASS` from CI on the exact head SHA.

- One **Next** only — no option menus.
- Blockers name the upstream skill; do not relitigate PM/design in `/dev`.
- When **Blocked** phase: stop coding; report and wait.
- After all slices pass ship checklist → hand off `→ /code-review` (or ship if user said so).
