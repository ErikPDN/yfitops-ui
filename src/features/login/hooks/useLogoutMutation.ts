import { useMutation } from '@tanstack/react-query'
import { useAuthStore } from '../../../lib/store/auth-store'
import { toast } from 'sonner'
import { useNavigate } from 'react-router-dom'
import { getErrorMessage } from '../../../utils/get-error-message'
import { logout } from '../api'

export const useLogoutMutation = () => {
  const clearSession = useAuthStore((state) => state.clearSession)
  const navigate = useNavigate()

  return useMutation({
    mutationFn: logout,
    onSuccess: () => {
      clearSession()
      navigate('/login', { replace: true })
      toast.success('You have been logged out successfully.')
    },
    onError: (error) => {
      toast.error(
        getErrorMessage(error, 'An error occurred while logging out. Please try again later.'),
      )
    },
  })
}
