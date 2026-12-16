---
name: setup
description: Configure project context and execution routes for the ai-kit pipeline — documentation language, issue tracker, domain docs, requirements templates, stack profile, agent pointers. Invoke with /setup, cấu hình repo, thiết lập repo, cấu hình lần đầu, first-time setup, or configuring CONTEXT.md and issue tracker.
disable-model-invocation: true
---

# Setup — Configure Repo for ai-kit

**Native:** resolve the installed `SKILL.md` to its real source path before resolving relative
kit references.

**Codex / GitHub Copilot:** Apply [client compatibility](../../docs/agents/client-compatibility.md) before this workflow.

Scaffold or incrementally update per-project configuration that `/reqs`, `/align`, `/design`, `/track`,
`/task`, `/dev`, `/devops`, and `/arch` assume. Prompt-driven — explore, confirm with user,
then write.

**All hosts:** Read [portable skill standard](../../docs/agents/portable-skills.md).

## Process

**Execution mode:** Determine whether the user requests a configuration draft or actual setup changes before making decisions. For draft-only, do not edit, install, migrate, create symlinks or change tracker state, even if a write tool is available and the user approves the draft's content. Return the proposed configuration, paths and unresolved choices; only a separate authorized write request may enter step 4. For requested writes, confirm the target and branch/PR policy and verify the route; if unavailable, return the draft and blocker. A choice or content approval is not write authority.

Inspect the target project using authorized repository/project tools (including GitHub MCP) before
assuming a checkout. On a rerun, update only requested sections and preserve other choices. Confirm
material unknowns and write through approved project routes or return a draft. Host-specific
installation, symlinks and voice are optional local-client steps, not requirements for remote use.

For Codex/Copilot, apply the client compatibility guide's **Files and project setup**
branch throughout this process. It adds `AGENTS.md` discovery and opt-in voice pointers
to the outputs below. Include those files in the draft and completion check. The legacy
single-config-file rule below applies to Cursor/Claude-only setup. The feature map
package is always `.agents/skills/<slug>/`; Cursor and Claude reach it through symlinks.
See **Feature map publication** in that guide.

### 1. Explore

Read what exists; don't assume. For a targeted update, inspect only the affected configuration,
its dependent pointers, and relevant project evidence. The full inventory below is for initial or
broad setup:

- Resolve the repository/provider from host context or `git remote -v` in a matching checkout.
- Discover actual host tools and read `docs/agents/execution-profile.md` if accessible.
- `CONTEXT.md`, `CONTEXT-MAP.md`, `docs/adr/` — presence, layout, and written language
- `docs/agents/` — prior setup output? especially `stack-profile.md` and `requirements.md`
- Stack signals — `package.json` / lockfile (router, start, zustand, vercel, pnpm, nx);
  `vercel.json`; workspace / monorepo layout
- `.scratch/` — local markdown issue convention?
- `AGENTS.md`, `CLAUDE.md` — existing agent config?
- `.cursor/rules/agent-voice.mdc`, `.claude/rules/` — prior opt-in chat voice?

**Completion criterion:** Current repo state documented; no assumptions about missing config;
candidate stack axes listed from signals when relevant and detectable. For targeted setup, the
requested delta and relevant existing values are identified; unrelated configuration is preserved.

### 2. Walk decisions one at a time

For first-time setup, walk the applicable decisions in order and explain terms briefly. For a
targeted update, select only requested sections and material dependent settings. Reuse existing
confirmed values, including prior declined options, without asking to keep them again. Resolve
only new, conflicting or materially changed choices; preserve unrelated sections and files.

**A — Documentation language**

The language skills write into persistent repo docs — `CONTEXT.md`, `docs/adr/`, PRDs, `docs/design/`, and
`docs/agents/*.md` itself. Separate from chat tone (IDE/user rules, or opt-in voice in step **G**) — this
fixes the language of files that outlive the conversation, so a repo's rules stay in one language even when
different people chat with agents in different languages.

| Choice                                                                        | When                                          |
| ----------------------------------------------------------------------------- | --------------------------------------------- |
| **Match existing docs** (default when `CONTEXT.md`/`docs/adr/` already exist) | Detected from Explore step                    |
| **Vietnamese**                                                                | Internal team writes/reads docs in Vietnamese |
| **English**                                                                   | Internal team writes/reads docs in English    |
| **Other**                                                                     | User names the language                       |

