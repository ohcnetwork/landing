'use client'

import { usePathname } from 'next/navigation'

import { Link } from '@/components/link'
import { Logo } from '@/components/logo'
import { Separator } from '@/components/ui/separator'
import { cn } from '@/lib/utils'
import { Container } from './container'
import { footerNav, hasOwnChrome } from './nav'

const linkClass =
  'rounded-sm text-sm/6 text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500'

/**
 * Site-wide footer: foundation identity and registered details, the sitemap
 * from ./nav.ts, social links and copyright. Rendered once in the root
 * layout; routes with their own chrome get nothing.
 */
export function SiteFooter() {
  const pathname = usePathname()
  if (hasOwnChrome(pathname)) return null

  return (
    <footer className="border-t border-border bg-soft-background text-foreground">
      <h2 className="sr-only">Footer</h2>
      <Container className="py-14 sm:py-20">
        <div className="grid gap-12 xl:grid-cols-12 xl:gap-8">
          <div className="xl:col-span-4">
            <Link
              href="/"
              aria-label="Open Healthcare Network Foundation home"
              className="inline-block rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
            >
              <Logo className="h-10 w-auto" />
            </Link>
            <p className="mt-5 max-w-sm text-sm/6 text-muted-foreground">
              A neutral foundation stewarding CARE and related open-source
              Digital Public Goods for interoperable, self-hostable healthcare.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <img
                src="/brand/Care-logotype-on-light.svg"
                alt="CARE"
                width={2000}
                height={520}
                className="h-6 w-auto"
              />
              <span className="text-xs/5 font-medium text-soft-foreground">
                Our flagship platform
              </span>
            </div>
            <dl className="mt-8 grid gap-5 text-sm/6 sm:grid-cols-2 xl:grid-cols-1">
              <div>
                <dt className="text-soft-foreground">Registered address</dt>
                <dd className="mt-1 text-foreground">
                  Open Healthcare Network Foundation
                  <br />
                  1st Floor, C M Complex, Kalavath Road, Palarivattom, Kochi,
                  Ernakulam, Kerala, India, 682025
                </dd>
              </div>
              <div className="grid gap-5">
                <div>
                  <dt className="text-soft-foreground">
                    Corporate Identity Number (CIN)
                  </dt>
                  <dd className="mt-1 font-mono text-[13px] text-foreground">
                    U88100KL2025NPL098818
                  </dd>
                </div>
                <div>
                  <dt className="text-soft-foreground">Email</dt>
                  <dd className="mt-1">
                    <Link
                      href="mailto:support@ohc.network"
                      className={cn(linkClass, 'font-medium text-foreground')}
                    >
                      support@ohc.network
                    </Link>
                  </dd>
                </div>
              </div>
            </dl>
          </div>

          <nav
            aria-label="Footer"
            className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-6 xl:col-span-8"
          >
            {footerNav.map((column) => (
              <div key={column.label}>
                <h3 className="text-sm/6 font-semibold text-foreground">
                  {column.label}
                </h3>
                <ul className="mt-4 space-y-3">
                  {column.items.map((item) => (
                    <li key={item.href}>
                      <Link href={item.href} className={linkClass}>
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <Separator className="mt-14 sm:mt-16" />

        <div className="mt-6 flex flex-col-reverse gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm/6 text-muted-foreground">
            &copy; {new Date().getFullYear()} Open Healthcare Network
            Foundation. CARE is open source under the MIT License.
          </p>
          <div className="flex items-center gap-1">
            <SocialLink
              href="https://github.com/ohcnetwork"
              label="Open Healthcare Network on GitHub"
            >
              <svg
                className="size-5"
                fill="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
              </svg>
            </SocialLink>
            <SocialLink
              href="https://linkedin.com/company/ohcnetwork"
              label="Open Healthcare Network on LinkedIn"
            >
              <svg
                className="size-5"
                fill="currentColor"
                viewBox="0 0 16 16"
                aria-hidden="true"
              >
                <path d="M14.82 0H1.18A1.169 1.169 0 000 1.154v13.694A1.168 1.168 0 001.18 16h13.64A1.17 1.17 0 0016 14.845V1.15A1.171 1.171 0 0014.82 0zM4.744 13.64H2.369V5.996h2.375v7.644zm-1.18-8.684a1.377 1.377 0 11.52-.106 1.377 1.377 0 01-.527.103l.007.003zm10.075 8.683h-2.375V9.921c0-.885-.015-2.025-1.234-2.025-1.218 0-1.425.966-1.425 1.968v3.775H6.233V5.997H8.51v1.05h.032c.317-.601 1.09-1.235 2.246-1.235 2.405-.005 2.851 1.578 2.851 3.63v4.197z" />
              </svg>
            </SocialLink>
          </div>
        </div>
      </Container>
    </footer>
  )
}

function SocialLink({
  href,
  label,
  children,
}: {
  href: string
  label: string
  children: React.ReactNode
}) {
  return (
    <Link
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      className="inline-flex size-10 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
    >
      {children}
    </Link>
  )
}
