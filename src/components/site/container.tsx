import { cn } from '@/lib/utils'

/**
 * The page column: 16px gutters on phones, 24px on tablets, 32px on desktop,
 * capped at 1280px. `size="narrow"` caps at 768px for prose.
 */
export function Container({
  className,
  size = 'default',
  children,
}: {
  className?: string
  size?: 'default' | 'narrow'
  children: React.ReactNode
}) {
  return (
    <div
      className={cn(
        'mx-auto w-full px-4 sm:px-6 lg:px-8',
        size === 'default' ? 'max-w-7xl' : 'max-w-3xl',
        className,
      )}
    >
      {children}
    </div>
  )
}
