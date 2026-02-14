import React, { useState, memo } from 'react'
import { Comment } from '../types/social'
import Avatar from '../shared/Avatar'

interface CommentThreadProps {
  comments: Comment[]
  onUserClick?: (userId: string) => void
  maxDepth?: number
}

const CommentThread: React.FC<CommentThreadProps> = ({
  comments,
  onUserClick,
  maxDepth = 3,
}) => {
  const [expandedReplies, setExpandedReplies] = useState<Set<string>>(new Set())

  const toggleReplies = (commentId: string) => {
    setExpandedReplies((prev) => {
      const next = new Set(prev)
      if (next.has(commentId)) {
        next.delete(commentId)
      } else {
        next.add(commentId)
      }
      return next
    })
  }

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

  const renderComment = (comment: Comment, depth: number = 0) => {
    const hasReplies = comment.replies && comment.replies.length > 0
    const showReplies = expandedReplies.has(comment.id)

    return (
      <div key={comment.id} className={`${depth > 0 ? 'ml-12 mt-3' : 'mb-4'}`}>
        <div className="flex items-start gap-3">
          <Avatar
            src={comment.user.avatar}
            alt={comment.user.name}
            size="sm"
            onClick={() => onUserClick?.(comment.user.id)}
          />
          <div className="flex-1 min-w-0">
            <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-3">
              <div className="flex items-center gap-2 mb-1">
                <button
                  onClick={() => onUserClick?.(comment.user.id)}
                  className="font-semibold text-sm text-gray-900 dark:text-white hover:underline"
                >
                  {comment.user.name}
                </button>
                {comment.user.verified && (
                  <svg
                    className="w-4 h-4 text-blue-500"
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
                <span className="text-xs text-gray-500 dark:text-gray-400">
                  {formatTimeAgo(comment.createdAt)}
                </span>
              </div>
              <p className="text-sm text-gray-900 dark:text-white whitespace-pre-wrap break-words">
                {comment.content}
              </p>
            </div>

            {/* Comment Actions */}
            <div className="flex items-center gap-4 mt-2 ml-3">
              <button
                aria-label={comment.liked ? `Unlike comment (${comment.likes} likes)` : `Like comment (${comment.likes} likes)`}
                aria-pressed={comment.liked}
                className="flex items-center gap-1 text-xs text-gray-600 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-400 transition-colors duration-200"
              >
                <svg className="w-4 h-4" fill={comment.liked ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                  />
                </svg>
                {comment.likes > 0 && <span>{comment.likes}</span>}
              </button>
              {hasReplies && depth < maxDepth && (
                <button
                  onClick={() => toggleReplies(comment.id)}
                  aria-label={showReplies ? `Hide ${comment.replies!.length} replies` : `Show ${comment.replies!.length} replies`}
                  aria-expanded={showReplies}
                  className="text-xs text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors duration-200"
                >
                  {showReplies
                    ? `Hide ${comment.replies!.length} ${comment.replies!.length === 1 ? 'reply' : 'replies'}`
                    : `View ${comment.replies!.length} ${comment.replies!.length === 1 ? 'reply' : 'replies'}`}
                </button>
              )}
            </div>

            {/* Nested Replies */}
            {hasReplies && showReplies && depth < maxDepth && (
              <div className="mt-3">
                {comment.replies!.map((reply) => renderComment(reply, depth + 1))}
              </div>
            )}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {comments.map((comment) => renderComment(comment))}
    </div>
  )
}

export default memo(CommentThread)
