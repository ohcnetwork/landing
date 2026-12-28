import {
  Activity,
  Baby,
  BadgeCheck,
  BookOpen,
  Boxes,
  Building2,
  Code2,
  Droplet,
  FileText,
  FlaskConical,
  Github,
  HandCoins,
  HandHeart,
  Handshake,
  HeartPulse,
  Hospital,
  Landmark,
  Layers,
  LifeBuoy,
  type LucideIcon,
  Mail,
  Monitor,
  Network,
  Newspaper,
  PawPrint,
  Presentation,
  Rocket,
  ShieldCheck,
  Siren,
  Sparkles,
  Stethoscope,
  Store,
  Users,
  Workflow,
} from 'lucide-react'

/**
 * One source of truth for the site's information architecture. The header,
 * the mobile menu and the footer all read from here, so a new page is linked
 * everywhere by adding it once.
 */

export interface NavLink {
  href: string
  label: string
  description?: string
  icon?: LucideIcon
  external?: boolean
}

export interface NavGroup {
  label: string
  /** Where the top-level label points on mobile and for "active" matching. */
  href: string
  /** `mega` renders a two-column panel with a featured card. */
  layout?: 'list' | 'mega'
  items?: NavLink[]
  /** Optional secondary list shown under a divider inside the panel. */
  secondary?: { label: string; items: NavLink[] }
  /** Optional "see all" link at the bottom of the panel. */
  footer?: NavLink
}

