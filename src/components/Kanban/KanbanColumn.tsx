import React from 'react'
import { Task } from '../types/activity'
import { TeamMember } from '../types/team'
import KanbanTaskCard from './KanbanTaskCard'

type ColumnStatus = 'todo' | 'in-progress' | 'completed'

interface KanbanColumnProps {
  title: string
  status: ColumnStatus
  tasks: Task[]
  teamMembers: TeamMember[]
  onTaskClick?: (taskId: string) => void
  onTaskDrop?: (taskId: string, newStatus: Task['status']) => void
  onDragOver?: (e: React.DragEvent) => void
  onDragLeave?: (e: React.DragEvent) => void
  onDrop?: (e: React.DragEvent, status: ColumnStatus) => void
}

const KanbanColumn: React.FC<KanbanColumnProps> = ({
  title,
  status,
  tasks,
  teamMembers,
  onTaskClick,
  onTaskDrop,
  onDragOver,
  onDragLeave,
  onDrop,
}) => {
  const getAssignee = (assigneeId: string): TeamMember | undefined => {
    return teamMembers.find((member) => member.id === assigneeId)
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    e.dataTransfer.dropEffect = 'move'
    onDragOver?.(e)
    // Add visual feedback
    e.currentTarget.classList.add('bg-blue-50', 'dark:bg-blue-900/20')
  }

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    e.currentTarget.classList.remove('bg-blue-50', 'dark:bg-blue-900/20')
    onDragLeave?.(e)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    e.currentTarget.classList.remove('bg-blue-50', 'dark:bg-blue-900/20')
    
    const taskId = e.dataTransfer.getData('text/plain')
    if (taskId) {
      // Map column status to task status
      const taskStatus: Task['status'] = status === 'completed' ? 'completed' : status
      onTaskDrop?.(taskId, taskStatus)
      onDrop?.(e, status)
    }
  }

  return (
    <div className="flex-1 min-w-0">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md border border-gray-200 dark:border-gray-700 h-full flex flex-col">
        {/* Column Header */}
        <div className="px-4 py-3 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold text-gray-900 dark:text-white">{title}</h2>
            <span className="bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 text-xs font-medium px-2 py-1 rounded-full">
              {tasks.length}
            </span>
          </div>
        </div>

        {/* Column Content - Drop Zone */}
        <div
          className="flex-1 p-4 overflow-y-auto min-h-[400px] transition-colors duration-200"
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >
          {tasks.length > 0 ? (
            <div className="space-y-2">
              {tasks.map((task) => {
                const assignee = getAssignee(task.assigneeId)
                return (
                  <KanbanTaskCard
                    key={task.id}
                    task={task}
                    assignee={assignee}
                    onTaskClick={onTaskClick}
                    draggable
                  />
                )
              })}
            </div>
          ) : (
            <div className="flex items-center justify-center h-full min-h-[300px] border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg">
              <p className="text-sm text-gray-400 dark:text-gray-500">
                Drop tasks here
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default KanbanColumn
