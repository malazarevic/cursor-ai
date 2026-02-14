import React from 'react'
import UserProfile from './UserProfile'
import { User } from '../types/user'

/**
 * Example usage of the UserProfile component
 * This file demonstrates how to use the component with sample data
 */

const ExampleUserProfile: React.FC = () => {
  // Example user data
  const exampleUser: User = {
    id: '1',
    username: 'johndoe',
    displayName: 'John Doe',
    bio: 'Software engineer passionate about building great user experiences. Coffee enthusiast ☕ | Open source contributor',
    avatar: 'https://i.pravatar.cc/150?img=12',
    followers: 12500,
    following: 342,
    posts: 89,
    isFollowing: false,
    isOwnProfile: false,
    isVerified: true,
    location: 'San Francisco, CA',
    website: 'https://johndoe.dev',
    joinedDate: 'January 2020',
  }

  const ownProfileUser: User = {
    id: '2',
    username: 'janedoe',
    displayName: 'Jane Doe',
    bio: 'Product designer & creative thinker. Always learning something new!',
    avatar: 'https://i.pravatar.cc/150?img=47',
    followers: 8500,
    following: 521,
    posts: 156,
    isFollowing: false,
    isOwnProfile: true,
    isVerified: false,
    location: 'New York, NY',
    website: 'https://janedoe.design',
    joinedDate: 'March 2019',
  }

  const handleFollow = async (userId: string) => {
    console.log('Following user:', userId)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))
  }

  const handleUnfollow = async (userId: string) => {
    console.log('Unfollowing user:', userId)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))
  }

  const handleMessage = (userId: string) => {
    console.log('Opening message thread for user:', userId)
    // Navigate to message thread or open modal
  }

  const handleEditProfile = () => {
    console.log('Opening edit profile modal')
    // Open edit profile modal or navigate to edit page
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-4xl mx-auto space-y-8">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Other User's Profile
          </h2>
          <UserProfile
            user={exampleUser}
            onFollow={handleFollow}
            onUnfollow={handleUnfollow}
            onMessage={handleMessage}
          />
        </div>

        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Your Own Profile
          </h2>
          <UserProfile
            user={ownProfileUser}
            onEditProfile={handleEditProfile}
          />
        </div>
      </div>
    </div>
  )
}

export default ExampleUserProfile
