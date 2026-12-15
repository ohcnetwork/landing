---
title: The case for symptoms as observations, and recording what is absent
excerpt: Clinicians made the case for recording symptoms as FHIR Observations and worked through how SNOMED CT can hold negative history such as "no swelling".
publishedAt: 2026-11-16
author:
  name: Open Healthcare Network Foundation
categories:
  - title: Clinical Call
    slug: clinical-meet
  - title: Standards
    slug: standards
  - title: CARE
    slug: care
highlights:
  - Negative history needs its own value set, and a rule on SNOMED CT's Clinical finding absent is a start but needs more codes and exclusions.
  - FHIR R5 points to Observation for short-lived symptoms, and to Condition for those tracked long term or standing in for a diagnosis.
  - Some everyday negatives, such as "no fracture", have no SNOMED CT code, so post-coordination and a refuted status were weighed.
decisions:
  - Where no exact product code exists, a "containing product" concept such as magnesium hydroxide-containing product can be used for now.
openQuestions:
  - Will symptoms be stored as an Observation or a Condition once the product team has weighed in?
  - Should symptoms get a value set separate from diagnoses, with CARE's definition documented and published so other systems can read the data?
  - Which clinical findings should the negative history list include, and which exclusion rules should then trim it?
  - Should absences with no SNOMED CT code be post-coordinated with "known absent" or marked refuted, and would a receiving system read either correctly?
  - When can OHC's own terminology server host the new value sets?
cover:
  term: Negative history
  resource: ValueSet
  fields:
    - compose.include.filter
    - compose.exclude
    - compose.include.system
mainImage:
  src: '/blog/covers/clinical-meet-symptoms-observations-negative-findings.svg'
  alt: 'The case for symptoms as observations, and recording what is absent cover illustration'
---

A careful history is full of negatives: no swelling, no bleeding, no fever. On 16 November 2026 the clinical team returned to the question left open [the week before](/blog/clinical-meet-symptoms-versus-conditions), whether CARE should store a symptom as a FHIR Condition or an Observation, then turned to how CARE could record those negatives.

## Why symptoms need their own list

A physician on the clinical team set out the problem. Today signs, symptoms and disorders all sit in one condition domain. Clinicians want symptoms and signs separated, because in history taking they carry a different weight from diagnoses, with a written definition that explains the separation to any doctor using CARE. Carving symptoms out of the condition list with inclusion and exclusion rules had proved very difficult. The product team believes there is a better route and is to report back.

OHC's clinical lead showed why, using fever. A SNOMED CT search for fever returns findings, disorders such as neonatal and chronic forms, and observable entities around body temperature. A symptom list should offer only what is used in history taking. The plan is to draft the list, agree it as a group, then get the product team's approval, since hosting it needs OHC's own terminology server.

An ENT surgeon raised the medico-legal risk. If the symptom field accepts any diagnosis, a pre-existing disease recorded there can turn the case sheet against the doctor, so for now he spells out pre-existing conditions in free text. The clinical lead explained why the definition must also be published. CARE adopted FHIR for interoperability, so if CARE departs from FHIR, any system that later receives its data has to know these entries are symptoms, and which value set they came from.

## What FHIR actually says

One doctor found a table classing symptoms as Observations and diagnoses as Conditions, but it turned out to be older R4 material. Another pointed to FHIR guidance that lists signs, symptoms and even chief complaint under Condition. The R5 Condition page draws the line by time and purpose. Use Observation when a symptom resolves without long-term management or tracking, or when it contributes to establishing a condition. Use Condition when a symptom needs long-term tracking or stands in for a diagnosis not yet made.

The clinical lead argued for Observation. If every reported symptom became a Condition, someone would have to close or refute each one later, across providers who never see each other's records. As he reads FHIR, a cough becomes a Condition only when it is long-standing and its cause is unknown.

> Even when you say it is an observation, it is not really an observation. It is a translation of what the patient says.
>
> — the clinical lead

Asked to choose, the room leaned towards Observation, subject to the product team. That was not the last word. The question was revisited [the following week](/blog/clinical-meet-when-symptoms-become-conditions), when the product team described an approach being considered for symptoms in CARE 3.1. The arguments here are the groundwork for that discussion.

## The trouble with "no"

Negative findings do not exist in the condition list. Take "pain in the right lower leg for three days, no swelling": the "no swelling" needs a separate value set, and the product team showed the one it has built. A FHIR `is-a` rule on the SNOMED CT concept _Clinical finding absent_ (373572006) brought in a few hundred concepts, short of what clinicians need. Adding the whole _Clinical finding_ hierarchy (404684003) made the list far too long, so exclusion rules are needed. Exclusion overrides inclusion, so clinicians must first define exactly what to include.

The choice of list matters in practice. An ENT surgeon found negatives turning up among symptoms, and it emerged that his questionnaire used the general symptom list rather than the negative history value set, which records such entries as "no ...".

A walk-through of SNOMED CT showed why negatives are awkward. _Clinical finding absent_ sits in the _Situation with explicit context_ hierarchy, alongside _Clinical finding present_. The team found that its children mix negative signs, symptoms and history items such as "no history of diabetes", and could not find codes for some everyday negatives such as "no fracture". A doctor on the team cited SNOMED CT guidance on post-coordination: combine a concept such as fracture of bone with a finding context of "known absent". The alternative is to record the finding with a verification status of refuted. The clinical lead found nothing comparable in Epic.

### Mapping the pieces

| Need                               | FHIR R5 / SNOMED CT                                                                            | Where it stands                               |
| ---------------------------------- | ---------------------------------------------------------------------------------------------- | --------------------------------------------- |
| Short-term presenting symptom      | `Observation`                                                                                  | The room's lean; revisited the following week |
| Symptom needing long-term tracking | `Condition`                                                                                    | As FHIR guidance describes                    |
| Negative history list              | `ValueSet.compose.include.filter`, `is-a` 373572006                                            | Built; needs more codes                       |
| Removing unwanted codes            | `ValueSet.compose.exclude`; a code matched by both is left out                                 | Rules to be written                           |
| An absence with no ready-made code | Post-coordinated expression with "known absent", or `Condition.verificationStatus` = `refuted` | Open; questions to SNOMED                     |

## Building the medication catalogue

Where a product such as Milk of Magnesia 170 ml has no exact code, the team accepted a "magnesium hydroxide-containing product" concept for now, with care over combination products. Consumables such as IV cannulas are harder still, with gauge sizes missing and regional naming differing. CARE's product knowledge already offers coded dropdowns for fields such as intended route. The team also clarified that its storage guideline means how the pharmacy stores a product, such as insulin in cold storage, not instructions for the patient.
