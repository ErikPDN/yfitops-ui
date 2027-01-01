interface BadgeTagProps {
  type: 'artist' | 'track'
}

export const BadgeTag = ({ type }: BadgeTagProps) => {
  return (
    <span className="bg-surface text-muted flex h-5 w-fit items-center justify-center rounded-md p-2 text-xs font-medium">
      {type === 'artist' ? 'Artist' : 'Track'}
    </span>
  )
}
