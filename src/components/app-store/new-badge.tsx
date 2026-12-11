'use client'

import { useEffect, useState } from 'react'

import { Badge } from '@/components/ui/badge'
import { isNewApp, type StoreApp } from '@/lib/app-store'

/**
 * "New" for an app the store approved in the last 30 days. Pages are built
 * ahead of time, so it's worked out in the browser, against today's date.
 */
export function NewBadge({
  app,
  className,
}: {
  app: Pick<StoreApp, 'approved_at'>
  className?: string
}) {
  const [now, setNow] = useState<number>()
  useEffect(() => setNow(Date.now()), [])

  if (now === undefined || !isNewApp(app, now)) return null
  return (
    <Badge variant="primary" solid size="sm" className={className}>
      New
    </Badge>
  )
}
