import {
  Calendar,
  Clock,
  Code,
  Database,
  FileText,
  Key,
  Lock,
  QrCode,
  Server,
  Shield,
  User,
  Wifi,
  WifiOff,
  type LucideIcon,
} from 'lucide-react'
import type { Metadata } from 'next'

import { Link } from '@/components/link'
import {
  ButtonLink,
  Container,
  DemoFeature,
  FeatureCard,
  FeatureGrid,
  MediaFrame,
  PageHero,
  Section,
  SectionHeader,
} from '@/components/site'
import { Eyebrow, Lead, SectionTitle } from '@/components/ui/typography'
import { siteOpenGraph, siteTwitter } from '@/lib/share-metadata'
import {
  ChipList,
  FaqSection,
  JsonLd,
  RelatedSolutions,
} from '../_components/blocks'
import { ClinicDownloadButton, ClinicDownloadProvider } from './download-button'
import { CLINIC_RELEASES_URL, CLINIC_REPO_URL } from './release-download'

const pageTitle = 'CARE Clinic: Free, Open-Source Clinic Management Software'
const pageDescription =
  'CARE Clinic is free, open-source clinic management software for small clinics: schedule-driven consultations, prescriptions, billing, PDF printouts and encrypted backups on your own computer. Core workflows run on the clinic network after online setup.'

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  keywords: [
    'CARE Clinic',
    'free clinic management software',
    'open source clinic software',
    'clinic EMR',
    'offline clinic software',
    'OPD management software',
    'small clinic software',
    'clinic billing software',
    'patient records software',
    'self-hosted EMR',
    'free EMR',
    'free EMR for clinics',
    'free clinic software India',
    'open source EMR for small clinics',
  ],
  alternates: {
    canonical: '/solutions/care-clinics',
  },
  openGraph: {
    ...siteOpenGraph,
    title: pageTitle,
    description:
      'The whole clinic on one computer. No licence fees, no subscription, and patient records on a computer your clinic controls.',
    url: '/solutions/care-clinics',
    images: [
      {
        url: '/og/care-desktop.jpg',
        width: 1200,
        height: 630,
        alt: 'CARE Clinic: free clinic software. Your data. Your control.',
      },
    ],
  },
  twitter: {
    ...siteTwitter,
    title: pageTitle,
    description:
      'Free, open-source clinic software that runs on your clinic’s own computer.',
    images: ['/og/care-desktop.jpg'],
  },
}

const REPO_URL = CLINIC_REPO_URL
const LICENSE_URL = `${REPO_URL}/blob/main/LICENSE`
const DOCS_URL = `${REPO_URL}/blob/main/docs/README.md`
const SUPPORT_FORM_URL = 'https://forms.gle/tW2LT3edhMWFTBxw8'

const highlights = [
  '₹0 for the software',
  'Open source, MIT licence',
  'Works offline after setup',
  'Encrypted automatic backups',
  'Every desk on the clinic Wi-Fi',
  'No telemetry',
  'Mac and Windows',
]

const overviewTiles: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: Server,
    title: 'Records on your computer',
    text: 'Your clinic holds the database and the backups.',
  },
  {
    icon: Wifi,
    title: 'Every desk connected',
    text: 'Staff computers join over the clinic Wi-Fi.',
  },
  {
    icon: WifiOff,
    title: 'Works offline',
    text: 'After setup, core workflows need a running host and clinic network, not internet.',
  },
  {
    icon: Database,
    title: 'Backed up every 24 hours',
    text: 'While the backup service runs and its storage is accessible. Restore is built in.',
  },
]

const boxItems: {
  icon: LucideIcon
  label: string
  title: string
  text: string
}[] = [
  {
    icon: Calendar,
    label: 'Appointments',
    title: 'The day, at a glance.',
    text: 'Appointment slots, walk-ins and a visit queue, so reception always knows who is next.',
  },
  {
    icon: User,
    label: 'Registration',
    title: 'Every patient, one record.',
    text: 'Demographics, identifiers, contact details and patient search, with each visit added to the same timeline.',
  },
  {
    icon: FileText,
    label: 'Prescriptions',
    title: 'Clear and complete.',
    text: 'Medication requests with dosage instructions, ready to print or hand to dispensing.',
  },
  {
    icon: Clock,
    label: 'Follow-up',
    title: 'The next visit, already planned.',
    text: 'Record follow-up advice and plan the next appointment. Patient SMS or push reminders need compatible plugins and configured services; they are not included by default.',
  },
]

