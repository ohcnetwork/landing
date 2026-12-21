import dayjs from 'dayjs'
import {
  ArrowRight,
  Baby,
  Boxes,
  Building2,
  Code2,
  FlaskConical,
  HeartPulse,
  Hospital,
  Landmark,
  Monitor,
  Network,
  PawPrint,
  Play,
  Scale,
  Server,
  Siren,
  Stethoscope,
  Wallet,
} from 'lucide-react'
import type { Metadata } from 'next'

import { FieldVisit } from '@/components/home/field-visit'
import { FilmButton } from '@/components/home/film-button'
import { FoundationStory } from '@/components/home/foundation-story'
import { HeroReel } from '@/components/home/hero-reel'
import { Introduction } from '@/components/home/introduction'
import { SupporterLogos } from '@/components/home/supporter-logos'
import { Testimonials } from '@/components/home/testimonials'
import { Link } from '@/components/link'
import {
  ButtonLink,
  FeatureCard,
  FeatureGrid,
  Section,
  SectionHeader,
} from '@/components/site'
import { FieldGallery } from '@/components/site/field-gallery'
import { getFeaturedPosts } from '@/lib/blog'
import { field } from '@/lib/field-media'
import {
  siteOpenGraph,
  siteShareImage,
  siteTwitter,
} from '@/lib/share-metadata'

export const metadata: Metadata = {
  title: 'Open Healthcare Network Foundation - Open Health Infrastructure',
  description:
    'Clinicians, developers and public health teams build CARE together. See how Open Healthcare Network Foundation supports open-source software for hospitals, clinics and home care.',
  keywords:
    'Open Healthcare Network Foundation, CARE, CARE 3.1, Digital Public Goods, open source health infrastructure, healthcare DPI, EMR, HMIS, FHIR R5, MIT license, ABDM, TeleICU',
  alternates: { canonical: '/' },
  openGraph: {
    ...siteOpenGraph,
    url: '/',
    title: 'Open Healthcare Network Foundation - Open Health Infrastructure',
    description:
      'Meet the clinicians and developers behind CARE, the open-source platform that connects hospitals, clinics and home care teams.',
    images: [siteShareImage],
  },
  twitter: {
    ...siteTwitter,
    title: 'Open Healthcare Network Foundation - Open Health Infrastructure',
    description:
      'Watch the story of Open Healthcare Network and meet the people building CARE for public health systems.',
    images: ['/og/ohc-landing-cover.png'],
  },
}

const solutionGroups = [
  {
    title: 'Hospitals & critical care',
    scene: field.teleicu,
    solutions: [
      {
        href: '/solutions/hospital-management',
        title: 'Hospital Management',
        text: 'Admissions, beds, orders, pharmacy and billing.',
        icon: Hospital,
      },
      {
        href: '/solutions/emergency-critical-care',
        title: 'Emergency & Critical Care',
        text: 'Bedside tools for triage and resuscitation.',
        icon: Siren,
      },
      {
        href: '/solutions/teleicu',
        title: 'TeleICU',
        text: 'Remote rounds with live bedside cameras.',
        icon: Monitor,
      },
    ],
  },
  {
    title: 'Community care',
    scene: field.clinic,
    solutions: [
      {
        href: '/solutions/mother-child-health',
        title: 'Mother & Child Health',
        text: 'Antenatal visits, growth charts and vaccinations.',
        icon: Baby,
      },
      {
        href: '/solutions/palliative-care',
        title: 'Palliative Care',
        text: 'Home visits, care plans and follow-up.',
        icon: HeartPulse,
      },
      {
        href: '/solutions/care-clinics',
        title: 'CARE Clinics',
        text: 'Free clinic software for Mac and Windows.',
        icon: Building2,
      },
    ],
  },
  {
    title: 'Specialist services',
    scene: field.lab,
    solutions: [
      {
        href: '/solutions/specialty-clinics',
        title: 'Specialty Clinics',
        text: 'Clinical charts for dental and eye care.',
        icon: Stethoscope,
      },
      {
        href: '/solutions/diagnostics-pharmacy',
        title: 'Diagnostics & Pharmacy',
        text: 'Specimen tracking, reports and dispensing.',
        icon: FlaskConical,
      },
      {
        href: '/solutions/care-janwar',
        title: 'Care Janwar',
        text: 'Veterinary care in clinics and in the field.',
        icon: PawPrint,
      },
    ],
  },
]

const openness = [
  {
    title: 'FHIR-aligned by design',
    text: 'Connect clinical records across systems using shared data formats and terminologies.',
    icon: Network,
    href: '/product/standards-architecture',
  },
  {
    title: 'Self-host anywhere',
    text: 'Keep patient data on your own servers and decide who can access it.',
    icon: Server,
    href: '/developers',
  },
  {
    title: 'Verified Digital Public Good',
    text: 'The MIT licence lets you use, adapt and share CARE without licence fees.',
    icon: Scale,
    href: '/foundation/governance',
  },
  {
    title: 'Extend with plugins',
    text: 'Install apps from the App Store or build your own forms, workspaces and integrations.',
    icon: Boxes,
    href: '/apps',
  },
]

