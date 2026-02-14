import React, { useState, useCallback } from 'react'
import { Task } from '../types/activity'
import { TeamMember } from '../types/team'
import KanbanColumn from './KanbanColumn'

interface KanbanBoardProps {
  tasks: Task[]
  teamMembers: TeamMember[]
  onTaskClick?: (taskId: string) => void
  onTaskStatusChange?: (taskId: string, newStatus: Task['status']) => void
}

type ColumnStatus = 'todo' | 'in-progress' | 'completed'

const KanbanBoard: React.FC<KanbanBoardProps> = ({
  tasks,
  teamMembers,
  onTaskClick,
  onTaskStatusChange,
}) => {
  // Map task status to columns
  // Note: 'review' status is mapped to 'in-progress' column
  const getTasksByStatus = (status: ColumnStatus): Task[] => {
    return tasks.filter((task) => {
      if (status === 'completed') {
        return task.status === 'completed'
      } else if (status === 'in-progress') {
        return task.status === 'in-progress' || task.status === 'review'
      } else {
        return task.status === status
      }
    })
  }

  const columns: Array<{ title: string; status: ColumnStatus }> = [
    { title: 'Todo', status: 'todo' },
    { title: 'In Progress', status: 'in-progress' },
    { title: 'Done', status: 'completed' },
  ]

  const handleTaskDrop = useCallback(
    (taskId: string, newStatus: Task['status']) => {
      const task = tasks.find((t) => t.id === taskId)
      if (task && task.status !== newStatus) {
        console.log(`Moving task ${taskId} from ${task.status} to ${newStatus}`)
        onTaskStatusChange?.(taskId, newStatus)
      }
    },
    [tasks, onTaskStatusChange]
  )

  return (
    <div className="w-full h-full">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          Kanban Board
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Drag and drop tasks between columns to update their status
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {columns.map((column) => (
          <KanbanColumn
            key={column.status}
            title={column.title}
            status={column.status}
            tasks={getTasksByStatus(column.status)}
            teamMembers={teamMembers}
            onTaskClick={onTaskClick}
            onTaskDrop={handleTaskDrop}
          />
        ))}
      </div>
    </div>
  )
}

export default KanbanBoard
