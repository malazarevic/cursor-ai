import React, { useState } from 'react'
import {
  SettingsData,
  UserProfile,
  NotificationSettings,
  PrivacySettings,
  AppearanceSettings,
} from '../types/settings'
import ProfileTab from './ProfileTab'
import NotificationsTab from './NotificationsTab'
import PrivacyTab from './PrivacyTab'
import AppearanceTab from './AppearanceTab'

interface SettingsPanelProps {
  initialData?: SettingsData
  onSave?: (data: SettingsData) => void
  onCancel?: () => void
}

type TabId = 'profile' | 'notifications' | 'privacy' | 'appearance'

const SettingsPanel: React.FC<SettingsPanelProps> = ({
  initialData,
  onSave,
  onCancel,
}) => {
  const [activeTab, setActiveTab] = useState<TabId>('profile')
  const [isSaving, setIsSaving] = useState(false)
  const [hasChanges, setHasChanges] = useState(false)

  const [settings, setSettings] = useState<SettingsData>(
    initialData || {
      profile: {
        name: '',
        email: '',
        bio: '',
        location: '',
        website: '',
        avatar: '',
      },
      notifications: {
        emailNotifications: true,
        pushNotifications: true,
        taskReminders: true,
        weeklyDigest: false,
        marketingEmails: false,
        commentNotifications: true,
      },
      privacy: {
        profileVisibility: 'public',
        showEmail: false,
        showLocation: true,
        allowMessages: 'everyone',
        searchable: true,
        activityStatus: true,
      },
      appearance: {
        theme: 'system',
        fontSize: 'medium',
        language: 'en',
        dateFormat: 'MM/DD/YYYY',
        timezone: 'UTC',
      },
    }
  )

  const tabs: { id: TabId; label: string; icon: React.ReactNode }[] = [
    {
      id: 'profile',
      label: 'Profile',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
          />
        </svg>
      ),
    },
    {
      id: 'notifications',
      label: 'Notifications',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
          />
        </svg>
      ),
    },
    {
      id: 'privacy',
      label: 'Privacy',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
          />
        </svg>
      ),
    },
    {
      id: 'appearance',
      label: 'Appearance',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"
          />
        </svg>
      ),
    },
  ]

  const handleProfileChange = (profile: UserProfile) => {
    setSettings((prev) => ({ ...prev, profile }))
    setHasChanges(true)
  }

  const handleNotificationsChange = (notifications: NotificationSettings) => {
    setSettings((prev) => ({ ...prev, notifications }))
    setHasChanges(true)
  }

  const handlePrivacyChange = (privacy: PrivacySettings) => {
    setSettings((prev) => ({ ...prev, privacy }))
    setHasChanges(true)
  }

  const handleAppearanceChange = (appearance: AppearanceSettings) => {
    setSettings((prev) => ({ ...prev, appearance }))
    setHasChanges(true)
  }

  const handleSave = async () => {
    setIsSaving(true)
    try {
      await onSave?.(settings)
      setHasChanges(false)
      // Show success message
    } catch (error) {
      console.error('Error saving settings:', error)
      // Show error message
    } finally {
      setIsSaving(false)
    }
  }

  const handleCancel = () => {
    if (initialData) {
      setSettings(initialData)
    }
    setHasChanges(false)
    onCancel?.()
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Settings
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Manage your account settings and preferences
          </p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden">
          {/* Tabs */}
          <div className="border-b border-gray-200 dark:border-gray-700">
            <nav
              className="flex overflow-x-auto"
              role="tablist"
              aria-label="Settings tabs"
            >
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-6 py-4 text-sm font-medium border-b-2 transition-colors duration-200 whitespace-nowrap ${
                    activeTab === tab.id
                      ? 'border-blue-500 text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20'
                      : 'border-transparent text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-300 hover:border-gray-300 dark:hover:border-gray-600'
                  }`}
                  role="tab"
                  aria-selected={activeTab === tab.id}
                  aria-controls={`${tab.id}-panel`}
                  id={`${tab.id}-tab`}
                >
                  {tab.icon}
                  <span>{tab.label}</span>
                </button>
              ))}
            </nav>
          </div>

          {/* Tab Panels */}
          <div className="p-6">
            {/* Profile Tab */}
            {activeTab === 'profile' && (
              <div
                id="profile-panel"
                role="tabpanel"
                aria-labelledby="profile-tab"
              >
                <ProfileTab
                  data={settings.profile}
                  onChange={handleProfileChange}
                />
              </div>
            )}

            {/* Notifications Tab */}
            {activeTab === 'notifications' && (
              <div
                id="notifications-panel"
                role="tabpanel"
                aria-labelledby="notifications-tab"
              >
                <NotificationsTab
                  data={settings.notifications}
                  onChange={handleNotificationsChange}
                />
              </div>
            )}

            {/* Privacy Tab */}
            {activeTab === 'privacy' && (
              <div
                id="privacy-panel"
                role="tabpanel"
                aria-labelledby="privacy-tab"
              >
                <PrivacyTab
                  data={settings.privacy}
                  onChange={handlePrivacyChange}
                />
              </div>
            )}

            {/* Appearance Tab */}
            {activeTab === 'appearance' && (
              <div
                id="appearance-panel"
                role="tabpanel"
                aria-labelledby="appearance-tab"
              >
                <AppearanceTab
                  data={settings.appearance}
                  onChange={handleAppearanceChange}
                />
              </div>
            )}
          </div>

          {/* Footer Actions */}
          <div className="border-t border-gray-200 dark:border-gray-700 px-6 py-4 bg-gray-50 dark:bg-gray-900/50 flex flex-col sm:flex-row justify-end gap-3">
            {onCancel && (
              <button
                onClick={handleCancel}
                className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                disabled={isSaving}
              >
                Cancel
              </button>
            )}
            <button
              onClick={handleSave}
              disabled={isSaving || !hasChanges}
              className={`px-6 py-2 text-sm font-medium text-white rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
                isSaving || !hasChanges
                  ? 'bg-gray-400 dark:bg-gray-600 cursor-not-allowed'
                  : 'bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600'
              }`}
              aria-label="Save settings"
            >
              {isSaving ? (
                <span className="flex items-center gap-2">
                  <svg
                    className="animate-spin h-4 w-4"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    ></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    ></path>
                  </svg>
                  Saving...
                </span>
              ) : (
                'Save Changes'
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SettingsPanel
