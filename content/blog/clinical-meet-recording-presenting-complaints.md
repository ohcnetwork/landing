---
title: Stress-testing how CARE records presenting complaints
excerpt: Clinicians stress-tested how presenting complaints are entered and asked for onset time, laterality, a symptom-only list and search that forgives a typo.
publishedAt: 2026-11-02
author:
  name: Open Healthcare Network Foundation
categories:
  - title: Clinical Call
    slug: clinical-meet
  - title: Standards
    slug: standards
  - title: Product
    slug: product
highlights:
  - Acute cases need an onset time, not just a date, because thrombolysis eligibility and troponin interpretation depend on it.
  - Symptom lists built from a broad SNOMED CT hierarchy offer diabetes and IHD, which are never presenting complaints.
  - Clinicians asked for search that tolerates misspellings, and the product team said it would ask whether fuzzy search can be added.
decisions:
  - Onset time should be optional in symptom entry, but available for acute presentations such as suspected stroke and chest pain.
  - Laterality (left or right) has been added to the list of improvements for structured symptom entry.
openQuestions:
  - Can a structured symptom question carry an enable condition on one specific symptom, or does it need a different set-up?
  - How should presenting complaint lists be curated so diagnoses drop out without falling behind SNOMED CT releases?
  - Should starred items be ordered by how often they are used rather than by when they were starred?
  - Can dropdown search tolerate misspellings, and what limit applies to the number of results shown?
  - Which forms for common presentations and follow-up visits should contributors build and share first?
cover:
  term: Presenting complaint
  resource: Condition
  fields:
    - code · SNOMED CT
    - onset[x]
    - bodySite · SNOMED CT
mainImage:
  src: '/blog/covers/clinical-meet-recording-presenting-complaints.svg'
  alt: 'Stress-testing how CARE records presenting complaints cover illustration'
---

A presenting complaint ought to be the easiest thing in a case sheet to record. On 2 November 2026 the clinical team put that to the test, taking up the presenting complaint section of its draft guide to recording care in the section-by-section format agreed [the week before](/blog/clinical-meet-care-3-1-workspaces-video-consults). The definition had since been revised: a presenting complaint records the patient's primary symptoms that prompted the current consultation, including their onset and duration. The question now was practical. When a doctor actually records one, what gets in the way?

A presenting complaint can go into a free-text note, or into a structured questionnaire question where each symptom is picked from a SNOMED CT-coded list. The hour went on the structured route, where clinicians run into problems.

## Onset date is there, onset time is not

A doctor on the clinical team who has been mapping presenting complaints raised two points. First, she wanted to attach an enable condition to a specific symptom, so that a follow-up question appears only when, say, ischaemic heart disease is picked. Another physician said conditional logic works for him in group questions such as "Do you have diabetes?", so she will rebuild the question to check the set-up.

Second, structured symptom entries record onset date, and clinicians asked for onset time as well. For most complaints doctors ask for duration, and chronic conditions rarely come with a date at all.

> You cannot ask the timing. You cannot even find the date. Nobody remembers when hypertension happens.
>
> — a senior clinician on the call

A physician described a registry convention: when only the year is known, record 1 January of that year.

Acute presentations are different. In suspected stroke, the time symptoms began decides whether thrombolysis is still an option. In chest pain, protocol calls for ruling out a cardiac event even when the pain looks non-cardiac, and how serial troponins are read depends on the time since onset. The clinicians agreed onset time should not be mandatory, but must be available when the situation calls for it.

## Sides, negatives and a list that mixes everything

Many complaints need left, right or both, and the side is not reliably available in the list.

One structured form already has a negative history heading, backed by a value set of absent findings. An ENT surgeon typed "no ear discharge" and found nothing, but the SNOMED CT wording, "ear discharge absent", was there. He asked for the value set so he could reuse it, and warned against mixing history with examination. Discharge the patient reports and discharge you see are not the same entry.

The larger problem is the list itself. The presenting complaint value set is drawn from a broad SNOMED CT hierarchy, so diabetes mellitus, ischaemic heart disease and even renal scar appear as options. As the team understood it, a value set is built by selecting a whole parent concept rather than individual codes. A questionnaire can attach a narrower list to one question, for an ENT form for example, but there was concern that hand-picked lists will not keep up when SNOMED CT changes.

## Search, stars and ready-made forms

Search starts at the third letter, and UK and US spellings such as oedema and edema are both recognised. But "eir" for ear or "phlgm" for phlegm returns nothing, and a fast typist has often reached the fifth or sixth letter before results appear. The ENT surgeon called for a significant improvement. One physician countered that none of the other EMRs he had checked tolerate misspellings either. The product team said it would ask whether fuzzy search can be added to structured questions.

Starring an item brings it to the top of the list, but clinicians reported that starred items appear in the order they were starred, not by how often they are used. A contributor suggested lists that learn each user's or department's habits, and a quicker path for regular follow-up OPD patients with chronic disease. The product team asked contributors to build such forms in CARE and share them. An earache questionnaire, for instance, can carry the usual questions through to medication, so one selection fills most of the record.

## Defining the presenting complaint

Clinically, the presenting complaint is why the patient came today, described as symptoms, with onset and duration. It is not a diagnosis and not past history. CARE currently stores these entries with the FHIR Condition resource. Whether a symptom should be a Condition at all became the subject of [the next meeting](/blog/clinical-meet-symptoms-versus-conditions).

| What clinicians asked for    | FHIR R5 / SNOMED CT                                                                   | Note                                                                                                                                              |
| ---------------------------- | ------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| Onset date, sometimes time   | `Condition.onset[x]` (dateTime, Age, Period, Range or string)                         | A FHIR `dateTime` can be a year, a year and month, a date, or a full date and time, so "about 2023" can be stored as `2023` rather than 1 January |
| Side                         | `Condition.bodySite` (SNOMED CT body structure), or a lateralised SNOMED CT concept   | Not reliably available in CARE's list today                                                                                                       |
| Negative history             | SNOMED CT concepts such as "ear discharge absent"                                     | These sit under _Clinical finding absent_, in the situation hierarchy, not under _Clinical finding_                                               |
| A narrower list per question | `ValueSet.compose`, by rule (for example `is-a` a parent concept) or by listing codes | Rule-based lists pick up new SNOMED CT releases when re-expanded; hand-listed codes need manual upkeep                                            |
