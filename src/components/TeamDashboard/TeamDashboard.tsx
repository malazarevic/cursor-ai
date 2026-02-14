import React from 'react'
import { useDashboard } from '../../hooks/useDashboard'
import StatsCards from './StatsCards'
import ProjectOverview from './ProjectOverview'
import TeamMembers from './TeamMembers'
import ProgressChart from './ProgressChart'
import ActivityFeed from './ActivityFeed'
import QuickActions from './QuickActions'

const TeamDashboard: React.FC = () => {
  const { dashboardData, isLoading, error, refreshData } = useDashboard()

  const handleActionClick = (action: string) => {
    console.log('Action clicked:', action)
    // Handle quick actions
    switch (action) {
      case 'create-task':
        alert('Create Task clicked')
        break
      case 'create-project':
        alert('Create Project clicked')
        break
      case 'invite-member':
        alert('Invite Team Member clicked')
        break
      case 'view-reports':
        alert('View Reports clicked')
        break
      default:
        break
    }
  }

  const handleProjectClick = (projectId: string) => {
    console.log('Project clicked:', projectId)
    // Navigate to project detail page
  }

  const handleMemberClick = (memberId: string) => {
    console.log('Member clicked:', memberId)
    // Navigate to member profile
  }

  const handleActivityClick = (activityId: string) => {
    console.log('Activity clicked:', activityId)
    // Navigate to activity detail
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">Loading dashboard...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 dark:text-red-400 mb-4">{error}</p>
          <button
            onClick={refreshData}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Retry
          </button>
        </div>
      </div>
    )
  }

  if (!dashboardData) {
    return null
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8 px-4">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Team Dashboard
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mt-1">
              Welcome back! Here's what's happening with your team.
            </p>
          </div>
          <button
            onClick={refreshData}
            className="px-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200"
            aria-label="Refresh dashboard"
          >
            <svg
              className="w-4 h-4 inline-block mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
              />
            </svg>
            Refresh
          </button>
        </div>

        {/* Stats Cards */}
        <StatsCards stats={dashboardData.stats} />

        {/* Quick Actions */}
        <QuickActions onActionClick={handleActionClick} />

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - 2/3 width */}
          <div className="lg:col-span-2 space-y-6">
            {/* Progress Chart */}
            <ProgressChart
              stats={dashboardData.stats}
              tasks={dashboardData.tasks}
            />

            {/* Project Overview */}
            <ProjectOverview
              projects={dashboardData.projects}
              onProjectClick={handleProjectClick}
            />
          </div>

          {/* Right Column - 1/3 width */}
          <div className="space-y-6">
            {/* Team Members */}
            <TeamMembers
              members={dashboardData.teamMembers}
              onMemberClick={handleMemberClick}
            />

            {/* Activity Feed */}
            <ActivityFeed
              activities={dashboardData.activities}
              onActivityClick={handleActivityClick}
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default TeamDashboard
