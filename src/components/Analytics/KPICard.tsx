import React from 'react'
import { KPICard as KPICardType } from '../types/analytics'

interface KPICardProps {
  kpi: KPICardType
}

const KPICard: React.FC<KPICardProps> = ({ kpi }) => {
  const formatValue = (value: string | number, format?: string): string => {
    if (format === 'currency') {
      return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
      }).format(Number(value))
    }
    if (format === 'percentage') {
      return `${value}%`
    }
    if (format === 'number') {
      return new Intl.NumberFormat('en-US').format(Number(value))
    }
    return String(value)
  }

  const getChangeColor = (changeType: 'increase' | 'decrease') => {
    return changeType === 'increase'
      ? 'text-green-600 dark:text-green-400'
      : 'text-red-600 dark:text-red-400'
  }

  const getChangeIcon = (changeType: 'increase' | 'decrease') => {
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
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-shadow duration-200">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400">
          {kpi.title}
        </h3>
        {kpi.icon && (
          <div className="text-blue-500 dark:text-blue-400">{kpi.icon}</div>
        )}
      </div>
      <div className="flex items-baseline justify-between">
        <p className="text-3xl font-bold text-gray-900 dark:text-white">
          {formatValue(kpi.value, kpi.format)}
        </p>
        <div
          className={`flex items-center gap-1 text-sm font-medium ${getChangeColor(
            kpi.changeType
          )}`}
        >
          {getChangeIcon(kpi.changeType)}
          <span>
            {kpi.changeType === 'increase' ? '+' : ''}
            {kpi.change}%
          </span>
        </div>
      </div>
      {kpi.trend && kpi.trend.length > 0 && (
        <div className="mt-4 h-12 flex items-end gap-1">
          {kpi.trend.map((value, index) => (
            <div
              key={index}
              className="flex-1 bg-blue-500 dark:bg-blue-400 rounded-t"
              style={{
                height: `${(value / Math.max(...kpi.trend!)) * 100}%`,
                minHeight: '4px',
              }}
              aria-hidden="true"
            />
          ))}
        </div>
      )}
    </div>
  )
}

export default KPICard
