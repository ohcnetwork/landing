import { ArrowRight, Check } from 'lucide-react'

import { Link } from '@/components/link'
import { Eyebrow, SubsectionTitle } from '@/components/ui/typography'
import { cn } from '@/lib/utils'
import { DemoClip } from './demo-clip'
import { MediaFrame } from './media-frame'

/**
 * Text beside a muted, looping product clip. Stack several and alternate
 * `reverse` for a zig-zag. Clips load only near the viewport.
 *
 *   <DemoFeature
 *     eyebrow="Admissions"
 *     title="Admit a patient on one screen"
 *     clip="admission"
 *     clipLabel="Admitting a patient in CARE"
 *     points={['Bed, encounter and consent together', '…']}
 *     link={{ href: '/product/care-core', label: 'Explore CARE Core' }}
 *   >
 *     One short paragraph.
 *   </DemoFeature>
 */
export function DemoFeature({
  eyebrow,
  title,
  children,
  points,
  link,
  clip,
  clipLabel,
  clipBase,
  priority,
  reverse = false,
  className,
}: {
  eyebrow?: React.ReactNode
  title: React.ReactNode
  children?: React.ReactNode
  points?: string[]
  link?: { href: string; label: string }
  /** Clip slug in /releases/care-matcha (see README for the list). */
  clip: string
  clipLabel: string
  clipBase?: string
  priority?: boolean
  /** Put the clip on the left on desktop. */
  reverse?: boolean
  className?: string
}) {
  return (
    <div
      className={cn(
        'grid items-center gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-16',
        className,
      )}
    >
      <div className={cn('lg:col-span-5', reverse && 'lg:order-last')}>
        {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
        <SubsectionTitle
          className={cn(
            'text-2xl/8 sm:text-3xl/10 sm:tracking-[-0.02em]',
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
        {points && points.length > 0 && (
          <ul className="mt-6 space-y-3">
            {points.map((point) => (
              <li
                key={point}
                className="flex gap-3 text-sm/6 text-foreground sm:text-base/7"
              >
                <Check
                  className="mt-1 size-4 shrink-0 text-primary sm:mt-1.5"
                  strokeWidth={2.5}
                  aria-hidden="true"
                />
                {point}
              </li>
            ))}
          </ul>
        )}
        {link && (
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
        )}
      </div>
      <div className="lg:col-span-7">
        <MediaFrame>
          <DemoClip
            slug={clip}
            label={clipLabel}
            base={clipBase}
            priority={priority}
          />
        </MediaFrame>
      </div>
    </div>
  )
}
