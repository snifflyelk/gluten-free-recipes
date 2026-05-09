import { cn } from '@/lib/utils'

interface TagProps {
  label: string
  variant?: 'default' | 'active' | 'difficulty' | 'time'
  className?: string
  onClick?: () => void
}

export default function Tag({ label, variant = 'default', className, onClick }: TagProps) {
  const variants = {
    default: 'bg-beige-200 text-brown-500 border border-beige-300 dark:bg-dark-surface dark:text-dark-muted dark:border-dark-border',
    active: 'bg-terracotta-400 text-white border border-terracotta-400',
    difficulty: 'bg-green-100 text-green-700 border border-green-200',
    time: 'bg-brown-100 text-brown-600 border border-brown-200',
  }

  return (
    <span
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onClick={onClick}
      onKeyDown={onClick ? (e) => e.key === 'Enter' && onClick() : undefined}
      className={cn(
        'inline-flex items-center px-3 py-1 rounded-full text-xs font-medium transition-colors duration-200',
        variants[variant],
        onClick && 'cursor-pointer hover:opacity-80 select-none',
        className
      )}
    >
      {label}
    </span>
  )
}