const dataPoints: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: Shield,
    title: 'No telemetry.',
    text: 'CARE Clinic itself has no usage analytics or crash reporting. Installation downloads and automatic update checks use internet. Dependencies, hosted plugins and configured providers have their own network activity and privacy policies.',
  },
  {
    icon: Lock,
    title: 'Encrypted across the clinic.',
    text: 'After device setup, staff reach CARE over HTTPS using a clinic-issued certificate. Connect only on a trusted clinic network and complete certificate approval. A web application firewall adds another layer of protection.',
  },
  {
    icon: Database,
    title: 'Backed up every 24 hours.',
    text: 'Backups run at a 24-hour interval while the backup service is running, not at a fixed nightly time. Keep the chosen destination accessible. Set retention, back up now or restore from a file; keep an off-device copy and test a restore.',
  },
  {
    icon: Key,
    title: 'Two recovery materials. Different jobs.',
    text: 'Save and verify the private PEM recovery file to decrypt backups. Six single-use codes reset the CARE Clinic admin password, not staff logins, and cannot decrypt backups. Keep both secure and separate from the host and backups. Protected settings, restore and uninstall require the admin password.',
  },
]

const setupSteps = [
  {
    title: 'Download.',
    text: 'Get CARE Clinic for Mac or Windows.',
    image: '/care-desktop/first-run.webp',
    width: 2190,
    height: 1370,
    alt: 'The first-run choice: start setup or connect to an existing clinic, with earlier CARE Desktop branding',
  },
  {
    title: 'Set up the clinic computer.',
    text: 'Choose a clinic address and backup folder, save and verify the PEM backup recovery file, then set an admin password and save six recovery codes before installation. Setup downloads required software and builds CARE; keep the computer online and follow any permission prompts.',
    image: '/care-desktop/setup-review.webp',
    width: 2296,
    height: 1606,
    alt: 'Setup review with verified backup recovery file and saved admin recovery codes before installation; personal backup path redacted',
  },
  {
    title: 'Connect the team.',
    text: 'On a trusted clinic network, choose “Connect to an existing server on the local network” and find the clinic by its address. Review it, choose Connect and approve certificate setup. Phones and tablets use the QR setup page and follow its certificate instructions.',
    image: '/care-desktop/client-connect.webp',
    width: 2188,
    height: 1370,
    alt: 'CARE Clinic client discovery screen asking for the clinic address before connecting',
  },
  {
    title: 'Set up your clinic.',
    text: 'With internet access, open CARE Onboarding in the CARE web app. It guides facility, department, staff, numbering, clinical form and report-template setup before you start seeing patients.',
    image: '/care-desktop/onboarding.webp',
    width: 2070,
    height: 1398,
    alt: 'CARE Onboarding Get started screen showing the ten clinic setup steps, before facility setup begins',
  },
]

const comparisonRows: [string, string, string][] = [
  [
    'Best for',
    'One small clinic on one computer',
    'Clinic networks, hospitals and programmes across sites',
  ],
  [
    'Where it runs',
    'Your clinic’s own computer',
    'Cloud, on-premise or hybrid, run with an implementation partner',
  ],
  [
    'Software price',
    '₹0, MIT licence',
    'Open source; deployment, hosting and support arranged with a partner',
  ],
  [
    'Internet',
    'For setup, updates, hosted plugins and online services; local care needs the running host and LAN',
    'Depends on deployment: cloud access needs internet; on-premise workflows may use a local network',
  ],
  [
    'Team access',
    'Staff computers, phones and tablets on the clinic network',
    'Devices and remote access depend on deployment, network and access controls',
  ],
  [
    'Backups',
    'Encrypted backups every 24 hours while the service runs, on accessible storage you choose',
    'Managed by the deployment',
  ],
]

