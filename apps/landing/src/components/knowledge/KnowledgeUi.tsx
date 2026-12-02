import { Field } from '@polyms/ui-kit'
import { useMemo, useState } from 'react'
import Markdown, { type Components } from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { stringify as stringifyYaml } from 'yaml'
import { IconMagnifier } from '../../lib/icons'
import {
  type CodeToken,
  type CodeTokenType,
  tokenizeJson,
  tokenizeYaml,
} from '../../lib/knowledge/code-highlight'
import type { KnowledgeChunk } from '../../lib/knowledge/knowledge.types'
import { m } from '../../paraglide/messages.js'

const MARKDOWN_COMPONENTS: Components = {
  a: props => <a className='link link-primary' {...props} />,
  blockquote: props => <blockquote className='border-line border-s-2 ps-3 text-muted italic' {...props} />,
  code: props => <code className='rounded bg-surface px-1 py-0.5 font-mono text-xs' {...props} />,
  h1: props => <h3 className='font-bold text-base' {...props} />,
  h2: props => <h3 className='font-bold text-base' {...props} />,
  h3: props => <h3 className='font-bold text-sm' {...props} />,
  li: props => <li className='leading-relaxed' {...props} />,
  ol: props => <ol className='list-decimal space-y-1 ps-5' {...props} />,
  p: props => <p className='leading-relaxed' {...props} />,
  table: props => (
    <div className='overflow-x-auto'>
      <table className='table-hover table w-full text-sm' {...props} />
    </div>
  ),
  ul: props => <ul className='list-disc space-y-1 ps-5' {...props} />,
}

type KnowledgeMarkdownProps = {
  children: string
}

function KnowledgeMarkdown({ children }: KnowledgeMarkdownProps) {
  return (
    <div className='wrap-anywhere space-y-3 [&_pre]:overflow-x-auto'>
      <Markdown components={MARKDOWN_COMPONENTS} remarkPlugins={[remarkGfm]}>
        {children}
      </Markdown>
    </div>
  )
}

export function intentLabel(intent: string): string {
  switch (intent) {
    case 'incident':
      return m.knowledge_intent_incident()
    case 'design':
      return m.knowledge_intent_design()
    case 'toolchain':
      return m.knowledge_intent_toolchain()
    default:
      return intent
  }
}

export function chunkTypeLabel(chunkType: string): string {
  switch (chunkType) {
    case 'incident':
      return m.knowledge_chunkType_incident()
    case 'seam':
      return m.knowledge_chunkType_seam()
    case 'config':
      return m.knowledge_chunkType_config()
    case 'checklist':
      return m.knowledge_chunkType_checklist()
    case 'prose':
      return m.knowledge_chunkType_prose()
    default:
      return chunkType
  }
}

type KnowledgeSearchProps = {
  query: string
  onQueryChange: (q: string) => void
}

export function KnowledgeSearch({ query, onQueryChange }: KnowledgeSearchProps) {
  return (
    <div className='relative'>
      <Field className='w-full' name='knowledge-search'>
        <Field.Label className='sr-only'>{m.knowledge_searchLabel()}</Field.Label>
        <Field.Control
          aria-label={m.knowledge_searchLabel()}
          autoComplete='off'
          className='min-h-11 rounded-md border-line bg-input ps-9 text-sm focus-visible:outline-2 focus-visible:outline-primary-600'
          onChange={e => onQueryChange(e.target.value)}
          placeholder={m.knowledge_searchPlaceholder()}
          type='search'
          value={query}
        />
      </Field>
      <IconMagnifier
        aria-hidden
        className='pointer-events-none absolute inset-s-3 top-1/2 -translate-y-1/2 text-muted'
        size={18}
      />
    </div>
  )
}

type AxisTagRowProps = {
  tags: string[]
}

export function AxisTagRow({ tags }: AxisTagRowProps) {
  return (
    <div className='flex flex-wrap gap-1.5'>
      {tags.map(tag => (
        <span className='inline-flex items-center px-1 py-0.5 font-mono text-muted text-xs' key={tag}>
          #{tag}
        </span>
      ))}
    </div>
  )
}

type KnowledgeCheckListProps = {
  compact?: boolean
  items: string[]
}

