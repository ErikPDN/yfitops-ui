import { Search, X } from 'lucide-react'
import { useRef, type SyntheticEvent } from 'react'

interface SearchBarProps {
  onChange: (searchTerm: string) => void
  value: string
  onFocus: () => void
  onSubmit?: () => void
  isOpen: boolean
}

export const SearchBar = ({ onChange, value, onFocus, onSubmit, isOpen }: SearchBarProps) => {
  const hasValue = value.length > 0
  const inputRef = useRef<HTMLInputElement>(null)

  const handleSubmit = (e: SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault()
    inputRef.current?.blur()
    if (onSubmit) {
      onSubmit()
    }
  }

  return (
    <form className="relative max-w-md" onSubmit={handleSubmit}>
      <Search size={14} className="text-muted absolute top-1/2 left-4 -translate-y-1/2" />

      <input
        type="text"
        role="combobox"
        aria-expanded={isOpen}
        aria-controls="search-panel"
        aria-autocomplete="list"
        aria-label="Search"
        placeholder="What do you want to listen to?"
        ref={inputRef}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="bg-surface text-muted w-80 rounded-full py-3 pr-10 pl-10 text-sm leading-none outline-none"
        onFocus={onFocus}
      />

      {hasValue && (
        <button
          type="button"
          aria-label="Clear search"
          onClick={() => onChange('')}
          className="text-muted absolute top-1/2 right-4 -translate-y-1/2 cursor-pointer hover:text-white"
        >
          <X size={16} />
        </button>
      )}
    </form>
  )
}
