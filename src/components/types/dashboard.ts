export interface Task {
  id: string
  title: string
  description: string
  status: 'todo' | 'in-progress' | 'completed'
  priority: 'low' | 'medium' | 'high'
  dueDate?: string
  assignee?: {
    id: string
    name: string
    avatar: string
  }
  tags?: string[]
  createdAt: string
}

export interface StatWidget {
  id: string
  label: string
  value: number | string
  change?: number
  changeType?: 'increase' | 'decrease'
  icon?: React.ReactNode
  color?: string
}

export interface NavItem {
  id: string
  label: string
  icon: React.ReactNode
  href?: string
  badge?: number
  active?: boolean
}

export interface User {
  id: string
  name: string
  email: string
  avatar: string
  role?: string
}
