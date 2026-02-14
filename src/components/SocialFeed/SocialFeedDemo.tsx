import React from 'react'
import { Post, SocialUser, Comment } from '../types/social'
import SocialFeed from './SocialFeed'

const SocialFeedDemo: React.FC = () => {
  // Mock current user
  const currentUser: SocialUser = {
    id: 'user-1',
    name: 'John Doe',
    username: 'johndoe',
    avatar: 'https://i.pravatar.cc/150?img=15',
    verified: true,
  }

  // Mock users
  const mockUsers: Record<string, SocialUser> = {
    'user-1': currentUser,
    'user-2': {
      id: 'user-2',
      name: 'Sarah Chen',
      username: 'sarahchen',
      avatar: 'https://i.pravatar.cc/150?img=12',
      verified: true,
    },
    'user-3': {
      id: 'user-3',
      name: 'Mike Johnson',
      username: 'mikej',
      avatar: 'https://i.pravatar.cc/150?img=33',
      verified: false,
    },
    'user-4': {
      id: 'user-4',
      name: 'Emily Rodriguez',
      username: 'emilyr',
      avatar: 'https://i.pravatar.cc/150?img=47',
      verified: true,
    },
  }

  // Mock initial posts
  const createMockPost = (
    id: string,
    userId: string,
    content: string,
    images?: string[],
    likes: number = 0,
    comments: Comment[] = [],
    shares: number = 0,
    liked: boolean = false,
    createdAt: string = new Date().toISOString()
  ): Post => ({
    id,
    userId,
    user: mockUsers[userId],
    content,
    images,
    createdAt,
    likes,
    comments,
    shares,
    liked,
    shared: false,
  })

  const createMockComment = (
    id: string,
    userId: string,
    content: string,
    likes: number = 0,
    liked: boolean = false,
    replies?: Comment[],
    createdAt: string = new Date().toISOString()
  ): Comment => ({
    id,
    userId,
    user: mockUsers[userId],
    content,
    createdAt,
    likes,
    liked,
    replies,
  })

  const initialPosts: Post[] = [
    createMockPost(
      'post-1',
      'user-2',
      'Just finished an amazing project! 🎉 The team did an incredible job. Can\'t wait to share more details soon.',
      ['https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800'],
      42,
      [
        createMockComment('comment-1', 'user-3', 'Congratulations! Looking forward to seeing it!', 5),
        createMockComment(
          'comment-2',
          'user-4',
          'Amazing work! 🚀',
          3,
          false,
          [createMockComment('comment-3', 'user-2', 'Thank you! 🙏', 1)]
        ),
      ],
      12,
      false,
      new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString()
    ),
    createMockPost(
      'post-2',
      'user-3',
      'Beautiful sunset from today\'s hike 🌅\n\nNature never fails to amaze me.',
      [
        'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
        'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=800',
      ],
      89,
      [createMockComment('comment-4', 'user-1', 'Stunning! Where was this?', 8)],
      23,
      true,
      new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString()
    ),
    createMockPost(
      'post-3',
      'user-4',
      'New blog post is live! Check it out if you\'re interested in React performance optimization. Link in bio 👆',
      [],
      156,
      [
        createMockComment('comment-5', 'user-2', 'Great read! Very helpful tips.', 12),
        createMockComment('comment-6', 'user-3', 'Thanks for sharing!', 4),
      ],
      45,
      false,
      new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString()
    ),
  ]

  const handlePostCreate = async (content: string, images?: File[]): Promise<Post> => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    const imageUrls = images
      ? images.map((_, i) => `https://images.unsplash.com/photo-${1500000000000 + i}?w=800`)
      : undefined

    return createMockPost(
      `post-${Date.now()}`,
      currentUser.id,
      content,
      imageUrls,
      0,
      [],
      0,
      false,
      new Date().toISOString()
    )
  }

  const handlePostLike = async (postId: string): Promise<void> => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 500))
    console.log('Post liked:', postId)
  }

  const handlePostComment = async (postId: string, comment: string): Promise<Comment> => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 800))

    return createMockComment(`comment-${Date.now()}`, currentUser.id, comment, 0, false)
  }

  const handlePostShare = async (postId: string): Promise<void> => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 500))
    console.log('Post shared:', postId)
  }

  const handleLoadMore = async (): Promise<Post[]> => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // Return empty array to simulate no more posts
    return []
  }

  const handleUserClick = (userId: string) => {
    console.log('User clicked:', userId)
    // Navigate to user profile
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="mb-6 text-center">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Social Feed
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Share your thoughts and connect with others
        </p>
      </div>

      <SocialFeed
        currentUser={currentUser}
        initialPosts={initialPosts}
        onPostCreate={handlePostCreate}
        onPostLike={handlePostLike}
        onPostComment={handlePostComment}
        onPostShare={handlePostShare}
        onLoadMore={handleLoadMore}
        onUserClick={handleUserClick}
      />
    </div>
  )
}

export default SocialFeedDemo
