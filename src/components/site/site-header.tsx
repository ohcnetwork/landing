'use client'

import {
  CloseButton,
  Dialog,
  DialogPanel,
  Disclosure,
  DisclosureButton,
  DisclosurePanel,
  Popover,
  PopoverButton,
  PopoverGroup,
  PopoverPanel,
} from '@headlessui/react'
import { ArrowRight, ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'

import { Link } from '@/components/link'
import { Logo } from '@/components/logo'
import { cn } from '@/lib/utils'
import { ButtonLink } from './button-link'
import { Container } from './container'
import {
  groupIsActive,
  hasOwnChrome,
  isActive,
  siteNav,
  type NavGroup,
  type NavLink,
} from './nav'

const focusRing =
  'outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500'

const triggerClass = cn(
  'group inline-flex h-9 items-center gap-1 rounded-md px-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground data-open:bg-muted data-open:text-foreground',
  focusRing,
)

/**
 * Site-wide header: the OHC Foundation (steward) on the left, the IA from
 * ./nav.ts in the middle, a contact CTA on the right. Desktop menus are
 * Headless UI popovers (click / Enter / Space to open, Esc to close, focus
 * returns to the trigger); below `lg` a full-screen dialog menu.
 *
 * Rendered once in the root layout. Routes with their own chrome
 * (/events/3.1-demo) get nothing.
 */
export function SiteHeader() {
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => setMobileOpen(false), [pathname])

  if (hasOwnChrome(pathname)) return null

  return (
    <>
      <a
        href="#site-content"
        className="sr-only rounded-md bg-background px-4 py-2 text-sm font-semibold text-foreground shadow-lg ring-1 ring-border focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60]"
      >
        Skip to content
      </a>
      <header className="dark tone-nav sticky top-0 isolate z-50 overflow-hidden bg-background text-foreground">
        <NavBackdrop />
        <Container className="flex h-16 items-center gap-6">
          <Link
            href="/"
            aria-label="Open Healthcare Network Foundation home"
            className={cn('-m-1 shrink-0 rounded-md p-1', focusRing)}
          >
            <Logo className="h-10 w-auto" />
          </Link>

          <PopoverGroup
            as="nav"
            aria-label="Main"
            className="hidden flex-1 items-center justify-center gap-0.5 lg:flex"
          >
            {siteNav.map((group) =>
              group.items ? (
                <DesktopMenu
                  key={group.label}
                  group={group}
                  pathname={pathname}
                />
              ) : (
                <Link
                  key={group.label}
                  href={group.href}
                  aria-current={
                    isActive(group.href, pathname) ? 'page' : undefined
                  }
                  className={cn(
                    triggerClass,
                    'aria-[current=page]:text-primary',
                  )}
                >
                  {group.label}
                </Link>
              ),
            )}
          </PopoverGroup>

          <div className="ml-auto flex items-center gap-2 lg:ml-0">
            <ButtonLink
              href="/contact"
              size="sm"
              className="hidden sm:inline-flex"
            >
              Talk to us
            </ButtonLink>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              aria-expanded={mobileOpen}
              className={cn(
                'inline-flex size-10 items-center justify-center rounded-md text-foreground ring-1 ring-border transition-colors hover:bg-muted lg:hidden',
                focusRing,
              )}
            >
              <Menu className="size-5" aria-hidden="true" />
            </button>
          </div>
        </Container>
      </header>
      <MobileMenu
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        pathname={pathname}
      />
    </>
  )
}

/**
 * Deep green with the CARE mark set into it: the CARE icon as a faint repeating
 * pattern that fades in towards the right, a soft emerald glow and a thin brand-green rule along the
 * bottom edge.
 */
function NavBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      <div className="absolute inset-0 bg-[linear-gradient(90deg,var(--color-primary-950)_0%,var(--color-primary-950)_45%,color-mix(in_oklab,var(--color-primary-900)_80%,var(--color-primary-950))_100%)]" />
      <div className="absolute -top-24 right-[8%] h-48 w-[36rem] bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--color-primary-500)_22%,transparent),transparent)]" />
      <div className="absolute inset-y-0 right-0 w-2/3 bg-white [mask-image:url(/brand/care-icon-pattern.svg),linear-gradient(90deg,transparent,black_70%)] [mask-composite:intersect] [mask-size:64px_57.5px,100%_100%] [mask-position:0_3px,0_0] [mask-repeat:repeat,no-repeat] opacity-[0.08]" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-[linear-gradient(90deg,transparent,#58b460_30%,#4fa85f_70%,transparent)] opacity-60" />
    </div>
  )
}

