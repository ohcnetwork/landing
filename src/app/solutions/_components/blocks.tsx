import { Check, type LucideIcon } from 'lucide-react'

import { Section, SectionHeader, type SectionTone } from '@/components/site'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { cn } from '@/lib/utils'
import { solutions, type SolutionSlug } from './catalog'
import { SolutionCard } from './solution-card'

/** Schema.org JSON-LD, escaped for safe inline use. */
export function JsonLd({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, '\\u003c'),
      }}
    />
  )
}

/**
 * Problem cards: a short title and a sentence each, numbered, on a hairline
 * grid. Two columns on tablets, up to four on desktop.
 */
export function ProblemGrid({
  items,
  className,
}: {
  items: { title: string; text: string }[]
  className?: string
}) {
  return (
    <ul
      className={cn(
        'grid grid-cols-1 gap-px overflow-hidden rounded-2xl bg-border ring-1 ring-border sm:grid-cols-2',
        items.length >= 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3',
        className,
      )}
    >
      {items.map((item, index) => (
        <li key={item.title} className="bg-card p-6 sm:p-8">
          <p className="font-mono text-xs/5 font-medium text-soft-foreground">
            {String(index + 1).padStart(2, '0')}
          </p>
          <h3 className="mt-4 text-base/7 font-semibold text-foreground sm:text-lg/7">
            {item.title}
          </h3>
          <p className="mt-2 text-sm/6 text-pretty text-muted-foreground sm:text-base/7">
            {item.text}
          </p>
        </li>
      ))}
    </ul>
  )
}

/**
 * Numbered workflow steps on a line. Wraps to a 2-column grid on tablets and
 * up to 4 columns on desktop.
 */
export function WorkflowSteps({
  steps,
  className,
}: {
  steps: { title: string; text: string }[]
  className?: string
}) {
  return (
    <ol
      className={cn(
        'grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2',
        steps.length % 3 === 0 && steps.length < 8
          ? 'lg:grid-cols-3'
          : 'lg:grid-cols-4',
        className,
      )}
    >
      {steps.map((step, index) => (
        <li key={step.title} className="relative border-t border-border pt-6">
          <span
            aria-hidden="true"
            className="absolute -top-px left-0 h-0.5 w-12 bg-primary"
          />
          <p className="text-sm/6 font-semibold text-primary tabular-nums">
            Step {index + 1}
          </p>
          <h3 className="mt-2 text-base/7 font-semibold text-foreground sm:text-lg/7">
            {step.title}
          </h3>
          <p className="mt-2 text-sm/6 text-pretty text-muted-foreground sm:text-base/7">
            {step.text}
          </p>
        </li>
      ))}
    </ol>
  )
}

/** A wrap of small labelled chips (non-interactive). */
export function ChipList({
  items,
  label,
  className,
}: {
  items: string[]
  label: string
  className?: string
}) {
  return (
    <ul aria-label={label} className={cn('flex flex-wrap gap-2', className)}>
      {items.map((item) => (
        <li
          key={item}
          className="rounded-full border border-border bg-card px-3 py-1.5 text-sm/5 font-medium text-foreground"
        >
          {item}
        </li>
      ))}
    </ul>
  )
}

/** A checklist in one or two columns. */
export function CheckList({
  items,
  columns = 2,
  className,
}: {
  items: string[]
  columns?: 1 | 2
  className?: string
}) {
  return (
    <ul
      className={cn(
        'grid grid-cols-1 gap-x-8 gap-y-3',
        columns === 2 && 'sm:grid-cols-2',
        className,
      )}
    >
      {items.map((item) => (
        <li
          key={item}
          className="flex gap-3 text-sm/6 text-foreground sm:text-base/7"
        >
          <Check
            className="mt-1 size-4 shrink-0 text-primary sm:mt-1.5"
            strokeWidth={2.5}
            aria-hidden="true"
          />
          {item}
        </li>
      ))}
    </ul>
  )
}

/** Small cards with a big value and a label (deployments, states, units). */
export function FactGrid({
  items,
  icon: Icon,
  className,
}: {
  items: { value: string; label: string }[]
  icon?: LucideIcon
  className?: string
}) {
  return (
    <ul
      className={cn(
        'grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 lg:grid-cols-3',
        className,
      )}
    >
      {items.map((item) => (
        <li
          key={`${item.value}-${item.label}`}
          className="rounded-xl border border-border bg-card p-5 shadow-xs"
        >
          {Icon && (
            <Icon
              className="mb-6 size-5 text-primary"
              strokeWidth={1.75}
              aria-hidden="true"
            />
          )}
          <p className="text-xl/7 font-semibold text-foreground">
            {item.value}
          </p>
          <p className="mt-1 text-sm/6 text-muted-foreground">{item.label}</p>
        </li>
      ))}
    </ul>
  )
}

