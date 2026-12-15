import { execFile, spawn } from 'node:child_process'
import { appendFileSync, existsSync, mkdirSync, lstatSync, readFileSync, writeFileSync } from 'node:fs'
import { basename, dirname, posix } from 'node:path'
import { promisify } from 'node:util'

const run = promisify(execFile)
const git = async (...args) => (await run('git', args, { maxBuffer: 64 * 1024 * 1024 })).stdout
const defaults = [
  '**/*.test.*',
  '**/*.spec.*',
  '**/test_*.py',
  '**/*_test.py',
  '**/*_test.go',
  '**/tests/**',
  '**/__tests__/**',
]

export function isTest(path, patterns = defaults) {
  return patterns.some(pattern => posix.matchesGlob(path, pattern.includes('/') ? pattern : `**/${pattern}`))
}

// --no-renames treats moving a test out of coverage as a deletion.
function changedFiles(raw) {
  const fields = raw.split('\0')
  const files = []
  for (let i = 0; i < fields.length - 1; i += 2) {
    const path = fields[i + 1]
    const [, mode, , , status] = fields[i].split(' ')
    files.push({ path, deleted: status === 'D', regular: mode.startsWith('100') })
  }
  return files
}

export function parseChanges(raw, patterns) {
  return changedFiles(raw).filter(file => isTest(file.path, patterns))
}