function DesktopMenu({
  group,
  pathname,
}: {
  group: NavGroup
  pathname: string | null
}) {
  const active = groupIsActive(group, pathname)
  const mega = group.layout === 'mega'

  return (
    <Popover>
      <PopoverButton className={cn(triggerClass, active && 'text-primary')}>
        {group.label}
        <ChevronDown
          className="size-4 opacity-70 transition-transform group-data-open:rotate-180"
          aria-hidden="true"
        />
      </PopoverButton>
      <PopoverPanel
        anchor={{ to: 'bottom', gap: 12, padding: 16 }}
        transition
        className={cn(
          'z-50 rounded-2xl border border-border bg-popover p-2 text-popover-foreground shadow-xl shadow-primary-950/10 transition duration-150 ease-out data-closed:-translate-y-1 data-closed:opacity-0',
          mega ? 'w-[min(44rem,calc(100vw-2rem))]' : 'w-80',
        )}
      >
        {group.label === 'CARE' ? (
          <CarePanel group={group} pathname={pathname} />
        ) : (
          <>
            <div className={cn('grid gap-0.5', mega && 'grid-cols-2')}>
              {group.items?.map((item) => (
                <PanelItem key={item.href} item={item} pathname={pathname} />
              ))}
            </div>
            {group.secondary && (
              <div className="mt-2 border-t border-border px-3 pt-3 pb-1">
                <p className="text-xs font-semibold text-soft-foreground">
                  {group.secondary.label}
                </p>
                <ul className="mt-1 grid grid-cols-2 gap-x-2">
                  {group.secondary.items.map((item) => (
                    <li key={item.href}>
                      <CloseButton
                        as={Link}
                        href={item.href}
                        aria-current={
                          isActive(item.href, pathname) ? 'page' : undefined
                        }
                        className={cn(
                          'block rounded-md py-1.5 text-sm text-muted-foreground hover:text-foreground aria-[current=page]:font-semibold aria-[current=page]:text-primary',
                          focusRing,
                        )}
                      >
                        {item.label}
                      </CloseButton>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {group.footer && (
              <div className="mt-2 border-t border-border p-1 pt-2">
                <CloseButton
                  as={Link}
                  href={group.footer.href}
                  className={cn(
                    'flex items-center justify-between rounded-lg px-3 py-2 text-sm font-semibold text-primary hover:bg-muted',
                    focusRing,
                  )}
                >
                  {group.footer.label}
                  <ArrowRight className="size-4" aria-hidden="true" />
                </CloseButton>
              </div>
            )}
          </>
        )}
      </PopoverPanel>
    </Popover>
  )
}

/** CARE gets a featured card for the current release. */
function CarePanel({
  group,
  pathname,
}: {
  group: NavGroup
  pathname: string | null
}) {
  return (
    <div className="grid gap-2 sm:grid-cols-[15rem_1fr]">
      <CloseButton
        as={Link}
        href="/releases/care-matcha"
        className={cn(
          'tone-primary-dark group/feat relative isolate flex flex-col justify-between overflow-hidden rounded-xl bg-background p-5 text-foreground',
          focusRing,
        )}
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(90%_70%_at_0%_0%,var(--color-primary-800),transparent)]"
        />
        <img
          src="/brand/Care-logotype-on-dark.svg"
          alt="CARE"
          width={2000}
          height={520}
          className="h-7 w-auto self-start"
        />
        <div className="mt-10">
          <p className="text-xs font-semibold text-primary">New release</p>
          <p className="mt-1 text-lg/6 font-semibold">CARE 3.1 Matcha</p>
          <p className="mt-1 text-sm/5 text-muted-foreground">
            Forms that act, workspaces, an App Store and CARE AI.
          </p>
          <p className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary">
            See what&rsquo;s new
            <ArrowRight
              className="size-4 transition-transform group-hover/feat:translate-x-0.5"
              aria-hidden="true"
            />
          </p>
        </div>
      </CloseButton>
      <div className="grid content-start gap-0.5">
        {group.items?.map((item) => (
          <PanelItem key={item.href} item={item} pathname={pathname} />
        ))}
      </div>
    </div>
  )
}

function PanelItem({
  item,
  pathname,
}: {
  item: NavLink
  pathname: string | null
}) {
  const Icon = item.icon
  return (
    <CloseButton
      as={Link}
      href={item.href}
      aria-current={isActive(item.href, pathname) ? 'page' : undefined}
      {...(item.external ? { target: '_blank', rel: 'noreferrer' } : {})}
      className={cn(
        'group/item flex gap-3 rounded-lg p-3 transition-colors hover:bg-muted aria-[current=page]:bg-muted',
        focusRing,
      )}
    >
      {Icon && (
        <span className="flex size-9 shrink-0 items-center justify-center rounded-md bg-primary-50 text-primary-800 ring-1 ring-primary-100 ring-inset group-hover/item:bg-background">
          <Icon className="size-[18px]" strokeWidth={1.75} aria-hidden="true" />
        </span>
      )}
      <span className="min-w-0">
        <span className="flex items-center gap-1 text-sm/5 font-semibold text-foreground group-aria-[current=page]/item:text-primary">
          {item.label}
          {item.external && (
            <ArrowUpRight
              className="size-3.5 text-muted-foreground"
              aria-hidden="true"
            />
          )}
        </span>
        {item.description && (
          <span className="mt-0.5 block text-sm/5 text-muted-foreground">
            {item.description}
          </span>
        )}
      </span>
    </CloseButton>
  )
}

function MobileMenu({
  open,
  onClose,
  pathname,
}: {
  open: boolean
  onClose: () => void
  pathname: string | null
}) {
  return (
    <Dialog open={open} onClose={onClose} className="lg:hidden">
      <DialogPanel
        transition
        className="fixed inset-0 z-[70] flex flex-col overflow-y-auto bg-background text-foreground transition duration-200 ease-out data-closed:opacity-0"
      >
        <div className="sticky top-0 z-10 border-b border-border bg-background">
          <Container className="flex h-16 items-center justify-between">
            <Link
              href="/"
              onClick={onClose}
              aria-label="Open Healthcare Network Foundation home"
              className={cn('-m-1 rounded-md p-1', focusRing)}
            >
              <Logo className="h-10 w-auto" />
            </Link>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close menu"
              className={cn(
                'inline-flex size-10 items-center justify-center rounded-md ring-1 ring-border hover:bg-muted',
                focusRing,
              )}
            >
              <X className="size-5" aria-hidden="true" />
            </button>
          </Container>
        </div>
        <Container className="flex-1 py-4">
          <nav aria-label="Main">
            <ul className="divide-y divide-border">
              {siteNav.map((group) => (
                <li key={group.label}>
                  {group.items ? (
                    <Disclosure defaultOpen={groupIsActive(group, pathname)}>
                      <DisclosureButton
                        className={cn(
                          'group flex w-full items-center justify-between rounded-md py-4 text-left text-base font-semibold',
                          groupIsActive(group, pathname) && 'text-primary',
                          focusRing,
                        )}
                      >
                        {group.label}
                        <ChevronDown
                          className="size-5 text-muted-foreground transition-transform group-data-open:rotate-180"
                          aria-hidden="true"
                        />
                      </DisclosureButton>
                      <DisclosurePanel as="ul" className="grid gap-1 pb-4">
                        {[
                          ...group.items,
                          ...(group.secondary?.items ?? []),
                          ...(group.footer ? [group.footer] : []),
                        ].map((item) => (
                          <li key={item.href}>
                            <MobileLink
                              item={item}
                              pathname={pathname}
                              onClose={onClose}
                            />
                          </li>
                        ))}
                      </DisclosurePanel>
                    </Disclosure>
                  ) : (
                    <Link
                      href={group.href}
                      onClick={onClose}
                      aria-current={
                        isActive(group.href, pathname) ? 'page' : undefined
                      }
                      className={cn(
                        'flex rounded-md py-4 text-base font-semibold aria-[current=page]:text-primary',
                        focusRing,
                      )}
                    >
                      {group.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        </Container>
        <div className="sticky bottom-0 border-t border-border bg-background">
          <Container className="grid grid-cols-2 gap-3 py-4">
            <ButtonLink href="/support" variant="outline">
              Support OHC
            </ButtonLink>
            <ButtonLink href="/contact">Talk to us</ButtonLink>
          </Container>
        </div>
      </DialogPanel>
    </Dialog>
  )
}

function MobileLink({
  item,
  pathname,
  onClose,
}: {
  item: NavLink
  pathname: string | null
  onClose: () => void
}) {
  const Icon = item.icon
  return (
    <Link
      href={item.href}
      onClick={onClose}
      aria-current={isActive(item.href, pathname) ? 'page' : undefined}
      {...(item.external ? { target: '_blank', rel: 'noreferrer' } : {})}
      className={cn(
        'flex min-h-11 items-center gap-3 rounded-lg px-2 py-2 text-[15px] text-muted-foreground hover:bg-muted hover:text-foreground aria-[current=page]:bg-muted aria-[current=page]:font-semibold aria-[current=page]:text-primary',
        focusRing,
      )}
    >
      {Icon && (
        <Icon
          className="size-[18px] shrink-0 text-primary"
          strokeWidth={1.75}
          aria-hidden="true"
        />
      )}
      {item.label}
    </Link>
  )
}
