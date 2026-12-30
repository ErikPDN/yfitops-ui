import { Search } from 'lucide-react'

interface SearchBarProps {
  onChange: (searchTerm: string) => void
  value: string
}

export const SearchBar = ({ onChange, value }: SearchBarProps) => {
  return (
    <div className="relative max-w-md">
      <Search size={14} className="text-muted absolute top-1/2 left-4 -translate-y-1/2" />

      <input
        type="text"
        aria-label="Search"
        placeholder="What do you want to listen to?"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="bg-surface text-muted w-80 rounded-full py-3 pr-4 pl-10 text-sm leading-none outline-none"
      />
    </div>
  )
}
