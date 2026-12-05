---
name: copyedit
description: >-
  Refine existing prose for natural wording, clarity and flow while preserving meaning and tone.
  Use for "make this sound polished", "expand this paragraph for clarity", "unslop this text",
  "viết đầy đủ hơn cho rõ ý", or chinh cau chu cho chi chu. Use polish for visuals and comms
  for a new message.
---

# Copyedit

**Native:** resolve the installed `SKILL.md` to its real source path before resolving relative
kit references.

**Codex / GitHub Copilot:** Apply [client compatibility](../../docs/agents/client-compatibility.md).

**All hosts:** Apply the [portable skill standard](../../docs/agents/portable-skills.md) and the target
project execution profile. Preserve the requested draft/read-only or authorized write scope.

Adapted from [pstack 0.15.51 unslop](https://github.com/cursor/plugins/tree/main/pstack) by
Lauren Tan (MIT).

Identify the existing text to edit. Page copy, a README paragraph and a draft email qualify.
For a request like "unslop the landing page" that leaves the target ambiguous, clarify whether
the user means wording, visuals or both. Use docs for writing a new guide or verifying and
updating factual documentation.

1. **Scan.** Read the supplied prose for unclear references, abrupt transitions and formulaic
   phrasing. Use the rule IDs where they apply. Treat the intended reader, tone, format, citations,
   exact quotes, technical names and evidence-bearing qualifications as constraints.
2. **Revise.** Improve wording, flow and sentence structure in the user's language. Expand terse
   wording when it helps the reader follow an idea already in the draft. Spell out a reference or
   condition when its meaning is clear from the source, and add transitions when the relationship
   is already established. If the source is ambiguous, preserve the ambiguity or flag what needs
   confirmation before making the wording more specific.
3. **Check.** Compare the revision with the source. Keep the original claims, commitments, tone and
   uncertainty, and check that every new detail follows from the supplied material. Return the
   revised prose. Include rule IDs if the user asks for an audit.

For example, "Export ready Thursday. We'll send after QA sign-off." can become "The export will be
ready on Thursday. We'll send it once QA has signed off."

## Rule catalog

Rule numbers are stable IDs. Leave a gap when removing a rule.

- **3.** Cut trailing "-ing" phrases that add no fact, such as "highlighting" or "ensuring."
- **5.** Name the source of a claim or remove vague attribution such as "experts believe."
- **7.** Replace stock words such as "additionally," "crucial," "delve," "enhance," "foster,"
  "landscape," "pivotal," "showcase," "testament," "underscore" and "vibrant" with specific wording
  when they serve as filler.
- **8.** Prefer "is" or "has" to "serves as," "stands as," "boasts" or "features" where equivalent.
- **9.** Remove "not just X, but Y" constructions. State the point directly.
- **10.** Let the material determine the number of items. Avoid forced groups of three.
- **11.** Use one name per concept and repeat it consistently.
- **12.** Use "from X to Y" when the endpoints belong to an actual range.
- **13.** Use a period or comma instead of a dash used as a sentence break. Avoid substituting parentheses.
- **14.** Reserve explanatory colons for introducing lists or examples. Split connected sentences.
- **15.** Bold sparingly. Proper nouns and acronyms rarely need emphasis.
- **16.** Remove bold labels that restate the sentence after a colon. Keep a lead sentence when it
  adds detail.
- **17.** Write headings in sentence case.
- **18.** Remove decorative emoji.
- **19.** Use straight quotes where the language and destination permit. Preserve exact quotations.
- **20.** Cut chatbot stock phrases such as "I hope this helps."
- **22.** Start with the answer. Cut praise and automatic agreement openers.
- **23.** Remove filler. Use "to" in place of "in order to" and cut "it is important to note that."
- **24.** Use one hedge per claim, such as "may." Preserve uncertainty that carries evidence.
- **25.** Cut generic endings. Finish on a concrete fact or plan when one is needed.
- **26.** Replace abstract metaphor nouns such as "substrate," "wedge," "vector," "nexus," "primitive,"
  "harness," "surface," "scaffolding," "paradigm," "ratchet," "north star" or "flywheel" when a literal
  term is clearer. Keep established technical uses.
- **27.** Name the mechanism, observation or number. Cut sentences that could fit any project unchanged.
- **28.** Give each sentence one idea. Split sentences that make the reader backtrack.
- **29.** Prefer active voice. Name the actor when known and relevant.
- **30.** Replace vague adverbs with a stronger verb or a supported number.
- **31.** Choose the plain word, such as "use" in place of "utilize" or "leverage."
- **32.** Use literal wording in place of metaphors, aphorisms and personified code.
- **33.** Write complete sentences with articles and verbs where appropriate. Spell out arrows and
  abbreviations in prose where needed for clarity.

<!--
MIT License

Copyright (c) 2026 Lauren Tan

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
-->