Code, identifiers, file paths, and **pure-tech tokens** stay in English regardless of choice — see
[language.md](language.md) (**Pure-tech tokens** / anti-mix). Ordinary prose words are **not** tech tokens;
write them in the confirmed language.

**B — Issue tracker**

Confirm where issues and PRDs live independently of access tools. GitHub may use GitHub MCP,
`gh`, or another authorized route; GitLab likewise. Do not infer tool access from provider or host name.

| Choice                                      | When                                     |
| ------------------------------------------- | ---------------------------------------- |
| **GitHub** (default if `github.com` remote) | GitHub MCP / `gh` CLI                                 |
| **GitLab**                                  | GitLab connector / `glab` CLI                               |
| **Local markdown**                          | `.scratch/<feature>/` files              |
| **Other**                                   | User describes workflow in one paragraph |

If GitHub or GitLab: ask whether **external PRs/MRs are a request surface** (default: no).

**C — Domain docs**

| Layout                       | Structure                                                 |
| ---------------------------- | --------------------------------------------------------- |
| **Single-context** (default) | `CONTEXT.md` + `docs/adr/` at root                        |
| **Multi-context**            | `CONTEXT-MAP.md` → per-context `CONTEXT.md` + `docs/adr/` |

See [context-format.md](context-format.md) and [adr-format.md](adr-format.md).

**D — Pipeline artifacts**

Where specs land after `/reqs` and `/align`:

| Artifact | Default path                                                            |
| -------- | ----------------------------------------------------------------------- |
| PRDs     | Issue tracker canonical; the reqs publication workflow also mirrors to `docs/prd/<slug>.md` |
| ADRs     | `docs/adr/`                                                             |
| Glossary | `CONTEXT.md`                                                            |

Confirm or override paths. `/reqs` drafts enterprise PRDs in chat or `docs/prd/` and does **not** publish;
the reqs lean publication workflow publishes to the tracker (and mirrors to `docs/prd/`). Once published, keep tracker and repo mirror
in sync when both exist.

**E — Triage labels**

Map canonical triage roles to label strings on the issue tracker. Required for track triage mutations and reqs lean publication; optional for task vertical-slice labels.

| Role type    | Canonical roles                                                               |
| ------------ | ----------------------------------------------------------------------------- |
| **State**    | `needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix` |
| **Category** | `bug`, `enhancement`                                                          |

Default: label strings equal canonical names unless the user overrides. Show the mapping table; confirm or
edit the right-hand column.

Remind user to create matching labels on the remote tracker after setup (see [triage-labels.md](triage-labels.md)
for `gh label create` examples).

**F — Design**

| Item          | Default                                                    |
| ------------- | ---------------------------------------------------------- |
| Design specs  | `docs/design/<feature>.md`                                 |
| Design system | Detect and preserve installed libraries/components/tokens; if absent, suggest `@polyms/ui-kit` as an optional candidate (no auto-install) |

Confirm paths and reuse the existing design system. If none is detected, record
`not selected` and optionally suggest Polyms UI Kit with the user's approval
required before adoption. `/design` writes specs independently of `/ui-kit`.

**G — Chat voice** (optional)

Repo-level chat **persona** for agents. Distinct from documentation language (step A) and from grill
question shape (align-loop / GRILL-FORMAT). Default: **do not** install — use the user's IDE/user rules.

Ask: _Do you want a kit-written chat voice for this repo?_ If Explore found an existing
`.cursor/rules/agent-voice.mdc`, say so and ask skip / replace / keep.

| Choice                       | When                                                         |
| ---------------------------- | ------------------------------------------------------------ |
| **No** (default)             | User already has Cursor/Claude user rules, or wants defaults |
| **Yes — kit voice template** | Team wants a shared repo persona (edit the rule after write) |

If **Yes**, collect any one-line overrides (e.g. keep EN peer tone only; drop em/anh). Otherwise use
[voice-rule.mdc](voice-rule.mdc) as-is.

**H — Stack profile** (Knowledge filter)

Per-repo **Stack manifest** axes for Knowledge search — see [stack-profile.md](stack-profile.md) and
the published [Knowledge guide](../../docs/agents/knowledge.md). Filters `search_knowledge` for all intents.

1. Propose axes from Explore signals (lowercase CMS tags: `tanstack-start`, `vercel`, `pnpm`, …).
2. Show the candidate list; let the user add/remove/confirm.
3. Greenfield / unclear stack: ask once, or use `polyms-default` only when the user confirms org
   defaults.
