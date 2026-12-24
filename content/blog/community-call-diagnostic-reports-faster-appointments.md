---
title: Several diagnostic reports per service request, and a faster front desk
excerpt: 'A service request in CARE can now hold several diagnostic reports, each entered and approved on its own, and all printed together as one document. The call also showed a redesigned service request page and two appointment plugins: one that lets government hospitals issue a queue token while booking, and one that generates the token, issues the invoice and takes the payment in clinics.'
publishedAt: 2026-10-27
author:
  name: Open Healthcare Network Foundation
categories:
  - title: Community Call
    slug: community-call
  - title: CARE
    slug: care
highlights:
  - A single service request can now carry several diagnostic reports, each with its own results and approval, and the request can be completed only when no report is pending.
  - Lab staff can add observations to a report beyond the ones the test defines, and a result marked as entered in error stays visible in the observation's history.
  - The service request page was redesigned, with charge items inside the request details and, on a phone, tabs that jump to each part of the page.
  - A clinic plugin generates the token, issues the invoice and takes the payment from the appointment page, and a government hospital plugin lets staff pick a token category while booking.
demos:
  - title: Several diagnostic reports in one service request
    area: Core
    pr: care_fe#16455
  - title: Token, invoice and payment from the appointment page
    area: Plugins
    repo: https://github.com/ohcnetwork/care_fasterappointments_fe
  - title: Choosing a token category while booking
    area: Plugins
    pr: egovhealthcare/care_govt_hmis_fe#25
  - title: A redesigned service request page
    area: Core
    pr: care_fe#16891
  - title: Token categories keep their resource type
    area: Core
    pr: care#3794
mainImage:
  src: "/blog/covers/community-call-diagnostic-reports-faster-appointments.svg"
  alt: "Several diagnostic reports per service request, and a faster front desk cover illustration"
---

The Community Call on 27 October 2026 was a short one. Most of it went to lab work: a service request can now hold several diagnostic reports, and its page was redesigned around them. The rest was about the front desk, where two plugins cut the clicks between booking an appointment, issuing a token and collecting payment.

## Core

### Several diagnostic reports in one service request

A lab test in CARE is set up as an activity definition, and a definition could already list more than one type of diagnostic report. A service request made from it, though, could hold only one report. Now it can hold several, so a test whose results come as separate reports no longer needs a request for each.

In the demo, a complete blood count had three report types set up. On the service request, the lab picks a report type and creates the report, and a link below it adds the next one, so several reports can be in progress at once. The page has two parts, one for entering test results and one for reviewing them. Each report has its own card and is saved and approved on its own, so one report can be final while another is still preliminary.

![On an Anaemia Profile service request whose blood count report is already final, the iron panel is created as a second report, the Iron Studies observation is added and its four results are entered, and the review section then lists both reports, one final and one preliminary](/blog/community-call/community-call-diagnostic-reports-faster-appointments/multiple-diagnostic-reports.mp4 "Two reports on one request: the blood count is final while the iron panel waits for review.")

A new report starts with the observations the test defines. An Add observation button lets staff add more observations to that report, and a report can also be created empty and filled in with the observations it needs. Single results can be removed, which marks them as entered in error, but a whole report cannot be deleted. A report's menu opens its observation history, where a removed result, such as a white cell count, remains visible with its previous value.

The service request can be completed once all its reports have been approved, and all reports print together as one document. The changes were merged the day before the call.

### A redesigned service request page

The service request page was redesigned alongside it. Charge items moved into the request's details card instead of sitting in a section of their own. When a test has only one report type, that type is already selected, so creating the report takes one click.

![A lipid panel request with its charge item and price inside the details card, and the specimen to collect in a card below](/blog/community-call/community-call-diagnostic-reports-faster-appointments/service-request-page.jpg "Charge items now sit in the details card.")

On a phone, a row of tabs at the top of the page (Request, Specimen, Results and Review) jumps straight to that part of the request, so staff no longer have to scroll through the whole page to reach the results.

### Token categories keep their resource type

Each token category belongs to one kind of schedule: a practitioner, a location or a healthcare service. While building the booking feature below, the team found that an existing category's resource type could be changed, potentially causing unexpected problems. The backend now keeps a category's resource type fixed once it has been created.

## Plugins and apps

### Choosing a token category while booking

In the plugin built for a government hospital deployment, booking an appointment and issuing its queue token used to be separate steps. The Schedule Appointment page now has a booking button with a choice of options: book without a token, or book with a token from any of the facility's token categories. The category marked as the default in the token category settings is selected to begin with, and the token is generated as the booking moves on to billing. It saves the front desk a few clicks for every patient.

### Token, invoice and payment from the appointment page

[Faster CARE Appointments](https://github.com/ohcnetwork/care_fasterappointments_fe) is a frontend plugin for clinics running CARE, and clinics are already using it. It cuts the steps between booking a visit and taking the payment. When the front desk books an appointment, the practitioner chosen last time is already selected. If that practitioner has a charge item, such as a consultation fee, the invoice can be issued from the appointment page with one click, or automatically. Without a charge item, the plugin only generates the token.

Payment is taken on the appointment page itself. If staff close the payment sheet without collecting payment, a reminder remains on the page so it can be collected later. A part payment is recorded, but the invoice stays open with the balance shown until the full amount has been paid. The payment methods on offer can be configured, while the default method and whether a location has to be chosen follow the deployment's core settings. Once the invoice is paid, it can be printed from the same page, and keyboard shortcuts cover the common steps. Most of these behaviours, including automatic invoice creation, can be enabled or disabled in the plugin's configuration.
