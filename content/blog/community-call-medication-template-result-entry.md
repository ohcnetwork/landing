---
title: A medication request template and a redesigned result entry
excerpt: The designer showed a CareUI template for medication requests, in which each new medicine takes the cursor straight to its dose, and a redesigned screen for entering the results of a service request. The call closed with a recap of IndiaFOSS 2026, where the team ran a stall showing CARE over two days.
publishedAt: 2026-09-29
author:
  name: Open Healthcare Network Foundation
categories:
  - title: Community Call
    slug: community-call
  - title: CARE
    slug: care
highlights:
  - In the new CareUI medication request template, adding a medicine creates a row and puts the cursor straight into its dose.
  - The requester and a note can be set once for the whole medication request, instead of for each medicine.
  - The screen for entering the results of a service request was redesigned, and the new design reached CARE in October.
  - The team exhibited CARE at a stall over two days at IndiaFOSS 2026.
demos:
  - title: A medication request template in CareUI
    area: Core
    pr: care_fe#17572 (open)
    repo: https://github.com/ohcnetwork/careui
  - title: A redesigned result entry for service requests
    area: Core
    pr: [care_fe#16891, care_fe#16455]
mainImage:
  src: "/blog/covers/community-call-medication-template-result-entry.svg"
  alt: "A medication request template and a redesigned result entry cover illustration"
---

At the Community Call on 29 September 2026, the designer showed a new template for medication requests and a redesigned screen for entering test results. The call closed with a recap of the team's weekend at [IndiaFOSS 2026](/blog/care-at-indiafoss-2026), where they ran a stall exhibiting CARE.

## Core

### A medication request template in CareUI

Prescribing in CARE involves filling in a medication request with each medicine's dose, schedule, duration and instructions. The designer has added a template for this form to [CareUI](https://careui.ohc.network), CARE's component library, as a working reference for how the form should behave.

In the template, the medicines form a numbered table. Adding a medicine creates a new row, highlights the whole row and puts the cursor straight into the dose, so the prescriber can start typing at once. A button beside the dose adds a second dose line to the same medicine, for example, when prescribing a tapering course. Clicking a medicine makes its row the active one again.

![In the CareUI medication request template, typing aml finds amlodipine; choosing it adds a highlighted fifth row with the cursor in the dose, and the next field is the frequency](/blog/community-call/community-call-medication-template-result-entry/medication-template.mp4 "Search, choose, and type the dose straight away.")

Each medicine can carry a note, typed into a box under its row. When the prescriber moves to another row, the note turns into a line of plain text. Instructions such as "after food" behave the same way: the active row lists all of them, and the other rows show the first one and a count of the rest. A long prescription stays readable, while the row being edited shows everything.

Some details apply to the whole request rather than to each medicine. The requester and a note are set once for the whole request, so they do not have to be entered separately for each medicine. Less common options, such as the route, were planned for a separate section, which had not yet been built.

Since the call, the template has gained a layout for phones and fuller support for tapering doses, and a pull request that rebuilds CARE's medication request form to match it is open.

### A redesigned result entry for service requests

When a lab or imaging test is ordered in CARE, it becomes a service request, and its results are entered against it as a diagnostic report. The designer walked through a new design for that result entry, with fields for each observation and result and a button for adding further results. It tidies up changes another team member had already made to the service request page. The mobile view was still to come.

Lab and imaging staff record their findings on this screen, and the requesting doctor reads the report it produces, so a clearer layout helps both.

Engineers later implemented the design in CARE. It was merged in October, together with support for several diagnostic reports in one service request, and [shown at the Community Call on 27 October](/blog/community-call-diagnostic-reports-faster-appointments).

![The result entry for a complete blood count, with compact fields for haemoglobin, haematocrit, erythrocytes and platelets, an Add observation button and a conclusion box](/blog/community-call/community-call-medication-template-result-entry/result-entry.jpg "The result entry as it was built in CARE.")

The designer also reported work on the Questionnaire Builder page and on the charts that show an observation's history. After discussing the charts with an engineer, the designer went through several versions so that the graph fits the space it is given. On a narrow screen the labels along the time axis had to be adapted, and the mobile view for the charts was still to be done.
