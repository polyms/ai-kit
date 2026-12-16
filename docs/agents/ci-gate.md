# CI gate

Run `node scripts/aikit-gate.mjs` from a clean repository root on a disposable Linux runner with
Node 24.2+, Git, a POSIX shell and both commits available. Setup copies the script and provider
template from `templates/ci/`. Install the project's runtime and dependencies before running the gate.
Keep secrets out of commands, logs and evidence. Treat proposed code as untrusted. Use read-only
permissions, protect changes to the gate and pipeline, and restrict approval labels and variables.

## Inputs

| Environment variable            | Meaning                                                                                   |
| ------------------------------- | ----------------------------------------------------------------------------------------- |
| `AIKIT_BASE`                    | Required base ref or SHA                                                                  |
| `AIKIT_HEAD`                    | Expected commit, defaults to HEAD                                                         |
| `AIKIT_REPO`, `AIKIT_BRANCH`    | Repository and source branch, default to checkout directory name and current branch       |
| `AIKIT_TEST_COMMAND`            | Override the full suite command                                                           |
| `AIKIT_REGRESSION_COMMAND`      | Optional narrower command for both regression runs                                        |
| `AIKIT_BUGFIX`                  | Force on with `1` or off with `0`. Otherwise detect `fix/` and `bugfix/` branches         |
| `AIKIT_TEST_GLOBS`              | Comma-separated replacement patterns relative to the root, e.g. `**/*Test.java,*.spec.ts` |
| `AIKIT_GATE_ALLOW_TEST_CHANGES` | Set to `1` for approved test changes                                                      |
| `AIKIT_LABELS`                  | Comma-separated labels including `aikit:allow-test-changes` for approval                  |
| `AIKIT_OUTPUT`                  | Artifact file, defaults to `evidence.json`                                                |

The default command comes from this line in `docs/agents/execution-profile.md`, for example

```markdown
- Full suite command: `make test`
```

## Checks and results

The gate compares the Git merge base of `AIKIT_BASE` and head against head. This excludes unrelated
changes on the target branch. The gate stops if the histories have no common ancestor available.
It recognizes `*.test.*`, `*.spec.*`, `test_*.py`,
`*_test.py`, `*_test.go` and files under `tests/` or `__tests__/` at any depth. Test deletion
(including a rename), added skip or focus markers, and net assertion loss per file fail protection.
These are textual heuristics. Review flagged comments, fixtures and framework-specific assertions.

Bug fixes require a new or changed test. Use a disposable runner with exclusive access to the checkout.
For red, the gate temporarily restores changed non-test paths in the index and checkout to their
merge-base versions. It keeps head tests and installed dependencies in place and refuses to overwrite
untracked or ignored files. It restores the paths to head even on failure and verifies HEAD and
tracked cleanliness before green. The red receipt identifies the merge base.

Expect exit 1 for assertion failure and zero on head. Use another code for setup errors.
Inspect the red log because unrelated failures can return 1 too. One head run covers both green
and full suite claims when the commands match.
Approval records protection findings as notes and permits missing tests. It cannot waive an executed
red or green failure or the full suite on head. Rerun after label changes.

The [evidence schema](evidence-schema.md) applies. The red receipt measures the expected-failure
check. Protection measures the policy applied to the recorded diff. CI reports `PASS` on success,
`FAIL` on failure and `NOT_RUN` with reasons for skipped checks. Missing prerequisites or failed
checks exit nonzero. Always upload the artifact and require a successful job on the exact head.
The script prints Markdown and appends to `GITHUB_STEP_SUMMARY` when set.

## Provider setup

- GitHub Actions uses `.github/workflows/aikit-gate.yml`. An admin must require the
  `aikit-gate` status check in branch protection or rulesets.
- GitLab uses a merge request pipeline with a `test` stage. Merge this entry into the existing
  `.gitlab-ci.yml` include list. An admin must enable **Pipelines must succeed**.

```yaml
include:
  - local: '/aikit-gate.gitlab-ci.yml'
```

Other providers can supply the same variables and archive the same file. Setup cannot change
repository enforcement settings. A later integration could post the summary to a tracker ticket
or test run with separate authorization.
