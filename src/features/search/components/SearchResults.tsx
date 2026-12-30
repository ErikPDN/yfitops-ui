import { useSearchMusicQuery } from '../hooks/useSearchMusicQuery'
import type { SearchResult } from '../types/search-result.type'
import { SearchResultsItem } from './SearchResultsItem'
import { SearchResultsSkeleton } from './SearchResultsSkeleton'

interface SearchResultsProps {
  term: string
  isTyping: boolean
  onSelect: (item: SearchResult) => void
  onSubmit: (term: string) => void
}

export const SearchResults = ({ term, isTyping, onSelect, onSubmit }: SearchResultsProps) => {
  const { data: searchResults, isLoading, isPlaceholderData } = useSearchMusicQuery(term)

  if (isLoading) return <SearchResultsSkeleton />

  const items: SearchResult[] = [
    ...(searchResults?.artists.slice(0, 1) ?? []),
    ...(searchResults?.tracks ?? []),
  ]

  if (items.length === 0 && !isTyping) {
    return <p className="text-muted p-3 text-center text-sm">No results found.</p>
  }

  return (
    <ul className={isTyping || isPlaceholderData ? 'opacity-60 transition-opacity' : undefined}>
      {items.map((item) => (
        <li key={`${item.type}:${item.id}`}>
          <SearchResultsItem item={item} onSelect={onSelect} />
        </li>
      ))}

      <li className="flex justify-center">
        <button
          type="button"
          className="text-muted mt-1.5 flex min-w-40 cursor-pointer items-center justify-center rounded-full border border-white/10 px-2 py-1.5 transition-all duration-200 hover:scale-105 hover:border-white hover:text-white"
          onClick={() => onSubmit(term)}
        >
          <span className="text-sm font-medium text-white">View all results</span>
        </button>
      </li>
    </ul>
  )
}
