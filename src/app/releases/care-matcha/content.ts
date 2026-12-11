export type Demo = {
  slug: string
  title: string
  text: string
}

export type Card = {
  title: string
  text: string
}

export type Chapter = {
  id: string
  number: string
  name: string
  title: string
  lead: string
  demos: Demo[]
  cards?: Card[]
}

export const chapters: Chapter[] = [
  {
    id: 'clinical',
    number: '01',
    name: 'Clinical care',
    title: 'From the front desk to the bedside.',
    lead: 'Find any patient, admit them on one screen and keep every bed, referral, vaccine and safety alert in view.',
    demos: [
      {
        slug: 'admission',
        title: 'One-screen admission',
        text: 'Admit, assign a bed, pick the care team and open an account. One form.',
      },
      {
        slug: 'cmdk-search',
        title: 'Global search',
        text: 'Press ⌘K on any screen and jump straight to any patient.',
      },
      {
        slug: 'bed-board',
        title: 'Bed board',
        text: 'Every ward and every bed. Occupied, vacant and reserved, at a glance.',
      },
      {
        slug: 'full-screen-encounter',
        title: 'Full-screen encounters',
        text: 'The whole encounter and nothing else. Built for the bedside.',
      },
      {
        slug: 'referrals',
        title: 'Referrals',
        text: 'Hand off care between facilities and teams, with the conversation attached.',
      },
      {
        slug: 'immunizations',
        title: 'Immunizations',
        text: 'Policies become schedules. Due and overdue doses, tracked for every patient.',
      },
      {
        slug: 'detected-issues',
        title: 'Detected issues',
        text: 'Drug interactions and allergy clashes, flagged on the encounter next to the orders they concern.',
      },
      {
        slug: 'procedures',
        title: 'Procedures',
        text: 'Structured procedure records, captured inside any form.',
      },
    ],
  },
  {
    id: 'forms',
    number: '02',
    name: 'Forms',
    title: 'Forms that act.',
    lead: 'Build them visually, fill them faster, and let them do the follow-up.',
    demos: [
      {
        slug: 'questionnaire-studio',
        title: 'Questionnaire Studio',
        text: 'Design clinical forms visually, with a live preview as you build.',
      },
      {
        slug: 'questionnaire-actions',
        title: 'Questionnaire Actions',
        text: 'Submit a form and it does the follow-up: warnings, priority, orders, tags.',
      },
      {
        slug: 'form-filling',
        title: 'Copy the last response',
        text: 'Start from the last response and change only what’s new.',
      },
      {
        slug: 'drafts',
        title: 'Drafts',
        text: 'Get pulled away mid-form? Your answers are saved as a draft, right where you left them.',
      },
      {
        slug: 'amend',
        title: 'Amend',
        text: 'Correct a submitted form. The original stays on record, marked as replaced.',
      },
      {
        slug: 'form-templates',
        title: 'Form templates',
        text: 'Save the text you write every day once. Insert it into any form in a keystroke.',
      },
      {
        slug: 'forms-for-anything',
        title: 'Forms for everything',
        text: 'Fill a form for a facility, a ward or a device, not only for a patient.',
      },
    ],
  },
  {
    id: 'workspaces',
    number: '03',
    name: 'Workspaces',
    title: 'One encounter. Shaped for every bedside.',
    lead: 'Workspace Studio composes the encounter screen from clinical widgets. Six teams, six layouts, the same patient record.',
    demos: [
      {
        slug: 'workspace-studio',
        title: 'Workspace Studio',
        text: 'Compose the encounter screen from clinical widgets. Per role, per department.',
      },
      {
        slug: 'ws-teleicu',
        title: 'TeleICU',
        text: 'A live bedside camera with the monitor one click away, vitals and alerts down both sides.',
      },
      {
        slug: 'ws-wardround',
        title: 'Ward round',
        text: 'Vitals trends, fluid balance, medicines due and forms to fill, on one screen.',
      },
      {
        slug: 'ws-opd',
        title: 'OPD consultation',
        text: 'Summary, symptoms, diagnoses and prescriptions, where the doctor looks first.',
      },
      {
        slug: 'ws-emergency',
        title: 'Emergency',
        text: 'Allergies and safety alerts first, then vitals, STAT orders and the working diagnosis.',
      },
      {
        slug: 'ws-specialty',
        title: 'Mother & child clinic',
        text: 'Mother and birth details, growth charts, milestones, feeding and every vaccine dose.',
      },
    ],
  },
  {
    id: 'operations',
    number: '04',
    name: 'Operations',
    title: 'Labs, pharmacy, printing and scheduling.',
    lead: 'Tightened end to end, from the appointment to the printout.',
    demos: [
      {
        slug: 'schedule-encounter',
        title: 'Schedule-driven encounters',
        text: 'The appointment fills in the encounter: type, department, care team and form.',
      },
      {
        slug: 'diagnostics',
        title: 'Diagnostics',
        text: 'Scan, label and collect specimens for many tests in one batch.',
      },
      {
        slug: 'medications',
        title: 'Medications',
        text: 'Prescriptions, administration and dispensing, rebuilt into clear tabs.',
      },
      {
        slug: 'printouts',
        title: 'Printouts',
        text: 'Crisp PDFs for invoices, prescriptions, slips and reports, from your own templates.',
      },
    ],
  },
  {
    id: 'look',
    number: '05',
    name: 'A new look',
    title: 'A friendlier front door.',
    lead: 'A new sign-in, a facility overview that works for you, and appearance settings for everyone.',
    demos: [
      {
        slug: 'sign-in',
        title: 'A new front door',
        text: 'A new sign-in, landing page and dashboard.',
      },
      {
        slug: 'facility-overview',
        title: 'Facility overview',
        text: 'Your facility at a glance, with the links your team uses every day.',
      },
      {
        slug: 'appearance',
        title: 'Appearance and accessibility',
        text: 'Colour-blind palettes, higher contrast and larger text, chosen by each user.',
      },
    ],
  },
  {
    id: 'plugins',
    number: '06',
    name: 'Plugins',
    title: 'Extend CARE without forking it.',
    lead: 'Install plugins at runtime from the App Store, and add new question types, workspace widgets and integrations.',
    demos: [
      {
        slug: 'app-store-3-1',
        title: 'App Store',
        text: 'Browse, install and configure plugins from inside CARE. No rebuild, no redeploy.',
      },
      {
        slug: 'questionnaire-plugin',
        title: 'Questionnaire plugins',
        text: 'Plugins add new question types to any form, right inside Questionnaire Studio.',
      },
      {
        slug: 'vision-prescription',
        title: 'Vision prescription',
        text: 'Spectacle and contact-lens prescriptions for each eye, saved as structured FHIR data.',
      },
      {
        slug: 'dental',
        title: 'Dental chart',
        text: 'An interactive odontogram. Tap a tooth, record its condition, save it with the encounter.',
      },
      {
        slug: 'pressure-sore',
        title: 'Pressure sore chart',
        text: 'Tap the body map, record each sore’s size, exudate and tissue, and see them charted.',
      },
      {
        slug: 'io-balance',
        title: 'Intake and output balance',
        text: 'Chart fluid intake and output through the day, and see the balance at a glance.',
      },
      {
        slug: 'ws-teleicu',
        title: 'Workspace plugins',
        text: 'Plugins add widgets to Workspace Studio. Here, a camera plugin puts the live bedside feed in the TeleICU workspace.',
      },
      {
        slug: 'build-on-care',
        title: 'Build on CARE',
        text: 'Scaffolds, plugin docs, AI coding skills and reference plugins, in one place.',
      },
    ],
    cards: [
      {
        title: 'Virtual encounters, powered by Zoom',
        text: 'Switch any schedule to a video call. The doctor gets a Join button on the appointment; the patient gets a secure link with a passcode.',
      },
      {
        title: 'Google Analytics and Microsoft Clarity',
        text: 'Understand how CARE is used. GA4 sees page shapes only, never patient IDs, names or searches. Add a project ID in Admin › Apps.',
      },
    ],
  },
  {
    id: 'ai',
    number: '07',
    name: 'CARE AI',
    title: 'AI drafts. Humans decide. CARE records.',
    lead: 'AI that works inside the clinical workflow, on the patient’s record, with the care team in control.',
    demos: [
      {
        slug: 'filly',
        title: 'Filly',
        text: 'Talk to your patient. Filly fills the form. You review, fix and save.',
      },
      {
        slug: 'ai-vision',
        title: 'Vision',
        text: 'Upload a lab report or a registration form. The fields fill themselves, ready to review.',
      },
    ],
    cards: [
      {
        title: 'Care Ask',
        text: 'A copilot on every encounter. Ask what changed, which labs were abnormal, or for today’s patient instructions.',
      },
      {
        title: 'Care Widgets',
        text: 'AI cards inside the chart: a cited encounter brief, ranked risks, and scores like NEWS2.',
      },
      {
        title: 'AI Discharge Summary',
        text: 'Drafted from the actual hospital stay, then reviewed and signed by the doctor.',
      },
    ],
  },
]

