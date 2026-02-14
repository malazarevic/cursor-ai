import React, { useState } from 'react'
import KPICard from './KPICard'
import ChartPlaceholder from './ChartPlaceholder'
import DataTable from './DataTable'
import FilterControls from './FilterControls'
import { AnalyticsData, FilterOptions } from '../types/analytics'

interface AnalyticsDashboardProps {
  data: AnalyticsData
  onFilterChange?: (filters: FilterOptions) => void
}

const AnalyticsDashboard: React.FC<AnalyticsDashboardProps> = ({
  data,
  onFilterChange,
}) => {
  const [filters, setFilters] = useState<FilterOptions>({
    dateRange: {
      start: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)
        .toISOString()
        .split('T')[0],
      end: new Date().toISOString().split('T')[0],
    },
    category: '',
    status: '',
  })

  const handleDateRangeChange = (start: string, end: string) => {
    const newFilters = {
      ...filters,
      dateRange: { start, end },
    }
    setFilters(newFilters)
    onFilterChange?.(newFilters)
  }

  const handleFilterChange = (newFilters: any) => {
    const updatedFilters = { ...filters, ...newFilters }
    setFilters(updatedFilters)
    onFilterChange?.(updatedFilters)
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8 px-4">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Analytics Dashboard
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Monitor your key metrics and performance indicators
          </p>
        </div>

        {/* Filter Controls */}
        <FilterControls
          dateRange={filters.dateRange}
          onDateRangeChange={handleDateRangeChange}
          filters={filters}
          onFilterChange={handleFilterChange}
        />

        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {data.kpis.map((kpi) => (
            <KPICard key={kpi.id} kpi={kpi} />
          ))}
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ChartPlaceholder
            title="Revenue Trend"
            data={data.chartData}
            type="line"
            height={300}
          />
          <ChartPlaceholder
            title="Sales by Category"
            data={data.chartData}
            type="bar"
            height={300}
          />
        </div>

        {/* Data Table */}
        <DataTable
          title="Recent Transactions"
          columns={data.tableData.columns}
          rows={data.tableData.rows}
          pageSize={10}
        />
      </div>
    </div>
  )
}

export default AnalyticsDashboard
