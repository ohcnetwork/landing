import { Eyebrow, Lead, SectionTitle } from '@/components/ui/typography'
import { cn } from '@/lib/utils'
import { ButtonLink } from './button-link'
import { Container } from './container'

export interface CtaAction {
  href: string
  label: string
  external?: boolean
}

/**
 * The closing call to action: a deep-emerald panel with a title, a lead and
 * one or two buttons. Renders its own section and page column.
 *
 *   <CtaBand
 *     title="Bring CARE to your health system"
 *     lead="…"
 *     primary={{ href: '/contact', label: 'Talk to us' }}
 *     secondary={{ href: '/developers', label: 'Read the docs' }}
 *   />
 */
export function CtaBand({
  eyebrow,
  title,
  lead,
  primary,
  secondary,
  className,
}: {
  eyebrow?: React.ReactNode
  title: React.ReactNode
  lead?: React.ReactNode
  primary: CtaAction
  secondary?: CtaAction
  className?: string
}) {
  return (
    <section className={cn('bg-background py-16 sm:py-24', className)}>
      <Container>
        <div className="tone-primary-dark relative isolate overflow-hidden rounded-3xl bg-background px-6 py-14 text-center text-foreground sm:px-12 sm:py-20">
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-[radial-gradient(60%_80%_at_50%_0%,var(--color-primary-800),transparent)]"
          />
          {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
          <SectionTitle className={cn('mx-auto max-w-3xl', eyebrow && 'mt-3')}>
            {title}
          </SectionTitle>
          {lead && <Lead className="mx-auto mt-4 max-w-2xl">{lead}</Lead>}
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <ButtonLink
              href={primary.href}
              external={primary.external}
              size="xl"
            >
              {primary.label}
            </ButtonLink>
            {secondary && (
              <ButtonLink
                href={secondary.href}
                external={secondary.external}
                variant="outline"
                size="xl"
              >
                {secondary.label}
              </ButtonLink>
            )}
          </div>
        </div>
      </Container>
    </section>
  )
}
