import { BadgeCheck, Music2, UserRound } from 'lucide-react'
import type { SearchResult } from '../types/search-result.type'

interface SearchResultsItemProps {
  item: SearchResult
  onSelect: () => void
}

export const SearchResultsItem = ({ item, onSelect }: SearchResultsItemProps) => {
  const isArtist = item.type === 'artist'
  const imageUrl = isArtist ? item.avatarUrl : item.coverUrl

  return (
    <button
      type="button"
      onClick={onSelect}
      className="focus-visible:outline-accent flex w-full min-w-0 cursor-pointer items-center gap-3 rounded-md p-2 text-left transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:-outline-offset-2"
    >
      <div
        className={`text-muted flex size-11 shrink-0 items-center justify-center overflow-hidden bg-white/10 ${
          isArtist ? 'rounded-full' : 'rounded-md'
        }`}
      >
        {imageUrl ? (
          <img src={imageUrl} alt="" className="size-full object-cover" loading="lazy" />
        ) : isArtist ? (
          <UserRound size={20} aria-hidden="true" />
        ) : (
          <Music2 size={20} aria-hidden="true" />
        )}
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex min-w-0 items-center gap-1.5">
          <span className="truncate text-sm font-medium text-white">
            {isArtist ? item.name : item.title}
          </span>
          {isArtist && item.verified && (
            <BadgeCheck
              size={15}
              className="text-accent shrink-0f mb-0.5"
              role="img"
              aria-label="Verified artist"
            />
          )}
        </div>

        <p className="text-muted truncate text-xs">{isArtist ? 'Artist' : item.artist}</p>
      </div>
    </button>
  )
}
