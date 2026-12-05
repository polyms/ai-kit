import assert from 'node:assert/strict'
import test from 'node:test'
import { createSkillProvider } from './skill-provider.ts'

const version = '1.0.0'
const revision = 'a'.repeat(40)
const name = 'example'
const entry = `skills/${name}/SKILL.md`
const reference = `skills/${name}/reference.md`
const rawUrl = (sha, path) => `https://raw.githubusercontent.com/polyms/ai-kit/${sha}/${path}`
const contract = {
  accepts: ['context', 'document'],
  produces: ['test-plan'],
  readyWhen: 'Scope is known',
  context: [{ key: 'scope', importance: 'required', description: 'Scope of the work' }],
}
const catalog = {
  schemaVersion: 1, version, revision,
  packs: [{ name, skillRawUrl: rawUrl(revision, entry), description: 'Example pack',
    useWhen: ['Planning tests'], avoidWhen: 'No scope', starterPaths: [entry], relatedSkills: [], contract }],
}

function bundle({ sha = revision, metadata = contract, selected = [entry] } = {}) {
  return {
    schemaVersion: 1, namespace: 'ai-kit', name, version, revision: sha,
    entry, starterPaths: [entry], contract: metadata,
    files: [entry, reference].map(path => ({
      path, rawUrl: rawUrl(sha, path), ...(selected.includes(path) ? { content: `Content for ${path}` } : {}),
    })),
  }
}

const isLatest = url => url.pathname === '/skill-bundles/latest.json'
const endpoint = 'https://example.com'

test('latest preload verifies revision and contract before using or caching a bundle', async () => {
  for (const [badBundle, error] of [
    [bundle({ sha: 'b'.repeat(40) }), /Immutable release changed/],
    [bundle({ metadata: { ...contract, readyWhen: 'Different scope' } }), /Catalog and bundle metadata mismatch/],
  ]) {
    let calls = 0
    const client = createSkillProvider({ endpoint, fetch: async url => Response.json(
      isLatest(url) ? catalog : ++calls === 1 ? badBundle : bundle(),
    ) })
    await assert.rejects(client.preload([name]), error)
    await client.preload([name, name])
    assert.equal((await client.getSkill(name)).files[0].content, `Content for ${entry}`)
    assert.equal(calls, 2)

    const warm = createSkillProvider({ endpoint, fetch: async url => Response.json(
      isLatest(url) ? catalog : badBundle,
    ) })
    await warm.getSkill(name, { version })
    await assert.rejects(warm.preload([name]), error)
  }
})

function reorderKeys(value) {
  if (Array.isArray(value)) return value.map(reorderKeys)
  if (value !== null && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).reverse().map(([k, v]) => [k, reorderKeys(v)]))
  }
  return value
}

test('contract comparisons ignore object key order without ignoring array order', async () => {
  let requests = 0
  const client = createSkillProvider({ endpoint, fetch: async (url, init) => {
    if (isLatest(url)) return Response.json(catalog)
    requests++
    const selected = init?.body ? JSON.parse(init.body).paths : [entry]
    return Response.json(bundle({ metadata: requests === 1 ? reorderKeys(contract) : contract, selected }))
  } })
  await client.getSkill(name)
  const both = await client.getSkill(name, { paths: [entry, reference] })
  assert.equal(both.files.filter(file => file.content).length, 2)
  assert.equal(requests, 2)

  const changed = createSkillProvider({ endpoint, fetch: async url => Response.json(
    isLatest(url) ? catalog : bundle({ metadata: { ...contract, accepts: [...contract.accepts].reverse() } }),
  ) })
  await assert.rejects(changed.getSkill(name), /Catalog and bundle metadata mismatch/)
})
