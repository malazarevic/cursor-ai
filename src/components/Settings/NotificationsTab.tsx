import React from 'react'
import { NotificationSettings } from '../types/settings'
import ToggleSwitch from './ToggleSwitch'

interface NotificationsTabProps {
  data: NotificationSettings
  onChange: (data: NotificationSettings) => void
}

const NotificationsTab: React.FC<NotificationsTabProps> = ({
  data,
  onChange,
}) => {
  const handleToggle = (field: keyof NotificationSettings, value: boolean) => {
    onChange({ ...data, [field]: value })
  }

  const notificationItems = [
    {
      id: 'emailNotifications' as const,
      title: 'Email Notifications',
      description: 'Receive notifications via email',
    },
    {
      id: 'pushNotifications' as const,
      title: 'Push Notifications',
      description: 'Receive push notifications in your browser',
    },
    {
      id: 'taskReminders' as const,
      title: 'Task Reminders',
      description: 'Get reminded about upcoming tasks',
    },
    {
      id: 'weeklyDigest' as const,
      title: 'Weekly Digest',
      description: 'Receive a weekly summary of your activity',
    },
    {
      id: 'marketingEmails' as const,
      title: 'Marketing Emails',
      description: 'Receive emails about new features and updates',
    },
    {
      id: 'commentNotifications' as const,
      title: 'Comment Notifications',
      description: 'Get notified when someone comments on your tasks',
    },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
          Notification Preferences
        </h2>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-6">
          Choose how you want to be notified about updates and activities
        </p>
      </div>

      <div className="space-y-4">
        {notificationItems.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors duration-200"
          >
            <div className="flex-1">
              <h3 className="text-sm font-medium text-gray-900 dark:text-white">
                {item.title}
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                {item.description}
              </p>
            </div>
            <ToggleSwitch
              checked={data[item.id]}
              onChange={(checked) => handleToggle(item.id, checked)}
              aria-label={`Toggle ${item.title}`}
            />
          </div>
        ))}
      </div>
    </div>
  )
}

export default NotificationsTab
