import { useMutation, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import { getErrorMessage } from '../../../utils/get-error-message'
import { addRecentSearch } from '../api'

export const useAddRecentSearchMutation = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (term: string) => addRecentSearch(term),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['recent-searches'] })
    },
    onError: (error) => {
      toast.error(
        getErrorMessage(
          error,
          'Occurred an error while adding the recent search. Please try again later.',
        ),
      )
    },
  })
}