export const actionRules = [
  {
    when: 'SpO2 is below 92%',
    then: [
      'Set encounter priority to Urgent',
      'Show “Escalate to the doctor on duty”',
    ],
  },
  {
    when: 'Last meal was under 6 hours ago',
    then: [
      'Show “Patient is not fasting for surgery”',
      'Set encounter priority to ASAP',
    ],
  },
  {
    when: 'Fall-risk score is 45 or more',
    then: [
      'Tag encounter “High fall risk”',
      'Show “Bed rails up, call bell in reach”',
    ],
  },
  {
    when: 'HbA1c is 6.5% or higher',
    then: ['Tag patient “Diabetes”', 'Show “Refer to the NCD clinic”'],
  },
  {
    when: 'Pregnancy test is positive',
    then: ['Tag patient “Antenatal”', 'Tag encounter “First ANC visit”'],
  },
  {
    when: 'Child is under 5 and MUAC is below 11.5 cm',
    then: [
      'Tag patient “Severe acute malnutrition”',
      'Set encounter priority to Urgent',
    ],
  },
]

export const releaseNumbers = [
  { value: '487', label: 'commits to develop' },
  { value: '127', label: 'new features' },
  { value: '115', label: 'fixes and polish' },
  { value: '35+', label: 'contributors' },
]