export function KnowledgeCheckList({ compact = false, items }: KnowledgeCheckListProps) {
  return (
    <ol
      className={compact ? 'list-none space-y-1' : 'knowledge-steps list-none'}
      // biome-ignore lint/a11y/noRedundantRoles: Safari removes list semantics with list-style none
      role='list'
    >
      {items.map((item, index) => (
        <li
          className={`flex items-start gap-3 leading-relaxed ${compact ? 'py-1 text-sm' : 'py-2.5 text-[15px]'}`}
          // biome-ignore lint/suspicious/noArrayIndexKey: items are static text and may repeat; position is the identity
          key={`${index}-${item}`}
        >
          <span
            aria-hidden
            className='knowledge-step-number mt-0.5 grid size-6 shrink-0 place-items-center rounded-md bg-primary-100/75 font-mono font-semibold text-primary-800 text-xs dark:bg-primary-950 dark:text-primary-200'
          >
            {index + 1}
          </span>
          <span className='wrap-anywhere min-w-0'>{item}</span>
        </li>
      ))}
    </ol>
  )
}

type ConfigViewMode = 'json' | 'yaml'

const CODE_TOKEN_CLASS: Record<CodeTokenType, string | undefined> = {
  comment: 'text-neutral-500 italic',
  key: 'text-primary-300',
  keyword: 'text-danger-300',
  number: 'text-warning-300',
  plain: undefined,
  punct: 'text-neutral-500',
  string: 'text-success-300',
}

function HighlightedCode({ tokens }: { tokens: CodeToken[] }) {
  return (
    <code>
      {tokens.map((token, index) => {
        const className = CODE_TOKEN_CLASS[token.type]
        return className === undefined ? (
          token.text
        ) : (
          // biome-ignore lint/suspicious/noArrayIndexKey: tokens are a static, order-stable decomposition of the body
          <span className={className} key={index}>
            {token.text}
          </span>
        )
      })}
    </code>
  )
}

function jsonBodyToYaml(body: string): string | undefined {
  const trimmed = body.trim()
  if (!trimmed.startsWith('{') && !trimmed.startsWith('[')) return undefined
  try {
    return stringifyYaml(JSON.parse(trimmed)).trimEnd()
  } catch {
    return undefined
  }
}

const YAML_FILENAME_PATTERN = /\.ya?ml$/i

type KnowledgeConfigBlockProps = {
  artifactFilename: string | null
  body: string
}

function KnowledgeConfigBlock({ artifactFilename, body }: KnowledgeConfigBlockProps) {
  const [mode, setMode] = useState<ConfigViewMode>('json')
  const yamlBody = useMemo(() => jsonBodyToYaml(body), [body])
  const tokens = useMemo(() => {
    if (yamlBody !== undefined) return mode === 'yaml' ? tokenizeYaml(yamlBody) : tokenizeJson(body)
    if (artifactFilename !== null && YAML_FILENAME_PATTERN.test(artifactFilename)) return tokenizeYaml(body)
    return undefined
  }, [artifactFilename, body, yamlBody, mode])

  return (
    <div className='mt-3 overflow-hidden rounded-lg bg-neutral-950'>
      {artifactFilename || yamlBody !== undefined ? (
        <div className='flex flex-wrap items-center gap-x-3 gap-y-1 border-white/10 border-b px-4 py-1.5'>
          {artifactFilename ? (
            <span className='wrap-anywhere min-w-0 font-mono text-neutral-300 text-xs'>
              {artifactFilename}
            </span>
          ) : null}
          {yamlBody !== undefined ? (
            <div className='ms-auto flex gap-1'>
              {(['json', 'yaml'] satisfies ConfigViewMode[]).map(option => (
                <button
                  aria-pressed={mode === option}
                  className={`min-h-8 rounded-md px-2.5 font-mono text-xs uppercase transition-colors focus-visible:outline focus-visible:outline-white focus-visible:outline-offset-2 ${
                    mode === option ? 'bg-white/20 text-white' : 'text-neutral-400 hover:text-neutral-200'
                  }`}
                  key={option}
                  onClick={() => setMode(option)}
                  type='button'
                >
                  {option}
                </button>
              ))}
            </div>
          ) : null}
        </div>
      ) : null}
      <pre className='knowledge-config overflow-x-auto p-4 text-neutral-100 text-xs leading-relaxed'>
        {tokens === undefined ? <code>{body}</code> : <HighlightedCode tokens={tokens} />}
      </pre>
    </div>
  )
}

