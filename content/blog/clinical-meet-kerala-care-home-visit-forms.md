---
title: Reviewing Kerala Care's home-visit forms after nearly 18 months
excerpt: A palliative care physician walked through every Kerala Care home-visit form, and the group agreed the forms now need a clinical rework for research and reporting.
publishedAt: 2026-08-10
author:
  name: Open Healthcare Network Foundation
categories:
  - title: Clinical Call
    slug: clinical-meet
  - title: Palliative Care
    slug: palliative-care
  - title: Product
    slug: product
highlights:
  - 'Field priorities: prescribing on doctor visits, a fuller medicine list, and fields for pain visits and pumps.'
  - The public kerala.care dashboard showed about 381,000 patients registered and 320,000 live, down to ward level.
  - A questionnaire builder in development keeps question IDs stable across versions, so forms can change without breaking dashboards.
decisions:
  - The Kerala Care forms need a clinical review and restructuring so the data can support research and better reporting.
  - 'Agreed principle: a prescription is released to the patient when the clinician chooses, never automatically on creation.'
  - 'Agreed principle: each facility defines, report by report, which documents its patients can download.'
openQuestions:
  - A separate working call with Kerala Care clinicians to restructure the forms was proposed and still has to be set up.
  - Doctors on home visits need a way to prescribe outside the telemedicine flow.
  - How should diagnoses be grouped for reporting when nurses enter the same condition in many different ways?
  - Medicine entry needs to be faster, with fields added for pain management visits and pump use.
  - The product team suggested tracking the per-report patient-access setting as a separate piece of work.
cover:
  term: Home-visit form
  resource: Questionnaire
  fields:
    - item.enableWhen
    - item.code
    - version
mainImage:
  src: '/blog/covers/clinical-meet-kerala-care-home-visit-forms.svg'
  alt: "Reviewing Kerala Care's home-visit forms after nearly 18 months cover illustration"
---

Nearly 18 months after the Kerala Care palliative care grid went live across the state, its home-visit forms came up for review. On 10 August 2026, a palliative care physician who has worked on the grid from its first day showed the Clinical Call, form by form, what nurses record in a patient's home. The forms were built to be easy for nurses to adopt; the question was whether they still record the right things.

## How the grid organises home care

Patients are grouped by need: category 1 is bed-bound, category 2 is home-bound, and category 3 covers chronic illness with serious health-related suffering. At the physician's district hospital unit, a primary team sees bed-bound patients and a secondary team sees categories 2 and 3. In panchayat areas, mid-level service providers (MLSPs) cover categories 2 and 3.

Nurses run the grid and hold the appointment slots; doctors usually do not. Every bed-bound patient gets a head-to-foot assessment at least once a month, even when nothing is wrong. A closed encounter cannot be reopened, so every visit is a new encounter.

## Five forms behind one home visit

- **Nursing Homecare form**: the visiting team (down to driver, volunteer and ASHA, the accredited social health activist), mobility, symptoms carried forward or resolved, diagnoses, and five core parameters: sleep, bowel, bladder, nutrition and pain. Answers open follow-up questions; a catheterised patient gets questions on reason, drainage, material and size. Medicines, care given, comfort devices at home, a care plan for the family and the next visit complete it.
- **Joint visit forms**, the nurse's and doctor's home-care visit forms (called DHC forms in the grid), used when a doctor goes along. The doctor adds orientation, examination findings, a diagnosis review and new medicines. The nurse owns the encounter and closes it only after the doctor's part is done.
- **MLSP form**, for priority visits without a slot. It screens vision, hearing, speech and oral health (a cataract can keep someone home-bound), records psychosocial support and refers patients on.
- **Physiotherapist form**: contractures, function, daily activities, muscle power graded 0 to 5 per limb, and interventions.
- **Death report**: date, time, place and manner of death; it marks the patient deceased.

One field stood out: how often the patient should be seen.

> The frequency of follow-up is what the patient really wants, not the nurse's next visit.
>
> — a palliative care physician

Set against visits made, it shows the gap between need and capacity, which the physician said the app had made visible.

A facility dashboard counts visits, care given and incomplete forms. The public dashboard at kerala.care showed about 381,000 patients registered and 320,000 currently live. Panchayat members and volunteers drill down to their own ward to find missed patients: if the ward shows ten and they know of eleven, someone needs a visit.

## What the field asked for

- **Prescribing on doctor visits.** OHC's clinical lead pointed out that prescriptions are written through the telemedicine flow today, because the grid began with community nurses, who do not prescribe. Doctors on home visits want the same option.
- **A fuller medicine list.** Nurses want every medicine they give to be on the list, so each entry is complete.
- **New fields.** Clinicians asked for a way to record visits made for pain management and the use of a pump.
- **Diagnoses fragment.** Nurses copy diagnoses from discharge summaries, so one condition appears as heart disease, coronary artery disease or triple vessel disease. A senior clinician has long asked for broad groups, such as kidney disease.
- **Prescriptions for patients.** Today they go on paper, or through the nurse after a teleconsultation. The product team noted that a bare link is not safe and that a medicine list in a patient app is not a prescription a pharmacy will accept. Clinicians suggested a downloadable PDF, shared on WhatsApp and released only when the doctor chooses, since orders can change.

## Previews from the CARE product team

All of this is in development, without committed dates. A patient login lets families sign in by OTP, switch between linked profiles, book appointments and see past prescriptions and lab results; each facility chooses what it exposes. A facility-level questionnaire builder adds live preview, conditional questions, observation coding and versioning that keeps question IDs stable, so Kerala Care's forms can be reworked without breaking the dashboards built on them. User, department and facility value sets would let a nurse add a missing medicine once.

## Clinical terms and their FHIR mapping

| Kerala Care concept            | Plain meaning                      | FHIR R5                                                                                                                    |
| ------------------------------ | ---------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| Home-visit form                | Structured record of one visit     | `Questionnaire` defines it, `QuestionnaireResponse` holds answers; follow-up questions use `Questionnaire.item.enableWhen` |
| Symptom carried between visits | Problem tracked until it settles   | `Condition` with `clinicalStatus` moving from `active` to `resolved`                                                       |
| Diagnosis                      | The disease being cared for        | `Condition.code` (SNOMED CT); `Condition.category` `encounter-diagnosis` or `problem-list-item`                            |
| Prescription vs medicine list  | An order vs what the patient takes | `MedicationRequest` vs `MedicationStatement`                                                                               |
| Death report                   | When and how the patient died      | `Patient.deceasedDateTime`; place and manner need other resources, such as `Observation`                                   |

SNOMED CT arranges diagnoses in an is-a hierarchy (triple vessel disease under coronary artery disease under heart disease), so reports could roll specific codes up into broad groups. The meeting did not decide how CARE will handle it.
