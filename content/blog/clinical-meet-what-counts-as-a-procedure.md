---
title: What counts as a procedure, from blood pressure to wound care
excerpt: Clinicians tested FHIR's broad idea of a procedure on blood pressure, wound care and the clinical examination, then took on writing what CARE's procedure module should capture.
publishedAt: 2026-09-14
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
  - A routine BP reading stays an observation; invasive BP through an arterial line is a procedure whose readings are observations.
  - In FHIR, a procedure can be done on a patient, practitioner, device, organisation or location, not only as treatment.
  - Clinicians were asked to aim for one procedure module that fits every procedure, and to justify any split.
decisions:
  - Each clinician will send a short note on what the procedure module should capture, and why, before the next meeting.
  - The CARE team will reply to those notes, saying what it took up and why.
openQuestions:
  - Is a clinical examination a procedure, with its findings recorded as observations? The product team is to check.
  - Which procedure fields should be mandatory is a later decision, once the full set is agreed.
  - A guideline on writing questionnaire descriptions that Filly can use is planned.
cover:
  term: Procedure
  resource: Procedure
  fields:
    - subject
    - partOf
    - report
mainImage:
  src: '/blog/covers/clinical-meet-what-counts-as-a-procedure.svg'
  alt: 'What counts as a procedure, from blood pressure to wound care cover illustration'
---

[A week earlier](/blog/clinical-meet-past-history-and-procedures), everyone had been asked to read the FHIR Procedure resource. The Clinical Meet on 14 September 2026 put that reading to work on a basic question: what is a procedure, and what should CARE do with the answer?

## From a FHIR page to a module in CARE

OHC's clinical lead set out the path every CARE module follows: the FHIR specification, then a clinical document written by clinicians, then a product document that scopes it, then engineering. For procedures, the clinical document is the missing step, and clinicians were asked to write it. The draft product document already under way was shown, so everyone could see where their input goes.

### Defining: procedure

Clinicians usually mean something done to treat a patient. FHIR is broader: an action performed on or for a patient, practitioner, device, organisation or location. The clinical lead's reading was that a procedure is any action that can generate an observation or a diagnostic report, though it need not.

FHIR R5 draws the same line: many diagnostic processes are procedures that produce Observations and DiagnosticReports, but a Procedure record is only needed when you want to capture something about the action itself. The group's examples:

- **Routine blood pressure.** Record systolic and diastolic as an observation. No procedure is needed.
- **Invasive blood pressure through an arterial line.** Record the procedure, with the pressure readings as observations that come out of it.
- **Wound care.** The wound care is the procedure; the wound's size and depth are observations from it. If it causes bleeding that needs further treatment, one procedure leads to another.

The scope reaches beyond patients: FHIR's own example is inspecting storage conditions at a location; the group's was fumigating an operating theatre. Whether CARE records such things is a choice.

## Is a clinical examination a procedure?

The clinical lead could not find a FHIR resource for the general or systemic examination. FHIR records examination findings as Observations, with the category `exam`; the question is whether the act of examining is also a procedure.

If a procedure is an action on a patient that yields observations, palpating an abdomen or listening with a stethoscope fits. A diagnostic procedure, he pointed out, is a kind of examination. The product team agreed the logic holds, since it ends in an observation, and will look into it for the procedure spec. No decision yet.

## The brief for clinicians

Each clinician was asked for a short note, even four or five lines, on what the procedure module should capture in their setting (hospital, palliative care or home care), and why. Prompts included who did it and why, whether it was part of or led to another procedure, follow-up, related observations and reports, status and timing. Getting this right now matters: once a module is built, it is much harder to ask why something is missing.

Two pieces of guidance came with it:

- **One module first.** Aim for a single module that can handle any procedure. A split into sub-modules has to be justified, and ten variants would be unmanageable. The comparison was prescriptions, where the team has been considering a separate form for infusions, with concentration, dilution and flow rate.
- **Useful, not exhaustive.** FHIR allows far more than any setting needs, and every field costs engineering work and clinician time. Clinicians should understand why a CARE module captures what it does before asking for more.

> There is a possibility to create anything. But whether creating a lot of data points, and doing a lot of engineering work, is actually useful is the question.
>
> — OHC's clinical lead

A home-care clinician asked how one module can fit procedures that finish later or happened years ago, since not every field can be mandatory. The answer: status and timing apply to every procedure; what is mandatory comes later. First decide what to capture. The notes came back for discussion at [the next meeting](/blog/clinical-meet-procedure-module-core-fields).

## Writing questions for people and for Filly

The same care applies to CARE's questionnaires, which clinicians build themselves. Every questionnaire item has a description field that nurses rarely needed, so it was often left empty. Filly, OHC's AI scribe, reads it. A description written as if for a layperson gives Filly the context a trained nurse already has: a "catheterisation" question should say it means an indwelling catheter. Descriptions need not list the options, only what belongs in the field. The product team is working on how to structure questions for Filly, and a guideline on writing them is planned.
