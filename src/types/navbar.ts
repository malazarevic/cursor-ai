export interface NavItem {
  id: string
  label: string
  href: string
  icon?: React.ReactNode
  badge?: number
}

export interface User {
  id: string
  name: string
  email: string
  avatar: string
  role?: string
}

export interface NavbarProps {
  logo?: React.ReactNode | string
  navItems?: NavItem[]
  user?: User
  onNavItemClick?: (itemId: string) => void
  onSearch?: (query: string) => void
  onUserMenuAction?: (action: string) => void
  showSearch?: boolean
  className?: string
}
