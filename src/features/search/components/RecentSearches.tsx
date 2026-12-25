import { useRecentSearchesQuery } from '../hooks/useRecentSearchesQuery'
import { RecentSearchesSkeleton } from './RecentSearchesSkeletons'
import { RecentSearchesItem } from './RecentSearchesItem'
import { useDeleteRecentSearchMutation } from '../hooks/useDeleteRecentSearchMutation'

interface RecentSearchesProps {
  onPick: (searchTerm: string) => void
}

export const RecentSearches = ({ onPick }: RecentSearchesProps) => {
  const { data: recentSearches, isLoading } = useRecentSearchesQuery()
  const { mutate: deleteRecentSearch } = useDeleteRecentSearchMutation()

  const handleDelete = (term: string) => {
    deleteRecentSearch(term)
  }

  if (isLoading) return <RecentSearchesSkeleton />

  if (recentSearches?.length === 0) {
    return <p className="text-muted p-3 text-center text-sm">No recent searches.</p>
  }

  return (
    <ul className="flex flex-col">
      {recentSearches?.map((item) => (
        <li key={item.term}>
          <RecentSearchesItem onPick={onPick} onDelete={handleDelete} item={item} />
        </li>
      ))}
    </ul>
  )
}
