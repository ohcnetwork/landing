import type { Metadata } from 'next'

import {
  ButtonLink,
  Container,
  CtaBand,
  MediaFrame,
  PageHero,
} from '@/components/site'
import { pageMetadata } from '@/lib/share-metadata'

const base = '/proposals/local-compute-for-clinical-ai'
const pdf = `${base}/local-compute-for-clinical-ai.pdf`

export const metadata: Metadata = pageMetadata({
  title: 'Local compute for clinical AI - Infrastructure support proposal',
  description:
    'Open Healthcare Network is looking for a sponsor for one GPU workstation, ₹25 lakh as hardware or as funding, to test, adapt and run open clinical AI for CARE in Indian languages.',
  keywords:
    'clinical AI India, open clinical AI, GPU sponsorship, CARE AI, Open Healthcare Network proposal, Indian language healthcare AI',
  path: base,
  image: {
    url: `${base}/og.jpg`,
    width: 1200,
    height: 675,
    alt: 'Fund the machine behind open clinical AI',
  },
})

/** The deck's slides, rendered from the PDF. Alt text carries each slide's words. */
const slides = [
  'Fund the machine behind open clinical AI. We’re looking for a sponsor for one GPU workstation: ₹25 lakh, as hardware or as funding. Infrastructure support proposal, 2027.',
  'CARE is already at work across India. Open Healthcare Network Foundation looks after CARE, an open-source Digital Public Good used for hospitals, intensive care by video and care at home. 4.37 million care episodes recorded; 20,858 care-team accounts; 2,992 facility records; 16 reporting deployments. CARE platform figures, 21 December 2026, from metrics.ohc.network.',
  'India needs clinical AI it can run itself. “Where does it hurt?” in Malayalam (Kerala), Kannada (Karnataka), Assamese (Assam) and Hindi (Jharkhand). It has to work in local languages: patients describe pain in their own words, and records have to keep the meaning. It has to run under local control: health systems need to decide where patient information goes. It can’t depend on one company: if a single private model changes its price or its terms, public care still has to go on.',
  'One machine, four jobs. Test: compare language, speech and image-reading models on clinical tasks in several Indian languages. Adapt: tune open models for clinical work and shrink them, then measure accuracy, speed, memory and cost on our own hardware. Run: build AI into CARE and Filly, our assistant for clinicians: notes, structured records, medical terms and suggestions a clinician reviews. Share: publish the test tools, set-up recipes and improved models for others to reuse, where licences and data rules allow.',
  '96 GB is what lets the bigger open models fit. A compressed open model with 120 billion parameters needs about 65 GB. A top gaming card with 32 GB is about 33 GB short; the 96 GB card we’re asking for fits it, with about 31 GB left to work in.',
  'One workstation, ready to use. 1: NVIDIA RTX PRO 6000 Blackwell Max-Q GPU with 96 GB of error-correcting memory, 300 W. 2: 24–32-core processor, 256 GB memory, Threadripper PRO or Xeon W class. 3: Room for a second GPU. 4: 10 TB of fast storage, 10 GbE network and a separate encrypted backup of 12–16 TB. 5: 1,200–1,600 W supply, 3 kVA UPS, set-up and three years of warranty and support. Final parts depend on supplier quotations.',
  'What twelve months will deliver: a shared testbed; open models, measured and adapted; packages ready for CARE pilots. How patients stay protected: only synthetic data, or data properly approved for this use; access controls, encrypted storage and audit logs; a clinician reviews every clinical output.',
  '₹25 lakh, all in. One workstation, from the card to three years of support: GPU card about ₹18.3 lakh including GST; the rest, ₹6.7 lakh, for computer, storage, power and support. Give the hardware: donate the workstation, built to our specification. Or fund it: contribute the capital, and we’ll buy it, set it up and run it. Indicative budget, subject to formal supplier quotations.',
]

export default function LocalComputeProposal() {
  return (
    <main>
      <PageHero
        eyebrow="Infrastructure support proposal, 2027"
        title="Fund the machine behind open clinical AI"
        lead="We’re looking for a sponsor for one GPU workstation: ₹25 lakh, as hardware or as funding. It lets us test, adapt and run open clinical AI for CARE, in Indian languages, under local control."
        actions={
          <>
            <ButtonLink href={pdf} size="xl">
              Download the proposal (PDF)
            </ButtonLink>
            <ButtonLink
              href="mailto:bodhish@ohc.network?subject=Local%20compute%20for%20clinical%20AI"
              variant="outline"
              size="xl"
            >
              Talk to us
            </ButtonLink>
          </>
        }
      />

      <section className="bg-background py-16 sm:py-24">
        <Container>
          <ol
            role="list"
            className="mx-auto max-w-5xl space-y-10 sm:space-y-16"
          >
            {slides.map((alt, i) => (
              <li key={i} data-reveal="">
                <MediaFrame elevated={i === 0}>
                  <img
                    src={`${base}/slide-${i + 1}.webp`}
                    alt={alt}
                    width={1920}
                    height={1080}
                    loading={i === 0 ? 'eager' : 'lazy'}
                    decoding="async"
                    className="block h-auto w-full rounded-xl"
                  />
                </MediaFrame>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <CtaBand
        eyebrow="₹25 lakh, all in"
        title="Give the hardware, or fund it"
        lead="Donate the workstation built to our specification, or contribute the capital and we’ll buy it, set it up and run it."
        primary={{
          href: 'mailto:bodhish@ohc.network?subject=Local%20compute%20for%20clinical%20AI',
          label: 'Talk to Bodhish Thomas',
        }}
        secondary={{ href: pdf, label: 'Download the PDF' }}
      />
    </main>
  )
}
