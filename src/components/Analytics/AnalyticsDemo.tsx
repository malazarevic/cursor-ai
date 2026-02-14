import React from 'react'
import AnalyticsDashboard from './AnalyticsDashboard'
import { AnalyticsData, FilterOptions } from '../types/analytics'

/**
 * Demo page showcasing the Analytics Dashboard component
 */

const AnalyticsDemo: React.FC = () => {
  const sampleData: AnalyticsData = {
    kpis: [
      {
        id: 'revenue',
        title: 'Total Revenue',
        value: 125430,
        change: 12.5,
        changeType: 'increase',
        format: 'currency',
        trend: [100, 110, 105, 120, 115, 125, 130],
        icon: (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        ),
      },
      {
        id: 'users',
        title: 'Active Users',
        value: 8420,
        change: 8.2,
        changeType: 'increase',
        format: 'number',
        trend: [70, 75, 72, 78, 80, 82, 84],
        icon: (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
            />
          </svg>
        ),
      },
      {
        id: 'orders',
        title: 'Total Orders',
        value: 3420,
        change: -3.1,
        changeType: 'decrease',
        format: 'number',
        trend: [40, 38, 42, 40, 38, 36, 34],
        icon: (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
            />
          </svg>
        ),
      },
      {
        id: 'conversion',
        title: 'Conversion Rate',
        value: 3.24,
        change: 5.4,
        changeType: 'increase',
        format: 'percentage',
        trend: [2.8, 2.9, 3.0, 3.1, 3.2, 3.15, 3.24],
        icon: (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
            />
          </svg>
        ),
      },
    ],
    chartData: {
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
      datasets: [
        {
          label: 'Revenue',
          data: [12000, 19000, 15000, 25000, 22000, 30000, 28000],
          color: '#3B82F6',
        },
        {
          label: 'Expenses',
          data: [8000, 12000, 10000, 15000, 14000, 18000, 16000],
          color: '#EF4444',
        },
      ],
    },
    tableData: {
      columns: [
        { id: 'id', label: 'ID', sortable: true },
        { id: 'customer', label: 'Customer', sortable: true },
        { id: 'product', label: 'Product', sortable: true },
        { id: 'amount', label: 'Amount', sortable: true },
        { id: 'status', label: 'Status', sortable: true },
        { id: 'date', label: 'Date', sortable: true },
      ],
      rows: [
        {
          id: '1',
          customer: 'John Doe',
          product: 'Product A',
          amount: '$1,234.56',
          status: 'Completed',
          date: '2024-02-10',
        },
        {
          id: '2',
          customer: 'Jane Smith',
          product: 'Product B',
          amount: '$2,345.67',
          status: 'Pending',
          date: '2024-02-11',
        },
        {
          id: '3',
          customer: 'Mike Johnson',
          product: 'Product C',
          amount: '$987.65',
          status: 'Completed',
          date: '2024-02-12',
        },
        {
          id: '4',
          customer: 'Sarah Williams',
          product: 'Product A',
          amount: '$1,876.54',
          status: 'Completed',
          date: '2024-02-13',
        },
        {
          id: '5',
          customer: 'David Brown',
          product: 'Product B',
          amount: '$3,456.78',
          status: 'Cancelled',
          date: '2024-02-14',
        },
        {
          id: '6',
          customer: 'Emily Davis',
          product: 'Product C',
          amount: '$1,234.56',
          status: 'Completed',
          date: '2024-02-15',
        },
        {
          id: '7',
          customer: 'Chris Wilson',
          product: 'Product A',
          amount: '$2,678.90',
          status: 'Pending',
          date: '2024-02-16',
        },
        {
          id: '8',
          customer: 'Lisa Anderson',
          product: 'Product B',
          amount: '$1,543.21',
          status: 'Completed',
          date: '2024-02-17',
        },
        {
          id: '9',
          customer: 'Tom Martinez',
          product: 'Product C',
          amount: '$3,210.98',
          status: 'Completed',
          date: '2024-02-18',
        },
        {
          id: '10',
          customer: 'Amy Taylor',
          product: 'Product A',
          amount: '$1,876.54',
          status: 'Pending',
          date: '2024-02-19',
        },
        {
          id: '11',
          customer: 'Robert Lee',
          product: 'Product B',
          amount: '$2,345.67',
          status: 'Completed',
          date: '2024-02-20',
        },
        {
          id: '12',
          customer: 'Jennifer White',
          product: 'Product C',
          amount: '$1,234.56',
          status: 'Completed',
          date: '2024-02-21',
        },
      ],
    },
  }

  const handleFilterChange = (filters: FilterOptions) => {
    console.log('Filters changed:', filters)
    // In a real app, you would fetch new data based on filters
  }

  return (
    <AnalyticsDashboard data={sampleData} onFilterChange={handleFilterChange} />
  )
}

export default AnalyticsDemo
