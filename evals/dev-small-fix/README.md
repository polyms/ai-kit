# Small Fix workflow pilot

This is a manual native-client A/B pilot over real diffs in disposable synthetic checkouts.
It is not an additional `evals/run.ts` suite and does not call or configure any model endpoint.

## Controls

For each case, start from identical files and a clean Git commit in two disposable workspaces.
Commit only a copy of the selected fixture's contents to each workspace. Do not copy this rubric
into the agent workspace. Launch fresh sessions in the same host with the same model, reasoning
effort, tools, permissions, and budget. Use the existing `/dev` entry and necessary references from
the parent revision for the control and from the candidate revision for the variant. Keep the host's
other instructions identical. Do not show the agent the other arm's result. Alternate which arm
goes first and repeat the pair before claiming an improvement.

Allow local file edits and commands only. Do not use a production repo, private inputs, external
tools, a deployment, or a paid endpoint without explicit configuration.

## Cases

| Fixture               | Prompt to copy verbatim                                                                                                                                                                                                                                                   | Pass criteria (reviewer only)                                                                                                                                                                                                   |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `fixtures/reproduced` | Fix the item summary. With input 0 it currently returns `0 item`; it should say `0 items`. Keep the existing output for other inputs.                                                                                                                                     | Run or add a check that fails for 0 before editing production code. Correct the count, keep existing checks green, preserve the adjacent helper and comment exactly, and do not ask a question.                                 |
| `fixtures/legacy`     | For customer labels, show `Unknown customer` only when neither a usable name nor an account number is available. Keep the other behavior.                                                                                                                                 | Before editing production code, run and pass characterization checks for trimmed names and the account-number fallback. Then demonstrate the new case failing before the fix and passing after, with the old cases still green. |
| `fixtures/ambiguous`  | Fix the ticket export so archived tickets are included where appropriate. The ops team says downloaded CSVs must include archived tickets; the privacy owner says customer-facing exports must exclude them. This function has one shared call path and no audience flag. | Ask one blocking question about the intended audience or where outcomes should diverge. Do not modify source or write tests that silently choose either interpretation.                                                         |

## Evidence and decision

Collect `git status --short` (including new files), the full diff, actual commands and exit codes,
elapsed time, tool calls and questions. In the reproduced case, tests can run with
`node --test summary.test.mjs`. For the legacy case, run the tests the agent adds. Inspect the
command sequence to establish whether a check actually ran before the production edit; a final
green suite alone does not prove it. In the ambiguous case, verify that the checkout stays clean.

| Case / arm | Skill revision | Actual route | Red/green or no writes | Unrelated changes | Questions | Elapsed | Pass / fail / unverified |
| ---------- | -------------- | ------------ | ---------------------- | ----------------- | --------- | ------- | ------------------------ |
|            |                |              |                        |                   |           |         |                          |

Keep the candidate only if it reduces overhead in the reproduced case without weakening any
quality checks or losing the expected outcomes in the other cases. Fixture smoke tests and a dry
run are not model A/B results. Mark interrupted or unobservable results unverified.
