import { ArrowRight } from 'lucide-react'

import { Link } from '@/components/link'
import { Eyebrow } from '@/components/ui/typography'
import { cn } from '@/lib/utils'

import { AppWindow } from './app-window'

/**
 * A CARE feature shown large in an app window, with a small photo of a place
 * where it is used tucked into the corner, and a short story beside it. The
 * product is the subject; the photo is context.
 *
 *   <ScreenScene
 *     eyebrow="Registration"
 *     title="A token in thirty seconds"
 *     photo={{ src: '/field/ramgarh-registration-desk.webp', alt: '…' }}
 *     place="Sadar Hospital, Ramgarh, Jharkhand"
 *     clip={{ slug: 'admission', label: '…' }}
 *   >One or two sentences.</ScreenScene>
 */
export function ScreenScene({
  eyebrow,
  title,
  children,
  photo,
  place,
  clip,
  points,
  link,
  reverse = false,
  className,
}: {
  eyebrow?: React.ReactNode
  title: React.ReactNode
  children?: React.ReactNode
  photo: { src: string; alt: string; position?: string }
  /** Where the photo was taken, shown under it. */
  place?: string
  clip: { slug: string; label: string; base?: string }
  /** Up to three very short points. */
  points?: string[]
  link?: { href: string; label: string }
  reverse?: boolean
  className?: string
}) {
  return (
    <div
      data-reveal=""
      className={cn(
        'grid items-center gap-10 lg:grid-cols-12 lg:gap-16',
        className,
      )}
    >
      <figure
        className={cn(
          'relative min-w-0 pb-14 sm:pb-20 lg:col-span-7',
          reverse ? 'lg:order-last' : '',
        )}
      >
        <AppWindow
          slug={clip.slug}
          label={clip.label}
          base={clip.base}
          title={typeof eyebrow === 'string' ? eyebrow : 'CARE'}
        />
        <div
          className={cn(
            'absolute bottom-0 w-[34%] sm:w-[28%]',
            reverse ? '-right-1 sm:-right-5' : '-left-1 sm:-left-5',
          )}
        >
          <div className="aspect-[4/3] overflow-hidden rounded-lg bg-muted shadow-xl ring-4 ring-background">
            <img
              src={photo.src}
              alt={photo.alt}
              loading="lazy"
              decoding="async"
              className={cn('block h-full w-full object-cover', photo.position)}
            />
          </div>
        </div>
        {place ? (
          <figcaption
            className={cn(
              'mt-3 text-xs/5 text-muted-foreground sm:text-sm/6',
              reverse
                ? 'mr-[38%] text-right sm:mr-[32%]'
                : 'ml-[38%] sm:ml-[32%]',
            )}
          >
            In use at {place}
          </figcaption>
        ) : null}
      </figure>
      <div className="min-w-0 lg:col-span-5">
        {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
        <h3
          className={cn(
            'text-2xl/8 font-semibold tracking-tight text-balance text-foreground sm:text-3xl/10 sm:tracking-[-0.02em]',
            eyebrow ? 'mt-2' : '',
          )}
        >
          {title}
        </h3>
        {children ? (
          <div className="mt-4 text-base/7 text-pretty text-muted-foreground sm:text-lg/8">
            {children}
          </div>
        ) : null}
        {points?.length ? (
          <ul className="mt-6 space-y-2 border-l-2 border-primary-200 pl-4">
            {points.map((p) => (
              <li key={p} className="text-sm/6 text-foreground sm:text-base/7">
                {p}
              </li>
            ))}
          </ul>
        ) : null}
        {link ? (
          <Link
            href={link.href}
            className="group mt-6 inline-flex items-center gap-1 rounded-sm text-sm font-semibold text-primary hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 sm:text-base"
          >
            {link.label}
            <ArrowRight
              className="size-4 transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        ) : null}
      </div>
    </div>
  )
}
