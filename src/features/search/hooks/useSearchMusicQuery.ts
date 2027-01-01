import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { useEffect } from 'react'
import { toast } from 'sonner'
import { searchMusic } from '../api'
import { getErrorMessage } from '../../../utils/get-error-message'

export const useSearchMusicQuery = (term: string, limit?: number) => {
  const query = useQuery({
    queryKey: ['music', 'search', term],
    queryFn: ({ signal }) => searchMusic(term, signal, limit),
    enabled: term.trim().length > 0,
    placeholderData: keepPreviousData,
    staleTime: 5 * 60_000, // 5 minutes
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
