import { createFileRoute, Link as RouterLink } from '@tanstack/react-router'
import { AxisTagRow, intentLabel, KnowledgeCheckList, KnowledgeChunkBlock } from '../../components/knowledge'
import { IconChecklistMinimalistic } from '../../lib/icons'
import { defaultKnowledgeSearch, getKnowledgeArticleFn } from '../../lib/knowledge/knowledge.fns'
import { m } from '../../paraglide/messages.js'
import '../../styles/_knowledge-reader.css'

export const Route = createFileRoute('/knowledge/$id')({
  loader: async ({ params: { id } }) => {
    try {
      return { article: await getKnowledgeArticleFn({ data: { id } }) }
    } catch {
      throw new Error('NOT_FOUND')
    }
  },
  component: KnowledgeDetailPage,
  errorComponent: KnowledgeNotFound,
})

function KnowledgeNotFound() {
  return (
    <div className='page-x py-10'>
      <div className='max-w-2xl border-line border-t py-8'>
        <p className='text-muted'>{m.knowledge_notFound()}</p>
        <RouterLink
          className='link link-primary mt-4 inline-block text-sm'
          search={defaultKnowledgeSearch}
          to='/knowledge'
        >
          {m.knowledge_backToIndex()}
        </RouterLink>
      </div>
    </div>
  )
}

function KnowledgeDetailPage() {
  const { article } = Route.useLoaderData()
  const hasToc = article.chunks.length > 1
  const hasDistinctChecklist =
    article.checklist.length > 0 &&
    !article.chunks.some(
      chunk =>
        chunk.chunkType === 'checklist' &&
        chunk.checklistItems.length === article.checklist.length &&
        chunk.checklistItems.every((item, index) => item === article.checklist[index])
    )

  const tocLabel = m.knowledge_chunkNav()
  const tocLinks = (
    <nav aria-label={tocLabel}>
      <ol className='knowledge-outline grid list-none sm:grid-cols-2'>
        {article.chunks.map(chunk => (
          <li key={chunk.id}>
            <a
              className='knowledge-outline-link wrap-anywhere block py-2 text-sm leading-snug no-underline'
              href={`#${chunk.slug}`}
            >
              {chunk.title}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  )

  return (
    <article className='knowledge-page page-x mx-auto w-full max-w-[76rem] pb-20'>
      <div
        className={
          hasToc ? 'knowledge-article-grid knowledge-article-grid--indexed' : 'knowledge-article-grid'
        }
      >
        <header className='knowledge-masthead min-w-0'>
          <div className='flex flex-wrap items-center gap-2.5'>
            <span className='font-mono font-semibold text-primary-700 text-xs dark:text-primary-300'>
              {article.id}
            </span>
            <span aria-hidden className='h-px w-5 bg-primary-600/55' />
            <span className='font-semibold text-muted text-sm'>{intentLabel(article.intent)}</span>
          </div>
          <h1 className='knowledge-article-title wrap-anywhere mt-3 font-bold font-display'>
            {article.title}
          </h1>
          {article.axisTags.length > 0 ? (
            <div className='knowledge-title-tags mt-4'>
              <AxisTagRow tags={article.axisTags} />
            </div>
          ) : null}
        </header>
        {hasToc ? (
          <>
            <details className='knowledge-index-mobile'>
              <summary className='cursor-pointer rounded-sm py-3 font-semibold text-sm focus-visible:outline focus-visible:outline-primary-600'>
                {tocLabel}
              </summary>
              {tocLinks}
            </details>
            <div className='knowledge-index-desktop'>
              <div className='knowledge-index-sticky'>
                <p className='mb-2 font-semibold text-fg text-sm'>{tocLabel}</p>
                {tocLinks}
              </div>
            </div>
          </>
        ) : null}

        <div className='knowledge-reading min-w-0'>
          {hasDistinctChecklist ? (
            <div className='mb-6 rounded-md border-line border-s-2 bg-surface px-4 py-2.5'>
              <div className='mb-2 flex items-center gap-2'>
                <IconChecklistMinimalistic aria-hidden className='text-primary-600' size={18} />
                <h2 className='font-semibold text-sm'>{m.knowledge_checklist()}</h2>
              </div>
              <KnowledgeCheckList compact items={article.checklist} />
            </div>
          ) : null}

          <div className='space-y-9 md:space-y-11'>
            {article.chunks.map(chunk => (
              <KnowledgeChunkBlock chunk={chunk} key={chunk.id} />
            ))}
          </div>
        </div>
      </div>
    </article>
  )
}