const standards = ['FHIR R5', 'SNOMED CT', 'LOINC', 'UCUM', 'ICD-10', 'ABDM']

const postPhotos: Record<string, { src: string; alt: string }> = {
  'why-open-healthcare-needs-a-foundation': {
    src: '/blog/activities/care-live-in-bhutan/meeting.jpg',
    alt: 'The team meeting in Bhutan to discuss the national home care grid',
  },
  'ai-ready-not-ai-hyped': {
    src: field.imphal.image,
    alt: field.imphal.alt,
  },
  'prescription-billing-access-improvements-care': {
    src: '/field/pharmacy.webp',
    alt: 'Staff unpacking medical supplies in Ernakulam in 2021',
  },
}

const audiences = [
  {
    title: 'Governments',
    text: 'Run CARE across a public health system.',
    href: '/contact',
    icon: Landmark,
  },
  {
    title: 'Funders',
    text: 'Fund work that benefits every deployment.',
    href: '/support',
    icon: Wallet,
  },
  {
    title: 'Hospitals',
    text: 'Manage clinical and administrative work in one place.',
    href: '/solutions/hospital-management',
    icon: Hospital,
  },
  {
    title: 'Implementation partners',
    text: 'Localise CARE and contribute improvements back.',
    href: '/ecosystem/implementation-partners',
    icon: Building2,
  },
  {
    title: 'Developers',
    text: 'Contribute code or build an integration.',
    href: '/developers',
    icon: Code2,
  },
  {
    title: 'Clinicians',
    text: 'Review forms, workflows and AI-assisted notes.',
    href: '/ecosystem/clinicians',
    icon: Stethoscope,
  },
]

const linkClass =
  'group inline-flex items-center gap-2 rounded-sm font-semibold text-primary hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500'

