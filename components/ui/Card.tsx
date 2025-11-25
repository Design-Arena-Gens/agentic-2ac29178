interface CardProps {
  children: React.ReactNode
  className?: string
  hover?: boolean
}

export default function Card({ children, className = '', hover = false }: CardProps) {
  return (
    <div
      className={`
        bg-white dark:bg-gray-800
        rounded-xl
        p-6
        border border-gray-200 dark:border-gray-700
        ${hover ? 'hover:shadow-lg transition-shadow duration-300' : 'shadow-sm'}
        ${className}
      `}
    >
      {children}
    </div>
  )
}
