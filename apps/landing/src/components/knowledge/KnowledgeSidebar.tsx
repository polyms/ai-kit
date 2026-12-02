import { Link as RouterLink } from '@tanstack/react-router'
import { useId, useState } from 'react'
import { IconMagnifier } from '../../lib/icons'
import { m } from '../../paraglide/messages.js'
import { PolymsWordmark } from '../PolymsWordmark'
import { KnowledgeResults, type KnowledgeResultsProps } from './KnowledgeResults'
import { KnowledgeSearchControls, type KnowledgeSearchControlsProps } from './KnowledgeSearchControls'

export function KnowledgeSidebar({
  q,
  intent,
  results,
  isPending,
  onQueryChange,
  onIntentChange,
}: KnowledgeSearchControlsProps & Pick<KnowledgeResultsProps, 'results' | 'isPending'>) {
  const searchPanelId = useId()
  const [browseOpen, setBrowseOpen] = useState(() => Boolean(q.trim() || intent))
  const homeLink = (
    <RouterLink
      aria-label='Polyms'
      className='inline-flex items-center rounded-md no-underline focus-visible:outline focus-visible:outline-primary-600'
      to='/'
    >
      <PolymsWordmark iconClassName='h-7 w-5' textClassName='text-fg text-sm' />
    </RouterLink>
  )

  return (
    <aside className='flex w-full shrink-0 flex-col border-line/75 border-b bg-surface/30 lg:h-full lg:w-72 lg:border-e lg:border-b-0'>
      <div className='shrink-0 px-4 py-2 lg:px-5 lg:pt-7 lg:pb-3'>
        <div className='flex flex-wrap items-center gap-x-3 gap-y-2'>
          {homeLink}
          <RouterLink
            className='border-line border-s ps-3 font-bold font-display text-fg text-lg tracking-tight no-underline hover:text-primary-700 focus-visible:outline focus-visible:outline-primary-600 dark:hover:text-primary-300'
            search={{ q, intent }}
            to='/knowledge'
          >
            {m.knowledge_title()}
          </RouterLink>
          <button
            aria-controls={searchPanelId}
            aria-expanded={browseOpen}
            aria-label={m.knowledge_searchLabel()}
            className='ms-auto inline-flex size-11 items-center justify-center rounded-md border border-line bg-body text-fg hover:bg-input focus-visible:outline focus-visible:outline-primary-600 lg:hidden'
            onClick={() => setBrowseOpen(open => !open)}
            title={m.knowledge_searchLabel()}
            type='button'
          >
            <IconMagnifier aria-hidden size={19} />
          </button>
        </div>
      </div>

      <div className={`min-h-0 flex-1 flex-col ${browseOpen ? 'flex' : 'hidden lg:flex'}`} id={searchPanelId}>
        <div className='knowledge-sidebar-controls shrink-0 px-4 py-3'>
          <KnowledgeSearchControls
            intent={intent}
            onIntentChange={onIntentChange}
            onQueryChange={onQueryChange}
            q={q}
          />
        </div>

        <div className='h-px shrink-0 bg-line' />

        <KnowledgeResults
          collapse={!q.trim() && !intent}
          compact
          isPending={isPending}
          results={results}
          search={{ q, intent }}
        />
      </div>
    </aside>
  )
}
