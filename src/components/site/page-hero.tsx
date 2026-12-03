import { cn } from '@/lib/utils'
import { Backdrop } from './backdrop'
import { Container } from './container'
import { MediaFrame } from './media-frame'
import { SectionHeader } from './section'

/**
 * The first band of every page: eyebrow, h1, lead, actions and optional
 * media. `tone="ink"` (default) is the keynote-deck look: gradient type on
 * a black-to-emerald backdrop with glows and a CARE watermark; `"light"` is
 * a soft emerald wash with a faint grid.
 *
 *   <PageHero
 *     eyebrow="CARE 3.1"
 *     title="Open digital public infrastructure for healthcare"
 *     lead="…"
 *     actions={<><ButtonLink href="/contact" size="xl">Talk to us</ButtonLink>…</>}
 *     media={<DemoClip slug="admission" label="…" priority />}
 *   />
 *
 * `size="display"` (default) for landing pages, `"page"` for inner pages.
 * `layout="split"` puts media beside the text on large screens.
 */
export function PageHero({
  eyebrow,
  title,
  lead,
  actions,
  media,
  align = 'center',
  size = 'display',
  layout = 'stacked',
  tone = 'ink',
  className,
  children,
}: {
  eyebrow?: React.ReactNode
  title: React.ReactNode
  lead?: React.ReactNode
  actions?: React.ReactNode
  /** Framed automatically. */
  media?: React.ReactNode
  align?: 'left' | 'center'
  size?: 'display' | 'page'
  layout?: 'stacked' | 'split'
  tone?: 'ink' | 'light'
  className?: string
  /** Extra content under the actions (logos, a badge row…). */
  children?: React.ReactNode
}) {
  const split = layout === 'split' && media
  return (
    <section
      className={cn(
        'relative isolate overflow-hidden bg-background text-foreground',
        tone === 'ink' && 'dark tone-ink',
        className,
      )}
    >
      {tone === 'ink' ? (
        <Backdrop />
      ) : (
        <>
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 -z-10 h-[40rem] bg-linear-to-b from-primary-50 to-background"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 -z-10 h-[40rem] bg-[linear-gradient(to_right,var(--color-primary-100)_1px,transparent_1px),linear-gradient(to_bottom,var(--color-primary-100)_1px,transparent_1px)] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,black,transparent)] bg-[size:56px_56px]"
          />
        </>
      )}
      <Container
        className={cn(
          tone === 'ink'
            ? 'pt-20 pb-20 sm:pt-28 sm:pb-28'
            : 'pt-16 pb-16 sm:pt-24 sm:pb-24',
          split && 'grid items-center gap-12 lg:grid-cols-12 lg:gap-16',
        )}
      >
        <div className={cn(split && 'lg:col-span-5')}>
          <SectionHeader
            eyebrow={eyebrow}
            title={title}
            lead={lead}
            actions={actions}
            size={size}
            titleClassName={tone === 'ink' ? 'text-gradient pb-1' : undefined}
            align={split ? 'left' : align}
          />
          {children && (
            <div
              className={cn(
                'mt-10',
                !split && align === 'center' && 'text-center',
              )}
            >
              {children}
            </div>
          )}
        </div>
        {media && (
          <div
            className={cn(
              split ? 'lg:col-span-7' : 'mx-auto mt-14 max-w-6xl sm:mt-20',
            )}
          >
            <MediaFrame elevated>{media}</MediaFrame>
          </div>
        )}
      </Container>
    </section>
  )
}
