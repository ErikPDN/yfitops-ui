import { Logomark } from '../../components/Logomark'
import { Menu } from '../../components/Menu'
import { Playlists } from '../../components/Playlists'

export default function SidebarLayout() {
  return (
    <aside className="flex h-screen w-70 flex-col space-y-8 bg-black p-5">
      <Logomark />

      <Menu />

      <Playlists />
    </aside>
  )
}
