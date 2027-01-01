import { useState } from 'react'
import { BadgeCheck, Dot, Heart, Music2, Pause, Play, UserRound } from 'lucide-react'
import type { SearchResult } from '../types/search-result.type'
import { BadgeTag } from './BadgeTag'

interface SearchAllResultsItemProps {
  item: SearchResult
  onPlay: (item: SearchResult) => void
}

export const SearchAllResultsItem = ({ item, onPlay }: SearchAllResultsItemProps) => {
  const [isPlaying, setIsPlaying] = useState(false)
  const [isLiked, setIsLiked] = useState(false)
  const isArtist = item.type === 'artist'
  const imageUrl = isArtist ? item.avatarUrl : item.coverUrl

  const handlePlayToggle = () => {
    if (isPlaying) {
      setIsPlaying(false)
      return
    }

    setIsPlaying(true)
    onPlay(item)
  }

  return (
    <div className="flex w-full min-w-0 items-center gap-3 rounded-md p-2.5 text-left transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:-outline-offset-2">
      <div
        className={`text-muted relative flex size-11 shrink-0 items-center justify-center overflow-hidden bg-white/10 ${
          isArtist ? 'rounded-full' : 'rounded-md'
        }`}
      >
        {imageUrl ? (
          <img
            src={imageUrl}
            alt=""
            className="size-full object-cover transition-opacity duration-200 group-hover:opacity-60"
            loading="lazy"
          />
        ) : isArtist ? (
          <UserRound size={20} aria-hidden="true" />
        ) : (
          <Music2 size={20} aria-hidden="true" />
        )}
      </div>

      <div className="grid min-w-0 flex-1 grid-cols-[minmax(0,1fr)_5rem_6rem] items-center gap-3">
        <div className="min-w-0">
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

          <p className="text-muted truncate text-xs">
            {isArtist ? (
              'Artist'
            ) : (
              <div className="flex items-center">
                <span className="cursor-pointer truncate hover:underline">{item.artist}</span>{' '}
                {/* TODO: Add link to artist page */}
              </div>
            )}
          </p>
        </div>

        <div className="flex justify-center">
          <BadgeTag type={item.type} />
        </div>

        {!isArtist && (
          <div className="flex items-center justify-end gap-2">
            <button
              type="button"
              aria-label={isLiked ? 'Unlike track' : 'Like track'}
              aria-pressed={isLiked}
              onClick={() => setIsLiked((liked) => !liked)}
              className={`cursor-pointer rounded-full px-4 transition-all ${
                isLiked ? 'text-red-500' : 'text-muted hover:text-white'
              }`}
            >
              <Heart size={18} fill={isLiked ? 'currentColor' : 'none'} aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label={isPlaying ? 'Pause track' : 'Play track'}
              aria-pressed={isPlaying}
              onClick={handlePlayToggle}
              className="flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-green-500 text-black transition-colors hover:bg-green-400"
            >
              {isPlaying ? (
                <Pause size={18} fill="currentColor" aria-hidden="true" />
              ) : (
                <Play size={18} fill="currentColor" aria-hidden="true" />
              )}
            </button>
          </div>
        )}
        {isArtist && <div aria-hidden="true" />}
      </div>
    </div>
  )
}