export const siteNav: NavGroup[] = [
  {
    label: 'Foundation',
    href: '/about',
    items: [
      {
        href: '/about',
        label: 'Mission',
        description: 'Why a neutral foundation stewards CARE',
        icon: Landmark,
      },
      {
        href: '/foundation/governance',
        label: 'Governance',
        description: 'How decisions, releases and funds are handled',
        icon: Workflow,
      },
      {
        href: '/about/team',
        label: 'Board & Advisors',
        description: 'The people accountable for the commons',
        icon: Users,
      },
      {
        href: '/about/team/foundation',
        label: 'Foundation Team',
        description: 'Maintainers, engineers and operators',
        icon: HandHeart,
      },
      {
        href: '/about/security-compliance',
        label: 'Security & Compliance',
        description: 'ISO certifications, audits and disclosure',
        icon: ShieldCheck,
      },
    ],
    secondary: {
      label: 'Newsroom',
      items: [
        { href: '/blog', label: 'Blog', icon: Newspaper },
        { href: '/showcases', label: 'Showcases', icon: Presentation },
        { href: '/press-media', label: 'Press & Media', icon: FileText },
        { href: '/careers', label: 'Careers', icon: Rocket },
      ],
    },
  },
  {
    label: 'CARE',
    href: '/product/care-core',
    layout: 'mega',
    items: [
      {
        href: '/product/care-core',
        label: 'CARE Core',
        description: 'The open-source EMR and hospital platform',
        icon: Layers,
      },
      {
        href: '/product/care-ai',
        label: 'CARE AI',
        description: 'Scribe, vision and assistive AI, under your control',
        icon: Sparkles,
      },
      {
        href: '/product/apps-integrations',
        label: 'Apps & Integrations',
        description: 'Plugins, integrations and connectors',
        icon: Boxes,
      },
      {
        href: '/apps',
        label: 'App Store',
        description: 'Every app you can install on CARE today',
        icon: Store,
      },
      {
        href: '/product/standards-architecture',
        label: 'Standards & Architecture',
        description: 'FHIR R5, ABDM and a self-hostable stack',
        icon: Network,
      },
      {
        href: '/releases',
        label: 'Releases',
        description: 'What shipped in every CARE release',
        icon: Rocket,
      },
    ],
  },
  {
    label: 'Solutions',
    href: '/solutions',
    layout: 'mega',
    items: [
      {
        href: '/solutions/hospital-management',
        label: 'Hospital Management',
        description: 'Admissions to discharge, in one record',
        icon: Hospital,
      },
      {
        href: '/solutions/emergency-critical-care',
        label: 'Emergency & Critical Care',
        description: 'Triage, resuscitation and ICU workflows',
        icon: Siren,
      },
      {
        href: '/solutions/teleicu',
        label: 'TeleICU',
        description: 'Remote intensivists for every bed',
        icon: Monitor,
      },
      {
        href: '/solutions/mother-child-health',
        label: 'Mother & Child Health',
        description: 'Pregnancy, birth and the first five years',
        icon: Baby,
      },
      {
        href: '/solutions/diabetes',
        label: 'Diabetes Care',
        description: 'Screening, clinic, insulin and foot care',
        icon: Droplet,
      },
      {
        href: '/solutions/palliative-care',
        label: 'Palliative Care',
        description: 'Home-based care across the community',
        icon: HeartPulse,
      },
      {
        href: '/solutions/specialty-clinics',
        label: 'Specialty Clinics',
        description: 'Dental, vision and specialty workspaces',
        icon: Stethoscope,
      },
      {
        href: '/solutions/care-clinics',
        label: 'Care Clinics',
        description: 'Outpatient clinics and small practices',
        icon: Building2,
      },
      {
        href: '/solutions/diagnostics-pharmacy',
        label: 'Diagnostics & Pharmacy',
        description: 'Lab, imaging and medication supply',
        icon: FlaskConical,
      },
      {
        href: '/solutions/care-janwar',
        label: 'Care Janwar',
        description: 'Veterinary and animal health',
        icon: PawPrint,
      },
    ],
    footer: { href: '/solutions', label: 'All solutions' },
  },
  {
    label: 'Impact',
    href: '/impact',
  },
  {
    label: 'Ecosystem',
    href: '/network',
    items: [
      {
        href: '/network',
        label: 'The Network',
        description: 'Governments, hospitals and partners on CARE',
        icon: Network,
      },
      {
        href: '/ecosystem/implementation-partners',
        label: 'Implementation Partners',
        description: 'Teams who deploy and support CARE',
        icon: Handshake,
      },
      {
        href: 'https://experience.ohc.network/partner-programme/',
        label: 'Become a CARE partner',
        description: 'Join the partner programme and get listed',
        icon: BadgeCheck,
        external: true,
      },
      {
        href: '/ecosystem/clinicians',
        label: 'Clinicians',
        description: 'The clinical community shaping CARE',
        icon: Stethoscope,
      },
    ],
  },
  {
    label: 'Developers',
    href: '/developers',
    items: [
      {
        href: '/developers',
        label: 'Developer hub',
        description: 'Run, extend and contribute to CARE',
        icon: Code2,
      },
      {
        href: '/build-on-care',
        label: 'Build on CARE',
        description: 'Ship a plugin or app on the platform',
        icon: Boxes,
      },
      {
        href: 'https://github.com/ohcnetwork',
        label: 'GitHub',
        description: 'Source code for every CARE project',
        icon: Github,
        external: true,
      },
    ],
  },
  {
    label: 'Support',
    href: '/support',
    items: [
      {
        href: '/support',
        label: 'Support OHC',
        description: 'Fund the open healthcare commons',
        icon: HandCoins,
      },
      {
        href: '/support/how-to-fund',
        label: 'How to fund us',
        description: 'Grants, CSR and individual giving',
        icon: Landmark,
      },
      {
        href: '/supporters',
        label: 'Supporters',
        description: 'The institutions behind the foundation',
        icon: HandHeart,
      },
    ],
    secondary: {
      label: 'Help',
      items: [
        { href: '/faq', label: 'FAQ', icon: LifeBuoy },
        { href: '/contact', label: 'Contact', icon: Mail },
        {
          href: '/system-requirements',
          label: 'Browser requirements',
          icon: Activity,
        },
        { href: '/funding.json', label: 'Support metadata', icon: BookOpen },
      ],
    },
  },
]

