import { useSearchMusicQuery } from '../hooks/useSearchMusicQuery'
import type { SearchResult } from '../types/search-result.type'
import { SearchAllResultsItem } from './SearchAllResultsItem'
import { SearchAllResultsSkeleton } from './SearchAllResultsSkeleton'

interface SearchAllResultsProps {
  term: string
  onPlay: (item: SearchResult) => void
  limit?: number
}

export const SearchAllResults = ({ term, onPlay, limit }: SearchAllResultsProps) => {
  const { data: allResults, isLoading, isError } = useSearchMusicQuery(term, limit)

  if (isLoading) return <SearchAllResultsSkeleton />
  if (isError && !allResults) return <p className="text-muted">Could not load results.</p>

  const artists = allResults?.artists ?? []
  const tracks = allResults?.tracks ?? []
  const items: SearchResult[] = [...artists.slice(0, 1), ...tracks, ...artists.slice(1)]

  if (items.length === 0) return <p className="text-muted">No results found.</p>

  return (
    <div className="flex scrollbar-thin flex-col overflow-y-auto">
      <ul>
        {items.map((item) => (
          <li key={`${item.type}:${item.id}`}>
            <SearchAllResultsItem item={item} onPlay={onPlay} />
          </li>
        ))}
      </ul>
    </div>
  )
}
