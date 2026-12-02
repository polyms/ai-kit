# Visual craft: existing interfaces

Use this reference for broad polish, systemic visual debt or feedback that a previous refinement
still looks poor. Its purpose is a perceptible, coherent visual improvement, not a bigger diff
or a longer audit. Do not require a new product brief, library, branding exercise or approval for
ordinary in-scope design choices. Preserve intentional brand, semantics, data and behavior.

## Establish the repo design baseline

The target belongs to a product, not a standalone canvas. Discover the design authority in the
target repository: applicable AGENTS instructions, approved brand/theme or design documentation,
the adopted component system and actual shared tokens, shells and patterns. In a monorepo,
use the owning app's design language and shared packages rather than unrelated sibling products.
Prefer explicit approved rules and supported component APIs over incidental styles on a page.

Inspect a small representative set of comparable screens or canonical component examples:
matching page families, shared headers, navigation, search/filter controls, lists/cards,
reading surfaces and states, as relevant. Compare actual rendered views if available, otherwise
inspect source and label visual comparisons unverified. Record the reference paths or surfaces
and the common patterns they establish. Do not assume that the target's current styling is the
repo standard, or that every sibling page is a quality reference.

Map the applicable baseline: semantic colors and theme roles; type scale and font roles;
spacing, radii and density; page shell, content alignment and responsive conventions; shared
component variants, icons, interactions and motion. If sources disagree, follow the approved
design authority and well-supported common patterns. Do not reproduce a known defect for
consistency. If no established standard exists, infer a coherent direction from the best
available evidence and disclose assumptions; ask only if a material design decision is blocked.

Use this baseline to constrain both design alternatives. Adapt composition to the target's task
without creating a new visual identity. A different layout may be appropriate; unrelated
palette, type scale, icon style, navigation chrome or component treatment is not. Do not change
a shared token, global theme or common component for a single page without checking its consumers
and authority. Where a real system gap exists, prefer existing supported composition; propose
a scoped extension only when justified and authorized. No repo-wide restyling is implied.

## Establish a visual target

Look at the actual full page at normal scale before zooming into defects. Identify what the eye
notices first, what it should notice first, where reading or action should continue, and what
visual language fits the task. Distinguish navigational chrome, working content and focal
content. Inspect existing tokens, type roles, component states and adjacent approved brand
surfaces. Apply [art direction](art-direction.md) for systemic or repeated visual debt: choose
and inspect task-comparable quality references, then translate observed visual relationships into
repo-native decisions. External references are optional; do not block on research or copy a template.

For systemic debt, explore two materially different visual directions for the same content.
Use the Design step in SKILL.md; compare actual visual artifacts when feasible, otherwise
select a grounded provisional direction and render the first implementation when possible.
For example, a reading surface can emphasize a continuous editorial column or a structured
workbench with distinct navigation and reading regions. Compare which makes content legible,
which makes the primary task apparent, and how each expresses the product. These are alternatives
to evaluate, not default layouts. Choose a direction and describe its visible consequences
in terms of actual regions, palette, hierarchy and density.
Prefer rendered candidates using available visual tools. A sketch is a degraded fallback, not
proof of visual quality. Do not generate an unrelated prototype or insist on a presentation deck.

## Recompose by primary task

For systemic debt, set aside the current region arrangement as a constraint. Start from what the
user needs to see or do first. Arrange the existing content and controls into primary, supporting
and peripheral regions, then choose the proportions, surface treatment and type hierarchy for
each. Compare this concept with a second materially different composition before implementation.
Keep the app's approved shell and visual language; a task-specific layout is not a new brand.
The following archetypes are design reasoning aids, not mandated templates.

| Surface | Visual target | Redesign levers |
| --- | --- | --- |
| Article / documentation | Reading content dominates; navigation and section outline support reading | Establish readable article measure and editorial rhythm; simplify nested navigation presentation; make the outline subordinate without reducing accessibility |
| Catalog / search | Discovery and results lead | Bring query and filters into a coherent working area; balance result density and metadata; avoid oversized navigation chrome |
| Dashboard / operations | Most important state, decision or action leads | Allocate space by importance; group related metrics or controls; avoid equal-weight panels with no clear purpose |
| Form / settings | The current task and relevant fields lead | Group by meaning, emphasize progress or primary action where applicable, reduce peripheral chrome |
| Marketing / landing | Product value or proof leads | Create a coherent narrative and focal beat; give meaningful visuals room without inventing proof |

A hybrid surface may need distinct compositions for existing states. For a knowledge explorer,
the unselected/search state can prioritize discovery; the selected-article state can prioritize
reading. Preserve navigation and direct access to every existing destination. Do not remove links,
change information meaning or invent new interactions just to reduce visual noise.

**Worked example: reading surface.** A three-region article view may have a dominant, dense
catalog rail with expanded child links, an article column with an isolated checklist panel, and
a persistent numbered outline. Reducing mobile overflow, changing selected color and shrinking
gaps can improve usability while leaving the reading hierarchy unresolved. Instead, compare
(a) a reading-centered composition with a compact catalog rail and quiet aligned outline,
and (b) a workbench composition with a wider browsing rail and a more concentrated reading area
using existing navigation affordances. Choose by the current task and approved app conventions.
For a reading-first state, consider reducing catalog prominence, using the existing article
type scale with clear section rhythm, aligning metadata and title, and visually subordinating
the outline. Keep links accessible, semantic text contrast, focus states and existing behavior.
If content already appears in two places, verify whether both serve distinct functions before
altering presentation. Do not delete content or controls based on appearance alone.

