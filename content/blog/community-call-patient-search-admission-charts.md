---
title: Patient search from anywhere, admission in one form and charts with reference ranges
excerpt: A patient can now be found from any screen in a facility, admitted through a single form on patient home, and monitored on observation charts with reference ranges. The call also covered WhatsApp messages to patients, quicker queue handling and redesigned diagnosis and medication forms.
publishedAt: 2026-12-08
author:
  name: Open Healthcare Network Foundation
categories:
  - title: Community Call
    slug: community-call
  - title: CARE
    slug: care
highlights:
  - Pressing Cmd+K (Ctrl+K on Windows) anywhere in a facility opens a patient search by phone number or any other identifier. The same patient filter is now available across appointments, queues, pharmacy, accounts and invoices.
  - Patient home has a new Admission action that lets staff set up the encounter, departments, care team, bed and billing account in one form.
  - Observation charts now shade the zone beyond each reference range, mark out-of-range readings by shape as well as colour, and share one time axis across every chart.
  - A WhatsApp plugin messages patients when a prescription is written, an appointment is booked or a diagnostic report is final.
demos:
  - title: Patient search from anywhere in CARE
    area: Core
    pr: care_fe#17408
  - title: Admitting a patient from patient home
    area: Core
    pr: care_fe#17413
  - title: Observation charts with reference ranges
    area: Core
    pr: care_fe#17529
  - title: WhatsApp messages to patients
    area: Plugins
    repo: https://gitlab.com/ohcnetwork/plugs/whatsapp-notification
  - title: Starting and serving patients from the queue
    area: Core
    pr: [care_fe#17448, care_fe#17574]
  - title: Upcoming appointments when picking a slot
    area: Core
    pr: care_fe#17396
  - title: Encounter search in fewer steps, compact cards and iPhone fixes
    area: Core
    pr: [care_fe#17373, care_fe#17491, care_fe#17364, care_fe#17468, care_fe#17506]
  - title: Redesigned diagnosis and medication forms
    area: Core
    pr: [care_fe#17556, care_fe#17572 (open)]
  - title: Dates that follow the encounter
    area: Core
    pr: [care_fe#17446, care_fe#17526]
  - title: One layout for the bed board and location settings
    area: Core
    pr: care_fe#17359
  - title: Text templates in forms
    area: Core
    pr: care_fe#17352
  - title: One view for generating and reading reports
    area: Core
    pr: care_fe#16440
  - title: Products by alternate name, and stock request edits
    area: Core
    pr: [care_fe#17394, care_fe#17344]
  - title: Responsibilities on user cards and in the add user form
    area: Core
    pr: [care_fe#16984, care_fe#17176, care_fe#17337]
  - title: Appointment pages that list every booking once
    area: Core
    pr: care_fe#17458
  - title: Names for plugin widgets
    area: Platform
    pr: care_fe#17547
  - title: Notifications redesigned for 3.1
    area: Plugins
    pr: [care_notifications_fe#16, care_notifications_fe#15, care_notifications_fe#17, care_notifications_be#9, care_notifications_be#11]
  - title: Faster appointments
    area: Plugins
    pr: care_fasterappointments_fe#2
  - title: AI Vision fills instantly and reads stock invoices
    area: Plugins
    pr: care_ai_vision_fe#21
  - title: A simpler sidebar for diabetes clinics
    area: Plugins
    pr: care_fe#17424
  - title: The tele-ICU devices plugin, rebuilt
    area: Plugins
    pr: 10bedicu/care_teleicu_devices_fe#35 (open)
  - title: Real links, and developer tools off by default
    area: Tooling
    pr: [care_fe#17428, care_fe#17476]
mainImage:
  src: "/blog/covers/community-call-patient-search-admission-charts.svg"
  alt: "Patient search from anywhere, admission in one form and charts with reference ranges cover illustration"
---

The Community Call on 8 December 2026 was a busy one: five engineers showed more than twenty pieces of work, nearly all of it already merged for CARE 3.1. Finding a patient, admitting one and reading their vitals each got simpler. The queue, the encounter list and several forms lost clicks, and a new plugin was shown sending WhatsApp messages to patients.

## Core

### Patient search from anywhere in CARE

Inside a facility, pressing Cmd+K (Ctrl+K on Windows), or the search button in the header, now opens a patient search from any page. Select the field to search by, such as phone number or another identifier used by the facility, enter the value, and the matching patient appears. Choosing them opens their patient home. A scan works too, and the last row always offers to register a new patient, with the phone number searched for already filled in.

![From the All Encounters list, the header search opens a patient search; a phone number finds one patient, her year of birth confirms her, and her patient home opens with the new Admission action](/blog/community-call/community-call-patient-search-admission-charts/patient-search.mp4 "Find a patient from any page by phone number, confirm the year of birth, and land on patient home.")

The search started out on the All Encounters list. It is now the same patient filter across CARE: appointments, the queue board, the prescription queue, dispensing, medication returns, service requests, accounts and invoices.

### Admitting a patient from patient home

Patient home now has an Admission action that collects everything needed to admit a patient in one form: the type of encounter (inpatient or observation), the admission time, priority, admit source and diet, whether it is a re-admission, the departments, the care team and the bed. The care team picker was improved for it: one search finds staff and departments, and a person's role is picked in the same panel.

A second card deals with the patient's billing account. Staff can use the account that is already open, close it and start a new one for this admission, or use the system default. The open account, or the new one, is linked to the new encounter when the patient is admitted. If the patient is already admitted in the facility, CARE asks before admitting them again.

![The admission form for a patient: inpatient encounter, admission time, routine priority, admitted from the outpatient department, General Medicine as the department, a doctor as attending physician on the care team, and Bed 2 in the General Ward](/blog/community-call/community-call-patient-search-admission-charts/admission-form.jpg)

The same flow existed as a plugin, and still does. A better version of it is now part of CARE's core.

### Observation charts with reference ranges

The encounter's Plots tab has been rebuilt as Observation charts, making it easier to read each vital sign and lab value against its reference range. The normal zone stays blank, the zone beyond a limit is shaded, and the critical zone is darker. Readings out of range are marked by shape, an upward triangle above the range and a downward one below it, so they can still be read in greyscale, in print and by people with any type of colour blindness.

All charts share one time axis. Hovering over one chart moves the cursor across all of them, and each chart's header shows the reading at that point in time. Staff can switch between the last 24 hours, 72 hours, 7 days, the whole encounter or everything, open any reading for its details, or switch to a table with one row per measurement and one column per time.

![Moving the cursor across the pulse chart moves one cursor across every chart, with readings above the NEWS2 range marked by triangles, then the Table view lists the same readings with out-of-range values flagged](/blog/community-call/community-call-patient-search-admission-charts/observation-charts.mp4 "One cursor across every chart, then the same readings as a table.")

A new chart type shows fluid balance, with intake above the line and output below, and marks periods where nothing was recorded, so a missing output does not read as fluid gained.

Ranges are configuration, not code. A deployment can set different ranges for groups of patients, by age, gender, encounter class, or a patient or encounter tag such as pregnancy. The defaults that ship with CARE use the NEWS2 bands for adults aged 16 and over. The redesign was merged on the morning of the call.

### Starting and serving patients from the queue

When a doctor clicked Encounter on the queue board, CARE used to open the appointment, and the doctor then had to start the encounter and fill in its details. If the schedule has defaults for the encounter, the click now creates the encounter with them, opens the first form set in the schedule, and moves the patient's token to in service.

From the current encounter, Serve Next Patient opens the next waiting patient's encounter and moves that patient's token. A doctor can complete the current encounter first, or serve the next patient while it stays open, in which case the current patient's token moves to awaiting re-call. Either way, the outpatient queue takes fewer clicks.

![From the queue board, Encounter opens the vital signs form for the first patient; after saving, Serve Next Patient opens the same form for the next patient in the queue](/blog/community-call/community-call-patient-search-admission-charts/serve-next-patient.mp4 "Start an encounter from the queue, fill in the first form, then serve the next patient.")

### Upcoming appointments when picking a slot

A doctor booking a follow-up from a form could not see the patient's existing appointments, and could pick a slot that clashed with one. The slot sheet now lists the patient's upcoming appointments below the slot picker, with the date, time, practitioner and status of each.

![The slot sheet with 28 December at 10:00 selected, and two upcoming appointments below it, one marked as overlapping the selected slot](/blog/community-call/community-call-patient-search-admission-charts/upcoming-appointments.jpg "An appointment that overlaps the selected slot is marked.")

### Encounter search in fewer steps, compact cards and iPhone fixes

On the All Encounters list, typing a complete phone number now shows the patient straight away, without a row to confirm. One search applies at a time and clears in one action.

The encounter cards were tidied so the patient's name is easier to spot: age, sex and encounter class sit on one line, while the encounter duration takes one line instead of a separate panel. The list view got the same treatment.

On iPhones, focusing a field could push the whole page up and leave a blank band above the keyboard, and drawers showed a gap when the keyboard appeared. Both are fixed: drawers now stay on the bottom edge of the screen and grow with the keyboard.

### Redesigned diagnosis and medication forms

Two forms are being redesigned to match the CARE UI templates, and both were open pull requests at the time of the call. The diagnosis form was merged on 17 December. In the diagnosis form, adding a diagnosis opens its body site field straight away. Each diagnosis has a note, shown as plain text until its row is focused, when it becomes editable.

![The diagnosis form with hypertension, its note shown as plain text, and type 2 diabetes, whose row is focused and its note open for editing](/blog/community-call/community-call-patient-search-admission-charts/diagnosis-form.jpg)

The medication request form starts with what is needed: the medicine, its dose and frequency, and for how many days. Instructions and the other details are optional and stay collapsed until needed, and the form was built for phones as well. A second dosage step can follow the first, for example a different dose for the next seven days, and the doctor can add as many steps as a course needs before adding the next medicine.

![The medication request form with amlodipine in two steps: one tablet each morning for 7 days, then two tablets each morning for 23 days](/blog/community-call/community-call-patient-search-admission-charts/medication-steps.jpg "Two dosage steps for one medicine.")

That raised an open question. The current form also offers a single dose or a dose range, and the reply on the call was that the range is still used for titration. A dose range gives a minimum and a maximum but does not indicate how long or how often each dose applies. Stepped doses can capture those details. Whether steps can cover tapering and titration still has to be checked.

### Dates that follow the encounter

A bed or location can no longer be assigned using a date or time before the encounter started. The picker does not offer earlier dates and times, and a typed one shows an error. The date picker on medications was also replaced with the date range picker used on the encounter list.

### One layout for the bed board and location settings

The bed board and the facility's location settings now share one layout, with a searchable, collapsible tree of locations. Searching for a bed takes you straight to it. Adding a new level above an existing location is a separate issue, not covered by this redesign.

![The bed board for Room 301, with the tree of locations on the left and four beds on the right: two occupied, one free and one reserved](/blog/community-call/community-call-patient-search-admission-charts/bed-board.jpg "The tree of locations beside the beds in one room.")

### Text templates in forms

Templates for text answers, which CARE 3.0 had, are back in a better form. A text question can carry ready-made templates. While typing an answer, a slash opens the templates. Shift+Enter inserts one while keeping the list open, allowing several to be added in succession.

### One view for generating and reading reports

Reports such as the treatment summary can now be generated and viewed in the same interface across CARE: from the encounter, the patient's files and accounts, which now have their own report menu. If a report already exists, it opens directly. A new one is generated only when there is none, and it can be regenerated by hand. The page waits for the backend to finish a report, so nobody has to refresh.

### Products by alternate name, and stock request edits

Products in CARE can carry an alternate name. Product searches now match alternate names in categories, the product picker and the medicine selection flow.

When a stock request was edited, its source, destination and supplier looked editable, but the change was never saved. Those fields are now locked when editing, so the form only offers what can be changed.

### Responsibilities on user cards and in the add user form

The user list now shows each person's responsibilities on their card, with a button for the rest when there are more than two. In the add user form, each responsibility row requires both a responsibility and a designation. A half-filled row used to be dropped without a word, and now shows an error until it is completed or removed. The frontend's user types were also brought in line with the backend, which removed labels the backend no longer sends.

### Appointment pages that list every booking once

Many facilities run one long session per practitioner, so dozens of bookings share the same start time. Ordered by start time alone, pages of the appointment list could repeat some bookings and skip others. The list now sorts by creation time as well, so every booking appears once.

## Platform

### Names for plugin widgets

Plugins can add widgets to an encounter's workspace, but the workspace editor showed them by their raw identifiers. A plugin can now give each widget a title and a description, which several plugins needed.

## Plugins and apps

### WhatsApp messages to patients

A new [WhatsApp notification plugin](https://gitlab.com/ohcnetwork/plugs/whatsapp-notification) for CARE's backend sends messages to patients through Meta's WhatsApp Cloud API. On a development instance, the engineer created a prescription, scheduled an appointment and finalised a diagnostic report for a service request. A corresponding message for each action arrived on the engineer's phone.

The plugin also covers rescheduled and cancelled appointments and reminders before them. Messages use templates approved by Meta, which a deployment configures. The messages do not include prescription details or diagnostic results. A prescription message names only the patient and facility, while a report message also includes the test name and date.

### Notifications redesigned for 3.1

CARE's in-app notifications plugin was redesigned for 3.1, with notifications grouped by day and filters by event. It has new events too: a duplicate prescription, a duplicate or repeated service request, a bed transfer, an encounter tagged, a referral raised, stock that was damaged or a delivery that was abandoned, and changes to the care team or a discharge. A frontend engineer built the interface, and a backend engineer the events behind it.

### Faster appointments

The Faster Appointments plugin was updated for 3.1. It remembers the practitioner last chosen. When an appointment is confirmed, the plugin issues an invoice for its charges and a queue token. Each can be turned off in the plugin's configuration. Payment can be collected on the same page, and the whole flow runs from the keyboard: Enter collects the payment, and the invoice can be printed straight after.

### AI Vision fills instantly and reads stock invoices

AI Vision, the plugin that reads scanned forms and reports and fills CARE's fields from them, now offers three fill speeds: instant, fast and normal, matching the options available in Filly. At the instant setting, every field fills at once instead of one after another. AI Vision can also read a supplier's invoice to add stock, which was described on the call but not shown.

### A simpler sidebar for diabetes clinics

Plugins can now hide links from CARE's sidebar. The first plugin to use it, [care_diabetes_fe](https://github.com/ohcnetwork/care_diabetes_fe), is for diabetes clinics: it keeps only Appointments, Search Patients and Settings in the facility's sidebar. Hiding a link does not block its page, which still opens from a direct link.

### The tele-ICU devices plugin, rebuilt

The plugin that connects CARE to bedside monitors and cameras for tele-ICU hubs is being rebuilt for the CARE 3.1 design system, in an open pull request. Monitored vitals and waveforms, which used to be one component, are now two widgets an encounter's workspace can hold, and each can be set to show or hide particular vitals. The camera views and the device settings page were redesigned too.

## Tooling

### Real links, and developer tools off by default

Many buttons in CARE's code only navigated to another page when clicked. They are now real links: they show where they go on hover, open in a new tab with a middle click or Cmd-click, and screen readers announce them as links. The router checks each link's target, so a mistyped one fails the type check.

The TanStack Router and TanStack Query developer tools no longer appear in local development unless a developer lists them in an environment variable. Most work on CARE's frontend is now done with AI agents, which have no use for them. Production builds never include them.
