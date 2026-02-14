import React, { useState, useCallback, useEffect, useRef } from 'react'
import { Post, SocialUser, Comment } from '../types/social'
import PostCard from './PostCard'
import PostCreationForm from './PostCreationForm'
import InfiniteScrollPlaceholder from './InfiniteScrollPlaceholder'
import ErrorBoundary from './ErrorBoundary'
import { logError, createUserFriendlyError } from '../../utils/errorHandler'

interface SocialFeedProps {
  currentUser: SocialUser
  initialPosts?: Post[]
  onPostCreate?: (content: string, images?: File[]) => Promise<Post>
  onPostLike?: (postId: string) => Promise<void>
  onPostComment?: (postId: string, comment: string) => Promise<Comment>
  onPostShare?: (postId: string) => Promise<void>
  onLoadMore?: () => Promise<Post[]>
  onUserClick?: (userId: string) => void
}

const SocialFeed: React.FC<SocialFeedProps> = ({
  currentUser,
  initialPosts = [],
  onPostCreate,
  onPostLike,
  onPostComment,
  onPostShare,
  onLoadMore,
  onUserClick,
}) => {
  const [posts, setPosts] = useState<Post[]>(initialPosts)
  const [isLoading, setIsLoading] = useState(false)
  const [hasMore, setHasMore] = useState(true)
  const observerTarget = useRef<HTMLDivElement>(null)

  const handlePostCreate = useCallback(
    async (content: string, images?: File[]) => {
      if (!onPostCreate) return

      try {
        const newPost = await onPostCreate(content, images)
        setPosts((prev) => [newPost, ...prev])
      } catch (error) {
        logError(error instanceof Error ? error : new Error(String(error)), 'Post creation')
        throw new Error(createUserFriendlyError(error))
      }
    },
    [onPostCreate]
  )

  const handlePostLike = useCallback(
    async (postId: string) => {
      if (!onPostLike) return

      // Optimistic update
      setPosts((prev) =>
        prev.map((post) => {
          if (post.id === postId) {
            return {
              ...post,
              liked: !post.liked,
              likes: post.liked ? post.likes - 1 : post.likes + 1,
            }
          }
          return post
        })
      )

      try {
        await onPostLike(postId)
      } catch (error) {
        // Revert on error
        setPosts((prev) =>
          prev.map((post) => {
            if (post.id === postId) {
              return {
                ...post,
                liked: !post.liked,
                likes: post.liked ? post.likes + 1 : post.likes - 1,
              }
            }
            return post
          })
        )
        logError(error instanceof Error ? error : new Error(String(error)), 'Post like')
      }
    },
    [onPostLike]
  )

  const handlePostComment = useCallback(
    async (postId: string, comment: string) => {
      if (!onPostComment) return

      try {
        const newComment = await onPostComment(postId, comment)
        setPosts((prev) =>
          prev.map((post) => {
            if (post.id === postId) {
              return {
                ...post,
                comments: [...post.comments, newComment],
              }
            }
            return post
          })
        )
      } catch (error) {
        logError(error instanceof Error ? error : new Error(String(error)), 'Post comment')
        throw new Error(createUserFriendlyError(error))
      }
    },
    [onPostComment]
  )

  const handlePostShare = useCallback(
    async (postId: string) => {
      if (!onPostShare) return

      // Optimistic update
      setPosts((prev) =>
        prev.map((post) => {
          if (post.id === postId) {
            return {
              ...post,
              shared: !post.shared,
              shares: post.shared ? post.shares - 1 : post.shares + 1,
            }
          }
          return post
        })
      )

      try {
        await onPostShare(postId)
      } catch (error) {
        // Revert on error
        setPosts((prev) =>
          prev.map((post) => {
            if (post.id === postId) {
              return {
                ...post,
                shared: !post.shared,
                shares: post.shared ? post.shares + 1 : post.shares - 1,
              }
            }
            return post
          })
        )
        logError(error instanceof Error ? error : new Error(String(error)), 'Post share')
      }
    },
    [onPostShare]
  )

  const loadMorePosts = useCallback(async () => {
    if (!onLoadMore || isLoading || !hasMore) return

    setIsLoading(true)
    try {
      const newPosts = await onLoadMore()
      if (newPosts.length === 0) {
        setHasMore(false)
      } else {
        setPosts((prev) => [...prev, ...newPosts])
      }
    } catch (error) {
      logError(error instanceof Error ? error : new Error(String(error)), 'Load more posts')
    } finally {
      setIsLoading(false)
    }
  }, [onLoadMore, isLoading, hasMore])

  // Intersection Observer for infinite scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore && !isLoading) {
          loadMorePosts()
        }
      },
      { threshold: 0.1 }
    )

    const currentTarget = observerTarget.current
    if (currentTarget) {
      observer.observe(currentTarget)
    }

    return () => {
      if (currentTarget) {
        observer.unobserve(currentTarget)
      }
    }
  }, [hasMore, isLoading, loadMorePosts])

  return (
    <ErrorBoundary>
      <div className="max-w-2xl mx-auto px-4 py-6" role="main" aria-label="Social media feed">
        {/* Post Creation Form */}
        {onPostCreate && (
          <PostCreationForm currentUser={currentUser} onSubmit={handlePostCreate} />
        )}

        {/* Posts Feed */}
        <div className="space-y-6" role="feed" aria-label="Posts">
          {posts.map((post) => (
            <PostCard
              key={post.id}
              post={post}
              onLike={handlePostLike}
              onComment={handlePostComment}
              onShare={handlePostShare}
              onUserClick={onUserClick}
            />
          ))}
        </div>

      {/* Infinite Scroll Placeholder */}
      {onLoadMore && (
        <div ref={observerTarget}>
          <InfiniteScrollPlaceholder
            isLoading={isLoading}
            hasMore={hasMore}
            onLoadMore={loadMorePosts}
          />
        </div>
      )}

      {posts.length === 0 && (
        <div className="text-center py-12 text-gray-500 dark:text-gray-400">
          <p className="text-lg mb-2">No posts yet</p>
          <p className="text-sm">Be the first to share something!</p>
        </div>
      )}
      </div>
    </ErrorBoundary>
  )
}

export default SocialFeed
