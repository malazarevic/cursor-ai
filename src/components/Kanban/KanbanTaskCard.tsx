import React from 'react'
import { Task } from '../types/activity'
import { TeamMember } from '../types/team'
import Card from '../shared/Card'
import Badge from '../shared/Badge'
import Avatar from '../shared/Avatar'

interface KanbanTaskCardProps {
  task: Task
  assignee?: TeamMember
  onTaskClick?: (taskId: string) => void
  draggable?: boolean
  onDragStart?: (e: React.DragEvent, taskId: string) => void
  onDragEnd?: (e: React.DragEvent) => void
}

const KanbanTaskCard: React.FC<KanbanTaskCardProps> = ({
  task,
  assignee,
  onTaskClick,
  draggable = true,
  onDragStart,
  onDragEnd,
}) => {
  const getPriorityVariant = (priority: Task['priority']): 'default' | 'warning' | 'error' => {
    switch (priority) {
      case 'high':
        return 'error'
      case 'medium':
        return 'warning'
      case 'low':
        return 'default'
      default:
        return 'default'
    }
  }

  const formatDueDate = (dueDate?: string) => {
    if (!dueDate) return null
    const date = new Date(dueDate)
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    const taskDate = new Date(date)
    taskDate.setHours(0, 0, 0, 0)
    const diffTime = taskDate.getTime() - today.getTime()
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))

    if (diffDays < 0) {
      return { text: `${Math.abs(diffDays)}d overdue`, isOverdue: true }
    } else if (diffDays === 0) {
      return { text: 'Due today', isOverdue: false }
    } else if (diffDays === 1) {
      return { text: 'Due tomorrow', isOverdue: false }
    } else {
      return { text: `Due in ${diffDays}d`, isOverdue: false }
    }
  }

  const dueDateInfo = formatDueDate(task.dueDate)

  const handleDragStart = (e: React.DragEvent) => {
    e.dataTransfer.effectAllowed = 'move'
    e.dataTransfer.setData('text/plain', task.id)
    onDragStart?.(e, task.id)
    // Add visual feedback
    e.currentTarget.classList.add('opacity-50')
  }

  const handleDragEnd = (e: React.DragEvent) => {
    e.currentTarget.classList.remove('opacity-50')
    onDragEnd?.(e)
  }

  return (
    <Card
      className="p-4 mb-3 cursor-pointer hover:shadow-lg transition-all duration-200"
      onClick={() => onTaskClick?.(task.id)}
      draggable={draggable}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <div className="flex items-start justify-between mb-2">
        <h3 className="font-semibold text-gray-900 dark:text-white text-sm flex-1 pr-2">
          {task.title}
        </h3>
        <Badge variant={getPriorityVariant(task.priority)} size="sm">
          {task.priority}
        </Badge>
      </div>

      {task.description && (
        <p className="text-xs text-gray-600 dark:text-gray-400 mb-3 line-clamp-2">
          {task.description}
        </p>
      )}

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          {assignee ? (
            <>
              <Avatar
                src={assignee.avatar}
                alt={assignee.name}
                size="sm"
                showStatus
              />
              <span className="text-xs text-gray-600 dark:text-gray-400 truncate max-w-[100px]">
                {assignee.name}
              </span>
            </>
          ) : (
            <span className="text-xs text-gray-400 dark:text-gray-500 italic">
              Unassigned
            </span>
          )}
        </div>

        {dueDateInfo && (
          <span
            className={`text-xs font-medium ${
              dueDateInfo.isOverdue
                ? 'text-red-600 dark:text-red-400'
                : 'text-gray-600 dark:text-gray-400'
            }`}
          >
            {dueDateInfo.text}
          </span>
        )}
      </div>
    </Card>
  )
}

export default KanbanTaskCard
