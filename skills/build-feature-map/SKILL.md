---
name: build-feature-map
description: Author the repo-local feature-map skill and its behavior index. Invoke with
  /build-feature-map, build feature map, dựng bản đồ vùng, or maintain the feature map.
disable-model-invocation: true
---

# Build feature map

**Native:** resolve the installed `SKILL.md` to its real source path before resolving relative
kit references.

**Codex / GitHub Copilot:** Apply [client compatibility](../../docs/agents/client-compatibility.md) before this workflow.

**All hosts:** Read [portable skill standard](../../docs/agents/portable-skills.md). Resolve canonical map ownership, target revision and write route from the execution profile. A connector-only host may author the canonical package through approved repository writes; only create native-client symlinks when required and supported. Otherwise mark discovery setup pending. If no write route exists, return a proposed map and exact files; never claim publication or harness execution.

Write and keep a **repo-local** skill that routes behavior questions to one file. This kit skill
holds the playbook and the templates. It does not hold the map.

**Execution mode (before Layout):** Draft-only, audit-only, or unconfirmed write intent means inspect and return proposed map content, paths, index and migration plan without creating, moving, editing or linking anything. For authorized publication or maintenance, verify canonical target and write route first. Approval of a draft or journey selection alone is not permission to write. Every Layout/Seed/Maintain/Add area step below inherits this mode: in draft mode replace each write/move/link with the proposed content or operation, and check content gates rather than existence. Do not claim a draft is installed, current in the repository, or harness-verified.

## Layout

The map is one directory. Build it at `.agents/skills/<slug>/`:

```text
.agents/skills/<slug>/
  SKILL.md
  agents/openai.yaml
  references/features/README.md
  references/features/<area>.md
```

Cursor and Claude do not discover `.agents/skills`. Their tool folders are symlinks:

```bash
ln -sfn ../../.agents/skills/<slug> .cursor/skills/<slug>
ln -sfn ../../.agents/skills/<slug> .claude/skills/<slug>
```

Codex and Copilot read `.agents/skills/<slug>` directly. The pointer `Skill` and `Index` lines name
those `.agents` paths. Never copy the map into a tool folder.

**Legacy:** `.cursor/skills/<slug>` is a real directory and `.agents/skills/<slug>` is missing or
links back to it. Move the directory to `.agents/skills/<slug>`, point both tool symlinks at it,
and rewrite the pointer lines. When `.cursor/skills/<slug>` or `.claude/skills/<slug>` is a real
directory that is not this package, stop: diff it, keep a backup outside any skill folder, and
reconcile with the user. `ln -sfn` on a real directory nests the link inside it.

Run Layout before Seed, Maintain, or Add area when the pointer or the tree still uses the Cursor
directory as the real package. In draft/audit mode inspect layout and propose migration only; never move existing content.

Default `<slug>` is `feature-map`. Never use `build-feature-map` — that name is this kit skill, and
a project skill with the same name would hide the global symlink. If `.agents/skills/feature-map/`
already holds a different skill, ask once for another slug and record it.

Long sessions: **`tester`**. This skill does not write product code or seam tests.

For every area created or refreshed, fill the **Selectors** table under `Driving it` using
[feature-file-template.md](feature-file-template.md). Apply its selector rules to all mapped
CTAs, including repeated actions visible together, and to mapped form fields. Preserve the four H2s;
selectors and actions are H3s. Completion requires each mapped target to have an explicit scope and
selector, with uniqueness verified in the relevant state or an unresolved/unverified gap recorded
in `Gotchas`.

## Soft setup dependency

No `/setup` gate. When `docs/agents/feature-map.md` exists, trust its `Skill`, `Index`, and
`Harness` paths. When it does not, include the proposed pointer; write it only in authorized write mode. Prose in feature files follows
`docs/agents/language.md` when present. The four H2 headings stay English.

## What counts as an area

An area is a markdown link in `references/features/README.md` whose target is a sibling `*.md`. A
README that only has preconditions and the entry contract has **no areas**. Missing pointer, missing
index, or no area links → other skills treat the map as absent. A pointer that says
`Status: declined` is absent too, and other skills stop suggesting the map; running this skill
means the user changed their mind, so Seed replaces that pointer.

The **journeys file** (`journeys.md`) is the one area for flows that cross areas — sessions,
shortcuts, drag-and-drop. It uses the same four H2s and is always last in the index.

## Quick router

