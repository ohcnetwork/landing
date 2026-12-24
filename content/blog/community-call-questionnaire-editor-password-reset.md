---
title: A questionnaire editor with versions, saved drafts and password reset by phone
excerpt: CARE's questionnaires were rebuilt, from the editor where forms are made to the screen clinicians fill in, with version history, conditional questions and drafts that stay saved while a clinician checks the patient's history. The call also covered password reset by phone, medicine notes during administration, ages in weeks and months for young patients, and AI reviewers on pull requests.
publishedAt: 2026-08-04
author:
  name: Open Healthcare Network Foundation
categories:
  - title: Community Call
    slug: community-call
  - title: CARE
    slug: care
highlights:
  - A new questionnaire editor saves each change as a new version, previews the form as it is built, and sets up conditional questions without code.
  - The rebuilt questionnaire form keeps what a clinician has typed while they look through the patient's history, shows which questions are complete and which remain, and offers to resume an unfinished draft.
  - Staff who forget their password can now reset it with a one-time code sent to their phone.
  - Nurses can see the prescription note while administering a medicine, and young patients' ages are shown in days, weeks or months.
demos:
  - title: A questionnaire editor with versions and conditional logic
    area: Core
    pr: [care_fe#16619, care_fe#17002]
  - title: Filling in a questionnaire without losing your place
    area: Core
    pr: [care_fe#16627, care_fe#16629, care_fe#17002]
  - title: Password reset with a code sent to your phone
    area: Core
    pr: [care_fe#16600, care#3630]
  - title: The prescription note during medicine administration
    area: Core
    pr: care_fe#16593
  - title: Ages in days, weeks and months for young patients
    area: Core
    pr: care_fe#16588
  - title: A redesigned facility overview
    area: Core
    pr: care_fe#14906
  - title: A redesigned patient login
    area: Core
    pr: [care_fe#17587, care#3720]
  - title: Design work on medicines, questionnaires and the encounter overview
    area: Core
    repo: https://github.com/ohcnetwork/careui
  - title: Filly fills in forms from a spoken consultation
    area: Plugins
    repo: https://github.com/ohcnetwork/care_filly_fe
  - title: A grumpy reviewer on every pull request
    area: Tooling
    pr: [care_fe#16616, care_fe#16617]
  - title: The Care Loop and its reviewer
    area: Tooling
    pr: [care_fe#16633, ohcnetwork/skills#4 (open)]
  - title: The documentation updater runs again
    area: Tooling
    pr: [docs#11, docs#15, docs#17, docs#18]
  - title: New pages on the OHC website
    area: Website
    pr: [landing#156, landing#159]
mainImage:
  src: "/blog/covers/community-call-questionnaire-editor-password-reset.svg"
  alt: "A questionnaire editor with versions, saved drafts and password reset by phone cover illustration"
---

The Community Call on 4 August 2026 ended with a major demo of the rebuilt questionnaires in CARE, covering both the editor where forms are designed and the screen where clinicians fill them in. Earlier, the team showed password reset by phone, a clearer medication administration screen, patient ages that suit newborns and infants, and new AI helpers for the people who review CARE's code.

## Core

### A questionnaire editor with versions and conditional logic

Questionnaires are how CARE collects much of its clinical information, from a pain score to a full admission form. A lead engineer has rebuilt how they work, and the first half of the demo was a new editor, available for the whole deployment and for a single facility.

Each save creates a new version: editing version 1 and saving it makes version 2. The earlier version stays available in the version history, so a hospital can change a form without losing track of what it used to ask.

The editor shows the form as it will look while it is being built, in one column or two. Selecting a question opens its settings beside it. Conditional logic is set there too: in the demo, a follow-up question appeared only when the answer to the one before it was yes. A choice question with many options is automatically shown as a dropdown. When more than one answer is allowed, the options appear as checkboxes; when only one is allowed, they appear as radio buttons. A question's code is now picked from observation codes only, rather than from any kind of code. A new question can be added anywhere, for example between questions 9 and 10, and a list of problems in the form takes you straight to the question that needs fixing.

![In the editor for an Asthma Control Review form, the follow-up question Nights woken this week is selected and its Logic tab shows it appears when Woken at night by asthma this week equals Yes; in Preview, answering Yes makes the follow-up appear](/blog/community-call/community-call-questionnaire-editor-password-reset/questionnaire-editor.mp4 "A follow-up that appears only after a yes, set up and previewed in the editor.")

A questionnaire can now be about a patient, an encounter, a location, a device or the facility itself, so the same editor builds a daily ward safety check or an equipment maintenance log as well as a clinical form. Importing a questionnaire works as before.

Value sets, the lists that answers are picked from, come next. The team is still working out how that screen should look.

### Filling in a questionnaire without losing your place

The second half of the demo focused on the rebuilt screen clinicians use to fill in a questionnaire. While filling in a form, a doctor can open the patient's clinical history in the same view, review it and come back to find every answer still in place. The form shows which questions are complete and which are still pending, and a click jumps to any of them.

![Filling in a Pain Assessment for a patient: a score of 6, lower back, dull; a look at the Patient Clinical History tab with earlier ward vital signs; back on the form the answers are still there, and the outline ticks off all three questions](/blog/community-call/community-call-questionnaire-editor-password-reset/questionnaire-fill.mp4 "The answers wait while the doctor reads the patient's history, and the outline shows what is done.")

If the doctor leaves the form and comes back later, CARE offers to resume the draft, which is kept in the browser. The product team said this will solve many of the issues reported from the field, particularly the difficulty doctors had referring to earlier notes while filling in a form.

Under the hood, each structured question type, such as a diagnosis or a medication request, now defines its own display, its API calls and its actions in one place. Adding a new kind of structured question means adding one file, and plugins can bring their own. One thing the engineer wants to build this way is a dental chart, which needs an interface of its own, and that was part of the motivation.

More ideas came up while it was being built, including showing doctors their earlier responses to the same form and adding a button to copy answers from the patient's last response. The latter needed backend support first. The product team asked for a filter that shows doctors their own notes. A button that copies the answers from the last response was added later, in November.

The engineer asked contributors to help test, with one rule: any reported bug should include a Playwright test that reproduces it, with test fixtures added where needed. AI had already written 180 new test cases for questionnaires. The rebuilt questionnaires later reached CARE's main branch with the 3.1 update in November.

### Password reset with a code sent to your phone

Until now, staff who forgot their password had to use email to reset it. CARE's login page can now send a one-time code to the phone number on a staff member's account instead. After entering the code, they choose a new password and sign in with it. If several accounts share one phone number, CARE asks for the username as well. The backend for this was built earlier by a backend engineer, and the frontend engineer wired it into the login page.

![The staff sign-in page of CARE at the Reset using phone number step, with a phone number entered above a Send OTP button](/blog/community-call/community-call-questionnaire-editor-password-reset/password-reset-phone.jpg)

### The prescription note during medicine administration

Some medicines are prescribed under a general entry, with the actual medicine named in the prescription's note. On the medication administration screen, only the general entry showed, so two such medicines looked the same and the nurse could not tell them apart. The note now appears under the medicine's name during administration.

![The Administration tab with two prescriptions listed as Eye drops, each with its note in italics below: timolol for the left eye, and carboxymethylcellulose for both eyes](/blog/community-call/community-call-questionnaire-editor-password-reset/prescription-note.jpg "Two entries called Eye drops, told apart by their notes.")

### Ages in days, weeks and months for young patients

CARE used to show a patient's age in whole years from the first birthday on, and in months and days before that. The units now change with the patient's age: days only for the first four weeks, weeks and days until the first birthday, months and days until two, years and months until eighteen, and years after that. Hovering over the age shows the full breakdown in years, months and days. The point is to make vaccination and infant care easier for nurses and doctors, where a few weeks make a difference.

### A redesigned facility overview

The facility overview, the home page of each facility in CARE, has a new design. The frontend engineer took over the work from another contributor and matched it to the designer's files, including new icons in the navigation. It was merged into the 3.1 branch in November.

![City General Hospital's Overview, with a greeting banner, quick links to appointments, encounters and services, and icons beside each item in the sidebar](/blog/community-call/community-call-questionnaire-editor-password-reset/facility-overview.jpg "The redesigned facility overview.")

### A redesigned patient login

Patients can sign in to CARE with their phone number to book appointments and see their records. The redesign lets patients choose whose details to view after logging in: when several patients are registered under the same phone number, the person picks one, starting with the first patient registered. From there they can book an appointment or look through their history, including prescriptions. The redesign has layouts for both phones and desktops. At the time of the call, the redesign was awaiting backend support. A later version was merged in December and shown on the [23 December call](/blog/community-call-push-notifications-patient-portal).

### Design work on medicines, questionnaires and the encounter overview

The designer showed work in progress. In the questionnaire picker, tab-like buttons above the list of forms and medicines filter it, and typing a slash narrows the results by type and then by category. The medication request form was redesigned so that medicines can be filtered by type and category, and by whether they come from the doctor's personal list or the facility's. The note on each medicine stays visible below its row, and the medicine being edited is highlighted.

The designer is also rethinking the encounter overview, based on suggestions from the product team. The draft adds a section for the doctor's personal notes and a clinical summary of active problems, current medicines and history, so a doctor can review these details at a glance without opening the clinical history. Encounter actions move into an action bar. The designer suggested it might be called the chart rather than the overview. Since the call, the medication request design has become a template in [CareUI](https://github.com/ohcnetwork/careui), OHC's design system, and an [open pull request](https://github.com/ohcnetwork/care_fe/pull/17572) is building it into CARE.

## Plugins and apps

### Filly fills in forms from a spoken consultation

Filly is a new AI plugin that fills in CARE forms from what a clinician says. It works like CARE's existing Scribe, but splits the recording into chunks and processes them as it goes. In the demo, a short consultation was read aloud: a patient with a fever for a few days, heart surgery two years earlier and already taking paracetamol. The doctor prescribed paracetamol 650 mg three times a day for two days, requested a complete blood count and decided admission was not needed. The plugin is open source as [care_filly_fe](https://github.com/ohcnetwork/care_filly_fe).

## Tooling

### A grumpy reviewer on every pull request

Pull requests to CARE's frontend now get another automated reviewer. It runs as a GitHub agentic workflow when a pull request is opened and again with every new commit. Like any other reviewer, it leaves comments on changed lines, but in the voice of a grumpy senior engineer with decades of experience. It reviews pull requests from forks too, without running their code. Contributors get feedback sooner, before a person looks at the change.

### The Care Loop and its reviewer

The Care Loop is an experiment in letting AI agents carry a frontend change from start to finish: once a person approves the plan, agents implement the change, review it, open a pull request and work through CI and review feedback until it settles. A frontend engineer spent the first half of the sprint testing and improving it, then started pulling issue details from Jira so a loop can start from a ticket.

The engineer was also turning the loop's review skill into a second reviewer for CARE's frontend pull requests, checking clarity, simplicity, accessibility, responsive layouts and user experience. It was merged a week after the call. With about 120 pull requests waiting, the engineer has been going through older ones, using Claude to salvage those that can be saved and closing the rest. The engineer also asked anyone with spare time to help review.

### The documentation updater runs again

CARE's documentation repository has an agentic workflow that writes documentation updates when the product changes. It had stopped running because of a broken trigger, and it was watching the documentation repository itself for merged changes. It now watches CARE's backend repository, looks back over the last three weeks, and opens a documentation pull request covering the changes. During the demo it had already opened three. That keeps the documentation closer to what CARE actually does.

## Website

### New pages on the OHC website

OHC's website has three new pages. [Foundation documents](/foundation/documents) lists the foundation's registrations and certificates, [ISO certification](/foundation/iso) shows its ISO certificates, and [How to fund us](/support/how-to-fund) explains how people and organisations can support the work.
