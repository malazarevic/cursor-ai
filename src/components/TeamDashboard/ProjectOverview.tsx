import React from 'react'
import { Project } from '../types/project'
import Card from '../shared/Card'
import ProjectCard from './ProjectCard'

interface ProjectOverviewProps {
  projects: Project[]
  onProjectClick?: (projectId: string) => void
}

const ProjectOverview: React.FC<ProjectOverviewProps> = ({
  projects,
  onProjectClick,
}) => {
  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
          Projects Overview
        </h2>
        <button
          className="text-sm text-blue-600 dark:text-blue-400 hover:underline"
          aria-label="View all projects"
        >
          View All
        </button>
      </div>

      <div className="space-y-4">
        {projects.length > 0 ? (
          projects.slice(0, 3).map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onClick={() => onProjectClick?.(project.id)}
            />
          ))
        ) : (
          <div className="text-center py-8 text-gray-500 dark:text-gray-400">
            <p>No projects yet. Create your first project to get started!</p>
          </div>
        )}
      </div>
    </Card>
  )
}

export default ProjectOverview
