---
title: Location tags, safer supply deliveries and a lighter dev server
excerpt: Wards, rooms and beds in CARE can now carry tags that staff see when they move a patient, and supply deliveries stop at the backend's item limit instead of failing on save. The call also covered a leaner frontend dev server, a vision prescription plugin, a new mascot for Filly and design proposals for forms and the questionnaire builder.
publishedAt: 2026-09-16
author:
  name: Open Healthcare Network Foundation
categories:
  - title: Community Call
    slug: community-call
  - title: CARE
    slug: care
highlights:
  - Locations can now carry tags that the facility sets up, and the tags show in the bed list when staff move a patient to another bed.
  - Purchase deliveries and dispatches stop at a configurable item limit with a warning, so a large delivery is split up instead of failing when it is saved.
  - Removing an in-process type checker cut the memory of a CARE frontend dev server from about 6.5 GB to about 1.5 GB, and dev servers can now run under portless without port clashes.
  - A new plugin records a vision prescription as structured values, with sphere, cylinder, axis and add power for each eye.
demos:
  - title: Tags for wards, rooms and beds
    area: Core
    pr: [care_fe#16747, care#3738]
  - title: A limit on items per supply delivery
    area: Core
    pr: care_fe#16661
  - title: A dev server that needs far less memory
    area: Tooling
    pr: care_fe#16788
  - title: A vision prescription question
    area: Plugins
    repo: https://github.com/ohcnetwork/care_vision_prescription_fe
  - title: Dev servers without port numbers
    area: Tooling
    pr: care_fe#16795
  - title: A heartbeat loading animation
    area: Core
    pr: care_fe#16787
  - title: Completing a dispense with nothing to pay
    area: Plugins
    pr: egovhealthcare/care_govt_hmis_fe#22
  - title: A new mascot for Filly
    area: Plugins
    repo: https://github.com/ohcnetwork/care_filly_fe
  - title: Proposals for forms and the questionnaire builder
    area: Core
  - title: Reduced motion and a quieter sidebar
    area: Core
    repo: https://github.com/ohcnetwork/careui
mainImage:
  src: "/blog/covers/community-call-location-tags-delivery-limits.svg"
  alt: "Location tags, safer supply deliveries and a lighter dev server cover illustration"
---

The Community Call on 16 September 2026 was a short one. Locations gained tags that follow a patient into bed management, supply deliveries now stop at the backend's limit instead of failing, and the frontend's dev server now uses far less memory. The designer also walked through proposals for forms, the questionnaire builder and the sidebar as the team prepared CARE 3.1.

## Core

### Tags for wards, rooms and beds

A facility can now tag its locations. A frontend engineer showed tags on locations in the Locations section, and then the same tags in an encounter: when staff move a patient to another bed, each bed in the list shows its tags. A nurse looking for a bed with oxygen supply, for example, or one ready for isolation, can see it in the list rather than having to know the ward by heart.

![On an inpatient's encounter, the Location card's edit button and then Move to Another Bed open the bed picker; in the Respiratory Ward, each bed shows its tags, Oxygen Supply or Isolation Ready, and Bed 2, which has both, is selected](/blog/community-call/community-call-location-tags-delivery-limits/location-tags.mp4 "Each bed shows its tags while staff choose where to move a patient.")

The tags themselves are set up by the facility, like the tags it already uses for patients and encounters. The backend can also filter locations by a tag.

### A limit on items per supply delivery

When a store receives stock from a supplier, or dispatches stock to another store, CARE saves every item of the delivery in a single request. The backend accepts only so many items per request, so a large delivery failed when it was saved. A frontend engineer showed the fix: once a delivery reaches the limit, CARE displays a warning and prevents staff from adding more items. Staff split the stock across deliveries instead of having the save fail at the last step.

The limit is a deployment setting, 100 items by default, and should match what the deployment's backend allows. In the demo it was set to two.

![A delivery that has reached its limit of two items: a warning says no more than two items can be added to a single delivery, and the Add Item button is disabled](/blog/community-call/community-call-location-tags-delivery-limits/delivery-item-limit.jpg "With the limit set to two, a third item can't be added to the delivery.")

The same change fixed the button that marks a delivery order complete: it is now enabled only when every delivery in the order is completed, abandoned or marked as entered in error.

### A heartbeat loading animation

CARE has a new loading animation: a pixel-art heart that beats and turns into the CARE logo, taken from CareUI, OHC's component library. A static version of the heart shows while the app's first files load, so the screen is not blank before CARE starts.

![A red pixel-art heart beats, then its pixels turn into the green CARE logo and back again](/blog/community-call/community-call-location-tags-delivery-limits/loading-heart.mp4 "The heart turns into the CARE logo while a page loads.")

### Proposals for forms and the questionnaire builder

The designer showed designs, not yet built, for forms that belong to a facility, a device or a location rather than to a patient. A new "My forms" section would list the facility's forms and others, such as department forms, while a location's forms would sit with that location. Opening a form would show two tabs, one to fill it in and one for past responses, with a link that opens the responses directly. The designer also suggested a table of responses as an alternative to the timeline.

The questionnaire builder currently spreads one questionnaire across two pages and edits questions in a third column. The proposal: creating a questionnaire asks only for its title, description, status and subject, then opens a single builder page with the questions in a sidebar. Questions, including nested sub-questions, would be edited inline, which matters on a laptop screen where a third column leaves little room. A question would open in preview mode, with editing available separately, and actions such as clone, import, JSON download and versions would move into one menu.

### Reduced motion and a quieter sidebar

On older phones, the slide-in animations of drawers and sheets are slow. In CareUI, the designer tried a reduced motion setting that keeps a mild fade but drops the movement, so a drawer appears and closes at once. The designer suggested offering the same option in CARE for slower devices.

For the sidebar, the proposal is to list a section's sub-links in a popover instead of all at once, and to let a user pick a default link, for example inpatient encounters, so the most-used page is one click away. Clicking a link should close the sidebar and load the page straight away. On mobile, the sub-links would open in a drawer rather than a popover.

## Plugins and apps

### A vision prescription question

An engineer built a plugin that adds a vision prescription as a structured question in CARE's forms. For each eye, it records the spherical power, the cylindrical power, the axis and the add power for near vision. The prescription is recorded as structured values rather than free text. The product team plans to review it with optometrists to see what else it needs.

### Completing a dispense with nothing to pay

In CARE, a pharmacist can complete a dispense only once all its invoices are balanced. Some dispenses in a government hospital deployment have no amount to collect, but the same rule held them up. The deployment's plugin now lets pharmacists complete a dispense when its invoices total zero, without waiting for them to be balanced.

### A new mascot for Filly

Filly, OHC's AI scribe, has a new mascot: a [3D character](https://github.com/ohcnetwork/care_filly_character) that replaces the previous one in the plugin. It shows what Filly is doing: it listens when recording starts, sleeps while recording is paused, works while the recording is processed and jumps when it is done. It also smiles when the pointer hovers over it, gets dizzy when dragged around, follows the cursor and falls asleep after ten seconds without interaction.

## Tooling

### A dev server that needs far less memory

Engineers now often have AI agents building in several git worktrees at once, each with its own frontend dev server, and together they use a lot of memory. The dev server ran a plugin that type-checked and linted the code inside the server process and kept both checks in memory. Removing it took a dev server from around 6.5 GB of memory to around 1.5 GB. No check is lost: the same checks run in the editor, in pre-commit hooks and in CI, which stops code with type errors from being merged.

### Dev servers without port numbers

The same agents kept running into port clashes when each worktree started a dev server, and nobody could remember which port was which. CARE's frontend can now run under [portless](https://portless.sh/), which assigns a free port and serves the app at a stable local address. Plugins can be developed the same way, next to CARE.
