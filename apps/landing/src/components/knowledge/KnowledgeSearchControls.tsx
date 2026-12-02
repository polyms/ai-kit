import { Toggle, ToggleGroup, Toolbar } from '@polyms/ui-kit'
import type { KnowledgeIntent } from '../../lib/knowledge/knowledge.types'
import { m } from '../../paraglide/messages.js'
import { intentLabel, KnowledgeSearch } from './KnowledgeUi'

const INTENTS = ['all', 'incident', 'design', 'toolchain'] as const

export type KnowledgeSearchControlsProps = {
  q: string
  intent: KnowledgeIntent | undefined
  onQueryChange: (q: string) => void
  onIntentChange: (intent: KnowledgeIntent | undefined) => void
}

export function KnowledgeSearchControls({
  q,
  intent,
  onQueryChange,
  onIntentChange,
}: KnowledgeSearchControlsProps) {
  return (
    <div className='space-y-3'>
      <KnowledgeSearch onQueryChange={onQueryChange} query={q} />
      <KnowledgeIntentFilter compact intent={intent} onIntentChange={onIntentChange} />
    </div>
  )
}

export function KnowledgeIntentFilter({
  intent,
  onIntentChange,
  compact = false,
}: Pick<KnowledgeSearchControlsProps, 'intent' | 'onIntentChange'> & { compact?: boolean }) {
  return (
    <Toolbar
      aria-label={m.knowledge_intent()}
      className={compact ? 'w-full' : 'w-full sm:w-auto'}
      rounded
      variant='inline'
    >
      <ToggleGroup
        aria-label={m.knowledge_intent()}
        className={`grid w-full grid-cols-4 gap-1 ${compact ? '' : 'sm:flex'}`}
        onValueChange={values => {
          const next = values[0]
          onIntentChange(!next || next === 'all' ? undefined : next)
        }}
        value={[intent ?? 'all']}
        variant='toolbar'
      >
        {INTENTS.map(value => (
          <Toolbar.Button
            key={value}
            render={
              <Toggle
                className={
                  compact
                    ? 'w-full justify-center px-1 text-xs'
                    : 'min-h-9 w-full justify-center px-1 text-xs sm:w-auto sm:px-4 sm:text-sm'
                }
                variant='toolbar'
              />
            }
            value={value}
          >
            {value === 'all' ? m.catalog_filterAll() : intentLabel(value)}
          </Toolbar.Button>
        ))}
      </ToggleGroup>
    </Toolbar>
  )
}
