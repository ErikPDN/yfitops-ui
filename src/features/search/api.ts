import { httpClient } from '../../lib/api-client'
import type { RecentSearchItem } from './types/recent-search-item'
import type { SearchResults } from './types/search-results.interface'

export const searchMusic = async (q: string, signal: AbortSignal, limit?: number) => {
  const params = new URLSearchParams({ q })

  if (limit !== undefined) {
    params.set('limit', String(limit))
  }

  const response = await httpClient.get<SearchResults>(`/music/search?${params}`, { signal })

  return response.data
}

export const getRecentSearches = async () => {
  const response = await httpClient.get<RecentSearchItem[]>(`/music/recent-searches`)
  return response.data
}

export const addRecentSearch = async (term: string) => {
  await httpClient.post(`/music/recent-searches`, { term })
}

export const deleteRecentSearch = async (term: string) => {
  await httpClient.delete(`/music/recent-searches/item?term=${term}`)
}
