export interface Task {
  id: string
  title: string
  description: string
  status: 'todo' | 'in-progress' | 'review' | 'completed'
  priority: 'low' | 'medium' | 'high'
  assigneeId: string
  projectId: string
  dueDate?: string
  createdAt: string
}

export interface Activity {
  id: string
  type: 'task_created' | 'task_completed' | 'task_assigned' | 'comment_added' | 'project_updated'
  userId: string
  userName: string
  userAvatar: string
  message: string
  timestamp: string
  relatedId?: string
}

export interface DashboardData {
  projects: import('./project').Project[]
  teamMembers: import('./team').TeamMember[]
  tasks: Task[]
  activities: Activity[]
  stats: import('./team').DashboardStats
}
