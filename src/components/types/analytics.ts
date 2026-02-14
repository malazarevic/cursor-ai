export interface KPICard {
  id: string
  title: string
  value: string | number
  change: number
  changeType: 'increase' | 'decrease'
  trend?: number[]
  icon?: React.ReactNode
  format?: 'currency' | 'number' | 'percentage'
}

export interface ChartData {
  labels: string[]
  datasets: {
    label: string
    data: number[]
    color?: string
  }[]
}

export interface TableColumn {
  id: string
  label: string
  sortable?: boolean
}

export interface TableRow {
  id: string
  [key: string]: any
}

export interface FilterOptions {
  dateRange: {
    start: string
    end: string
  }
  category?: string
  status?: string
  [key: string]: any
}

export interface AnalyticsData {
  kpis: KPICard[]
  chartData: ChartData
  tableData: {
    columns: TableColumn[]
    rows: TableRow[]
  }
}
