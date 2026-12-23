---
title: Designing the case sheet, from ward rounds to the labour room
excerpt: Clinicians saw how to build a CARE 3.1 workspace for outpatient visits and ward rounds, and asked for partographs, anatomical diagrams and a timeline of medicine doses.
publishedAt: 2026-12-21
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
  - A workspace is a case sheet a clinical team designs for one kind of patient in one setting, without engineering work.
  - Each section can be set to show only what matters, such as the last two nursing assessments or a list of unfinished forms.
  - Clinicians put a partograph for the labour room at the top of their list, along with diagrams for obstetrics and ENT.
  - Draft radiology and pathology reports prepared by AI models were shown as a preview, each one for a specialist to review.
decisions:
  - Clinicians will send ideas for widgets, clinical scores and department workflows through the support portal, with the reason for each, so they can be tracked.
  - Workspaces should be tested on a staging copy before they move to a live hospital.
openQuestions:
  - Which clinical scores should come first? Body mass index, early warning scores and the Glasgow Coma Scale were named.
  - How should a medicine's dose changes be shown over months, and should a second medicine from the same class be flagged?
  - What exactly do obstetrics departments need drawn or charted? eGov clinicians are collecting their requirements.
cover:
  term: Partograph
  resource: Observation
  fields:
    - code
    - value[x]
    - effective[x]
mainImage:
  src: '/blog/covers/clinical-meet-designing-the-case-sheet.svg'
  alt: 'Designing the case sheet, from ward rounds to the labour room cover illustration'
---

A doctor in a busy outpatient clinic and a doctor on a ward round need different things from the same patient's record. On 21 December 2026 the Clinical Call looked at how each can have their own case sheet in CARE 3.1, and then at what clinicians want on it.

## A case sheet for one kind of patient

OHC's clinical lead defined a workspace simply: a case sheet you create for a kind of patient, in a kind of setting, at a point in time. The same patient may need one view in intensive care and another on the ward.

Until now, the focus has been on entering structured data. Workspaces are about reading it: how a clinician reviews a patient and gets the clinical context quickly. They need no engineering, so the core clinical team will have to define the first few examples for others to adopt.

## Building one for the outpatient clinic

The product team opened a workspace it had made for outpatient consultations. Vitals come first, then allergies, diagnoses, symptoms, current medicines and recent orders, with favourite forms, draft forms and detected issues at the side.

Building it takes a few choices:

- **Layout.** One column, two columns, or a main column with a side column. Ready-made templates cover a standard encounter, ward rounds and an outpatient visit.
- **What each section shows.** Vitals carry normal and critical ranges, so readings outside them stand out.
- **When it shows.** A section can appear always, only while the encounter is active, only after it closes, or only when it has something to show. The draft forms list, for example, disappears once every form is submitted.
- **Who sees it.** A workspace can belong to a person, a department or the whole facility.

A second workspace, for ward rounds, puts an observation chart near the top. Blood pressure, pulse, temperature, respiratory rate and SpO2 are plotted against their ranges, and the same readings can be viewed as a table.

An eGov clinician asked how form responses fit in, since inpatients collect many of them. The section can be limited to one form, to the latest one or two responses, or to a role such as doctors or nurses, and it can include earlier encounters. A clinician on the call gave the use: to learn a patient's condition at admission, show only the nurses' record.

Another asked how a finished design reaches a live hospital. The product lead's advice was to test it on a staging copy first and move it to production once it is final.

## What clinicians want to see on it

The product lead asked three questions: which widgets are missing, which clinical scores should be easy to add, and what is being overlooked.

**The partograph** came first. An eGov clinician called it essential in the labour room. Today its readings, including cervical dilation, are captured in a form based on the National Health Mission's standard. Those readings can be used to draw the graph.

**Diagrams** came next. ENT doctors in Manipur had asked to mark findings directly on a drawing instead of describing them, and obstetrics teams want the same. The clinical team is also working towards a lung diagram for pulmonology, following the dental chart. As one clinician put it, a marked diagram is easy for the next doctor to read when a patient is referred or seeks a second opinion.

**Growth charts** for children, based on the WHO standards, have been built, the product lead said. They plot measures such as height and head circumference against age.

**A medication timeline** was a participant's idea for chronic illness. If telmisartan starts at 20 mg on 10 November and rises to 40 mg on 10 December, the record should show that at a glance. The same participant asked for a flag when a second medicine from the same class is added.

### Defining: what a partograph is made of

| On paper                               | FHIR R5                                                                   |
| -------------------------------------- | ------------------------------------------------------------------------- |
| One reading, such as cervical dilation | An `Observation`: `code` for what was measured, `value[x]` for the result |
| The time it was taken                  | `effective[x]`, which places the reading on the graph                     |
| The labour it belongs to               | The `Encounter` that every reading refers to                              |

The table shows how the readings map to the standard, not how CARE will build the chart. The point holds for any trend: once readings are stored as timed observations, a graph is a way of viewing them, not another form to fill.

## A preview: drafting radiology and pathology reports

The product lead also played two short videos of recent work. In one, three AI models that run locally read a chest CT, mark a possible lung nodule, estimate its volume and draft the findings. In the other, models outline and count cell nuclei in a public tissue sample. In both, the user checks the original image, edits the text and saves a draft. Each ends as a preliminary report for a radiologist or pathologist to review. They were shown to give a sense of what can now be built, and to prompt ideas.

## From the field

A clinician had visited Sree Sudheendra Medical Mission Hospital that day. Its doctors already capture as much as they can in structured form. Once the hospital moves to 3.1, the clinician expects workspaces to give its doctors a clearer view of past and negative history.

Members of the product team had been there the week before and found users happy with CARE. Most of the feedback was about filtering responses by who wrote them, which comes with 3.1.

A basic workspace will be available to everyone, and the clinical team is working on versions for each department, so every team has a starting point to adapt. The request to clinicians was to try workspaces, and to write down what they need and why.
