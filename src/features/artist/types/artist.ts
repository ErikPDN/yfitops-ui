export interface Artist {
  id: string
  type: 'artist'
  name: string
  handle: string
  avatarUrl: string | null
  followerCount: number
  verified: boolean
  permalinkUrl: string
  source: 'audius'
}
