import { useState } from 'react'
import { SearchFilterTabs } from '../components/SearchFilterTabs'
import { SearchAllResults } from '../components/SearchAllResults'
import { SearchTracksResults } from '../components/SearchTracksResults'
import { SearchArtistsResults } from '../components/SearchArtistsResults'
import type { SearchFilter } from '../types/search-filter.type'

export default function SearchPage() {
  const [tab, setTab] = useState<SearchFilter>('all')

  return (
    <div className="mx-40 flex flex-1 flex-col space-y-4">
      <SearchFilterTabs activeTab={tab} onChange={setTab} />

      {tab === 'all' && <SearchAllResults />}
      {tab === 'tracks' && <SearchTracksResults />}
      {tab === 'artists' && <SearchArtistsResults />}
    </div>
  )
}
