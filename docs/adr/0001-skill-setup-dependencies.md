# ADR-0001: Explicit `/setup` pointer only for hard dependencies

## Status

Accepted

## Context

Engineering skills depend on per-repo config (issue tracker, triage label vocabulary, domain doc layout) seeded by `/setup`. Some skills cannot function without that config — they publish to a specific tracker or apply specific label strings. Others only use domain docs to sharpen output and degrade gracefully without them.

Adapted from
[Matt Pocock ADR-0001](https://github.com/mattpocock/skills/blob/6e178c6826d7a06fa21c1ae1c85a3c3c32b1f63b/.agents/adr/0001-explicit-setup-pointer-only-for-hard-dependencies.md)
(MIT, copyright Matt Pocock; verified historical reference, original checkout not recorded).

## Decision

Split skills into **hard-dependency** and **soft-dependency**:

### Hard dependency

Require confirmed tracker destination and mapping before mutation. Target project setup output or
other authorized confirmed context can supply it. Missing mapping blocks publication/state changes,
not a read-only draft; propose `/setup` only when useful. Never auto-run setup in a delegated host.

| Skill        | Requires                                                       |
| ------------ | -------------------------------------------------------------- |
| `reqs` lean publication    | `docs/agents/issue-tracker.md`, `docs/agents/triage-labels.md` |
| `task` vertical-slice publication | `docs/agents/issue-tracker.md`                                 |
| `track` triage mutation    | `docs/agents/issue-tracker.md`, `docs/agents/triage-labels.md` |

When publishing issues, apply labels from `docs/agents/triage-labels.md` when that file exists.

### Soft dependency

Reference "the project's domain glossary" and "ADRs in the area you're touching" in prose only. If docs are absent, the skill still works; output is less sharp.

| Skill               | Soft use                                                                                                                                                                                                                                |
| ------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `dev`               | Read `CONTEXT.md` + `docs/adr/` if present; Knowledge (`design`/`toolchain`/`incident`) + `stack-profile.md` when present. Reads `docs/agents/feature-map.md` when the index has area links; may edit that one area file in the same PR |
| `code-review`       | Read `docs/agents/issue-tracker.md` if present for `gh` fetch                                                                                                                                                                           |
| `align-loop`        | Same when exploring codebase                                                                                                                                                                                                            |
| `collab`            | `CONTEXT.md` + `docs/adr/` + `docs/agents/language.md` when present; codebase is enough to draft; no `/setup` gate. Reads `docs/agents/feature-map.md` when the index has area links                                                    |
| `domain-modeling`   | Creates `CONTEXT.md` lazily when terms resolve; writes in `docs/agents/language.md` if present                                                                                                                                          |
| `reqs`    | Glossary when `CONTEXT.md` exists; `docs/agents/language.md` if present; PRD shape from `docs/agents/requirements.md` when present (drafts do not publish; lean publication requires explicit authority)                                                           |
| `design`            | `CONTEXT.md`; `docs/design/` output; preserve adopted design system; optional `/ui-kit` references only when chosen; writes in `docs/agents/language.md` if present                                                                                                        |
| `devops`            | [knowledge.md](../agents/knowledge.md) (`intent: incident`) + MCP; `stack-profile.md` when present (from `/setup`)                                                                                                                      |
| `docs`              | `docs/agents/language.md` when present; `CONTEXT.md` vocabulary only (no glossary expansion). Does not edit the repo feature-map package                                                                                                |
| `e2e`               | Repo Playwright/Cypress + CI workflows as source of truth; no docs/agents gate. Reads `docs/agents/feature-map.md` when the index has area links                                                                                        |
| `build-feature-map` | Writes the repo-local `feature-map` skill. No `/setup` gate. Uses `docs/agents/feature-map.md` and `docs/agents/language.md` when present                                                                                               |
| `arch`              | `CONTEXT.md` + `docs/adr/` when designing module interfaces; Knowledge `intent: design` for stack seams; `stack-profile.md` when present; writes in `docs/agents/language.md` if present                                                |
| `arch-refactor`     | Same; reaches `arch`, `align-loop`, `domain-modeling`                                                                                                                                                                                   |

Do **not** cargo-cult the `/setup` pointer into soft-dependency skills. No `docs/agents/language.md`: match the language of whatever doc is being edited, or ask once if creating fresh.

## Consequences

- Hard-dependency skills stay token-light on setup prose — one prerequisite line, not repeated setup docs inline.
- Authors adding skills must classify hard vs soft before writing prerequisites.
- `/setup` remains the single place that writes `docs/agents/language.md`, `issue-tracker.md`, `domain.md`,
  `triage-labels.md`, `design.md`, `requirements.md`, and `stack-profile.md`. Opt-in feature map (default off)
  writes `docs/agents/feature-map.md` plus an empty `.agents/skills/<slug>/` package, with
  `.cursor/skills/<slug>` and `.claude/skills/<slug>` symlinked to it; declining writes only
  a `Status: declined` pointer so other skills stop suggesting the map. Opt-in chat persona
  (default off) writes
  `.cursor/rules/agent-voice.mdc` plus a Claude symlink under `.claude/rules/` — not a hard dependency for
  any skill.
