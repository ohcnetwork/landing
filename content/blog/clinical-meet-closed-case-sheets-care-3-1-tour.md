---
title: Opening a closed case sheet, and a clinician's tour of CARE 3.1
excerpt: Clinicians asked how to review consent and treatment records after a patient has died, then toured CARE 3.1, from detected issues and vaccine policies to forms that act on their answers.
publishedAt: 2026-12-14
author:
  name: Open Healthcare Network Foundation
categories:
  - title: Clinical Call
    slug: clinical-meet
  - title: Product
    slug: product
  - title: CARE
    slug: care
highlights:
  - Reviewing a closed case sheet starts with a new virtual encounter, so the record shows who opened it, when and why.
  - CARE 3.1 gives drug interactions and other safety concerns their own record, linked to the prescription or allergy involved and to what was done about it.
  - Actions let a form do the follow-up work, such as tagging a patient red as soon as triage is submitted.
  - Clinicians asked for a uterus and ovary diagram for gynaecology clinics, and for the due date to be worked out from the last menstrual period.
decisions:
  - To review records after an encounter is closed, staff open a virtual encounter and record the reason, following a workflow each hospital sets for itself.
  - Clinical teams will learn workspaces and actions first, then plugins.
  - The request for a gynaecology diagram will be raised as a support ticket with the exact requirements.
openQuestions:
  - A handbook of hospital workflows is in progress; whether it covers medico-legal review of closed records will be reported at a later call.
  - How should the expected date of delivery be calculated from the last menstrual period? The existing request is being followed up.
cover:
  term: Drug interaction
  resource: DetectedIssue
  fields:
    - severity
    - implicated
    - mitigation
mainImage:
  src: '/blog/covers/clinical-meet-closed-case-sheets-care-3-1-tour.svg'
  alt: "Opening a closed case sheet, and a clinician's tour of CARE 3.1 cover illustration"
---

A patient dies in intensive care and the encounter is closed. The next day the family asks who gave consent for a procedure. How should staff open the record? A clinician brought that question to the Clinical Call on 14 December 2026, before the product team's tour of CARE 3.1.

## Why every look at a record starts with an encounter

The question came from a support request about seeing notes and consents once an encounter is closed. A clinician from the eGov team explained when it matters most: medico-legal cases, where reports are checked again to establish what happened.

OHC's clinical lead compared it with paper. To see the case sheet of a patient who has died, you make a request to the medical records department, which notes who opened the file and on what day. In CARE, opening an encounter is opening the case sheet. Staff create a virtual encounter, record why, and read the earlier notes and consents from there. A one-question form, "reason for opening encounter", is enough.

The clinician was uneasy about a new encounter for someone who has died. The clinical lead pointed to palliative home care, where teams support the bereaved family and record encounters after the death. The reason for the rule is a digital footprint of who accessed the data, when and for what. How such requests are approved is for each hospital's administration to decide.

The eGov clinician asked for a written procedure to work from. A handbook of hospital workflows is being prepared, and the team will report back on it.

## Safety concerns get their own record

The demo opened with **detected issues**, a new section of the encounter. A clinician can report a drug interaction, an intolerance or a duplicate therapy, set its severity, and link the records involved: a prescription, an allergy, a diagnosis or an observation. What was done about it is recorded as a mitigation, such as stopping one medicine and prescribing another. Resolved issues stay in the history, so the next clinician can see the problem and the response.

**Immunisations** follow the same idea of structure. A facility sets up policies, such as birth doses of BCG, oral polio and hepatitis B, with the earliest, due and overdue timing for each dose. Applying a policy to a patient adds its recommendations. A vaccine given elsewhere can be recorded as history.

### Where these sit in FHIR R5

| Idea                                   | FHIR R5                                                                                               |
| -------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| A safety concern and the response      | `DetectedIssue`: `severity`, `implicated` for the records involved, `mitigation` for the action taken |
| A vaccine given, here or elsewhere     | `Immunization`, with `primarySource` false when the information came from another source              |
| A vaccine due under a policy           | `ImmunizationRecommendation`, with `dateCriterion` for the earliest, due and overdue dates            |
| Reviewing the record of a past patient | A new `Encounter` with `class` VR (virtual) and a `reason`                                            |

The table shows where these ideas sit in the standard, not how CARE implements them.

## Forms that act on their answers

An **action** is a rule attached to a form. In the demo, an emergency nurse's assessment had one: when the triage category is red, tag the patient. On submission the tag appeared, with an expiry of three days. Actions can also tag the encounter, set its priority or show a message.

The clinical lead sees two uses. First, tags are added automatically, so staff do not have to remember them. Second, a long questionnaire can be split into shorter ones, with an answer in one leading to the next.

> Now, with actions, you can break down the questionnaire, and using actions you can interconnect questionnaires.
>
> — OHC's clinical lead

**Workspaces** were the other clinical highlight. A nurse or doctor can put vitals, allergies, current medicines and chosen forms on one page. Because a workspace draws on earlier encounters as well, it can show a patient's progress and not only today's visit. The clinical lead asked everyone to try building their own. [The next week's call](/blog/clinical-meet-designing-the-case-sheet) focused on them.

## Less typing at the front desk and the bedside

Several changes shorten everyday steps:

- **Copy last** fills a form with the answers from its previous submission, for the clinician to edit and save. An intake and output chart was the example.
- **Amend response** corrects a submitted form. The original stays on record, marked as entered in error, and the new version becomes the active one.
- **One-step consultations.** A doctor's schedule can carry the department, care team, encounter type and first form. Starting the consultation then opens that form directly.
- **Admission in one form** covers the bed, care team, department and billing account.
- **Orders and samples.** A test that is already pending is marked "already ordered", and samples can be collected from the request itself. A sample marked unsatisfactory can be collected again, with its history kept.
- **Procedures**, which the clinical team had asked for, are recorded with a date, status and outcome.

Referrals can now carry a form written for the receiving department. A cardiology referral, for instance, asks for urgency, symptoms, vitals, ECG findings and a specific question for the cardiologist.

## What clinicians asked for next

The product team showed plugins for a dental chart, a pressure sore chart and an intake and output calculator that keeps the running balance. An eGov clinician liked the dental chart and asked for the same for gynaecology: many doctors draw the uterus and ovaries to explain a problem to a patient. The team asked for the exact requirement as a support ticket.

The same clinician asked for the expected date of delivery to be calculated from the last menstrual period. The team will follow up on the existing request.

The clinical lead expects most requests from the field to be met by configuring workspaces, actions and forms, with little engineering. The [CARE 3.1 documentation](https://docs.ohc.network/intro) was shared with everyone on the call.
