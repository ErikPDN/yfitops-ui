import { httpClient } from '../../lib/api-client'
import type { SearchResults } from './types/search-results.interface'

export const searchMusic = async (q: string, signal: AbortSignal) => {
  const params = new URLSearchParams({ q, limit: '10' })
  const response = await httpClient.get<SearchResults>(`/music/search?${params}`, { signal })
  return response.data
}
