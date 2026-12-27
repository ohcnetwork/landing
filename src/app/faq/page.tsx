import type { Metadata } from 'next'

import { JsonLd } from '@/app/product/_components/json-ld'
import { FaqAccordion, type Faq } from '@/components/company'
import { CtaBand, MediaHero, Section } from '@/components/site'
import { pageMetadata } from '@/lib/share-metadata'

export const metadata: Metadata = pageMetadata({
  title: 'FAQ — CARE & OHC',
  description:
    'Answers about implementation, licensing, customisation, integrations, CARE 3.1, plugins and the App Store, and CARE AI.',
  keywords:
    'HMIS FAQ, open source EMR questions, FHIR customization BYOT, ABDM plugin FAQ, CARE 3.1, CARE App Store, CARE AI',
  path: '/faq',
})

const groups: { id: string; title: string; faqs: Faq[] }[] = [
  {
    id: 'adopting',
    title: 'Adopting CARE',
    faqs: [
      {
        question: 'What is CARE?',
        answer:
          'CARE is an open-source hospital management information system (HMIS) and electronic medical record (EMR). It runs medical colleges, district hospitals, primary health centres, palliative and home care grids and TeleICU networks on one FHIR-aligned record. It is MIT licensed, a Digital Public Good, and stewarded by the non-profit Open Healthcare Network Foundation.',
      },
      {
        question: 'Is CARE free and open source?',
        answer:
          'Yes. The full system is on GitHub under the MIT licence, with no paid edition and no licence fees. You can self-host it in your own data centre, government cloud or VPC, or work with an implementation partner.',
      },
      {
        question: 'How fast can we implement?',
        answer:
          'Timelines depend on scope, integrations, hosting, data migration, training and governance. OHC focuses on reusable playbooks so deployments do not begin from scratch each time.',
      },
      {
        question: 'What about data ownership and licensing?',
        answer:
          'CARE is MIT licensed. Governments and institutions own their code and data, with no vendor lock-in, full control over infrastructure and no ongoing licence fees.',
      },
      {
        question: 'How does CARE handle different healthcare settings?',
        answer:
          'CARE adapts to hospitals, clinics, palliative care, TeleICU and veterinary practice. Its modular architecture lets each setting shape its own workflows.',
      },
      {
        question: 'What support is available for implementation?',
        answer:
          'Implementation guides, training material and community support. The global developer community offers technical help and shares practice across deployments.',
      },
    ],
  },
  {
    id: 'standards',
    title: 'Standards, integrations and security',
    faqs: [
      {
        question: 'Can we localise forms and terminologies?',
        answer:
          'Yes. Custom forms map to FHIR, and you can bring your own terminology (BYOT). In CARE 3.1, Questionnaire Studio lets teams build forms without code, and form templates and Questionnaire Actions add rules that run on submit.',
      },
      {
        question: 'Does CARE support national programmes like ABDM?',
        answer:
          'Yes. ABDM workflows can be supported through CARE Apps and integration patterns. Check deployment claims against current programme metrics before publication.',
      },
      {
        question: 'What about security and compliance?',
        answer:
          'CARE uses FHIR-aligned data models with role-based access, audit trails and sovereign hosting. CARE 3.1 adds two-factor login for admins, token revocation on logout, rate-limited sign-in, Prometheus metrics and error reports that leave out request bodies. OHC Foundation holds ISO 27001 and ISO 82304 certifications.',
      },
    ],
  },
  {
    id: 'care-3-1',
    title: 'CARE 3.1, plugins and the App Store',
    faqs: [
      {
        question: 'What is new in CARE 3.1?',
        answer:
          'CARE 3.1 brings 127 features and 115 fixes: one-screen admission, a live bed board, ⌘K global search, referrals, immunisation schedules, drug and allergy safety alerts, Questionnaire Studio, Workspace Studio, rebuilt medications and dispensing, PDF printouts and a plugin App Store. See the CARE 3.1 release page for the full list.',
      },
      {
        question: 'Can we add features without forking CARE?',
        answer:
          'Yes. Plugins (CARE Apps) extend the frontend and backend through extension points, so core code stays untouched. In CARE 3.1 admins can browse, install and configure plugins at runtime from the App Store, with no rebuild or redeploy.',
      },
      {
        question: 'What plugins are available?',
        answer:
          'Examples include question types for a dental odontogram, vision prescription, pressure sore chart and intake/output balance; Zoom video consultations; and privacy-minded Google Analytics and Microsoft Clarity. TeleICU (ONVIF cameras) runs as a CARE App too.',
      },
      {
        question: 'How do we build our own plugin?',
        answer:
          'Start at Build on CARE (ohc.network/build-on-care): a plugin scaffold, documentation, AI coding skills and two reference plugins take a team from idea to a working plugin, built with synthetic data.',
      },
    ],
  },
  {
    id: 'ai',
    title: 'CARE AI',
    faqs: [
      {
        question: 'What can CARE AI do?',
        answer:
          'Filly is an AI scribe that fills the consultation form while the clinician talks with the patient. AI Vision reads photographed forms and lab reports into fields. Care Ask is a copilot on the encounter, Care Widgets add a cited brief, ranked risks and scores like NEWS2, and the AI discharge summary drafts from the actual stay.',
      },
      {
        question: 'Does AI make clinical decisions?',
        answer:
          'No. CARE AI drafts and suggests; clinicians review, correct and sign. AI features ship as plugins, outside the core, with role-based access and clear draft and review states.',
      },
      {
        question: 'Do we have to use AI to use CARE?',
        answer:
          'No. AI features are optional plugins. Each deployment decides whether to enable them.',
      },
    ],
  },
]

export default function FAQ() {
  return (
    <main>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: groups.flatMap((group) =>
            group.faqs.map((faq) => ({
              '@type': 'Question',
              name: faq.question,
              acceptedAnswer: { '@type': 'Answer', text: faq.answer },
            })),
          ),
        }}
      />
      <MediaHero
        poster="/field/icu-ward.webp"
        label="The ICU ward at the hospital in Ranchi"
        className="min-h-[calc(65svh-4rem)]"
        eyebrow="FAQ"
        title="Questions,"
        accent="answered."
        lead="Implementation, licensing, customisation, integrations, CARE 3.1 and CARE AI."
      >
        <nav aria-label="Question groups" className="mt-10">
          <ul role="list" className="flex flex-wrap gap-2">
            {groups.map((group) => (
              <li key={group.id}>
                <a
                  href={`#${group.id}`}
                  className="inline-flex rounded-full bg-background/50 px-4 py-1.5 text-sm/6 font-medium text-foreground ring-1 ring-strong-border backdrop-blur transition-colors hover:bg-background/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
                >
                  {group.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </MediaHero>

      <Section>
        <div className="space-y-16">
          {groups.map((group) => (
            <section
              key={group.id}
              id={group.id}
              aria-labelledby={`${group.id}-title`}
              className="grid gap-6 lg:grid-cols-12 lg:gap-16"
            >
              <div className="lg:col-span-4">
                <h2
                  id={`${group.id}-title`}
                  className="text-2xl/8 font-semibold tracking-tight text-foreground sm:text-3xl/10"
                >
                  {group.title}
                </h2>
              </div>
              <FaqAccordion className="lg:col-span-8" faqs={group.faqs} />
            </section>
          ))}
        </div>
      </Section>

      <CtaBand
        title="Still have questions?"
        lead="Contact us for technical support, implementation guidance or partnership opportunities."
        primary={{ href: '/contact', label: 'Contact us' }}
        secondary={{ href: '/developers', label: 'Join the community' }}
      />
    </main>
  )
}
