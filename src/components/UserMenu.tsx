import { ChevronDown } from 'lucide-react'
import { Avatar } from './Avatar'
import { UserMenuItem } from './UserMenuItem'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuthStore } from '../lib/store/auth-store'

interface UserMenuProps {
  username?: string
  avatarUrl?: string
}

export const UserMenu = ({ username, avatarUrl }: UserMenuProps) => {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const navigate = useNavigate()
  const clearSession = useAuthStore((state) => state.clearSession)

  const handleSignOut = () => {
    clearSession()
    navigate('/login', { replace: true })
  }

  return (
    <div className="relative z-50">
      <button
        type="button"
        onClick={() => setIsModalOpen((isOpen) => !isOpen)}
        className="bg-surface relative flex h-10 w-37.5 cursor-pointer items-center justify-between rounded-full px-1 text-sm font-semibold text-white"
        aria-haspopup="menu"
        aria-expanded={isModalOpen}
        aria-controls="user-menu"
      >
        <div className="flex items-center gap-2">
          <Avatar username={username} avatarUrl={avatarUrl} size="sm" />
          <span className="min-w-0 flex-1 truncate text-left">{username || 'Unknown'}</span>
        </div>

        <ChevronDown size={14} className="mr-2 shrink-0 text-white" />
      </button>

      <UserMenuItem
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSignOut={handleSignOut}
      />
    </div>
  )
}
