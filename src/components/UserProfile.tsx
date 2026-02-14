import React, { useState } from 'react'
import { User } from '../types/user'

interface UserProfileProps {
  user: User
  onFollow?: (userId: string) => void
  onUnfollow?: (userId: string) => void
  onMessage?: (userId: string) => void
  onEditProfile?: () => void
}

const UserProfile: React.FC<UserProfileProps> = ({
  user,
  onFollow,
  onUnfollow,
  onMessage,
  onEditProfile,
}) => {
  const [isFollowing, setIsFollowing] = useState(user.isFollowing)
  const [isLoading, setIsLoading] = useState(false)

  const handleFollowClick = async () => {
    if (isLoading) return

    setIsLoading(true)
    try {
      if (isFollowing) {
        await onUnfollow?.(user.id)
        setIsFollowing(false)
      } else {
        await onFollow?.(user.id)
        setIsFollowing(true)
      }
    } catch (error) {
      console.error('Error toggling follow status:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleMessageClick = () => {
    onMessage?.(user.id)
  }

  const handleEditProfileClick = () => {
    onEditProfile?.()
  }

  const formatNumber = (num: number): string => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + 'M'
    }
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K'
    }
    return num.toString()
  }

  return (
    <article
      className="bg-white rounded-xl shadow-lg overflow-hidden max-w-4xl mx-auto"
      aria-label={`Profile for ${user.displayName}`}
    >
      {/* Header Section */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 h-32 md:h-40"></div>

      {/* Profile Content */}
      <div className="px-4 md:px-8 pb-6 md:pb-8 -mt-16 md:-mt-20">
        {/* Avatar and Action Buttons */}
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-6">
          {/* Avatar */}
          <div className="relative">
            <img
              src={user.avatar}
              alt={`${user.displayName}'s profile picture`}
              className="w-24 h-24 md:w-32 md:h-32 rounded-full border-4 border-white shadow-lg object-cover bg-gray-200"
              loading="lazy"
            />
            {user.isVerified && (
              <div
                className="absolute bottom-0 right-0 md:bottom-2 md:right-2 bg-blue-500 rounded-full p-1"
                aria-label="Verified account"
              >
                <svg
                  className="w-5 h-5 md:w-6 md:h-6 text-white"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                  aria-hidden="true"
                >
                  <path
                    fillRule="evenodd"
                    d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-2 sm:gap-3 w-full sm:w-auto">
            {user.isOwnProfile ? (
              <button
                onClick={handleEditProfileClick}
                className="flex-1 sm:flex-none px-4 md:px-6 py-2 md:py-2.5 bg-gray-900 hover:bg-gray-800 text-white font-semibold rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
                aria-label="Edit your profile"
              >
                Edit Profile
              </button>
            ) : (
              <>
                <button
                  onClick={handleFollowClick}
                  disabled={isLoading}
                  className={`flex-1 sm:flex-none px-4 md:px-6 py-2 md:py-2.5 font-semibold rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed ${
                    isFollowing
                      ? 'bg-gray-200 hover:bg-gray-300 text-gray-900 focus:ring-gray-500'
                      : 'bg-blue-600 hover:bg-blue-700 text-white focus:ring-blue-500'
                  }`}
                  aria-label={isFollowing ? `Unfollow ${user.displayName}` : `Follow ${user.displayName}`}
                  aria-pressed={isFollowing}
                >
                  {isLoading ? (
                    <span className="flex items-center justify-center gap-2">
                      <svg
                        className="animate-spin h-4 w-4"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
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
                      <span className="sr-only">Loading...</span>
                    </span>
                  ) : isFollowing ? (
                    'Following'
                  ) : (
                    'Follow'
                  )}
                </button>
                <button
                  onClick={handleMessageClick}
                  className="flex-1 sm:flex-none px-4 md:px-6 py-2 md:py-2.5 bg-gray-200 hover:bg-gray-300 text-gray-900 font-semibold rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
                  aria-label={`Send message to ${user.displayName}`}
                >
                  Message
                </button>
              </>
            )}
          </div>
        </div>

        {/* User Info */}
        <div className="mb-4">
          <div className="flex items-center gap-2 mb-1">
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
              {user.displayName}
            </h1>
            {user.isVerified && (
              <svg
                className="w-6 h-6 md:w-7 md:h-7 text-blue-500"
                fill="currentColor"
                viewBox="0 0 20 20"
                aria-label="Verified account"
              >
                <path
                  fillRule="evenodd"
                  d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clipRule="evenodd"
                />
              </svg>
            )}
          </div>
          <p className="text-gray-500 text-sm md:text-base mb-3">
            @{user.username}
          </p>

          {/* Bio */}
          {user.bio && (
            <p className="text-gray-800 text-sm md:text-base mb-4 leading-relaxed whitespace-pre-wrap">
              {user.bio}
            </p>
          )}

          {/* Additional Info */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 text-sm text-gray-600 mb-4">
            {user.location && (
              <div className="flex items-center gap-1.5">
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
                <span>{user.location}</span>
              </div>
            )}
            {user.website && (
              <a
                href={user.website}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-blue-600 hover:text-blue-700 hover:underline transition-colors"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"
                  />
                </svg>
                <span className="truncate max-w-[200px]">{user.website.replace(/^https?:\/\//, '')}</span>
              </a>
            )}
            {user.joinedDate && (
              <div className="flex items-center gap-1.5">
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
                <span>Joined {user.joinedDate}</span>
              </div>
            )}
          </div>
        </div>

        {/* Stats */}
        <div className="flex gap-4 md:gap-8 pt-4 border-t border-gray-200">
          <button
            className="text-left hover:underline focus:outline-none focus:underline"
            aria-label={`${user.posts} posts`}
          >
            <span className="block text-lg md:text-xl font-bold text-gray-900">
              {formatNumber(user.posts)}
            </span>
            <span className="text-sm md:text-base text-gray-600">Posts</span>
          </button>
          <button
            className="text-left hover:underline focus:outline-none focus:underline"
            aria-label={`${user.followers} followers`}
          >
            <span className="block text-lg md:text-xl font-bold text-gray-900">
              {formatNumber(user.followers)}
            </span>
            <span className="text-sm md:text-base text-gray-600">Followers</span>
          </button>
          <button
            className="text-left hover:underline focus:outline-none focus:underline"
            aria-label={`${user.following} following`}
          >
            <span className="block text-lg md:text-xl font-bold text-gray-900">
              {formatNumber(user.following)}
            </span>
            <span className="text-sm md:text-base text-gray-600">Following</span>
          </button>
        </div>
      </div>
    </article>
  )
}

export default UserProfile
