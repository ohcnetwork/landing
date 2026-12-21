import { Eyebrow, Lead, PageTitle } from '@/components/ui/typography'
import { cn } from '@/lib/utils'
import type { ReactNode } from 'react'
import { Backdrop } from './backdrop'
import { ButtonLink } from './button-link'
import { Container } from './container'

export interface CtaAction {
  href: string
  label: string
  external?: boolean
  icon?: ReactNode
}

/**
 * The closing call to action: a deep-emerald panel with a title, a lead and
 * up to three buttons. Renders its own section and page column.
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
  tertiary,
  className,
}: {
  eyebrow?: React.ReactNode
  title: React.ReactNode
  lead?: React.ReactNode
  primary: CtaAction
  secondary?: CtaAction
  tertiary?: CtaAction
  className?: string
}) {
  return (
    <section className={cn('bg-background py-16 sm:py-24', className)}>
      <Container>
        <div
          data-reveal=""
          className="dark tone-ink relative isolate overflow-hidden rounded-3xl bg-background px-6 py-16 text-center text-foreground ring-1 ring-white/10 sm:px-12 sm:py-24"
        >
          <Backdrop glow="center" />
          {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
          <PageTitle
            as="h2"
            className={cn(
              'mx-auto max-w-3xl text-gradient pb-1',
              eyebrow && 'mt-3',
            )}
          >
            {title}
          </PageTitle>
          {lead && <Lead className="mx-auto mt-4 max-w-2xl">{lead}</Lead>}
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <ButtonLink
              href={primary.href}
              external={primary.external}
              size="xl"
            >
              {primary.label}
              {primary.icon}
            </ButtonLink>
            {secondary && (
              <ButtonLink
                href={secondary.href}
                external={secondary.external}
                variant="outline"
                size="xl"
              >
                {secondary.label}
                {secondary.icon}
              </ButtonLink>
            )}
            {tertiary && (
              <ButtonLink
                href={tertiary.href}
                external={tertiary.external}
                variant="outline"
                size="xl"
              >
                {tertiary.label}
                {tertiary.icon}
              </ButtonLink>
            )}
          </div>
        </div>
      </Container>
    </section>
  )
}
