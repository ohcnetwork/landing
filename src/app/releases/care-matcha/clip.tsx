import { DemoClip } from '@/components/site/demo-clip'
import styles from './page.module.css'

// The release page keeps its own dark clip styling; the lazy load/unload
// behaviour lives in the shared DemoClip.
export function Clip({
  slug,
  label,
  priority = false,
}: {
  slug: string
  label: string
  priority?: boolean
}) {
  return (
    <DemoClip
      slug={slug}
      label={label}
      priority={priority}
      unstyled
      className={styles.clip}
      toggleClassName={styles.clipToggle}
    />
  )
}
