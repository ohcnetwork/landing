---
title: Referrals between CARE instances, observation trends and one build for every clinic
excerpt: A referral travelled from one CARE instance to another and back, any observation now opens as a trend over time, and CARE's frontend can be built once and configured per clinic. The call also covered redesigned settings, filters and search, and a patient feedback plugin.
publishedAt: 2026-11-24
author:
  name: Open Healthcare Network Foundation
categories:
  - title: Community Call
    slug: community-call
  - title: CARE
    slug: care
highlights:
  - A referral was sent from one CARE instance to another over the CCN referral network, booked as an appointment there, and answered with a response form that synced back.
  - Clicking an observation in diagnostic reports, plots, the observations page or vitals now opens its history as a chart and a table.
  - CARE's frontend can read its configuration at runtime, so CARE Clinic machines can run one prebuilt bundle instead of building their own.
  - Navigation moved to TanStack Router, so a mistyped link is caught by the type checker instead of breaking at runtime.
demos:
  - title: Referrals between CARE instances
    area: Plugins
    repo: https://github.com/ohcnetwork/care_ccn_fe
  - title: Observation history from any result
    area: Core
    pr: care_fe#17014
  - title: One frontend build, configured at runtime
    area: Platform
    pr: [care_fe#17239, care_fe#17245]
  - title: Encounter filters and one search box
    area: Core
    pr: care_fe#17333
  - title: A date range picker built for filters
    area: Core
    pr: care_fe#17206
  - title: Redesigned token category and print template settings
    area: Core
    pr: [care_fe#17139, care_fe#17285, care_fe#17303, care_fe#17117]
  - title: Printing every prescription in a dispense
    area: Core
    pr: care_fe#16996
  - title: Token cancellation moves to the backend
    area: Core
    pr: care_fe#17132
  - title: TanStack Router replaces the old router
    area: Platform
    pr: [care_fe#17178, care_fe#17186]
  - title: Plugins that load from relative URLs
    area: Platform
    pr: care_fe#17184
  - title: A developer explorer for network transactions
    area: Plugins
    pr: [care_ccn_fe#1, care_ccn_fe#2]
  - title: Patient feedback plugin
    area: Plugins
  - title: The documentation agent learns permissions and narration
    area: Tooling
    pr: [docs#101, docs#104]
mainImage:
  src: "/blog/covers/community-call-network-referrals-runtime-config.svg"
  alt: "Referrals between CARE instances, observation trends and one build for every clinic cover illustration"
---

The Community Call on 24 November 2026 came in the middle of the CARE 3.1 work, and most of what the team showed had already been merged. A referral crossed from one CARE instance to another and came back with an answer. Observations gained a history view wherever they appear. CARE's frontend no longer has to be built on every clinic's machine.

## Core

### Observation history from any result

Every observation in CARE can now show its own history. In a diagnostic report, clicking an observation opens a side sheet with a chart of that observation over time, starting at the latest value, with older values a scroll away. A second tab shows the same history as a table, and a checkbox narrows it to readings from the current encounter.

![Clicking systolic blood pressure on a patient's Observations tab opens its history as a chart of every reading, with a tab that switches to a table](/blog/community-call/community-call-network-referrals-runtime-config/observation-history.mp4 "One click from any reading to its history, as a chart or a table.")

The same view now opens from the Plots tab, where a reading with several components gets one chart per component (blood pressure, for example, shows systolic and diastolic separately), from the cards on the observations page and from the vitals components. It reached CARE with the 3.1 workspace update.

### Encounter filters and one search box

The encounter list used to add a separate pill to the toolbar for every filter. The redesign replaces them with a single control that shows how many filters are active. Clicking it opens a popover that lists the active filters, and each one can be edited from there.

Not everyone was convinced. An engineer noted that most users apply just a status, a care team and a date, and that nurses and doctors may want to see those filters at a glance rather than open the control to find them. The product team answered that showing many filters inline quickly gets cluttered. The designer suggested saved filter groups, such as high-priority encounters in progress, as a way to have both.

Patient search on the same page had separate controls for the search type, the identifier and scanning. The designer folded them into one box: start typing and it searches by name, or pick a field such as phone number or another identifier first. The scan button lives in the same control. The product team pointed out that the patient search page has the same problem, with people typing names into the phone number field. The designer called the combined box an experiment that still needed testing. It was merged two days after the call, together with the new filter toolbar.

![Choosing Last month in the date filter, then typing a name into the combined search box, which offers to filter visits by name or visit ID, or to look up a patient](/blog/community-call/community-call-network-referrals-runtime-config/combined-search.mp4 "Pick a period, then type: the same box filters visits by name or visit ID, or looks up the patient.")

### A date range picker built for filters

Much of a hospital's work is reviewed by date range: today's visits, last week's discharges, a month's lab orders. The new date range picker makes that period quick to set and easy to check. The start and end dates sit above the calendar as fields you can type into, the month and year change with the arrow keys instead of two dropdowns, and the picker shows the span you have chosen, such as "Nov 10 – Nov 20, 2026, 11 days", before you apply it. It is built as a shared component, so any filter in CARE that needs a date range can use the same picker.

![The custom date range picker on the All Encounters list, with start and end date fields above a November calendar, the 10th to the 20th selected, and a summary of 11 days beside the Apply button](/blog/community-call/community-call-network-referrals-runtime-config/date-range-picker.jpg)

The rest of the sprint's design work was restyling: the facility's general settings, the organisation pages and the add-user form, which now groups related fields together.

### Redesigned token category and print template settings

Token categories, which set the prefix on each queue token, are now listed in groups, one per kind of schedule, with their own pagination. The redesign also fixed a bug that let the resource type be changed when editing a category.

![The Token Categories settings page of City General Hospital, with a category each for practitioner, location and healthcare service schedules, and the prefix each category's tokens carry](/blog/community-call/community-call-network-referrals-runtime-config/token-categories.jpg)

Print templates used to live in a sheet inside the facility settings that was hard to use. They now have their own settings page with an entry for each print type, such as invoices, so a template can be adjusted rather than created from scratch. The Files tab was also brought in line with the new category components.

![The Print Templates settings page, with a default template and a Customize button for each billing document: invoice, multi-invoice, charge items and payment receipt](/blog/community-call/community-call-network-referrals-runtime-config/print-templates.jpg)

### Printing every prescription in a dispense

Pharmacists who dispense several prescriptions at once could not print them all together. Now they can, and the print list includes only that patient's prescriptions rather than all the prescriptions associated with the encounter.

### Token cancellation moves to the backend

Until now, cancelling an appointment in the browser also cancelled its queue token. On a weak network, that second request could get lost. CARE's core no longer cancels tokens this way. Deployments that need the behaviour handle it in a backend plugin, as one partner hospital already does.

## Platform

### TanStack Router replaces the old router

CARE's frontend has moved from its old router, raviger, to TanStack Router. The old router was simple, but it did not check routes by type, so a mistyped link only broke at runtime, often in production. Pages are now one file each with file-based routing, while plugins keep code-based routes.

TanStack Router can also prefetch data when someone hovers over a link. The team tried it and turned it off, because ordinary mouse movement fired too many requests at the backend. The same sprint upgraded the frontend's dependencies across major versions and fixed known vulnerabilities ahead of 3.1.

### Plugins that load from relative URLs

Plugins had to be configured with a full URL, origin included. They can now use relative URLs, which matters when CARE and its plugins are served from the same origin: air-gapped or self-hosted setups without internet, or a clinic reachable at more than one address, such as a Tailscale address and care.local.

### One frontend build, configured at runtime

When updates rolled out to CARE Clinic, each clinic's machine had to build the frontend itself, a process that required four to five gigabytes of memory, more than some machines could manage. CARE now loads a small runtime settings file before the app starts. The file is empty in core, and a deployment can replace it, for example through its Nginx configuration.

So the frontend can be built once, published, and reused by every clinic, each overriding only its own settings. The prebuilt bundles are now published to GitHub Container Registry.

## Plugins and apps

### Referrals between CARE instances

CARE 3.1 has a proper referral model, and the CCN referral plugin now builds on it. Until this sprint, network referrals were built on resource requests. A backend engineer has moved them onto the referral model, splitting the work between a [frontend plugin](https://github.com/ohcnetwork/care_ccn_fe) and a backend plugin. Between instances, referrals travel over the CCN network, which is built on the open Beckn protocol.

The demo used two separate CARE instances. From an encounter on the first, the engineer started a referral and searched the network for providers. The second instance's facility showed up, because it publishes itself to the network along with the services it accepts referrals for. Each of those services has a request form and a response form, set up in the facility's settings. Choosing the lab referral service pulled in its request form, which asked whether the case was an emergency and requested details about past conditions. The engineer filled it in, attached a document and sent the referral.

On the second instance, the referral appeared with the time it was created and the attached file. From there, staff can start a consultation or book an appointment. The engineer booked an appointment, then filled in the response form once the visit was done. After the referral was marked complete, its response and updated status appeared on the first instance after a refresh.

Structured clinical records do not travel with the referral yet. Network transactions are capped at 1 MB, and sending patient data through the network is currently restricted.

### A developer explorer for network transactions

Network referrals are asynchronous: each step sends a request and gets an acknowledgement, and the answer arrives later. To make that debuggable, the plugin's admin dashboard now lists network transactions, and a developer explorer, modelled on the one in CARE's ABDM plugin, opens each of them.

Transactions used to be tracked in Redis. They now live in proper transaction and message models. One referral has a single transaction ID and several messages under it: discovering providers, discovering the facility, choosing the referral service and starting the referral. For each message, the explorer shows the acknowledgement and the request and response payloads, and it filters by logs and errors.

### Patient feedback plugin

A new backend plugin collects feedback from patients, with separate forms for outpatient and inpatient departments. Patients can scan a QR code, type in their hospital ID, or continue as a guest and stay anonymous. The questions are configurable. The demo form had ten rating questions and four open ones. After submitting, the patient gets a reference number to quote in any follow-up, and the responses are stored so the hospital can act on them.

## Tooling

### The documentation agent learns permissions and narration

Ezhuthachan, the agent that writes CARE's user documentation, is now packaged as a skill file. After feedback from the team, it works out which permissions a page needs before it documents the page. It also generates walkthrough videos, and the team had just started giving them voice narration.