| State                                                  | Branch                                  |
| ------------------------------------------------------ | --------------------------------------- |
| No area links (or a declined pointer)                  | [Seed](#seed)                           |
| Area links exist, and the user named drift             | [Maintain](#maintain)                   |
| User asked for a full regression pass                  | [Maintain](#maintain) — sweep the index |
| Area links exist, and the user named a surface or flow | [Add area](#add-area)                   |
| Area links exist, and the user named nothing           | List the areas, ask once which branch   |

## Seed

**Goal:** One journey, up to three area files, a router skill, and a pointer. Stop there. A legacy
Cursor package → [Layout](#layout) before writing files.

1. Read routes, screens, existing tests and the supplied journey. Reuse a confirmed journey;
   otherwise propose **one** and ask only if the choice is material. Do not ask the user to list
   the app's features.
2. Cut that journey into **at most three** areas — fewer when the journey has fewer surfaces.
   Reuse confirmed area boundaries when applicable. Show the index lines and ask only about
   material precondition ambiguity; split a struck line while the total stays at three.
3. For each area, draft [feature-file-template.md](feature-file-template.md) from labels, routes,
   and tests already in the repo. Reuse supplied gotchas and harness limits; present the draft
   and ask only about material unresolved behavior. Retain the actual draft content before
   starting the next area; write the file only in authorized write mode.
4. Write `.agents/skills/<slug>/SKILL.md` from [repo-skill-template.md](repo-skill-template.md),
   replacing `{slug}`. Write `agents/openai.yaml` there with
   `policy: { allow_implicit_invocation: false }`. Write the index from
   [index-template.md](index-template.md) with the areas in sweep order. Reuse a confirmed harness
   command or confirmed `none` from the pointer/setup. Ask only if unknown and relevant; never
   invent or claim harness execution.
5. Write `docs/agents/feature-map.md` from [pointer-template.md](pointer-template.md), replacing
   `{slug}`. Create the Cursor and Claude symlinks in [Layout](#layout) only for configured local clients with a supported route; otherwise record not applicable or pending.

**Completion criterion:** Check the following against the returned draft contents in draft mode, or actual repository files in authorized write mode. Pointer `Skill` line is `.agents/skills/<slug>/SKILL.md`; index lists one
to three area links; each area file has the four H2s; repo `SKILL.md` routes to
`references/features/`; no `{slug}` remains; `agents/openai.yaml` disables implicit invocation;
slug is not `build-feature-map`; in write mode the canonical package and pointer are read back and required configured client links verified or explicitly pending/not applicable. In draft mode deliver the complete proposed files, including the pointer and index, and note that no links or files were installed.

Tell the user the keep rule: the next UI change that touches an area updates that one file in the
same PR. A later audit is `/build-feature-map` on the Maintain branch.

## Maintain

**Goal:** The area the change touches matches the product. Do not re-seed.

1. Read the pointer and the index. A legacy Cursor package → [Layout](#layout) first. Missing areas
   → Seed, and say why.
2. Sweep only when the user asked for a broad pass. Walk the index top to bottom. The journeys
   file, when present, is last.
3. Otherwise open the one area file the diff or the user named. Refresh its four H2s. Split into a
   new file only when a section needs its own precondition. Update the index line in the same turn.
4. Do not slash-invoke this skill from `/dev`. `/dev` may edit the one area file during ship. This
   branch is for drift, audit, and splits.

**Completion criterion:** Every proposed or actually updated area has the four H2s; the index link matches;
untouched areas were not rewritten.

## Add area

**Goal:** One new area for a surface or flow the index does not cover yet. Do not re-seed.

1. Read the pointer and the index. A legacy Cursor package → [Layout](#layout) first. An existing
   area already covers the surface → Maintain, and say which file.
2. A flow that crosses areas (sessions, shortcuts, drag-and-drop) goes in `journeys.md`. Create it
   when missing; otherwise add the flow to it. Any other surface gets its own `<area>.md`.
3. Draft from [feature-file-template.md](feature-file-template.md) using labels, routes, and tests
   already in the repo. Reuse confirmed gotchas and harness limits. Present the draft and ask
   only about material unresolved behavior. Return the draft; write the file only in authorized
   write mode.
4. Add one index line in sweep order. `journeys.md` stays last.

**Completion criterion:** The proposed or verified new/extended area has the four H2s; exactly one index line was
added (none when `journeys.md` already existed); other area files were not rewritten.

## Handoff

End with `## Next Step` — one preferred skill:

- A product slice is in progress → `→ /dev`
- This session just walked a journey → `→ /qa`
- Neither → state actual map path if verified, or proposed path and draft status, then stop

## Agent

```
Use the tester to [task]
```

The agent reads this skill when the task is building or repairing the map. Journey flake and CI
sharding stay on `/e2e`.
