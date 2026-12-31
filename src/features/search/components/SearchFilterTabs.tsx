import type { SearchFilter } from '../types/search-filter.type'

const TABS = [
  { id: 'all', label: 'All' },
  { id: 'tracks', label: 'Tracks' },
  { id: 'artists', label: 'Artists' },
]

interface SearchFilterTabsProps {
  activeTab: SearchFilter
  onChange: (tab: SearchFilter) => void
}

export const SearchFilterTabs = ({ activeTab, onChange }: SearchFilterTabsProps) => {
  return (
    <div className="flex gap-2 overflow-x-auto">
      {TABS.map((tab) => (
        <button
          key={tab.id}
          type="button"
          aria-pressed={activeTab === tab.id}
          onClick={() => onChange(tab.id as SearchFilter)}
          className={`text-medium shrink-0 cursor-pointer rounded-full px-3.5 py-1.5 text-sm transition-colors ${
            activeTab === tab.id
              ? 'bg-white text-black'
              : 'bg-neutral-800 text-white hover:bg-neutral-700'
          }`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  )
}
