import React from 'react'
import Dashboard from './Dashboard/Dashboard'
import { Task, User } from './types/dashboard'

/**
 * Demo page showcasing the Dashboard component
 * with sample tasks and data
 */

const DashboardDemo: React.FC = () => {
  const sampleTasks: Task[] = [
    {
      id: '1',
      title: 'Design new landing page',
      description:
        'Create a modern and responsive landing page design for the new product launch. Include hero section, features, and CTA.',
      status: 'in-progress',
      priority: 'high',
      dueDate: '2024-02-15',
      assignee: {
        id: '1',
        name: 'John Doe',
        avatar: 'https://i.pravatar.cc/150?img=12',
      },
      tags: ['Design', 'Frontend', 'UI/UX'],
      createdAt: '2024-02-01',
    },
    {
      id: '2',
      title: 'Implement user authentication',
      description:
        'Set up secure user authentication system with JWT tokens, password hashing, and session management.',
      status: 'todo',
      priority: 'high',
      dueDate: '2024-02-20',
      assignee: {
        id: '2',
        name: 'Jane Smith',
        avatar: 'https://i.pravatar.cc/150?img=47',
      },
      tags: ['Backend', 'Security', 'API'],
      createdAt: '2024-02-02',
    },
    {
      id: '3',
      title: 'Write API documentation',
      description:
        'Document all API endpoints with examples, request/response formats, and error codes.',
      status: 'completed',
      priority: 'medium',
      dueDate: '2024-02-10',
      assignee: {
        id: '3',
        name: 'Mike Johnson',
        avatar: 'https://i.pravatar.cc/150?img=33',
      },
      tags: ['Documentation', 'API'],
      createdAt: '2024-01-28',
    },
    {
      id: '4',
      title: 'Optimize database queries',
      description:
        'Review and optimize slow database queries. Add proper indexes and improve query performance.',
      status: 'in-progress',
      priority: 'medium',
      dueDate: '2024-02-18',
      assignee: {
        id: '1',
        name: 'John Doe',
        avatar: 'https://i.pravatar.cc/150?img=12',
      },
      tags: ['Backend', 'Database', 'Performance'],
      createdAt: '2024-02-03',
    },
    {
      id: '5',
      title: 'Setup CI/CD pipeline',
      description:
        'Configure continuous integration and deployment pipeline using GitHub Actions.',
      status: 'todo',
      priority: 'low',
      dueDate: '2024-02-25',
      tags: ['DevOps', 'CI/CD'],
      createdAt: '2024-02-04',
    },
    {
      id: '6',
      title: 'Create user onboarding flow',
      description:
        'Design and implement a smooth onboarding experience for new users with tutorials and tips.',
      status: 'in-progress',
      priority: 'medium',
      dueDate: '2024-02-22',
      assignee: {
        id: '2',
        name: 'Jane Smith',
        avatar: 'https://i.pravatar.cc/150?img=47',
      },
      tags: ['Frontend', 'UX', 'Onboarding'],
      createdAt: '2024-02-05',
    },
    {
      id: '7',
      title: 'Fix mobile responsive issues',
      description:
        'Address responsive design issues on mobile devices. Test on various screen sizes.',
      status: 'completed',
      priority: 'high',
      dueDate: '2024-02-08',
      assignee: {
        id: '3',
        name: 'Mike Johnson',
        avatar: 'https://i.pravatar.cc/150?img=33',
      },
      tags: ['Frontend', 'Mobile', 'Responsive'],
      createdAt: '2024-01-30',
    },
    {
      id: '8',
      title: 'Add unit tests',
      description:
        'Write comprehensive unit tests for critical components and functions. Aim for 80% coverage.',
      status: 'todo',
      priority: 'medium',
      dueDate: '2024-02-28',
      tags: ['Testing', 'Quality'],
      createdAt: '2024-02-06',
    },
  ]

  const sampleUser: User = {
    id: '1',
    name: 'John Doe',
    email: 'john.doe@example.com',
    avatar: 'https://i.pravatar.cc/150?img=12',
    role: 'Admin',
  }

  const handleTaskClick = (taskId: string) => {
    console.log('Task clicked:', taskId)
    // Navigate to task detail page
  }

  const handleTaskStatusChange = (taskId: string, status: Task['status']) => {
    console.log('Task status changed:', taskId, status)
    // Update task status in backend
  }

  const handleNavItemClick = (itemId: string) => {
    console.log('Navigation item clicked:', itemId)
    // Handle navigation
  }

  const handleUserMenuAction = (action: string) => {
    console.log('User menu action:', action)
    switch (action) {
      case 'profile':
        alert('Opening profile...')
        break
      case 'settings':
        alert('Opening settings...')
        break
      case 'logout':
        alert('Logging out...')
        break
      default:
        break
    }
  }

  return (
    <Dashboard
      tasks={sampleTasks}
      user={sampleUser}
      onTaskClick={handleTaskClick}
      onTaskStatusChange={handleTaskStatusChange}
      onNavItemClick={handleNavItemClick}
      onUserMenuAction={handleUserMenuAction}
    />
  )
}

export default DashboardDemo
