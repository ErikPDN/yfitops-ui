import { ChevronDown, ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import { Avatar } from "../../components/Avatar";
import { SearchCombobox } from "../../components/SearchCombobox";
import { useAuthStore } from "../../lib/store/auth-store";

export default function HeaderLayout() {
  const [searchTerm, setSearchTerm] = useState('')
  const user = useAuthStore((state) => state.user)

  const debouncedSearchTerm = useDebounce(searchTerm, 400)

  return (
    <header className="flex items-center justify-between mx-8 mt-4.5">
      <div className="flex items-center gap-2">
        <button
          type="button"
          className="rounded-full bg-background/80 p-2 text-zinc-950 transition-colors hover:bg-background/50 cursor-pointer"
        >
          <ChevronLeftIcon size={20} className="text-foreground" />
        </button>
        <button
          type="button"
          className="rounded-full bg-background/80 p-2 text-zinc-950 transition-colors hover:bg-background/50 cursor-pointer"
        >
          <ChevronRightIcon size={20} className="text-foreground" />
        </button>
      </div>

      <SearchCombobox />

      <button
        type="button"
        className="relative flex h-10 w-37.5 px-1 cursor-pointer justify-between items-center rounded-full bg-background text-sm font-semibold text-white"
      >
        <div className="flex items-center gap-2">
          <Avatar
            username={user?.username}
            avatarUrl={user?.avatarUrl}
            size="sm"
          />
          <span className="min-w-0 flex-1 truncate text-left">
            {user?.username || "Unknown"}
          </span>
        </div>

        <ChevronDown size={14} className="mr-2 shrink-0 text-white" />
      </button>
    </header>
  )
}
