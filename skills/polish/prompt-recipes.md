# Polish prompt recipes

These optional companion prompts communicate how ambitious the user wants a visual improvement
to be. They use the same [polish workflow](SKILL.md), not different skills or execution modes.
Replace `[target]` with the actual page, view, component, route or preview URL. Add specific
requirements or a reference only when useful. For recurring aesthetic choices, establish
[visual preferences](visual-preferences.md) once in the target project instead of repeating
site lists or style instructions in each prompt.

| Recipe | Choose when |
| --- | --- |
| Basic | Everyday polish; the existing direction may already be sound |
| Strong art direction | The UI feels generic or visually weak and needs a coherent improvement |
| Full design push | Systemic visual debt, a disappointing previous result, or a substantial visual refresh |

## Basic

```text
Polish [target].
```

The agent still assesses the requested surface and chooses the appropriate depth. A short
prompt is not a request for micro-fixes only.

## Strong art direction

```text
Polish [target] with strong art direction.

Improve the overall composition, color harmony, typography, hierarchy, visual rhythm,
readability and product character. Make a coherent visual improvement, not just local CSS fixes.
Stay consistent with the repository's design language and preserve existing functionality.
Implement the refinement, inspect the actual rendered result and address remaining visual gaps.
```

## Full design push

```text
Polish [target].

Act as a senior product designer with strong visual taste, not merely a frontend developer
fixing UI issues.

Aim for a substantial improvement in visual quality. Reimagine the page composition where
necessary, with particular attention to color harmony, typography, visual hierarchy,
proportions, spacing, readability, and product character.

Use my established visual preferences when available. Study high-quality interfaces with similar
purposes as needed. Adapt their design principles to the repository's existing visual language,
brand, tokens, and components.

Do not treat the current layout as a constraint. Be creative and ambitious while preserving
existing functionality and design consistency.

Implement the strongest design direction, inspect the actual rendered result, and iterate
if it still looks generic, visually weak, or insufficiently refined.

Do not settle for minor CSS adjustments or consider passing functional tests evidence of
good design.
```

## Optional context

Append only constraints that matter, such as the primary audience or task, intended character,
an approved reference, a preview URL, or a scope boundary. For a read-only assessment, explicitly
say "audit only; do not edit files." For implementation without publication, say "do not commit,
merge or deploy."

The recipes express intent, not permission to widen scope, rebrand the app, change behavior,
install new tooling or publish changes. The repo's design authority remains controlling.
Unavailable inspiration, preview tools or subagents do not by themselves block safe authorized
implementation. Report the missing evidence and any unresolved quality gaps. Do not force
all three recipes into one run or ask the user to choose a recipe before starting.

Native clients can read this file from the installed skill directory. MCP clients can request
`skills/polish/prompt-recipes.md` from the polish pack when a user wants prompt guidance.
It is intentionally not included in the starter bundle.

The full recipe is informed by a maintainer's qualitative local test of a Knowledge reading
surface. The reported improvement is directional evidence, not a controlled comparison or
proof of a general quality gain. See the
[visual polish experiment](../../evals/work-skills/README.md#visual-polish-outcome-experiment)
for how to evaluate prompt and skill effects separately.
