---
title: Workspaces, video consults and why CARE will prompt, not prescribe
excerpt: A preview of CARE 3.1 workspaces and video consultations raised questions on consent and tele-ICU, and the group backed a shared terminology repository and prompts before full decision support.
publishedAt: 2026-10-26
author:
  name: Open Healthcare Network Foundation
categories:
  - title: Clinical Call
    slug: clinical-meet
  - title: Product
    slug: product
  - title: Standards
    slug: standards
highlights:
  - CARE 3.1 workspaces let a facility, a department or a person choose which pages and widgets make up the case sheet.
  - Video consultations open the consultation form beside the call, and each one is logged in that patient's own case sheet.
  - Decision support will start as prompts rather than a full system, which the team thinks may be treated as a medical device.
decisions:
  - Each teleconsultation is recorded against one patient's case sheet, even when one doctor sees several patients in a row.
  - Near-term decision support will take the form of prompts that leave the decision with the clinician, not a full decision support system.
openQuestions:
  - Whether booking or joining a teleconsultation counts as consent is an open question the team is taking to lawyers; consent at registration is only a proposal.
  - Whether full decision support would count as a medical device in India is still an open regulatory question.
  - A single-screen video view and changes for hub-and-spoke tele-ICU rounds are still to be worked out.
  - The terminology repository will go to clinicians for checking before it is published, and clinicians are asked for simulated handwritten case sheets to test the vision model.
  - The clinical lead proposed taking one part of the clinical team's draft guide to each call, with negative history, examination findings and procedure reporting formats flagged as topics still to cover.
cover:
  term: Video consultation
  resource: Encounter
  fields:
    - class
    - virtualService
    - subject
mainImage:
  src: '/blog/covers/clinical-meet-care-3-1-workspaces-video-consults.svg'
  alt: 'Workspaces, video consults and why CARE will prompt, not prescribe cover illustration'
---

Days before the CARE 3.1 beta, OHC's clinical lead used the Clinical Call on 26 October 2026 to explain what the release changes for clinicians. The product team then demoed the two features clinicians will notice first: workspaces and video consultations.

## From standards to usability

CARE 1.0 was mostly about load management. CARE 2.0 brought ICU workflows, used widely through the 10BedICU project. CARE 3.0 was built on standards and now runs across nine states. With standards in the core, the clinical lead said, 3.1 can turn to workflow and usability.

Highlights named for 3.1, due as a beta on 31 October, were an actions module (filling certain answers can add a tag or open the next form automatically), workspaces, video consultation, registries with entry and exit criteria, and a patient profile that spans encounters. The clinical lead expected the procedure and infusion modules from [recent calls](/blog/clinical-meet-infusions-theatre-icu-titration) to come through 3.1 as well.

## Workspaces: the case sheet you choose

A workspace can belong to a person, a department or the facility. Its pages hold widgets such as vitals, diagnosis, symptoms, allergies and observations, arranged in columns of adjustable width. A nurse and a doctor, or an outpatient clinic and a ward, can each see the case sheet differently.

A questionnaire can also be pinned, such as a home care plan, so its latest response appears at every encounter without searching old visits. The pinning demo was held over to a later call.

A clinician from a hospital running CARE HMIS raised a common complaint. Notes from doctors, nurses and physiotherapists arrive in one stream, and doctors want to see only doctors' notes. The product team said a filter on responses is planned for 3.1.

## Video consultations, consent and tele-ICU

In the demo, a teleconsultation appointment shows a join button, and its link can be shared so others can join. Starting the consultation opens the consultation form beside the video. The aim is that Filly captures both sides of the conversation and drafts the form, which the doctor checks and submits after the call. Merging video and form into one screen, and removing a browser audio-permission step, are in progress. Version 1 uses a commercial video engine, chosen for call quality, which can be replaced later.

**Consent.** Does booking a teleconsultation, or joining one, count as consent? The product team was not sure how India's data protection law answers that, and is taking the question to lawyers. The clinical lead suggested building consents into the registration form, and refreshing existing registrations, so consent is not asked at every interaction.

**Tele-ICU.** A clinician working on tele-ICU asked how one remote doctor would cover five patients. Each consultation is logged in that patient's own case sheet, because one shared session would mix up records. The product team was candid that the module was built for one-to-one appointments and second opinions, not hub-and-spoke ICU rounds, and will need changes for that.

## A shared terminology, and prompts before decision support

The product team described large sets of medicines, lab values and procedure definitions built with a partner team. The partner's set has been through its own clinical reviewers. The rest needs clinicians to check it before it is published as open data. CARE's current medicine list still misses many drugs used every day, especially in government settings. A terminology server for these custom values is planned after 3.1. India already has a national body for EHR standards, and the aim is to give it a template it could adopt.

That list also underpins decision support. The team's working assumption, still to be checked, is that a full clinical decision support system could be treated as a medical device in India. The clinical lead also argued that clinicians accept a prompt more readily than a verdict, and a prompt leaves the decision with them. Medication interactions were named as a likely first use, and that needs a complete formulary. A participant noted that state administrators want decision support; others pointed out that the AIIMS system some vendors use covers mainly hypertension and diabetes. The long-term aim is decision support built from structured data collected across CARE instances.

CARE's vision model reads printed documents. Handwritten case sheets are the next test, and each doctor was asked to write one in their own format, since real ones are hard to share.

### Where these sit in FHIR R5

| Idea                                     | FHIR R5                                                                                                               |
| ---------------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| A booked video visit                     | `Appointment`, whose `virtualService` holds the meeting details                                                       |
| The consultation                         | An `Encounter` for one patient, `class` VR (virtual)                                                                  |
| Consent                                  | `Consent`, with a `decision` of permit or deny                                                                        |
| Shared medicine, lab and procedure lists | `CodeSystem` and `ValueSet`, served by a terminology server through operations such as `$expand` and `$validate-code` |

The table shows where these ideas sit in the standard, not how CARE implements them.
