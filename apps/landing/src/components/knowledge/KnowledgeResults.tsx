import { Link as RouterLink } from '@tanstack/react-router'
import type { KnowledgeSearch } from '../../lib/knowledge/knowledge.fns'
import type { KnowledgeSearchResultItem } from '../../lib/knowledge/knowledge.types'
import { m } from '../../paraglide/messages.js'
import { intentLabel } from './KnowledgeUi'

const SKELETON_ROW_IDS = ['a', 'b', 'c', 'd', 'e', 'f']

type ArticleResult = Extract<KnowledgeSearchResultItem, { type: 'article' }>
type ChunkResult = Extract<KnowledgeSearchResultItem, { type: 'chunk' }>

type ResultGroup = {
  articleId: string
  article: ArticleResult | undefined
  chunks: ChunkResult[]
}

function groupResults(results: KnowledgeSearchResultItem[]): ResultGroup[] {
  const groups = new Map<string, ResultGroup>()
  for (const row of results) {
    const articleId = row.type === 'article' ? row.id : row.articleId
    let group = groups.get(articleId)
    if (!group) {
      group = { articleId, article: undefined, chunks: [] }
      groups.set(articleId, group)
    }
    if (row.type === 'article') group.article = row
    else group.chunks.push(row)
  }
  return [...groups.values()]
}

function ArticleRow({
  article,
  compact,
  search,
}: {
  article: ArticleResult
  compact: boolean
  search: KnowledgeSearch
}) {
  return (
    <RouterLink
      activeOptions={{ exact: true, includeHash: false, includeSearch: false }}
      activeProps={{
        className: compact ? 'bg-primary-50 dark:bg-primary-950/35' : undefined,
      }}
      className={`flex items-start gap-3 rounded-md no-underline transition-colors focus-visible:outline focus-visible:outline-inset focus-visible:outline-primary-600 motion-reduce:transition-none ${compact ? 'border-s-3 border-s-transparent px-3 py-2.5 hover:bg-body data-[status=active]:border-s-primary-700 dark:data-[status=active]:border-s-primary-300' : 'knowledge-catalog-article px-2 py-3'}`}
      from='/knowledge'
      params={{ id: article.id }}
      search={search}
      to='/knowledge/$id'
    >
      {({ isActive }) => (
        <>
          <span className='min-w-0 flex-1'>
            {compact ? null : (
              <span className='mb-2 flex items-baseline gap-2 text-muted text-xs'>
                <span className='font-mono text-primary-700 dark:text-primary-300'>{article.id}</span>
                <span>{intentLabel(article.intent)}</span>
              </span>
            )}
            <span
              className={`wrap-anywhere block leading-snug ${compact ? 'font-semibold text-sm' : 'font-bold text-lg tracking-tight sm:text-xl'} ${isActive ? 'text-primary-700 dark:text-primary-200' : 'text-fg'}`}
            >
              {article.title}
            </span>
            {compact ? (
              <span className='mt-0.5 block truncate text-muted text-xs'>
                <span className='font-mono'>{article.id}</span>
                {' · '}
                {intentLabel(article.intent)}
                {article.match && article.match !== article.title ? ` · ${article.match}` : null}
              </span>
            ) : null}
            {!compact && article.match && article.match !== article.title ? (
              <span className='wrap-anywhere mt-1 block text-muted text-sm'>{article.match}</span>
            ) : null}
          </span>
          {compact ? null : (
            <span
              aria-hidden
              className='me-1 mt-1 size-2 shrink-0 rotate-45 border-e border-t text-primary-700 dark:text-primary-300'
            />
          )}
        </>
      )}
    </RouterLink>
  )
}

