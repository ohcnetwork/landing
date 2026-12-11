---
title: Recording past history without making it today's diagnosis
excerpt: Clinicians compared how they record past history in CARE, found structured entries landing in today's diagnosis list, and agreed to trial SNOMED CT "history of" concepts and medication statements.
publishedAt: 2026-11-30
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
  - A past diagnosis entered in a structured "pre-existing disease" question shows up in the same list as the current visit's diagnosis.
  - SNOMED CT "history of" and "family history of" concepts are situations, not disorders, so they record history without an active diagnosis.
  - A medication statement records what a patient already takes and only becomes a prescription if a clinician prescribes it.
decisions:
  - Field clinicians will try "history of" and "family history of" value sets, and medication statements, in past-history sections and report back.
  - Examples on a test patient, with screenshots, will be shared to show how history entries display.
  - Questionnaire and value set editing will move to the demo environment, and the product team will tell the group when it is ready.
openQuestions:
  - If a questionnaire already has a past-history question, do entries still need the "history of" prefix, or can a resolved status do the job?
  - What heading should clinicians see for history entries, given that "History of otitis media" under "Diagnosis" looks wrong?
  - How far does the "history of" list cover common diagnoses, and how should onset be recorded when the patient cannot say?
  - Medication statements still need testing in the field before they are recommended for past-history questionnaires.
  - An anaesthesiologist who joined the call offered to help with infusion documentation.
cover:
  term: Past history
  resource: Condition
  fields:
    - code · SNOMED CT
    - clinicalStatus
    - onset[x]
mainImage:
  src: '/blog/covers/clinical-meet-recording-past-history.svg'
  alt: "Recording past history without making it today's diagnosis cover illustration"
---

Most patients arrive with years of history behind them. On 30 November 2026 the Clinical Meet asked how CARE should hold it: past diagnoses, old symptoms, family history and the medicines a patient already takes. OHC's clinical lead opened with how clinicians record history today, as a first step towards a common approach. The call picked up a problem first raised [in September](/blog/clinical-meet-past-history-and-procedures) and followed [the previous week's work on symptoms and conditions](/blog/clinical-meet-when-symptoms-become-conditions).

## How the field records history today

An ENT surgeon records past history in a structured questionnaire, but said most colleagues use free text. Structured history does not come back clearly in the overview at the next visit. A past diagnosis entered under a heading that says "pre-existing disease" ends up in the same diagnosis list as the current one.

Another ENT surgeon said some diagnoses are never really "past".

> You don't have people having diabetes all of a sudden, and all of a sudden not having diabetes.
>
> — an ENT surgeon

Diabetes is controlled by medicine or diet, so it belongs in the present picture. A past stroke matters because of the medicines that follow it.

Other history is context. The first surgeon gave the example of a child seen earlier for otitis media who now has acute sinusitis. Both belong on the record, because together they point towards adenoid hypertrophy, but the old otitis media should not become this visit's diagnosis. The same surgeon shared a screenshot of a healed condition from an earlier illness, recorded only as context, to show why the current display confuses.

Three more gaps came up:

- **Onset.** CARE records onset as the day the entry is saved, and patients often cannot say when an illness began. The surgeon asks for duration when surgery or anaesthesia is planned, or when it changes treatment. In skull base osteomyelitis, for example, most patients are diabetic, and the length and control of their diabetes may prompt a switch to insulin or an endocrine referral.
- **Family history.** Structured data attaches to the patient, so "coronary artery disease" entered under family history reads as the patient's own diagnosis. Clinicians use free text here for that reason.
- **Coverage.** Free text lets a clinician write anything. A structured list has to cover what they need in a few clicks.

## "History of" as a SNOMED CT situation

The approach on the table uses SNOMED CT itself. Question value sets in CARE can be edited: clinical findings minus disorders for symptoms, and disorders alone for diagnoses. Typing "history of" in a structured field brings up concepts such as "History of otitis media". These carry the semantic tag _situation_, not _disorder_, so the entry is meant to read as history rather than as an active problem.

A clinician on the call noted that these concepts sit in two branches, "History of clinical finding in subject" and "History of disorder". She suggested keeping past history and family history as separate value sets. "Family history of" concepts exist for common conditions such as coronary artery disease and stroke, but the list is not exhaustive. As with the [absent and present qualifiers discussed earlier](/blog/clinical-meet-symptoms-observations-negative-findings), pairing a finding with the person it applies to could fill the gaps.

### Defining: past history

| Item                    | Plain meaning                  | FHIR R5                                                                                                | What CARE is trying                                                                        |
| ----------------------- | ------------------------------ | ------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ |
| Past diagnosis          | An illness that has resolved   | `Condition`, `clinicalStatus` `resolved` or `inactive`, `abatement[x]` if known                        | SNOMED CT "History of …" concepts in a past-history question                               |
| Ongoing chronic illness | Diabetes, hypertension         | `Condition`, `clinicalStatus` `active`, usually on the problem list (`category` `problem-list-item`)   | Recorded as a diagnosis today; under discussion                                            |
| Family history          | An illness in a relative       | `FamilyMemberHistory`, with `relationship` and `condition.code`                                        | SNOMED CT "Family history of …" concepts                                                   |
| Medicines already taken | What the patient reports using | `MedicationStatement`, separate from `MedicationRequest` and `MedicationAdministration`                | Medication statement in past-history questions                                             |
| Past surgery            | An operation done before       | `Procedure`, `status` `completed`, with `occurrence[x]`; `reported[x]` marks a patient-reported record | Discussed [in September](/blog/clinical-meet-past-history-and-procedures); not yet decided |
| Unknown onset           | Patient cannot say when        | `onset[x]` is optional and may be an age, a range or text; `recordedDate` is separate                  | Onset defaults to the save date                                                            |

A FHIR record can say "past" in two ways: through the code (a SNOMED CT situation) or through the Condition's own status. The team has not yet chosen between them.

## Past medicines are statements, not prescriptions

The ENT surgeon records a patient's existing medicines, such as thyroid replacement, in free text. Picking them from the medication list turns them into a new prescription. The surgeon also understood medication statements to send an indent to the pharmacy.

The product team clarified that a medication statement stays in its own tab. It enters prescription and administration only if a clinician prescribes it. The proposal is for past-history questionnaires to use medication statements, though this has not been fully tested. An anaesthesiologist who joined the call also offered to help with [infusion documentation](/blog/clinical-meet-infusions-theatre-icu-titration), where drugs are often mixed and almost every one must be documented, as the law requires.
