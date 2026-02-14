import React from 'react'
import { DashboardStats } from '../types/team'
import { Task } from '../types/activity'
import Card from '../shared/Card'

interface ProgressChartProps {
  stats: DashboardStats
  tasks: Task[]
}

const ProgressChart: React.FC<ProgressChartProps> = ({ stats, tasks }) => {
  const completionRate =
    stats.totalTasks > 0
      ? Math.round((stats.completedTasks / stats.totalTasks) * 100)
      : 0

  const getStatusDistribution = () => {
    const distribution = {
      completed: stats.completedTasks,
      inProgress: stats.inProgressTasks,
      pending: stats.pendingTasks,
    }
    const total = distribution.completed + distribution.inProgress + distribution.pending
    return total > 0
      ? {
          completed: Math.round((distribution.completed / total) * 100),
          inProgress: Math.round((distribution.inProgress / total) * 100),
          pending: Math.round((distribution.pending / total) * 100),
        }
      : { completed: 0, inProgress: 0, pending: 0 }
  }

  const distribution = getStatusDistribution()

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Completion Rate Chart */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Overall Progress
        </h3>
        <div className="flex items-center justify-center">
          <div className="relative w-48 h-48">
            <svg className="transform -rotate-90 w-48 h-48">
              <circle
                cx="96"
                cy="96"
                r="88"
                stroke="currentColor"
                strokeWidth="16"
                fill="none"
                className="text-gray-200 dark:text-gray-700"
              />
              <circle
                cx="96"
                cy="96"
                r="88"
                stroke="currentColor"
                strokeWidth="16"
                fill="none"
                strokeDasharray={`${(completionRate / 100) * 552.92} 552.92`}
                strokeLinecap="round"
                className="text-blue-600 dark:text-blue-400 transition-all duration-1000"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <p className="text-4xl font-bold text-gray-900 dark:text-white">
                  {completionRate}%
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">Complete</p>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-6 space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600 dark:text-gray-400">Completed</span>
            <span className="font-medium text-gray-900 dark:text-white">
              {stats.completedTasks}
            </span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600 dark:text-gray-400">In Progress</span>
            <span className="font-medium text-gray-900 dark:text-white">
              {stats.inProgressTasks}
            </span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600 dark:text-gray-400">Pending</span>
            <span className="font-medium text-gray-900 dark:text-white">
              {stats.pendingTasks}
            </span>
          </div>
        </div>
      </Card>

      {/* Status Distribution Chart */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Task Status Distribution
        </h3>
        <div className="space-y-4">
          {/* Completed */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
                <span className="text-sm font-medium text-gray-900 dark:text-white">
                  Completed
                </span>
              </div>
              <span className="text-sm text-gray-600 dark:text-gray-400">
                {distribution.completed}%
              </span>
            </div>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
              <div
                className="h-2 rounded-full bg-green-500 transition-all duration-500"
                style={{ width: `${distribution.completed}%` }}
                role="progressbar"
                aria-valuenow={distribution.completed}
                aria-valuemin={0}
                aria-valuemax={100}
              />
            </div>
          </div>

          {/* In Progress */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                <span className="text-sm font-medium text-gray-900 dark:text-white">
                  In Progress
                </span>
              </div>
              <span className="text-sm text-gray-600 dark:text-gray-400">
                {distribution.inProgress}%
              </span>
            </div>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
              <div
                className="h-2 rounded-full bg-blue-500 transition-all duration-500"
                style={{ width: `${distribution.inProgress}%` }}
                role="progressbar"
                aria-valuenow={distribution.inProgress}
                aria-valuemin={0}
                aria-valuemax={100}
              />
            </div>
          </div>

          {/* Pending */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                <span className="text-sm font-medium text-gray-900 dark:text-white">
                  Pending
                </span>
              </div>
              <span className="text-sm text-gray-600 dark:text-gray-400">
                {distribution.pending}%
              </span>
            </div>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
              <div
                className="h-2 rounded-full bg-yellow-500 transition-all duration-500"
                style={{ width: `${distribution.pending}%` }}
                role="progressbar"
                aria-valuenow={distribution.pending}
                aria-valuemin={0}
                aria-valuemax={100}
              />
            </div>
          </div>
        </div>
      </Card>
    </div>
  )
}

export default ProgressChart
