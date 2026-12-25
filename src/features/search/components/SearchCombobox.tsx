import { useEffect, useRef, useState } from 'react'
import { useDebounce } from '../../../hooks/useDebounce'
import { SearchBar } from './SearchBar'
import { RecentSearches } from './RecentSearches'
import { SearchResults } from './SearchResults'
import { useNavigate } from 'react-router-dom'
import { useAddRecentSearchMutation } from '../hooks/useAddRecentSearchMutation'

export const SearchCombobox = () => {
  const [term, setTerm] = useState('')
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const debounced = useDebounce(term, 400).trim()
  const trimmed = term.trim()
  const isTyping = trimmed !== debounced
  const navigate = useNavigate()

  const { mutate: addRecentSearch, isPending } = useAddRecentSearchMutation()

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

  const submit = (raw: string) => {
    const q = raw.trim()
    if (!q) return
    addRecentSearch(q)
    setOpen(false)
    navigate(`/search?q=${encodeURIComponent(q)}`)
  }

  return (
    <div ref={ref} className="relative">
      <SearchBar
        isOpen={open}
        value={term}
        onChange={setTerm}
        onFocus={() => setOpen(true)}
        onSubmit={() => submit(term)}
      />

      {open && (
        <div
          id="search-panel"
          className="bg-surface absolute top-full mt-1 h-80 w-full scrollbar-thin overflow-y-auto rounded-lg p-2 shadow-lg"
        >
          {trimmed === '' ? (
            <RecentSearches onPick={submit} />
          ) : (
            <SearchResults
              term={debounced}
              onSelect={() => setOpen(false)}
              isTyping={isTyping}
              onSubmit={submit}
            />
          )}
        </div>
      )}
    </div>
  )
}
