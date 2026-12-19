import { ChevronDown, ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import { Avatar } from "../../components/Avatar";
import { SearchCombobox } from "../../components/SearchCombobox";
import { useAuthStore } from "../../lib/store/auth-store";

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

      <SearchCombobox />

      <UserMenu username={user?.username} avatarUrl={user?.avatarUrl} />
    </header>
  )
}
