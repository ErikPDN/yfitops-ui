import { useRef, useState } from 'react'
import { useDebounce } from '../hooks/useDebounce'
import { SearchBar } from './SearchBar'
import { RecentSearches } from './RecentSearches'
import { SearchResults } from './SearchResults'

export const SearchCombobox = () => {
  const [term, setTerm] = useState('')
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const debounced = useDebounce(term, 400).trim()

  return (
    <div ref={ref} className="relative" onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}>
      <SearchBar value={term} onChange={setTerm} onFocus={() => setOpen(true)} />

      {open && (
        <div className="bg-surface absolute top-full mt-1 w-full rounded-lg p-2 shadow-lg">
          {term === '' ? (
            <RecentSearches onPick={setTerm} />
          ) : (
            <SearchResults term={debounced} onSelect={() => setOpen(false)} />
          )}
        </div>
      )}
    </div>
  )
}
