import { ExternalLink, FileText } from 'lucide-react'

import { cn } from '@/lib/utils'

export interface FoundationDocument {
  title: string
  description: string
  /** File name inside public/docs. */
  file: string
}

export function docUrl(filename: string) {
  return `/docs/${encodeURIComponent(filename)}`
}

/** A PDF in public/docs as a whole-card link. */
export function DocumentCard({
  doc,
  className,
}: {
  doc: FoundationDocument
  className?: string
}) {
  return (
    <li
      className={cn(
        'group relative flex flex-col rounded-xl border border-border bg-card p-6 shadow-xs transition-colors hover:border-primary-300 has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-2 has-[a:focus-visible]:outline-indigo-500',
        className,
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex size-10 items-center justify-center rounded-lg bg-primary-50 text-primary-800 ring-1 ring-primary-100 ring-inset">
          <FileText className="size-5" strokeWidth={1.75} aria-hidden="true" />
        </div>
        <span className="rounded-md border border-border px-2 py-0.5 font-mono text-xs/5 text-muted-foreground">
          PDF
        </span>
      </div>
      <h3 className="mt-5 text-base/7 font-semibold tracking-tight text-foreground">
        <a
          href={docUrl(doc.file)}
          target="_blank"
          rel="noopener noreferrer"
          className="outline-none after:absolute after:inset-0 after:rounded-xl"
        >
          {doc.title}
        </a>
      </h3>
      <p className="mt-2 grow text-sm/6 text-pretty text-muted-foreground">
        {doc.description}
      </p>
      <p
        aria-hidden="true"
        className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary"
      >
        View document
        <ExternalLink className="size-3.5" />
      </p>
    </li>
  )
}

export function DocumentGrid({
  docs,
  columns = 3,
}: {
  docs: FoundationDocument[]
  columns?: 2 | 3 | 4
}) {
  return (
    <ul
      role="list"
      className={cn(
        'grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6',
        columns === 3 && 'lg:grid-cols-3',
        columns === 4 && 'lg:grid-cols-4',
      )}
    >
      {docs.map((doc) => (
        <DocumentCard key={doc.file} doc={doc} />
      ))}
    </ul>
  )
}