export const careToday = [
  { value: '4.7M', label: 'patient-care records' },
  { value: '1.9M', label: 'patients' },
  { value: '3,456', label: 'facilities' },
  { value: '20,375', label: 'care-team users' },
]

export const platform: Card[] = [
  {
    title: 'Deploy once, configure anywhere',
    text: 'One build serves every state. Settings load at runtime.',
  },
  {
    title: 'A new router',
    text: 'Every link type-checked. Back restores your scroll.',
  },
  {
    title: 'Plugins go further',
    text: 'New slots, and plugins can hide or replace core links.',
  },
  {
    title: 'Tags that expire',
    text: 'Time-bound patient tags drop off on their own.',
  },
  {
    title: 'Two-factor admin',
    text: 'The admin site now asks for a second factor.',
  },
  {
    title: 'Sessions end cleanly',
    text: 'Tokens are revoked the moment you sign out.',
  },
  {
    title: 'Rate limits',
    text: 'Repeated attempts are slowed down at the door.',
  },
  {
    title: 'Private error reports',
    text: 'Request bodies never leave the server.',
  },
]

export const thanks: Card[] = [
  {
    title: 'Partners',
    text: 'Who take CARE to hospitals and health systems.',
  },
  { title: 'Doctors', text: 'Who tell us what the bedside really needs.' },
  {
    title: 'Contributors',
    text: 'Who write, review and test every change.',
  },
  {
    title: 'Collaborators',
    text: 'Who build plugins, deploy and share back.',
  },
]

export const contributors = [
  'Abhimanyu Rajeesh',
  'Abhist',
  'Adityasagar R',
  'Amjith Titus',
  'Ananya Gupta',
  'Anurag Das',
  'Ayush Ojha',
  'Bodhish Thomas',
  'Chen-Yang Su',
  'Dangi',
  'Darshan P Pawar',
  'Gigin George',
  'Jack Scotti',
  'Jacob John Jeevan',
  'Jesbin',
  'Khavin Shankar',
  'Mani Kumar',
  'Mohammed Nihal',
  'Muhammed Navas',
  'Musammil Vilayil',
  'Nandkishor R',
  'Nayak Siddanth',
  'Nikhila C',
  'Parmeet Kaur',
  'Prafful Sharma',
  'Prassu',
  'Priyadharshini S',
  'Priyanka Negi',
  'Rajdeekshith',
  'Rithvik Nishad',
  'Shivank Kacker',
  'Vignesh Hari',
  'Vinu TV',
  'Vulpeeharini',
  'Yaswanth Kumar Bethu',
  'iota',
]
