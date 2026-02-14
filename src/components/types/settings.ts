export interface UserProfile {
  name: string
  email: string
  bio: string
  location: string
  website: string
  avatar: string
}

export interface NotificationSettings {
  emailNotifications: boolean
  pushNotifications: boolean
  taskReminders: boolean
  weeklyDigest: boolean
  marketingEmails: boolean
  commentNotifications: boolean
}

export interface PrivacySettings {
  profileVisibility: 'public' | 'private' | 'friends'
  showEmail: boolean
  showLocation: boolean
  allowMessages: 'everyone' | 'friends' | 'none'
  searchable: boolean
  activityStatus: boolean
}

export interface AppearanceSettings {
  theme: 'light' | 'dark' | 'system'
  fontSize: 'small' | 'medium' | 'large'
  language: string
  dateFormat: string
  timezone: string
}

export interface SettingsData {
  profile: UserProfile
  notifications: NotificationSettings
  privacy: PrivacySettings
  appearance: AppearanceSettings
}
