import { useQuery } from '@tanstack/react-query'
import { getErrorMessage } from '../../../utils/get-error-message'
import { toast } from 'sonner'
import { useEffect } from 'react'
import { getRecentSearches } from '../api'

export const useRecentSearchesQuery = () => {
  const query = useQuery({
    queryKey: ['recent-searches'],
    queryFn: getRecentSearches,
    staleTime: 5 * 60 * 1000, // 5 minutes
  })

  useEffect(() => {
    if (!query.isError) return

    toast.error(
      getErrorMessage(
        query.error,
        'An error occurred while searching for music. Please try again later.',
      ),
    )
  }, [query.error, query.isError])

  return query
}
