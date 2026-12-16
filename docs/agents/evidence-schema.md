# Verification evidence

Keep `.aikit/evidence.json` local to the consuming repository. Verify it is ignored and untracked
before writing. Never commit or upload it. Use secret-free commands. After each change, refresh the
file and summarize it in the PR/MR description with **Claim**, **Status** and **Command** columns.
Draft the table when publication is unauthorized. CI independently produces an `evidence.json`
pipeline artifact with `source` set to `ci`. Only this artifact can establish a pass.
See the [CI gate](ci-gate.md) for execution, approval and artifact handling.

## Version 1

- Require `schema_version` (integer 1), `source` (`local` or `ci`), `repo` (repository identifier),
  `ref` (Git ref), `head` (full commit SHA), `generated_at` (ISO-8601 UTC) and `claims` (array).
- For uncommitted work set `head` to `working-tree snapshot` and include a `snapshot` object with
  `base_sha` (full HEAD SHA) and `diff_hash` (SHA-256 hex). Hash the binary diff against the base
  including staged and unstaged changes, then sorted untracked input paths and contents with length
  prefixes. Exclude ignored files. Recompute after edits.
- Each claim requires a unique string `id`, a human sentence `claim`, `status`, exact `command`
  (null only if no command was selected), integer `exit_code` (null if unavailable),
  `timestamp` (ISO-8601 UTC), matching `source` and exactly one of `commit` (full SHA) or
  `snapshot` as above. Optional strings include `reason`, `notes` and `artifact` (relative path).

## Status rules

Compare the file and each claim against the current repository and revision before using results.

- `STALE` takes precedence for a different commit or snapshot. Preserve the original receipt.
  A commit alone cannot verify uncommitted edits.
- `NOT_RUN` means no execution. Require a reason and null exit code, including when related tests
  cannot be determined reliably. Display full-suite deferral as `NOT_RUN (CI)`.
- `FAIL` means the command ran and failed.
- `UNVERIFIED` covers local success and inconclusive results. Local evidence never grants `PASS`.
- `PASS` requires successful execution with exit zero from CI on the exact current head SHA.
  Reviewers may cite that result but never upgrade a claim.

## Local example

```json
{
  "schema_version": 1,
  "source": "local",
  "repo": "sample",
  "ref": "refs/heads/change",
  "head": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
  "generated_at": "2026-01-01T10:00:00Z",
  "claims": [
    {
      "id": "related",
      "claim": "Related tests succeeded.",
      "status": "UNVERIFIED",
      "command": "vitest related src/app.ts --run",
      "exit_code": 0,
      "commit": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
      "timestamp": "2026-01-01T10:00:00Z",
      "source": "local"
    },
    {
      "id": "suite",
      "claim": "The full suite is deferred.",
      "status": "NOT_RUN",
      "command": "vitest run",
      "exit_code": null,
      "commit": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
      "timestamp": "2026-01-01T10:00:00Z",
      "source": "local",
      "reason": "Full suite deferred to CI"
    },
    {
      "id": "lint",
      "claim": "Lint succeeded.",
      "status": "UNVERIFIED",
      "command": "eslint src/app.ts",
      "exit_code": 0,
      "commit": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
      "timestamp": "2026-01-01T10:00:00Z",
      "source": "local"
    },
    {
      "id": "old",
      "claim": "An earlier check succeeded.",
      "status": "STALE",
      "command": "eslint src/old.ts",
      "exit_code": 0,
      "commit": "bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb",
      "timestamp": "2025-12-31T10:00:00Z",
      "source": "local"
    }
  ]
}
```
