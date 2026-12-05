# Visual ship — UI implementation

When `/dev` implements UI, **functional completeness is not done**. Run applicable checks after
tests pass and before declaring the slice shipped. When no formal design spec is required, use the
confirmed scope, existing design system and applicable visual checks; do not invent a spec.

Design pre-flight ([PREFLIGHT.md](../design/PREFLIGHT.md)) gates an applicable spec. This file gates
**shipped pixels**.

## CSS-first slice order

1. Read applicable spec **Typography & visual system** ([CSS-INTENT.md](../design/CSS-INTENT.md))
   and **Visual acceptance** sections, or use the existing visual system and confirmed scope
2. Implement project-specific theme/stylesheets/type scale/grid styles **first**
3. Section shells (wrappers, borders, surfaces) **second**
4. existing project components and data wiring **third**
5. Motion last

Do not ship a vertical slice that is correct in React but still using default unstyled layout.

## Default posture

**Not ship-ready** while a required check fails or lacks the evidence it needs. Cite actual
evidence for each result and record gaps separately; a checklist row or gap list is not proof.
Prefer concrete visual issues over a soft "looks fine"; do not manufacture findings.

## Evidence (required for UI slices)

Capture proof for the primary journey the slice ships. Follow the target project's browser policy.
When the project restricts Codex to its in-app browser, use that browser for live UI work and leave
existing browser automation to authorized CI. If the in-app browser is unavailable, use matching
rendered evidence if accessible or record the missing checks as unverified. When the project permits
other routes, choose a permitted browser tool, existing harness or matching CI evidence. A design-spec
visual reference describes the target; it is not evidence of the implemented result. Do not invent
a new E2E harness for a one-slice change.

| Surface      | What to capture                                                   |
| ------------ | ----------------------------------------------------------------- |
| Default view | Project-approved theme, type scale visible — desktop                          |
| Responsive   | One mobile width when layout is non-trivial                       |
| Interaction  | Before/after for the main control (chip, form submit, modal open) |
| Spec rows    | Each **Visual acceptance** row: pass / fail + evidence ref        |

**Evidence log** (paste into ship handoff):

```markdown
## Visual evidence

- Target: [revision/build, environment, observed state]
- Desktop in project-approved theme: [evidence ref | unverified]
- Mobile: [evidence ref | unverified | n/a with reason]
- Interaction: [before/after evidence | unverified]
- Spec rows: [ID, result, evidence type/ref]
- Issues found: [concrete findings | none observed in checked scope]
- Residual risk: [unverified checks, policy and authorized acceptance if any]
```

### Evidence types and missing capture

- **Rendered verification:** observed target UI evidence matching the revision/build and relevant
  state, theme and viewport. A DOM snapshot alone cannot prove pixel-level composition or contrast.
- **Static inspection:** source-backed checks such as token references, component mapping or absence
  of invented content. It does not establish actual layout, appearance or interaction.
- **Visual unverified:** a rendered check has no suitable evidence. Record it as unverified, not
  passed, even when source inspection looks correct.
- **Accepted residual risk:** the authorized owner explicitly accepts a particular evidence gap
  when project policy permits that exception. Record scope, decision and remaining uncertainty;
  never relabel it as verification or waive a mandatory gate.

If capture is unavailable, use matching existing evidence if accessible, then perform useful
static checks and report the rendered gaps. Continue independent authorized work, including
source review, instead of repeatedly asking for a capture tool or approval. Request missing
evidence or a policy-permitted risk decision only when it blocks the requested outcome.
Reuse a still-applicable explicit decision for the same scope and evidence gap; do not assume
blanket approval for later slices or other builds.

## Hard checks (before done)

- [ ] Acceptance theme matches approved project requirements or the adopted visual baseline
- [ ] Applicable type hierarchy and scale match the spec or existing visual system
- [ ] No [ANTI-SLOP.md](../design/ANTI-SLOP.md) §A / §A2 violations in shipped UI; if layout is
      in scope, no §B misses either; failures → §E punch-list format before claiming done
- [ ] No invented metrics / proof bars unless sourced from PRD/CONTEXT
- [ ] adopted project components used where mapped; otherwise accessible semantic controls
- [ ] Compared to spec **visual reference** URL when specified — composition tier in the same
      ballpark; gaps listed if not
- [ ] Evidence log filled — applicable checks traced to matching evidence; unverified rows and
      any policy-permitted exceptions explicitly distinguished

## Visual acceptance section

If the design spec includes **Visual acceptance for `/dev`**, treat it as authoritative — check every row.

If missing, still run hard checks above and note the gap in handoff.

## Handoff

Source review may proceed with visual gaps recorded; it cannot substitute for rendered verification.
Do not declare the slice shipped or ready for approval while a required visual gate remains
unverified or failed. Where policy permits an exception to a nonmandatory check, report the
accepted residual risk separately. Spec-only functional review does not establish visual quality.
