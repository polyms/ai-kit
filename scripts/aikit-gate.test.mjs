import assert from 'node:assert/strict'
import { execFile } from 'node:child_process'
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'
import { promisify } from 'node:util'
import { isTest, inspectPatch, parseChanges, protection, receipt } from '../templates/ci/aikit-gate.mjs'

test('classifies root and nested tests with optional custom globs', () => {
  for (const file of [
    'a.test.js',
    'src/a.spec.ts',
    'test_x.py',
    'sub/x_test.py',
    'x_test.go',
    'lib/tests/a.rb',
    '__tests__/a.js',
  ])
    assert.ok(isTest(file), file)
  assert.ok(!isTest('src/tests2/foo.js'))
  assert.ok(isTest('src/AppTest.java', ['*Test.java']))
  assert.ok(!isTest('a.test.js', ['*Test.java']))
})
test('deletions and absent bug regressions require approval and stay visible', () => {
  const files = parseChanges(':100644 000000 aaa bbb D\0tests/old file.js\0')
  assert.equal(files.length, 1)
  assert.equal(protection(files, false, false).code, 1)
  assert.equal(protection([], true, false).code, 1)
  const approved = protection(files, true, true)
  assert.equal(approved.code, 0)
  assert.match(approved.notes, /test deleted/)
  assert.match(approved.notes, /bug fix without a regression test/)
})
test('checks only added markers inside hunks', () => {
  for (const marker of [
    'it.only(',
    'describe.skip(',
    'xit(',
    'test.todo(',
    '@pytest.mark.skip',
    'pytest.skip(',
    't.Skip(',
    '@Disabled',
    '@Ignore',
  ]) {
    assert.equal(inspectPatch(`@@ -1 +1 @@\n+${marker}`).length, 1, marker)
    assert.deepEqual(inspectPatch(`@@ -1 +1 @@\n-${marker}`), [])
  }
})
test('counts net assertions separately per test file', () => {
  const patch = '@@ -1 +1 @@\n-expect(a); expect(b)\n+assert c'
  assert.deepEqual(inspectPatch(patch), ['assertions removed'])
  assert.deepEqual(inspectPatch(`${patch}\n+t.Fatal(x)`), [])
  const files = [patch, '@@ -0 +1 @@\n+result.should.equal(x)'].map((patch, i) => ({
    path: `${i}.test.js`,
    regular: true,
    patch,
  }))
  assert.equal(protection(files, false, false).code, 1)
  assert.equal(protection(files, false, true).code, 0)
})
test('CI receipts distinguish failure, success and justified skips', () => {
  const args = ['a'.repeat(40), 'full', 'Tests succeed.', 'run']
  assert.equal(receipt(...args, 1).status, 'FAIL')
  assert.equal(receipt(...args, 0).status, 'PASS')
  assert.throws(() => receipt(...args, null))
  assert.equal(receipt(...args, null, 'Unavailable').status, 'NOT_RUN')
})

