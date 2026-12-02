import { Github, Globe2, Linkedin, type LucideIcon } from 'lucide-react'

import { cn } from '@/lib/utils'

export interface Person {
  name: string
  role: string
  image?: string
  initials: string
  note?: string
  github?: string
  linkedin?: string
  website?: string
}

function personLinks(person: Person) {
  const links: { label: string; href: string; icon: LucideIcon }[] = []
  if (person.github)
    links.push({ label: 'GitHub', href: person.github, icon: Github })
  if (person.linkedin)
    links.push({ label: 'LinkedIn', href: person.linkedin, icon: Linkedin })
  if (person.website)
    links.push({ label: 'Website', href: person.website, icon: Globe2 })
  return links
}

export function PersonPortrait({
  person,
  size = 'md',
}: {
  person: Person
  size?: 'md' | 'lg'
}) {
  const sizeClass = size === 'lg' ? 'size-24 sm:size-28' : 'size-16'
  if (person.image) {
    return (
      <img
        src={person.image}
        alt=""
        loading="lazy"
        className={cn(
          'shrink-0 rounded-full object-cover object-top ring-1 ring-border',
          sizeClass,
        )}
      />
    )
  }
  return (
    <div
      aria-hidden="true"
      className={cn(
        'flex shrink-0 items-center justify-center rounded-full bg-primary-50 font-semibold text-primary-800 ring-1 ring-primary-100',
        size === 'lg' ? 'text-2xl' : 'text-lg',
        sizeClass,
      )}
    >
      {person.initials}
    </div>
  )
}

export function PersonLinks({ person }: { person: Person }) {
  const links = personLinks(person)
  if (links.length === 0) return null
  return (
    <ul className="flex flex-wrap gap-2">
      {links.map((link) => (
        <li key={link.href}>
          <a
            href={link.href}
            target="_blank"
            rel="noreferrer"
            aria-label={`${person.name} on ${link.label}`}
            className="inline-flex size-9 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground transition-colors hover:border-primary-300 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
          >
            <link.icon className="size-4" aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  )
}

/** A roster card: portrait, name, role and profile links. */
export function PersonCard({
  person,
  size = 'md',
}: {
  person: Person
  size?: 'md' | 'lg'
}) {
  return (
    <li className="flex flex-col rounded-xl border border-border bg-card p-6 text-card-foreground shadow-xs">
      <PersonPortrait person={person} size={size} />
      <h3
        className={cn(
          'mt-6 font-semibold tracking-tight text-foreground',
          size === 'lg'
            ? 'text-xl/7 sm:text-2xl/8'
            : 'text-base/7 sm:text-lg/7',
        )}
      >
        {person.name}
      </h3>
      <p className="mt-1 text-sm/6 text-pretty text-muted-foreground sm:text-base/7">
        {person.role}
      </p>
      {person.note && (
        <p className="mt-3 text-sm/6 text-soft-foreground">{person.note}</p>
      )}
      {personLinks(person).length > 0 && (
        <div className="mt-auto pt-6">
          <PersonLinks person={person} />
        </div>
      )}
    </li>
  )
}

export function PeopleGrid({
  people,
  columns = 4,
  size = 'md',
  className,
}: {
  people: Person[]
  columns?: 2 | 3 | 4
  size?: 'md' | 'lg'
  className?: string
}) {
  return (
    <ul
      role="list"
      className={cn(
        'grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 sm:gap-6',
        columns === 3 && 'lg:grid-cols-3',
        columns === 4 && 'lg:grid-cols-4',
        className,
      )}
    >
      {people.map((person) => (
        <PersonCard key={person.name} person={person} size={size} />
      ))}
    </ul>
  )
}
