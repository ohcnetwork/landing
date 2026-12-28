---
title: Bed boards, admissions and more flexible workspaces in CARE
excerpt: November's CARE work covered patient admission, bed visibility and appointment workflows, alongside CARE 3.1 integration, questionnaire reuse, pharmacy, billing and operational improvements.
publishedAt: 2026-11-30
author:
  name: Open Healthcare Network Foundation
categories:
  - title: CARE
    slug: care
  - title: Product
    slug: product
mainImage:
  src: '/blog/covers/november-2026-care-updates.svg'
  alt: 'Bed boards, admissions and more flexible workspaces in CARE cover illustration'
---

November's work on CARE brought together changes across the patient journey, from finding a record and admitting a patient to collecting specimens and managing medicines. It also continued the work toward CARE 3.1, with integration across clinical features, questionnaires and configurable workspaces.

Between November 1 and 30, 2026, 277 pull requests were merged: 256 in the frontend and 21 in the backend. This count includes merges into development and feature branches. Stacked and integration pull requests can overlap, and a merge does not necessarily mean a production release. The changes described below reflect that work rather than a list of features available in every deployment.

## Admission, beds and the patient journey

The patient home page gained an admission action that opens a single form and warns staff if the patient already has an active inpatient encounter. For teams managing beds, Search by Location became a bed board showing occupancy and patient details. Location settings were redesigned, with new filters for beds and sublocations supporting the experience.

Appointments can carry more of the context needed to begin a visit. Schedules can supply an encounter type, departments and a care team; when the required defaults are present, staff can start an encounter from an appointment in one click. Booking and schedule responses also include the encounter type. The appointment-slot picker shows upcoming appointments, and authorised users can cancel an active appointment token.

For service requests, staff can collect specimens for multiple requests in a batch. The request page was redesigned and gained a Mark as Completed action. Discharge details also show the selected disposition, making the recorded outcome visible to the team.

## Clinical records and medication administration

CARE 3.1 gained a structured procedure question, and the backend procedure list gained encounter and audit-user information. These changes support both recording a procedure in a structured form and seeing more context around procedure records.

Medication administration gained a field for the amount administered and limits prescription choices to active prescriptions. Together, these changes give staff a more specific place to record administration and a more relevant set of prescriptions to select from.

## CARE 3.1 integration and workspaces

A CARE 3.1 backend integration brought referral, immunisation, procedure, workspace and configurable-action support into the development branch. It also included questionnaire revisions and scoped access, tag expiry, value-set composition and scheduling changes. A related integration merged into a separate integration branch; these merges are not, on their own, evidence of a production release.

The workspace studio gained a visual canvas, layout presets and previews for encounter and clinical-history pages. This gives people designing a workspace a way to see the layout they are building. Encounter pages also received full-screen navigation work.

## Reusing and managing questionnaires

Staff filling a questionnaire can copy compatible answers from their latest completed response and undo the copy if needed. Questionnaire lists gained a subject-type filter and response-template management, helping users find and manage forms for the relevant subject.

Backend fixes addressed conditional questions based on coded answers, duplicate questionnaire slugs and the selection of inactive value sets. These changes sit alongside the broader 3.1 questionnaire work, helping the choices and conditions in forms behave as intended.

## Patient search, pharmacy and inventory

Patient search was unified across CARE, with support for identifiers, phone numbers and scanning. Encounter lists and the Search Patients page adopted a consistent search experience. All Encounters also gained an encounter-class filter and combined search; account lists gained a corresponding filter backed by the server.

Pharmacy workflows gained multi-prescription printing. Inventory screens and internal supply choices now respect a location's inventory usage, connecting those workflows to how a facility has configured its locations.

Billing changes focused on keeping account and invoice information consistent. The backend preserves existing invoice items when attaching an account, calculates account totals from eligible invoices, and handles concurrent billing changes and retries more safely. Loading of charge items and invoices was also optimised.

## Reports, access and operations

Report templates gained additional clinical data points, and facility print templates moved to a dedicated settings page. Report rendering and printable previews also received security hardening.

For administrators, backend work strengthened token revocation and added authenticator-app verification and rate limits for admin sign-in. Frontend admin routes gained a superuser guard. Failed backend batches now roll back rather than leaving partial changes.

The backend gained configurable Prometheus-style metrics for monitoring. Frontend runtime configuration and published build bundles allow a build to be reused across deployments. Other fixes included handling facility slugs of 50 characters, alongside smaller frontend fixes, dependency updates and test and continuous integration work.

November's merged work continues the groundwork for CARE 3.1 while improving workflows across patient care and facility operations. Its availability will depend on how the respective changes move through integration and deployment.
