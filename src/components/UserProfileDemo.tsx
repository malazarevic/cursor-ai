import React, { useState } from 'react'
import UserProfile from './UserProfile'
import { User } from '../types/user'

/**
 * Comprehensive demo page showcasing the UserProfile component
 * with various user profiles and scenarios
 */

const UserProfileDemo: React.FC = () => {
  const [followStates, setFollowStates] = useState<Record<string, boolean>>({
    '1': false,
    '3': true,
    '5': false,
  })

  // Sample user profiles demonstrating different scenarios
  const sampleUsers: User[] = [
    {
      id: '1',
      username: 'techinfluencer',
      displayName: 'Sarah Chen',
      bio: 'Tech entrepreneur | AI researcher | Building the future one line of code at a time 🚀\n\nFounder @TechStartup | Speaker | Mentor\n\nAlways open to connecting with fellow builders!',
      avatar: 'https://i.pravatar.cc/150?img=12',
      followers: 125000,
      following: 342,
      posts: 1247,
      isFollowing: followStates['1'],
      isOwnProfile: false,
      isVerified: true,
      location: 'San Francisco, CA',
      website: 'https://sarahchen.tech',
      joinedDate: 'January 2018',
    },
    {
      id: '2',
      username: 'johndoe',
      displayName: 'John Doe',
      bio: 'Software engineer passionate about building great user experiences. Coffee enthusiast ☕ | Open source contributor',
      avatar: 'https://i.pravatar.cc/150?img=15',
      followers: 12500,
      following: 342,
      posts: 89,
      isFollowing: false,
      isOwnProfile: false,
      isVerified: true,
      location: 'San Francisco, CA',
      website: 'https://johndoe.dev',
      joinedDate: 'January 2020',
    },
    {
      id: '3',
      username: 'designerlife',
      displayName: 'Emma Rodriguez',
      bio: 'UI/UX Designer | Creative Director\n\nPassionate about creating beautiful and functional designs that make a difference.',
      avatar: 'https://i.pravatar.cc/150?img=47',
      followers: 8500,
      following: 521,
      posts: 156,
      isFollowing: followStates['3'],
      isOwnProfile: false,
      isVerified: false,
      location: 'New York, NY',
      website: 'https://emmarodriguez.design',
      joinedDate: 'March 2019',
    },
    {
      id: '4',
      username: 'janedoe',
      displayName: 'Jane Doe',
      bio: 'Product designer & creative thinker. Always learning something new!',
      avatar: 'https://i.pravatar.cc/150?img=20',
      followers: 3200,
      following: 245,
      posts: 78,
      isFollowing: false,
      isOwnProfile: true,
      isVerified: false,
      location: 'Seattle, WA',
      website: 'https://janedoe.design',
      joinedDate: 'June 2021',
    },
    {
      id: '5',
      username: 'photographer',
      displayName: 'Alex Thompson',
      bio: '📸 Travel photographer | Nature enthusiast\n\nCapturing moments, one frame at a time.\n\nAvailable for bookings worldwide.',
      avatar: 'https://i.pravatar.cc/150?img=33',
      followers: 45600,
      following: 189,
      posts: 523,
      isFollowing: followStates['5'],
      isOwnProfile: false,
      isVerified: true,
      location: 'London, UK',
      website: 'https://alexthompson.photo',
      joinedDate: 'May 2017',
    },
    {
      id: '6',
      username: 'minimaluser',
      displayName: 'Sam Wilson',
      bio: '',
      avatar: 'https://i.pravatar.cc/150?img=51',
      followers: 42,
      following: 15,
      posts: 3,
      isFollowing: false,
      isOwnProfile: false,
      isVerified: false,
      joinedDate: 'December 2023',
    },
    {
      id: '7',
      username: 'developer',
      displayName: 'Mike Johnson',
      bio: 'Full-stack developer | React enthusiast | Building awesome web apps',
      avatar: 'https://i.pravatar.cc/150?img=68',
      followers: 2340,
      following: 456,
      posts: 234,
      isFollowing: false,
      isOwnProfile: false,
      isVerified: false,
      location: 'Austin, TX',
      joinedDate: 'August 2020',
    },
  ]

  const handleFollow = async (userId: string) => {
    console.log('Following user:', userId)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setFollowStates((prev) => ({ ...prev, [userId]: true }))
  }

  const handleUnfollow = async (userId: string) => {
    console.log('Unfollowing user:', userId)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setFollowStates((prev) => ({ ...prev, [userId]: false }))
  }

  const handleMessage = (userId: string) => {
    const user = sampleUsers.find((u) => u.id === userId)
    alert(`Opening message thread with ${user?.displayName || 'user'}`)
  }

  const handleEditProfile = () => {
    alert('Opening edit profile modal')
  }

  // Update user objects with current follow states
  const usersWithFollowStates = sampleUsers.map((user) => ({
    ...user,
    isFollowing: followStates[user.id] ?? user.isFollowing,
  }))

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
            UserProfile Component Demo
          </h1>
          <p className="text-gray-600 text-sm md:text-base">
            Showcasing various user profile scenarios with different stats, verification statuses, and states
          </p>
        </div>
      </header>

      {/* Demo Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-12">
          {/* Section: Verified Influencer */}
          <section>
            <div className="mb-4">
              <h2 className="text-xl font-semibold text-gray-900 mb-1">
                Verified Influencer
              </h2>
              <p className="text-sm text-gray-600">
                High follower count, verified badge, comprehensive profile
              </p>
            </div>
            <UserProfile
              user={usersWithFollowStates[0]}
              onFollow={handleFollow}
              onUnfollow={handleUnfollow}
              onMessage={handleMessage}
            />
          </section>

          {/* Section: Regular Verified User */}
          <section>
            <div className="mb-4">
              <h2 className="text-xl font-semibold text-gray-900 mb-1">
                Regular Verified User
              </h2>
              <p className="text-sm text-gray-600">
                Verified account with moderate following, not currently following
              </p>
            </div>
            <UserProfile
              user={usersWithFollowStates[1]}
              onFollow={handleFollow}
              onUnfollow={handleUnfollow}
              onMessage={handleMessage}
            />
          </section>

          {/* Section: Already Following */}
          <section>
            <div className="mb-4">
              <h2 className="text-xl font-semibold text-gray-900 mb-1">
                Already Following
              </h2>
              <p className="text-sm text-gray-600">
                User profile showing "Following" state with gray button
              </p>
            </div>
            <UserProfile
              user={usersWithFollowStates[2]}
              onFollow={handleFollow}
              onUnfollow={handleUnfollow}
              onMessage={handleMessage}
            />
          </section>

          {/* Section: Own Profile */}
          <section>
            <div className="mb-4">
              <h2 className="text-xl font-semibold text-gray-900 mb-1">
                Your Own Profile
              </h2>
              <p className="text-sm text-gray-600">
                Shows "Edit Profile" button instead of follow/message actions
              </p>
            </div>
            <UserProfile
              user={usersWithFollowStates[3]}
              onEditProfile={handleEditProfile}
            />
          </section>

          {/* Section: Travel Photographer */}
          <section>
            <div className="mb-4">
              <h2 className="text-xl font-semibold text-gray-900 mb-1">
                Travel Photographer
              </h2>
              <p className="text-sm text-gray-600">
                Verified creator with high engagement, international location
              </p>
            </div>
            <UserProfile
              user={usersWithFollowStates[4]}
              onFollow={handleFollow}
              onUnfollow={handleUnfollow}
              onMessage={handleMessage}
            />
          </section>

          {/* Section: Minimal Profile */}
          <section>
            <div className="mb-4">
              <h2 className="text-xl font-semibold text-gray-900 mb-1">
                Minimal Profile
              </h2>
              <p className="text-sm text-gray-600">
                New user with minimal information, no bio or website
              </p>
            </div>
            <UserProfile
              user={usersWithFollowStates[5]}
              onFollow={handleFollow}
              onUnfollow={handleUnfollow}
              onMessage={handleMessage}
            />
          </section>

          {/* Section: Regular Developer */}
          <section>
            <div className="mb-4">
              <h2 className="text-xl font-semibold text-gray-900 mb-1">
                Regular Developer
              </h2>
              <p className="text-sm text-gray-600">
                Standard profile without verification, moderate activity
              </p>
            </div>
            <UserProfile
              user={usersWithFollowStates[6]}
              onFollow={handleFollow}
              onUnfollow={handleUnfollow}
              onMessage={handleMessage}
            />
          </section>
        </div>

        {/* Footer Info */}
        <footer className="mt-16 pt-8 border-t border-gray-200">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">
              Component Features Demonstrated:
            </h3>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm text-gray-600">
              <li className="flex items-start gap-2">
                <svg
                  className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
                <span>Responsive design (mobile, tablet, desktop)</span>
              </li>
              <li className="flex items-start gap-2">
                <svg
                  className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
                <span>Accessibility features (ARIA labels, keyboard navigation)</span>
              </li>
              <li className="flex items-start gap-2">
                <svg
                  className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
                <span>Verified badge support</span>
              </li>
              <li className="flex items-start gap-2">
                <svg
                  className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
                <span>Follow/Unfollow toggle with loading states</span>
              </li>
              <li className="flex items-start gap-2">
                <svg
                  className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
                <span>Number formatting (K/M for large numbers)</span>
              </li>
              <li className="flex items-start gap-2">
                <svg
                  className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
                <span>Conditional rendering (own profile vs others)</span>
              </li>
              <li className="flex items-start gap-2">
                <svg
                  className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
                <span>Optional fields (location, website, joined date)</span>
              </li>
              <li className="flex items-start gap-2">
                <svg
                  className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
                <span>Fully typed with TypeScript</span>
              </li>
            </ul>
          </div>
        </footer>
      </main>
    </div>
  )
}

export default UserProfileDemo
