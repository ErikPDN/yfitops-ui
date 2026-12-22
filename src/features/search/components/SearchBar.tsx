import { Search, X } from 'lucide-react'

interface SearchBarProps {
  onChange: (searchTerm: string) => void
  value: string
  onFocus: () => void
  isTyping: boolean
  onInput: () => void
  onBlur: () => void
}

export const SearchBar = ({
  onChange,
  value,
  onFocus,
  isTyping,
  onInput,
  onBlur,
}: SearchBarProps) => {
  const hasValue = value.length > 0
  const handleDeleteIconClick = () => {
    onChange('')
  }

  return (
    <div className="relative max-w-md">
      <Search size={14} className="text-muted absolute top-1/2 left-4 -translate-y-1/2" />

      <input
        type="text"
        role="combobox"
        aria-label="Search"
        placeholder="What do you want to listen to?"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="bg-surface text-muted w-80 rounded-full py-3 pr-10 pl-10 text-sm leading-none outline-none"
        onFocus={onFocus}
        onInput={onInput}
        onBlur={onBlur}
      />

      <X
        size={16}
        className={`text-muted absolute top-1/2 right-4 -translate-y-1/2 transition-all hover:scale-105 hover:cursor-pointer hover:text-white ${hasValue ? 'block' : 'hidden'}`}
        onClick={handleDeleteIconClick}
      />
    </div>
  )
}
