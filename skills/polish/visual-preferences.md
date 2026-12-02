# Build visual preferences

A visual preference is a reusable statement of taste for a product or page family. It helps
the agent choose art direction, not merely avoid technical defects. AI Kit provides the
method; the user and consumer project own the preferences. Do not ship a fixed reference
gallery, default product style or a personal taste profile in the skill.

## Discover before asking

Read applicable design guidance and agent instructions in the target project. Follow an
existing preference record or pointer; otherwise look for the optional convention
`docs/agents/visual-preferences.md` relative to the owning app root, then the repository root.
Use only applicable scopes; a repo-wide record may supply shared defaults. Resolve pointers
from the project documentation, not the installed skill directory. Reuse explicit preferences
in the current conversation
and already available native host context. Never search for or connect a separate memory
service. Distinguish a missing record from an inaccessible record.

Approved design-system rules, accessibility and authorized product constraints remain binding.
A current explicit user direction wins over an older taste preference within those bounds.
Prefer the most relevant confirmed scope (page family, app, then product-wide). If conflicting
confirmed preferences materially affect the design, clarify only that choice. Do not treat a
one-off instruction, an assistant suggestion or an inferred taste as a durable user decision.

## Help the user build a preference set

When the user asks to establish preferences, or offers aesthetic feedback during design work,
reuse it instead of asking for the same information. If the user is unsure, offer a small
selection of actual task-comparable visual examples when tools permit. Search design galleries,
live products, and template previews by page purpose, not a hardcoded list of sites.

- Ask what feels right or wrong in the examples: overall character, hierarchy, typography,
  palette/surface relationships, spacing, density, navigation and meaningful visual details.
- Separate **preferred** (strong quality benchmark), **supporting** (a useful specific pattern),
  and **avoid** (a disliked treatment or direction). Ask for the reasons only when material.
- Translate the feedback into actionable design relationships, not generic adjectives.
  Keep the user's ranking as supplied. Label inferred reasons as proposed until confirmed.
- Scope each preference to the relevant app/page family and preserve what should not transfer:
  another product's brand, font, assets, behavior or layout that conflicts with the repo.

Present a concise draft for confirmation if durable preferences are being established. A user
can confirm specific entries without approving the whole draft. Use confirmed entries in
the current run; use reasonable provisional decisions for the rest. Do not require a completed
profile, interview, external references or an extra approval before ordinary polish work.

## Suggested consumer-owned record

Use the project's existing design documentation if it already has a canonical preference
section. Otherwise suggest an optional `docs/agents/visual-preferences.md` with an app-specific
scope or an approved app-local equivalent. The following is a reusable shape, not preset
preferences; omit fields that are not needed.

```markdown
# Visual preferences

Scope: [product / app / page family]
Design authority: [existing repo design guidance or design-system path]

## Desired character
- [confirmed aesthetic direction and what it means in practice]

## References
| Priority | Reference (URL/path) | Scope | Borrow | Do not borrow |
| --- | --- | --- | --- | --- |
| Preferred | [actual reference] | [page family] | [observed relationship] | [excluded traits] |
| Supporting | [actual reference] | [page family] | [specific useful pattern] | [excluded traits] |

## Avoid
- [confirmed disliked visual treatment and reason]

## Decision notes
- [confirmed preference, source/feedback and date when known]
- [proposed or unresolved entries, clearly labeled]
```

Only persist confirmed preferences when the user requests/authorizes the preference-record
write under project policy. Do not infer write authority from liking a screenshot or from an
ordinary request to polish UI. In read-only mode return the draft, never write it. Do not
create a new setup requirement, modify global agent config, or write into shared AI Kit skill
files or the Knowledge CMS to store consumer preferences. AI Kit's own product may have its
own project-scoped preferences, separate from its distributed methodology.
Update an existing authoritative record instead of creating a competing record. Prefer the
app-relative convention above for a new app-local record. For another authorized location,
ensure the owning app's existing design guidance or agent instructions point to it; include
any necessary pointer update in the proposed write scope. If the pointer cannot be written,
report discovery as incomplete rather than assuming future sessions will find it. Read back
written records and pointers; report actual write status and location.

## Apply and evolve

For a broad polish, select the few applicable preferences, inspect the referenced visuals when
feasible, and use [art direction](art-direction.md) to adapt their strengths to the repo's
actual tokens, components and brand. Treat preferences as the quality direction for concept
creation and visual critique, not an instruction to clone a reference. If the user approves
a site without describing why, retain the ranking but do not claim its specific traits were
endorsed. Inspect the site, propose the relevant transfer decisions and distinguish inference
from confirmed taste.

For a narrow request, use only relevant existing preferences. If none exist or a reference is
inaccessible, use the repo baseline and the user's current goal; continue authorized work.
If feedback shows a durable preference change, offer a small update to the existing record,
not a full onboarding session. No automatic preference writes or publication.

The user should be able to say `Polish [target]` on a later run. The agent should retrieve the
applicable project-owned preferences instead of making the user restate the same prompt.
