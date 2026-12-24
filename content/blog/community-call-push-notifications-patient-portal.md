---
title: Push notifications, a new patient portal and a redesigned App Store
excerpt: CARE can now send notifications to a phone or desktop, and patients have a redesigned portal for appointments, prescriptions and reports. The last Community Call of 2026 also covered the new App Store, recording history in Filly and a household survey app.
publishedAt: 2026-12-23
author:
  name: Open Healthcare Network Foundation
categories:
  - title: Community Call
    slug: community-call
  - title: CARE
    slug: care
highlights:
  - Staff can turn on push notifications for CARE on a phone or desktop, and hear about events such as a booked appointment or a patient assigned to a bed.
  - The patient portal was redesigned for phones first, with the next appointment, prescriptions, reports and past visits in one place, and a quick way to switch between people registered on the same number.
  - The App Store inside CARE has a new design, and every app now has its own public page on ohc.network.
  - More than a thousand new browser tests check that CARE 3.1 behaves the way its documentation says.
demos:
  - title: Push notifications on phone and desktop
    area: Core
    pr: care_fe#17606
  - title: A redesigned patient portal
    area: Core
    pr: [care_fe#17587, care#3720]
  - title: A redesigned App Store
    area: Platform
    pr: [care_fe#17589, landing#215]
  - title: Recording history and audio upload in Filly
    area: Plugins
    pr: [care_filly_fe#72, care_filly_fe#65]
  - title: Alerts for high-risk medicines and detected issues
    area: Plugins
    pr:
      [
        care_notifications_fe#18,
        care_notifications_fe#19,
        care_notifications_be#12,
        care_notifications_be#13,
      ]
  - title: A household survey app for community health
    area: Plugins
    pr: [care_mtm_fe#4, care_mtm_fe#5, care_mtm_fe#10, care_mtm_fe#11]
  - title: Department settings in the shared layout
    area: Core
    pr: care_fe#17575
  - title: Easier location search
    area: Core
    pr: care_fe#17540
  - title: A clearer message when a patient record does not open
    area: Core
    pr: care_fe#17538
  - title: Browser tests for the documented flows
    area: Tooling
    pr: [care_fe#17555, care_fe#17522]
mainImage:
  src: '/blog/covers/community-call-push-notifications-patient-portal.svg'
  alt: 'Push notifications, a new patient portal and a redesigned App Store cover illustration'
---

The Community Call on 23 December 2026, the last of the year, was a short one. Two engineers showed the work of the past sprint. Hospital staff can now receive CARE's notifications on their phone or desktop, and patients get a redesigned portal that brings appointments, prescriptions and reports together.

## Core

### Push notifications on phone and desktop

Staff can now turn on push notifications from CARE's notifications page, on a desktop or on a phone where CARE is installed. They are then notified on that device about events such as a booked appointment or a patient being assigned to a bed, even when they are not looking at CARE.

Selecting a notification opens the page it is about. If CARE is already open, the page opens in the same tab, with a prompt first if there are unsaved changes.

![The notifications page for a doctor, grouped by day: a high-risk medicine, a detected issue, a bed assigned to a patient, a new care team patient and two new appointments](/blog/community-call/community-call-push-notifications-patient-portal/notifications.jpg "Notifications in CARE, grouped by day. Each one opens the page it is about.")

### A redesigned patient portal

Patients sign in to CARE with their phone number. The pages they see after signing in have been redesigned, mainly for phones, and also work on a desktop. The home page shows the next appointment first, with shortcuts to facilities, visit history, reports and prescriptions. When several people are registered on the same number, the patient can switch between them from the header or the profile page.

A new Records section holds reports and prescriptions. A report shows each result with its unit and normal range, and marks the ones that are low or high. A prescription lists each medicine with its dose, when to take it and for how long.

![Three patient portal screens on a phone: the home page with the next appointment and shortcuts, a blood count with two low results marked, and a prescription with three medicines](/blog/community-call/community-call-push-notifications-patient-portal/patient-portal.jpg "The portal home page, a report and a prescription, on a phone.")

The booking flow was redesigned too, and was described on the call rather than shown. It has three steps: choose a time, choose the patient and confirm.

An earlier design of this login was shown on the [4 August call](/blog/community-call-questionnaire-editor-password-reset).

### Department settings in the shared layout

The page where a facility manages its departments and teams now has the same layout as the bed board and location settings: a searchable, collapsible tree of departments, with the selected department beside it. Search results show where each department belongs, making it easier to tell apart departments with similar names.

![Searching for "intensive" in department settings finds three intensive care units, each with the department it belongs to: Cardiology, Pediatrics and Emergency](/blog/community-call/community-call-push-notifications-patient-portal/department-search.jpg "Three intensive care units, each shown with its parent department.")

### Easier location search

The location picker now has a cleaner list, and search results show the path to each location, so staff can see which building or floor it belongs to. The engineer showed it while booking an appointment. The same picker is now used in filters, billing and other places where a location is needed.

![Searching for "consult" while booking an appointment lists rooms called Consultation Room 1 in different places, each with its building and floor](/blog/community-call/community-call-push-notifications-patient-portal/location-search.jpg "Rooms with the same name, told apart by building and floor.")

### A clearer message when a patient record does not open

If a patient's record does not exist, or the person signed in does not have access to it, CARE now says "Patient not found or not accessible" and offers a way back.

## Platform

### A redesigned App Store

Apps add features to CARE without changing its core. The page where administrators manage them has been redesigned as an App Store, with tabs for the apps already installed, the apps available and the updates waiting. Each app has its own page with a preview, a description and what it needs to run, so an administrator can see what an app does before installing it.

![The redesigned App Store in CARE: browsing the available apps, opening an app's page and installing it](/releases/care-matcha/app-store.mp4 "Browse the store, open an app's page and install it.")

The same apps are listed publicly in the [CARE App Store](/apps) on this website, nine of them on the day of the call. Each app also has its own page there, making it easier to find through a search engine.

## Plugins and apps

### Recording history and audio upload in Filly

Filly, the AI plugin that fills in CARE forms from a spoken consultation, now keeps a short recording history. A clinician can play back a recent recording or process it again to fill a form. The recordings in this history stay on the device: Filly keeps the latest 20, for up to 48 hours, and they can be deleted sooner.

Filly can also work from an audio file. A consultation recorded elsewhere can be uploaded and used to fill the form.

### Alerts for high-risk medicines and detected issues

The notifications plugin has two new alerts. One is for a high-risk medicine prescribed by someone other than the patient's primary practitioner. The other is for a detected issue, such as a drug interaction, recorded on an encounter. Detected issues are new in CARE 3.1 and were shown to clinicians on the [14 December Clinical Call](/blog/clinical-meet-closed-case-sheets-care-3-1-tour).

### A household survey app for community health

A new frontend plugin, still a prototype, supports health workers who visit households. The menus show only what each person has access to, so a field worker sees mainly households and people.

The households list shows which homes are still to be visited, with directions to each. On a household's page, the worker can confirm the address, save its location, see who lives there and fill in the survey forms. Each person links to their patient profile in CARE. After feedback, confirming an address is now a single switch.

## Tooling

### Browser tests for the documented flows

CARE's documentation describes how each part of version 3.1 is meant to work. Using it as a checklist, an engineer added more than a thousand Playwright tests that follow those flows in a browser and check what a user should see. The tests help the team catch a change that breaks a documented flow before it is released.

A second piece of work measures how much of the frontend's code these tests run, and reports it on each pull request. It was still in progress at the time of the call and was merged later that evening.
