import { useEffect, useRef, useState } from 'react'
import { useDebounce } from '../../../hooks/useDebounce'
import { SearchBar } from './SearchBar'
import { RecentSearches } from './RecentSearches'
import { SearchResults } from './SearchResults'

export const SearchCombobox = () => {
  const [term, setTerm] = useState('')
  const [open, setOpen] = useState(false)
  const [isTyping, setIsTyping] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const debounced = useDebounce(term, 400).trim()

  useEffect(() => {
    if (!open) return

    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target

      if (target instanceof Node && ref.current && !ref.current.contains(target)) {
        setOpen(false)
      }
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }

    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [open])

  return (
    <div ref={ref} className="relative">
      <SearchBar
        value={term}
        onChange={setTerm}
        onFocus={() => setOpen(true)}
        isTyping={isTyping}
        onInput={() => setIsTyping(true)}
        onBlur={() => setIsTyping(false)}
      />

      {open && (
        <div className="bg-surface absolute top-full mt-1 h-80 w-full scrollbar-thin overflow-y-auto rounded-lg p-2 shadow-lg">
          {term === '' ? (
            <RecentSearches onPick={setTerm} />
          ) : (
            <SearchResults term={debounced} onSelect={() => setOpen(false)} isTyping={false} />
          )}
        </div>
      )}
    </div>
  )
}