const faqs = [
  {
    question: 'Is CARE Clinic free and open source?',
    answer:
      'Yes. Open Healthcare Network Foundation releases CARE Clinic as free, open-source software under the MIT licence. Clinics and their technical partners can download, use and adapt it without buying a licence. There is no software subscription, no licence fee and no trial period that ends.',
  },
  {
    question: 'Minimum requirements and add-ons',
    answer:
      'You need a host computer running Windows 64-bit or macOS (Apple Silicon or Intel). We recommend 8 GB RAM, a 4-core processor and 30 GB free storage. Staff computers connect using CARE Clinic in client mode on Windows or macOS; phones and tablets connect through a browser on the clinic network. Internet is needed for installation, updates, hosted plugins and configured online services. The computer, backup storage, installation help, support and optional services such as SMS or email may cost money separately from the free software. Check the requirements, terms and prices of any add-ons you choose.',
  },
  {
    question: 'Where are my patient records stored?',
    answer:
      'The clinic database and files are stored on the computer that hosts CARE Clinic, and backups go to the location you choose. Your clinic manages access and backups. Services you switch on, such as SMS or email, send information to the provider you configured, so review each one before using it.',
  },
  {
    question: 'Does open source mean patient records are public?',
    answer:
      'No. Open source refers to the software’s code, which anyone can read on GitHub. Your clinic’s patient records stay on your clinic’s computer, and your clinic still needs to set up access properly and protect its computers, network and backups.',
  },
  {
    question: 'Can my whole team use it?',
    answer:
      'Yes. One computer hosts the clinic, and other staff computers connect over the clinic’s local network using CARE Clinic in client mode. Phones and tablets connect through a setup page on the clinic network and complete certificate trust. There is no per-user licence fee; capacity depends on the host computer, network and configuration.',
  },
  {
    question: 'Does CARE Clinic work without internet?',
    answer:
      'Core workflows run without internet after setup while the host is awake, running CARE and reachable over the clinic network. Staff devices are not independent offline replicas. Installation, updates, hosted plugins and configured online services need internet.',
  },
  {
    question: 'Where do I download CARE Clinic?',
    answer:
      'Click “Download CARE Clinic” and choose Mac or Windows. The download menu uses JavaScript and the public GitHub API to request the matching latest installer. If the API is unavailable, JavaScript is disabled or the browser blocks the download, use “Download from GitHub releases” beside the buttons and select the installer there.',
  },
  {
    question: 'Who is responsible for backups?',
    answer:
      'Your clinic or its technical partner. Encrypted backups run every 24 hours while the backup service runs and the destination is accessible, not at a fixed time of night. Keep backups and the private PEM recovery file safely off-device, separately from each other, and test a restore. Admin reset codes cannot decrypt backups.',
  },
  {
    question: 'Can I move my records to another system later?',
    answer:
      'Local access to the database, open-source code and your own backups give your clinic control over its system. Moving records into a different product is a separate migration task that depends on the formats and workflows involved.',
  },
  {
    question: 'Is CARE Clinic the same as CARE?',
    answer:
      'CARE Clinic packages the open-source CARE platform for a single clinic computer. Partner-managed CARE deployments also serve hospitals and community-care programmes. CARE Clinic brings the platform to a small clinic without a hosted account or a software licence fee; available workflows depend on configuration.',
  },
  {
    question: 'Does CARE Clinic collect usage data?',
    answer:
      'CARE Clinic itself has no telemetry, analytics or crash reporting. It makes installation downloads and automatic update checks. Dependencies, hosted frontend plugins and configured online providers have separate network activity and privacy policies; this is not a no-telemetry promise for the entire stack.',
  },
  {
    question: 'Is CARE Clinic OPD management software?',
    answer:
      'Yes, in the sense that it covers outpatient clinic work: registration, appointments, consultations, prescriptions and billing. It is built for a small clinic running on one computer. Hospitals with wards and multiple departments should look at the hosted Care platform.',
  },
  {
    question: 'What are plugins?',
    answer:
      'Plugins extend CARE. The updated source catalog contains CARE Onboarding only, enabled by default for new clinics and loaded from an internet host. The latest published release checked on 4 October 2026, v0.1.9, still has the older catalog. Previously saved and custom plugins are preserved, not automatically uninstalled. A technical partner can configure compatible plugins and their required dependencies or services.',
  },
  {
    question: 'How do updates and plugin changes work?',
    answer:
      'Updates separates CARE backend/frontend builds from CARE Clinic application releases. CARE builds follow configured source branches: Install now may interrupt staff; Later queues the prepared update for the next clinic start. App updates can leave CARE running and may open an OS installer. The plugin catalog ships with the app; after an upgrade, catalog source changes reach saved plugins on their next Save and apply. Staff browsers fetch hosted plugin bundles separately.',
  },
]

