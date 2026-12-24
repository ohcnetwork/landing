---
title: A sidebar that opens from the edge and pinned links for each facility
excerpt: A short call in the middle of the CARE 3.1 bug fixing. The collapsed sidebar now opens from the edge of the screen, pinned links are counted per facility, and drawers were fixed for phones.
publishedAt: 2026-11-10
author:
  name: Open Healthcare Network Foundation
categories:
  - title: Community Call
    slug: community-call
  - title: CARE
    slug: care
highlights:
  - When the sidebar is collapsed, moving the pointer to the left edge of the screen opens it, so there is no need to reach the toggle at the top.
  - Pinned links are now limited to ten per facility rather than ten across all facilities, giving hub doctors who cover several hospitals room to pin links for each one.
  - Drawers and side sheets were reworked for CARE 3.1 so pickers and forms stay usable on phones, iPhones in particular.
  - The designer proposed a discharge section for completed encounters, and the discharge disposition now shows in the encounter's Discharge Details.
demos:
  - title: A sidebar that opens from the edge
    area: Core
    pr: care_fe#17041
  - title: Pinned links counted per facility
    area: Core
    pr: care_fe#16971
  - title: Drawers and sheets that work on phones
    area: Core
    pr: care_fe#17041
  - title: Discharge details for completed encounters
    area: Core
    pr: care_fe#17124
  - title: Scan and pay at a government hospital
    area: Plugins
mainImage:
  src: "/blog/covers/community-call-sidebar-pinned-links.svg"
  alt: "A sidebar that opens from the edge and pinned links for each facility cover illustration"
---

The Community Call on 10 November 2026 was a short one. For the past two weeks the team had worked mainly on CARE 3.1, with most of the work going towards bug fixes rather than new features. The call covered the styling work for 3.1, a proposal for showing discharge details on completed encounters, an update on scan and pay in a government hospital deployment and a change to pinned links.

## Core

### A sidebar that opens from the edge

The designer's work for 3.1 was mostly style fixes and layout changes. Moving to the new components had broken styles across the app, and those were being fixed one by one.

One change is to the sidebar. Once it is collapsed, it no longer has to be opened from the toggle at the top of the screen. Moving the pointer to the left edge opens it as a preview, and moving away closes it again. Getting to another part of CARE takes one movement to the edge instead of a trip to the corner.

![On City General Hospital's Overview with the sidebar collapsed, the pointer reaches the left edge and the sidebar slides out over the page, then tucks away again when the pointer moves back to the pinned links](/blog/community-call/community-call-sidebar-pinned-links/sidebar-edge.mp4 "Reach the left edge and the collapsed sidebar opens; move away and it closes.")

An engineer asked whether an OPD nurse working through appointments would keep opening the sidebar by accident. The designer explained that the trigger is a narrow strip, at most about 16 pixels wide, right at the edge of the screen, so it only opens when the pointer reaches the edge.

### Drawers and sheets that work on phones

The designer worked with a frontend engineer on drawers, sheets and their layout. The engineer reported that the drawer and sheet issues had been fixed in 3.1, and asked everyone to try the demo instance and report anything that broke, especially on iPhones.

On a phone, many of CARE's pickers and forms open as a drawer from the bottom of the screen. Search drawers no longer change height as results come in, and the on-screen keyboard no longer pushes them off the screen. On iOS, the keyboard opens for the search field when the drawer opens, and the dimmed background remains in place when the page is scrolled.

![Two drawers on a phone: the list of encounter filters, and a diagnosis search for asthma with its results](/blog/community-call/community-call-sidebar-pinned-links/phone-drawers.jpg "Picking a filter and searching for a diagnosis, each in a drawer.")

### Pinned links counted per facility

Any page in a facility can be pinned to its Overview as a link, with its filters if you choose, so the lists someone opens every day are one click away. Until now, each user could pin ten links in all, across every facility they work in. The limit is now ten links for each facility.

![City General Hospital's Overview, with five pinned links below the quick links: Inpatients in progress, Today's appointments, General Medicine queue, Ward bed board and Referrals to review](/blog/community-call/community-call-sidebar-pinned-links/pinned-links.jpg)

An engineer explained why. Doctors and staff at hubs, such as tele-ICU hubs, look after patients in many hospitals, and ten links had to cover all of them. Now each facility keeps its own set, the Overview shows that facility's links, and resetting one facility's links leaves the others alone.

### Discharge details for completed encounters

The designer also raised a gap seen in tele-ICU hospitals. Once an encounter is complete, its discharge summary does not show, so it is hard to find out why a patient was discharged. The proposal is a discharge section for completed encounters, showing the admission date, the length of stay, the discharge date, the discharge summary and advice, and the record details. The design had been sent for review.

The first part of this work was merged two days after the call. The encounter's Discharge Details now show the discharge disposition, such as Home, which until then was recorded in the discharge form but shown nowhere.

![The Discharge Details card of an encounter, with the discharge date and time, the disposition Home and a link to the discharge summary advice](/blog/community-call/community-call-sidebar-pinned-links/discharge-details.jpg "Discharge details now include where the patient went.")

## Plugins and apps

### Scan and pay at a government hospital

Scan and pay, which lets patients pay by scanning a code, was deployed in a government hospital the week before the call. Hospital staff were testing it internally, and the early feedback was good.
