import React from 'react'
import { PrivacySettings } from '../types/settings'
import ToggleSwitch from './ToggleSwitch'

interface PrivacyTabProps {
  data: PrivacySettings
  onChange: (data: PrivacySettings) => void
}

const PrivacyTab: React.FC<PrivacyTabProps> = ({ data, onChange }) => {
  const handleToggle = (field: keyof PrivacySettings, value: boolean) => {
    onChange({ ...data, [field]: value })
  }

  const handleSelectChange = (
    field: keyof PrivacySettings,
    value: string
  ) => {
    onChange({ ...data, [field]: value } as PrivacySettings)
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
          Privacy Settings
        </h2>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-6">
          Control who can see your information and how you interact with others
        </p>
      </div>

      {/* Profile Visibility */}
      <div>
        <label
          htmlFor="profileVisibility"
          className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
        >
          Profile Visibility
        </label>
        <select
          id="profileVisibility"
          value={data.profileVisibility}
          onChange={(e) =>
            handleSelectChange('profileVisibility', e.target.value)
          }
          className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          aria-label="Profile visibility setting"
        >
          <option value="public">Public - Anyone can view</option>
          <option value="private">Private - Only you can view</option>
          <option value="friends">Friends - Only friends can view</option>
        </select>
        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
          Control who can see your profile
        </p>
      </div>

      {/* Toggle Settings */}
      <div className="space-y-4">
        <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
          <div className="flex-1">
            <h3 className="text-sm font-medium text-gray-900 dark:text-white">
              Show Email Address
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              Allow others to see your email address
            </p>
          </div>
          <ToggleSwitch
            checked={data.showEmail}
            onChange={(checked) => handleToggle('showEmail', checked)}
            aria-label="Toggle show email address"
          />
        </div>

        <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
          <div className="flex-1">
            <h3 className="text-sm font-medium text-gray-900 dark:text-white">
              Show Location
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              Display your location on your profile
            </p>
          </div>
          <ToggleSwitch
            checked={data.showLocation}
            onChange={(checked) => handleToggle('showLocation', checked)}
            aria-label="Toggle show location"
          />
        </div>

        <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
          <div className="flex-1">
            <h3 className="text-sm font-medium text-gray-900 dark:text-white">
              Searchable Profile
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              Allow others to find you through search
            </p>
          </div>
          <ToggleSwitch
            checked={data.searchable}
            onChange={(checked) => handleToggle('searchable', checked)}
            aria-label="Toggle searchable profile"
          />
        </div>

        <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
          <div className="flex-1">
            <h3 className="text-sm font-medium text-gray-900 dark:text-white">
              Activity Status
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              Show when you're online or recently active
            </p>
          </div>
          <ToggleSwitch
            checked={data.activityStatus}
            onChange={(checked) => handleToggle('activityStatus', checked)}
            aria-label="Toggle activity status"
          />
        </div>
      </div>

      {/* Message Settings */}
      <div>
        <label
          htmlFor="allowMessages"
          className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
        >
          Who Can Message You
        </label>
        <select
          id="allowMessages"
          value={data.allowMessages}
          onChange={(e) => handleSelectChange('allowMessages', e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          aria-label="Who can message you setting"
        >
          <option value="everyone">Everyone</option>
          <option value="friends">Friends Only</option>
          <option value="none">No One</option>
        </select>
        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
          Control who can send you messages
        </p>
      </div>
    </div>
  )
}

export default PrivacyTab
