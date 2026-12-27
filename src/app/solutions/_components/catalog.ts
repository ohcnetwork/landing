import { keralaGrid } from '@/lib/stats'
import {
  Baby,
  Building2,
  Droplet,
  FlaskConical,
  HeartPulse,
  Hospital,
  Monitor,
  PawPrint,
  Siren,
  Stethoscope,
  type LucideIcon,
} from 'lucide-react'

export type SolutionSlug =
  | 'hospital-management'
  | 'emergency-critical-care'
  | 'teleicu'
  | 'mother-child-health'
  | 'diabetes'
  | 'palliative-care'
  | 'care-clinics'
  | 'specialty-clinics'
  | 'diagnostics-pharmacy'
  | 'care-janwar'

export interface Solution {
  slug: SolutionSlug
  name: string
  /** One line: the value, not the feature list. */
  value: string
  icon: LucideIcon
  /**
   * Card thumbnail: a slug from /releases/care-matcha, or a full path
   * starting with `/` for an image kept elsewhere in /public.
   */
  poster: string
  posterAlt: string
  /** Short capability tags shown on the card. */
  tags: string[]
  /** Optional status line (only facts stated elsewhere on the site). */
  status?: string
}

export const solutions: Record<SolutionSlug, Solution> = {
  'hospital-management': {
    slug: 'hospital-management',
    name: 'Hospital Management',
    value:
      'Admission to discharge in one record: beds, orders, pharmacy, billing and printouts.',
    icon: Hospital,
    poster: 'bed-board',
    posterAlt: 'The CARE bed board showing occupied, vacant and reserved beds',
    tags: ['One-screen admission', 'Bed board', 'Pharmacy', 'Billing'],
    status: 'Live in 5 states',
  },
  'emergency-critical-care': {
    slug: 'emergency-critical-care',
    name: 'Emergency & Critical Care',
    value:
      'Triage, safety alerts and STAT orders on one screen, with a bed one click away.',
    icon: Siren,
    poster: 'ws-emergency',
    posterAlt: 'The CARE emergency workspace with allergies, vitals and orders',
    tags: ['Emergency workspace', 'Detected issues', 'STAT orders'],
  },
  teleicu: {
    slug: 'teleicu',
    name: 'TeleICU',
    value:
      'Specialist intensivists reviewing every ICU bed remotely, with the live camera beside the record.',
    icon: Monitor,
    poster: 'ws-teleicu',
    posterAlt: 'The CARE TeleICU workspace with a live bedside camera feed',
    tags: ['Live bedside camera', 'Hub and spoke', '10BedICU'],
    status: '216 ICU units',
  },
  'mother-child-health': {
    slug: 'mother-child-health',
    name: 'Mother & Child Health',
    value:
      'One record from the first antenatal visit through labour and birth to age five, on India’s guidelines.',
    icon: Baby,
    poster: '/solutions/media/mother-child-health/workspace.jpg',
    posterAlt:
      'The CARE antenatal workspace with the visit plan and pre-eclampsia flagged as a detected issue',
    tags: ['Five stage workspaces', 'Partograph', 'Detected issues'],
  },
  diabetes: {
    slug: 'diabetes',
    name: 'Diabetes Care',
    value:
      'Screening to the foot clinic on one record, with findings flagged on save and yearly checks kept on time.',
    icon: Droplet,
    poster: '/solutions/media/diabetes/clinic.jpg',
    posterAlt:
      'The CARE diabetes clinic visit workspace with HbA1c, glucose, BP and kidney tiles',
    tags: ['NP-NCD screening', 'Foot exam', 'CGM profile'],
  },
  'palliative-care': {
    slug: 'palliative-care',
    name: 'Palliative Care',
    value:
      'A statewide grid for home-based care: visits, care teams, referrals and follow-ups.',
    icon: HeartPulse,
    poster: 'referrals',
    posterAlt: 'A referral between care teams in CARE',
    tags: ['Home visits', 'Care teams', 'Referrals'],
    status: `${keralaGrid.patients} patients in Kerala`,
  },
  'care-clinics': {
    slug: 'care-clinics',
    name: 'CARE Clinic',
    value:
      'Free clinic software on your own computer: appointments, prescriptions, billing and backups.',
    icon: Building2,
    poster: 'ws-opd',
    posterAlt: 'The CARE OPD consultation workspace',
    tags: ['Mac and Windows', 'Works offline', 'Free, MIT licence'],
    status: 'Download for Mac and Windows',
  },
  'specialty-clinics': {
    slug: 'specialty-clinics',
    name: 'Specialty Clinics',
    value:
      'Dental charts, vision prescriptions and specialty workspaces, added as plugins.',
    icon: Stethoscope,
    poster: 'dental',
    posterAlt: 'The CARE dental chart (odontogram) inside an encounter form',
    tags: ['Dental chart', 'Vision prescription', 'App Store'],
  },
  'diagnostics-pharmacy': {
    slug: 'diagnostics-pharmacy',
    name: 'Diagnostics & Pharmacy',
    value:
      'Batch specimen collection, multi-report orders and FEFO dispensing, billed in one step.',
    icon: FlaskConical,
    poster: 'diagnostics',
    posterAlt: 'Batch specimen collection on a CARE service request',
    tags: ['Batch specimens', 'FEFO dispensing', 'Printouts'],
  },
  'care-janwar': {
    slug: 'care-janwar',
    name: 'CARE Janwar',
    value:
      'Veterinary clinics, field visits and animal vaccination on the same open core.',
    icon: PawPrint,
    poster: 'immunizations',
    posterAlt: 'An immunization schedule in CARE',
    tags: ['Veterinary EMR', 'Vaccination', 'Field visits'],
    status: 'Deployment blueprint',
  },
}

export const solutionGroups: {
  id: string
  title: string
  lead: string
  slugs: SolutionSlug[]
}[] = [
  {
    id: 'hospitals',
    title: 'Hospitals & critical care',
    lead: 'For district hospitals, medical colleges and ICU networks.',
    slugs: ['hospital-management', 'emergency-critical-care', 'teleicu'],
  },
  {
    id: 'community',
    title: 'Community & primary care',
    lead: 'For home-care programmes, maternal and child health, diabetes and small clinics.',
    slugs: [
      'palliative-care',
      'mother-child-health',
      'diabetes',
      'care-clinics',
    ],
  },
  {
    id: 'specialty',
    title: 'Specialty & services',
    lead: 'For specialty departments, labs, pharmacies and animal health.',
    slugs: ['specialty-clinics', 'diagnostics-pharmacy', 'care-janwar'],
  },
]
