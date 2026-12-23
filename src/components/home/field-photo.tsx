import { fieldPhotos, type FieldPhotoName } from '@/lib/field-photos'
import { cn } from '@/lib/utils'

/**
 * A responsive field photograph (800px and 1600px WebP). Lazy by default;
 * pass `priority` only for a photo that is on screen when the page opens.
 * `sizes` should describe how wide the photo is drawn.
 */
export function FieldPhoto({
  name,
  sizes = '(min-width: 1024px) 50vw, 100vw',
  priority = false,
  className,
  alt,
}: {
  name: FieldPhotoName
  sizes?: string
  priority?: boolean
  className?: string
  /** Override the default description. */
  alt?: string
}) {
  const photo = fieldPhotos[name]
  const base = `/home/photos/${name}`
  return (
    <img
      src={`${base}-1600.webp`}
      srcSet={`${base}-800.webp 800w, ${base}-1600.webp 1600w`}
      sizes={sizes}
      width={photo.w}
      height={photo.h}
      alt={alt ?? photo.alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={priority ? 'high' : undefined}
      className={cn('block h-full w-full object-cover', className)}
    />
  )
}
