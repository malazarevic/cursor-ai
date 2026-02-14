import { useState, useEffect, useCallback } from 'react'
import { DashboardData } from '../components/types/activity'

export const useDashboard = () => {
  const [dashboardData, setDashboardData] = useState<DashboardData | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchDashboardData = useCallback(async () => {
    setIsLoading(true)
    setError(null)
    try {
      // Simulate API call - replace with actual API endpoint
      await new Promise((resolve) => setTimeout(resolve, 500))
      
      // Mock data - replace with actual API response
      const mockData: DashboardData = {
        projects: [
          {
            id: '1',
            name: 'Website Redesign',
            description: 'Complete redesign of company website with modern UI/UX',
            progress: 65,
            status: 'active',
            startDate: '2024-01-15',
            endDate: '2024-03-30',
            color: '#3B82F6',
          },
          {
            id: '2',
            name: 'Mobile App Development',
            description: 'Building native mobile app for iOS and Android',
            progress: 40,
            status: 'active',
            startDate: '2024-02-01',
            endDate: '2024-05-15',
            color: '#10B981',
          },
          {
            id: '3',
            name: 'API Integration',
            description: 'Integrating third-party APIs for payment processing',
            progress: 85,
            status: 'active',
            startDate: '2024-01-20',
            endDate: '2024-03-10',
            color: '#8B5CF6',
          },
        ],
        teamMembers: [
          {
            id: '1',
            name: 'Sarah Chen',
            avatar: 'https://i.pravatar.cc/150?img=12',
            role: 'Project Manager',
            email: 'sarah@example.com',
            tasksAssigned: 12,
            tasksCompleted: 8,
          },
          {
            id: '2',
            name: 'John Doe',
            avatar: 'https://i.pravatar.cc/150?img=15',
            role: 'Frontend Developer',
            email: 'john@example.com',
            tasksAssigned: 15,
            tasksCompleted: 12,
          },
          {
            id: '3',
            name: 'Emily Rodriguez',
            avatar: 'https://i.pravatar.cc/150?img=47',
            role: 'Backend Developer',
            email: 'emily@example.com',
            tasksAssigned: 10,
            tasksCompleted: 7,
          },
          {
            id: '4',
            name: 'Mike Johnson',
            avatar: 'https://i.pravatar.cc/150?img=33',
            role: 'UI/UX Designer',
            email: 'mike@example.com',
            tasksAssigned: 8,
            tasksCompleted: 6,
          },
        ],
        tasks: [],
        activities: [
          {
            id: '1',
            type: 'task_completed',
            userId: '2',
            userName: 'John Doe',
            userAvatar: 'https://i.pravatar.cc/150?img=15',
            message: 'completed task "Implement user authentication"',
            timestamp: new Date(Date.now() - 5 * 60 * 1000).toISOString(),
            relatedId: 'task-1',
          },
          {
            id: '2',
            type: 'task_created',
            userId: '1',
            userName: 'Sarah Chen',
            userAvatar: 'https://i.pravatar.cc/150?img=12',
            message: 'created task "Design landing page"',
            timestamp: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
            relatedId: 'task-2',
          },
          {
            id: '3',
            type: 'task_assigned',
            userId: '3',
            userName: 'Emily Rodriguez',
            userAvatar: 'https://i.pravatar.cc/150?img=47',
            message: 'was assigned to task "Setup database schema"',
            timestamp: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
            relatedId: 'task-3',
          },
          {
            id: '4',
            type: 'comment_added',
            userId: '4',
            userName: 'Mike Johnson',
            userAvatar: 'https://i.pravatar.cc/150?img=33',
            message: 'commented on "Design system implementation"',
            timestamp: new Date(Date.now() - 45 * 60 * 1000).toISOString(),
            relatedId: 'task-4',
          },
          {
            id: '5',
            type: 'project_updated',
            userId: '1',
            userName: 'Sarah Chen',
            userAvatar: 'https://i.pravatar.cc/150?img=12',
            message: 'updated project "Website Redesign"',
            timestamp: new Date(Date.now() - 60 * 60 * 1000).toISOString(),
            relatedId: 'project-1',
          },
        ],
        stats: {
          totalTasks: 45,
          completedTasks: 28,
          inProgressTasks: 12,
          pendingTasks: 5,
          teamMembers: 4,
          activeProjects: 3,
        },
      }

      setDashboardData(mockData)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load dashboard data')
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchDashboardData()
  }, [fetchDashboardData])

  const refreshData = useCallback(() => {
    fetchDashboardData()
  }, [fetchDashboardData])

  return {
    dashboardData,
    isLoading,
    error,
    refreshData,
  }
}