export default function Home() {
  const posts = getFeaturedPosts(3)
  return (
    <main className="[&_h2]:scroll-mt-36">
      <Introduction />
      <FoundationStory />

      <Section tone="muted" aria-labelledby="origins-title">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <SectionHeader
            titleId="origins-title"
            eyebrow="From the archives"
            title="When Kerala needed to find beds and oxygen"
            lead="CARE first went live on 8 March 2020. During the COVID-19 response, teams used it to find available beds and coordinate oxygen supplies. Across 465 facilities, they cared for about 334,000 patients."
          />
          <Link href="/impact#programmes-title" className={linkClass}>
            Explore our impact{' '}
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
        <div className="mt-10 grid gap-3 sm:gap-5 md:grid-cols-[2fr_1fr]">
          <FieldGallery
            label="Kerala response archive"
            scenes={[field.oxygen, field.ward, field.oxygenLines, field.office]}
            className="aspect-video rounded-xl sm:rounded-2xl md:aspect-auto md:h-full"
          />
          <div className="grid gap-3 sm:grid-cols-2 sm:gap-5 md:grid-cols-1">
            {[field.transport, field.response].map((scene) => (
              <figure
                key={scene.image}
                className="relative overflow-hidden rounded-xl sm:rounded-2xl"
              >
                <img
                  src={scene.image}
                  alt={scene.alt}
                  loading="lazy"
                  className="aspect-video w-full object-cover"
                />
                <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-primary-950/95 to-transparent px-3 pt-10 pb-3 text-sm font-medium text-primary-50 sm:px-5 sm:pb-4">
                  {scene.location}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </Section>

      <FieldVisit />

      <Section tone="muted" aria-labelledby="voices-title">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <SectionHeader
            eyebrow="What people say"
            titleId="voices-title"
            title="On building CARE in public"
          />
          <Link href="/network" className={linkClass}>
            Meet the network{' '}
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
        <Testimonials className="mt-10" />
      </Section>

      <Section aria-labelledby="tour-title" className="pb-0 sm:pb-0 lg:pb-0">
        <div className="grid items-center gap-10 lg:grid-cols-[2fr_3fr] lg:gap-16">
          <SectionHeader
            eyebrow={
              <span className="flex flex-wrap items-center gap-4">
                <img
                  src="/brand/Care-logotype-on-light.svg"
                  alt="CARE"
                  width={2000}
                  height={520}
                  className="h-8 w-auto"
                />
                <Link href="/releases/care-matcha" className={linkClass}>
                  CARE 3.1 Matcha{' '}
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </span>
            }
            titleId="tour-title"
            title="See CARE in action"
            lead="Follow a patient’s care from registration to discharge. Teams can share clinical notes, order tests, track beds and manage prescriptions and billing in one record."
            actions={
              <>
                <ButtonLink
                  href="/product/care-core"
                  size="lg"
                  className="border-transparent tracking-normal shadow-xs"
                >
                  Explore CARE Core
                </ButtonLink>
                <Link href="/product/apps-integrations" className={linkClass}>
                  Apps & integrations
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </>
            }
          />
          <HeroReel />
        </div>
      </Section>

      <Section
        aria-labelledby="solutions-title"
        className="pt-12 sm:pt-16 lg:pt-20"
      >
        <div className="flex flex-wrap items-end justify-between gap-5">
          <SectionHeader
            eyebrow="Solutions"
            titleId="solutions-title"
            title="Where teams use CARE"
          />
          <div className="flex flex-wrap items-center gap-5 sm:gap-8">
            <FilmButton
              film="field"
              label="Watch From Kerala to Jharkhand, 24 seconds"
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-strong-border px-4 py-2.5 text-sm font-semibold text-primary-950 hover:bg-primary-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
            >
              <Play className="size-3.5 fill-current" aria-hidden="true" />{' '}
              Kerala to Jharkhand · 0:24
            </FilmButton>
            <Link href="/solutions" className={linkClass}>
              All solutions <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
        <div className="mt-10 grid gap-10 md:grid-cols-3 md:gap-6 xl:gap-8">
          {solutionGroups.map((group) => (
            <div key={group.title}>
              <FieldGallery compact scenes={[group.scene]} />
              <h3 className="mt-6 text-xl font-semibold tracking-tight text-primary-950 lg:text-2xl">
                {group.title}
              </h3>
              <ul className="mt-2 divide-y divide-border">
                {group.solutions.map(({ href, icon: Icon, title, text }) => (
                  <li key={href}>
                    <Link
                      href={href}
                      className="group flex items-start gap-3 rounded-sm py-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
                    >
                      <Icon
                        className="mt-0.5 size-5 shrink-0 text-primary"
                        aria-hidden="true"
                      />
                      <span className="flex-1">
                        <span className="block font-semibold group-hover:text-primary">
                          {title}
                        </span>
                        <span className="mt-1 block text-sm/5 text-pretty text-soft-foreground">
                          {text}
                        </span>
                      </span>
                      <ArrowRight
                        className="mt-1 size-4 shrink-0 text-primary transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="primary-dark" aria-labelledby="open-title">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeader
              eyebrow="Open by design"
              titleId="open-title"
              title="Run CARE on your terms"
              lead="Health systems can choose their own infrastructure, adapt CARE to local needs and connect it to the tools their teams already use."
              actions={
                <ButtonLink href="/build-on-care" size="lg">
                  Build on CARE
                </ButtonLink>
              }
            />
            <ul
              aria-label="Standards CARE supports"
              className="mt-10 flex flex-wrap gap-2"
            >
              {standards.map((s) => (
                <li
                  key={s}
                  className="rounded-full border border-border px-3 py-1 text-sm/6 font-medium text-foreground"
                >
                  {s}
                </li>
              ))}
            </ul>
          </div>
          <FeatureGrid columns={2} className="lg:col-span-7">
            {openness.map((o) => (
              <FeatureCard
                key={o.title}
                icon={o.icon}
                title={o.title}
                href={o.href}
              >
                {o.text}
              </FeatureCard>
            ))}
          </FeatureGrid>
        </div>
      </Section>

      <Section aria-labelledby="foundation-title">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <SectionHeader
            eyebrow="The foundation"
            titleId="foundation-title"
            title="Who keeps CARE running?"
            lead="The foundation looks after the software that hospitals share. We coordinate security reviews, test releases and publish documentation. Clinicians report problems from the ward, and contributors work on fixes in public on GitHub."
            actions={
              <>
                <Link href="/about" className={linkClass}>
                  Our mission{' '}
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
                <Link href="/foundation/governance" className={linkClass}>
                  Governance{' '}
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
                <Link href="/support" className={linkClass}>
                  Support the foundation{' '}
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </>
            }
          />
          <figure>
            <img
              src="/home/ward.webp"
              alt="A nurse checking a patient's blood pressure on the ward"
              loading="lazy"
              className="aspect-[1.7] w-full rounded-2xl object-cover"
            />
            <figcaption className="mt-3 text-sm text-muted-foreground">
              On the ward · From GitHub’s film about OHC, 2024
            </figcaption>
          </figure>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-3">
          {[
            {
              scene: field.homeCare,
              slug: 'care-goes-live-as-bhutans-national-home-care-grid',
            },
            { scene: field.devDay, slug: 'dev-days-ernakulam-calicut' },
            { scene: field.indiaFoss, slug: 'care-at-indiafoss-2026' },
          ].map(({ scene, slug }) => (
            <Link
              key={slug}
              href={`/blog/${slug}`}
              className="group rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-500"
            >
              <img
                loading="lazy"
                className="aspect-3/2 w-full rounded-xl object-cover"
                src={scene.image}
                alt={scene.alt}
              />
              <span className="mt-3 flex items-center justify-between gap-3 text-base font-semibold text-primary-950 group-hover:text-primary">
                {scene.location}
                <ArrowRight
                  aria-hidden="true"
                  className="size-4 shrink-0 transition-transform group-hover:translate-x-1"
                />
              </span>
            </Link>
          ))}
        </div>
        <div className="mt-16 border-t border-border pt-10">
          <p className="text-center text-sm font-semibold text-muted-foreground">
            Supported by
          </p>
          <SupporterLogos className="mt-8" />
        </div>
      </Section>

      {posts.length > 0 && (
        <Section aria-labelledby="blog-title" className="pt-0 sm:pt-0 lg:pt-0">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <SectionHeader
              eyebrow="Blog"
              titleId="blog-title"
              title="From the team"
            />
            <Link href="/blog" className={linkClass}>
              Read the blog <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
          <ul className="mt-10 grid gap-10 md:grid-cols-3 md:gap-6 xl:gap-8">
            {posts.map((post) => {
              const photo = postPhotos[post.slug] ?? post.mainImage
              return (
                <li key={post.slug}>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="group block rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-500"
                  >
                    {photo && (
                      <div className="mb-5 aspect-[16/10] overflow-hidden rounded-xl bg-muted">
                        <img
                          src={photo.src}
                          alt={photo.alt}
                          loading="lazy"
                          className="size-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-105"
                        />
                      </div>
                    )}
                    <time
                      dateTime={post.publishedAt}
                      className="text-sm font-medium text-soft-foreground"
                    >
                      {dayjs(post.publishedAt).format('D MMM YYYY')}
                    </time>
                    <span className="mt-2 flex items-start justify-between gap-4 text-xl font-semibold tracking-tight text-pretty text-primary-950 group-hover:text-primary lg:text-2xl">
                      {post.title}
                      <ArrowRight
                        className="mt-1 size-5 shrink-0 text-primary transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </span>
                  </Link>
                </li>
              )
            })}
          </ul>
        </Section>
      )}

      <Section tone="muted" aria-labelledby="paths-title">
        <div className="grid items-center gap-10 lg:grid-cols-[2fr_3fr] xl:gap-16">
          <div className="lg:order-last">
            <SectionHeader
              eyebrow="Get involved"
              titleId="paths-title"
              title="Work with the foundation"
            />
            <div className="mt-8 grid gap-x-8 sm:grid-cols-2">
              {audiences.map(({ title, text, href, icon: Icon }) => (
                <Link
                  key={title}
                  href={href}
                  className="group flex items-start gap-3 border-t border-border py-5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
                >
                  <Icon
                    className="mt-1 size-5 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  <span>
                    <span className="inline-flex items-center gap-2 text-base font-semibold group-hover:text-primary lg:text-lg">
                      {title}
                      <ArrowRight
                        className="size-4 shrink-0 text-primary transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </span>
                    <span className="mt-1 block text-pretty text-muted-foreground">
                      {text}
                    </span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
          <FieldGallery
            scenes={[field.subcentre]}
            className="aspect-square sm:aspect-video lg:aspect-4/5"
          />
        </div>
      </Section>

      <Section aria-labelledby="support-title" spacing="compact">
        <div className="grid overflow-hidden rounded-3xl bg-primary-950 text-primary-50 lg:grid-cols-[1.1fr_1fr]">
          <div className="self-center px-6 py-10 sm:p-12 xl:p-16">
            <h2
              id="support-title"
              className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl"
            >
              Help keep CARE open
            </h2>
            <p className="mt-5 max-w-lg text-lg/7 text-pretty text-primary-50/85">
              Your support funds the software, documentation and security work
              that hospitals and clinics share.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <ButtonLink
                href="/support"
                size="lg"
                className="border-transparent bg-primary-200 tracking-normal text-primary-950 shadow-none text-shadow-none hover:bg-primary-100"
              >
                Support the foundation
              </ButtonLink>
              <ButtonLink
                href="/contact"
                size="lg"
                variant="outline"
                className="border-primary-50/60 bg-transparent tracking-normal text-primary-50 shadow-none hover:bg-primary-50/15"
              >
                Start a conversation
              </ButtonLink>
            </div>
          </div>
          <img
            src="/field/imphal-team.webp"
            alt="Three teammates sharing a moment outside the administration building at JNIMS in Imphal"
            loading="lazy"
            className="aspect-4/3 size-full object-cover sm:aspect-video lg:aspect-4/3"
          />
        </div>
      </Section>
    </main>
  )
}
