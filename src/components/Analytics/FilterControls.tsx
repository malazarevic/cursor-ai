import React from 'react'
import DateRangeSelector from './DateRangeSelector'

interface FilterControlsProps {
  dateRange: {
    start: string
    end: string
  }
  onDateRangeChange: (start: string, end: string) => void
  filters?: {
    category?: string
    status?: string
    [key: string]: any
  }
  onFilterChange?: (filters: any) => void
}

const FilterControls: React.FC<FilterControlsProps> = ({
  dateRange,
  onDateRangeChange,
  filters = {},
  onFilterChange,
}) => {
  const handleFilterChange = (key: string, value: string) => {
    onFilterChange?.({ ...filters, [key]: value })
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 border border-gray-200 dark:border-gray-700">
      <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
          Filters
        </h3>
        <div className="flex flex-wrap gap-4 w-full lg:w-auto">
          {/* Date Range */}
          <DateRangeSelector
            startDate={dateRange.start}
            endDate={dateRange.end}
            onChange={onDateRangeChange}
          />

          {/* Category Filter */}
          {filters.hasOwnProperty('category') && (
            <div>
              <label
                htmlFor="category-filter"
                className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1"
              >
                Category
              </label>
              <select
                id="category-filter"
                value={filters.category || ''}
                onChange={(e) => handleFilterChange('category', e.target.value)}
                className="px-3 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                aria-label="Filter by category"
              >
                <option value="">All Categories</option>
                <option value="sales">Sales</option>
                <option value="marketing">Marketing</option>
                <option value="support">Support</option>
                <option value="product">Product</option>
              </select>
            </div>
          )}

          {/* Status Filter */}
          {filters.hasOwnProperty('status') && (
            <div>
              <label
                htmlFor="status-filter"
                className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1"
              >
                Status
              </label>
              <select
                id="status-filter"
                value={filters.status || ''}
                onChange={(e) => handleFilterChange('status', e.target.value)}
                className="px-3 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                aria-label="Filter by status"
              >
                <option value="">All Status</option>
                <option value="active">Active</option>
                <option value="pending">Pending</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>
          )}

          {/* Clear Filters Button */}
          {(filters.category || filters.status) && (
            <div className="flex items-end">
              <button
                onClick={() => onFilterChange?.({})}
                className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-600 transition-colors duration-200"
                aria-label="Clear all filters"
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default FilterControls
