import React from 'react'
import { Project } from '../types/project'
import Card from '../shared/Card'
import Badge from '../shared/Badge'

interface ProjectCardProps {
  project: Project
  onClick?: () => void
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, onClick }) => {
  const getStatusVariant = (status: Project['status']): 'default' | 'success' | 'warning' | 'info' => {
    switch (status) {
      case 'active':
        return 'success'
      case 'on-hold':
        return 'warning'
      case 'completed':
        return 'info'
      default:
        return 'default'
    }
  }

  return (
    <Card
      onClick={onClick}
      className="p-4"
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onClick?.()
        }
      }}
    >
      <div className="flex items-start justify-between mb-2">
        <div className="flex items-center gap-3">
          <div
            className="w-3 h-3 rounded-full"
            style={{ backgroundColor: project.color }}
            aria-hidden="true"
          />
          <h3 className="font-semibold text-gray-900 dark:text-white">
            {project.name}
          </h3>
        </div>
        <Badge variant={getStatusVariant(project.status)}>
          {project.status}
        </Badge>
      </div>

      <p className="text-sm text-gray-600 dark:text-gray-400 mb-3 line-clamp-2">
        {project.description}
      </p>

      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs text-gray-600 dark:text-gray-400">
          <span>Progress</span>
          <span className="font-medium">{project.progress}%</span>
        </div>
        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
          <div
            className="h-2 rounded-full transition-all duration-300"
            style={{
              width: `${project.progress}%`,
              backgroundColor: project.color,
            }}
            role="progressbar"
            aria-valuenow={project.progress}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={`${project.name} progress: ${project.progress}%`}
          />
        </div>
      </div>
    </Card>
  )
}

export default ProjectCard
