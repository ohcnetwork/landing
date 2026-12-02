'use client'

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { cn } from '@/lib/utils'

export interface Faq {
  question: string
  answer: React.ReactNode
}

/** Questions and answers on CareUI's accordion, in a quiet card. */
export function FaqAccordion({
  faqs,
  className,
}: {
  faqs: Faq[]
  className?: string
}) {
  return (
    <Accordion
      className={cn(
        'rounded-xl border border-border bg-card px-5 shadow-xs sm:px-8',
        className,
      )}
    >
      {faqs.map((faq) => (
        <AccordionItem
          key={faq.question}
          value={faq.question}
          className="border-border"
        >
          <AccordionTrigger className="gap-4 py-5 text-base/7 font-semibold text-foreground hover:no-underline sm:text-lg/7">
            {faq.question}
          </AccordionTrigger>
          <AccordionContent className="pb-6 text-base/7 text-pretty text-muted-foreground">
            {faq.answer}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  )
}
