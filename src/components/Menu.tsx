import { Compass, Home, LibraryBig } from 'lucide-react'
import type { ReactNode } from 'react'
import { MenuItem } from './MenuItem'

interface MenuItems {
  to: string
  label: string
  icon: ReactNode
}

const menuItems: MenuItems[] = [
  {
    to: '/home',
    label: 'Home',
    icon: <Home className="text-muted mb-0.5 h-5 w-5" />,
  },
  {
    to: '/library',
    label: 'Library',
    icon: <LibraryBig className="text-muted mb-0.5 h-5 w-5" />,
  },
  {
    to: '/explore',
    label: 'Explore',
    icon: <Compass className="text-muted mb-0.5 h-5 w-5" />,
  },
]

export const Menu = () => {
  return (
    <nav className="mt-4">
      <ul className="space-y-2">
        {menuItems.map((item) => (
          <li key={item.to}>
            <MenuItem to={item.to} icon={item.icon} label={item.label} />
          </li>
        ))}
      </ul>
    </nav>
  )
}
