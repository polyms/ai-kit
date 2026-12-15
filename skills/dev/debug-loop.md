# Debug Loop

Discipline for hard bugs. Skip phases only when explicitly justified.

## Phase 0 — Characterization (when pointer fires)

Before changing production code in an area with **no test capturing current behavior**,
run [characterization.md](characterization.md) until PASS. Then build the red loop for the
**desired** fix (Phase 1). Skip when the seam already has coverage of as-is behavior.

**Completion criterion:** Characterization PASS, or explicit skip recorded.

## Phase 1 — Build a tight loop

**This is the skill.** A tight pass/fail signal that goes red on _this_ bug finds the cause.

Try in order:

1. Failing test at the seam that reaches the bug
2. Curl / HTTP script against dev server
3. CLI with fixture input, diff stdout
4. Project-permitted [browser route](visual-ship.md#evidence-required-for-ui-slices) — DOM, console
   or network assertions in the host browser or matching harness evidence
5. Replay captured trace (HAR, payload, event log)
6. Throwaway harness — minimal subset, one function call
7. Property / fuzz — 1000 random inputs
8. Bisection harness — `git bisect run`
9. Differential — old vs new version, diff outputs
10. HITL script — last resort for human-required clicks

### Tighten

- Faster? (cache setup, skip unrelated init)
- Sharper signal? (assert exact symptom, not "didn't crash")
- Deterministic? (pin time, seed RNG, isolate filesystem)

### Non-deterministic bugs

Raise reproduction rate until debuggable. 50% flake is workable; 1% is not.

### Completion criterion

A check you've already run or observed on a matching build that is:

- [ ] **Red-capable** — drives bug path, asserts user's exact symptom
- [ ] **Deterministic** — same verdict every run
- [ ] **Fast** — seconds, not minutes
- [ ] **Runnable** — uses a permitted route, including explicit human interaction when needed

No red-capable check → no Phase 2. Stop hypothesising.

## Phase 2 — Reproduce + minimise

- [ ] Loop produces the failure the **user** described
- [ ] Reproducible across runs (or high enough rate)
- [ ] Symptom captured for later verification

Shrink repro one cut at a time. Done when every remaining element is load-bearing.

## Phase 3 — Hypothesise

3–5 ranked hypotheses before testing. Each must be falsifiable:

> "If X is the cause, then changing Y will make the bug disappear."

Show list to user before testing.

## Phase 4 — Instrument

One variable at a time. Preference: debugger > targeted logs > never "log everything".

Tag debug logs: `[DEBUG-a4f2]` — cleanup is one grep.

**Perf branch:** measure baseline first, then bisect. Logs are usually wrong for perf.

## Phase 5 — Fix + regression test

Only if a **correct seam** exists — test exercises real bug pattern at call site.

**Root cause, not symptom:** a report names a symptom. Before editing, grep every caller
of the function you touch. Prefer one guard in the shared function over one patch per
caller — fixing only the ticket path leaves sibling callers broken. See
[solution-ladder.md](solution-ladder.md) (bug-fix note).

1. Failing test from minimised repro
2. Fix at the shared root cause when that is the smaller correct diff
3. Pass
4. Re-run original (un-minimised) loop

No correct seam → document the architectural gap.

## Phase 6 — Cleanup

- [ ] Original repro no longer reproduces
- [ ] Regression test passes (or seam gap documented)
- [ ] Run only tests related to changed files per the [ship checklist](SKILL.md#5-ship-checklist).
      Record the exit code or, if selection is unreliable, `NOT_RUN` with the reason and defer to CI.
- [ ] Leave the full suite to CI and report `NOT_RUN (CI)`, including after characterization.
- [ ] All `[DEBUG-...]` removed
- [ ] Hypothesis stated in commit message
