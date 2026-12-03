'use client'

import type { VariantProps } from 'class-variance-authority'

import { Link } from '@/components/link'
import { Button, buttonVariants } from '@/components/ui/button'

type ButtonLinkProps = VariantProps<typeof buttonVariants> & {
  href: string
  children: React.ReactNode
  className?: string
  /** Opens in a new tab (external links). */
  external?: boolean
  'aria-label'?: string
}

/**
 * A CareUI Button that navigates. Internal paths use next/link; http(s),
 * mailto and file links render a plain anchor.
 *
 *   <ButtonLink href="/contact">Talk to us</ButtonLink>
 *   <ButtonLink href="/releases" variant="outline" size="lg">See releases</ButtonLink>
 */
export function ButtonLink({
  href,
  children,
  external,
  variant,
  size,
  className,
  ...props
}: ButtonLinkProps) {
  return (
    <Button
      variant={variant}
      size={size}
      className={className}
      nativeButton={false}
      render={
        <Link
          href={href}
          {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
        />
      }
      {...props}
    >
      {children}
    </Button>
  )
}
