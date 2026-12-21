import { ArrowRight } from 'lucide-react'

import { AmbientClip } from '@/components/home/ambient-clip'
import { Link } from '@/components/link'
import { Eyebrow, SubsectionTitle } from '@/components/ui/typography'
import { cn } from '@/lib/utils'

export type StoryMedia =
  | { kind: 'image'; src: string; alt: string; position?: string }
  | { kind: 'clip'; src: string; poster: string; label: string }

/**
 * A field photo or silent clip beside a short story: the photo-first
 * counterpart of DemoFeature. Stack several and alternate `reverse`.
 *
 *   <StoryRow
 *     eyebrow="Home care" title="A nurse at the patient’s home"
 *     media={{ kind: 'clip', src, poster, label }}
 *     link={{ href: '/solutions/palliative-care', label: 'Palliative care' }}
 *   >One or two sentences.</StoryRow>
 */
export function StoryRow({
  eyebrow,
  title,
  children,
  media,
  link,
  reverse = false,
  className,
}: {
  eyebrow?: React.ReactNode
  title: React.ReactNode
  children?: React.ReactNode
  media: StoryMedia
  link?: { href: string; label: string; external?: boolean }
  reverse?: boolean
  className?: string
}) {
  return (
    <div
      data-reveal=""
      className={cn(
        'grid items-center gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-16',
        className,
      )}
    >
      <div className={cn('lg:col-span-5', reverse && 'lg:order-last')}>
        {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
        <SubsectionTitle
          className={cn(
            'text-2xl/8 text-balance sm:text-3xl/10 sm:tracking-[-0.02em]',
            eyebrow && 'mt-2',
          )}
        >
          {title}
        </SubsectionTitle>
        {children && (
          <div className="mt-4 text-base/7 text-pretty text-muted-foreground sm:text-lg/8">
            {children}
          </div>
        )}
        {link &&
          (link.external ? (
            <a
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group/link mt-6 inline-flex items-center gap-1 rounded-sm text-sm font-semibold text-primary hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 sm:text-base"
            >
              {link.label}
              <ArrowRight className="size-4" aria-hidden="true" />
            </a>
          ) : (
            <Link
              href={link.href}
              className="group/link mt-6 inline-flex items-center gap-1 rounded-sm text-sm font-semibold text-primary hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 sm:text-base"
            >
              {link.label}
              <ArrowRight
                className="size-4 transition-transform group-hover/link:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          ))}
      </div>
      <div className="lg:col-span-7">
        <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-muted sm:aspect-[16/10]">
          {media.kind === 'clip' ? (
            <AmbientClip
              src={media.src}
              poster={media.poster}
              label={media.label}
            />
          ) : (
            <img
              src={media.src}
              alt={media.alt}
              loading="lazy"
              decoding="async"
              className={cn(
                'block h-full w-full object-cover',
                media.position,
              )}
            />
          )}
        </div>
      </div>
    </div>
  )
}