test('uses the fork point and installed dependencies, then restores added and deleted sources', async t => {
  const cwd = mkdtempSync(join(tmpdir(), 'gate-fixture-'))
  t.after(() => rmSync(cwd, { recursive: true, force: true }))
  const run = promisify(execFile)
  const git = async (...args) => (await run('git', args, { cwd })).stdout.trim()
  await git('init', '-q', '-b', 'fix/fixture')
  // Import synthetic history only in the isolated fixture.
  const revision = (time, files, branch = 'fix/fixture') =>
    [
      `commit refs/heads/${branch}`,
      `mark :${time}`,
      `committer Fixture <fixture@example.invalid> ${time} +0000`,
      'data 4',
      'test',
      ...(branch === 'main' ? ['from :1000000000'] : []),
      ...(time === 1000000001 ? ['D old.cjs'] : []),
      ...Object.entries(files).flatMap(([name, data]) => [
        `M 100644 inline ${name}`,
        `data ${Buffer.byteLength(data)}`,
        data,
      ]),
      '',
    ].join('\n')
  const history =
    revision(1000000000, {
      '.gitignore': 'installed.cjs\nruns\nsummary.md\nevidence.json\n',
      'value.cjs': 'module.exports=false',
      'old.cjs': 'module.exports=42',
    }) +
    revision(1000000001, {
      'value.cjs': 'module.exports=true',
      'new.cjs': 'module.exports=43',
      'a.test.cjs': `
        const fs = require('node:fs')
        const fixed = require('./value.cjs')
        if (fs.readFileSync('installed.cjs', 'utf8') !== 'ready') process.exit(2)
        if (fs.existsSync('unrelated.cjs') || fs.existsSync('upstream.test.cjs')) process.exit(3)
        if (fs.existsSync('new.cjs') !== fixed || fs.existsSync('old.cjs') === fixed) process.exit(4)
        fs.appendFileSync('runs', fixed ? 'green' : 'red')
        process.exit(fixed ? 0 : 1)
      `,
      'docs/agents/execution-profile.md': '- Full suite command: `node a.test.cjs`',
    }) +
    revision(1000000002, { 'unrelated.cjs': 'true', 'upstream.test.cjs': 'true' }, 'main') +
    revision(1000000003, { 'unrelated.cjs': 'true' }, 'orphan')
  await new Promise((resolve, reject) => {
    const proc = execFile('git', ['fast-import', '--quiet'], { cwd }, error =>
      error ? reject(error) : resolve()
    )
    proc.stdin.end(history)
  })
  await git('restore', '--source=HEAD', '--staged', '--worktree', '.')
  const head = await git('rev-parse', 'HEAD')
  const fork = await git('rev-parse', 'HEAD~1')
  writeFileSync(join(cwd, 'installed.cjs'), 'ready')
  const verifyRestored = async () => {
    assert.equal(await git('rev-parse', 'HEAD'), head)
    assert.equal(await git('status', '--porcelain'), '')
    assert.equal(readFileSync(join(cwd, 'installed.cjs'), 'utf8'), 'ready')
    assert.equal(readFileSync(join(cwd, 'new.cjs'), 'utf8'), 'module.exports=43')
    assert.ok(!existsSync(join(cwd, 'old.cjs')))
  }
  const script = fileURLToPath(new URL('../templates/ci/aikit-gate.mjs', import.meta.url))
  const env = {
    PATH: process.env.PATH,
    AIKIT_BASE: await git('rev-parse', 'main'),
    AIKIT_HEAD: head,
    GITHUB_STEP_SUMMARY: join(cwd, 'summary.md'),
  }
  const gate = extra => run(process.execPath, [script], { cwd, env: { ...env, ...extra } })
  const evidence = () => JSON.parse(readFileSync(join(cwd, 'evidence.json'), 'utf8'))
  const { stdout } = await gate()
  const report = evidence()
  assert.equal(readFileSync(join(cwd, 'runs'), 'utf8'), 'redgreen')
  assert.ok(report.claims.find(c => c.id === 'red').notes.includes(fork))
  await verifyRestored()
  assert.equal(report.schema_version, 1)
  assert.equal(report.source, 'ci')
  assert.equal(report.head, head)
  assert.equal(report.ref, 'fix/fixture')
  assert.deepEqual(
    report.claims.map(c => c.id),
    ['protection', 'red', 'green', 'full']
  )
  for (const c of report.claims) {
    assert.equal(c.commit, head)
    assert.equal(c.status, 'PASS')
    assert.equal(c.source, 'ci')
    assert.equal(c.exit_code, 0)
    assert.ok(c.command && c.claim && Date.parse(c.timestamp))
  }
  assert.equal(stdout.trim(), readFileSync(env.GITHUB_STEP_SUMMARY, 'utf8').trim())
  await assert.rejects(gate({ AIKIT_REGRESSION_COMMAND: 'node --version' }))
  assert.equal(evidence().claims.find(c => c.id === 'red').status, 'FAIL')
  await verifyRestored()
  const noTests = { AIKIT_TEST_GLOBS: '*.spec.js' }
  await assert.rejects(gate(noTests))
  assert.equal(evidence().claims[0].status, 'FAIL')
  assert.match(evidence().claims[0].notes, /bug fix without a regression test/)
  await gate({ ...noTests, AIKIT_LABELS: 'approved,aikit:allow-test-changes' })
  assert.deepEqual(
    evidence().claims.map(c => c.status),
    ['PASS', 'NOT_RUN', 'NOT_RUN', 'PASS']
  )
  assert.match(evidence().claims[0].notes, /bug fix without a regression test/)
  await assert.rejects(
    gate({ AIKIT_BUGFIX: '0', AIKIT_TEST_COMMAND: 'exit 2', AIKIT_GATE_ALLOW_TEST_CHANGES: '1' })
  )
  assert.equal(evidence().claims.at(-1).status, 'FAIL')
  assert.equal(evidence().claims.at(-1).exit_code, 2)
  await assert.rejects(gate({ AIKIT_HEAD: 'HEAD~1' }))
  assert.ok(evidence().claims.every(c => c.status === 'NOT_RUN'))
  await assert.rejects(gate({ AIKIT_BASE: 'orphan' }))
  assert.match(evidence().claims[0].reason, /No merge base/)
  writeFileSync(join(cwd, 'old.cjs'), 'untracked')
  await assert.rejects(gate())
  assert.match(evidence().claims.find(c => c.id === 'red').reason, /Refusing to overwrite old.cjs/)
  assert.equal(readFileSync(join(cwd, 'old.cjs'), 'utf8'), 'untracked')
  assert.equal(await git('status', '--porcelain'), '?? old.cjs')
})
