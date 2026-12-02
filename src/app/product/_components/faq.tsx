import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'

export interface Faq {
  question: string
  answer: string
}

/** Questions and answers in a CareUI accordion. */
export function FaqAccordion({
  faqs,
  className,
}: {
  faqs: Faq[]
  className?: string
}) {
  return (
    <Accordion className={className}>
      {faqs.map((faq) => (
        <AccordionItem key={faq.question} value={faq.question}>
          <AccordionTrigger className="text-left text-base sm:text-lg">
            {faq.question}
          </AccordionTrigger>
          <AccordionContent className="text-base/7 text-muted-foreground">
            {faq.answer}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  )
}
