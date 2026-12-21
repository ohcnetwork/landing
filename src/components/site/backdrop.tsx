import { cn } from '@/lib/utils'

/**
 * The keynote-deck backdrop for dark bands: a near-black to deep-emerald
 * gradient, two soft emerald glows, a faint grid and a CARE icon watermark.
 * Purely decorative; place it as the first child of a `relative isolate`
 * element with the `dark tone-ink` classes.
 *
 * Glows are radial gradients rather than blur filters, which keeps them cheap
 * to paint on phones.
 */
export function Backdrop({
  watermark = true,
  grid = true,
  glow = 'top',
  surface = 'ink',
  className,
}: {
  /** `ink` is near-black to emerald; `brand` is the solid OHC green panel. */
  surface?: 'ink' | 'brand'
  watermark?: boolean
  grid?: boolean
  /** Where the main glow sits. */
  glow?: 'top' | 'center'
  className?: string
}) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute inset-0 -z-10 overflow-hidden',
        className,
      )}
    >
      <div
        className={cn(
          'absolute inset-0',
          surface === 'brand'
            ? 'bg-[linear-gradient(155deg,var(--color-primary-600)_0%,var(--color-primary-700)_45%,var(--color-primary-800)_100%)]'
            : 'bg-[linear-gradient(155deg,var(--color-neutral-950)_0%,var(--color-neutral-950)_38%,var(--color-primary-950)_100%)]',
        )}
      />
      <div
        className={cn(
          'absolute left-1/2 h-[44rem] w-[80rem] -translate-x-1/2 bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--color-primary-500)_30%,transparent),transparent)]',
          glow === 'top' ? '-top-72' : 'top-1/2 -translate-y-1/2',
        )}
      />
      <div className="absolute -right-48 -bottom-48 size-[40rem] bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--color-primary-400)_14%,transparent),transparent)]" />
      {grid && (
        <div className="absolute inset-0 bg-[linear-gradient(to_right,color-mix(in_oklab,white_5%,transparent)_1px,transparent_1px),linear-gradient(to_bottom,color-mix(in_oklab,white_5%,transparent)_1px,transparent_1px)] [mask-image:radial-gradient(ellipse_70%_55%_at_50%_0%,black,transparent)] bg-[size:56px_56px]" />
      )}
      {watermark && (
        <div
          className={cn(
            'absolute -right-24 -bottom-28 size-[26rem] bg-white [mask:url(/brand/Care-Icon-on-light.svg)_center/contain_no-repeat] sm:size-[36rem]',
            surface === 'brand' ? 'opacity-[0.06]' : 'opacity-[0.035]',
          )}
        />
      )}
    </div>
  )
}