const marker =
  /\.\s*(?:only|skip|todo)\b|\b(?:xit|xtest|xdescribe|fit|fdescribe)\s*\(|@pytest\.mark\.skip(?:if)?\b|\bt\.Skip(?:f|Now)?\s*\(|@(?:Disabled|Ignore)\b/
const assertion =
  /\b(?:expect(?:Exception)?\s*\(|assert(?:[A-Z_]\w*)?\b|should\b|t\.(?:Error|Fatal|Fail)(?:f|Now)?\s*\()/g

export function inspectPatch(patch) {
  let inHunk = false,
    delta = 0,
    skipped = false
  for (const line of patch.split('\n')) {
    if (line.startsWith('@@ ')) inHunk = true
    if (!inHunk || !['+', '-'].includes(line[0])) continue
    const added = line[0] === '+'
    if (added && marker.test(line)) skipped = true
    delta += (added ? 1 : -1) * (line.match(assertion)?.length ?? 0)
  }
  const issues = []
  if (skipped) issues.push('skip/only marker added')
  if (delta < 0) issues.push('assertions removed')
  return issues
}

export function protection(files, bug, allow) {
  const findings = files.flatMap(file => {
    const issues = file.deleted
      ? ['test deleted']
      : !file.regular
        ? ['non-regular test']
        : inspectPatch(file.patch)
    return issues.map(issue => `${file.path} — ${issue}`)
  })
  if (bug && !files.some(f => f.regular && !f.deleted)) findings.push('bug fix without a regression test')
  return {
    code: findings.length && !allow ? 1 : 0,
    notes: [allow ? 'Test changes approved' : '', ...findings].filter(Boolean).join('\n'),
  }
}

export function receipt(commit, id, claim, command, code, detail = '') {
  const skipped = code === null
  if (skipped && !detail) throw new Error('Missing skip reason')
  return {
    id,
    claim,
    source: 'ci',
    commit,
    timestamp: new Date().toISOString(),
    command,
    exit_code: code,
    status: skipped ? 'NOT_RUN' : code === 0 ? 'PASS' : 'FAIL',
    ...(skipped ? { reason: detail } : detail ? { notes: detail } : {}),
  }
}

function execute(command) {
  return new Promise((resolve, reject) => {
    const child = spawn(command, { shell: true, stdio: 'inherit' })
    child.once('error', reject)
    child.once('exit', (code, signal) =>
      signal ? reject(new Error(`Interrupted by ${signal}`)) : resolve(code)
    )
  })
}

async function redCheck(base, head, sources, command, verifyHead) {
  // A path deleted by the PR may now contain an ignored dependency or an untracked file.
  for (const { path, deleted } of sources) {
    if (!deleted) continue
    for (let parent = dirname(path); parent !== '.'; parent = dirname(parent)) {
      const entry = lstatSync(parent, { throwIfNoEntry: false })
      if (entry && !entry.isDirectory()) throw new Error(`Cannot safely restore ${path}`)
    }
    if (lstatSync(path, { throwIfNoEntry: false })) throw new Error(`Refusing to overwrite ${path}`)
  }
  // Updating the index too lets Git remove paths absent from either revision on the return trip.
  const restore = revision =>
    sources.length &&
    git(
      '--literal-pathspecs',
      'restore',
      '--staged',
      '--worktree',
      `--source=${revision}`,
      '--',
      ...sources.map(file => file.path)
    )
  try {
    await restore(base)
    return await execute(command)
  } finally {
    await restore(head)
    await verifyHead()
  }
}

function profileCommand() {
  const file = 'docs/agents/execution-profile.md'
  if (!existsSync(file)) return null
  const value = readFileSync(file, 'utf8')
    .match(/^- Full suite command: `([^`\r\n]+)`\s*$/m)?.[1]
    ?.trim()
  return value === 'Unknown' ? null : value
}

function publish(env, head, branch, claims) {
  const output = env.AIKIT_OUTPUT || 'evidence.json'
  const evidence = {
    schema_version: 1,
    source: 'ci',
    repo: env.AIKIT_REPO || basename(process.cwd()),
    ref: branch || 'HEAD',
    head,
    generated_at: new Date().toISOString(),
    claims,
  }
  mkdirSync(dirname(output), { recursive: true })
  writeFileSync(output, `${JSON.stringify(evidence, null, 2)}\n`)
  const summary = `${[
    `### AI Kit gate — ${head.slice(0, 12)}`,
    '',
    '| Claim | Status | Details |',
    '| --- | --- | --- |',
    ...claims.map(c => {
      const detail = (c.notes || c.reason || '').replace(/[|<>\r\n[\]]/g, ' ').slice(0, 300)
      return `| ${c.id} | ${c.status} | ${detail} |`
    }),
  ].join('\n')}\n`
  writeFileSync(1, summary)
  if (env.GITHUB_STEP_SUMMARY) appendFileSync(env.GITHUB_STEP_SUMMARY, summary)
}

async function main(env) {
  const resolveCommit = async ref =>
    (await git('rev-parse', '--verify', '--end-of-options', `${ref}^{commit}`)).trim()
  const head = await resolveCommit(env.AIKIT_HEAD || 'HEAD')
  const branch = env.AIKIT_BRANCH || (await git('branch', '--show-current')).trim()
  const bug =
    env.AIKIT_BUGFIX === undefined
      ? /^(?:refs\/heads\/)?(?:bugfix|fix)\//i.test(branch)
      : env.AIKIT_BUGFIX === '1'
  const names = {
    protection: 'Test protection policy holds.',
    red: 'Regression tests fail on the base.',
    green: 'Regression tests succeed on the head.',
    full: 'The full suite succeeds on the head.',
  }
  const claims = []
  const record = (id, cmd, code, detail) => claims.push(receipt(head, id, names[id], cmd, code, detail))
  const verifyHead = async () => {
    if (
      (await resolveCommit('HEAD')) !== head ||
      (await git('status', '--porcelain', '--untracked-files=no')).trim()
    )
      throw new Error(`Expected a clean checkout of ${head}`)
  }
  try {
    await verifyHead()
    if (!env.AIKIT_BASE) throw new Error('AIKIT_BASE is required')
    const tip = await resolveCommit(env.AIKIT_BASE)
    const base = (
      await git('merge-base', tip, head).catch(() => {
        throw new Error(`No merge base for ${tip} and ${head}. Fetch both histories before running the gate.`)
      })
    ).trim()
    const args = [process.argv[1], '--protection', base, head, bug ? '1' : '0']
    const command = [process.execPath, ...args].map(arg => `'${arg.replaceAll("'", "'\\''")}'`).join(' ')
    const result = await run(process.execPath, args).catch(error => {
      if (error.code !== 1 || !error.stdout) throw error
      return error
    })
    const { hasTests, sources, notes } = JSON.parse(result.stdout)
    record('protection', command, result.code ?? 0, notes)
    const full = env.AIKIT_TEST_COMMAND?.trim() || profileCommand()
    if (!full) throw new Error('Configure a full suite command')
    const regression = env.AIKIT_REGRESSION_COMMAND?.trim() || full
    if (bug && hasTests) {
      // Swap 0 and 1 so the receipt measures the expected failure. Preserve other errors.
      const expected = `(\n${regression}\n)\ncode=$?; case "$code" in 1) exit 0;; 0) exit 1;; *) exit "$code";; esac`
      const red = await redCheck(base, head, sources, expected, verifyHead)
      const raw = red === 0 ? 1 : red === 1 ? 0 : red
      record(
        'red',
        expected,
        red,
        `Merge base ${base} with head tests. Expected test exit 1, observed ${raw}.`
      )
      const green = await execute(regression)
      await verifyHead()
      record('green', regression, green)
      if (regression === full) record('full', full, green, 'Same head run as green.')
    } else {
      const reason = bug ? 'No changed regression tests' : 'Not a bug fix'
      record('red', regression, null, `${reason}. Merge base ${base}.`)
      record('green', regression, null, reason)
    }
    if (!claims.some(c => c.id === 'full')) {
      const suite = await execute(full)
      await verifyHead()
      record('full', full, suite)
    }
  } catch (error) {
    process.exitCode = 1
    console.error(error.message)
    for (const id of Object.keys(names))
      if (!claims.some(c => c.id === id)) record(id, null, null, error.message)
  }
  publish(env, head, branch, claims)
  if (claims.some(c => c.status === 'FAIL')) process.exitCode = 1
}

async function checkProtection(env, base, head, bug) {
  const allow =
    env.AIKIT_GATE_ALLOW_TEST_CHANGES === '1' ||
    env.AIKIT_LABELS?.split(',').includes('aikit:allow-test-changes')
  const patterns = env.AIKIT_TEST_GLOBS?.split(',')
    .map(p => p.trim())
    .filter(Boolean)
  if (patterns?.length === 0) throw new Error('Empty test patterns')
  const diff = ['diff', '--raw', '--no-abbrev', '--no-renames', '-z', base, head, '--']
  const raw = await git(...diff)
  const files = parseChanges(raw, patterns)
  for (const file of files) {
    if (file.regular)
      file.patch = await git(
        '--literal-pathspecs',
        'diff',
        '--no-ext-diff',
        '--no-textconv',
        '--no-renames',
        '--text',
        '-U0',
        base,
        head,
        '--',
        file.path
      )
  }
  const policy = protection(files, bug, allow)
  const hasTests = files.some(f => f.regular && !f.deleted)
  const sources = bug && hasTests ? changedFiles(raw).filter(f => !isTest(f.path, patterns)) : []
  writeFileSync(1, JSON.stringify({ hasTests, sources, notes: policy.notes }))
  process.exitCode = policy.code
}

if (import.meta.main === undefined) throw new Error('Use Node 24.2 or later')
if (import.meta.main) {
  if (process.argv[2] === '--protection')
    await checkProtection(process.env, process.argv[3], process.argv[4], process.argv[5] === '1')
  else await main(process.env)
}
