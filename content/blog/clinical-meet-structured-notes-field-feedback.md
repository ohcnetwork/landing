---
title: Why structure decides what CARE remembers between visits
excerpt: Field feedback from a hospital and a palliative care team showed that structured entries follow the patient, free text stays behind, and synonyms split dashboard counts.
publishedAt: 2026-10-19
author:
  name: Open Healthcare Network Foundation
categories:
  - title: Clinical Call
    slug: clinical-meet
  - title: CARE
    slug: care
  - title: Palliative Care
    slug: palliative-care
highlights:
  - Structured entries such as a symptom or a known allergy reappear at every visit, while details typed as free text stay in old notes.
  - Repeatable question groups would let palliative teams record several pain or wound sites in one form, in place of pain 1 to pain 5.
  - Dashboards counted ascitic tapping and abdominal paracentesis separately, so one procedure under two names split the totals.
decisions:
  - Clinicians will list their field requirements in a shared sheet, and the product team will add how CARE handles each today for clinical review.
openQuestions:
  - How much of the presenting complaint and its history should be structured, and how much left as free text?
  - How should CARE capture several pain or wound sites without repeating every field?
  - Which canonical code should CARE use when clinicians record one test or procedure under different names?
  - A participant will send the codes behind the paracentesis counts so the product team can trace why they split.
cover:
  term: Presenting complaint
  resource: Condition
  fields:
    - code · SNOMED CT
    - clinicalStatus
    - onset[x]
mainImage:
  src: '/blog/covers/clinical-meet-structured-notes-field-feedback.svg'
  alt: 'Why structure decides what CARE remembers between visits cover illustration'
---

What do clinicians actually need to capture, and what happens to it once it is in CARE? A smaller Clinical Call on 19 October 2026 put that question to the field. Two voices carried the call. One was a clinician who uses CARE every day at Sree Sudheendra Medical Mission Hospital in Kochi, where CARE HMIS runs round the clock. The other was a palliative care physician from Pallium India, joining for the first time.

Field feedback already shapes CARE at the hospital: dispensing in pharmacy went from about five clicks to two after field feedback, a refinement rather than a rebuild. The clinician's caution was that feedback has to come from many centres, or CARE ends up built around one hospital.

## Presenting complaint or history?

The hospital clinician framed the question with a headache. The headache is the presenting complaint. Photophobia, phonophobia, irritability and nausea belong in the history of presenting complaint. If vertigo is significant, he lifts it into the presenting complaints, because it changes how he approaches the case. In palliative care, "stopped taking feeds" may be the main complaint, while the primary diagnosis in the past history is often what lies behind it.

Where that line falls varies by department, and textbooks do not settle it. Only practising clinicians can say whether a single symptom with duration and site is enough, or whether more needs to be structured.

### Defining the terms

- **Presenting complaint**: the main problem the patient comes with, stated briefly, usually with its duration.
- **History of presenting complaint**: the story around it, including onset, associated symptoms, and what makes it worse or better.

In CARE today, a presenting complaint entered as a structured symptom is stored as a FHIR `Condition`. A Condition has a `clinicalStatus`, so the symptom stays active and visible at later visits until someone marks it resolved. History typed into notes does not carry forward.

## Structured entries follow the patient

That difference matters in the consulting room. When a patient returns, only structured items surface in the overview. A recorded "no known drug allergy" appears at every encounter. Photophobia typed into a note on the first visit means scrolling back through ten encounters on the tenth visit.

Clinicians have asked to see what happened before the current visit without browsing while the patient waits. CARE's overview already lets each doctor choose which widgets to show. An AI encounter brief, a one- or two-sentence summary of each past visit, is not yet in use at the hospital.

Structure pays off later too. The clinician described asking a paediatrician and a gynaecologist about a study on anaemia. They said they had no data, but because they had been recording diagnoses in structured form, he pulled six months of cases with age and sex in minutes.

> Doctors are so used to writing free text. Making them get into structure is a gradual process. It can never happen overnight.
>
> — a clinician at a hospital running CARE HMIS

## Palliative care needs more than a symptom list

The Pallium India physician explained that palliative assessment covers physical, psychological and other dimensions, and that pain is assessed in detail at every visit: onset, aggravating and relieving factors, the score and the full PQRST (provoking and palliating factors, quality, region and radiation, severity, timing). Bowel and bladder need specifics as well, such as a stoma or a normal pattern, and a catheter's type, size and last change. All of this sits in questionnaires today. The hard part is multiple sites. A patient with several pains means scrolling through and filling each one separately.

Another participant suggested repeatable groups. Forms today are built as pain 1 to pain 5 and wound 1 to wound 5, repeating every field. In FHIR, a `Questionnaire` item of type `group` with `repeats` set to true can be filled as many times as needed within one `QuestionnaireResponse`, which is the direction the group asked for.

## Same procedure, two names, two counts

A dashboard of last week's procedures showed "ascitic tapping" twice and "abdominal paracentesis" three times. CBC and haemogram split the same way. CARE counts what was selected, so different names or codes for one thing produce separate totals.

In SNOMED CT, one concept has a single identifier and several descriptions: a preferred term and synonyms. Counting by concept rather than by display text brings synonyms together. Where two different codes are in use, someone has to pick the canonical one, and the product team said that choice should be made with clinicians.
