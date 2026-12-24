---
title: An ABDM plugin, encounter workspaces and a new sign-in page
excerpt: A CARE plugin now covers all four ABDM milestones, and a facility can lay out its own encounter screens with workspaces. The designer also showed a new sign-in page, a quicker way to add medicines and a service request design for phones.
publishedAt: 2026-10-13
author:
  name: Open Healthcare Network Foundation
categories:
  - title: Community Call
    slug: community-call
  - title: CARE
    slug: care
highlights:
  - A CARE plugin now covers all four ABDM milestones, from finding a patient's ABHA to registering practitioners and facilities, with developer tools that show every request and callback.
  - A facility can design how an encounter looks, choosing its pages, the columns on each page and the widgets in each column.
  - The sign-in page was redesigned, and the new page was merged into CARE 3.1 on 1 November with room for a deployment's own logo.
  - The designer showed a keyboard-first way to add medicines from one searchable list, and a service request page for phones that reached CARE at the end of November.
demos:
  - title: ABDM milestones 1 to 4
    area: Plugins
    repo: https://github.com/ohcnetwork/care-abdm
  - title: Encounter workspaces a facility can design
    area: Core
    pr: [care_fe#16914, care_fe#17014, care#3817]
  - title: A redesigned sign-in page
    area: Core
    pr: care_fe#17052
  - title: A quicker way to add medicines
    area: Core
    pr: care_fe#17572 (open)
  - title: Service requests on a phone
    area: Core
    pr: care_fe#17313
  - title: Filtering observations by status
    area: Core
    pr: care#3779
  - title: Local plugins found by any manifest file
    area: Platform
    pr: care_fe#16684
mainImage:
  src: "/blog/covers/community-call-abdm-encounter-workspaces.svg"
  alt: "An ABDM plugin, encounter workspaces and a new sign-in page cover illustration"
---

The Community Call on 13 October 2026 was brief, and much of it focused on design. The designer showed a new sign-in page, a quicker way to add medicines and a service request design for phones. An engineer walked through a plugin that connects CARE to India's national digital health mission, and the product team showed encounter workspaces that each facility can lay out for itself.

## Core

### Encounter workspaces a facility can design

Every department reads an encounter differently. Workspaces let a facility decide what its staff see when they open an encounter, without any code.

Workspaces live in the facility's settings. A workspace can keep CARE's standard encounter pages as they are and add custom pages of its own. For each custom page, an administrator picks a layout of one to four columns and adds widgets to each column, such as the encounter's service requests. Staff can then switch between the workspaces available to them from the encounter itself.

The product team had already used it at four facilities, each of which wanted a different encounter layout and had its own workspace. They called it a first version: the set of widgets needs to grow and improve, and they asked the team to try it and send suggestions. They also raised the idea of a similar workspace for a patient's clinical history, so that a doctor can lay out the whole history the way they want to read it.

Both have since landed. At the start of November the workspace editor was redesigned around layout presets and a preview with sample content, and a new workspace can start from a template such as an outpatient visit or ward rounds. New widgets such as latest vitals and outstanding orders were added, and the same workspace now configures the clinical history pages as well.

![Creating a workspace called Ward rounds from the ward rounds template, trying the two-column layout, going back to main and side, looking through the sample sections and saving](/blog/community-call/community-call-abdm-encounter-workspaces/encounter-workspace.mp4 "Start from a template, pick a layout, check the preview and save.")

### A redesigned sign-in page

The sign-in page is the first screen everyone sees, and the designer gave it a new look, built as a block in [CareUI](https://careui.ohc.network), the design library for CARE. The choice between staff and patient sign-in moved from the bottom of the page to the top. When the pointer rests on the page, the Care cross is drawn in pixels around it.

Many deployments replace the Care logo with their own, so the team talked through where Care itself should still appear. A dark version was also asked for, and the design gained dark-mode logos the following week.

The new page was merged into CARE 3.1 on 1 November. A deployment's logo now takes the place of the Care logotype at the top, Care stays credited in the footer beside the Open Healthcare Network logo, and the two-factor and password reset pages share the same layout.

![CARE's sign-in page, with Staff sign-in and Patient sign-in tabs above the form, the Care cross drawn in pixels where the pointer rests, and the Open Healthcare Network and Care logos in the footer](/blog/community-call/community-call-abdm-encounter-workspaces/sign-in.jpg)

### A quicker way to add medicines

Prescribing several medicines should not take several trips through a form. As a follow-up to the [medication request template shown at the previous call](/blog/community-call-medication-template-result-entry), the designer showed a list for adding medicines that works from the keyboard. The arrow keys move between rows, the focused row is highlighted, and several rows can be selected at once. Each entry can be changed or removed from the list itself, and the requester is set once for all the entries.

Search changes too. The design has a single search across all medicine lists, with a filter to narrow the results to one list, such as the formulary or the general catalogue. Typing a slash filters by type and then by category, and backspace steps back out of a category. The same filters sit behind a filter button for those who prefer not to type. The designer pointed out that the current form asks users to select the product, type and category before they can choose the medicine. The aim is to start typing the medicine's name straight away.

The design was built as a template in CareUI. A pull request that rebuilds CARE's medication request form to match it was opened in December and is still under review.

### Service requests on a phone

Lab and ward staff often collect samples and enter results away from a desk. The designer showed a redesigned service request interface for both screens. On a desktop, results are entered in a compact layout instead of a full-width row of fields for each result. On a phone, the request is split into its parts, such as charge items, specimen collection and result entry, and tapping one opens only that part. The person holding the phone can see what to do next.

The designer also proposed changes to specimen collection: generating and showing the specimen's QR code as soon as Collect now is pressed, scanning an existing QR code to link a pre-printed label, displaying the minimum and maximum sample quantities, asking for fasting status from a list and the hours of fasting only when applicable, and showing a timeline of the specimen's progress.

The service request page was rebuilt in this direction at the end of November. It now has compact specimen, result and review cards, a details column that stays in view on wide screens, and Request, Specimen, Results and Review tabs on phones. Specimens for several requests can be collected in one go, with scanned IDs and printed QR labels.

![A complete blood count request on a phone, with Request, Specimen, Results and Review tabs, and the Results tab with haemoglobin, haematocrit, erythrocyte and platelet values in compact fields](/blog/community-call/community-call-abdm-encounter-workspaces/service-request-phone.jpg "The rebuilt service request page on a phone, with a tab for each part of the request.")

### Filtering observations by status

An observation can be marked as entered in error or as partial. A component being built for the Diagnostic Report tab was showing those alongside final results. CARE's observation API can now filter by several statuses at once, and the observation history that opens from a diagnostic report uses it to retrieve only final and amended results. A clinician reading a result's history no longer sees entries that were marked as errors.

## Platform

### Local plugins found by any manifest file

While developing a plugin, a developer can clone it into CARE's frontend and run it with CARE's own development server, with live reloading, instead of building and serving the plugin separately. The server finds such plugins by their manifest file, but it only looked for a manifest written as a `.tsx` file, so a plugin with a `.ts` manifest was quietly skipped. It now accepts a manifest with any TypeScript or JavaScript extension.

## Plugins and apps

### ABDM milestones 1 to 4

The Ayushman Bharat Digital Mission (ABDM) is India's national digital health programme. It lets a patient's records move between hospitals and clinics with the patient's consent, and a system connects to it in stages called milestones. An engineer has built an [ABDM plugin for CARE](https://github.com/ohcnetwork/care-abdm) that covers all four.

The plugin was built by AI agents working only from the published ABDM documentation and the agent skills that come with it, without being told how to do things. The aim was to find out where the documentation falls short, and every gap the agents ran into was written down.

- **Milestone 1** is identity. Staff can find a patient's ABHA, their health account, from an ABHA number, an ABHA address, an Aadhaar number or a mobile number.
- **Milestone 2** links a visit's records to the patient's ABHA so they can be shared. An encounter gets an ABDM records section that lists the records of that visit, and a medication or other record added in CARE is prepared for sharing through ABDM as well.
- **Milestone 3** asks for records held elsewhere. The doctor chooses the purpose, the types of record and how far back to look, and raises a request, which the patient has to consent to.
- **Milestone 4** covers the registries. A doctor, pharmacist or facility administrator can link their Healthcare Professional Registry ID to their CARE user. When a facility is added, CARE asks whether it is already in the facility registry and can pull its details from there, create it in both CARE and the registry, or create it in CARE only.

The plugin also comes with developer tools. Anyone running it locally can see every request, callback and log line, and follow how each exchange works, which makes problems much easier to track down.
