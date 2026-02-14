import React from 'react'

interface AvatarProps {
  src: string
  alt: string
  size?: 'sm' | 'md' | 'lg' | 'xl'
  className?: string
  showStatus?: boolean
  statusColor?: 'green' | 'yellow' | 'red' | 'gray'
  onClick?: () => void
}

const Avatar: React.FC<AvatarProps> = ({
  src,
  alt,
  size = 'md',
  className = '',
  showStatus = false,
  statusColor = 'green',
  onClick,
}) => {
  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-12 h-12',
    xl: 'w-16 h-16',
  }

  const statusColors = {
    green: 'bg-green-500',
    yellow: 'bg-yellow-500',
    red: 'bg-red-500',
    gray: 'bg-gray-500',
  }

  const baseClasses = `${sizeClasses[size]} rounded-full border-2 border-white dark:border-gray-700`
  const interactiveClasses = onClick
    ? 'hover:border-blue-500 dark:hover:border-blue-400 transition-all duration-200 cursor-pointer'
    : ''

  return (
    <div className={`relative inline-block ${className}`}>
      <img
        src={src}
        alt={alt}
        className={`${baseClasses} ${interactiveClasses}`}
        onClick={onClick}
      />
      {showStatus && (
        <div
          className={`absolute -bottom-1 -right-1 w-4 h-4 ${statusColors[statusColor]} border-2 border-white dark:border-gray-800 rounded-full`}
          aria-label={`${alt} is ${statusColor === 'green' ? 'online' : 'offline'}`}
        />
      )}
    </div>
  )
}

export default Avatar
