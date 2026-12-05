---
name: teach
description: >-
  Teach an existing change or subsystem in conversation by combining current behavior and recorded
  rationale. Use for "teach me this change step by step", "dạy mình từng bước", or
  day minh tung buoc. Use how for one mechanism, why for a historical choice and docs for a
  standalone guide.
---

# Teach

**Native:** resolve the installed `SKILL.md` to its real source path before resolving relative
kit references.

**Codex / GitHub Copilot:** Apply [client compatibility](../../docs/agents/client-compatibility.md).

**All hosts:** Apply the [portable skill standard](../../docs/agents/portable-skills.md) and the target
project execution profile. Preserve the requested draft/read-only or authorized write scope.

Adapted from [pstack 0.15.51 teach](https://github.com/cursor/plugins/tree/main/pstack) by
Lauren Tan (MIT).

Help the reader build a mental model at their pace. Keep exploration read-only.

1. **Choose the learning outcome.** Infer from the question what the reader will do next, such as
   reviewing a change, debugging it or joining the project. Identify the few ideas they need and
   reuse what they already know.
2. **Gather the evidence.** Invoke `how` for the mechanism and `why` for rationale. Use both in
   parallel when both matter and the host permits it. For a focused question, use only the relevant
   skill. Combine their findings without repeating discovery. Keep source references, confidence
   language and gaps from `why` intact.
3. **Give the smallest complete answer.** Define the concept in ordinary language, then connect it to
   this project. Walk through a concrete case when it helps. Advance one idea at a time, without
   printing framing labels or quizzing the reader. Stop once the current question is answered.
4. **Build visuals incrementally when they help.** Use Mermaid for flows. Introduce a relationship
   and redraw it with one additional part at a time. For spatial ideas, an approved image tool may
   help. If that tool is unavailable when a visual would help, say so briefly and use Mermaid or a
   short verbal walkthrough. Each diagram should answer the question at that step.
5. **Edit for spoken clarity.** Remove filler and needless variation in names. Use short sentences
   and concrete mechanisms. Preserve technical terms and evidence-bearing qualifications. Use
   `copyedit` for a distinct requested prose revision. Deliver the explanation itself.

Follow the reader's lead for more depth. For an asynchronous handoff, deliver a self-contained
answer at the requested depth.

## Next Step

Use /docs when the explanation needs to become a standalone guide.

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
