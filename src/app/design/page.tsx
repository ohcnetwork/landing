import {
  ArrowRight,
  Boxes,
  Building2,
  Hospital,
  Network,
  ShieldCheck,
  Siren,
  Sparkles,
} from 'lucide-react'
import type { Metadata } from 'next'

import {
  ButtonLink,
  CtaBand,
  DemoClip,
  DemoFeature,
  FeatureCard,
  FeatureGrid,
  MediaFrame,
  PageHero,
  Section,
  SectionHeader,
  StatBand,
} from '@/components/site'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  DisplayTitle,
  Eyebrow,
  Lead,
  Muted,
  PageTitle,
  SectionTitle,
  SubsectionTitle,
} from '@/components/ui/typography'

export const metadata: Metadata = {
  title: 'Design system',
  description: 'The CareUI-based kit used to build ohc.network.',
  robots: { index: false, follow: false },
}

const semanticTokens = [
  ['background', 'bg-background'],
  ['soft-background', 'bg-soft-background'],
  ['muted', 'bg-muted'],
  ['card', 'bg-card'],
  ['border', 'bg-border'],
  ['muted-foreground', 'bg-muted-foreground'],
  ['foreground', 'bg-foreground'],
  ['primary', 'bg-primary'],
] as const

const ramp = [
  ['50', 'bg-primary-50'],
  ['100', 'bg-primary-100'],
  ['200', 'bg-primary-200'],
  ['300', 'bg-primary-300'],
  ['400', 'bg-primary-400'],
  ['500', 'bg-primary-500'],
  ['600', 'bg-primary-600'],
  ['700', 'bg-primary-700'],
  ['800', 'bg-primary-800'],
  ['900', 'bg-primary-900'],
  ['950', 'bg-primary-950'],
] as const

function Specimen({
  name,
  children,
}: {
  name: string
  children: React.ReactNode
}) {
  return (
    <div className="grid gap-3 border-t border-border py-8 lg:grid-cols-[14rem_1fr] lg:gap-8">
      <p className="font-mono text-xs/6 text-muted-foreground">{name}</p>
      <div className="min-w-0">{children}</div>
    </div>
  )
}

