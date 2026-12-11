---
title: 'Inside CARE HMIS: a working hospital, from OP desk to discharge'
excerpt: A surgeon showed how Sree Sudheendra Medical Mission Hospital runs on CARE HMIS, and clinicians debated draft discharge summaries and when tags are the right tool.
publishedAt: 2026-08-17
author:
  name: Open Healthcare Network Foundation
categories:
  - title: Clinical Meet
    slug: clinical-meet
  - title: HMIS
    slug: hmis
  - title: AI
    slug: ai
highlights:
  - Shared templates turn a full prescription or a pre-anaesthetic workup into one click, visible to a doctor, a department or the hospital.
  - Copying the admission history already supplies about 70% of a discharge summary; investigations are pulled in automatically.
  - Follow-up and cross-referral appointments are booked inside the consultation, so patients need not queue again to book.
decisions:
  - An admission is recorded as an inpatient encounter, not a tag, because admission fees and billing attach to the encounter type.
openQuestions:
  - Should discharge summaries get a save-as-draft and consultant sign-off step? Discussed, with no decision.
  - Each deployment was asked to post, by mid-week, how it wants its own instance to work, for review at the next Monday call.
  - Filly is being extended to more deployments, and the product team asked everyone to try it and send feedback.
  - A lab result missing its reference range was noted for fixing.
  - Filtering form responses by role, and confidential notes for psychiatry, are still to be built.
cover:
  term: Discharge summary
  resource: Composition
  fields:
    - type · LOINC
    - status
    - attester
mainImage:
  src: '/blog/covers/clinical-meet-care-hmis-hospital-walkthrough.svg'
  alt: 'Inside CARE HMIS: a working hospital, from OP desk to discharge cover illustration'
---

A week after [the Kerala Care walkthrough](/blog/clinical-meet-kerala-care-home-visit-forms), the Clinical Meet on 17 August 2026 moved from community to hospital. A surgeon at Sree Sudheendra Medical Mission Hospital, which runs CARE as its full HMIS, walked through a working day. Palliative care clinicians from partner deployments asked how a busy hospital handles what they struggle with: templates, discharge summaries and tags.

## An outpatient visit, start to finish

The day's list shows who has booked, checked in or is in consultation, with separate token series for appointments and walk-ins. OPD nursing staff create an ambulatory encounter, check the patient in and add the care team: department, doctor and role.

Forms vary by doctor, from a plain text box to detailed checklists. The surgeon's own OP form mixes drop-downs for history, examination findings and favourite diagnoses with free text, and medicines go in by brand name so the exact product is clear. Past medicines, allergies and diagnoses are on screen at every follow-up.

Follow-up and cross-referral appointments are booked during the consultation, so the patient need not queue again. The hospital also rebuilt the medical certificate of cause of death as a form that prints in the government's exact layout, leaving only signature and seal to do by hand.

## Templates do the heavy lifting

Orthopaedics has templates for each section: complaints, local examination, diagnosis, plaster advice, physiotherapy orders. The surgeon keeps prescription sets with route and instructions filled in, and investigation bundles such as a pre-anaesthetic workup, with charges shown. Someone filling orders for a consultant can switch the requester in one click, so reports show who asked for the test.

Two templates were built live: a prescription set for viral fever, and an initial workup for palliative patients, with a palliative care physician suggesting CBC, LFT, creatinine and CRP. A template can be private, shared with a department, or shared across the organisation.

## Filly and AI Vision

Filly, OHC's AI scribe, is being piloted in the surgeon's own OP before other doctors move on to it. From a role-played consultation about headache, Filly filled the complaint, vitals, examination, a diagnosis consistent with migraine and advice.

> All doctors have a detailed conversation with the patient. As long as that is heard and automatically gets filled, they wouldn't mind.
>
> — a surgeon at the hospital

AI Vision fills lab results from a photograph of the analyser output, reducing transcription errors; it had started on some CBC tests that day. A photo of an Aadhaar card fills registration fields; only the extracted details are saved.

In the pharmacy, medicines are packed as soon as the prescription is generated, billed when the patient arrives, then dispensed. On the drug chart, any dose other than one unit is highlighted, so 80 mg of a 40 mg tablet reads as two tablets.

## Two debates: drafts and tags

### Draft discharge summaries

Discharge summaries are generated from a form into the hospital's printed template. Copying the admission history gives about 70% of the summary, investigations are pulled in automatically, and OT checklists, operative notes and the anaesthesia timeline supply the rest. The surgeon hopes AI will one day draft the first version.

A palliative care physician said their team needs to save discharge summaries as drafts, because planned discharges often slip. Another clinician agreed: interns draft, consultants approve. The surgeon writes summaries directly; in CARE today, save as draft appears on unstructured forms, while structured forms submit in one go. The product team's view was that the form is the working copy and the summary only a printed view of it.

### Tags versus encounters

Nurses tag heavily: medico-legal cases, fall risk, no bystander, room type, insurance, discount schemes. The product team said most uses of tags they see are the wrong tool. An admission must be an inpatient encounter, because fees attach to it: the OP encounter is closed, reception counsels the family, and an inpatient or observation encounter begins.

### Defining: encounter tags and patient tags

OHC's clinical lead drew the line. An encounter tag marks the patient at a point in time and lives only in that encounter. A patient tag categorises the person as a whole; the hospital, for example, tags patients eligible for a standing discount so billing always knows. Appointment tags, such as stat, earn their place only if you will filter appointments by them.

## Clinical terms and their FHIR mapping

| Concept                          | Plain meaning                              | FHIR R5                                                                                                                            |
| -------------------------------- | ------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------- |
| OP visit vs admission            | Setting of care, which drives fees         | `Encounter.class` from v3 ActCode: `AMB`, `IMP`, `OBSENC`, `EMER`                                                                  |
| Encounter tag vs patient tag     | A marker for one visit vs for the person   | Closest analogue is `Flag`: `subject` the patient, `encounter` set when relevant only to that visit                                |
| Who ordered the test             | Accountability for a request               | `ServiceRequest.requester`                                                                                                         |
| Lab value and normal range       | Result read against a reference            | `Observation.referenceRange`, `Observation.interpretation`, grouped in `DiagnosticReport`                                          |
| Draft vs final discharge summary | Unsigned working copy vs approved document | `Composition` with type LOINC 18842-5 "Discharge summary"; `status` `preliminary` then `final`; sign-off in `Composition.attester` |

This is a reference mapping; CARE prints discharge summaries as reports built from form data, and no draft workflow has been decided.
