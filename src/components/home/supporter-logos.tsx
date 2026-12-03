import { cn } from '@/lib/utils'

const logos = [
  { src: '/logos/aicte.png', alt: 'AICTE', className: 'max-w-32' },
  {
    src: '/logos/e-gov-foundation-logo.png',
    alt: 'eGov Foundation',
    className: 'max-w-28',
  },
  { src: '/logos/ACT-Logo.png', alt: 'ACT', className: 'max-w-20' },
  {
    src: '/logos/logo-msdf-color.svg',
    alt: 'Michael & Susan Dell Foundation',
    className: 'max-w-40',
  },
  { src: '/logos/ima-kochi.png', alt: 'IMA Kochi', className: 'max-w-20' },
  {
    src: '/logos/kerala-startup-mission.svg',
    alt: 'Kerala Startup Mission',
    className: 'max-w-32',
  },
  {
    src: '/logos/saturn-global-logo.svg',
    alt: 'Saturn Global',
    className: 'max-w-32',
  },
  { src: '/logos/swasth.svg', alt: 'Swasth', className: 'max-w-28' },
]

/** The institutions that support the foundation, in a quiet grayscale row. */
export function SupporterLogos({ className }: { className?: string }) {
  return (
    <ul
      className={cn(
        'grid grid-cols-2 items-center gap-x-8 gap-y-8 sm:grid-cols-4 lg:grid-cols-8',
        className,
      )}
    >
      {logos.map((logo) => (
        <li key={logo.src} className="flex h-10 items-center justify-center">
          <img
            src={logo.src}
            alt={logo.alt}
            loading="lazy"
            className={cn(
              'max-h-9 w-auto object-contain opacity-70 grayscale transition hover:opacity-100 hover:grayscale-0',
              logo.className,
            )}
          />
        </li>
      ))}
    </ul>
  )
}