export default function DesignPage() {
  return (
    <main>
      <PageHero
        eyebrow="ohc.network design kit"
        title="CareUI, at marketing scale"
        lead="Tokens, type and section primitives every page on ohc.network is built from. Calm, clinical, emerald. Read src/components/site/README.md before you build."
        actions={
          <>
            <ButtonLink href="#primitives" size="xl">
              Browse primitives
            </ButtonLink>
            <ButtonLink
              href="https://careui.ohc.network"
              external
              variant="outline"
              size="xl"
            >
              CareUI docs
            </ButtonLink>
          </>
        }
        media={
          <DemoClip
            slug="bed-board"
            label="The CARE bed board, filling as patients are admitted"
            priority
          />
        }
      />

      <Section id="tokens" spacing="compact">
        <SectionHeader
          eyebrow="Tokens"
          title="Semantic colour, one emerald ramp"
          lead="Use the semantic tokens for surfaces, text and borders. The primary-50…950 ramp is the only scale used directly."
        />
        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {semanticTokens.map(([name, cls]) => (
            <div key={name}>
              <div
                className={`h-16 rounded-lg ring-1 ring-border ring-inset ${cls}`}
              />
              <p className="mt-2 font-mono text-xs text-muted-foreground">
                {name}
              </p>
            </div>
          ))}
        </div>
        <div className="mt-8 grid grid-cols-6 gap-2 sm:grid-cols-11">
          {ramp.map(([name, cls]) => (
            <div key={name}>
              <div className={`h-12 rounded-md ${cls}`} />
              <p className="mt-1 font-mono text-xs text-muted-foreground">
                {name}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <Section id="type" tone="muted" spacing="compact">
        <SectionHeader eyebrow="Typography" title="Figtree, five sizes" />
        <div className="mt-8">
          <Specimen name="<Eyebrow>">
            <Eyebrow>Open digital public infrastructure</Eyebrow>
          </Specimen>
          <Specimen name="<DisplayTitle> h1">
            <DisplayTitle as="p">
              Healthcare that runs on open code
            </DisplayTitle>
          </Specimen>
          <Specimen name="<PageTitle> h1">
            <PageTitle as="p">Governance and stewardship</PageTitle>
          </Specimen>
          <Specimen name="<SectionTitle> h2">
            <SectionTitle as="p">
              One record from admission to discharge
            </SectionTitle>
          </Specimen>
          <Specimen name="<SubsectionTitle> h3">
            <SubsectionTitle as="p">Forms that act</SubsectionTitle>
          </Specimen>
          <Specimen name="<Lead>">
            <Lead>
              CARE is an open-source EMR and hospital platform used by
              governments and hospitals, stewarded by a neutral foundation.
            </Lead>
          </Specimen>
          <Specimen name="<Muted>">
            <Muted>Updated with every CARE release. MIT licensed.</Muted>
          </Specimen>
        </div>
      </Section>

      <Section id="components" spacing="compact">
        <SectionHeader
          eyebrow="Components"
          title="CareUI components"
          lead="Copied from the CareUI registry into src/components/ui. Same API as in care_fe."
        />
        <div className="mt-8">
          <Specimen name="<Button variant>">
            <div className="flex flex-wrap gap-3">
              <Button>Primary</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="tertiary">Tertiary</Button>
              <Button variant="link">Link</Button>
            </div>
          </Specimen>
          <Specimen name="<Button size> / <ButtonLink>">
            <div className="flex flex-wrap items-center gap-3">
              <Button size="xs">xs</Button>
              <Button size="sm">sm</Button>
              <Button>default</Button>
              <Button size="lg">lg</Button>
              <ButtonLink href="/contact" size="xl">
                ButtonLink xl
                <ArrowRight data-icon="inline-end" />
              </ButtonLink>
            </div>
          </Specimen>
          <Specimen name="<Badge variant>">
            <div className="flex flex-wrap gap-2">
              <Badge>primary</Badge>
              <Badge variant="neutral">neutral</Badge>
              <Badge variant="success" dot>
                Live
              </Badge>
              <Badge variant="info">FHIR R5</Badge>
              <Badge variant="warning">Beta</Badge>
              <Badge solid size="lg">
                CARE 3.1
              </Badge>
            </div>
          </Specimen>
          <Specimen name="<Card>">
            <div className="grid gap-4 sm:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Self-hostable</CardTitle>
                  <CardDescription>
                    Run CARE in your own data centre or cloud.
                  </CardDescription>
                </CardHeader>
                <CardContent className="text-muted-foreground">
                  Docker images, Helm charts and a reference architecture.
                </CardContent>
                <CardFooter>
                  <Button size="sm" variant="outline">
                    Read the guide
                  </Button>
                </CardFooter>
              </Card>
              <Card size="sm">
                <CardHeader>
                  <CardTitle>Small card</CardTitle>
                  <CardDescription>size=&quot;sm&quot;</CardDescription>
                </CardHeader>
                <CardContent className="text-muted-foreground">
                  Denser padding for lists of cards.
                </CardContent>
              </Card>
            </div>
          </Specimen>
          <Specimen name="<Separator>">
            <div className="space-y-6">
              <Separator />
              <Separator variant="dashed" />
              <Separator variant="dotted" />
            </div>
          </Specimen>
          <Specimen name="<Tabs>">
            <Tabs defaultValue="core">
              <TabsList>
                <TabsTrigger value="core">CARE Core</TabsTrigger>
                <TabsTrigger value="ai">CARE AI</TabsTrigger>
                <TabsTrigger value="apps">Apps</TabsTrigger>
              </TabsList>
              <TabsContent value="core" className="pt-4 text-muted-foreground">
                The EMR and hospital platform.
              </TabsContent>
              <TabsContent value="ai" className="pt-4 text-muted-foreground">
                Scribe and vision, under your control.
              </TabsContent>
              <TabsContent value="apps" className="pt-4 text-muted-foreground">
                Plugins from the App Store.
              </TabsContent>
            </Tabs>
            <Tabs defaultValue="a" className="mt-6">
              <TabsList variant="line">
                <TabsTrigger value="a">Line variant</TabsTrigger>
                <TabsTrigger value="b">Second</TabsTrigger>
              </TabsList>
            </Tabs>
          </Specimen>
          <Specimen name="<Accordion>">
            <Accordion className="max-w-2xl">
              <AccordionItem value="license">
                <AccordionTrigger className="text-base">
                  Is CARE free to use?
                </AccordionTrigger>
                <AccordionContent className="text-base/7 text-muted-foreground">
                  Yes. CARE is MIT licensed and free to deploy, modify and
                  redistribute.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="host">
                <AccordionTrigger className="text-base">
                  Can we host it ourselves?
                </AccordionTrigger>
                <AccordionContent className="text-base/7 text-muted-foreground">
                  Yes. Every component is self-hostable, with no vendor lock-in.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </Specimen>
        </div>
      </Section>

      <Section id="primitives" tone="muted">
        <SectionHeader
          eyebrow="Section primitives"
          title="<SectionHeader> + <FeatureGrid>"
          lead="FeatureCards with an icon, title, text and an optional link. With href, the whole card is the link."
        />
        <FeatureGrid columns={3} className="mt-12">
          <FeatureCard
            icon={Hospital}
            title="Hospital Management"
            href="/solutions/hospital-management"
          >
            Admissions, beds, orders and discharge in one record.
          </FeatureCard>
          <FeatureCard
            icon={Siren}
            title="Emergency & Critical Care"
            href="/solutions/emergency-critical-care"
            linkLabel="Explore"
          >
            Triage to ICU handover without re-typing a thing.
          </FeatureCard>
          <FeatureCard icon={ShieldCheck} title="Without a link">
            ISO 27001 certified, audited and open to inspection.
          </FeatureCard>
        </FeatureGrid>
        <FeatureGrid columns={4} className="mt-6">
          <FeatureCard icon={Network} title="FHIR R5" />
          <FeatureCard icon={Boxes} title="App Store" />
          <FeatureCard icon={Sparkles} title="CARE AI" />
          <FeatureCard icon={Building2} title="Self-hosted" />
        </FeatureGrid>
      </Section>

      <Section id="stats">
        <SectionHeader
          eyebrow="<StatBand>"
          title="Big numbers, quiet frame"
          align="center"
        />
        <StatBand
          className="mt-12"
          stats={[
            { value: '2,100+', label: 'Facilities', detail: 'Illustrative' },
            { value: '40M', label: 'Patients served' },
            { value: '230', label: 'Contributors' },
            { value: '100%', label: 'Open source' },
          ]}
        />
      </Section>

      <Section id="dark" tone="primary-dark">
        <SectionHeader
          eyebrow='tone="primary-dark"'
          title="Every primitive adapts on the emerald surface"
          lead="The section re-points the semantic tokens, so cards, text, borders and buttons need no dark classes."
          actions={
            <>
              <ButtonLink href="/contact">Primary</ButtonLink>
              <ButtonLink href="/developers" variant="outline">
                Outline
              </ButtonLink>
            </>
          }
        />
        <StatBand
          className="mt-12"
          stats={[
            { value: '3.1', label: 'Current release' },
            { value: 'R5', label: 'FHIR version' },
            { value: 'MIT', label: 'License' },
          ]}
        />
        <FeatureGrid columns={3} className="mt-6">
          <FeatureCard
            icon={Network}
            title="Interoperable"
            href="/product/standards-architecture"
          >
            FHIR R5 and ABDM, built in.
          </FeatureCard>
          <FeatureCard icon={Boxes} title="Extensible">
            Plugins and apps without forking.
          </FeatureCard>
          <FeatureCard icon={ShieldCheck} title="Governed">
            A neutral foundation holds the commons.
          </FeatureCard>
        </FeatureGrid>
      </Section>

      <Section id="demos">
        <SectionHeader
          eyebrow="<DemoFeature>"
          title="Show the product working"
          lead="Muted looping clips that load only near the viewport and unload when far away. Alternate reverse for a zig-zag."
        />
        <div className="mt-16 space-y-20 sm:space-y-28">
          <DemoFeature
            eyebrow="Admissions"
            title="Admit a patient on one screen"
            clip="admission"
            clipLabel="Admitting a patient in CARE on a single screen"
            points={[
              'Bed, encounter and consent in one flow',
              'Works on a ward tablet',
            ]}
            link={{ href: '/product/care-core', label: 'Explore CARE Core' }}
          >
            Registration, bed assignment and the first encounter happen
            together, so the record starts complete.
          </DemoFeature>
          <DemoFeature
            eyebrow="Workspaces"
            title="A workspace for every ward"
            clip="ws-teleicu"
            clipLabel="The TeleICU encounter workspace"
            reverse
          >
            Teams arrange the encounter screen for how they work: TeleICU, ward
            rounds, OPD or emergency.
          </DemoFeature>
        </div>
      </Section>

      <Section id="media" tone="muted" spacing="compact">
        <SectionHeader
          eyebrow="<MediaFrame> + <DemoClip>"
          title="Standalone clips"
        />
        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          <MediaFrame>
            <DemoClip
              slug="app-store"
              label="Installing a plugin from the CARE App Store"
            />
          </MediaFrame>
          <MediaFrame>
            <DemoClip
              slug="questionnaire-studio"
              label="Building a form in the questionnaire studio"
            />
          </MediaFrame>
        </div>
      </Section>

      <CtaBand
        eyebrow="<CtaBand>"
        title="Bring open healthcare infrastructure to your state"
        lead="Talk to the foundation about deployment, implementation partners and support."
        primary={{ href: '/contact', label: 'Talk to us' }}
        secondary={{ href: '/support', label: 'Support OHC' }}
      />
    </main>
  )
}
