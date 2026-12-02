import { CtaBand } from '@/components/site/cta-band'

/**
 * @deprecated The site footer now renders once in the root layout
 * (src/components/site/site-footer.tsx). Pages that still render <Footer />
 * keep only its closing call to action; replace it with your own <CtaBand>
 * when you rebuild a page.
 */
export function Footer({
  showCallToAction = true,
}: {
  showCallToAction?: boolean
}) {
  if (!showCallToAction) return null
  return (
    <CtaBand
      eyebrow="Build the commons"
      title="Help steward open healthcare infrastructure for the long term."
      lead="Governments can deploy, institutions can support, implementation partners can localize, and contributors can strengthen the shared core."
      primary={{ href: '/support', label: 'Support the commons' }}
      secondary={{
        href: '/contact',
        label: 'Start a partnership conversation',
      }}
    />
  )
}
