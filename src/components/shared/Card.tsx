import React from 'react'

interface CardProps {
  children: React.ReactNode
  className?: string
  onClick?: () => void
  role?: string
  tabIndex?: number
  onKeyDown?: (e: React.KeyboardEvent) => void
  draggable?: boolean
  onDragStart?: (e: React.DragEvent) => void
  onDragEnd?: (e: React.DragEvent) => void
}

const Card: React.FC<CardProps> = ({
  children,
  className = '',
  onClick,
  role,
  tabIndex,
  onKeyDown,
  draggable,
  onDragStart,
  onDragEnd,
}) => {
  const baseClasses =
    'bg-white dark:bg-gray-800 rounded-lg shadow-md border border-gray-200 dark:border-gray-700'
  const interactiveClasses = onClick
    ? 'cursor-pointer hover:border-blue-300 dark:hover:border-blue-600 transition-colors duration-200'
    : ''

  return (
    <div
      className={`${baseClasses} ${interactiveClasses} ${className}`}
      onClick={onClick}
      role={role}
      tabIndex={tabIndex}
      onKeyDown={onKeyDown}
      draggable={draggable}
      onDragStart={onDragStart}
      onDragEnd={onDragEnd}
    >
      {children}
    </div>
  )
}

export default Card
