import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import {
  copyFileSync,
  existsSync,
  lstatSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  readlinkSync,
  realpathSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'
import { parse } from 'yaml'

const repo = realpathSync(resolve(dirname(fileURLToPath(import.meta.url)), '..'))

test('checkout includes the compatibility guide and production MCP configurations advertised by the site', () => {
  assert.ok(existsSync(join(repo, 'docs/agents/client-compatibility.md')))
  const codex = readFileSync(join(repo, '.codex/config.toml'), 'utf8')
  assert.match(codex, /\[mcp_servers\.aikit\]/)
  assert.match(codex, /url\s*=\s*"https:\/\/ai-kit\.polyms\.dev\/mcp"/)
  const vscode = JSON.parse(readFileSync(join(repo, '.vscode/mcp.json'), 'utf8'))
  assert.equal(vscode.servers.aikit.type, 'http')
  assert.equal(vscode.servers.aikit.url, 'https://ai-kit.polyms.dev/mcp')
})

function fixture(t) {
  const home = mkdtempSync(join(tmpdir(), 'ai-kit-codex-'))
  t.after(() => rmSync(home, { recursive: true, force: true }))
  const codexHome = join(home, 'custom-codex')
  const run = (target = 'codex') =>
    spawnSync('bash', [join(repo, 'bootstrap.sh'), target], {
      cwd: tmpdir(),
      encoding: 'utf8',
      env: { ...process.env, HOME: home, CODEX_HOME: codexHome },
    })
  return { home, codexHome, run }
}

test('Codex target installs every skill and role, honors CODEX_HOME, and is idempotent', t => {
  const { home, codexHome, run } = fixture(t)
  let result = run()
  assert.equal(result.status, 0, result.stderr)
  const names = readdirSync(join(repo, 'skills')).filter(name =>
    existsSync(join(repo, 'skills', name, 'SKILL.md'))
  )
  for (const name of names) {
    assert.equal(readlinkSync(join(home, '.agents/skills', name)), join(repo, 'skills', name))
  }
  const roles = readdirSync(join(repo, 'agents')).filter(name => name.endsWith('.md'))
  assert.equal(readdirSync(join(codexHome, 'agents')).length, roles.length)
  for (const file of roles) {
    const toml = readFileSync(join(codexHome, 'agents', file.replace(/\.md$/, '.toml')), 'utf8')
    assert.ok(toml.includes(JSON.stringify(join(repo, 'agents', file)).slice(1, -1)))
    assert.ok(toml.includes('developer_instructions = '))
  }
  assert.equal(existsSync(join(home, '.cursor')), false)
  assert.equal(existsSync(join(home, '.claude')), false)
  result = run()
  assert.equal(result.status, 0, result.stderr)
  assert.equal(result.stdout.includes('Backup:'), false)
  assert.equal(result.stdout.includes('Installed:'), false)
})

test('installed polish permits implicit selection and resolves shared references outside the target project', t => {
  const { home, run } = fixture(t)
  const result = run()
  assert.equal(result.status, 0, result.stderr)
  const entry = join(home, '.agents/skills/polish/SKILL.md')
  const realEntry = realpathSync(entry)
  assert.equal(realEntry, realpathSync(join(repo, 'skills/polish/SKILL.md')))
  const body = readFileSync(entry, 'utf8')
  const header = parse(body.match(/^---\n([\s\S]*?)\n---/)[1])
  assert.notEqual(header['disable-model-invocation'], true)
  assert.equal(
    parse(readFileSync(join(dirname(realEntry), 'agents/openai.yaml'), 'utf8')).policy.allow_implicit_invocation,
    true
  )
  for (const path of ['portable-skills.md', 'client-compatibility.md', 'review-fix-protocol.md']) {
    const relative = '../../docs/agents/' + path
    assert.ok(body.includes(relative), path)
    assert.ok(readFileSync(resolve(dirname(realEntry), relative), 'utf8').length > 0, path)
  }
  assert.match(body, /imperative request to polish an existing screen asks for implementation/)
  assert.match(body, /proposal-only, draft-only and no-edit instructions win/)
  assert.match(body, /visual-craft\.md/)
  assert.match(body, /continue safe, evidence-supported source work/)
  assert.match(body, /API contracts, permissions, analytics, meaningful copy, legal\s+content/)
  assert.match(body, /before the affected edits; continue independent authorized work/)
  assert.match(body, /systemic redesign the working\s+hypothesis/)
  assert.match(body, /two materially different visual directions/)
  assert.match(body, /use the first authorized implementation as the visual candidate/)
  assert.match(body, /Text-only alternatives are not rendered candidates/)
  assert.match(body, /Design critique is not a permission gate/)
  assert.match(body, /If both concepts fail, pivot/)
  assert.match(body, /Reserve capacity for an initial implementation/)
  assert.match(body, /disclose the lack of independence/)
  assert.match(body, /Check shared consumers before changing/)
  assert.match(body, /Compare matched before\/after/)
  assert.match(body, /If the concept\s+itself fails, return to Design/)
  assert.match(body, /at most three fix batches/)
  assert.match(body, /Missing evidence blocks affected readiness/)
  const craft = readFileSync(join(dirname(realEntry), 'visual-craft.md'), 'utf8')
  assert.match(craft, /Establish the repo design baseline/)
  assert.match(craft, /Recompose by primary task/)
  assert.match(craft, /Color: design a palette/)
  assert.match(craft, /Typography and rhythm/)
  assert.match(craft, /Article \/ documentation/)
  assert.match(craft, /representative repo references/)
  assert.match(craft, /passing test is not a visual craft receipt/)
  assert.match(body, /art-direction\.md/)
  assert.match(body, /not a new execution blocker/)
  const art = readFileSync(join(dirname(realEntry), 'art-direction.md'), 'utf8')
  assert.match(art, /Observed reference relationship/)
  assert.match(art, /do not assert visual traits from a search snippet/)
  assert.match(art, /Missing external inspiration alone is not a readiness/)
  assert.match(body, /prompt-recipes\.md/)
  assert.match(body, /A short prompt remains valid/)
  assert.match(body, /No existing screen, UI edit, mockup or render verification is required/)
  assert.match(body, /Inline critique can accept a result/)
  assert.match(craft, /independent reviewer alone do not block execution or acceptance/)
  const recipes = readFileSync(join(dirname(realEntry), 'prompt-recipes.md'), 'utf8')
  for (const name of ['Basic', 'Strong art direction', 'Full design push']) {
    assert.ok(recipes.includes('## ' + name), name)
  }
  assert.match(recipes, /not different skills or execution modes/)
  assert.match(body, /visual-preferences\.md/)
  const preferences = readFileSync(join(dirname(realEntry), 'visual-preferences.md'), 'utf8')
  assert.match(preferences, /Only persist confirmed preferences/)
  assert.match(preferences, /Do not require a completed/)
  assert.match(preferences, /Never search for or connect a separate memory/)
  assert.match(preferences, /relative to the owning app root, then the repository root/)
  assert.match(preferences, /written records and pointers/)
  assert.match(readFileSync(join(repo, 'skills/dev/SKILL.md'), 'utf8'), /visual-only refinement.*\x60polish\x60/)
  assert.match(readFileSync(join(repo, 'agents/designer.md'), 'utf8'), /belongs to \x60polish\x60/)
})

test('installation preserves existing skill folders, role files, broken links, and previous backups', t => {
  const { home, codexHome, run } = fixture(t)
  const skills = join(home, '.agents/skills')
  mkdirSync(join(skills, 'dev'), { recursive: true })
  writeFileSync(join(skills, 'dev', 'personal.md'), 'keep')
  const backups = join(home, '.agents/ai-kit-backups/skills')
  mkdirSync(join(backups, 'dev.bak'), { recursive: true })
  symlinkSync('/missing/old-skill', join(skills, 'reqs'))
  mkdirSync(join(codexHome, 'agents'), { recursive: true })
  writeFileSync(join(codexHome, 'agents/pm.toml'), 'personal role')
  writeFileSync(join(skills, 'unrelated'), 'keep too')
  const result = run()
  assert.equal(result.status, 0, result.stderr)
  assert.equal(readFileSync(join(backups, 'dev.bak.1/personal.md'), 'utf8'), 'keep')
  assert.ok(lstatSync(join(backups, 'reqs.bak')).isSymbolicLink())
  assert.equal(readFileSync(join(codexHome, 'ai-kit-backups/agents/pm.toml.bak'), 'utf8'), 'personal role')
  assert.equal(
    readdirSync(skills).some(name => name.includes('.bak')),
    false
  )
  assert.equal(readFileSync(join(skills, 'unrelated'), 'utf8'), 'keep too')
})

test('unknown bootstrap targets fail before creating configuration', t => {
  const { home, run } = fixture(t)
  const result = run('unknown')
  assert.notEqual(result.status, 0)
  assert.match(result.stderr, /Usage:/)
  assert.deepEqual(readdirSync(home), [])
})

test('all target also preserves Cursor and Claude installation paths', t => {
  const { home, run } = fixture(t)
  const result = run('all')
  assert.equal(result.status, 0, result.stderr)
  assert.equal(readlinkSync(join(home, '.cursor/skills/dev')), join(repo, 'skills/dev'))
  assert.equal(readlinkSync(join(home, '.cursor/agents/pm.md')), join(repo, 'agents/pm.md'))
  assert.equal(readlinkSync(join(home, '.claude/skills/dev')), join(repo, 'skills/dev'))
  assert.equal(readlinkSync(join(home, '.claude/agents/pm.md')), join(repo, 'agents/pm.md'))
  assert.ok(existsSync(join(home, '.copilot/agents/pm.agent.md')))
})

test('Copilot installs native role files and shared skills without changing other client installs', t => {
  const { home, codexHome, run } = fixture(t)
  for (const client of ['.cursor', '.claude', 'custom-codex']) {
    mkdirSync(join(home, client), { recursive: true })
    writeFileSync(join(home, client, 'keep'), 'existing configuration')
  }
  mkdirSync(join(home, '.copilot'), { recursive: true })
  writeFileSync(join(home, '.copilot/config.json'), '{"personal":true}')
  let result = run('copilot')
  assert.equal(result.status, 0, result.stderr)
  const roles = readdirSync(join(repo, 'agents')).filter(name => name.endsWith('.md'))
  for (const file of roles) {
    const name = file.slice(0, -3)
    const content = readFileSync(join(home, '.copilot/agents', `${name}.agent.md`), 'utf8')
    const header = parse(content.match(/^---\n([\s\S]*?)\n---/)[1])
    assert.equal(header.name, name)
    assert.equal(typeof header.description, 'string')
    assert.equal(header.tools, undefined)
    assert.equal(header.model, undefined)
    assert.ok(content.includes(join(repo, 'agents', file)))
    assert.ok(content.includes('client-compatibility.md'))
  }
  assert.equal(readlinkSync(join(home, '.agents/skills/dev')), join(repo, 'skills/dev'))
  for (const client of ['.cursor', '.claude', 'custom-codex']) {
    assert.deepEqual(readdirSync(join(home, client)), ['keep'])
  }
  assert.equal(existsSync(join(codexHome, 'agents')), false)
  assert.equal(readFileSync(join(home, '.copilot/config.json'), 'utf8'), '{"personal":true}')
  result = run('copilot')
  assert.equal(result.status, 0, result.stderr)
  assert.equal(result.stdout.includes('Backup:'), false)
})

test('Copilot preserves replaced role files outside discovery and keeps earlier backups', t => {
  const { home, run } = fixture(t)
  const agents = join(home, '.copilot/agents')
  const backups = join(home, '.copilot/ai-kit-backups/agents')
  mkdirSync(agents, { recursive: true })
  mkdirSync(backups, { recursive: true })
  writeFileSync(join(agents, 'pm.agent.md'), 'personal role')
  writeFileSync(join(backups, 'pm.agent.md.bak'), 'older backup')
  const result = run('copilot')
  assert.equal(result.status, 0, result.stderr)
  assert.equal(readFileSync(join(backups, 'pm.agent.md.bak'), 'utf8'), 'older backup')
  assert.equal(readFileSync(join(backups, 'pm.agent.md.bak.1'), 'utf8'), 'personal role')
  assert.equal(
    readdirSync(agents).some(name => name.includes('.bak')),
    false
  )
})

for (const client of ['cursor', 'claude']) {
  test(`${client} target does not install or change Codex/Copilot files`, t => {
    const { home, codexHome, run } = fixture(t)
    const result = run(client)
    assert.equal(result.status, 0, result.stderr)
    assert.equal(existsSync(join(home, '.agents')), false)
    assert.equal(existsSync(join(home, '.copilot')), false)
    assert.equal(existsSync(codexHome), false)
    if (client === 'cursor') {
      assert.equal(readlinkSync(join(home, '.cursor/rules/skill-invocation.mdc')), join(repo, '.cursor/rules/skill-invocation.mdc'))
      assert.equal(existsSync(join(home, '.claude')), false)
    } else {
      assert.equal(readlinkSync(join(home, '.claude/agents/pm.md')), join(repo, 'agents/pm.md'))
      assert.equal(existsSync(join(home, '.cursor')), false)
    }
  })
}

test('every manual-only skill has matching Codex policy while retaining legacy frontmatter', () => {
  for (const root of ['skills', '.agents/skills']) {
    // A skill-library checkout need not contain app-specific project skills.
    if (!existsSync(join(repo, root))) continue
    for (const name of readdirSync(join(repo, root))) {
      const directory = join(repo, root, name)
      const file = join(directory, 'SKILL.md')
      if (!existsSync(file)) continue
      // Dependency installation can inject third-party skills into .agents/skills.
      // This repository owns only tracked project skills, not package-managed content.
      if (root === '.agents/skills' && spawnSync('git', ['ls-files', '--error-unmatch', '--', `${root}/${name}/SKILL.md`], { cwd: repo, stdio: 'ignore' }).status !== 0) continue
      const content = readFileSync(file, 'utf8')
      const header = parse(content.match(/^---\n([\s\S]*?)\n---/)[1])
      assert.equal(header.name, name)
      assert.match(header.name, /^[a-z0-9]+(?:-[a-z0-9]+)*$/)
      assert.ok(header.description.length <= 1024, name)
      const metadataFile = join(directory, 'agents/openai.yaml')
      if (header['disable-model-invocation'] === true) {
        assert.equal(parse(readFileSync(metadataFile, 'utf8')).policy.allow_implicit_invocation, false, name)
      } else if (existsSync(metadataFile)) {
        assert.notEqual(
          parse(readFileSync(metadataFile, 'utf8')).policy?.allow_implicit_invocation,
          false,
          name
        )
      }
      if (root === 'skills') {
        assert.ok(content.includes('../../docs/agents/client-compatibility.md'), name)
      }
    }
  }
})

test('collab continues into dev only when the spec packet has no blocking questions', () => {
  const collab = readFileSync(join(repo, 'skills/collab/SKILL.md'), 'utf8')
  const dev = readFileSync(join(repo, 'skills/dev/SKILL.md'), 'utf8')
  const instructions = readFileSync(join(repo, 'AGENTS.md'), 'utf8')

  assert.match(collab, /Nothing blocking left.*?implementation is requested and authorized.*?in this same turn/s)
  assert.match(collab, /new `\[NEEDS CLARIFICATION\]`.*?Do not enter `dev`/s)
  assert.match(
    dev,
    /collab/
  )
  assert.match(
    instructions,
    /complete spec packet with no blocking questions|collab/
  )
})

for (const [client, root] of [['codex', '.agents'], ['claude', '.claude']]) {
  test(`${client} retires owned aliases but preserves personal skills`, t => {
    const { home, run } = fixture(t)
    const skills = join(home, root, 'skills')
    mkdirSync(skills, { recursive: true })
    symlinkSync(join(repo, 'skills', 'to-prd'), join(skills, 'to-prd'))
    mkdirSync(join(skills, 'triage'))
    writeFileSync(join(skills, 'triage', 'SKILL.md'), 'personal')
    const result = run(client)
    assert.equal(result.status, 0, result.stderr)
    assert.equal(lstatSync(join(skills, 'to-prd'), { throwIfNoEntry: false }), undefined)
    assert.ok(lstatSync(join(home, root, 'ai-kit-backups/skills/to-prd.bak')).isSymbolicLink())
    assert.equal(readFileSync(join(skills, 'triage', 'SKILL.md'), 'utf8'), 'personal')
    assert.ok(existsSync(join(skills, 'reqs', 'SKILL.md')))
  })
}


test('restored engineering skill responsibilities retain their semantic handoffs', () => {
  const read = path => readFileSync(join(repo, path), 'utf8')
  const cases = [
    ['agents/designer.md', /E2E \(\/e2e\)/, /E2E \(\/qa\)/],
    ['agents/designer.md', /a `collab` inference brief/, /a `dev` feature preparation brief/],
    ['agents/developer.md', /`collab` spec packet/, /E2E harness\/flake \(\/qa/],
    ['agents/pm.md', /`collab` inference brief/, /E2E \(\/qa\)/],
    ['agents/tester.md', /skills\/e2e\/SKILL\.md/, /skills\/qa\/e2e-workflow\.md/],
    ['agents/techlead.md', /skills\/arch-refactor\/SKILL\.md/, /skills\/arch\/refactor-workflow\.md/],
    ['skills/devops/SKILL.md', /Boundary vs `\/e2e`/, /Boundary vs `\/qa`/],
    ['skills/build-feature-map/SKILL.md', /sharding stay on `\/e2e`/, /sharding stay on `\/qa`/],
    ['skills/reqs/SKILL.md', /when `collab` passes an inference brief/, /dev feature preparation passes an inference brief/],
    ['skills/setup/domain.md', /`domain-modeling` creates/, /the align domain-modeling workflow creates/],
    ['skills/align/SKILL.md', /Run `align-loop` using `domain-modeling`/, /\(decision-loop\.md\)/],
    ['skills/qa/SKILL.md', /Use `e2e` for browser automation/, /\(e2e-workflow\.md\)/],
    ['skills/arch/SKILL.md', /Use `arch-refactor` for an evidence-led codebase scan/, /\(refactor-workflow\.md\)/],
    ['skills/review/SKILL.md', /Use `code-review` for source-code changes/, /\(code-review-workflow\.md\)/],
    ['docs/agents/knowledge.md', /seams in `\/arch` or `\/arch-refactor`, search directly/, /`\/arch`, and `\/arch`/],
    ['apps/landing/src/content/overlay.ts', /For a maintenance scan of deepening debt, use `\/arch-refactor` instead/, /For a maintenance scan of deepening debt, use `\/arch` instead/],
    ['apps/landing/src/content/overlay.ts', /optional `\/e2e` how-to/, /optional `\/qa` how-to/],
  ]
  for (const [path, expected, incorrect] of cases) {
    const content = read(path)
    assert.match(content, expected, path)
    assert.doesNotMatch(content, incorrect, path)
  }
  // Both functional QA and E2E still have independent valid routes.
  assert.match(read('skills/e2e/SKILL.md'), /Use `qa` for functional coverage/)
  assert.match(read('skills/track/triage-workflow.md'), /\*\*`align-loop`\*\* and \*\*`domain-modeling`\*\*/)
})


test('portable draft gates precede writes and report completion does not require local shell', () => {
  const read = path => readFileSync(join(repo, path), 'utf8')
  const collab = read('skills/collab/SKILL.md')
  assert.ok(collab.indexOf('**Execution mode (before step 1') < collab.indexOf('### 1. Codebase pass'))
  assert.match(collab, /zero repository writes/)
  assert.match(collab, /In draft mode verify the returned content/)
  assert.match(collab, /Only an explicitly approved decision may be Accepted/)
  assert.match(read('skills/reqs/SKILL.md'), /actual file verified only for authorized writes/)
  assert.match(read('skills/design/SKILL.md'), /no repository writes/)
  const arch = read('skills/arch-refactor/SKILL.md')
  assert.match(arch, /Candidate report delivered in an accessible format/)
  assert.doesNotMatch(arch, /Completion criterion:.*HTML file written to temp dir/)
  const setup = read('skills/setup/SKILL.md')
  assert.match(setup, /See project-owned `docs\/agents\/design\.md`/)
  assert.match(setup, /→ `\/dev` → `\/code-review`/)
})


test('draft handoff, diagnosis-only and pre-merge gates survive portable workflows', () => {
  const read = path => readFileSync(join(repo, path), 'utf8')
  const collab = read('skills/collab/SKILL.md')
  assert.match(collab, /Pass the actual PRD draft content in draft mode/)
  assert.match(collab, /Never ask the designer to read an unwritten PRD path/)
  assert.doesNotMatch(collab, /design pass with the PRD path/)
  const designer = read('agents/designer.md')
  assert.match(designer, /Draft-only: return complete Markdown spec content/)
  assert.match(designer, /A proposed path is not a readable source/)
  assert.doesNotMatch(designer, /Specs live in.*committed markdown/)
  const ops = read('skills/devops/SKILL.md')
  assert.ok(ops.indexOf('**Execution mode (before step 1)') < ops.indexOf('### 1. Orient'))
  assert.match(ops, /In diagnose-only mode, return findings, proposed fix, verification plan and evidence gaps here and stop before step 4/)
  assert.match(ops, /Enter this step only for an explicitly requested fix with verified write authority/)
  assert.match(ops, /send only when requested and authorized/)
  const dev = read('skills/dev/SKILL.md')
  assert.match(dev, /required or requested pre-merge review/)
  assert.match(dev, /\[Review-Fix Protocol\]\(\.\.\/\.\.\/docs\/agents\/review-fix-protocol\.md\)/)
  assert.match(dev, /Do not stop at a\s+review recommendation/)
  assert.match(dev, /Mark review\s+incomplete/)
  assert.match(dev, /unless already inside a fix batch/)
  assert.match(dev, /continue the\s+Review-Fix Protocol from step 5/)
  assert.match(read('skills/dev/SKILL.md'), /do not skip a required review/)
  assert.doesNotMatch(read('docs/product/architecture-principles.md'), /Agent-native, business or external memory/)
  assert.doesNotMatch(read('docs/product/knowledge-strategy.md'), /authorized external Memory/)
})


test('review-fix loop retains bounded execution and verification gates', () => {
  const read = path => readFileSync(join(repo, path), 'utf8')
  const protocol = read('docs/agents/review-fix-protocol.md')
  assert.match(protocol, /Review-only\s+stops with findings/)
  assert.match(protocol, /at most five fix batches, with a final review after the fifth batch/)
  assert.match(protocol, /two\s+consecutive batches without material progress/)
  assert.match(protocol, /missing execution or stale evidence\s+is not a pass/)
  assert.match(protocol, /A failed check becomes a finding/)
  assert.match(protocol, /Do not recursively start another loop/)
  assert.match(protocol, /A clean result is not authorization to merge or deploy/)
  assert.match(read('skills/code-review/SKILL.md'), /Return findings to an\s+existing parent loop/)
  assert.match(read('skills/dev/SKILL.md'), /return to the parent loop instead of starting another loop/)
})

test('portable setup, feature-map, E2E and implementation distinguish drafts from writes', () => {
  const read = path => readFileSync(join(repo, path), 'utf8')
  const setup = read('skills/setup/SKILL.md')
  assert.match(setup, /For draft-only, deliver the draft and stop here/)
  assert.match(setup, /Enter only when setup writes are requested and authorized/)
  assert.doesNotMatch(setup, /raw backlog ready: `→ \/triage`/)
  const map = read('skills/build-feature-map/SKILL.md')
  assert.ok(map.indexOf('**Execution mode (before Layout)') < map.indexOf('## Layout'))
  assert.match(map, /in draft mode replace each write\/move\/link with the proposed content or operation/)
  assert.match(map, /In draft mode deliver the complete proposed files/)
  const e2e = read('skills/e2e/SKILL.md')
  assert.match(e2e, /An installed write\/execution tool is not authorization/)
  assert.match(e2e, /For draft-only, proposed journey coverage/)
  assert.match(read('skills/dev/SKILL.md'), /A draft packet alone never starts implementation/)
  assert.match(read('skills/align/SKILL.md'), /approval of a decision does not authorize a repository write/)
  for (const principal of ['developer', 'techlead', 'tester']) {
    assert.match(read(`agents/${principal}.md`), /authorized matching CI evidence/)
  }
  assert.match(read('skills/code-review/SKILL.md'), /A clean review is a finding, not a merge instruction/)
})


test('portable implementation authority and visual evidence gates stay distinct', () => {
  const read = path => readFileSync(join(repo, path), 'utf8')
  const agents = read('AGENTS.md')
  assert.match(agents, /only when implementation was requested and authorized/)
  assert.doesNotMatch(agents, /spec packet with no blocking questions authorizes/)
  const dev = read('skills/dev/SKILL.md')
  assert.match(dev, /selects this workflow, not additional authority/)
  assert.doesNotMatch(dev, /explicit `\/dev`, already approved the work/)
  assert.match(read('agents/developer.md'), /missing material decisions block dependent work/)
  assert.match(dev, /Stop dependent tests and\s+implementation/)
  assert.match(dev, /Missing required rendered\s+evidence blocks readiness/)
  assert.match(dev, /\*\*UI changes:\*\* apply/)
  const alternatives = read('skills/arch/DESIGN-IT-TWICE.md')
  assert.match(alternatives, /Otherwise use separate\s+inline design passes/)
  assert.match(alternatives, /never claim independent agents that did not run/)
  assert.doesNotMatch(alternatives, /Spawn 3\+ sub-agents/)
  const visual = read('skills/dev/visual-ship.md')
  assert.match(visual, /restricts Codex to its in-app browser, use that browser for live UI work/)
  assert.match(visual, /If the in-app browser is unavailable, use matching\s+rendered evidence/)
  assert.match(read('skills/dev/debug-loop.md'), /browser route\]\(visual-ship\.md#evidence-required-for-ui-slices\)/)
  assert.match(visual, /A design-spec\s+visual reference describes the target; it is not evidence/)
  assert.match(visual, /never relabel it as verification or waive a mandatory gate/)
  assert.match(visual, /Source review may proceed with visual gaps recorded/)
  assert.doesNotMatch(visual, /self-attested pass/)
})


test('daily workflows reuse approved context and preserve policy and evidence gates', () => {
  const read = path => readFileSync(join(repo, path), 'utf8')
  const craft = read('skills/craft/SKILL.md')
  assert.match(craft, /Catalog growth alone is not a reason to add a router/)
  assert.match(craft, /Neither adding nor reducing the skill count is a quality objective/)
  const reqs = read('skills/reqs/lean-prd-workflow.md')
  assert.match(reqs, /Reuse a verified earlier \*\*B\*\* decision/)
  assert.match(reqs, /approved baseline and affected scope are unchanged/)
  assert.match(reqs, /Deferral does not resolve a question/)
  const setup = read('skills/setup/SKILL.md')
  assert.match(setup, /For a\s+targeted update, select only requested sections/)
  assert.match(setup, /apply only\s+the confirmed delta/)
  assert.match(read('skills/build-feature-map/SKILL.md'), /Reuse a confirmed harness/)
  const arch = read('skills/arch/SKILL.md')
  assert.match(arch, /\*\*`search_knowledge`\*\* directly/)
  assert.match(arch, /not a prerequisite to a targeted search/)
  const incident = read('skills/devops/incident-templates.md')
  assert.match(incident, /approved incident policy/)
  assert.match(incident, /contribution voluntary/)
  assert.match(incident, /Incident state closed only with specific authority/)
  const review = read('skills/review/SKILL.md')
  assert.match(review, /Review-only stops at findings/)
  assert.match(review, /at most three revision batches/)
  assert.match(review, /two consecutive batches without\s+material progress/)
  assert.match(read('docs/agents/skill-composition.md'), /iterative non-code review-and-revision workflow/)
})

for (const [client, root] of [
  ['codex', '.agents'], ['copilot', '.agents'], ['cursor', '.cursor'], ['claude', '.claude'],
]) {
  test(`${client} installed catalog resolves kit references outside the consumer`, t => {
    const { home, codexHome, run } = fixture(t)
    const result = run(client)
    assert.equal(result.status, 0, result.stderr)
    const names = readdirSync(join(repo, 'skills')).filter(name => existsSync(join(repo, 'skills', name, 'SKILL.md')))
    for (const name of names) {
      const entry = join(home, root, 'skills', name, 'SKILL.md')
      const canonical = realpathSync(entry)
      assert.equal(canonical, realpathSync(join(repo, 'skills', name, 'SKILL.md')))
      const body = readFileSync(entry, 'utf8')
      const firstRelativeLink = body.indexOf('../../docs/agents/')
      const nativeGuidance = body.indexOf('**Native:** resolve the installed')
      assert.ok(nativeGuidance >= 0 && firstRelativeLink > nativeGuidance, name)
      for (const [, relative] of body.matchAll(/\]\(([^)\s#]+\.md)(?:#[^)]*)?\)/g)) {
        if (/^(?:[a-z][a-z0-9+.-]*:|\/)/i.test(relative)) continue
        const actual = resolve(dirname(canonical), relative)
        assert.ok(readFileSync(actual, 'utf8').trim().length > 0, name + ': ' + relative)
      }
      const required = ['client-compatibility.md', 'portable-skills.md']
      if (['dev', 'code-review', 'polish'].includes(name)) required.push('review-fix-protocol.md')
      for (const file of required) {
        const relative = '../../docs/agents/' + file
        assert.ok(body.includes(relative), name + ': ' + file)
        assert.equal(existsSync(resolve(dirname(entry), relative)), false, 'lexical path is not the kit')
        const actual = resolve(dirname(canonical), relative)
        assert.equal(actual, join(repo, 'docs/agents', file))
        assert.ok(readFileSync(actual, 'utf8').trim().length > 0)
      }
    }
    if (client === 'codex' || client === 'copilot') {
      const adapter = client === 'codex'
        ? join(codexHome, 'agents', 'techlead.toml')
        : join(home, '.copilot/agents/techlead.agent.md')
      const body = readFileSync(adapter, 'utf8')
      assert.ok(body.includes(join(repo, 'agents/techlead.md')))
      assert.match(body, /Resolve explicit AI Kit-owned agents\/ and docs\/ references/)
      assert.match(body, /Resolve relative kit links from the real source file/)
      assert.match(body, /Project-owned context, execution profiles, ADRs, specs and standards/)
      const developerAdapter = join(dirname(adapter), client === 'codex' ? 'developer.toml' : 'developer.agent.md')
      assert.ok(readFileSync(developerAdapter, 'utf8').includes(join(repo, 'agents/developer.md')))
      const developer = readFileSync(join(repo, 'agents/developer.md'), 'utf8')
      assert.match(developer, /discover it under `\.agents\/skills\/`/)
      assert.doesNotMatch(developer, /~\/\.cursor\/skills/)
    }
  })
}

test('review and fix activates before the first review, without bypassing small-diff gates', () => {
  const read = path => readFileSync(join(repo, path), 'utf8')
  const review = read('skills/code-review/SKILL.md')
  assert.ok(review.indexOf('## Select execution mode before review') < review.indexOf('### 1. Pin'))
  assert.match(review, /review fix loop/)
  assert.match(review, /\*\*before step 1\*\*/)
  assert.match(review, /Review-only: inspect and return findings/)
  assert.match(review, /Both branches continue to steps 2–3/)
  assert.match(review, /including verification even if the first review is clean/)
  assert.match(review, /Delegated reviewer inside a loop: return findings only/)
  assert.match(review, /return a compact finding ledger to the\s+coordinator/)
  assert.match(review, /Intermediate findings returned to the coordinator without a user stop/)
  assert.match(review, /Intermediate findings have axis, evidence, severity and coverage gaps/)
  assert.match(review, /actionable in-scope suggestions also enter the authorized fix loop/)
  assert.match(read('skills/setup/SKILL.md'), /Review-Fix Protocol from the installed/)
  assert.match(read('scripts/bootstrap-clients.mjs'), /Resolve relative kit links from the real source file/)
})

for (const [client, root] of [['cursor', '.cursor'], ['claude', '.claude']]) {
  test(`${client} backs up only conflicting entries and keeps custom entries discoverable`, t => {
    const { home, run } = fixture(t)
    const config = join(home, root)
    const skills = join(config, 'skills')
    const agents = join(config, 'agents')
    const backups = join(config, 'ai-kit-backups/skills')
    mkdirSync(join(skills, 'personal'), { recursive: true })
    mkdirSync(join(skills, 'dev'))
    mkdirSync(agents)
    mkdirSync(join(backups, 'dev.bak'), { recursive: true })
    writeFileSync(join(skills, 'personal/SKILL.md'), 'personal skill')
    writeFileSync(join(skills, 'dev/SKILL.md'), 'conflicting skill')
    writeFileSync(join(backups, 'dev.bak/keep'), 'previous backup')
    writeFileSync(join(agents, 'personal.md'), 'personal role')
    writeFileSync(join(agents, 'pm.md'), 'conflicting role')
    symlinkSync('/missing/foreign', join(skills, 'foreign'))
    symlinkSync(join(repo, 'skills', 'removed-skill'), join(skills, 'removed-skill'))
    symlinkSync(join(repo, 'skills', 'to-prd'), join(skills, 'to-prd'))
    if (client === 'cursor') {
      mkdirSync(join(config, 'rules'))
      writeFileSync(join(config, 'rules/personal.mdc'), 'personal rule')
      writeFileSync(join(config, 'rules/skill-invocation.mdc'), 'conflicting rule')
    }
    const first = run(client)
    assert.equal(first.status, 0, first.stderr)
    assert.equal(readFileSync(join(skills, 'personal/SKILL.md'), 'utf8'), 'personal skill')
    assert.equal(readFileSync(join(agents, 'personal.md'), 'utf8'), 'personal role')
    assert.equal(readFileSync(join(backups, 'dev.bak/keep'), 'utf8'), 'previous backup')
    assert.equal(readFileSync(join(backups, 'dev.bak.1/SKILL.md'), 'utf8'), 'conflicting skill')
    assert.equal(readFileSync(join(config, 'ai-kit-backups/agents/pm.md.bak'), 'utf8'), 'conflicting role')
    assert.equal(realpathSync(join(skills, 'dev')), realpathSync(join(repo, 'skills/dev')))
    assert.equal(realpathSync(join(agents, 'pm.md')), realpathSync(join(repo, 'agents/pm.md')))
    assert.equal(readlinkSync(join(skills, 'foreign')), '/missing/foreign')
    for (const name of ['removed-skill', 'to-prd']) {
      assert.equal(lstatSync(join(skills, name), { throwIfNoEntry: false }), undefined)
      assert.ok(lstatSync(join(backups, name + '.bak')).isSymbolicLink())
    }
    if (client === 'cursor') {
      assert.equal(readFileSync(join(config, 'rules/personal.mdc'), 'utf8'), 'personal rule')
      assert.equal(readFileSync(join(config, 'ai-kit-backups/rules/skill-invocation.mdc.bak'), 'utf8'), 'conflicting rule')
    }
    const second = run(client)
    assert.equal(second.status, 0, second.stderr)
    assert.doesNotMatch(second.stdout, /Backup:|Linked:/)
  })
}

test('legacy Cursor root links migrate without modifying the checkout or earlier backups', t => {
  const { home, run } = fixture(t)
  const config = join(home, '.cursor')
  mkdirSync(config)
  for (const [name, source] of [['skills', 'skills'], ['agents', 'agents'], ['rules', '.cursor/rules']]) {
    symlinkSync(join(repo, source), join(config, name))
  }
  mkdirSync(join(config, 'skills.bak'))
  writeFileSync(join(config, 'skills.bak/keep'), 'old backup')
  const result = run('cursor')
  assert.equal(result.status, 0, result.stderr)
  for (const name of ['skills', 'agents', 'rules']) {
    assert.ok(lstatSync(join(config, name)).isDirectory())
    assert.ok(lstatSync(join(config, 'ai-kit-backups/roots', name + '.bak')).isSymbolicLink())
  }
  assert.equal(readFileSync(join(config, 'skills.bak/keep'), 'utf8'), 'old backup')
  assert.equal(realpathSync(join(config, 'skills/dev/SKILL.md')), join(repo, 'skills/dev/SKILL.md'))
  assert.equal(realpathSync(join(config, 'agents/pm.md')), join(repo, 'agents/pm.md'))
})

for (const [client, root] of [
  ['codex', '.agents'], ['copilot', '.agents'], ['cursor', '.cursor'], ['claude', '.claude'],
]) {
  test(`${client} refuses foreign discovery roots without modifying their contents`, t => {
    const { home, run } = fixture(t)
    const config = join(home, root)
    const foreign = join(home, 'foreign')
    mkdirSync(config)
    mkdirSync(foreign)
    writeFileSync(join(foreign, 'keep'), 'personal')
    symlinkSync(foreign, join(config, 'skills'))
    const result = run(client)
    assert.notEqual(result.status, 0)
    assert.match(result.stderr, /Refusing to modify linked discovery directory/)
    assert.equal(readlinkSync(join(config, 'skills')), foreign)
    assert.deepEqual(readdirSync(foreign), ['keep'])
    assert.equal(readFileSync(join(foreign, 'keep'), 'utf8'), 'personal')
  })

  test(`${client} repairs broken roots and stale named entries after moving a checkout`, t => {
    const { home, run } = fixture(t)
    const config = join(home, root)
    mkdirSync(config)
    symlinkSync(join(home, 'old-checkout', 'skills'), join(config, 'skills'))
    let result = run(client)
    assert.equal(result.status, 0, result.stderr)
    assert.ok(lstatSync(join(config, 'ai-kit-backups/roots/skills.bak')).isSymbolicLink())
    const entry = join(config, 'skills/dev')
    rmSync(entry)
    symlinkSync(join(home, 'old-checkout', 'skills/dev'), entry)
    symlinkSync(join(repo, 'skills', 'removed-skill'), join(config, 'skills/removed-skill'))
    result = run(client)
    assert.equal(result.status, 0, result.stderr)
    assert.equal(realpathSync(join(entry, 'SKILL.md')), join(repo, 'skills/dev/SKILL.md'))
    assert.ok(lstatSync(join(config, 'ai-kit-backups/skills/dev.bak')).isSymbolicLink())
    assert.equal(lstatSync(join(config, 'skills/removed-skill'), { throwIfNoEntry: false }), undefined)
  })
}

test('shared skill root linked to the kit migrates instead of modifying kit source', t => {
  const { home, run } = fixture(t)
  const root = join(home, '.agents')
  mkdirSync(root)
  symlinkSync(join(repo, 'skills'), join(root, 'skills'))
  const result = run()
  assert.equal(result.status, 0, result.stderr)
  assert.ok(lstatSync(join(root, 'skills')).isDirectory())
  assert.ok(lstatSync(join(root, 'ai-kit-backups/roots/skills.bak')).isSymbolicLink())
  assert.ok(lstatSync(join(repo, 'skills/dev')).isDirectory())
  assert.equal(realpathSync(join(root, 'skills/dev/SKILL.md')), join(repo, 'skills/dev/SKILL.md'))
})

test('discovery paths that reach kit source through a parent link are rejected', t => {
  const { home, run } = fixture(t)
  for (const [client, root] of [['cursor', '.cursor'], ['codex', '.agents']]) {
    symlinkSync(repo, join(home, root))
    const result = run(client)
    assert.notEqual(result.status, 0)
    assert.match(result.stderr, /Discovery directory resolves to the kit source/)
    assert.ok(lstatSync(join(repo, 'skills/dev')).isDirectory())
    rmSync(join(home, root))
  }
})

for (const [client, root] of [
  ['codex', '.agents'], ['copilot', '.agents'], ['cursor', '.cursor'], ['claude', '.claude'],
]) {
  test(`${client} rejects redirected backup directories before replacing any entry`, t => {
    const { home, run } = fixture(t)
    const config = join(home, root)
    const skills = join(config, 'skills')
    mkdirSync(join(skills, 'dev'), { recursive: true })
    writeFileSync(join(skills, 'dev/SKILL.md'), 'personal')
    const backup = join(config, 'ai-kit-backups')
    symlinkSync(skills, backup)
    let result = run(client)
    assert.notEqual(result.status, 0)
    assert.match(result.stderr, /Refusing redirected or non-directory configuration\/backup path/)
    assert.deepEqual(readdirSync(skills), ['dev'])
    assert.equal(readFileSync(join(skills, 'dev/SKILL.md'), 'utf8'), 'personal')
    rmSync(backup)
    mkdirSync(backup)
    symlinkSync(skills, join(backup, 'skills'))
    result = run(client)
    assert.notEqual(result.status, 0)
    assert.match(result.stderr, /Refusing redirected or non-directory configuration\/backup path/)
    assert.deepEqual(readdirSync(skills), ['dev'])
  })
}

test('linked client configuration cannot silently modify another client', t => {
  const { home, run } = fixture(t)
  const other = join(home, '.claude')
  mkdirSync(other)
  writeFileSync(join(other, 'keep'), 'personal')
  symlinkSync(other, join(home, '.cursor'))
  const result = run('cursor')
  assert.notEqual(result.status, 0)
  assert.match(result.stderr, /Refusing redirected or non-directory configuration\/backup path/)
  assert.deepEqual(readdirSync(other), ['keep'])
})

test('Codex custom home cannot share another client configuration', t => {
  const { home } = fixture(t)
  const result = spawnSync('bash', [join(repo, 'bootstrap.sh'), 'codex'], {
    cwd: tmpdir(), encoding: 'utf8',
    env: { ...process.env, HOME: home, CODEX_HOME: join(home, '.cursor') },
  })
  assert.notEqual(result.status, 0)
  assert.match(result.stderr, /CODEX_HOME overlaps another client configuration/)
  assert.deepEqual(readdirSync(home), [])
})

test('stale native skill links resolve their physical parent before retirement', t => {
  const { home, run } = fixture(t)
  const skills = join(home, '.agents/skills')
  const foreign = join(home, 'foreign')
  mkdirSync(skills, { recursive: true })
  mkdirSync(join(foreign, 'nested'), { recursive: true })
  // A relative traversal through a foreign directory symlink remains foreign.
  const alias = join(home, 'alias')
  symlinkSync(join(foreign, 'nested'), alias)
  symlinkSync(alias + '/../removed-skill', join(skills, 'removed-skill'))
  const kitAlias = join(home, 'kit-alias')
  symlinkSync(join(repo, 'skills'), kitAlias)
  symlinkSync('../../kit-alias/to-prd', join(skills, 'to-prd'))
  const result = run()
  assert.equal(result.status, 0, result.stderr)
  assert.ok(lstatSync(join(skills, 'removed-skill')).isSymbolicLink())
  assert.equal(lstatSync(join(skills, 'to-prd'), { throwIfNoEntry: false }), undefined)
})

test('Codex resolves indirect configuration aliases before writing to any client', t => {
  const { home } = fixture(t)
  const other = join(home, '.cursor')
  mkdirSync(other)
  const alias = join(home, 'parent-alias')
  symlinkSync(home, alias)
  const result = spawnSync('bash', [join(repo, 'bootstrap.sh'), 'codex'], {
    cwd: tmpdir(), encoding: 'utf8',
    env: { ...process.env, HOME: home, CODEX_HOME: join(alias, '.cursor', 'nested') },
  })
  assert.notEqual(result.status, 0)
  assert.match(result.stderr, /CODEX_HOME overlaps another client configuration/)
  assert.deepEqual(readdirSync(other), [])
  assert.equal(existsSync(join(home, '.agents')), false)
})

test('bootstrap rejects missing shared references and empty source folders before modifying client files', t => {
  const { home } = fixture(t)
  const checkout = join(home, 'synthetic-checkout')
  mkdirSync(join(checkout, 'skills'), { recursive: true })
  mkdirSync(join(checkout, 'agents'))
  mkdirSync(join(checkout, 'docs/agents'), { recursive: true })
  mkdirSync(join(home, '.claude/skills/personal'), { recursive: true })
  writeFileSync(join(home, '.claude/skills/personal/SKILL.md'), 'personal')
  copyFileSync(join(repo, 'bootstrap.sh'), join(checkout, 'bootstrap.sh'))
  const run = () => spawnSync('bash', [join(checkout, 'bootstrap.sh'), 'claude'], {
    cwd: tmpdir(), encoding: 'utf8', env: { ...process.env, HOME: home },
  })
  let result = run()
  assert.notEqual(result.status, 0)
  assert.match(result.stderr, /Missing AI Kit reference/)
  for (const name of ['client-compatibility.md', 'portable-skills.md']) {
    writeFileSync(join(checkout, 'docs/agents', name), 'fixture reference')
  }
  result = run()
  assert.notEqual(result.status, 0)
  assert.match(result.stderr, /No installable AI Kit skills/)
  assert.deepEqual(readdirSync(join(home, '.claude/skills')), ['personal'])
  assert.equal(existsSync(join(home, '.claude/agents')), false)
})
