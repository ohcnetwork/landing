---
title: When does a symptom become a condition?
excerpt: Clinicians stress-tested the case for keeping symptoms apart from diagnoses in CARE, weighed FHIR's Observation against Condition, and hit the hard question of who closes a symptom left active.
publishedAt: 2026-11-23
author:
  name: Open Healthcare Network Foundation
categories:
  - title: Clinical Meet
    slug: clinical-meet
  - title: Standards
    slug: standards
  - title: CARE
    slug: care
highlights:
  - In CARE 3.1, symptoms and diagnoses both stay FHIR Conditions but draw on separate SNOMED CT value sets, so they can be told apart.
  - A cough left active after an outpatient visit raised the hard question of who marks a symptom resolved when patients rarely return.
  - Clinicians want symptoms kept as their own data to follow progression, spot outbreak clusters and build clinical protocols.
decisions:
  - The symptoms definitions document will be expanded to answer every question raised, with FHIR references and the reasoning for each choice.
  - A box diagram or flowchart will map observation, symptom, diagnosis, condition, encounter and episode of care for clinicians and engineers.
openQuestions:
  - Who should close a symptom recorded as an active condition when the patient never comes back?
  - Should a missed review be marked lost to follow-up, given that one encounter can carry several follow-ups?
  - Does a presenting complaint need an active or resolved status at all?
  - Patient-level conditions, with several encounters attached, are still under discussion with the product team.
  - Sample product knowledge sheets, including Pallium India's, will be uploaded to CARE with trade names and aliases on one record.
cover:
  term: Symptom
  resource: Condition
  fields:
    - code · SNOMED CT
    - clinicalStatus
    - abatement[x]
mainImage:
  src: '/blog/covers/clinical-meet-when-symptoms-become-conditions.svg'
  alt: 'When does a symptom become a condition? cover illustration'
---

What is a symptom in CARE, and how does it differ from a diagnosis? The question has run through recent calls. On 23 November 2026 the Clinical Meet tested a draft answer: a clinician's definitions document on symptoms and presenting illness, building on [the previous week's case for symptoms as observations](/blog/clinical-meet-symptoms-observations-negative-findings). The group put it against the questions an outside informatician would ask first.

## Why not just follow FHIR?

A clinician leading the definitions work argued against the document on purpose.

> Why not follow FHIR? Why are we deviating? That will be the first question.
>
> — a clinician leading the definitions work

In SNOMED CT, disorders are a subtype of clinical finding, so a value set built on that hierarchy pulls diseases, disorders and findings in together. If CARE builds a registry of symptoms and signs that excludes disorders, it has to explain why.

The team keeps returning to one distinction. An observation records a point in time, such as a temperature of 101°F at a stated time and date. A condition spans time: it has an onset and can resolve, relapse or remit. A symptom fits neither cleanly. "Three days of fever, with a fever-free day in between" is a history the patient tells, not something the clinician watched.

Another clinician pointed out that, read closely, FHIR says both things. Symptoms fall within the Observation resource's scope. FHIR R5's guidance points to an Observation when a symptom resolves without long-term management or helps establish a diagnosis, and to a Condition when it needs long-term management or tracking, or stands in for a diagnosis not yet made. The document has to cite those passages and state what CARE gains and loses by its choice.

### Defining: symptom, observation and condition

| Concept     | Plain meaning                                        | FHIR R5                                                   | In CARE                                           |
| ----------- | ---------------------------------------------------- | --------------------------------------------------------- | ------------------------------------------------- |
| Observation | A finding or measurement at one point in time        | `Observation`: `code`, `value[x]`, `effective[x]`         | Vitals and point-in-time findings                 |
| Condition   | A problem that lasts over a period                   | `Condition`: `clinicalStatus`, `onset[x]`, `abatement[x]` | Diagnoses                                         |
| Symptom     | What the patient reports, often with its own history | Either, depending on context                              | From CARE 3.1, a Condition with its own value set |

Until now CARE has saved symptoms and diagnoses as Conditions from the same SNOMED CT value set, so the two could not be told apart, [as field teams had reported](/blog/clinical-meet-symptoms-versus-conditions). In 3.1, the product team explained, disorders feed the diagnosis list, and the remaining clinical findings, signs included, feed the symptom list. That is broader than the symptoms-only list proposed on 9 November. Both are still Conditions. FHIR's example binding for `Condition.code` draws on the same clinical finding hierarchy, so this narrows the choice within FHIR rather than leaving it. Long-standing symptoms, such as chronic pain or constipation in advanced illness, would be recorded as diagnoses.

## Who closes a symptom that stays active?

Say a cough is saved as active at an outpatient visit on 18 November. Six months later the patient returns with a fractured leg, and the cough still shows as active. Should the orthopaedic surgeon close it? Patients whose cough clears rarely come back to say so.

Four options came up. None was settled:

- **Auto-close when a review is missed.** Argued against: the rule would differ by symptom, and a missed review does not mean recovery.
- **Mark it "lost to follow-up".** Proposed as the only honest label. But one encounter can carry several follow-ups, such as a cough review in five days and a dressing in two weeks, and each would need tracking. `Condition.clinicalStatus` has no such value, so it would live elsewhere.
- **Let another specialty close it.** Clinicians were uneasy about an orthopaedic surgeon closing a respiratory problem, or anyone closing a cardiac condition they do not manage.
- **Freeze it at encounter close.** OHC's clinical lead suggested that a symptom condition describe things only up to the day the encounter closes. A later encounter would pick it up if the complaint persists. He offered this as a direction to explore.

A clinician asked whether a presenting complaint needs a status at all, since it is current by definition. The counter-example was a patient with no symptoms now, brought in by his parents because he had giddiness two weeks ago. An earlier bout of fever that settled would go in the history of presenting illness rather than the presenting complaint, but it can still change the differential. This continues the thread on [presenting complaints](/blog/clinical-meet-recording-presenting-complaints).

The case for keeping symptoms as their own data is longitudinal tracking. Examples included following patients whose mild nasal congestion turns into respiratory distress, spotting clusters of undiagnosed symptoms in an outbreak, and building protocols for fever with breathlessness.

Patient-level conditions, first asked for [in October](/blog/clinical-meet-infusions-theatre-icu-titration), would let several encounters attach to one disorder. The clinical lead said the product team is positive but has not confirmed them, and episode of care will come later. Patient preferences raised the same question. A wish tied to one visit is a point-in-time note. A standing instruction, such as who to consult about ICU care, or an advance directive like do-not-resuscitate, should carry forward to the next clinician. That matters most in palliative care.

## Notes from the field

- **Sree Sudheendra Medical Mission Hospital** now reads uploaded purchase bills with AI vision, which cuts manual data entry.
- **Pallium India** visited the hospital to see its pharmacy module and paperless outpatient and inpatient workflows. Pallium plans a similar pharmacy set-up, is looking at the dispensing module for home care, and will send a doctor and a nurse for a second visit.
