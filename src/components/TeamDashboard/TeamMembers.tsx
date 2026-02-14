import React from 'react'
import { TeamMember } from '../types/team'
import Card from '../shared/Card'
import Avatar from '../shared/Avatar'

interface TeamMembersProps {
  members: TeamMember[]
  onMemberClick?: (memberId: string) => void
}

const TeamMembers: React.FC<TeamMembersProps> = ({ members, onMemberClick }) => {
  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
          Team Members
        </h2>
        <button
          className="text-sm text-blue-600 dark:text-blue-400 hover:underline"
          aria-label="View all team members"
        >
          View All
        </button>
      </div>

      <div className="space-y-4">
        {members.length > 0 ? (
          <>
            {/* Avatar Grid */}
            <div className="flex flex-wrap gap-2 mb-4">
              {members.map((member) => (
                <Avatar
                  key={member.id}
                  src={member.avatar}
                  alt={member.name}
                  size="md"
                  showStatus
                  onClick={() => onMemberClick?.(member.id)}
                />
              ))}
            </div>

            {/* Member List */}
            <div className="space-y-3">
              {members.slice(0, 5).map((member) => (
                <div
                  key={member.id}
                  onClick={() => onMemberClick?.(member.id)}
                  className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700/50 cursor-pointer transition-colors duration-200"
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      onMemberClick?.(member.id)
                    }
                  }}
                >
                  <Avatar src={member.avatar} alt={member.name} size="md" />
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-gray-900 dark:text-white truncate">
                      {member.name}
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-400 truncate">
                      {member.role}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-gray-900 dark:text-white">
                      {member.tasksCompleted}/{member.tasksAssigned}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">tasks</p>
                  </div>
                </div>
              ))}
            </div>
          </>
        ) : (
          <div className="text-center py-8 text-gray-500 dark:text-gray-400">
            <p>No team members yet.</p>
          </div>
        )}
      </div>
    </Card>
  )
}

export default TeamMembers
