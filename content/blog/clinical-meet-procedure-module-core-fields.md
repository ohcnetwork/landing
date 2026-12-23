---
title: Choosing the core fields for CARE's procedure module
excerpt: Clinicians mapped their procedure wish-lists against the FHIR R5 Procedure resource and settled how to scope the module's first version without losing the rest.
publishedAt: 2026-09-21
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
  - Clinicians asked for theatre slot blocking, anaesthesia as its own record, and images or video in procedure reports.
  - Most requests map onto FHIR R5 Procedure elements; planning and theatre booking belong to ServiceRequest, Slot and Appointment.
  - CARE's first prescription module shed many fields once doctors used it in busy clinics, and the procedure module should learn from that.
decisions:
  - The team will evaluate clinical decision support guidance for diabetes and hypertension from a large public teaching hospital.
  - The procedure scope will be written in full, with the minimum for the first version marked and institution extras left to plug-ins.
  - Every field clinicians request must come with a reason and an example of how it is used.
openQuestions:
  - Should anaesthesia be its own procedure, linked to the surgery through partOf? This was proposed, not decided.
  - The product team wants images and video in procedure reports from the first version; where they are stored is still open.
  - Which of FHIR's eight procedure statuses should CARE keep, and do category and body site belong in the first version?
  - Clinicians are to post prioritised data points with reasons and examples, and the clinical lead will share an earlier requirements document as a template.
  - Is a clinical examination a procedure? The question is still open.
cover:
  term: Procedure
  resource: Procedure
  fields:
    - code · SNOMED CT
    - performer.actor
    - complication
mainImage:
  src: '/blog/covers/clinical-meet-procedure-module-core-fields.svg'
  alt: "Choosing the core fields for CARE's procedure module cover illustration"
---

Clinicians arrived at the Clinical Meet on 21 September 2026 with lists. After [the previous week's call](/blog/clinical-meet-what-counts-as-a-procedure), several had written down what a procedure record should hold, and one, from a clinician who also helps run a large hospital, was long. The question for the evening: how much of that belongs in CARE's core, and what should the first version ship with? Before turning to procedures, the group agreed to evaluate clinical decision support guidance for diabetes and hypertension from a large public teaching hospital.

## Full scope, minimum core

OHC's clinical lead framed the method. CARE is building a core module. The clinical scope should be as complete as possible, with a clearly marked minimum to start with, so engineers see both the whole picture and the first step. Institutions that need more, or less, can adjust it with plug-ins. A long list is not wrong; it reflects one setting, and another institution's list will be shorter.

The cautionary tale was prescriptions. CARE's first prescription module carried many fields that looked essential on paper. Once doctors were prescribing ten medicines in a busy outpatient clinic, many of those fields were dropped.

The product team argued for a common set that works everywhere, from a home visit to a government hospital: what was done, when, how, and the outcome. Operation theatre procedures could be flagged for more detail, and anaesthesia may need its own set of requirements. The clinical lead added that every field should come with a reason and an example, because engineers do not have the clinical context.

### Mapping the lists to FHIR R5

The lists were mapped against the FHIR R5 Procedure resource. Only elements that came up are shown.

| Clinicians asked for                               | FHIR R5 Procedure                                                                                              | Where it stands                                         |
| -------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------- |
| Procedure name                                     | `code` (SNOMED CT procedure codes, example binding)                                                            | Needed                                                  |
| Category: clinical or non-clinical, minor or major | `category` (SNOMED CT, example binding)                                                                        | Whether v1 needs it, and which scheme, is open          |
| Status                                             | `status`, required: preparation, in-progress, not-done, on-hold, stopped, completed, entered-in-error, unknown | Read out on the call; whether to keep all eight is open |
| When it was done                                   | `occurrence[x]`                                                                                                | Needed                                                  |
| Indication                                         | `reason` (a code, or a link to a Condition, Observation, Procedure, DiagnosticReport or DocumentReference)     | Needed                                                  |
| Who did it                                         | `performer`, with `function` and `actor`; the actor can be a CareTeam                                          | Primary performer and care team both raised             |
| Where                                              | `location`                                                                                                     | Debated whether this belongs on the encounter           |
| Body site                                          | `bodySite` (SNOMED CT body structures)                                                                         | Open                                                    |
| Anaesthesia                                        | No dedicated element                                                                                           | Proposed: its own procedure, linked by `partOf`         |
| Devices, blood products                            | `used`, `focalDevice` (both optional)                                                                          | Not every procedure needs a device                      |
| Complications                                      | `complication` (a code or a Condition, repeatable)                                                             | Several per procedure allowed                           |
| Outcome and report                                 | `outcome`; `report` (DiagnosticReport, DocumentReference or Composition)                                       | Images and video wanted                                 |

Planning a procedure sits outside this resource. In FHIR, the request is a ServiceRequest, and theatre booking uses Schedule, Slot and Appointment.

## What clinicians asked for

- **Block the theatre slot.** When a procedure is planned, the time should be blocked on the theatre calendar, so the theatre team and anaesthetist can see it without being told one by one. The person who plans a procedure need not be the one who performs it.
- **Anaesthesia as its own record.** The anaesthetist would record anaesthesia as their own procedure against the surgeon's request.
- **Performer versus team.** In a large hospital, a team such as gastroenterology works under one name, and the primary performer may only be supervising. The product team had assumed care team and location would sit on the encounter, but agreed the point holds when several people perform a procedure.
- **Reports that fit the procedure.** For ear wax removal or diagnostic nasal endoscopy, reports follow a textbook pattern any colleague can read. Operative notes vary too much to structure yet, so a text box is the practical start.
- **Images and video.** One clinician already uploads endoscopic images to the encounter's files before and after surgery. Images let the next clinician check the finding, give anaesthetists a look at a difficult airway, and serve as legal evidence. The product team said media should be in the first version of procedure reports.
- **Imaging before procedures.** For surgical extractions, an X-ray is part of the work-up.

> If I just write something, the next person who sees it would like to see the image. Maybe they will have a different interpretation of the whole thing.
>
> — a clinician who also helps run a large hospital

Two boundary questions got answers. Pain management is not a procedure in itself: pain is a symptom, assessed with a structured history, and giving an analgesic is a medication administration, which FHIR models as MedicationAdministration. And not every procedure needs a device.

Not everyone found the scope easy. A first-time participant called it overwhelming, with dropdowns that differ by department and mandatory fields that do not suit every case. The work continued [on 28 September](/blog/clinical-meet-procedure-module-observation-outcomes).
