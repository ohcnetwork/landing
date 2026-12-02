export type Demo = {
  slug: string
  title: string
  seconds: number
  description: string
}

export const demoGroups: { name: string; demos: Demo[] }[] = [
  {
    name: 'Forms & workspaces',
    demos: [
      {
        slug: 'questionnaire-studio',
        title: 'Questionnaire Studio',
        seconds: 25,
        description:
          'Build a form that asks a follow-up question only when a patient answers yes. Try both answers in the live preview.',
      },
      {
        slug: 'workspace-studio',
        title: 'Workspace Studio',
        seconds: 22,
        description:
          'Arrange clinical widgets and preview the layout as you go. Then open an encounter to see the workspace your team will use.',
      },
      {
        slug: 'questionnaire-actions',
        title: 'Questionnaire Actions',
        seconds: 27,
        description:
          'Set a rule for a pre-procedure form. An answer about the patient’s last meal can show a warning and raise the encounter priority.',
      },
      {
        slug: 'form-filling',
        title: 'Repeat assessments',
        seconds: 15,
        description:
          'Start with the patient’s last response, update the value that changed and insert a reusable note before submitting.',
      },
      {
        slug: 'forms-for-anything',
        title: 'Forms for locations',
        seconds: 20,
        description:
          'Complete a safety checklist for an intensive care unit. The response lives with the location, where the next shift can find it.',
      },
    ],
  },
  {
    name: 'Clinical care',
    demos: [
      {
        slug: 'admission',
        title: 'One-screen admission',
        seconds: 28,
        description:
          'Choose a department, care team, bed and billing account on one form, then open the new inpatient encounter.',
      },
      {
        slug: 'cmdk-search',
        title: 'Global patient search',
        seconds: 13,
        description:
          'Open patient search with a keyboard shortcut. Look up a patient and jump straight to their record.',
      },
      {
        slug: 'bed-board',
        title: 'Ward bed board',
        seconds: 18,
        description:
          'Open a ward to see which beds are occupied, vacant or reserved. Select a bed to inspect its details.',
      },
      {
        slug: 'full-screen-encounter',
        title: 'Full-screen encounters',
        seconds: 18,
        description:
          'Expand an encounter from the patient list, work in the full-screen view and return to the list when you’re done.',
      },
      {
        slug: 'referrals',
        title: 'Patient referrals',
        seconds: 23,
        description:
          'Start a referral during an encounter. Choose the receiving facility and send the clinical information its team needs.',
      },
      {
        slug: 'immunizations',
        title: 'Immunization schedules',
        seconds: 21,
        description:
          'Apply an immunization policy, check which doses are due or overdue, and record a dose against the patient’s schedule.',
      },
      {
        slug: 'detected-issues',
        title: 'Medication safety alerts',
        seconds: 20,
        description:
          'Link a clinical concern to a prescription and see the alert alongside the affected medication.',
      },
      {
        slug: 'procedures',
        title: 'Procedure records',
        seconds: 20,
        description:
          'Record a procedure from an encounter form so its status and details become part of the patient’s clinical history.',
      },
    ],
  },
  {
    name: 'Operations',
    demos: [
      {
        slug: 'diagnostics',
        title: 'Batch specimen collection',
        seconds: 24,
        description:
          'Select several requests from the lab queue. Record specimen identifiers and quantities, then mark the batch as collected.',
      },
      {
        slug: 'medications',
        title: 'Medication review',
        seconds: 21,
        description:
          'Move between prescriptions, active medicines, administration records and dispensing history within the same encounter.',
      },
      {
        slug: 'printouts',
        title: 'Print templates',
        seconds: 25,
        description:
          'Preview a patient invoice as a PDF, then open the facility’s print settings to customize the invoice template.',
      },
      {
        slug: 'schedule-encounter',
        title: 'Schedule-driven encounters',
        seconds: 25,
        description:
          'Start a consultation from an appointment. The schedule supplies the encounter type, department, care team and assessment form.',
      },
    ],
  },
  {
    name: 'Experience',
    demos: [
      {
        slug: 'sign-in',
        title: 'Signing in',
        seconds: 18,
        description:
          'See the patient and staff sign-in options, then follow a staff member into their facility.',
      },
      {
        slug: 'facility-overview',
        title: 'Facility overview',
        seconds: 22,
        description:
          'Open the facility dashboard and pin a frequently used link so the team can get back to it quickly.',
      },
      {
        slug: 'appearance',
        title: 'Appearance & accessibility',
        seconds: 18,
        description:
          'Try color-vision palettes, turn up the contrast or increase the text size to suit the person using Care.',
      },
    ],
  },
]
