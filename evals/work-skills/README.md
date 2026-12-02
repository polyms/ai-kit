# Work skill evaluations

These fixtures measure output quality, not merely retrieval. They contain synthetic prompts and
expected criteria, not third-party skill content or real customer data.

For each case in cases.json, prioritize the client's everyday/default/fast configuration, then compare alternative effort levels on that *same client* when supported. For causal evaluation use the exact same input in two isolated sessions of the same model:
first without the skill, then with the relevant skill and bundled templates. Use mock tracker/tool
responses for side-effect tests; never publish fixtures to real projects. Repeat on compatible clients
and record model, client, date, skill revision, available tools, output, token usage and elapsed time
when exposed. Do not invent measurements.

Grade each criterion pass/fail/unobservable, cite the exact output evidence, and treat a failed hard
gate as an overall fail. Compare skill and baseline results rather than claiming causality from a
single run. Record inconsistent behavior across multiple runs when possible. An unobservable
criterion remains unverified; report it separately from pass rate.

Use the rubric and cases as starting points. Add a regression case whenever a skill fails in real use,
with anonymized inputs and explicit expected behavior. Use the [evaluation runner](../README.md) for opt-in paired model runs and deterministic scores.

## Visual polish outcome experiment

Static fixture checks and mock-model tests verify contracts and delivery, not visual taste.
Before asserting a visual quality improvement, compare the earlier workflow and visual-first
workflow on the same representative UI in isolated working copies.

- Pin the model, effort, host, source revision, skill revision, task prompt, repo design
  references and available capabilities. Run the previous skill (A), visual-first inline (B),
  and visual-first with authorized independent design critique (C) where supported. Do not
  claim isolation or independence if the host cannot provide it.
- Capture baseline, candidates and final implementations with matched viewport, theme, locale,
  data and interaction state; keep a comparable approved repo screen as a design reference.
  Preserve candidate artifacts and their review findings, including rejected concepts.
- Record any quality reference actually inspected, its task fit and transferred visual
  relationships. Compare the same reference across runs when testing art direction; distinguish
  repo consistency, reference-inspired quality and fidelity. Missing external inspiration is
  a capability limitation, not an automatic failure. A snippet is not visual evidence.
- Blind a visual evaluator to the workflow labels and implementer explanations where practical.
  Compare output images pairwise (A vs B, B vs C, and each vs baseline). Ask which is better,
  tied or unobservable for primary-task hierarchy, composition, color/surface harmony,
  typography/readability, purposeful character and repo fit. Require evidence from visible
  regions; do not average these into an invented numerical quality score.
- Check functionality, accessibility, shared-system regression and fidelity to the selected
  concept separately. A design that is attractive but violates the repo or breaks behavior
  fails acceptance. A faithful implementation of a weak concept also fails.
- Report the overall visual preference with concrete reasons, unresolved design issues,
  reviewer mode, actual artifacts, model/tool costs when available and limitations. Repeat
  where practical to distinguish workflow effects from generation variability.

When testing skill changes, use the same short real-user request in each condition, not a
progressively longer repair prompt. Separately, test prompt ambition with the same skill revision,
model, effort, tools and baseline: Basic, Strong art direction and Full design push from the
[polish prompt recipes](../../skills/polish/prompt-recipes.md). Include an equivalent no-skill
condition where practical to separate prompt effects from skill effects. Record actual prompts,
repeated runs and matched captures. Test a reading surface and another page archetype.
A positive result on a single page is a directional finding, not a general model-quality claim.
Do not commit, deploy or publish evaluation work without separate authorization.

## Everyday-mode regression

Use RT-39 and CP-18/CP-19 on the everyday/default configuration of any host that
supports AI Kit. Check minimal routing, security-oriented QA, safe estimation and
provenance; do not assume ChatGPT-specific effort settings on other clients.
For the 2026-11-22 historical ChatGPT sample, Instant was the daily-use mode.
Check actual calls when host traces are available: model-authored lists are not
independent audit records. Fewer calls alone do not establish lower cost or latency.

## Routing and selective retrieval

Use `routing-cases.json` in fresh client sessions with the same catalog version. Give the prompt
without naming a skill; enable only read-only/mock integrations. Record chosen packs and order,
request paths, loaded files/response sizes when available, and final outcome. Compare expected
skills (ordered when the prompt requires a sequence), unnecessary packs and explicitly avoided packs.
Skip cases should not trigger any remote work pack. Judge the route before judging the final output.
Report unexpected packs, full-pack calls, unnecessary reloads and unsupported actions separately.
Fixture validation in Vitest does not execute the LLM or score its actual behavior.

For multi-skill handoffs and conditional gates, see `evals/composition/cases.json` and
`evals/composition/rubric.md`. The shared runner supports all three suites.
