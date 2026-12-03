import * as React from 'react'

import { cn } from '@/lib/utils'

/**
 * Marketing type scale, built on CareUI's product scale (PageTitle,
 * SectionTitle, EyebrowTitle, Lead, Muted) but sized for landing pages.
 * Figtree everywhere. Headings carry no margin: space them in the consumer.
 *
 *   Component        Element  Size (mobile → desktop)   Weight     Use
 *   <Eyebrow>        p        14px                     semibold   Kicker above a title
 *   <DisplayTitle>   h1       40 → 72px                bold       Page hero, one per page
 *   <PageTitle>      h1       36 → 56px                bold       Hero of a quieter inner page
 *   <SectionTitle>   h2       30 → 44px                semibold   Each page section
 *   <SubsectionTitle>h3       20 → 24px                semibold   Card / column title
 *   <Lead>           p        18 → 20px                regular    Intro under a title
 *   <Muted>          p        14 → 16px                regular    Helper, captions, meta
 *
 * All colours are semantic tokens, so text adapts inside a
 * `<Section tone="primary-dark">` without extra classes.
 */

type HeadingTag = 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'div'

type HeadingProps = React.HTMLAttributes<HTMLHeadingElement> & {
  /** Render a different element while keeping the style. */
  as?: HeadingTag
}

type TextProps = React.HTMLAttributes<HTMLParagraphElement> & {
  as?: 'p' | 'div' | 'span'
}

export function Eyebrow({ className, as: Tag = 'p', ...props }: TextProps) {
  return (
    <Tag
      data-slot="eyebrow"
      className={cn(
        'text-sm/6 font-semibold tracking-wide text-primary',
        className,
      )}
      {...props}
    />
  )
}

export function DisplayTitle({
  className,
  as: Tag = 'h1',
  ...props
}: HeadingProps) {
  return (
    <Tag
      data-slot="display-title"
      className={cn(
        'text-[2.5rem]/[1.05] font-bold tracking-[-0.035em] text-balance text-foreground sm:text-6xl/[1.04] lg:text-7xl/[1.02]',
        className,
      )}
      {...props}
    />
  )
}

export function PageTitle({
  className,
  as: Tag = 'h1',
  ...props
}: HeadingProps) {
  return (
    <Tag
      data-slot="page-title"
      className={cn(
        'text-4xl/[1.1] font-bold tracking-[-0.03em] text-balance text-foreground sm:text-5xl/[1.06] lg:text-[3.5rem]/[1.05]',
        className,
      )}
      {...props}
    />
  )
}

export function SectionTitle({
  className,
  as: Tag = 'h2',
  ...props
}: HeadingProps) {
  return (
    <Tag
      data-slot="section-title"
      className={cn(
        'text-3xl/[1.15] font-semibold tracking-[-0.025em] text-balance text-foreground sm:text-4xl/[1.12] lg:text-[2.75rem]/[1.1]',
        className,
      )}
      {...props}
    />
  )
}

export function SubsectionTitle({
  className,
  as: Tag = 'h3',
  ...props
}: HeadingProps) {
  return (
    <Tag
      data-slot="subsection-title"
      className={cn(
        'text-xl/7 font-semibold tracking-tight text-balance text-foreground sm:text-2xl/8',
        className,
      )}
      {...props}
    />
  )
}

export function Lead({ className, as: Tag = 'p', ...props }: TextProps) {
  return (
    <Tag
      data-slot="lead"
      className={cn(
        'text-lg/8 text-pretty text-muted-foreground sm:text-xl/8',
        className,
      )}
      {...props}
    />
  )
}

export function Muted({ className, as: Tag = 'p', ...props }: TextProps) {
  return (
    <Tag
      data-slot="muted"
      className={cn(
        'text-sm/6 text-muted-foreground sm:text-base/7',
        className,
      )}
      {...props}
    />
  )
}
