export interface Project {
  id: string
  name: string
  description: string
  progress: number
  status: 'active' | 'on-hold' | 'completed'
  startDate: string
  endDate: string
  color: string
}
