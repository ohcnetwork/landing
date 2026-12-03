import {
  DisplayTitle,
  Eyebrow,
  Lead,
  PageTitle,
  SectionTitle,
} from '@/components/ui/typography'
import { cn } from '@/lib/utils'
import { Container } from './container'

export type SectionTone = 'default' | 'muted' | 'primary-dark'

const toneClass: Record<SectionTone, string> = {
  default: 'bg-background text-foreground',
  muted: 'border-y border-border bg-soft-background text-foreground',
  'primary-dark': 'tone-primary-dark bg-background text-foreground',
}

const spacingClass = {
  default: 'py-16 sm:py-24 lg:py-28',
  compact: 'py-12 sm:py-16',
  none: '',
} as const

/**
 * A full-width page band with the page column inside.
 *
 *   <Section tone="muted" id="features">…</Section>
 *
 * `tone="primary-dark"` re-points the semantic tokens to a deep emerald
 * surface, so every primitive inside adapts automatically.
 */
export function Section({
  tone = 'default',
  spacing = 'default',
  container = 'default',
  id,
  className,
  containerClassName,
  'aria-labelledby': labelledBy,
  children,
}: {
  tone?: SectionTone
  spacing?: keyof typeof spacingClass
  /** `none` renders children full-bleed, without the page column. */
  container?: 'default' | 'narrow' | 'none'
  id?: string
  className?: string
  containerClassName?: string
  'aria-labelledby'?: string
  children: React.ReactNode
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      data-tone={tone}
      className={cn(
        'relative isolate',
        toneClass[tone],
        spacingClass[spacing],
        className,
      )}
    >
      {container === 'none' ? (
        children
      ) : (
        <Container size={container} className={containerClassName}>
          {children}
        </Container>
      )}
    </section>
  )
}

/**
 * Eyebrow + title + lead (+ optional actions) at the top of a section.
 *
 *   <SectionHeader eyebrow="CARE Core" title="One record…" lead="…" />
 *   <SectionHeader size="display" align="center" title="…" actions={<ButtonLink…/>} />
 *
 * `size`: `section` (h2, default) · `page` (h1, inner-page hero) ·
 * `display` (h1, landing hero).
 */
export function SectionHeader({
  eyebrow,
  title,
  lead,
  actions,
  align = 'left',
  size = 'section',
  titleId,
  className,
}: {
  eyebrow?: React.ReactNode
  title: React.ReactNode
  lead?: React.ReactNode
  actions?: React.ReactNode
  align?: 'left' | 'center'
  size?: 'section' | 'page' | 'display'
  /** Pair with `<Section aria-labelledby>`. */
  titleId?: string
  className?: string
}) {
  const Title =
    size === 'display'
      ? DisplayTitle
      : size === 'page'
        ? PageTitle
        : SectionTitle
  const centered = align === 'center'

  return (
    <div
      className={cn(
        size === 'display' ? 'max-w-4xl' : 'max-w-3xl',
        centered && 'mx-auto text-center',
        className,
      )}
    >
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <Title id={titleId} className={cn(eyebrow && 'mt-3')}>
        {title}
      </Title>
      {lead && (
        <Lead
          className={cn(
            size === 'section' ? 'mt-4' : 'mt-6',
            centered && 'mx-auto max-w-2xl',
          )}
        >
          {lead}
        </Lead>
      )}
      {actions && (
        <div
          className={cn(
            'mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap',
            centered && 'sm:justify-center',
          )}
        >
          {actions}
        </div>
      )}
    </div>
  )
}
