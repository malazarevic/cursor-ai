import React from 'react'
import { useKanban } from '../../hooks/useKanban'
import { Task } from '../types/activity'
import { TeamMember } from '../types/team'
import KanbanBoard from './KanbanBoard'

const KanbanBoardDemo: React.FC = () => {
  // Mock team members
  const teamMembers: TeamMember[] = [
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
  ]

  // Mock tasks
  const initialTasks: Task[] = [
    {
      id: 'task-1',
      title: 'Design user authentication flow',
      description: 'Create wireframes and mockups for login and registration pages',
      status: 'todo',
      priority: 'high',
      assigneeId: '4',
      projectId: 'project-1',
      dueDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(),
      createdAt: new Date().toISOString(),
    },
    {
      id: 'task-2',
      title: 'Implement API endpoints',
      description: 'Build REST API for user management and authentication',
      status: 'in-progress',
      priority: 'high',
      assigneeId: '3',
      projectId: 'project-1',
      dueDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
      createdAt: new Date().toISOString(),
    },
    {
      id: 'task-3',
      title: 'Setup database schema',
      description: 'Create tables and relationships for user and project data',
      status: 'completed',
      priority: 'medium',
      assigneeId: '3',
      projectId: 'project-1',
      dueDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
      createdAt: new Date().toISOString(),
    },
    {
      id: 'task-4',
      title: 'Write unit tests',
      description: 'Add comprehensive test coverage for authentication module',
      status: 'todo',
      priority: 'medium',
      assigneeId: '2',
      projectId: 'project-1',
      dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
      createdAt: new Date().toISOString(),
    },
    {
      id: 'task-5',
      title: 'Code review and refactoring',
      description: 'Review pull requests and refactor code for better maintainability',
      status: 'in-progress',
      priority: 'low',
      assigneeId: '1',
      projectId: 'project-1',
      dueDate: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000).toISOString(),
      createdAt: new Date().toISOString(),
    },
    {
      id: 'task-6',
      title: 'Update documentation',
      description: 'Document API endpoints and update README files',
      status: 'completed',
      priority: 'low',
      assigneeId: '2',
      projectId: 'project-1',
      dueDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
      createdAt: new Date().toISOString(),
    },
    {
      id: 'task-7',
      title: 'Fix responsive layout issues',
      description: 'Address mobile viewport problems on dashboard',
      status: 'todo',
      priority: 'high',
      assigneeId: '2',
      projectId: 'project-1',
      dueDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(), // Overdue
      createdAt: new Date().toISOString(),
    },
    {
      id: 'task-8',
      title: 'Optimize database queries',
      description: 'Improve query performance and add proper indexing',
      status: 'in-progress',
      priority: 'medium',
      assigneeId: '3',
      projectId: 'project-1',
      dueDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(),
      createdAt: new Date().toISOString(),
    },
  ]

  const { tasks, updateTaskStatus } = useKanban(initialTasks)

  const handleTaskClick = (taskId: string) => {
    console.log('Task clicked:', taskId)
    // Navigate to task detail page or open modal
  }

  const handleTaskStatusChange = (taskId: string, newStatus: Task['status']) => {
    console.log(`Task ${taskId} status changed to ${newStatus}`)
    updateTaskStatus(taskId, newStatus)
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <KanbanBoard
          tasks={tasks}
          teamMembers={teamMembers}
          onTaskClick={handleTaskClick}
          onTaskStatusChange={handleTaskStatusChange}
        />
      </div>
    </div>
  )
}

export default KanbanBoardDemo
