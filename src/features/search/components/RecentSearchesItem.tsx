import { History, Trash2 } from 'lucide-react'
import type { RecentSearchItem } from '../types/recent-search-item'

interface RecentSearchesItemProps {
  item: RecentSearchItem
  onPick: (searchTerm: string) => void
  onDelete: (searchTerm: string) => void
}

export const RecentSearchesItem = ({ item, onPick, onDelete }: RecentSearchesItemProps) => {
  return (
    <div className="group flex w-full items-center gap-3 rounded-md px-3 py-1.5 transition-colors hover:bg-white/10">
      <button
        type="button"
        onClick={() => onPick(item.term)}
        className="text-muted group-hover focus-visible:outline-accent flex min-w-0 flex-1 cursor-pointer items-center rounded-md py-1.5 text-left transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2"
      >
        <History size={20} className="text-muted mr-3 shrink-0" aria-hidden="true" />
        <span className="truncate text-sm">{item.term}</span>
      </button>
      <button
        type="button"
        onClick={() => onDelete(item.term)}
        aria-label={`Remove ${item.term} from recent searches`}
        className="text-muted focus-visible:outline-accent shrink-0 cursor-pointer rounded-sm transition-colors hover:text-white focus-visible:outline-2 focus-visible:-outline-offset-2"
      >
        <Trash2 size={18} aria-hidden="true" />
      </button>
    </div>
  )
}