function ChunkRow({
  chunk,
  nested,
  compact,
  search,
}: {
  chunk: ChunkResult
  nested: boolean
  compact: boolean
  search: KnowledgeSearch
}) {
  return (
    <RouterLink
      activeOptions={{ exact: true, includeHash: true, includeSearch: false }}
      activeProps={{ className: 'active item-primary' }}
      className={`flex flex-col justify-center rounded-md no-underline transition-colors hover:bg-surface focus-visible:outline focus-visible:outline-inset focus-visible:outline-primary-600 motion-reduce:transition-none ${nested ? 'min-h-8 px-2 py-1 hover:underline' : 'min-h-11 gap-1 px-3 py-2'}`}
      from='/knowledge'
      hash={chunk.slug}
      params={{ id: chunk.articleId }}
      search={search}
      to='/knowledge/$id'
    >
      {({ isActive }) => (
        <>
          <span
            className={`wrap-anywhere min-w-0 leading-snug ${nested && compact ? 'text-xs' : 'text-sm'} ${nested ? '' : 'font-semibold'} ${isActive ? 'text-primary-700 dark:text-primary-200' : nested && compact ? 'text-muted' : 'text-fg'}`}
          >
            {chunk.title}
          </span>
          {nested ? null : (
            <span className='flex flex-wrap items-baseline gap-x-2 text-muted text-xs'>
              <span className='font-mono'>{chunk.articleId}</span>
              <span>{intentLabel(chunk.intent)}</span>
            </span>
          )}
        </>
      )}
    </RouterLink>
  )
}

function ResultChunks({
  group,
  collapse,
  compact,
  search,
}: {
  group: ResultGroup
  collapse: boolean
  compact: boolean
  search: KnowledgeSearch
}) {
  const nested = group.article !== undefined
  const links = (
    <ul
      className={
        nested
          ? compact
            ? 'ms-4 space-y-0.5 border-line border-s ps-1'
            : 'knowledge-catalog-sections'
          : 'space-y-0.5'
      }
    >
      {group.chunks.map(chunk => (
        <li className='min-w-0 max-w-full' key={chunk.id}>
          <ChunkRow chunk={chunk} compact={compact} nested={nested} search={search} />
        </li>
      ))}
    </ul>
  )

  return collapse && group.article ? (
    <details className='ms-4'>
      <summary
        aria-label={`${group.article.title} · ${m.knowledge_readingOrder()}`}
        className='min-h-8 cursor-pointer rounded px-2 py-2 font-semibold text-muted text-xs hover:text-fg focus-visible:outline focus-visible:outline-primary-600'
      >
        {m.knowledge_readingOrder()}
      </summary>
      {links}
    </details>
  ) : (
    links
  )
}

export type KnowledgeResultsProps = {
  search: KnowledgeSearch
  results: KnowledgeSearchResultItem[] | undefined
  isPending: boolean
  compact?: boolean
  collapse?: boolean
}

export function KnowledgeResults({
  results,
  search,
  isPending,
  compact = false,
  collapse = false,
}: KnowledgeResultsProps) {
  return (
    <div
      aria-busy={isPending || results === undefined}
      className={`transition-opacity motion-reduce:transition-none ${compact ? 'max-h-[min(45dvh,24rem)] min-h-0 flex-1 overflow-y-auto px-2 py-2 lg:max-h-none' : ''} ${isPending ? 'opacity-60' : ''}`}
    >
      {results === undefined ? (
        <ul aria-hidden className='space-y-0.5'>
          {SKELETON_ROW_IDS.map(id => (
            <li className={`space-y-2 px-3 ${compact ? 'py-2.5' : 'border-line border-b py-5'}`} key={id}>
              <div className='skeleton h-2.5 w-16 rounded-md' />
              <div className='skeleton h-4 w-2/3 rounded-md' />
            </li>
          ))}
        </ul>
      ) : results.length === 0 ? (
        <p
          className={
            compact
              ? 'px-4 py-10 text-center text-muted text-xs'
              : 'border-line border-y px-3 py-8 text-muted text-sm'
          }
          role='status'
        >
          {m.knowledge_empty()}
        </p>
      ) : (
        <ul
          aria-label={m.knowledge_resultsCaption()}
          className={compact ? 'divide-y divide-line lg:px-2' : 'divide-y divide-line border-line border-y'}
        >
          {groupResults(results).map(group => (
            <li className={compact ? 'py-2 first:pt-0' : 'knowledge-catalog-entry'} key={group.articleId}>
              {group.article ? (
                <ArticleRow article={group.article} compact={compact} search={search} />
              ) : null}
              {group.chunks.length > 0 ? (
                <ResultChunks collapse={collapse} compact={compact} group={group} search={search} />
              ) : null}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
