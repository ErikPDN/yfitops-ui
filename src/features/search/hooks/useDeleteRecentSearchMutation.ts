import { useMutation, useQueryClient } from '@tanstack/react-query'
import { getErrorMessage } from '../../../utils/get-error-message'
import { toast } from 'sonner'
import { deleteRecentSearch } from '../api'

export const useDeleteRecentSearchMutation = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (term: string) => deleteRecentSearch(term),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['recent-searches'] })
      toast.success('Recent search deleted successfully.')
    },
    onError: (error) => {
      toast.error(
        getErrorMessage(
          error,
          'Occurred an error while deleting the recent search. Please try again later.',
        ),
      )
    },
  })
}
