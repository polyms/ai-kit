---
name: how
description: >-
  Explain existing code, architecture and runtime flow to an engineer new to the area. Use for
  "how does this work?", code walkthroughs, current ownership or layering, "đoạn code này chạy
  thế nào?", or code nay chay the nao. Use why for historical rationale, arch for seam design,
  and docs for standalone guides.
---

# How

**Native:** resolve the installed `SKILL.md` to its real source path before resolving relative
kit references.

**Codex / GitHub Copilot:** Apply [client compatibility](../../docs/agents/client-compatibility.md).

**All hosts:** Apply the [portable skill standard](../../docs/agents/portable-skills.md) and the target
project execution profile. Preserve the requested draft/read-only or authorized write scope.

Adapted from [pstack 0.15.51 how](https://github.com/cursor/plugins/tree/main/pstack) by
Lauren Tan (MIT).

Explore the target code read-only using its execution profile. If the scope is ambiguous, state
your interpretation and proceed with the portion you can ground in the code.

1. **Pin the question and source.** Identify the subsystem, question and relevant revision or
   environment. Name any assumption that affects which path runs.
2. **Trace the mechanism.** Start at an actual entry point. Follow state and data across ownership
   boundaries to the observable result. Include useful branches, configuration or failure paths.
   Explore directly, or give a permitted read-only helper the same question and revision. Ask for
   a mental model a senior engineer unfamiliar with the area can use to start working in it.
   The trace is complete when each load-bearing step has a source reference or an explicit gap.
3. **Present the explanation.** Start with what the subsystem does. Walk through one representative
   flow and explain who owns each important state and where to look next. Cite the source near each
   substantive claim. Disclose when exploration proceeded without independent context.

## Next Step

Use /why when the reader also needs the reasons behind an existing design choice.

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