type KnowledgeChunkBlockProps = {
  chunk: KnowledgeChunk
}

export function KnowledgeChunkBlock({ chunk }: KnowledgeChunkBlockProps) {
  return (
    <section
      className='knowledge-chunk scroll-mt-6 border-line border-t pt-6 target:border-t-primary-600 md:pt-7'
      id={chunk.slug}
    >
      <div className='flex flex-wrap items-baseline gap-x-3 gap-y-1'>
        <h2 className='wrap-anywhere min-w-0 basis-full font-bold font-display text-xl leading-tight tracking-tight md:text-[1.75rem]'>
          {chunk.title}
        </h2>
        {chunk.artifactFilename && chunk.chunkType !== 'config' ? (
          <span className='wrap-anywhere min-w-0 max-w-full rounded-full bg-surface px-2.5 py-1 font-mono text-muted text-xs'>
            {chunk.artifactFilename}
          </span>
        ) : null}
        {chunk.chunkType !== 'prose' && chunk.chunkType !== 'config' ? (
          <span className='-order-1 basis-full font-mono font-semibold text-primary-800 text-xs uppercase tracking-wide dark:text-primary-200'>
            {chunkTypeLabel(chunk.chunkType)}
          </span>
        ) : null}
      </div>

      {chunk.chunkType === 'config' ? (
        <KnowledgeConfigBlock artifactFilename={chunk.artifactFilename} body={chunk.body} />
      ) : (
        <div className='mt-3'>
          <KnowledgeMarkdown>{chunk.body}</KnowledgeMarkdown>
        </div>
      )}

      {chunk.chunkType === 'incident' ? (
        <dl className='mt-5 divide-y divide-line overflow-hidden rounded-lg border border-line text-sm leading-relaxed'>
          {chunk.cause.length > 0 ? (
            <div className='grid gap-2 px-4 py-3 sm:grid-cols-[6.5rem_minmax(0,1fr)]'>
              <dt className='label-mono'>{m.knowledge_cause()}</dt>
              <dd>
                <ul className='wrap-anywhere list-disc space-y-1 ps-5'>
                  {chunk.cause.map((item, index) => (
                    // biome-ignore lint/suspicious/noArrayIndexKey: items are static text and may repeat; position is the identity
                    <li key={`${index}-${item}`}>{item}</li>
                  ))}
                </ul>
              </dd>
            </div>
          ) : null}
          {chunk.fix.length > 0 ? (
            <div className='grid gap-2 border-s-2 border-s-primary-600 bg-primary-50/75 py-3 ps-3.5 pe-4 sm:grid-cols-[6.5rem_minmax(0,1fr)] dark:bg-primary-950/35'>
              <dt className='label-mono font-semibold text-fg'>{m.knowledge_fix()}</dt>
              <dd>
                <ul className='wrap-anywhere list-disc space-y-1 ps-5'>
                  {chunk.fix.map((item, index) => (
                    // biome-ignore lint/suspicious/noArrayIndexKey: items are static text and may repeat; position is the identity
                    <li key={`${index}-${item}`}>{item}</li>
                  ))}
                </ul>
              </dd>
            </div>
          ) : null}
          {chunk.verify.length > 0 ? (
            <div className='grid gap-2 px-4 py-3 sm:grid-cols-[6.5rem_minmax(0,1fr)]'>
              <dt className='label-mono'>{m.knowledge_verify()}</dt>
              <dd>
                <ul className='wrap-anywhere list-disc space-y-1 ps-5'>
                  {chunk.verify.map((item, index) => (
                    // biome-ignore lint/suspicious/noArrayIndexKey: items are static text and may repeat; position is the identity
                    <li key={`${index}-${item}`}>{item}</li>
                  ))}
                </ul>
              </dd>
            </div>
          ) : null}
        </dl>
      ) : null}

      {chunk.chunkType === 'checklist' && chunk.checklistItems.length > 0 ? (
        <div className='mt-3'>
          <KnowledgeCheckList items={chunk.checklistItems} />
        </div>
      ) : null}
    </section>
  )
}
