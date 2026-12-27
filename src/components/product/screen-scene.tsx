import { ArrowRight } from 'lucide-react'

import { Link } from '@/components/link'
import { DemoClip } from '@/components/site'
import { Eyebrow } from '@/components/ui/typography'
import { cn } from '@/lib/utils'

/**
 * The CARE product pages' signature row: a photo of the place where the work
 * happens, with the CARE screen that does it floating over its corner, and
 * a short story beside them. People first, the software second.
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
          'relative pb-16 sm:pb-20 lg:col-span-7',
          reverse ? 'lg:order-last' : '',
        )}
      >
        <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-muted ring-1 ring-border sm:aspect-[3/2]">
          <img
            src={photo.src}
            alt={photo.alt}
            loading="lazy"
            decoding="async"
            className={cn('block h-full w-full object-cover', photo.position)}
          />
        </div>
        <div
          className={cn(
            'absolute bottom-0 w-[72%] overflow-hidden rounded-xl bg-card shadow-2xl ring-1 shadow-primary-950/25 ring-border sm:w-[62%]',
            reverse ? '-left-2 sm:-left-6' : '-right-2 sm:-right-6',
          )}
        >
          <div
            aria-hidden="true"
            className="flex h-6 items-center gap-1.5 border-b border-border bg-muted/70 px-2.5 sm:h-7"
          >
            <span className="size-2 rounded-full bg-strong-border" />
            <span className="size-2 rounded-full bg-strong-border" />
            <span className="size-2 rounded-full bg-strong-border" />
          </div>
          <DemoClip
            slug={clip.slug}
            label={clip.label}
            base={clip.base}
            className="rounded-none"
          />
        </div>
        {place ? (
          <figcaption
            className={cn(
              'mt-3 max-w-[30%] text-xs/5 text-muted-foreground sm:max-w-[34%] sm:text-sm/6',
              reverse ? 'ml-auto text-right' : '',
            )}
          >
            {place}
          </figcaption>
        ) : null}
      </figure>
      <div className="lg:col-span-5">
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
