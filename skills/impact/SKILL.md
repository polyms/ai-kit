---
name: impact
description: >-
  Assess a code change's impact on downstream behavior and verify its main safety assumption. Use for
  "what could this break?", blast radius, "thay đổi này có thể làm hỏng gì?", phạm vi ảnh hưởng,
  or pham vi anh huong. Use code-review for Standards, Spec and Simplify review.
---

# Impact

**Native:** resolve the installed `SKILL.md` to its real source path before resolving relative
kit references.

**Codex / GitHub Copilot:** Apply [client compatibility](../../docs/agents/client-compatibility.md).

**All hosts:** Apply the [portable skill standard](../../docs/agents/portable-skills.md) and the target
project execution profile. Preserve the requested draft/read-only or authorized write scope.

Adapted from [pstack 0.15.51 blast-radius](https://github.com/cursor/plugins/tree/main/pstack) by
Lauren Tan (MIT).

Use the target project's execution profile for read access and approved test environments. Keep
the review read-only by default. Run approved checks without modifying tracked files or shared data.
Publication, commits, fixes and merge require separate authority.

## Workflow

1. **Pin the change.** Read the diff, relevant commits and PR, and the changed contracts.
   Record the base, head and what now happens differently. Flag missing or truncated evidence.
2. **State one safety fact.** Identify the condition that would clear the highest-impact downstream
   risk. Phrase it so a concrete observation could disprove it. For example, "The cleanup only
   removes expired entries."
3. **Trace indirect consumers.** Follow serialized data, schemas, flags, fallback paths, timing and
   teardown, cross-language readers and downstream components. Check the pinned dependency source and
   local patches when semantics matter. For wide changes, ask independent reviewers the same focused
   question in parallel when permitted. Otherwise make a second pass focused on failure paths, then
   disclose reduced isolation. Each reported risk has a reachable path, evidence and an impact.
4. **Test the fact.** Prefer the smallest approved regression check that exercises the real code at
   the pinned revision. Use an existing test, a disposable check or a safe running-app flow in an
   authorized environment. For security-sensitive findings, use defensive assertions and static
   evidence without constructing exploits. Record what ran and what it observed. If execution is
   unavailable or the check fails to establish the fact, report it as **unproven**.

## Evidence ladder

Report the strongest level reached for each load-bearing claim.

1. Assertion without evidence.
2. Exact source reference, including the dependency revision when relevant.
3. A traced failure path that shows whether it can reach the changed behavior.
4. A test or script that runs the actual code and detects a false claim.
5. The relevant behavior observed in the running app.

## Hand back

- **What it does.** Describe the behavior change and the indirect consumers that matter.
- **The one safety fact.** Give the fact, evidence level and observed result, or mark it **unproven**.
- **Risks.** For each, cite the path and line, trigger, likelihood, impact and cheapest check.
- **Cleared.** Name the cases checked and the evidence that cleared them.
- **Before you merge.** Give the smallest remaining authorized verification step and any safe check
  already created. Keep private evidence out of any public draft.

Use `copyedit` when the user asks for a separate edit of the written report.

## Next Step

Use /qa when a remaining downstream risk needs functional verification.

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