const specs: [string, React.ReactNode][] = [
  ['Platforms', 'macOS (Apple Silicon and Intel), Windows 64-bit'],
  [
    'Installers',
    '.dmg for macOS, -setup.exe for Windows. In v0.1.9: macOS notarized; Windows unsigned. Check each release’s manifest.',
  ],
  [
    'Staff devices',
    'Mac and Windows computers running CARE Clinic in client mode; iOS and Android through the browser on the clinic network',
  ],
  [
    'Network',
    <>
      One clinic Wi-Fi or wired network; the clinic is reached at{' '}
      <span className="font-mono text-sm font-semibold">
        https://&lt;clinic&gt;.local
      </span>
    </>,
  ],
  [
    'Internet',
    'Installation, updates, hosted plugins and configured online services',
  ],
  [
    'Backups',
    'Encrypted, every 24 hours while the service runs and storage is accessible; configurable retention, backup-now and restore',
  ],
  [
    'Security',
    'HTTPS after clinic certificate setup, web application firewall, admin password, six reset codes and a separate PEM backup recovery file',
  ],
  [
    'System requirements',
    <>
      Recommended: 8 GB RAM, 4-core processor and 30 GB free storage.{' '}
      <Link
        href="/system-requirements"
        className="font-semibold text-primary underline underline-offset-4"
      >
        CARE browser and device guidance
      </Link>
      .
    </>,
  ],
  [
    'Telemetry',
    'None in CARE Clinic itself; dependencies, plugins and providers have separate policies',
  ],
  ['Licence', 'MIT'],
  [
    'Updates',
    'Separate CARE software and CARE Clinic application updates in Updates; plugin changes in Plugins',
  ],
  [
    'Source',
    <a
      key="source"
      href={REPO_URL}
      className="font-mono text-sm font-semibold text-primary underline underline-offset-4"
    >
      github.com/ohcnetwork/care_clinic
    </a>,
  ],
]

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'CARE Clinic',
  applicationCategory: 'HealthApplication',
  operatingSystem: 'macOS, Windows',
  url: 'https://ohc.network/solutions/care-clinics',
  downloadUrl: 'https://ohc.network/solutions/care-clinics#download',
  description: pageDescription,
  license: 'https://opensource.org/license/mit/',
  isAccessibleForFree: true,
  applicationSubCategory: 'Clinic Management',
  isPartOf: { '@id': 'https://ohc.network/#care' },
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'INR',
    availability: 'https://schema.org/InStock',
  },
  featureList: [
    'Patient registration, appointments and visit queues',
    'Schedule-driven consultations, configurable forms and prescriptions',
    'Lab orders and results, pharmacy and stock',
    'Billing, invoices, payments, receipts and PDF printouts',
    'Encrypted backups every 24 hours while the backup service runs and storage is accessible',
    'Core workflows on the local network after setup, with the host awake and running CARE',
  ],
  publisher: {
    '@type': 'Organization',
    name: 'Open Healthcare Network Foundation',
    url: 'https://ohc.network',
  },
}

function Screenshot({
  src,
  alt,
  width,
  height,
  priority,
}: {
  src: string
  alt: string
  width: number
  height: number
  priority?: boolean
}) {
  return (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      className="block h-auto w-full"
    />
  )
}

function DownloadActions() {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
      <div className="sm:w-auto">
        <ClinicDownloadButton />
      </div>
      <ButtonLink href={SUPPORT_FORM_URL} external variant="outline" size="xl">
        Request setup
      </ButtonLink>
    </div>
  )
}

function ReleasesLink() {
  return (
    <p className="text-sm/6 text-muted-foreground">
      No download menu?{' '}
      <a
        href={CLINIC_RELEASES_URL}
        className="font-semibold text-primary underline underline-offset-4"
      >
        Download from GitHub releases
      </a>
      . Free. Open source. Built on CARE. The screenshot shows version 0.1.8,
      with the earlier CARE Desktop name.
    </p>
  )
}

