import { Backdrop, Container } from '@/components/site'
import { cn } from '@/lib/utils'

/**
 * The CARE product pages' hero: a dark band with the title on the left and
 * the product itself (an app window, the CARE 3.1 tour, a clip) large below.
 * The software is the subject here, not a photo.
 */
export function ProductHero({
  eyebrow,
  title,
  accent,
  lead,
  actions,
  media,
  children,
  titleId = 'hero-title',
}: {
  eyebrow?: React.ReactNode
  title: React.ReactNode
  /** A second line in the brand colour. */
  accent?: React.ReactNode
  lead?: React.ReactNode
  actions?: React.ReactNode
  /** The product: an <AppWindow>, <HeroReel> or similar. */
  media?: React.ReactNode
  /** Under the text, such as <CareLinks>. */
  children?: React.ReactNode
  titleId?: string
}) {
  return (
    <section
      aria-labelledby={titleId}
      className="dark tone-ink relative isolate overflow-hidden bg-background text-foreground"
    >
      <Backdrop />
      <Container className="pt-16 pb-16 sm:pt-24 sm:pb-24">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-7">
            {eyebrow ? (
              <p className="text-sm/6 font-semibold text-primary">{eyebrow}</p>
            ) : null}
            <h1
              id={titleId}
              className="mt-4 text-[2.75rem]/[1.02] font-bold tracking-[-0.035em] text-balance sm:text-6xl/[1] lg:text-7xl/[1]"
            >
              {title}
              {accent ? (
                <span className="block text-primary">{accent}</span>
              ) : null}
            </h1>
          </div>
          <div className="lg:col-span-5">
            {lead ? (
              <p className="text-lg/8 text-pretty text-muted-foreground sm:text-xl/8">
                {lead}
              </p>
            ) : null}
            {actions ? (
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                {actions}
              </div>
            ) : null}
          </div>
        </div>
        {children}
        {media ? <div className={cn('mt-12 sm:mt-16')}>{media}</div> : null}
      </Container>
    </section>
  )
}
