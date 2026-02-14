/**
 * Centralized error handling utility
 * In production, this would integrate with error reporting services
 */

export const logError = (error: Error, context?: string) => {
  if (process.env.NODE_ENV === 'production') {
    // Replace with your error reporting service (e.g., Sentry, LogRocket)
    // errorReportingService.logError(error, { context })
  } else {
    console.error(`[${context || 'Error'}]`, error)
  }
}

export const handleAsyncError = async <T>(
  asyncFn: () => Promise<T>,
  errorMessage?: string
): Promise<T | null> => {
  try {
    return await asyncFn()
  } catch (error) {
    logError(error instanceof Error ? error : new Error(String(error)), errorMessage)
    return null
  }
}

export const createUserFriendlyError = (error: unknown): string => {
  if (error instanceof Error) {
    // Map known errors to user-friendly messages
    if (error.message.includes('network') || error.message.includes('fetch')) {
      return 'Network error. Please check your connection and try again.'
    }
    if (error.message.includes('timeout')) {
      return 'Request timed out. Please try again.'
    }
    if (error.message.includes('401') || error.message.includes('unauthorized')) {
      return 'You are not authorized to perform this action.'
    }
    if (error.message.includes('403') || error.message.includes('forbidden')) {
      return 'You do not have permission to perform this action.'
    }
    if (error.message.includes('404') || error.message.includes('not found')) {
      return 'The requested resource was not found.'
    }
    if (error.message.includes('500') || error.message.includes('server')) {
      return 'Server error. Please try again later.'
    }
    return error.message
  }
  return 'An unexpected error occurred. Please try again.'
}
