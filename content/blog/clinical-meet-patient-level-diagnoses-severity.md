---
title: Diagnoses that outlive the encounter, from the field to CARE 3.1
excerpt: Field reviews from Jharkhand found chronic illness stuck in questionnaires, and clinicians asked for a mandatory, blank severity field and for diagnoses that persist across encounters.
publishedAt: 2026-12-07
author:
  name: Open Healthcare Network Foundation
categories:
  - title: Clinical Meet
    slug: clinical-meet
  - title: CARE
    slug: care
  - title: Standards
    slug: standards
highlights:
  - In Jharkhand, diabetes and hypertension sit in questionnaire dropdowns, so CARE cannot list every patient who has them.
  - Clinicians backed making diagnosis severity mandatory and blank, so a default of "moderate" stops standing in for an assessment.
  - Holding diagnoses at patient level would stop each visit creating a duplicate and let encounters link to one lasting condition.
decisions:
  - Diagnosis severity should be mandatory and left blank, configurable per instance, and the request goes to the product team.
  - Patient-level diagnoses will be raised formally with the product team as a clinical request, not yet as a product decision.
  - Inpatient event highlights will be tried with CARE 3.1 actions, with the clinical team defining the triggers.
  - The procedure module will be used as it stands, and procedure-linked observations have been requested from the product team.
  - The clinical team will get a detailed CARE 3.1 demo and training the following Monday.
openQuestions:
  - How should severity be graded for chronic conditions such as diabetes, perhaps by glycaemic control?
  - Should long-term diagnoses that have not changed get a "status quo" option?
  - Can severity be set for a diagnosis that is not yet confirmed?
  - Should clinical status and verification status also be mandatory, as Pallium India asked?
  - A past-history definition document is in preliminary review before going to the wider group.
cover:
  term: Patient-level condition
  resource: Condition
  fields:
    - category
    - severity · SNOMED CT
    - verificationStatus
mainImage:
  src: '/blog/covers/clinical-meet-patient-level-diagnoses-severity.svg'
  alt: 'Diagnoses that outlive the encounter, from the field to CARE 3.1 cover illustration'
---

Chronic illness lasts for years, but CARE records diagnoses one visit at a time. On 7 December 2026, OHC's clinical lead joined the Clinical Meet from Ranchi after a day of field reviews in Jharkhand, and the call kept coming back to that gap.

## What the Jharkhand visit showed

CARE has been running in a district in Jharkhand. The visit covered the district hospital, an urban primary health centre and community health officers, and produced about 35 field reviews. Most should be addressed by the actions and workspace in CARE 3.1, which give doctors, nurses and each type of encounter their own view and cut manual steps. Today each action takes three or four steps under the standard operating procedure, which is where human error creeps in. The most common clinical gap was diagnoses missing from the structured record.

After 3.1, the clinical lead expects the clinical and product teams to solve most field issues by defining workflows. One example is an action that enrols a patient in a high-risk pregnancy register when a form records certain findings. The team wants these workflows kept in a shared repository so they can be reused across deployments.

> CARE is not an ERP, CARE is an EMR. That means we need more protocols and medicalised things happening through CARE.
>
> — OHC's clinical lead

## Chronic illness stuck in a dropdown

In the field, diabetes and hypertension are recorded as dropdown answers in questionnaires, not as conditions. Searching conditions for diabetes finds only patients treated for it, not everyone who has it.

A clinician from the eGov team explained why. When the deployment began, doctors wanted comorbidities kept apart from the diagnosis: a patient who came in with cough and fever had not come for diabetes. CARE had no place for that. So the questionnaires carry a standard list of non-communicable diseases defined by the Government of India, which lets the team pull NCD lists when authorities ask.

The clinical lead traced this to a missing definition: CARE has never defined how to record history. History should sit inside each component, whether diagnosis, medication, investigation or procedure. This continues [the previous week's discussion on past history](/blog/clinical-meet-recording-past-history).

## Severity, and diagnoses that persist

A field request was shown on screen: when a diagnosis is added, severity fills in automatically. In tele-ICU deployments, hub doctors and dashboards read that value directly. Staff in the field asked for severity to be mandatory but left blank, like dosage and frequency on a prescription. An ENT surgeon agreed. Unless someone changes it, severity stays "moderate", and a patient reviewed five days later still shows as active and moderate.

A Pallium India team member went further. Status, severity and verification should all be mandatory, because doctors rarely fill them and they are needed to follow a cancer patient over months. At Pallium, a breast cancer diagnosis is re-entered at every monthly visit with that day's date as the onset. A suspected diagnosis should be saved as unconfirmed, without a severity, until tests confirm it.

Then came the bigger ask. Each encounter now creates a fresh diagnosis, so a patient seen twice ends up with two diabetes entries. Patient-level conditions were first asked for [in October](/blog/clinical-meet-infusions-theatre-icu-titration); the clinical lead now offered to raise them formally with the product team as a clinical request, alongside the severity change. For a patient with breast cancer admitted with an exacerbation of bronchial asthma, the clinician would update only the asthma, and the cancer would carry on unchanged. Diabetes found on admission and not resolved at discharge would stay active at patient level until a later encounter resolves it. Each encounter would show which conditions it addressed.

### Defining: encounter diagnosis and patient-level condition

| Term                    | Plain meaning                          | FHIR R5                                                                                                                  | In CARE                                                           |
| ----------------------- | -------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------- |
| Encounter diagnosis     | What this visit diagnosed or addressed | `Condition`, `category` `encounter-diagnosis`, linked via `encounter`                                                    | How diagnoses are recorded today                                  |
| Patient-level condition | An illness that persists across visits | `Condition`, `category` `problem-list-item`; visits that address it can reference it from `Encounter.diagnosis`          | To be raised formally with the product team as a clinical request |
| Severity                | How serious it is now                  | `Condition.severity`, optional, typically SNOMED CT mild, moderate or severe                                             | Mandatory and blank, requested                                    |
| Verification            | How certain the diagnosis is           | `Condition.verificationStatus`: `unconfirmed`, `provisional`, `differential`, `confirmed`, `refuted`, `entered-in-error` | Pallium asks for it to be mandatory                               |

FHIR keeps cancer staging in `Condition.stage`, separate from severity, which may suit the staging need Pallium raised.

## Highlights, procedures and a year at Pallium India

A hospital in Manipur asked how to flag inpatient events at the top of the patient file for ward rounds, such as a blood transfusion, an anaphylactic reaction or a sudden drop in SpO2. The answer is the actions and workspace in 3.1. Clinicians define the abnormal values that matter in their specialty, and an action tags the record when one appears. eGov clinicians will try this with the product team.

The procedure module arrives with 3.1, including a next procedure date, and is ready for first use. Until now procedures were recorded as loose observations. One gap remains: findings from a procedure, such as the state of a wound at dressing or the findings of an ENT procedure, should be recorded as part of that procedure. In FHIR terms, that is an `Observation` whose `partOf` points to the `Procedure`. This is the [observation-outcome design](/blog/clinical-meet-procedure-module-observation-outcomes) the group agreed in September.

Pallium India has now been on CARE for a year. Its team reported that most of the issues it raised have been resolved with OHC, and that it is preparing to upgrade to 3.1.
