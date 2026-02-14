import React from 'react'
import { AppearanceSettings } from '../types/settings'

interface AppearanceTabProps {
  data: AppearanceSettings
  onChange: (data: AppearanceSettings) => void
}

const AppearanceTab: React.FC<AppearanceTabProps> = ({ data, onChange }) => {
  const handleChange = (
    field: keyof AppearanceSettings,
    value: string
  ) => {
    onChange({ ...data, [field]: value })
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
          Appearance Settings
        </h2>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-6">
          Customize the look and feel of your application
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Theme */}
        <div>
          <label
            htmlFor="theme"
            className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
          >
            Theme
          </label>
          <select
            id="theme"
            value={data.theme}
            onChange={(e) => handleChange('theme', e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            aria-label="Theme selection"
          >
            <option value="light">Light</option>
            <option value="dark">Dark</option>
            <option value="system">System Default</option>
          </select>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
            Choose your preferred color theme
          </p>
        </div>

        {/* Font Size */}
        <div>
          <label
            htmlFor="fontSize"
            className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
          >
            Font Size
          </label>
          <select
            id="fontSize"
            value={data.fontSize}
            onChange={(e) => handleChange('fontSize', e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            aria-label="Font size selection"
          >
            <option value="small">Small</option>
            <option value="medium">Medium</option>
            <option value="large">Large</option>
          </select>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
            Adjust the text size for better readability
          </p>
        </div>

        {/* Language */}
        <div>
          <label
            htmlFor="language"
            className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
          >
            Language
          </label>
          <select
            id="language"
            value={data.language}
            onChange={(e) => handleChange('language', e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            aria-label="Language selection"
          >
            <option value="en">English</option>
            <option value="es">Spanish</option>
            <option value="fr">French</option>
            <option value="de">German</option>
            <option value="ja">Japanese</option>
            <option value="zh">Chinese</option>
          </select>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
            Select your preferred language
          </p>
        </div>

        {/* Date Format */}
        <div>
          <label
            htmlFor="dateFormat"
            className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
          >
            Date Format
          </label>
          <select
            id="dateFormat"
            value={data.dateFormat}
            onChange={(e) => handleChange('dateFormat', e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            aria-label="Date format selection"
          >
            <option value="MM/DD/YYYY">MM/DD/YYYY</option>
            <option value="DD/MM/YYYY">DD/MM/YYYY</option>
            <option value="YYYY-MM-DD">YYYY-MM-DD</option>
            <option value="DD MMM YYYY">DD MMM YYYY</option>
          </select>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
            Choose your preferred date format
          </p>
        </div>

        {/* Timezone */}
        <div className="md:col-span-2">
          <label
            htmlFor="timezone"
            className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
          >
            Timezone
          </label>
          <select
            id="timezone"
            value={data.timezone}
            onChange={(e) => handleChange('timezone', e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            aria-label="Timezone selection"
          >
            <option value="UTC">UTC (Coordinated Universal Time)</option>
            <option value="America/New_York">Eastern Time (ET)</option>
            <option value="America/Chicago">Central Time (CT)</option>
            <option value="America/Denver">Mountain Time (MT)</option>
            <option value="America/Los_Angeles">Pacific Time (PT)</option>
            <option value="Europe/London">London (GMT)</option>
            <option value="Europe/Paris">Paris (CET)</option>
            <option value="Asia/Tokyo">Tokyo (JST)</option>
            <option value="Asia/Shanghai">Shanghai (CST)</option>
          </select>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
            Select your timezone for accurate time display
          </p>
        </div>
      </div>
    </div>
  )
}

export default AppearanceTab
