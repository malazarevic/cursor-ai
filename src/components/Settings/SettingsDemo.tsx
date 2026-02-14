import React from 'react'
import SettingsPanel from './SettingsPanel'
import { SettingsData } from './types/settings'

/**
 * Demo page showcasing the Settings Panel component
 */

const SettingsDemo: React.FC = () => {
  const sampleSettings: SettingsData = {
    profile: {
      name: 'John Doe',
      email: 'john.doe@example.com',
      bio: 'Software engineer passionate about building great products.',
      location: 'San Francisco, CA',
      website: 'https://johndoe.dev',
      avatar: 'https://i.pravatar.cc/150?img=12',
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
      timezone: 'America/Los_Angeles',
    },
  }

  const handleSave = async (data: SettingsData) => {
    console.log('Saving settings:', data)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))
    alert('Settings saved successfully!')
  }

  const handleCancel = () => {
    console.log('Settings cancelled')
  }

  return (
    <SettingsPanel
      initialData={sampleSettings}
      onSave={handleSave}
      onCancel={handleCancel}
    />
  )
}

export default SettingsDemo
