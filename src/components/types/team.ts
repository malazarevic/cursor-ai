export interface TeamMember {
  id: string
  name: string
  avatar: string
  role: string
  email: string
  tasksAssigned: number
  tasksCompleted: number
}

export interface DashboardStats {
  totalTasks: number
  completedTasks: number
  inProgressTasks: number
  pendingTasks: number
  teamMembers: number
  activeProjects: number
}
