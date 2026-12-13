---
title: What theatre and ICU taught us about recording infusions
excerpt: An anaesthesiologist walked the group through mixed syringes and minute-by-minute titration, giving CARE's planned infusion module its hardest requirements.
publishedAt: 2026-10-12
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
  - A ventilated patient's fentanyl and midazolam share one 50 ml syringe, and the new infusion module needs to record that mixture as one item.
  - In theatre, noradrenaline can move through about five rates in ten minutes, and each change needs to be recorded with its time.
  - The group asked whether conditions could sit at patient level, so a diagnosis such as diabetes carries across visits.
decisions:
  - Procedure v1 stands as documented and will be extended from field feedback.
  - Continuous infusions and inhaled agents remain a separate module and a new build rather than changes to the medication request form.
  - The infusion spec will have two parts, request and administration, and administration must record each rate change with its time.
openQuestions:
  - Anaesthesiologists and intensivists are to share example prescriptions, adjustment sequences and edge cases, such as adding a drug to a running infusion.
  - How should CARE handle infusions that are prescribed and given in one go and written up afterwards?
  - Should chemotherapy, radiology and nuclear medicine, which also dilute and infuse, be consulted before the spec is final?
  - Which resolved conditions, such as past TB or a previous CABG, should stay visible across encounters, and who decides?
  - A diagnosis and conditions spec is to be circulated for a fuller discussion the following Monday.
cover:
  term: Continuous infusion
  resource: MedicationAdministration
  fields:
    - dosage.rate[x] · UCUM
    - dosage.route
    - status
mainImage:
  src: '/blog/covers/clinical-meet-infusions-theatre-icu-titration.svg'
  alt: 'What theatre and ICU taught us about recording infusions cover illustration'
---

CARE can prescribe a tablet three times a day for five days. The question for the Clinical Meet on 12 October 2026 was how it should record a syringe holding two drugs, diluted to 50 ml, running at a rate that changes every few minutes. The week before, the group had set the direction that continuous infusions need a module of their own and asked for input from anaesthesiologists. This week an anaesthesiologist and intensivist, joining for the first time, provided it.

## Procedure v1 is written down

The product team first showed the finished procedure spec, which has gone to engineering. The build has not started.

In v1, a procedure begins as a request, much like CARE's existing service requests. It has a SNOMED CT procedure code, a status (in progress, on hold, stopped, completed), a priority, the requesting clinician, the care team, a reason and a body site. Staff then record observations, outcome, complications and follow-up, plus the medicines and consumables used, drawn from inventory. Everything can be combined into one printable report. The team called this the minimum, to be extended from field feedback.

## What theatre and ICU told us

Today a clinician enters morphine and normal saline as two separate products, and how to run the mixture is passed to the nurse in person. The infusion module is meant to bring both into the record.

The anaesthesiologist described a real prescription. For a ventilated patient, fentanyl and midazolam go into one 50 ml syringe: typically 500 micrograms of fentanyl, with 20, 30 or 40 mg of midazolam depending on blood pressure, heart rate and the situation. Dexmedetomidine may go into 100, 250 or 500 ml of saline, depending on whether the patient also needs fluid. Doses are calculated in micrograms or milligrams per kg, per minute or per hour depending on the drug, then converted through the dilution into the ml per hour the pump runs at.

Then came the case that changed the conversation. In surgery with sudden blood loss, noradrenaline might start at about 10 ml per hour. When the surgeon clamps the artery and pressure recovers, it drops to 4 within two or three minutes, and can pass through around five rates in ten minutes. Each step is written on paper today. The product team said earlier infusion discussions had not surfaced this scenario.

> These are all highly critical drugs, and not documenting this is highly negligent.
>
> — an anaesthesiologist and intensivist

OHC's clinical lead noted that at the table, prescribing and giving happen "in a single breath" and most of it is written up afterwards. Another clinician suggested gathering needs from chemotherapy, radiology and nuclear medicine as well. The anaesthesiologist's view was that ICU, emergency and theatre are the most dynamic settings, so a design that works there should carry over.

### Defining MAC and units

Volatile anaesthetics are not dosed in mg per kg. They are titrated by **minimum alveolar concentration (MAC)**, the alveolar concentration at which half of patients do not move in response to a surgical incision. The infusion module must therefore hold more than one kind of dose measure.

Measurements should use **UCUM**, the Unified Code for Units of Measure, which gives each unit one unambiguous code (`mL/h`, `ug/kg/min`, `mg/dL`), so values recorded in different places mean the same thing.

## Rethinking the case sheet

The second half asked how each part of the basic case sheet lands in CARE today.

- **Symptoms are stored as conditions.** Symptom and diagnosis both sit on FHIR Condition underneath, which is why their dropdowns look alike. The group wants CARE to be able to show that a runny nose and fever belong together while knee pain from a fall does not.
- **History, examination and plan** go mainly through questionnaires, whose answers become coded observations when the questions carry codes. Repeated readings, such as vitals every 30 minutes through dialysis, would sit in the procedure module's observations or a repeatable questionnaire.
- **Diagnoses that carry across visits.** The group asked whether conditions such as diabetes could sit at patient level, so they are entered once and carry across visits. That raises harder questions about which resolved problems stay visible and what belongs in a discharge summary rather than the full timeline.

For family history, the meeting looked ahead to a structured module that records relatives and the diagnoses they had, rather than free-text answers. It is not an immediate priority.

### How these map to FHIR R5

| Concept             | FHIR R5                                                                                                                                                                    |
| ------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Procedure order     | `ServiceRequest`, with `priority` of routine, urgent, asap or stat                                                                                                         |
| Procedure performed | `Procedure`, linked to its order by `basedOn`, with `outcome`, `complication`, `followUp` and `used`. Observations taken during it point back through `Observation.partOf` |
| Infusion given      | `MedicationAdministration`, with `dosage.rate[x]` for the rate, and `isSubPotent` plus `subPotentReason` when the full dose is not given                                   |
| Diagnosis           | `Condition`, with `category` of `encounter-diagnosis` or `problem-list-item`, and `clinicalStatus` such as active or resolved                                              |
| Family history      | `FamilyMemberHistory`, which holds each relative's relationship to the patient and their conditions                                                                        |

The table is a reference for the specs ahead, not CARE's final design.
