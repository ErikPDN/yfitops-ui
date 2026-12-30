import type { Artist } from '../../artist/types/artist'
import type { Track } from '../../track/types/track'

export interface SearchResults {
  tracks: Track[]
  artists: Artist[]
}
