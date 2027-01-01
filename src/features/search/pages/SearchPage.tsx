import { useState } from 'react'
import { SearchFilterTabs } from '../components/SearchFilterTabs'
import { SearchAllResults } from '../components/SearchAllResults'
import { SearchTracksResults } from '../components/SearchTracksResults'
import { SearchArtistsResults } from '../components/SearchArtistsResults'
import type { SearchFilter } from '../types/search-filter.type'
import { DEFAULT_SEARCH_LIMIT } from '../../../lib/constants/default-search-limit'
import { useSearchParams } from 'react-router-dom'

export default function SearchPage() {
  const [tab, setTab] = useState<SearchFilter>('all')
  const [params] = useSearchParams()
  const q = params.get('q')?.trim() || ''

  return (
    <div className="mx-40 flex flex-1 flex-col space-y-6">
      <SearchFilterTabs activeTab={tab} onChange={setTab} />

      {tab === 'all' && (
        <SearchAllResults term={q} limit={DEFAULT_SEARCH_LIMIT} onPlay={() => {}} />
      )}
      {tab === 'tracks' && <SearchTracksResults />}
      {tab === 'artists' && <SearchArtistsResults />}
    </div>
  )
}