export default function CareClinicPage() {
  return (
    <ClinicDownloadProvider>
      <main>
        <JsonLd data={structuredData} />

        <PageHero
          eyebrow="CARE Clinic · CARE on your clinic’s own computer"
          title="Free clinic software. Your data. Your control."
          size="page"
          lead="The whole clinic on one computer: appointments, consultations, prescriptions, billing and encrypted backups. No licence fees, no subscription, and patient records on a computer your clinic controls."
          actions={<DownloadActions />}
          layout="split"
          media={
            <Screenshot
              src="/care-desktop/control-panel.webp"
              alt="The CARE Clinic control panel showing the clinic address, services and backups"
              width={2296}
              height={1606}
              priority
            />
          }
        >
          <ReleasesLink />
        </PageHero>

        <Section spacing="compact" tone="muted" aria-label="Highlights">
          <ChipList items={highlights} label="Highlights" />
        </Section>

        <Section aria-labelledby="overview-title">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <SectionHeader
                eyebrow="What it is"
                title="₹0 for the software"
                titleId="overview-title"
                lead="CARE Clinic is free, open-source clinic management software for small clinics. One installer sets up the whole system on a clinic computer, from patient records, appointments, prescriptions and billing to the database, file storage and automatic encrypted backups."
              />
              <p className="mt-6 text-base/7 text-muted-foreground">
                No licence fee, no software subscription and no trial that ends.
                The software is free; a computer, backup storage, installation
                help, support and connected services such as SMS may cost money.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
              {overviewTiles.map((tile) => (
                <FeatureCard
                  key={tile.title}
                  icon={tile.icon}
                  title={tile.title}
                >
                  {tile.text}
                </FeatureCard>
              ))}
            </div>
          </div>
        </Section>

        <Section tone="muted" aria-labelledby="visit-title">
          <SectionHeader
            eyebrow="From booking to bill"
            title="One clinic day, one record"
            lead="Every step of the visit lands on the same patient timeline, so the front desk, the consulting room and the billing counter see one record."
            titleId="visit-title"
          />
          <p className="mt-4 max-w-3xl text-sm/6 text-muted-foreground">
            These are CARE 3.1 platform demos, not recordings of the default
            Clinic installation. Screens, forms and reports vary by version and
            configuration.
          </p>
          <div className="mt-16 space-y-20 sm:space-y-28">
            <DemoFeature
              eyebrow="Appointments"
              title="The appointment opens the right consultation"
              clip="schedule-encounter"
              clipLabel="Starting an appointment in CARE creates the encounter from schedule defaults"
              points={[
                'Schedules carry encounter type, department and care team',
                'Starting an appointment creates the encounter',
                'The schedule’s form opens straight away',
              ]}
            >
              Check-in to documentation in one click, so reception and the
              doctor are never re-typing the same visit.
            </DemoFeature>
            <DemoFeature
              reverse
              eyebrow="Consultation"
              title="The OPD screen, where the doctor looks first"
              clip="ws-opd"
              clipLabel="The CARE OPD consultation workspace with summary, symptoms, diagnoses and prescriptions"
              points={[
                'Summary, symptoms, diagnoses and prescriptions together',
                'Forms configured for your clinic and specialty',
                'Text templates for the advice you write every day',
              ]}
            >
              The consultation workspace keeps the essentials on one screen, and
              Workspace Studio lets the clinic rearrange it.
            </DemoFeature>
            <DemoFeature
              eyebrow="Prescriptions"
              title="Clear prescriptions, connected to dispensing"
              clip="medications"
              clipLabel="Prescribing and dispensing medications in CARE"
              points={[
                'Medication requests with dosage instructions',
                'Dispensing picks the earliest-expiring batch',
                'Re-prescribe from history in a click',
              ]}
            >
              Prescriptions flow to the clinic pharmacy with stock levels and
              expiry review, or print for the patient to take away.
            </DemoFeature>
            <DemoFeature
              reverse
              eyebrow="Printouts and billing"
              title="Bill at the desk, print a clean PDF"
              clip="printouts"
              clipLabel="Generating a PDF invoice and prescription printout in CARE"
              points={[
                'Service charges, invoices, payments and receipts per visit',
                'Prescriptions, slips and invoices as real PDFs',
                'Print templates with your clinic’s details',
              ]}
            >
              Typst-powered printouts look the same on every printer, from the
              prescription pad to the receipt.
            </DemoFeature>
          </div>
        </Section>

        <Section aria-labelledby="box-title">
          <SectionHeader
            eyebrow="Also in the box"
            title="The front desk and the follow-up, on the same record"
            titleId="box-title"
          />
          <FeatureGrid columns={4} className="mt-12">
            {boxItems.map((item) => (
              <FeatureCard key={item.label} icon={item.icon} title={item.title}>
                <span className="block text-xs/5 font-semibold tracking-wide text-primary uppercase">
                  {item.label}
                </span>
                <span className="mt-1 block">{item.text}</span>
              </FeatureCard>
            ))}
          </FeatureGrid>
        </Section>

        <Section tone="primary-dark" aria-labelledby="data-title">
          <SectionHeader
            eyebrow="Your data"
            title="Records on a computer your clinic controls"
            lead="The clinic database, files and backups live on the computer you choose. Your clinic decides who has access and where the backups go. There is no CARE-hosted account between your clinic and its records."
            titleId="data-title"
          />
          <FeatureGrid columns={2} className="mt-12">
            {dataPoints.map((item) => (
              <FeatureCard key={item.title} icon={item.icon} title={item.title}>
                {item.text}
              </FeatureCard>
            ))}
          </FeatureGrid>
        </Section>

        <Section aria-labelledby="team-title">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <SectionHeader
                eyebrow="Your team"
                title="Every desk on the clinic Wi-Fi"
                titleId="team-title"
                lead="Host the clinic on one computer. Reception, the consulting rooms and the billing counter connect from their own Mac or Windows computers over the clinic network."
              />
              <p className="mt-6 text-base/7 text-muted-foreground">
                First find the clinic, then choose Connect and approve
                certificate installation and any operating-system prompts.
                Clients do not need Docker or Git. No per-user licence; capacity
                depends on the host computer and the network.
              </p>
              <div className="mt-6 flex gap-3 rounded-xl border border-border bg-card p-5 shadow-xs">
                <QrCode
                  className="mt-1 size-5 shrink-0 text-primary"
                  aria-hidden="true"
                />
                <p className="text-sm/6 text-muted-foreground">
                  <span className="font-semibold text-foreground">
                    Phones and tablets.
                  </span>{' '}
                  “Connect phone or tablet” shows a QR code that opens{' '}
                  <span className="font-mono text-xs font-semibold text-foreground">
                    http://&lt;clinic&gt;.local/setup
                  </span>
                  . Follow the device’s certificate trust steps before opening
                  CARE over HTTPS; scanning the code alone does not establish
                  trust.
                </p>
              </div>
            </div>
            <div className="lg:col-span-7">
              <MediaFrame>
                <Screenshot
                  src="/care-desktop/client-connect.webp"
                  alt="CARE Clinic client discovery screen asking for the clinic address before connecting"
                  width={2188}
                  height={1370}
                />
              </MediaFrame>
            </div>
          </div>
        </Section>

        <Section tone="muted" aria-labelledby="offline-title">
          <SectionHeader
            align="center"
            eyebrow="Offline"
            title="Works when the internet doesn’t"
            titleId="offline-title"
            lead="After setup, the core clinic runs on the local network with no internet connection while the host is awake, running CARE and reachable on the clinic LAN. Staff devices are not independent offline copies. Internet is needed to install, update, load hosted plugins and use the online services you switch on."
          />
        </Section>

        <Section aria-labelledby="setup-title">
          <SectionHeader
            eyebrow="Setup"
            title="Four steps to a running clinic"
            titleId="setup-title"
            lead="Download it, run setup on the clinic computer, and the wizard takes you through it. Internet is required: setup downloads prerequisites such as Git and Docker through Rancher Desktop, WSL 2 on Windows, and CARE sources, images and dependencies. Installation time varies."
          />
          <ol className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {setupSteps.map((step, index) => (
              <li
                key={step.title}
                className="flex flex-col overflow-hidden rounded-xl border border-border bg-card shadow-xs"
              >
                <div className="border-b border-border bg-muted">
                  <Screenshot
                    src={step.image}
                    alt={step.alt}
                    width={step.width}
                    height={step.height}
                  />
                </div>
                <div className="flex gap-4 p-6">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary text-sm font-semibold text-primary-foreground tabular-nums">
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="text-base/7 font-semibold text-foreground sm:text-lg/7">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-sm/6 text-muted-foreground sm:text-base/7">
                      {step.text}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-6 text-sm/6 text-muted-foreground">
            Screenshots show the supplied versions, including earlier CARE
            Desktop branding. The review image has its personal backup path
            redacted. The onboarding image shows the start of setup, not a
            completed clinic.
          </p>
        </Section>

        <Section tone="muted" aria-labelledby="plugins-title">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <SectionHeader
                eyebrow="Plugins and updates"
                title="Extend CARE without changing its core"
                titleId="plugins-title"
                lead="The updated plugin catalog focuses on CARE Onboarding, enabled by default for new clinics, which guides location, facility, departments, staff, numbering, questionnaires and report templates. Manage compatible additions in the control panel’s Plugins tab."
              />
              <ul className="mt-6 space-y-3 text-sm/6 text-muted-foreground sm:text-base/7">
                <li>
                  CARE Onboarding is hosted online, so staff browsers need
                  internet to load it. Existing saved and custom plugins are
                  preserved when the catalog changes. Release note, checked 4
                  October 2026: the latest published release, v0.1.9, still
                  includes the older catalog.
                </li>
                <li>
                  A technical partner can add compatible CARE plugins (national
                  rails, AI documentation, labs, pharmacy, imaging, payments,
                  messaging) as custom plugins. Install only trusted plugins and
                  keep backups.
                </li>
                <li>
                  CARE software updates follow configured source branches and
                  are prepared in the background: Install now may interrupt
                  staff, Later queues the update for the next clinic start. CARE
                  Clinic app updates are separate.
                </li>
              </ul>
            </div>
            <div className="space-y-6">
              <MediaFrame>
                <Screenshot
                  src="/care-desktop/plugins.webp"
                  alt="The CARE Clinic Plugins tab with the CARE Onboarding plugin"
                  width={2296}
                  height={1606}
                />
              </MediaFrame>
              <MediaFrame>
                <Screenshot
                  src="/care-desktop/updates.webp"
                  alt="The CARE Clinic Updates tab separating CARE software and application updates"
                  width={2296}
                  height={1606}
                />
              </MediaFrame>
            </div>
          </div>
        </Section>

        <Section aria-labelledby="which-title">
          <SectionHeader
            eyebrow="Compare"
            title="Which CARE is right for your clinic?"
            titleId="which-title"
          />
          <div className="mt-10 overflow-x-auto rounded-xl border border-border bg-card shadow-xs">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm/6 sm:text-base/7">
              <thead>
                <tr className="border-b border-border">
                  <th scope="col" className="w-1/5 px-6 py-4">
                    <span className="sr-only">Comparison</span>
                  </th>
                  <th
                    scope="col"
                    className="px-6 py-4 font-semibold text-foreground"
                  >
                    CARE Clinic
                  </th>
                  <th
                    scope="col"
                    className="px-6 py-4 font-semibold text-foreground"
                  >
                    CARE, partner-deployed
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {comparisonRows.map(([label, clinic, hosted]) => (
                  <tr key={label}>
                    <th
                      scope="row"
                      className="px-6 py-4 align-top font-semibold text-foreground"
                    >
                      {label}
                    </th>
                    <td className="px-6 py-4 align-top text-muted-foreground">
                      {clinic}
                    </td>
                    <td className="px-6 py-4 align-top text-muted-foreground">
                      {hosted}
                    </td>
                  </tr>
                ))}
                <tr>
                  <th
                    scope="row"
                    className="px-6 py-4 align-top font-semibold text-foreground"
                  >
                    Get started
                  </th>
                  <td className="px-6 py-4 align-top">
                    <a
                      href="#download"
                      className="font-semibold text-primary underline underline-offset-4"
                    >
                      Choose your installer
                    </a>
                  </td>
                  <td className="px-6 py-4 align-top">
                    <Link
                      href="/contact"
                      className="font-semibold text-primary underline underline-offset-4"
                    >
                      Start a deployment conversation
                    </Link>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <h3 className="mt-16 text-xl/8 font-semibold text-foreground sm:text-2xl/9">
            Tech specs
          </h3>
          <dl className="mt-6 divide-y divide-border border-y border-border">
            {specs.map(([label, value]) => (
              <div
                key={label}
                className="grid gap-1 py-4 sm:grid-cols-[14rem_1fr] sm:gap-6"
              >
                <dt className="text-sm/6 font-semibold text-foreground sm:text-base/7">
                  {label}
                </dt>
                <dd className="text-sm/6 text-muted-foreground sm:text-base/7">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section tone="muted" aria-labelledby="source-title">
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
            <SectionHeader
              eyebrow="Open source"
              title="Read it, change it, keep running it"
              titleId="source-title"
              lead="The full source is on GitHub under the MIT licence. That is also why the software is free: there is no licence to sell."
              actions={
                <>
                  <ButtonLink href={REPO_URL} variant="outline">
                    <Code className="size-4" aria-hidden="true" />
                    View on GitHub
                  </ButtonLink>
                  <ButtonLink href={DOCS_URL} variant="outline">
                    Documentation
                  </ButtonLink>
                </>
              }
            />
            <div>
              <h3 className="text-lg/7 font-semibold text-foreground">
                Under the hood
              </h3>
              <p className="mt-3 text-base/7 text-muted-foreground">
                A Go and Wails desktop app with a React interface drives a
                Docker Compose stack: the CARE backend and its workers, the CARE
                web app, PostgreSQL, Redis, Silo for files, and Caddy with the
                Coraza web application firewall as the HTTPS front door. Both
                CARE images are built on the clinic’s own computer from
                configured sources, with resolved commits recorded per build.
                Configured branches can track upstream updates; they are not
                fixed release-wide pins. Installer signing varies by platform.
              </p>
              <p className="mt-4 text-sm/6 text-muted-foreground">
                <a
                  href={LICENSE_URL}
                  className="font-semibold text-primary underline underline-offset-4"
                >
                  MIT License
                </a>
                , copyright 2026 Open Healthcare Network Foundation.
              </p>
            </div>
          </div>
        </Section>

        <FaqSection faqs={faqs} />

        <RelatedSolutions
          slugs={[
            'specialty-clinics',
            'mother-child-health',
            'palliative-care',
          ]}
        />

        <section
          id="download"
          aria-labelledby="download-title"
          className="bg-background py-16 sm:py-24"
        >
          <Container>
            <div className="tone-primary-dark relative isolate rounded-3xl bg-background px-6 py-14 text-center text-foreground sm:px-12 sm:py-20">
              <div
                aria-hidden="true"
                className="absolute inset-0 -z-10 rounded-3xl bg-[radial-gradient(60%_80%_at_50%_0%,var(--color-primary-800),transparent)]"
              />
              <Eyebrow>Download</Eyebrow>
              <SectionTitle
                id="download-title"
                className="mx-auto mt-3 max-w-3xl"
              >
                Free to use. Yours to run.
              </SectionTitle>
              <Lead className="mx-auto mt-4 max-w-2xl">
                Get CARE Clinic for Mac or Windows.
              </Lead>
              <div className="mx-auto mt-8 flex max-w-md flex-col justify-center gap-3 sm:max-w-none sm:flex-row">
                <ClinicDownloadButton />
                <ButtonLink
                  href={SUPPORT_FORM_URL}
                  external
                  variant="outline"
                  size="xl"
                >
                  Request setup
                </ButtonLink>
              </div>
              <p className="mx-auto mt-6 max-w-2xl text-sm/6 text-muted-foreground">
                If JavaScript, the GitHub API or your browser’s download handoff
                is unavailable,{' '}
                <a
                  href={CLINIC_RELEASES_URL}
                  className="font-semibold text-foreground underline underline-offset-4"
                >
                  download from GitHub releases
                </a>
                . CARE Clinic is released under the MIT licence by Open
                Healthcare Network Foundation. Hardware, support and external
                services may involve separate costs.
              </p>
            </div>
          </Container>
        </section>
      </main>
    </ClinicDownloadProvider>
  )
}
