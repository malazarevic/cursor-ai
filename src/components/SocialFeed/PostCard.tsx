import React, { useState, memo } from 'react'
import { Post } from '../types/social'
import Card from '../shared/Card'
import Avatar from '../shared/Avatar'
import CommentThread from './CommentThread'
import { logError } from '../../utils/errorHandler'

interface PostCardProps {
  post: Post
  onLike?: (postId: string) => void
  onComment?: (postId: string, comment: string) => void
  onShare?: (postId: string) => void
  onUserClick?: (userId: string) => void
}

const PostCard: React.FC<PostCardProps> = ({
  post,
  onLike,
  onComment,
  onShare,
  onUserClick,
}) => {
  const [showComments, setShowComments] = useState(false)
  const [commentText, setCommentText] = useState('')
  const [isSubmittingComment, setIsSubmittingComment] = useState(false)

  const formatTimeAgo = (timestamp: string) => {
    const date = new Date(timestamp)
    const now = new Date()
    const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000)

    if (diffInSeconds < 60) return 'Just now'
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`
    if (diffInSeconds < 604800) return `${Math.floor(diffInSeconds / 86400)}d ago`
    return date.toLocaleDateString()
  }

  const handleLike = () => {
    onLike?.(post.id)
  }

  const handleShare = () => {
    onShare?.(post.id)
  }

  const handleCommentSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!commentText.trim() || isSubmittingComment) return

    setIsSubmittingComment(true)
    try {
      await onComment?.(post.id, commentText.trim())
      setCommentText('')
      setShowComments(true)
    } finally {
      setIsSubmittingComment(false)
    }
  }

  return (
    <Card className="p-6 mb-6">
      {/* Post Header */}
      <div className="flex items-start gap-3 mb-4">
        <Avatar
          src={post.user.avatar}
          alt={post.user.name}
          size="md"
          showStatus
          onClick={() => onUserClick?.(post.user.id)}
        />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <button
              onClick={() => onUserClick?.(post.user.id)}
              className="font-semibold text-gray-900 dark:text-white hover:underline"
            >
              {post.user.name}
            </button>
            {post.user.verified && (
              <svg
                className="w-5 h-5 text-blue-500"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clipRule="evenodd"
                />
              </svg>
            )}
            <span className="text-sm text-gray-500 dark:text-gray-400">
              @{post.user.username}
            </span>
          </div>
          <p className="text-xs text-gray-500 dark:text-gray-400">
            {formatTimeAgo(post.createdAt)}
          </p>
        </div>
      </div>

      {/* Post Content */}
      <div className="mb-4">
        <p className="text-gray-900 dark:text-white whitespace-pre-wrap break-words">
          {post.content}
        </p>
      </div>

      {/* Post Images */}
      {post.images && post.images.length > 0 && (
        <div className="mb-4 rounded-lg overflow-hidden">
          {post.images.length === 1 ? (
            <img
              src={post.images[0]}
              alt="Post content"
              className="w-full h-auto max-h-96 object-cover"
            />
          ) : (
            <div className="grid grid-cols-2 gap-1">
              {post.images.slice(0, 4).map((image, index) => (
                <div key={index} className="relative aspect-square">
                  <img
                    src={image}
                    alt={`Post image ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                  {index === 3 && post.images && post.images.length > 4 && (
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                      <span className="text-white font-semibold">
                        +{post.images.length - 4}
                      </span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Post Stats */}
      <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400 mb-4 pb-4 border-b border-gray-200 dark:border-gray-700">
        <button
          onClick={() => setShowComments(!showComments)}
          className="hover:underline"
        >
          {post.comments.length} {post.comments.length === 1 ? 'comment' : 'comments'}
        </button>
        <span>{post.shares} {post.shares === 1 ? 'share' : 'shares'}</span>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center justify-around gap-2 pb-4 border-b border-gray-200 dark:border-gray-700" role="toolbar" aria-label="Post actions">
        <button
          onClick={handleLike}
          aria-label={post.liked ? `Unlike post (${post.likes} likes)` : `Like post (${post.likes} likes)`}
          aria-pressed={post.liked}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors duration-200 ${
            post.liked
              ? 'text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/20'
              : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
          }`}
        >
          <svg
            className="w-5 h-5"
            fill={post.liked ? 'currentColor' : 'none'}
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
            />
          </svg>
          <span className="font-medium">{post.likes}</span>
        </button>

        <button
          onClick={() => setShowComments(!showComments)}
          aria-label={`${showComments ? 'Hide' : 'Show'} comments (${post.comments.length})`}
          aria-expanded={showComments}
          className="flex items-center gap-2 px-4 py-2 rounded-lg text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-200"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
            />
          </svg>
          <span className="font-medium">Comment</span>
        </button>

        <button
          onClick={handleShare}
          aria-label={post.shared ? `Unshare post (${post.shares} shares)` : `Share post (${post.shares} shares)`}
          aria-pressed={post.shared}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors duration-200 ${
            post.shared
              ? 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20'
              : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
          }`}
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"
            />
          </svg>
          <span className="font-medium">Share</span>
        </button>
      </div>

      {/* Comment Input */}
      <form onSubmit={handleCommentSubmit} className="mt-4">
        <div className="flex items-start gap-3">
          <Avatar
            src={post.user.avatar}
            alt="Your avatar"
            size="sm"
          />
          <div className="flex-1">
            <textarea
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              placeholder="Write a comment..."
              rows={2}
              aria-label="Write a comment"
              aria-describedby={`comment-hint-${post.id}`}
              className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 resize-none"
            />
            <span id={`comment-hint-${post.id}`} className="sr-only">
              Write a comment on {post.user.name}'s post
            </span>
            {commentText.trim() && (
              <div className="flex items-center justify-end gap-2 mt-2">
                <button
                  type="button"
                  onClick={() => setCommentText('')}
                  className="px-4 py-1.5 text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmittingComment}
                  className="px-4 py-1.5 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
                >
                  {isSubmittingComment ? 'Posting...' : 'Post'}
                </button>
              </div>
            )}
          </div>
        </div>
      </form>

      {/* Comment Thread */}
      {showComments && post.comments.length > 0 && (
        <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
          <CommentThread comments={post.comments} onUserClick={onUserClick} />
        </div>
      )}
    </Card>
  )
}

export default memo(PostCard)
