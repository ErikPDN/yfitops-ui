import { ChevronDown, ChevronLeftIcon, ChevronRightIcon } from 'lucide-react'
import { Avatar } from '../../components/Avatar'
import { useAuthStore } from '../../lib/store/auth-store'
import { SearchBar } from '../../components/SearchBar'
import { useState } from 'react'
import { useDebounce } from '../../hooks/useDebounce'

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

      <button
        type="button"
        className="bg-surface relative flex h-10 w-37.5 cursor-pointer items-center justify-between rounded-full px-1 text-sm font-semibold text-white"
      >
        <div className="flex items-center gap-2">
          <Avatar username={user?.username} avatarUrl={user?.avatarUrl} size="sm" />
          <span className="min-w-0 flex-1 truncate text-left">{user?.username || 'Unknown'}</span>
        </div>

        <ChevronDown size={14} className="mr-2 shrink-0 text-white" />
      </button>
    </header>
  )
}
