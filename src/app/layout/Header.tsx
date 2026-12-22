import { ChevronLeftIcon, ChevronRightIcon } from 'lucide-react'
import { SearchCombobox } from '../../features/search/components/SearchCombobox'
import { UserMenu } from '../../components/UserMenu'
import { useAuthStore } from '../../lib/store/auth-store'

export default function HeaderLayout() {
  const user = useAuthStore((state) => state.user)

  return (
    <header className="mx-8 mt-4.5 flex items-center">
      <div className="flex w-full items-center justify-center gap-3">
        <SearchCombobox />
      </div>

      <SearchCombobox />

      <SearchBar value={searchTerm} onChange={(term) => setSearchTerm(term)} />

      <div className="ml-auto flex items-center gap-3">
        <UserMenu username={user?.username} avatarUrl={user?.avatarUrl} />
      </div>
    </header>
  )
}
