# Incident templates

Process artifacts for `/devops` — classify severity, communicate, close with a
blameless post-mortem. Use after (or alongside) Knowledge **symptom → fix → verify**.

These are **templates**, not live Runbook retrieval. Stack-specific fix steps still
come from MCP `search_knowledge` (`intent: incident`).

Use the project's approved incident policy and owning incident roles first: severity definitions,
escalation, response targets, communication cadence, post-mortem requirements and closure gates.
If unavailable, the examples below are provisional recommendations, not organizational commitments.
Separate drafting from sending, assigning, publishing or changing incident state.

## When to use

| Situation                            | Template                                                       |
| ------------------------------------ | -------------------------------------------------------------- |
| Active outage / deploy red for users | [Severity](#severity-matrix) + [Status update](#status-update) |
| Fix verified, need formal close      | [Post-mortem](#post-mortem)                                    |
| SEV1/SEV2 or repeated same class     | Recommend post-mortem; suggested target within 48h             |

## Severity matrix

Classify from observed impact before deep troubleshooting. Illustrative fallback only when no
approved severity policy is available:

| Level    | Criteria                                     | Response          | Update cadence  |
| -------- | -------------------------------------------- | ----------------- | --------------- |
| **SEV1** | Full outage, data loss risk, security breach | Immediate         | Every 15 min    |
| **SEV2** | Degraded for >25% users, key feature down    | < 15 min          | Every 30 min    |
| **SEV3** | Minor feature broken, workaround exists      | < 1 hour          | Every 2 hours   |
| **SEV4** | Cosmetic / no user impact                    | Next business day | Daily / backlog |

**Example escalation triggers:** impact doubles; SEV1 no root cause in 30 min; data integrity
concern; paying customers blocked. Recommend escalation against local policy and evidence;
do not assert an automatic classification or promise response times.

## Status update

Draft in chat or a requested artifact. Send to an incident channel only when requested and
authorized. Honest unknowns beat false confidence; do not promise an update cadence without an owner.

```markdown
## Incident status — SEV[N]

**Status:** Investigating | Identified | Mitigating | Resolved
**Impact:** [who / % / which surface]
**Current understanding:** [cause or "unknown — ruled out X"]
**Actions taken:** […]
**Next steps:** […]
**Next update:** [time or trigger]
**Knowledge match:** [RB-xxx / none — search terms]
```

## Post-mortem

Follow local post-mortem policy; recommend one after severe or repeated incidents if none is
specified. Blameless: frame _system_ gaps, not people. Proposed owners and due dates are not commitments.

```markdown
# Post-mortem: [title]

**Date:** YYYY-MM-DD · **Severity:** SEV[N] · **Duration:** [start–end]
**Status:** Draft | Review | Final

## Executive summary

[2–3 sentences: what happened, who was affected, how resolved]

## Impact

- Users / revenue / SLO budget: […]
- Support tickets: […]

## Timeline (UTC)

| Time  | Event |
| ----- | ----- |
| HH:MM | …     |

## Root cause

**Immediate:** […]
**Underlying:** […]
**Systemic:** […]

### 5 Whys

1. … →
2. … →
3. … →
4. … →
5. → [systemic issue]

## What went well

- …

## What went poorly

- …

## Action items

| ID  | Action | Owner | Priority | Due | Status |
| --- | ------ | ----- | -------- | --- | ------ |
| 1   | …      | @…    | P1       | …   | Open   |

## Lessons

[Architectural / process changes this incident demands]
```

## Close checklist

Record each applicable item as verified, pending, blocked or not applicable, with evidence.

- [ ] Severity recorded under approved policy, or explicitly provisional
- [ ] Knowledge match or gap recorded in available context (search terms + axes); contribution voluntary
- [ ] Required verification passed on the affected target; unresolved evidence blocks resolution
- [ ] Required communication drafted or sent, with actual receipt if sent; no implied send authority
- [ ] Post-mortem drafted when required; action owners and due dates confirmed or proposed
- [ ] Incident state closed only with specific authority and all applicable local closure gates met

A Knowledge gap never requires an issue, file write or CMS publication. Follow the voluntary feedback and
maintainer review policy when a contribution is useful and requested.

Hand off app-code follow-ups to `/dev`. Hand off irreversible **why** to ADR / `/align`.
