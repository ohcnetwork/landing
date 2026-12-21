import { ArrowRight } from 'lucide-react'

import { Link } from '@/components/link'
import { cn } from '@/lib/utils'

const pages = [
  {
    href: '/about',
    title: 'Mission',
    text: 'Why a neutral foundation looks after CARE',
    src: '/home/today/family.webp',
    alt: 'A family sitting together outside their home',
  },
  {
    href: '/foundation/governance',
    title: 'Governance',
    text: 'Who decides what, in the open',
    src: '/blog/activities/care-live-in-bhutan/meeting.jpg',
    alt: 'A meeting about CARE around a long table in Bhutan',
  },
  {
    href: '/about/team',
    title: 'Board and advisors',
    text: 'The people accountable for the foundation',
    src: '/blog/activities/care-clinic-launch/launch.jpg',
    alt: 'Guests on stage at the CARE Clinic launch in Kochi',
  },
  {
    href: '/about/team/foundation',
    title: 'Foundation team',
    text: 'The engineers and operators behind CARE',
    src: '/home/today/engineers.webp',
    alt: 'The CARE engineering team standing together outside their office',
  },
  {
    href: '/about/security-compliance',
    title: 'Security and compliance',
    text: 'How patient data stays safe',
    src: '/home/today/registration.webp',
    alt: 'A registration clerk enters a patient’s details at a hospital desk',
  },
  {
    href: '/foundation/documents',
    title: 'Documents',
    text: 'Registration, tax and ISO certificates',
    src: '/home/today/arike-coordinator.webp',
    alt: 'A social worker takes notes at her desk',
  },
]

/**
 * Photo cards linking the foundation pages to each other. Pass the current
 * page's path as `current` to leave it out.
 */
export function FoundationLinks({
  current,
  className,
}: {
  current: string
  className?: string
}) {
  const items = pages.filter((p) => p.href !== current)
  return (
    <ul
      data-reveal-children=""
      className={cn(
        'grid gap-x-4 gap-y-8 sm:grid-cols-2 sm:gap-x-6',
        items.length === 5 ? 'lg:grid-cols-5' : 'lg:grid-cols-3',
        className,
      )}
    >
      {items.map((p) => (
        <li key={p.href}>
          <Link
            href={p.href}
            className="group block rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-500"
          >
            <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-muted ring-1 ring-border">
              <img
                src={p.src}
                alt={p.alt}
                loading="lazy"
                decoding="async"
                className="block h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
            </div>
            <p className="mt-4 flex items-center gap-1 text-base/6 font-semibold text-foreground group-hover:text-primary">
              {p.title}
              <ArrowRight
                className="size-4 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </p>
            <p className="mt-1 text-sm/6 text-muted-foreground">{p.text}</p>
          </Link>
        </li>
      ))}
    </ul>
  )
}
