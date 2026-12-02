import { createFileRoute, Link, Outlet, useMatch, useNavigate, useRouterState } from '@tanstack/react-router'
import { type ReactNode, startTransition, useEffect, useState } from 'react'
import { KnowledgeResults } from '../../components/knowledge/KnowledgeResults'
import {
  KnowledgeIntentFilter,
  type KnowledgeSearchControlsProps,
} from '../../components/knowledge/KnowledgeSearchControls'
import { KnowledgeSidebar } from '../../components/knowledge/KnowledgeSidebar'
import { KnowledgeSearch as KnowledgeSearchField } from '../../components/knowledge/KnowledgeUi'
import { PolymsWordmark } from '../../components/PolymsWordmark'
import { IconBookBookmark } from '../../lib/icons'
import { type KnowledgeSearch, searchKnowledgeFn } from '../../lib/knowledge/knowledge.fns'
import { type KnowledgeIntent, parseKnowledgeIntent } from '../../lib/knowledge/knowledge.types'
import { m } from '../../paraglide/messages.js'
import '../../styles/_knowledge-catalog.css'

export const Route = createFileRoute('/knowledge')({
  validateSearch: (search: Record<string, unknown>): KnowledgeSearch => ({
    q: typeof search.q === 'string' ? search.q : '',
    intent: parseKnowledgeIntent(typeof search.intent === 'string' ? search.intent : undefined),
  }),
  loaderDeps: ({ search: { q, intent } }) => ({ q, intent }),
  loader: async ({ deps: { q, intent } }) => ({
    results: await searchKnowledgeFn({ data: { q, intent } }),
  }),
  component: KnowledgeLayout,
  pendingComponent: KnowledgeLayoutPending,
})

const layoutClass = 'flex min-h-dvh w-full flex-col bg-body lg:h-dvh lg:flex-row lg:overflow-hidden'
const contentClass =
  'min-w-0 flex-1 focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-primary-600 lg:min-h-0 lg:overflow-y-auto'

const intentDescription = {
  incident: m.knowledge_intent_incident_desc,
  design: m.knowledge_intent_design_desc,
  toolchain: m.knowledge_intent_toolchain_desc,
}

function CatalogLayout({ children, ...controls }: KnowledgeSearchControlsProps & { children: ReactNode }) {
  return (
    <>
      <header className='border-line/60 border-b'>
        <div className='page-x mx-auto flex h-16 max-w-6xl items-center gap-4'>
          <Link
            aria-label='Polyms'
            className='inline-flex rounded-md no-underline focus-visible:outline focus-visible:outline-primary-600'
            to='/'
          >
            <PolymsWordmark iconClassName='h-7 w-5' textClassName='text-fg text-sm' />
          </Link>
          <span aria-hidden className='h-4 w-px bg-line' />
          <span className='font-semibold text-muted text-sm'>AI Kit</span>
        </div>
      </header>
      <main className='min-h-[calc(100dvh-4rem)] bg-body pb-16'>
        <div className='page-x mx-auto max-w-6xl'>
          <div className='knowledge-catalog-intro'>
            <div className='relative z-10 min-w-0'>
              <h1 className='knowledge-catalog-title font-bold font-display text-fg'>
                {m.knowledge_title()}
              </h1>
              <p className='mt-3 max-w-[38ch] text-base text-muted leading-relaxed sm:text-lg'>
                {m.knowledge_intro_body()}
              </p>
              <div className='knowledge-catalog-search mt-6 max-w-lg'>
                <KnowledgeSearchField onQueryChange={controls.onQueryChange} query={controls.q} />
              </div>
            </div>
            <div aria-hidden className='knowledge-catalog-art'>
              <div className='knowledge-catalog-sheet'>
                <IconBookBookmark className='knowledge-catalog-book' size={27} />
                <span className='knowledge-catalog-lines' />
              </div>
            </div>
          </div>
          <section aria-labelledby='knowledge-results-title'>
            <div className='mb-3 flex flex-wrap items-center justify-between gap-x-6 gap-y-3'>
              <h2
                className='font-bold font-display text-fg text-xl tracking-tight sm:text-2xl'
                id='knowledge-results-title'
              >
                {m.knowledge_resultsCaption()}
              </h2>
              <KnowledgeIntentFilter intent={controls.intent} onIntentChange={controls.onIntentChange} />
            </div>
            {controls.intent ? (
              <p className='mb-3 text-muted text-sm'>{intentDescription[controls.intent]()}</p>
            ) : null}
            {children}
          </section>
        </div>
      </main>
    </>
  )
}

function useKnowledgeNavHandlers() {
  const navigate = useNavigate()
  const articleId = useMatch({ from: '/knowledge/$id', shouldThrow: false, select: match => match.params.id })
  const location = useRouterState({ select: state => state.location })
  const isPending = useRouterState({ select: state => state.isLoading })
  const committedQuery = typeof location.search.q === 'string' ? location.search.q : ''
  const intent = parseKnowledgeIntent(
    typeof location.search.intent === 'string' ? location.search.intent : undefined
  )
  // A section jump changes the hash while keeping the same search scope.
  const scope = location.pathname + location.searchStr
  const [draft, setDraft] = useState<{ scope: string; q: string }>()
  if (draft && draft.scope !== scope) setDraft(undefined)
  const q = draft?.scope === scope ? draft.q : committedQuery

  useEffect(() => {
    if (q === committedQuery) return
    const timeout = setTimeout(() => {
      startTransition(() => {
        navigate({
          ...(articleId ? { to: '/knowledge/$id', params: { id: articleId } } : { to: '/knowledge' }),
          search: { q, intent },
          hash: true,
          hashScrollIntoView: false,
          resetScroll: false,
        })
      })
    }, 300)
    return () => clearTimeout(timeout)
  }, [q, committedQuery, intent, navigate, articleId])

  return {
    q,
    intent,
    isPending,
    onIntentChange: (next: KnowledgeIntent | undefined) => {
      startTransition(() => {
        navigate({
          ...(articleId ? { to: '/knowledge/$id', params: { id: articleId } } : { to: '/knowledge' }),
          search: { q, intent: next },
          hash: true,
          hashScrollIntoView: false,
          resetScroll: false,
        })
      })
    },
    onQueryChange: (next: string) => setDraft({ scope, q: next }),
  }
}

function KnowledgeLayoutPending() {
  return <KnowledgeShell results={undefined} />
}

function KnowledgeLayout() {
  const { results } = Route.useLoaderData()
  return <KnowledgeShell results={results} />
}

function KnowledgeShell({ results }: { results: Awaited<ReturnType<typeof searchKnowledgeFn>> | undefined }) {
  const { isPending, ...controls } = useKnowledgeNavHandlers()
  const isReading = useMatch({ from: '/knowledge/$id', shouldThrow: false, select: () => true })
  const search = { q: controls.q, intent: controls.intent }

  if (!isReading) {
    return (
      <CatalogLayout {...controls}>
        <KnowledgeResults isPending={isPending} results={results} search={search} />
      </CatalogLayout>
    )
  }

  return (
    <div className={layoutClass}>
      <KnowledgeSidebar {...controls} isPending={isPending} results={results} />
      <main
        aria-busy={results === undefined}
        aria-label={m.knowledge_title()}
        className={contentClass}
        tabIndex={results === undefined ? undefined : 0}
      >
        {results === undefined ? null : <Outlet />}
      </main>
    </div>
  )
}
