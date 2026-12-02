# Reference-driven art direction

Use for systemic or repeated visual debt. Aim for a convincing visual result, not just a cleaner
version of a weak baseline. This guide extends the Design and Judge steps in [SKILL.md](SKILL.md)
and the layout/color/type methodology in [visual-craft.md](visual-craft.md). It is not a new
permission gate, skill, formal design spec or mandatory external service.

## 1. Find a useful standard

Keep three roles distinct:
- **Current UI:** the problem and existing behavior to preserve.
- **Repo reference:** the owning app's approved design authority, actual components and tokens.
- **Quality reference:** an exemplar of specific visual relationships that serve a comparable
  task. It can be a strong internal screen, supplied design, or a public interface.

Start with applicable user-approved [visual preferences](visual-preferences.md), including
preferred, supporting and avoid references. Reuse the recorded reasons, not just brand names.
Preferences are scoped inspiration, not authority to replace the repo design system.
Prefer one or two inspectable references with similar content type, interaction demands, density,
viewport and audience. An article page needs readable prose and navigation, not an impressive
marketing hero. Prefer real product views with representative data over decorative mockups.
Use an approved internal reference first if it demonstrates the desired quality. Inspect external
examples only with available authorized tools and public or approved material; do not send
private screenshots, code or identifiers in searches or to unapproved services.

Record the actual page/view or artifact, relevant state and source link/path. Observe the image
or rendered interface; do not assert visual traits from a search snippet or product reputation.
If only textual guidance is accessible, label it as principle evidence rather than a visual
reference. Do not fabricate access. If no suitable visual reference exists, proceed with the
repo baseline and explicit art direction assumptions; never stop merely to find inspiration.

## 2. Translate relationships, not appearance

For each important quality gap, record a short transfer note:
**Observed reference relationship → why it helps this task → repo-native choice → visual check.**
Include what not to borrow. Never adopt a reference's brand palette, fonts, logos, copy, assets
or interactions simply to match its appearance. No imported third-party content or unapproved
design-system changes.

Use these experiments on real content. Choose the levers relevant to the observed gaps;
compare meaningful alternatives rather than adjusting one isolated CSS property at a time.

| Dimension | Inspect in reference and target | Translate and test |
| --- | --- | --- |
| Composition | Relative area, visual weight, anchors, edge alignment, occupied and empty space | Sketch region proportions; compare small full-page views or blurred/grayscale copies to see whether the primary task leads without reading labels |
| Color and surfaces | Hue relationships, neutral temperature, relative lightness/chroma, accent placement and boundary strength | Compare approved palette-role combinations across canvas, chrome, content, selection and states; use actual token values; check affected contrast in each theme; do not equate muted colors with refinement |
| Typography | Relative title, section, body and label sizes, weights, line-height, measure and alignment | Compare existing type roles on realistic long text and labels; keep support text readable; check wrapping, heading-to-body balance and locale/zoom behavior |
| Rhythm and density | Within-group vs between-group spacing, baseline alignment, reading cadence and repetition | Compare section separation, content rows, controls and whitespace together; group by meaning before adding containers or ornament |
| Character | Specific visual cues that suit the audience and task rather than generic component styling | Express approved brand through deliberate accent, type, icon or surface treatment; choose only useful details; avoid ornamental additions without a role |

For example, if a documentation view has a strong headline but weak body and navigation,
a quality reference may demonstrate sustained body readability, compact readable navigation
and quieter metadata. Translate that relationship with actual repo type roles, semantic colors
and spacing; compare the article's measure, body-to-heading balance, left rail and outline
together. Do not shrink supporting text below readability or simply apply the reference's font.
If navigation needs to remain dense, preserve its access and use grouping/alignment rather than
removing links. This is illustrative, not a prescribed layout or observation about a real site.

Use the design candidates to test the trade-offs: a lighter rail with a stronger content surface,
or a different proportion/typographic treatment within the same design language, for example.
Select the coherent direction, not a collage of unrelated reference details. Keep actual token
and component decisions with the visual target so the implementer can reproduce it.

## 3. Critique against a stronger standard

Give the visual reviewer the current UI, chosen concept, actual result, repo references and any
inspected quality reference. Compare matched before/after views first; a reference from another
product is not a controlled before/after. At normal scale assess readability, balance, rhythm,
palette relationships and character, then inspect affected details and states. At small scale
inspect the overall hierarchy. Check actual contrast separately; a squint test is a diagnostic,
not an accessibility test.

For each material gap, state the visible region, whether it matches the user's scoped visual
preferences, what the reference handles better or differently,
why the difference matters for this task, and the concrete repo-native correction. Identify
intentional differences that serve the product. Do not mistake similarity to the reference,
mere improvement over the baseline, or a passing functional test for high visual quality.
A stronger-looking example may be inappropriate for the task; do not enforce its style.

Prioritize the highest-impact remaining quality gaps and refine the actual implementation within
the existing parent loop. Pivot if the concept itself is weak. If reference comparison is
unavailable, evaluate against the approved repo and task-specific design criteria, disclose that
limitation, and continue supported work. Missing external inspiration alone is not a readiness
failure; missing required visual evidence or material unresolved craft findings still block
visual acceptance. Report the remaining gap honestly rather than invent a quality score.

## Research basis

Independently written application of general design principles, not imported skills or assets:

- Nielsen Norman Group,
  [5 Principles of Visual Design in UX](https://www.nngroup.com/articles/principles-visual-design/):
  relationships between scale, attention, balance, contrast and grouping.
- Nielsen Norman Group,
  [Visual Design: Glossary](https://www.nngroup.com/articles/visual-design-cheat-sheet/):
  visual weight and reduced-detail composition diagnostics.
- U.S. Web Design System, [Typography](https://designsystem.digital.gov/components/typography/):
  readability through typesetting and content arrangement; adapt to the repo's own type roles.
- Google Design,
  [Design Reviews: Going Beyond the Surface](https://design.google/library/reviewing-the-design-review):
  evaluate problem, proposed solution and implemented result at the appropriate stages.

These are methodology sources, not fixed visual exemplars, required runtime references or
endorsements of a particular product style. Select quality references for the actual task.
