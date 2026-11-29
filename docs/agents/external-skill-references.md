# External skill references and licensing

Reviewed 2026-11-18. AI Kit's repository LICENSE is MIT. This change uses independently written
workflows, templates and evaluation prompts. External projects are conceptual references only;
no third-party skill, code or substantial text is imported in this change.

| Source                                                                                                          | Observed license                           | Use in AI Kit                                                    |
| --------------------------------------------------------------------------------------------------------------- | ------------------------------------------ | ---------------------------------------------------------------- |
| [Anthropic Knowledge Work Plugins](https://github.com/anthropics/knowledge-work-plugins/blob/main/LICENSE)      | Apache-2.0                                 | Capability-oriented integrations, workflow boundaries            |
| [Paweł Huryn PM Skills](https://github.com/phuryn/pm-skills/blob/main/LICENSE)                                  | MIT                                        | Product decision and assumption-validation ideas                 |
| [Dean Peters Product Manager Skills](https://github.com/deanpeters/Product-Manager-Skills#license)              | CC BY-NC-SA 4.0                            | Conceptual reference only; no adaptation or import of expression |
| [Anthropic skill-creator](https://github.com/anthropics/skills/blob/main/skills/skill-creator/LICENSE.txt)      | Apache-2.0 for this skill                  | Evaluation methodology; other skills have separate terms         |
| [GStack](https://github.com/garrytan/gstack)                                                                    | MIT; check NOTICE for third-party material | QA/release and review handoff ideas                              |
| [Matt Pocock Skills](https://github.com/mattpocock/skills/blob/6bcbcb09e2f1ed5fa20b4e890c732ecbb58c6b64/LICENSE)                                    | MIT                                        | Existing AI Kit conventions; no new imported text                |
| [KalarisLabs Research Agent Skills](https://github.com/KalarisLabs/research-agent-skills/blob/main/LICENSE)     | MIT with third-party notices               | Evidence verification concepts                                   |
| [Asklear Commercial Deep Research](https://github.com/Asklear/commercial-deep-research-skill/blob/main/LICENSE) | MIT                                        | Commercial research coverage ideas                               |
| [VoltAgent Awesome Agent Skills](https://github.com/VoltAgent/awesome-agent-skills/blob/main/LICENSE)           | MIT for the catalog                        | Discovery only; linked projects have independent licenses        |
| [Agent Skills Specification](https://github.com/agentskills/agentskills)                                        | Apache-2.0                                 | Progressive disclosure and interoperable packaging concepts      |

Existing `craft` guidance identifies its adapted source as
[writing-great-skills at 6bcbcb0](https://github.com/mattpocock/skills/blob/6bcbcb09e2f1ed5fa20b4e890c732ecbb58c6b64/skills/productivity/writing-great-skills/SKILL.md).
Preserve that attribution when revising the methodology. The original AI Kit invocation guide
(commit `e8f3cb6`, 2026-07-02) corresponds to the upstream historical
[invocation guide at 6e178c6](https://github.com/mattpocock/skills/blob/6e178c6826d7a06fa21c1ae1c85a3c3c32b1f63b/.agents/invocation.md)
from 2026-07-01; the exact historical checkout was not recorded. The historical setup-dependency
ADR is also available at that revision. Both pinned upstream revisions carry the MIT license
reproduced below. No new upstream material is imported by this revision.

## Research, adaptation and ownership

Follow [canonical positioning](../product/positioning.md). External research may inform the
Polyms-curated core; it is not a roadmap for third-party skill delivery.

- **Research:** actively study external methods and real workflow gaps. Prefer independently written
  guidance that improves existing methods or addresses a distinct, recurring workflow. A reference
  does not imply a dependency or an import.
- **Adaptation:** Polyms reviews proposed core changes against existing methods, contracts and
  quality gates. Verify provenance, licensing and reference/dependency closure before reusing
  content; document attribution, applicable terms and changes. Only Polyms approves official releases.
- **Consumer inheritance:** consumers reuse versioned AI Kit methodology with their own additive
  domain guidance; they own and verify their extensions and private context.
- **Coexistence:** independent skills remain host-selected and host-executed, without registration,
  aggregation or hosting by AI Kit. Resolve material conflicts at the host without weakening
  core gates or approved scope.

Community suggestions use the existing [GitHub Issues feedback flow](../feedback.md); research or
a suggestion does not authorize an import, a new skill, or Knowledge publication.

## Maintainer-reviewed content reuse

Check the license of the exact revision and file, including referenced assets, dependencies and
third-party notices. Public availability is not a license. If importing or adapting MIT expression,
preserve copyright and license text; for Apache-2.0, preserve required licenses and notices, mark
modified files, and review attribution obligations. Do not relicense restricted or share-alike content
as MIT. For noncommercial, unclear or source-available terms, avoid redistribution without explicit
permission or legal review. Keep a file-level provenance record for any actual imported material.

These observations support engineering decisions, not a legal opinion. Recheck licenses before import.

## Third-party notice: Matt Pocock Skills

For the existing `craft`, invocation-guide and setup-dependency ADR adaptations, retain the upstream
[MIT license](https://github.com/mattpocock/skills/blob/6bcbcb09e2f1ed5fa20b4e890c732ecbb58c6b64/LICENSE):

```text
MIT License

Copyright (c) 2026 Matt Pocock

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```