At review, compare the entire rendered article with the baseline at the same viewport, theme,
language, data and state. Does the article now lead, do its headings and content read naturally,
and do the catalog and outline support rather than compete? If not, return to composition,
rather than repeating small spacing or metadata fixes. A visibly different layout is not itself
proof of quality; the result must serve the task and fit the repo design language.

## Composition: organize the whole canvas

- Identify the anchor of each major view and supporting regions. Trace the reading path from
  title to action/content. Equal visual weight across unrelated regions weakens the anchor.
- Inspect region widths, content measure, section alignment and whitespace distribution.
  Distinguish intentional negative space from empty space caused by competing containers.
  Establish a common alignment axis; vary width and weight deliberately to communicate function.
- Group related controls near their content, separate different tasks using spacing before
  adding borders. Replace redundant panels with an appropriate shared surface when justified.
  Use a raised surface only when it conveys grouping, layering, selection or interaction.
- Sketch the proposed region layout with approximate widths and ordering at relevant breakpoints.
  On narrow screens, decide what reflows, remains visible or moves within existing behavior;
  do not hide needed functionality. Reuse established layout and component primitives.

## Color: design a palette, not just replace classes

Inspect actual color values or resolved theme roles. Use an existing screenshot to see color
distribution, not to assert exact CSS values. Build a small current-to-proposed role map:
canvas, content surface, raised/selected surface, primary/secondary text, muted text, boundary,
brand accent, interactive states and semantic/data roles as applicable.

- Inspect hue, lightness and saturation/chroma relationships. Identify competing accents,
  inconsistent neutral undertones, muddy surface steps, overly loud boundaries and weak text.
  Derive the supporting neutral family and emphasis from existing brand and context. A palette
  can be warm, cool or neutral without requiring a change to the brand color.
- Choose where color should concentrate: meaningful actions, selected state or focal content.
  Keep supporting chrome subordinate without flattening important controls. Do not suppress
  useful categorical/data colors or intentionally expressive product surfaces.
- Choose surface separation through the existing tonal steps, boundaries and elevation.
  Compare foreground/background pairs and check actual contrast against applicable accessibility
  requirements, including focus, interactive and text states. Contrast compliance is a floor,
  not proof of harmony.
- For each affected role name the existing token and proposed token/value where inspectable.
  If the existing system lacks a necessary role, prefer a supported local variant or a narrowly
  scoped semantic extension under project policy, not arbitrary per-element colors or global
  theme churn. Verify affected light/dark roles separately.

## Typography and rhythm: make the hierarchy visible

Inspect actual font roles, size, weight, line-height and measure. Choose the reading hierarchy
before changing individual sizes: page title, section title, primary content, supporting labels
and metadata. Distinguish roles by a meaningful combination of size, weight, color and spacing
rather than bolding everything. Use the existing scale and fonts; keep text readable and avoid
unnecessary uppercase tracking or decoration. Test real long titles, localized strings and
representative dense content. Establish predictable within-group and between-group spacing,
baseline alignment, and control density. Choose a consistent icon treatment and visual weight.
Remove generic ornament when it competes with the task; keep purposeful details. A distinctive
product may need richer content or a more expressive focal area, not just quieter chrome.

## Implement and judge the actual design

Translate the chosen direction into coherent changes across the affected regions. Do not stop
after the easiest spacing or responsive issue if the broader palette, hierarchy or composition
remains weak. Treat the visual target as acceptance criteria: which region leads, which surface
and color roles support it, what type relationships are visible and what content reads better.

Compare matched before/after views at normal scale using actual captures where available.
Evaluate the new composition as a whole, including adjacent unaffected areas. Compare the
result with the representative repo references at comparable theme, size and density. Check
that page-specific choices remain coherent with common color roles, typography, surfaces,
component variants and shared layout. Inspect any changed shared styles for collateral effects.
Ask whether the visible result realizes the intended hierarchy, palette relationships, rhythm
and character without introducing design drift. Record justified task-specific differences;
missing material repo evidence means consistency remains unverified, not passed.
A functional improvement or passing test is not a visual craft receipt. If the result is still
generic, visually crowded or inconsistent with the selected direction, revise within the owning
polish loop budget rather than adding cosmetic churn. If a fresh reviewer is available, give
them the actual views and target criteria; otherwise review inline and disclose the limitation.
Report meaningful visible changes and unresolved visual debt with evidence, not arbitrary scores.
The design director may reject both concepts; the final reviewer may reject a faithful build if
the chosen concept itself is weak. Pivot rather than stop at critique. Missing separate mockups
or an independent reviewer alone do not block execution or acceptance. Inline critique with
required rendered and behavior evidence can support acceptance unless project policy requires
independence. Missing required rendered evidence leaves visual acceptance unverified.
Distinguish concept failure from implementation mismatch.

When visual tools are unavailable, provide a source-supported design solution and perform safe
authorized edits/checks; report the visual result as unverified. For a sound surface or genuinely
local issue, use only applicable levers and stop when evidence supports the scope. No universal
palette, font, grid, radius or style prescription applies to every product.
