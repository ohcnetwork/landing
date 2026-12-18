import {
  Activity,
  Blocks,
  BookOpenCheck,
  Building2,
  ClipboardCheck,
  Code2,
  FlaskConical,
  GitMerge,
  GraduationCap,
  Handshake,
  HeartPulse,
  IdCard,
  LayoutTemplate,
  ShieldCheck,
  Wrench,
} from 'lucide-react'
import type { Metadata } from 'next'

import {
  ButtonLink,
  CtaBand,
  DemoFeature,
  FeatureCard,
  FeatureGrid,
  PageHero,
  Section,
  SectionHeader,
} from '@/components/site'
import { pageMetadata } from '@/lib/share-metadata'

export const metadata: Metadata = pageMetadata({
  title: 'Implementation Partners - Deploy and Extend CARE',
  description:
    'Join the OHC implementation ecosystem to deploy, localize, and extend CARE while strengthening the shared open core. CARE 3.1 adds runtime plugins from the App Store and Workspace Studio for per-department screens.',
  keywords:
    'CARE implementation partners, healthcare system integrators, CARE plugins, CARE App Store, open source healthcare deployment, HMIS implementation',
  path: '/ecosystem/implementation-partners',
})

const capabilities = [
  { title: 'Hospital HMIS and EMR deployments', icon: Building2 },
  {
    title: 'TeleICU and hub-and-spoke critical care workflows',
    icon: Activity,
  },
  {
    title: 'Palliative care and home-based care coordination',
    icon: HeartPulse,
  },
  { title: 'ABDM, national rails, and identity integrations', icon: IdCard },
  {
    title: 'Labs, pharmacy, billing, inventory, and analytics modules',
    icon: FlaskConical,
  },
  {
    title: 'Custom forms, terminology bindings, reports, and dashboards',
    icon: LayoutTemplate,
  },
]

const expectations = [
  {
    title: 'Deploy without fragmenting',
    description:
      'Localize workflows through configuration, plugins, and documented extensions before forking the core.',
    icon: GitMerge,
  },
  {
    title: 'Contribute improvements back',
    description:
      'Bug fixes, reusable modules, forms, integrations, and documentation should strengthen the shared core.',
    icon: Code2,
  },
  {
    title: 'Respect release compatibility',
    description:
      'Implementations should track supported releases, upgrade paths, and security advisories.',
    icon: ShieldCheck,
  },
  {
    title: 'Build clinical trust',
    description:
      'Workflow changes should be tested with frontline staff and reviewed for safety, usability, and auditability.',
    icon: ClipboardCheck,
  },
]

const roadmap = [
  { title: 'Partner onboarding', icon: Handshake },
  { title: 'Implementation guides', icon: BookOpenCheck },
  { title: 'Plugin submission rules', icon: Blocks },
  { title: 'Training and certification direction', icon: GraduationCap },
  { title: 'Deployment quality checklist', icon: ClipboardCheck },
  { title: 'Support and escalation boundaries', icon: Wrench },
]

export default function ImplementationPartners() {
  return (
    <main>
      <PageHero
        eyebrow="Implementation ecosystem"
        title="Deploy open healthcare infrastructure while strengthening the shared core."
        lead="OHC Foundation enables implementation partners to deploy, extend, and localize CARE for governments, hospitals, NGOs, and public health programs without creating a fragmented product landscape."
        size="page"
        actions={
          <>
            <ButtonLink href="/contact" size="xl">
              Become a partner
            </ButtonLink>
            <ButtonLink
              href="/product/apps-integrations"
              size="xl"
              variant="outline"
            >
              Explore the plugin model
            </ButtonLink>
          </>
        }
      />

      <Section aria-labelledby="capabilities-title">
        <SectionHeader
          eyebrow="What partners can implement"
          title="CARE is a platform for many deployment shapes, not one fixed app."
          titleId="capabilities-title"
        />
        <FeatureGrid columns={3} className="mt-12">
          {capabilities.map((item) => (
            <FeatureCard key={item.title} icon={item.icon} title={item.title} />
          ))}
        </FeatureGrid>
      </Section>

      <Section tone="muted" aria-labelledby="localize-title">
        <SectionHeader
          eyebrow="New in CARE 3.1"
          title="Localize by configuration, not by fork."
          lead="CARE 3.1 gives partners more room to fit a deployment without touching the core: plugins install at runtime, and each department gets the screen it needs."
          titleId="localize-title"
        />
        <div className="mt-16 space-y-20 sm:space-y-28">
          <DemoFeature
            eyebrow="App Store"
            title="Switch plugins on per deployment."
            clip="app-store"
            clipLabel="Browsing the App Store in CARE, opening an app and installing it"
            points={[
              'Install plugins from the App Store inside CARE, each with its own settings',
              'No rebuild and no redeploy; updates arrive from the App Store',
              'Prebuilt CARE bundles, configured at runtime with environment variables',
            ]}
            link={{
              href: '/build-on-care',
              label: 'Build a plugin for your deployment',
            }}
          >
            Partners ship local integrations as plugins, and every deployment
            stays on the same upgradeable core.
          </DemoFeature>
          <DemoFeature
            reverse
            eyebrow="Workspace Studio"
            title="Give every department its own encounter screen."
            clip="workspace-studio"
            clipLabel="Composing an encounter workspace from clinical widgets in Workspace Studio"
            points={[
              'Compose the encounter screen from clinical widgets',
              'Per role, per department, per facility',
              'Plugin widgets sit in the same library',
            ]}
            link={{ href: '/releases/care-matcha', label: 'See CARE 3.1' }}
          >
            The TeleICU hub, the ward round and the OPD each see the same
            patient record, laid out for their work.
          </DemoFeature>
        </div>
      </Section>

      <Section aria-labelledby="expectations-title">
        <SectionHeader
          eyebrow="Partner expectations"
          title="Commercial opportunity and public-good discipline can work together."
          titleId="expectations-title"
        />
        <FeatureGrid columns={2} className="mt-12">
          {expectations.map((item) => (
            <FeatureCard key={item.title} icon={item.icon} title={item.title}>
              {item.description}
            </FeatureCard>
          ))}
        </FeatureGrid>
      </Section>

      <Section tone="muted" aria-labelledby="program-title">
        <SectionHeader
          eyebrow="Partner program direction"
          title="The ecosystem needs playbooks, not one-off handholding."
          lead="OHC can support more deployments by publishing implementation guides, compatibility expectations, contribution rules, and training paths that let partners deliver locally while improving the shared commons."
          titleId="program-title"
        />
        <FeatureGrid columns={3} className="mt-12">
          {roadmap.map((item) => (
            <FeatureCard key={item.title} icon={item.icon} title={item.title} />
          ))}
        </FeatureGrid>
      </Section>

      <CtaBand
        title="Deploy CARE with us."
        lead="Tell us about the health system you work with and how you plan to deploy, extend and support CARE."
        primary={{ href: '/contact', label: 'Become a partner' }}
        secondary={{ href: '/build-on-care', label: 'Build on CARE' }}
      />
    </main>
  )
}
