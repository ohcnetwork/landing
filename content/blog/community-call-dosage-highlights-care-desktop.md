---
title: Highlighted dosages, CARE Desktop and agents that turn tickets into pull requests
excerpt: Doses other than one now stand out on CARE's medication screens, and CARE Desktop ran the whole of CARE offline on one computer. The call also covered load tests that follow patients through a hospital, and two agent workflows that turn a ticket or a task into a reviewed pull request.
publishedAt: 2026-07-21
author:
  name: Open Healthcare Network Foundation
categories:
  - title: Community Call
    slug: community-call
  - title: CARE
    slug: care
highlights:
  - Any dose that is not exactly one unit, or that is given as a range, is now highlighted on CARE's medication screens, so a nurse does not read two tablets as one.
  - CARE Desktop installed the whole CARE stack on one computer, with backups and restore, and served it offline to phones and laptops on the same network at care.local.
  - Load tests now walk patients through reception, consultation and the laboratory, from booking an appointment to a paid invoice, for ten patients at once.
  - Two agent workflows turn a Jira ticket or a typed task into a pull request that has been reviewed and tested, with a person approving the plan or asking for changes.
demos:
  - title: Dosages that stand out
    area: Core
    pr: care_fe#16562
  - title: CARE Desktop runs CARE offline on one computer
    area: Platform
    repo: https://github.com/ohcnetwork/care_clinic
  - title: Load tests of whole patient journeys
    area: Tooling
    pr: care-load-test#1 (open)
  - title: From a Jira ticket to a pull request
    area: Tooling
  - title: An agent loop driven from the command line
    area: Tooling
  - title: Updates that wait until you are ready
    area: Platform
    pr: care_fe#16382
  - title: Questionnaire notes and drafts
    area: Core
    pr: [care_fe#16380, care_fe#16493]
  - title: Filters that fit smaller screens
    area: Core
    pr: care_fe#16563
  - title: Ticket keys in pull request titles
    area: Tooling
    pr: care_fe#16358
  - title: Billing data for development and tests
    area: Tooling
    pr: care#3709
mainImage:
  src: "/blog/covers/community-call-dosage-highlights-care-desktop.svg"
  alt: "Highlighted dosages, CARE Desktop and agents that turn tickets into pull requests cover illustration"
---

The Community Call on 21 July 2026 was mostly about how CARE is built, tested and installed. One change went straight to the ward: doses other than one now stand out. CARE Desktop showed the whole of CARE running offline on a single computer, load tests followed patients from reception to the lab, and two engineers showed agents that take a task all the way to a reviewed pull request.

## Core

### Dosages that stand out

Most doses are one tablet or one unit, so it is easy to assume they are all the same. On a phone, the dose may not be visible until the nurse scrolls. CARE now highlights any dose that is not exactly one unit, and any dose given as a range, so two tablets are less likely to pass for one.

![The Administration tab of an admitted patient's Medications, listing amlodipine, metformin, omeprazole and paracetamol, with paracetamol's dose of 2 tablets highlighted in yellow](/blog/community-call/community-call-dosage-highlights-care-desktop/dosage-administration.jpg "The one dose that is not a single tablet is the one that stands out.")

The highlight appears wherever CARE shows a dose: the administration view that nurses work from, the prescription lists, dispensing and the pharmacy screens, and the medication questions in forms. Printed documents are left as they were.

### Questionnaire notes and drafts

A question that accepts a web address showed its note field twice. It now shows it once. Separately, the option to save a questionnaire response as a draft is now part of CARE's configuration, listed and checked with the deployment's other settings. It is off unless a deployment turns it on.

### Filters that fit smaller screens

The filter control used across CARE's lists did not adapt well to narrow screens. A fix was in progress at the time of the call and was merged in September. Filters and the values chosen in them now wrap and shorten cleanly on the appointments, encounters, billing, pharmacy, inventory and service request pages.

![The invoice list on a phone: the filter menu with invoice status, created by and invoice date, and the chosen Balanced status shown in a box that fits the screen width](/blog/community-call/community-call-dosage-highlights-care-desktop/filters-phone.jpg "Choosing a filter on a phone, and the chosen filter above the list.")

## Platform

### CARE Desktop runs CARE offline on one computer

CARE Desktop brings CARE's backend, frontend, database and file storage together on a single computer, making it suitable for small clinics. Setup starts with a check that everything it needs is installed. It then asks for a password for backups and a password for the administrator's login, and builds CARE in the background.

The app's overview starts, stops and restarts CARE, and can start it whenever the computer starts. Backups are listed in the app and can be restored from there. Advanced settings cover the backend and frontend, including backend plugins chosen from a predefined list or added by hand for testing.

Once setup is complete, CARE Desktop runs completely offline. Other devices on the same network, such as a phone or a second laptop, access it by entering care.local, and staff log in with the credentials set during installation. Plugin settings for the frontend and HTTPS were next on the list.

CARE Desktop has since been renamed [CARE Clinic](/blog/launching-care-clinic-for-small-clinics), which launched in October.

### Updates that wait until you are ready

When a new version of CARE was released, the app used to update and reload by itself, even when someone was in the middle of their work. Now it updates by itself only when CARE is opened at its home page. Anywhere else, a notice says that an update is available, and the update runs when the user clicks it, so a half-filled form is not lost to a reload.

## Tooling

### Load tests of whole patient journeys

A backend engineer has been developing load tests with Locust, an open source load testing tool. Instead of calling a single endpoint over and over, the tests follow patients through a hospital visit. Each simulated patient goes through three workflows:

- **Reception:** an appointment is booked with a practitioner, creating a schedule if one is needed, and the patient is checked in.
- **Consultation:** vitals are recorded, the doctor prescribes medicines, records a diagnosis, writes a note, orders lab tests and completes the encounter.
- **Laboratory:** the lab picks up the request, collects the specimen and creates the diagnostic report. The charge items are invoiced, a payment is recorded and the invoice is marked as paid.

In the demo, one simulated user ran the whole journey for ten patients in parallel. Locust's statistics show each API that was called, how many times, and how often it failed. The facility under test then held ten encounters with vitals, notes, prescriptions, lab reports and payments. The tests run against a facility set in an environment variable, or the first facility if none is set.

Tests like these show how CARE's backend holds up under a realistic day's work, and where it slows down, before a hospital finds out. The scenarios are on a branch of the load testing repository and have not been merged into its main branch yet.

### From a Jira ticket to a pull request

A frontend engineer showed how an agent takes a Jira ticket through to a pull request. When a ticket is assigned, a Jira automation sends it to GitHub, where agents built with GitHub Agentic Workflows take over in a copy of CARE's frontend repository. Labels on the pull request track each stage: one agent writes the change, a review label starts a code review, a QA label starts testing that attaches screenshots on desktop and mobile, and a ready label marks the work as done.

A small ticket, adding search to the healthcare services list, went through without any rework. A larger one added support for several diagnostic reports on one service request. When the engineer commented that the View Report button was confusing, an agent monitoring comments decided a change was needed, and the work went back through rework, review and QA.

For now the workflow runs in a separate repository. How it would join CARE's main repository had not been decided.

### An agent loop driven from the command line

Another frontend engineer showed a similar loop that starts from the command line. Given a task, it first asks clarifying questions, then proposes a plan that can be approved, amended or rejected. Once the plan is approved, the loop writes the change and reviews it. For a more complex task, it can run two reviewing agents on different AI models. It then tests the change, adds test specs where they are needed, and opens a pull request on CARE's frontend repository. Comments from automated reviewers are resolved by the loop, with a note on why.

The examples covered tasks of varying complexity: pagination for a user's departments, an expiry date column in the supply delivery table, "completed" as the default reason when an account with nothing left to pay is settled and closed, and a generic autocomplete component. The engineer was trying the loop on tasks of different sizes and handling edge cases, such as a person pushing to the branch while the loop runs, or the requirements changing midway. The expiry date column and the default close reason were later merged into CARE.

### Ticket keys in pull request titles

Pull request titles in CARE's frontend repository must now start with their Jira ticket key in brackets, such as [ENG-123]. A check fails the pull request when the key is missing. Each change can then be traced to the ticket that asked for it.

### Billing data for development and tests

CARE's backend loads fixtures, a set of sample data, into a fresh development or test setup. Until now they had no billing data, which made billing tests hard to write. The fixtures now create two billing accounts with their charge items, invoices in different states and on different dates, and payments for the invoices that are settled.
