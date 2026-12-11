---
title: Symptoms, conditions and the patient's own words
excerpt: With field teams reporting near-identical symptom and diagnosis lists, clinicians asked whether a symptom is a FHIR Condition or an Observation, and proposed a symptom list of its own.
publishedAt: 2026-11-09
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
  - CARE's symptom and diagnosis dropdowns are near-identical because both draw on one condition list, and OPD doctors have noticed.
  - A proposal keeps the diagnosis-style structure for symptoms but swaps in a symptom-only list from SNOMED CT clinical findings.
  - Medicine catalogues hit gaps where SNOMED CT has the drug but not the strength, such as a 1000 mg in 100 ml paracetamol infusion.
decisions:
  - Current medication is recorded as a MedicationStatement and a prescription as a MedicationRequest, so a continuing drug must be prescribed again.
  - Gloves are catalogued with count as the base unit.
openQuestions:
  - Should symptoms be stored as a FHIR Condition or as an Observation?
  - Which SNOMED CT clinical findings belong in a symptom-only list, and how should signs be kept out?
  - What do catalogue fields taken from FHIR, such as storage guideline and duration, mean, and which products lack codes?
  - How can copying symptom history avoid duplicating the same symptom?
  - Which core change requests from the field should be prioritised?
cover:
  term: Symptom
  resource: Condition
  fields:
    - code · SNOMED CT
    - clinicalStatus
    - verificationStatus
mainImage:
  src: '/blog/covers/clinical-meet-symptoms-versus-conditions.svg'
  alt: "Symptoms, conditions and the patient's own words cover illustration"
---

Doctors in the field keep asking why CARE's symptom list reads like a diagnosis list. On 9 November 2026 the clinical team took on the question underneath, one carried since CARE moved to FHIR and [raised again in October](/blog/clinical-meet-infusions-theatre-icu-titration): what is a symptom, in data terms?

An implementation lead for CARE's government deployments set out the problem. The symptom and diagnosis dropdowns offer almost the same options, because both are drawn from the same condition list, which even includes entries like keto diet and salt diet. OPD doctors across her deployments have called field staff to ask why the list looks like this.

## Impression versus observation

OHC's clinical lead explained how the team reads FHIR. A Condition is an impression: the inference a clinician reaches and keeps refining, whether provisional, differential or confirmed, active or relapsed. An Observation is what was seen or measured. Clinical teaching says the chief complaint should be recorded in the patient's own words, and the team sees no direct place for that in FHIR as it stands.

> How can you give an option for a diagnosis in your symptoms? If anyone selects it, how can it be a symptom?
>
> — the clinical lead

FHIR is CARE's baseline, not a rulebook, but any departure must be agreed by the clinical group, documented and published. The terminology server the product team is building will help carry it. The current symptom list was assembled by the product team, the clinical lead noted; clinicians now need to define it.

A physician on the clinical team added the SNOMED CT view. Disorders are a subset of clinical findings, which also cover normal findings. A list restricted to disorders captures abnormalities and cannot hold the negatives clinicians asked for [the week before](/blog/clinical-meet-recording-presenting-complaints). He also gave a hard case: a patient who had fever three days ago, is well today and wants a check-up. The presenting complaint lives entirely in the history.

## A proposal: same structure, a different list

The clinical lead put forward a first step. Use the structure CARE already has for diagnoses (what, from when, until when, whether active or relapsed) for symptoms too, but change the value set to a list drawn from SNOMED CT clinical findings, limited to symptoms rather than signs. Everything else becomes the history of presenting illness attached to that symptom: associated symptoms, negative history, and descriptors such as how a fever varies through the day.

A doctor on the team asked why not offer all SNOMED CT findings, rather than a smaller list that might fall behind SNOMED CT updates. The answer: clinical findings include signs, and signs are not symptoms. A senior clinician suggested a free-text fallback, since symptoms are traditionally written in the patient's words; the clinical lead held that structured data is the goal.

Do symptoms need a place of their own at all? For her deployment, the implementation lead said, it is "very, very relevant", with doctors raising it from every state. A document comparing what CARE does today with what it should do has been started. Once clinicians agree a position, the clinical lead plans to take it to SNOMED International, where he had raised the issue alone in 2025. The core choice, Condition or Observation, was left for the next meeting.

## Defining the clinical records in play

Asked from the field about CARE's two medication options, the clinical lead was clear. Current medication is a MedicationStatement; a prescription is a MedicationRequest. A drug the patient already takes must be prescribed again if it is to continue.

| Concept            | Plain meaning                                               | FHIR R5                                                                                                                                                                                                                                                                             |
| ------------------ | ----------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Condition          | The clinician's impression: a problem, diagnosis or concern | `Condition`, with `clinicalStatus` (active, recurrence, relapse, inactive, remission, resolved, unknown), `verificationStatus` (unconfirmed, provisional, differential, confirmed, refuted, entered-in-error) and `category` (such as `problem-list-item` or `encounter-diagnosis`) |
| Observation        | Something seen, measured or reported at a point in time     | `Observation`, with `code`, `value[x]` and `effective[x]`                                                                                                                                                                                                                           |
| Current medication | What the patient is taking                                  | `MedicationStatement`                                                                                                                                                                                                                                                               |
| Prescription       | What the clinician orders now                               | `MedicationRequest`                                                                                                                                                                                                                                                                 |

The current condition list follows FHIR's guidance, the clinical lead explained. FHIR's example value set for `Condition.code` takes in the whole SNOMED CT clinical finding hierarchy (descendants of 404684003), where disorders and symptoms sit side by side.

## Product knowledge and the field

A contributor has been filling product catalogues for palliative care deployments, including Pallium India. Gloves take "count" as the base unit. An ENT surgeon warned that a box marked 100 is packed by weight and may hold only 90 or 95, so the printed figure cannot be relied on. The contributor had entered "single use" as the dosage form for syringes; the ENT surgeon and the clinical lead both said it does not belong there. Some strengths, such as paracetamol 1000 mg in 100 ml for infusion, may have no SNOMED CT code although the drug has one. Gaps will be checked against SNOMED CT's Indian component and other Indian references, then raised with SNOMED.

From the field:

- "Copy all" on symptom history duplicates entries, so "old age" can appear three times in one form.
- Government labour room forms have been split into 13 to 15 smaller forms as a workaround. CARE 3.1 is expected to bring form actions, which chain forms with conditions, and form versioning, which allows edits without losing saved data.
- Pallium India is reformatting its questionnaires to a template from the product team so that Filly can pull answers from ambient conversation.
