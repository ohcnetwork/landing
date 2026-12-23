---
title: Building CARE's procedure module around observation outcomes
excerpt: Clinicians worked out how one procedure module can serve a catheterisation and a knee replacement alike, by keeping the core lean and letting each procedure define its own observations.
publishedAt: 2026-09-28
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
  - 'The procedure module will be a lean common template, with the detail held in observation forms defined for each procedure.'
  - "One doctor's proposal became the working classification: clinical or non-clinical, then major or minor, or by department."
  - 'The core fields are type, place, performer, time and reason, plus the observation outcome and links to related service requests.'
decisions:
  - 'A split into clinical and non-clinical procedures, with clinical ones graded major or minor and non-clinical ones grouped by department, was adopted as the working classification for procedure type.'
  - 'The procedure module will be a minimum common template whose detail comes from observation definitions created per procedure, not predefined in the module.'
  - 'Clinical input on the procedure module closes in one week, and the module will be finalised on the suggestions received by then.'
openQuestions:
  - 'Clinicians who promised lists of procedures to add or remove are to post them in the shared document this week.'
  - 'The clinical lead will circulate a consolidated procedure document next week for final suggestions.'
  - 'Should imaging and its impression, such as X-rays, be recorded with the procedure beyond dental procedures?'
  - 'A shared repository of procedure observation forms, such as one for total knee replacement, is a goal for later.'
cover:
  term: Procedure
  resource: Procedure
  fields:
    - category
    - code · SNOMED CT
    - performer.actor
mainImage:
  src: '/blog/covers/clinical-meet-procedure-module-observation-outcomes.svg'
  alt: "Building CARE's procedure module around observation outcomes cover illustration"
---

A catheterisation, a dental procedure and a knee replacement each need very different details recorded. When the Clinical Meet returned to the procedure module on 28 September 2026, the question had moved on from which procedures to list to what the module itself should hold. How can one module serve them all without engineering building something that has to be redone?

## Say what to cut before engineering builds

OHC's clinical lead restated the ask from [the previous meeting](/blog/clinical-meet-procedure-module-core-fields): each clinician and partner was to bring a list of procedures to add to, or remove from, the draft. A few had added suggestions to the shared working document; several promised lists had not come in.

Once engineering builds the module, he said, it is too late to ask for changes or for more. Input has to come before the build.

Two threads from earlier calls came back:

- **How to classify procedures.** Relaying one clinician's written answer, a doctor proposed a two-level split. Since even cleaning a room can count as a procedure, first divide procedures into clinical and non-clinical. Clinical procedures then split into major and minor (the earlier question had been whether to grade them by the anaesthesia required); non-clinical ones split by department, such as biomedical or housekeeping. The clinical lead later used this as the "type" of procedure when listing the module's fields.
- **Imaging alongside procedures.** One clinician asked again whether imaging and its impression, such as X-rays, should be recorded with a procedure. For dental procedures she would include it; for other specialties she was unsure. This stayed open.

## One template, observations defined per procedure

A clinician pointed out that every procedure produces its own observations. A catheterisation needs the catheter size and several other details; other procedures ask entirely different sub-questions. Should the requirements list all of these?

A doctor answered with orthopaedics. Open reduction, closed reduction and arthroscopic procedures each vary, and so does every department.

> It will be too huge to create a single module which fits everything. A common template from which you customise is practically possible.
>
> — a doctor on the call

The clinical lead tied the two together. Just as a service request in CARE, such as a lab test, produces observations as its outcome, every procedure should produce an observation outcome. The module need not predefine that observation for each procedure; it needs a way to create observation definitions, which departments can write for their own procedures. Like the forms clinicians already fill during a visit, the module would open that procedure's form once it is recorded, and the answers would be saved as observations. Such forms could later sit in a shared repository, for example one for total knee replacement.

He listed the minimum the module itself should hold: the type of procedure; where it happened, who did it and when; the reason; the observations that come out of it; and links to service requests, whether one is needed before the procedure (for billing, say) or follows it, such as a biopsy or other sample sent to the lab. Reports sat outside that core: what a procedure report contains can be defined on its own, and the report can be kept in the procedure module, but it is not one of the procedure's own fields.

This is the shape the product team carried into the version 1 specification it presented, documented but not yet built, at [a later meeting](/blog/clinical-meet-infusions-theatre-icu-titration).

### Defining a procedure in FHIR

Clinically, a procedure is an action performed on or for a patient, from inserting a catheter to replacing a joint. FHIR R5 models it with the **Procedure** resource, whose subject can also be a location or a device. That fits non-clinical procedures such as cleaning a room or maintaining equipment.

| What the meeting asked for                      | FHIR R5                                                                      | Notes                                                                                                       |
| ----------------------------------------------- | ---------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| Type (clinical or non-clinical, major or minor) | `Procedure.category`; the procedure itself in `Procedure.code`               | `category` has only an example binding, so CARE can use its own classification; `code` is usually SNOMED CT |
| Who, where, when                                | `Procedure.performer.actor`, `Procedure.location`, `Procedure.occurrence[x]` | `occurrence[x]` can be a date-time or a period                                                              |
| Why                                             | `Procedure.reason`                                                           | A code, or a reference to a Condition or Observation                                                        |
| Request that led to it                          | `Procedure.basedOn`                                                          | Points to a ServiceRequest                                                                                  |
| Observation outcome                             | Observation with `Observation.partOf` pointing to the Procedure              | Each observation's shape can be set by an ObservationDefinition                                             |
| Report                                          | `Procedure.report`                                                           | A DiagnosticReport, DocumentReference or Composition                                                        |

`Procedure.outcome` is a single coded result, such as whether the procedure succeeded; the detailed findings belong in Observations. The "value set" of questions mentioned in the call is, in FHIR terms, closer to a Questionnaire whose answers are saved as Observations; a FHIR ValueSet is a set of allowed codes.