export const footerNav: { label: string; items: NavLink[] }[] = [
  {
    label: 'Foundation',
    items: [
      { href: '/about', label: 'Mission' },
      { href: '/foundation/governance', label: 'Governance' },
      { href: '/about/team', label: 'Board & Advisors' },
      { href: '/about/team/foundation', label: 'Foundation Team' },
      { href: '/foundation/documents', label: 'Foundation Docs' },
      { href: '/foundation/iso', label: 'ISO Certifications' },
      { href: '/careers', label: 'Careers' },
    ],
  },
  {
    label: 'CARE Platform',
    items: [
      { href: '/product/care-core', label: 'CARE Core' },
      { href: '/product/care-ai', label: 'CARE AI' },
      { href: '/product/apps-integrations', label: 'Apps & Integrations' },
      { href: '/apps', label: 'App Store' },
      {
        href: '/product/standards-architecture',
        label: 'Standards & Architecture',
      },
      { href: '/about/security-compliance', label: 'Security & Compliance' },
      { href: '/releases', label: 'Releases' },
    ],
  },
  {
    label: 'Solutions',
    items: [
      { href: '/solutions/hospital-management', label: 'Hospital Management' },
      {
        href: '/solutions/emergency-critical-care',
        label: 'Emergency & Critical Care',
      },
      { href: '/solutions/teleicu', label: 'TeleICU' },
      {
        href: '/solutions/mother-child-health',
        label: 'Mother & Child Health',
      },
      { href: '/solutions/diabetes', label: 'Diabetes Care' },
      { href: '/solutions/palliative-care', label: 'Palliative Care' },
      { href: '/solutions/specialty-clinics', label: 'Specialty Clinics' },
      { href: '/solutions/care-clinics', label: 'CARE Clinic' },
      {
        href: '/solutions/diagnostics-pharmacy',
        label: 'Diagnostics & Pharmacy',
      },
      { href: '/solutions/care-janwar', label: 'Animal Health' },
    ],
  },
  {
    label: 'Ecosystem',
    items: [
      { href: '/network', label: 'The Network' },
      {
        href: '/ecosystem/implementation-partners',
        label: 'Implementation Partners',
      },
      {
        href: 'https://experience.ohc.network/partner-programme/',
        label: 'Become a CARE partner',
        external: true,
      },
      { href: '/ecosystem/clinicians', label: 'Clinicians' },
      { href: '/build-on-care', label: 'Build on Care' },
      { href: '/developers', label: 'Developers' },
      { href: '/impact', label: 'Impact' },
    ],
  },
  {
    label: 'Support',
    items: [
      { href: '/support', label: 'Support OHC' },
      { href: '/support/how-to-fund', label: 'How to Fund Us' },
      { href: '/supporters', label: 'Supporters' },
      { href: '/funding.json', label: 'Support metadata' },
    ],
  },
  {
    label: 'Resources',
    items: [
      { href: '/blog', label: 'Blog' },
      { href: '/faq', label: 'FAQ' },
      { href: '/system-requirements', label: 'Browser requirements' },
      { href: '/showcases', label: 'Showcases' },
      { href: '/press-media', label: 'Press & Media' },
      { href: '/contact', label: 'Contact' },
    ],
  },
]

/** Routes with their own full-screen chrome: no site header or footer. */
export function hasOwnChrome(pathname: string | null): boolean {
  if (!pathname) return false
  const path = pathname.replace(/\/$/, '') || '/'
  return path === '/events/3.1-demo' || path.startsWith('/events/3.1-demo/')
}

export function isActive(href: string, pathname: string | null): boolean {
  if (!pathname || /^https?:/.test(href)) return false
  const path = pathname.replace(/\/$/, '') || '/'
  if (href === '/') return path === '/'
  return path === href || path.startsWith(href + '/')
}

export function groupIsActive(group: NavGroup, pathname: string | null) {
  return (
    isActive(group.href, pathname) ||
    !!group.items?.some((item) => isActive(item.href, pathname)) ||
    !!group.secondary?.items.some((item) => isActive(item.href, pathname))
  )
}
