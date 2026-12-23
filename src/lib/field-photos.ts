/**
 * Field photographs from the COVID-19 response in Ernakulam district, Kerala
 * (May 2021), where CARE coordinated beds, oxygen and ambulance shifts.
 * Each lives in /public/home/photos as `<name>-800.webp` and
 * `<name>-1600.webp` (the long edge capped at 1600px).
 */
export const fieldPhotos = {
  'ambulance-handover': {
    w: 6624,
    h: 4416,
    alt: 'Two health workers in PPE wheel a patient on a stretcher out of a 108 ambulance at night',
  },
  'triage-team': {
    w: 6472,
    h: 4315,
    alt: 'A triage team in PPE gathers around a patient on a trolley beside a bedside monitor',
  },
  'ward-corridor': {
    w: 6667,
    h: 4445,
    alt: 'Two health workers in PPE push a patient on a trolley down a hospital corridor',
  },
  'rapid-response-team': {
    w: 7952,
    h: 5304,
    alt: 'Four members of a rapid response team, in masks, stand in front of their ambulance',
  },
  'help-desk': {
    w: 4000,
    h: 6000,
    alt: 'A health worker in a face shield and mask staffs a COVID help desk, an ambulance parked behind',
  },
  'isolation-ward': {
    w: 6720,
    h: 4480,
    alt: 'A bilingual sign in English and Malayalam points to a corona isolation ward',
  },
  'war-room': {
    w: 6720,
    h: 4480,
    alt: 'Staff at rows of desks in the district war room, under a video wall of live CARE dashboards',
  },
  'war-room-wide': {
    w: 6720,
    h: 4480,
    alt: 'The district war room: rows of workstations facing a wall of live dashboards',
  },
  'oxygen-dashboard': {
    w: 4176,
    h: 2784,
    alt: 'A CARE dashboard on the war room wall showing liquid oxygen stock, burn rate and time to empty',
  },
  'oxygen-tankers': {
    w: 6720,
    h: 4480,
    alt: 'Police officers and coordinators walk past two orange liquid oxygen tankers parked by the road',
  },
  'oxygen-road': {
    w: 6301,
    h: 4201,
    alt: 'A liquid oxygen tanker on a tree-lined road',
  },
  'volunteer-laptop': {
    w: 4176,
    h: 2784,
    alt: 'A volunteer in a mask enters patient details into CARE on a laptop in a temporary control room',
  },
  'control-room': {
    w: 6720,
    h: 4480,
    alt: 'Volunteers and staff at laptops in a temporary control room set up in a school',
  },
  'control-room-desks': {
    w: 6720,
    h: 4480,
    alt: 'Volunteers working at desks in a sunlit temporary control room',
  },
  'phc-gate': {
    w: 4160,
    h: 6240,
    alt: 'The gate of a panchayat family health centre in Kerala, with patients arriving on scooters',
  },
  'phc-front': {
    w: 6240,
    h: 4160,
    alt: 'The front of a panchayat family health centre, with staff at the entrance and scooters parked outside',
  },
  'phc-ambulance': {
    w: 6240,
    h: 4160,
    alt: 'An ambulance parked in front of a panchayat family health centre',
  },
  'oxygen-beds': {
    w: 6720,
    h: 4480,
    alt: 'Rows of beds with oxygen lines in a school auditorium turned into a treatment centre',
  },
  'oxygen-lines': {
    w: 6720,
    h: 4480,
    alt: 'Oxygen flow meters mounted along a wall above a row of beds in a field hospital',
  },
  'field-hospital-build': {
    w: 6577,
    h: 4385,
    alt: 'A large shed being fitted out with bed partitions for a new field hospital',
  },
} as const

export type FieldPhotoName = keyof typeof fieldPhotos
