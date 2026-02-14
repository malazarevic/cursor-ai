import React from 'react'
import { StatWidget as StatWidgetType } from '../types/dashboard'

interface StatWidgetProps {
  stat: StatWidgetType
}

const StatWidget: React.FC<StatWidgetProps> = ({ stat }) => {
  const getChangeColor = (changeType?: 'increase' | 'decrease') => {
    if (!changeType) return 'text-gray-500 dark:text-gray-400'
    return changeType === 'increase'
      ? 'text-green-600 dark:text-green-400'
      : 'text-red-600 dark:text-red-400'
  }

  const getChangeIcon = (changeType?: 'increase' | 'decrease') => {
    if (!changeType) return null
    return changeType === 'increase' ? (
      <svg
        className="w-4 h-4"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
        />
      </svg>
    ) : (
      <svg
        className="w-4 h-4"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6"
        />
      </svg>
    )
  }

  return (
    <div
      className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-shadow duration-200"
      role="region"
      aria-label={`Statistic: ${stat.label}`}
    >
      <div className="flex items-center justify-between mb-2">
        <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
          {stat.label}
        </p>
        {stat.icon && (
          <div className={`${stat.color || 'text-blue-500'} dark:text-blue-400`}>
            {stat.icon}
          </div>
        )}
      </div>
      <div className="flex items-baseline justify-between">
        <p className="text-2xl font-bold text-gray-900 dark:text-white">
          {stat.value}
        </p>
        {stat.change !== undefined && (
          <div
            className={`flex items-center gap-1 text-sm font-medium ${getChangeColor(
              stat.changeType
            )}`}
          >
            {getChangeIcon(stat.changeType)}
            <span>
              {stat.changeType === 'increase' ? '+' : ''}
              {stat.change}%
            </span>
          </div>
        )}
      </div>
    </div>
  )
}

export default StatWidget
