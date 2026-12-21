import { PersonLinks, type Person } from '@/components/company'
import { cn } from '@/lib/utils'

/**
 * Photo-first roster: a large portrait per person, with name, role and
 * profile links under it. People without a photo get their initials.
 */
export function PortraitGrid({
  people,
  className,
}: {
  people: Person[]
  className?: string
}) {
  return (
    <ul
      role="list"
      data-reveal-children=""
      className={cn(
        'grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 md:grid-cols-3 lg:grid-cols-4',
        className,
      )}
    >
      {people.map((p) => (
        <li key={p.name}>
          <div className="aspect-[4/5] overflow-hidden rounded-2xl bg-muted ring-1 ring-border">
            {p.image ? (
              <img
                src={p.image}
                alt={p.name}
                loading="lazy"
                decoding="async"
                className="block h-full w-full object-cover object-top"
              />
            ) : (
              <div
                aria-hidden="true"
                className="grid h-full w-full place-items-center bg-primary-50 text-4xl font-semibold text-primary-800"
              >
                {p.initials}
              </div>
            )}
          </div>
          <h3 className="mt-4 text-base/6 font-semibold text-foreground sm:text-lg/7">
            {p.name}
          </h3>
          <p className="mt-1 text-sm/6 text-pretty text-muted-foreground">
            {p.role}
          </p>
          <div className="mt-3">
            <PersonLinks person={p} />
          </div>
        </li>
      ))}
    </ul>
  )
}