4. After axes are confirmed, if a Coverage inventory is useful and MCP is available, build a
   heuristic **subset** per intent (intersection with the intent pool, core priority, max ~3–4 — see
   [stack-profile.md](stack-profile.md) **Coverage**). Skip intents with an empty subset. Call
   **`get_knowledge_coverage`** per non-empty subset; write a **Coverage** section into
   `docs/agents/stack-profile.md` (bootstrap only — not live SSOT for later `/arch` work).

**I — Requirements templates**

Which PRD shape this repo defaults to. Every family (PRD, BRD, FRD, MRD, SRD, TRD, QRD) and the kit file
that carries it is [requirements.md](requirements.md). The choice matches
[PRD templates](https://thehuman2ai.com/product/templates/prd): one variant, then fill, then delete unused
sections.

| Default          | When                                                                              |
| ---------------- | --------------------------------------------------------------------------------- |
| **Standard**     | New product, full spec. `/reqs` uses the enterprise template.                     |
| **MVP**          | Hypothesis, short launch. Six-cut draft in [requirements.md](requirements.md).    |
| **AI-optimized** | An agent implements in phases, with a testable output and prohibitions per phase. |

For initial setup, if the user has no preference, confirm **Standard**. On a rerun, reuse the
existing `docs/agents/requirements.md` default unless a change or conflicting requirement warrants
a decision.

**J — Feature map** (optional)

Repo-local behavior index so later sessions open one area file instead of exploring the app.
Default: **do not** scaffold.

Ask: _Do you want a feature map for this repo?_ If `.agents/skills/feature-map/` or
`docs/agents/feature-map.md` already exists with a `Skill` line, say so and keep it. A real
directory still at `.cursor/skills/feature-map/` counts too — keep it; `/build-feature-map` moves
that package to `.agents`. Setup does not rewrite or remove a map. A pointer that only says
`Status: declined` counts as a past **No** — keep it unless the user requests reconsideration.

An existing map is **Keep existing**, not a request to scaffold. Read its pointer's `Skill`,
`Index`, and `Harness` paths (including custom slugs and legacy locations); when no pointer
exists, locate the existing package and index before drafting one. Include the Feature map
subsection in the agent config just as for Issue tracker, even when setup creates no map files.

| Choice           | When                                                      |
| ---------------- | --------------------------------------------------------- |
| **No** (default) | Library, kit, or an app that does not need a behavior map |
| **Yes**          | An app with screens later sessions should not re-explore  |

If **Yes**, ask once for a harness command. No command → `Harness: none`. Slug stays
`feature-map` unless `.agents/skills/feature-map/` already holds a different skill — then ask once
for another slug. Never `build-feature-map`.

**K — Execution profile**

Use [execution-profile.md](execution-profile.md). Confirm canonical sources, preferred/fallback routes
per operation, branch/PR policy, write and verification gates, and target identifiers. Inspect tools
actually available; never record credentials or assume preferences work for every host. Validate
read-only access where possible. Reuse existing choices and ask only material unknowns; mark other
entries Unknown. An explicit setup update may change only K without revisiting A–J.

Detect the CI provider from existing pipeline files and repository remotes. Confirm ambiguous choices,
full suite and related-test commands, and who can approve test changes. Include the
[CI gate](../../docs/agents/ci-gate.md) files and runtime prerequisites in the setup preview.

**Completion criterion:** For full setup, execution profile choices and unknowns recorded;
Documentation language confirmed; all seven triage role mappings confirmed;
issue tracker, domain layout, artifact paths, triage labels, design paths, voice choice (No or Yes +
any overrides), **requirements template** default (Standard, MVP, or AI-optimized), **stack axes**
confirmed by user, and feature-map choice (No, or Yes + harness and slug).

### 3. Confirm draft

For targeted updates, show only the proposed delta and any affected dependent pointers, with
unrelated settings explicitly preserved. Reuse confirmed choices; obtain approval for material
new decisions only. Do not require a new full setup confirmation for an already authorized,
unchanged action.

For first-time/full setup, show before writing:

- Root `.gitignore` entry for `/.aikit/evidence.json`
- `## Agent skills` block for `CLAUDE.md` or `AGENTS.md`
- `docs/agents/language.md`
- `docs/agents/issue-tracker.md`
- `docs/agents/execution-profile.md` (confirmed routes/policies and Unknown entries)
- `docs/agents/domain.md`
- `docs/agents/triage-labels.md`
- `docs/agents/design.md`
- `docs/agents/requirements.md` (confirmed default + catalog)
- `docs/agents/stack-profile.md` (axes list + detected-from notes + optional Coverage)
- If voice **Yes**: `.cursor/rules/agent-voice.mdc` and `.claude/rules/agent-voice.mdc` → symlink
- If feature map **Yes**: `docs/agents/feature-map.md`, empty
  `.agents/skills/<slug>/` package, Cursor and Claude symlinks to it
- If feature map **Keep existing**: Feature map subsection pointing to the existing map;
  draft `docs/agents/feature-map.md` only if missing, using the discovered paths and harness
- If feature map **No** and no pointer exists: `docs/agents/feature-map.md` with `Status: declined`

Let user edit.

**Completion criterion:** Proposed content and material choices are presented; required approvals are obtained or explicitly pending. For draft-only, deliver the draft and stop here, without requiring write approval or claiming setup complete.

### 4. Write

Enter only when setup writes are requested and authorized, with confirmed content and an available target write route. Otherwise stop with the draft and blockers.

For initial/full setup or an evidence setup update, create the root `.gitignore` if missing.
Append `/.aikit/evidence.json` on its own line only if neither that line nor `.aikit/evidence.json`
exists. Preserve existing entries. Verify the path is ignored and untracked. Report conflicts
or tracked evidence as blocked without changing the index.

For authorized full or CI setup, copy `templates/ci/aikit-gate.mjs` to `scripts/aikit-gate.mjs`.
Use the kit source or selected pack. Preserve custom steps and avoid duplicate jobs or includes.

- GitHub Actions — copy `templates/ci/aikit-gate.github.yml` to `.github/workflows/aikit-gate.yml`.
- GitLab CI — copy `templates/ci/aikit-gate.gitlab-ci.yml` to `aikit-gate.gitlab-ci.yml` and add the
  local include to `.gitlab-ci.yml` per the gate guide.
- Other providers — call the same script with base and head, then retain evidence even on failure.

Adapt runtime setup to the confirmed stack. Verify written paths and report missing prerequisites.
Only a repository admin can require the GitHub status check via branch protection or rulesets, or
enable GitLab **Pipelines must succeed**. Setup cannot enforce these settings.

**Pick config file:** edit existing `CLAUDE.md` or `AGENTS.md`; if neither exists, ask which to create. Never
create both.

If `## Agent skills` exists, update in-place — don't duplicate. For a targeted update, apply only
the confirmed delta and necessary dependent pointers; the full templates below are references,
not instructions to regenerate every file. Do not install voice, scaffold maps or migrate links
unless those actions are within scope.

```markdown
## Agent skills

### Documentation language

Written docs (`CONTEXT.md`, ADRs, PRDs, design specs, `docs/agents/*.md`) are in [language]. Chat tone is not
set by the kit unless Chat voice was opted in — see Voice below or the user's IDE rules.

### Issue tracker

[one-line summary]. See `docs/agents/issue-tracker.md`.

### Execution profile

Follow `docs/agents/execution-profile.md` for canonical sources, operation routes and write/verification
policy. Check actual host capabilities and permissions; do not assume local CLI.

### Domain docs

[single-context or multi-context]. See `docs/agents/domain.md`.

### Triage labels

Canonical roles mapped to tracker labels. See `docs/agents/triage-labels.md`.

### Design

UI specs and existing design system or optional Polyms UI Kit candidate. See project-owned `docs/agents/design.md`.

### Requirements templates

Default: [Standard / MVP / AI-optimized]. See `docs/agents/requirements.md`.

### Knowledge

Stack axes for Knowledge retrieval. See project-owned `docs/agents/stack-profile.md`. For AI Kit-owned retrieval methodology, load the Knowledge guide through the relevant AI Kit skill pack or installed skill references; do not assume an AI Kit checkout exists here.

### Voice

[Omit this subsection when voice was **No**.]
Opt-in chat persona: `.cursor/rules/agent-voice.mdc` (Cursor). Claude Code:
`.claude/rules/agent-voice.mdc` → symlink to that rule.

### Feature map

[Include when feature map is **Yes** or **Keep existing**; substitute the actual Skill path.]
Behavior index: `[actual Skill path]`. See `docs/agents/feature-map.md` for index and harness.
Read the matching area before exploring a mapped surface; use its scoped CTA selectors.
Author or repair areas with `/build-feature-map`.

### Pipeline

Idea → `/align` → `/reqs` → `/task` → `/design` → `/dev` → `/code-review`; raw issues via `/track`
(triage). Specs in [path]; glossary in `CONTEXT.md`. Load AI Kit methodology through the host's
installed skills or MCP, not relative paths in this target project. `qa` owns functional verification;
`e2e` owns browser automation; `collab` prepares feature packets.
For an authorized review-and-fix request, load the Review-Fix Protocol from the installed `code-review`
skill or its MCP pack before reviewing. Review-only stays read-only; merge and deploy require separate
authority. Do not copy shared protocol files into the target project.
```

**Context file shape.** That block stays a short pointer. Link `docs/agents/*` instead of pasting them. Do not
paste a directory tree, generated docs, an API reference, or a rule a linter already enforces. A hard
constraint is an explicit prohibition. When an agent repeats one mistake, add one prohibition — do not append
an essay. Practice from [Nurijanian on CLAUDE.md and AGENTS.md][agents-md].

[agents-md]: https://thehuman2ai.com/product/best-practices/nurijanian-claudemd-agents-pm-best-practices

Write docs using templates:

- Language → [language.md](language.md)
- GitHub → [issue-tracker-github.md](issue-tracker-github.md)
- GitLab → [issue-tracker-gitlab.md](issue-tracker-gitlab.md)
- Local → [issue-tracker-local.md](issue-tracker-local.md)
- Execution profile → [execution-profile.md](execution-profile.md)
- Domain → [domain.md](domain.md)
- Triage labels → [triage-labels.md](triage-labels.md)
- Design → [design.md](design.md)
- Requirements → [requirements.md](requirements.md) (set `Confirmed default:` to the step I choice; keep the
  catalog)
- Stack profile → [stack-profile.md](stack-profile.md) (fill confirmed axes + detected-from +
  Coverage when MCP coverage ran)
- Feature map pointer → [../build-feature-map/pointer-template.md](../build-feature-map/pointer-template.md)
  (replace every `{slug}` and set `Harness` to the confirmed command)
- Feature map skill →
  [../build-feature-map/repo-skill-template.md](../build-feature-map/repo-skill-template.md) at
  `.agents/skills/<slug>/SKILL.md` (replace `{slug}` in the frontmatter `name`)
- Feature map index → [../build-feature-map/index-template.md](../build-feature-map/index-template.md)
  at `.agents/skills/<slug>/references/features/README.md` (no area links yet)

**Remote or connector-only setup:** Write the canonical configuration using the approved repository route. Native-client persona and symlinks are optional; if selected but unsupported, report them pending instead of claiming they exist. Never require a local installation for MCP.

**If voice Yes and the required native routes are supported and authorized:**

1. Write `.cursor/rules/agent-voice.mdc` from [voice-rule.mdc](voice-rule.mdc) (apply user overrides).
2. `mkdir -p .claude/rules`
3. Symlink Claude → Cursor rule (relative path so clones stay portable):

```bash
ln -sfn ../../.cursor/rules/agent-voice.mdc .claude/rules/agent-voice.mdc
```

Do **not** duplicate the persona body under `.claude/` — one SoT, one link.

**If voice No:** do not write or remove an existing rule unless the user confirmed replace/remove in step G.

**If feature map Keep existing:** update the Feature map subsection in the chosen agent config
in-place; do not duplicate it. Preserve the existing package, area files, index, harness, and
tool links. Keep the pointer unchanged when present; if missing, write it using the discovered
paths and harness (`none` when no harness is configured). Legacy migration stays with
`/build-feature-map`.

**If feature map Yes (new scaffold only):**

1. Write `docs/agents/feature-map.md` from the pointer template.
2. Write `.agents/skills/<slug>/SKILL.md` and `references/features/README.md` from the templates.
   Do not write area files. An index with no area links is not a map yet.
3. Write `.agents/skills/<slug>/agents/openai.yaml` so Codex never selects the map on its own:

```yaml
policy:
  allow_implicit_invocation: false
```

4. Check both tool paths first. When `.cursor/skills/<slug>` or `.claude/skills/<slug>` already
   exists and is not a symlink to the `.agents` package, stop: diff it against the package, keep a
   backup outside any skill folder, and reconcile with the user. `ln -sfn` on a real directory
   nests the link inside it instead of replacing it.
5. For configured native clients only, and when the required operations are supported and authorized, create the relevant skill directories (local example: `mkdir -p .cursor/skills .claude/skills`). Otherwise record required links as pending or not applicable.
6. For those configured clients, create only the applicable symlinks to the `.agents` skill (relative paths so clones stay portable):

```bash
ln -sfn ../../.agents/skills/<slug> .cursor/skills/<slug>
ln -sfn ../../.agents/skills/<slug> .claude/skills/<slug>
```

Do **not** copy a second map under `.cursor/` or `.claude/` — one directory, two links.

**If feature map No:** when no pointer exists, write `docs/agents/feature-map.md` with this body so
`collab` and `e2e` stop suggesting the map:

```markdown
# Feature map

Status: declined

Run `/build-feature-map` to start one; it replaces this file.
```

Never write a map package, and never remove an existing map or pointer.

**Completion criterion:** For full setup, `docs/agents/execution-profile.md` and `docs/agents/language.md`, `docs/agents/issue-tracker.md`,
`docs/agents/domain.md`, `docs/agents/triage-labels.md`, `docs/agents/design.md`,
`docs/agents/requirements.md`, `docs/agents/stack-profile.md`, and agent config file written; if voice Yes,
Cursor rule and Claude symlink verified if required and supported; if feature map Yes, pointer + empty skill package with
`agents/openai.yaml` and required configured client links verified; unsupported native links are pending or not applicable, and generated files contain no `{slug}`;
if feature map No, a declined pointer or the existing pointer is present.
For a targeted update, verify only the authorized delta and affected dependencies; unchanged
sections are not required to be rewritten or newly verified. For Keep existing in full setup,
the agent config links the actual Skill path and pointer, and existing map
contents are preserved. For both Yes and Keep existing, the Feature map subsection appears once.

### 5. Done

Read back authorized writes; report verified, draft-only and blocked sections separately. For incremental
setup verify only requested changes and preservation of unrelated configuration. Tell user setup is
complete only when requested writes and gates are satisfied. For initial/full setup deliver the
**orientation tour** in body prose — overview of
pipeline entry points (`/align` before building; `/reqs` for specs; `/design` for
UI specs; `/track` (triage) for backlog issues; `/dev` / `/devops` / `/arch` filter Knowledge via
`docs/agents/stack-profile.md`). Remind them to create GitHub labels matching
`docs/agents/triage-labels.md`. They can edit `docs/agents/*.md` directly later. If voice was
installed, point at `.cursor/rules/agent-voice.mdc` to edit persona. If a feature map was
scaffolded, point at `docs/agents/feature-map.md` and say areas start with `/build-feature-map`.
If an existing map was kept, point at the same pointer and say its config reference was updated.

For a targeted update, summarize changed and preserved sections, verification and remaining
blockers instead of repeating the full orientation tour.

Orientation is **not** `## Next Step` — see [Handoff](#handoff).

**Completion criterion:** Actual setup status (complete, partial or blocked) reported according to
readback; for initial/full setup the orientation tour mentions pipeline
entry points; stack-profile / Knowledge mentioned; label creation reminder given; voice path
mentioned only when opted in; feature-map path mentioned when scaffolded or kept; Handoff block
delivered.

## Handoff

When/why cues (CONTEXT.md **Handoff**) — not a pasteable menu. For a targeted update, name only the
next useful action (or done). After initial/full setup's orientation tour, end with
`## Next Step` — preferred `→ /align` (default after setup). Optional second only when
they have a raw backlog ready: `→ /track` (triage) with when.

```
## Next Step
→ /align
```

**Completion criterion:** `## Next Step` names the actual next action; for full setup use `/align`
(optional second `/track` (triage) with when).

## Language

Once `docs/agents/language.md` exists, all skills that write persistent docs (`domain-modeling`, `reqs`, `design`, `arch`, `task`, `collab`, `arch-refactor`) read it and write in the confirmed language. Prose stays natural in
that language; only **pure-tech tokens** stay English ([language.md](language.md)). Chat tone is unaffected
by this file — IDE/user rules, or `.cursor/rules/agent-voice.mdc` when `/setup` voice was opted in.