/** "If / then" rule cards for Questionnaire Actions. */
export function RuleCards({
  rules,
  className,
}: {
  rules: { when: string; then: string[] }[]
  className?: string
}) {
  return (
    <ul
      className={cn(
        'grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2',
        className,
      )}
    >
      {rules.map((rule) => (
        <li
          key={rule.when}
          className="rounded-xl border border-border bg-card p-6 shadow-xs"
        >
          <p className="text-xs/5 font-semibold tracking-wide text-muted-foreground uppercase">
            When
          </p>
          <p className="mt-1 text-base/7 font-semibold text-foreground">
            {rule.when}
          </p>
          <p className="mt-4 text-xs/5 font-semibold tracking-wide text-muted-foreground uppercase">
            Then
          </p>
          <ul className="mt-2 space-y-2">
            {rule.then.map((action) => (
              <li
                key={action}
                className="flex gap-2 text-sm/6 text-foreground sm:text-base/7"
              >
                <Check
                  className="mt-1 size-4 shrink-0 text-primary sm:mt-1.5"
                  strokeWidth={2.5}
                  aria-hidden="true"
                />
                {action}
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  )
}

export interface Faq {
  question: string
  answer: string
}

/** FAQ accordion section, with FAQPage structured data. */
export function FaqSection({
  faqs,
  tone = 'default',
  title = 'Frequently asked questions',
}: {
  faqs: Faq[]
  tone?: SectionTone
  title?: string
}) {
  return (
    <Section tone={tone} aria-labelledby="faq-title">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <SectionHeader eyebrow="FAQ" title={title} titleId="faq-title" />
        </div>
        <Accordion className="lg:col-span-8">
          {faqs.map((faq) => (
            <AccordionItem
              key={faq.question}
              value={faq.question}
              className="border-border"
            >
              <AccordionTrigger className="text-base/7 font-semibold text-foreground">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-base/7 text-muted-foreground">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: { '@type': 'Answer', text: faq.answer },
          })),
        }}
      />
    </Section>
  )
}

/** Three other solutions, as rich cards. */
export function RelatedSolutions({
  slugs,
  tone = 'muted',
}: {
  slugs: SolutionSlug[]
  tone?: SectionTone
}) {
  return (
    <Section tone={tone} aria-labelledby="related-title">
      <SectionHeader
        eyebrow="Related solutions"
        title="Same core, other settings"
        titleId="related-title"
        lead="Every CARE solution runs on the same open core, so a patient's record follows them from one to the next."
      />
      <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
        {slugs.map((slug) => (
          <SolutionCard key={slug} solution={solutions[slug]} />
        ))}
      </div>
    </Section>
  )
}

/**
 * The first FAQ on a solution page: says plainly that this CARE software is
 * free and open source, in the words people search with.
 */
export function freeFaq(product: string, kind: string): Faq {
  return {
    question: `Is ${product} free and open source?`,
    answer: `Yes. ${product} is free, open-source ${kind} built on CARE, under the MIT licence. There are no licence fees, no per-user charges and no paid edition. Governments, hospitals, clinics and NGOs can get the code on GitHub, run it on their own servers or cloud, and adapt it, on their own or with an implementation partner.`,
  }
}

/**
 * Structured data for a solution page: the software (free, MIT licensed, part
 * of CARE) and the page's place in the site, for search engines and AI
 * assistants.
 */
export function solutionJsonLd({
  name,
  path,
  description,
  features,
  keywords,
  category = 'Electronic Medical Record',
}: {
  name: string
  path: string
  description: string
  features: string[]
  /** Search phrases, usually the page's metadata keywords. */
  keywords?: unknown
  /** What kind of software this is, e.g. "Hospital Management Information System". */
  category?: string
}) {
  const url = `https://ohc.network${path}`
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        '@id': `${url}#software`,
        name,
        applicationCategory: 'HealthApplication',
        applicationSubCategory: category,
        operatingSystem: 'Web',
        url,
        description,
        softwareRequirements: 'Web browser',
        license: 'https://opensource.org/license/mit/',
        isAccessibleForFree: true,
        codeRepository: 'https://github.com/ohcnetwork/care',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
          availability: 'https://schema.org/InStock',
        },
        featureList: features,
        ...(Array.isArray(keywords) ? { keywords: keywords.join(', ') } : {}),
        isPartOf: { '@id': 'https://ohc.network/#care' },
        publisher: {
          '@type': 'Organization',
          '@id': 'https://ohc.network/#org',
          name: 'Open Healthcare Network Foundation',
          url: 'https://ohc.network',
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: 'https://ohc.network',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Solutions',
            item: 'https://ohc.network/solutions',
          },
          { '@type': 'ListItem', position: 3, name, item: url },
        ],
      },
    ],
  }
}
