export interface User {
  id: string
  username: string
  displayName: string
  bio: string
  avatar: string
  followers: number
  following: number
  posts: number
  isFollowing: boolean
  isOwnProfile: boolean
  isVerified?: boolean
  location?: string
  website?: string
  joinedDate?: string
}
