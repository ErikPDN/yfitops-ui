import { useSearchMusicQuery } from '../hooks/useSearchMusicQuery'
import type { SearchResult } from '../types/search-result.type'
import { SearchResultsItem } from './SearchResultsItem'
import { SearchResultsSkeleton } from './SearchResultsSkeleton'

interface SearchResultsProps {
  term: string
  isTyping: boolean
  onSelect: () => void
}

export const SearchResults = ({ term, isTyping, onSelect }: SearchResultsProps) => {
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

      <div></div>
    </ul>
  )
}
