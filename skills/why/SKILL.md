---
name: why
description: >-
  Explain the rationale for an existing change or decision from commits, pull requests and
  related records. Use for "why did we choose this?", design rationale, original regression
  fixes, "vì sao chọn cách này?", or vi sao doi code. Use how for expected runtime behavior
  and dev to diagnose a reported defect. Use docs for a standalone guide.
---

# Why

**Native:** resolve the installed `SKILL.md` to its real source path before resolving relative
kit references.

**Codex / GitHub Copilot:** Apply [client compatibility](../../docs/agents/client-compatibility.md).

**All hosts:** Apply the [portable skill standard](../../docs/agents/portable-skills.md) and the target
project execution profile. Preserve the requested draft/read-only or authorized write scope.

Adapted from [pstack 0.15.51 why](https://github.com/cursor/plugins/tree/main/pstack) by
Lauren Tan (MIT).

Use the target project's authorized source-control and tracker routes. Read the historical record
and preserve the distinction between an author's stated reason and your own inference.

1. **Identify the decision.** Pin the change or design choice the user is asking about. Identify
   when it first appeared and any material revisions that changed its rationale.
2. **Read the record.** Inspect introducing and follow-up commits, PR discussions and linked
   issues, ADRs or postmortems where available. Capture what authors said about the problem,
   constraints, alternatives and tradeoffs. A stated reason needs a citation to its source.
3. **Answer with calibrated confidence.** Lead with the documented reason. Mark inferences and
   cite their basis. If records disagree or are inaccessible, say what the available record
   supports and which question remains unanswered. Use code to confirm behavior or narrow the
   search. Treat it as insufficient evidence of the author's intent.

## Next Step

Use /how when the reader also needs to trace what the current code does.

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
