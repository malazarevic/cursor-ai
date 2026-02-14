import React from 'react'

interface InfiniteScrollPlaceholderProps {
  isLoading?: boolean
  hasMore?: boolean
  onLoadMore?: () => void
}

const InfiniteScrollPlaceholder: React.FC<InfiniteScrollPlaceholderProps> = ({
  isLoading = false,
  hasMore = true,
  onLoadMore,
}) => {
  if (!hasMore) {
    return (
      <div className="text-center py-8 text-gray-500 dark:text-gray-400">
        <p>No more posts to load</p>
      </div>
    )
  }

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 dark:border-blue-400 mb-4"></div>
        <p className="text-sm text-gray-600 dark:text-gray-400">Loading more posts...</p>
      </div>
    )
  }

  return (
    <div className="flex flex-col items-center justify-center py-8">
      <button
        onClick={onLoadMore}
        className="px-6 py-2 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors duration-200 font-medium"
      >
        Load More Posts
      </button>
    </div>
  )
}

export default InfiniteScrollPlaceholder
