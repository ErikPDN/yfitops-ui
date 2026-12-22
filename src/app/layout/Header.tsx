import { ChevronLeftIcon, ChevronRightIcon } from 'lucide-react'
import { SearchCombobox } from '../../features/search/components/SearchCombobox'
import { UserMenu } from '../../components/UserMenu'
import { useAuthStore } from '../../lib/store/auth-store'

export default function HeaderLayout() {
  const user = useAuthStore((state) => state.user)

  return (
    <header className="mx-8 mt-4.5 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <button
          type="button"
          className="bg-background/80 hover:bg-background/50 cursor-pointer rounded-full p-2 text-zinc-950 transition-colors"
        >
          <ChevronLeftIcon size={20} className="text-foreground" />
        </button>
        <button
          type="button"
          className="bg-background/80 hover:bg-background/50 cursor-pointer rounded-full p-2 text-zinc-950 transition-colors"
        >
          <ChevronRightIcon size={20} className="text-foreground" />
        </button>
      </div>

      <SearchCombobox />

      <UserMenu username={user?.username} avatarUrl={user?.avatarUrl} />
    </header>
  )
}
