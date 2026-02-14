import React from 'react'
import { ChartData } from '../types/analytics'

interface ChartPlaceholderProps {
  title: string
  data: ChartData
  type?: 'line' | 'bar' | 'area'
  height?: number
}

const ChartPlaceholder: React.FC<ChartPlaceholderProps> = ({
  title,
  data,
  type = 'line',
  height = 300,
}) => {
  const maxValue = Math.max(
    ...data.datasets.flatMap((dataset) => dataset.data)
  )

  const getBarHeight = (value: number) => {
    return (value / maxValue) * (height - 80)
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 border border-gray-200 dark:border-gray-700">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">
        {title}
      </h3>
      <div className="relative" style={{ height: `${height}px` }}>
        <svg
          width="100%"
          height={height}
          className="overflow-visible"
          aria-label={`Chart: ${title}`}
        >
          {/* Grid lines */}
          {[0, 1, 2, 3, 4].map((i) => (
            <line
              key={i}
              x1="0"
              y1={(height - 60) * (i / 4) + 20}
              x2="100%"
              y2={(height - 60) * (i / 4) + 20}
              stroke="currentColor"
              strokeWidth="1"
              className="text-gray-200 dark:text-gray-700"
              strokeDasharray="4 4"
            />
          ))}

          {/* Chart content */}
          {type === 'bar' ? (
            // Bar chart
            <g transform="translate(40, 20)">
              {data.labels.map((label, labelIndex) => {
                const barWidth = (100 - 80) / data.labels.length / data.datasets.length
                const spacing = (100 - 80) / data.labels.length
                return data.datasets.map((dataset, datasetIndex) => {
                  const x = (labelIndex * spacing) + (datasetIndex * barWidth) + 20
                  const barHeight = getBarHeight(dataset.data[labelIndex])
                  const y = height - 60 - barHeight
                  return (
                    <rect
                      key={`${labelIndex}-${datasetIndex}`}
                      x={`${x}%`}
                      y={y}
                      width={`${barWidth * 0.8}%`}
                      height={barHeight}
                      fill={dataset.color || '#3B82F6'}
                      rx="4"
                      className="hover:opacity-80 transition-opacity"
                    />
                  )
                })
              })}
            </g>
          ) : (
            // Line/Area chart
            data.datasets.map((dataset, datasetIndex) => {
              const points = data.labels.map((label, index) => {
                const x = (index / (data.labels.length - 1)) * (100 - 80) + 40
                const y = height - 60 - getBarHeight(dataset.data[index])
                return `${x}%,${y}`
              }).join(' ')

              return (
                <g key={datasetIndex}>
                  {type === 'area' && (
                    <polygon
                      points={`40,${height - 40} ${points} ${100 - 40},${height - 40}`}
                      fill={dataset.color || '#3B82F6'}
                      fillOpacity="0.2"
                    />
                  )}
                  <polyline
                    points={points}
                    fill="none"
                    stroke={dataset.color || '#3B82F6'}
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  {data.labels.map((label, index) => {
                    const x = (index / (data.labels.length - 1)) * (100 - 80) + 40
                    const y = height - 60 - getBarHeight(dataset.data[index])
                    return (
                      <circle
                        key={index}
                        cx={`${x}%`}
                        cy={y}
                        r="4"
                        fill={dataset.color || '#3B82F6'}
                        className="hover:r-6 transition-all"
                      />
                    )
                  })}
                </g>
              )
            })
          )}

          {/* X-axis labels */}
          <g transform={`translate(40, ${height - 40})`}>
            {data.labels.map((label, index) => {
              const x = (index / (data.labels.length - 1)) * (100 - 80)
              return (
                <text
                  key={index}
                  x={`${x}%`}
                  y="0"
                  textAnchor="middle"
                  className="text-xs fill-gray-600 dark:fill-gray-400"
                >
                  {label}
                </text>
              )
            })}
          </g>

          {/* Y-axis labels */}
          {[0, 1, 2, 3, 4].map((i) => {
            const value = Math.round((maxValue * (4 - i)) / 4)
            const y = (height - 60) * (i / 4) + 20
            return (
              <text
                key={i}
                x="35"
                y={y}
                textAnchor="end"
                className="text-xs fill-gray-600 dark:fill-gray-400"
              >
                {value.toLocaleString()}
              </text>
            )
          })}
        </svg>
      </div>
      {/* Legend */}
      {data.datasets.length > 1 && (
        <div className="flex flex-wrap gap-4 mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
          {data.datasets.map((dataset, index) => (
            <div key={index} className="flex items-center gap-2">
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: dataset.color || '#3B82F6' }}
              />
              <span className="text-sm text-gray-600 dark:text-gray-400">
                {dataset.label}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default ChartPlaceholder
