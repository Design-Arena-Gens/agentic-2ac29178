interface ProgressBarProps {
  progress: number
  color?: string
  height?: string
  showLabel?: boolean
}

export default function ProgressBar({
  progress,
  color = 'primary-500',
  height = 'h-2',
  showLabel = false,
}: ProgressBarProps) {
  const clampedProgress = Math.min(100, Math.max(0, progress))

  return (
    <div className="w-full">
      <div className={`w-full bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden ${height}`}>
        <div
          className={`${height} bg-${color} rounded-full transition-all duration-300 ease-out relative overflow-hidden`}
          style={{ width: `${clampedProgress}%` }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-30 animate-pulse" />
        </div>
      </div>
      {showLabel && (
        <span className="text-xs text-gray-500 mt-1 block">{clampedProgress}%</span>
      )}
    </div>
  )
}
