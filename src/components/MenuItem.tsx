import type { ReactNode } from 'react'
import { NavLink } from 'react-router-dom'

interface MenuItemProps {
  to: string
  icon: ReactNode
  label: string
}

export const MenuItem = ({ to, icon, label }: MenuItemProps) => {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `flex items-center gap-2 rounded-md px-4 py-2 text-sm font-medium transition-colors ${
          isActive ? 'bg-zinc-800 text-white' : 'text-zinc-400 hover:bg-zinc-800 hover:text-white'
        }`
      }
    >
      {icon}
      {label}
    </NavLink>
  )
}
