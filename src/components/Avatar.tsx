import { getAvatarColor } from '../utils/get-avatar-color'

interface AvatarProps {
  username?: string
  avatarUrl?: string
  size?: 'sm' | 'md' | 'lg'
}

export const Avatar = ({ username, avatarUrl, size = 'md' }: AvatarProps) => {
  username = username || 'Unknown'

  const initials = username
    .split(' ')
    .map((name) => name[0])
    .join('')
    .toUpperCase()

  const sizeClasses = {
    sm: 'w-8 h-8 text-md',
    md: 'w-12 h-12 text-base',
    lg: 'w-16 h-16 text-lg',
  }

  if (avatarUrl) {
    return (
      <img
        src={avatarUrl}
        alt={username}
        className={`rounded-full object-cover ${sizeClasses[size]}`}
      />
    )
  }

  return (
    <div
      className={`flex items-center justify-center rounded-full text-center font-semibold text-white ${getAvatarColor(username)} ${sizeClasses[size]}`}
    >
      {initials}
    </div>
  )
}
