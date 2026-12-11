---
title: Recording past history, and why CARE needs a procedure module
excerpt: Clinicians worked through how to record what a new patient reports about past illness and surgery, and made a structured procedure module the next thing to define.
publishedAt: 2026-09-07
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
  - Past surgeries and radiation history sit in a free-text box on the first-encounter form, out of sight of CARE's history view.
  - Clinicians suggested recording a reported past diagnosis as resolved with its year, or as unconfirmed when there are no documents.
  - FHIR R5 already has handles for reported history, such as Condition.verificationStatus and Procedure.reported[x].
decisions:
  - CARE needs one standard way to record past history so every team records it alike; the method itself is still to be decided.
  - Procedures are the next module to define, so they are recorded as structured data like symptoms, diagnoses and medications.
openQuestions:
  - Every participant is to read the FHIR Procedure resource and say what CARE should capture, leave out or add.
  - Should a past diagnosis the patient reports be recorded as resolved with a year, as unconfirmed, or as provisional?
  - Should examination findings move from free text to structured data, and how?
  - Who will enter years of past history into CARE, and how much of that typing can Filly take on?
cover:
  term: Past history
  resource: Condition
  fields:
    - clinicalStatus
    - verificationStatus
    - abatement[x]
mainImage:
  src: '/blog/covers/clinical-meet-past-history-and-procedures.svg'
  alt: 'Recording past history, and why CARE needs a procedure module cover illustration'
---

Take a patient who is new to CARE and says she had breast cancer in 2018, was treated with a mastectomy, and has been well since. Where in CARE does that go, so that the next clinician can find it, trust it and compare it? That question, and what followed from it, filled most of the Clinical Meet on 7 September 2026, and led the group to its next piece of work: a structured procedure module.

## Starting with the basics: observation definitions

The call opened with the product team walking through FHIR's ObservationDefinition. Without understanding it, OHC's clinical lead argued, nobody can design a good structured questionnaire.

### Observation and observation definition

An **observation** is anything the health system observes about a person: a blood pressure, a lab value, a wound measurement, or a nurse noting that a patient speaks only English. An **observation definition** is the template behind it: what is measured, in what form, and what counts as normal. Defining it once is what lets CARE compare today's reading with last month's.

| What the clinician needs                | FHIR R5 ObservationDefinition                                                                 |
| --------------------------------------- | --------------------------------------------------------------------------------------------- |
| What is measured                        | `code` (LOINC as the example binding), `category`                                             |
| Form of the answer                      | `permittedDataType`: Quantity, boolean, integer, string, dateTime, CodeableConcept and others |
| Units                                   | `permittedUnit` (UCUM preferred)                                                              |
| Where and how                           | `bodySite` (SNOMED CT body structures), `method`                                              |
| Normal and abnormal ranges              | `qualifiedValue`, which can vary the `range` by `gender`, `age` or a stated `condition`       |
| Values that only make sense together    | `component`, as with systolic and diastolic blood pressure                                    |
| Panels of separate tests, such as a CBC | `hasMember`                                                                                   |
| Lifecycle of the definition             | `status`: draft, active, retired, unknown                                                     |

## The past-history problem

CARE has not defined how to record what happened before the current encounter, especially for a patient with no earlier electronic record. Today that history goes into a free-text box on the first-encounter form. Past surgeries and radiation history sit there as text and never reach the patient's history view; to find them, a clinician has to open that first encounter.

The group worked through the options:

- A doctor with NHS experience described how history from earlier admissions is carried forward into a new admission's clerking, where the clinician only verifies it. For a patient with no earlier record, the diagnosis is added with its year and marked resolved.
- Another doctor warned against taking reports at face value. Without documents, a patient may call a fibroadenoma "breast cancer", or describe a small excision for carcinoma in situ as advanced disease. Such items should be recorded as unconfirmed.
- Others suggested starting a reported condition as provisional or unconfirmed, and updating it once confirmed.

The clinical lead named the underlying tension. Standards shaped around US insurance systems, he argued, treat what a clinician has seen as reliable and what a patient reports as something less. In India, the patient's account is often all there is. Because CARE has never set out one way to record it, everyone does it differently, and the data goes to waste.

FHIR R5 does offer handles for this. A past diagnosis can be a Condition with `category` set to `problem-list-item`, `clinicalStatus` set to `resolved`, an `abatement[x]` date, and a `verificationStatus` of `unconfirmed`, `provisional` or `confirmed`. A procedure the patient tells you about can be flagged with Procedure's `reported[x]`, which marks a record as secondary rather than first-hand. Which of these CARE adopts was left open; the group returned to past history [on 30 November](/blog/clinical-meet-recording-past-history).

## Why procedures came first

Asked where the mastectomy goes, the clinical lead was direct: CARE has symptom, diagnosis and medication modules, but no procedure module yet. For now, a team can build a value set of procedures into a questionnaire, as was done for Kerala Care, but that only records that something was done, not the structure around it.

The clinical lead listed what a procedure record should answer: why it was done; the outcome, for the patient and for the procedure itself; what was seen during or after it, such as a biopsy report; and whether it led to another procedure, as when surgery for a perforation leads on to an appendicectomy.

The product team then walked through the FHIR R5 Procedure resource: `basedOn` (a ServiceRequest or CarePlan), `partOf` (another procedure, an observation or a medication administration), `status`, `category`, `performer`, `reason`, `bodySite`, `outcome`, `complication`, `focalDevice`, and the split between first-hand and reported records.

Examination findings came up too. They are entered only as text, and a doctor from the government system said structured findings would be very welcome. The work on procedures continued at [the next meeting](/blog/clinical-meet-what-counts-as-a-procedure).

## Clinicians reading the standard

The clinical lead closed with a request. Until now, CARE's engineers have read FHIR and explained it to clinicians in clinical terms. Clinicians should do that reading too, so they can say what CARE needs and why, instead of assuming a "no" means the engineering team is not ready.

> Whenever I had to read through FHIR, it felt like revising MBBS, but with more understanding. In those days we didn't know why we were reading all this. Now it makes more sense.
>
> — OHC's clinical lead
