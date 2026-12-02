import { DemoClip, MediaFrame } from '@/components/site'
import { cn } from '@/lib/utils'

/**
 * A compact demo: a looping clip with a short title and one line under it.
 * Use in a grid when a section has more demos than a zig-zag can hold.
 */
export function DemoTile({
  slug,
  label,
  title,
  children,
  className,
}: {
  slug: string
  label: string
  title: string
  children: React.ReactNode
  className?: string
}) {
  return (
    <figure className={cn('flex flex-col', className)}>
      <MediaFrame>
        <DemoClip slug={slug} label={label} />
      </MediaFrame>
      <figcaption className="mt-4 px-1">
        <h3 className="text-base/7 font-semibold tracking-tight text-foreground sm:text-lg/7">
          {title}
        </h3>
        <p className="mt-1 text-sm/6 text-pretty text-muted-foreground sm:text-base/7">
          {children}
        </p>
      </figcaption>
    </figure>
  )
}

/** A responsive grid for DemoTiles: one column on phones, `columns` from md. */
export function DemoTileGrid({
  columns = 3,
  className,
  children,
}: {
  columns?: 2 | 3
  className?: string
  children: React.ReactNode
}) {
  return (
    <div
      className={cn(
        'grid grid-cols-1 gap-x-6 gap-y-10 sm:gap-x-8 sm:gap-y-12',
        columns === 2 ? 'md:grid-cols-2' : 'md:grid-cols-2 lg:grid-cols-3',
        className,
      )}
    >
      {children}
    </div>
  )
}
