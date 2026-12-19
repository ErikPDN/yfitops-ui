import { ChevronDown, ChevronLeftIcon, ChevronRightIcon, User } from 'lucide-react'
import { Avatar } from '../../components/Avatar'
import { useAuthStore } from '../../lib/store/auth-store'
import { SearchBar } from '../../components/SearchBar'
import { useState } from 'react'
import { useDebounce } from '../../hooks/useDebounce'
import { UserMenu } from '../../components/UserMenu'

export default function HeaderLayout() {
  const [searchTerm, setSearchTerm] = useState('')
  const user = useAuthStore((state) => state.user)

  const debouncedSearchTerm = useDebounce(searchTerm, 400)

  return (
    <header className="mx-8 mt-4.5 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <button
          type="button"
          className="bg-surface cursor-pointer rounded-full p-2 text-zinc-950 transition-colors hover:bg-zinc-800"
        >
          <ChevronLeftIcon size={20} className="text-foreground" />
        </button>
        <button
          type="button"
          className="bg-surface cursor-pointer rounded-full p-2 text-zinc-950 transition-colors hover:bg-zinc-800"
        >
          <ChevronRightIcon size={20} className="text-foreground" />
        </button>
      </div>

      <SearchBar value={searchTerm} onChange={(term) => setSearchTerm(term)} />

      <UserMenu username={user?.username} avatarUrl={user?.avatarUrl} />
    </header>
  )
}
