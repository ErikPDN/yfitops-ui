import { useState } from 'react'
import { SearchFilterTabs } from '../components/SearchFilterTabs'
import { SearchAllResults } from '../components/SearchAllResults'
import { SearchTracksResults } from '../components/SearchTracksResults'
import { SearchArtistsResults } from '../components/SearchArtistsResults'

export default function SearchPage() {
  const [tab, setTab] = useState<'all' | 'tracks' | 'artists'>('all')

  return (
    <div className="flex flex-1 flex-col">
      <SearchFilterTabs />

      {tab === 'all' && <SearchAllResults />}
      {tab === 'tracks' && <SearchTracksResults />}
      {tab === 'artists' && <SearchArtistsResults />}
    </div>
  )
}
