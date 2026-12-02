import { cn } from '@/lib/utils'

export interface Logo {
  name: string
  /** File inside public/logos/technology. */
  image: string
  url: string
}

/** Partner logos on even tiles, each linking out. */
export function LogoWall({
  logos,
  className,
}: {
  logos: Logo[]
  className?: string
}) {
  return (
    <ul
      role="list"
      className={cn(
        'grid grid-cols-2 gap-px overflow-hidden rounded-xl bg-border ring-1 ring-border sm:grid-cols-3 lg:grid-cols-4',
        className,
      )}
    >
      {logos.map((logo) => (
        <li key={logo.name} className="bg-card">
          <a
            href={logo.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex h-28 flex-col items-center justify-center gap-3 px-6 outline-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-indigo-500 sm:h-32"
          >
            <img
              src={`/logos/technology/${logo.image}`}
              alt={logo.name}
              loading="lazy"
              className="h-9 w-auto max-w-32 object-contain opacity-70 grayscale transition group-hover:opacity-100 group-hover:grayscale-0 sm:h-10"
            />
            <span className="text-xs/5 font-medium text-muted-foreground">
              {logo.name}
            </span>
          </a>
        </li>
      ))}
    </ul>
  )
}
