interface UserMenuItemProps {
  isOpen: boolean
  onClose: () => void
  onSignOut: () => void
}

export const UserMenuItem = ({ isOpen, onClose, onSignOut }: UserMenuItemProps) => {
  if (!isOpen) return null

  return (
    <>
      <button
        type="button"
        onClick={onClose}
        className="fixed inset-0 z-40 cursor-default"
        aria-label="Close menu"
      />

      <div
        id="user-menu"
        role="menu"
        className="absolute top-full right-0 z-50 mt-1 w-40 rounded-md bg-[#282828] p-1 shadow-xl"
      >
        <button
          type="button"
          role="menuitem"
          onClick={onClose}
          className="w-full cursor-pointer rounded-sm px-3 py-2.5 text-left text-xs font-medium text-white transition-colors hover:bg-white/10 focus-visible:bg-white/10 focus-visible:outline-none"
        >
          Profile
        </button>
        <button
          type="button"
          role="menuitem"
          onClick={onClose}
          className="w-full cursor-pointer rounded-sm px-3 py-2.5 text-left text-xs font-medium text-white transition-colors hover:bg-white/10 focus-visible:bg-white/10 focus-visible:outline-none"
        >
          Settings
        </button>
        <div className="my-1 border-t border-white/10" />
        <button
          type="button"
          role="menuitem"
          onClick={onSignOut}
          className="w-full cursor-pointer rounded-sm px-3 py-2.5 text-left text-xs font-medium text-white transition-colors hover:bg-white/10 focus-visible:bg-white/10 focus-visible:outline-none"
        >
          Sign Out
        </button>
      </div>
    </>
  )
}
