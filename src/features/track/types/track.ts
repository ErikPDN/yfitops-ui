export interface Track {
  id: string
  type: 'track'
  title: string
  artist: string
  artistHandle: string
  coverUrl: string | null
  durationSeconds: number
  genre: string | null
  streamUrl: string
  permalinkUrl: string | null // URL to the track's page on the music provider's platform
  source: 'audius' // The source of the track, e.g., 'audius', 'spotify', etc.
}
