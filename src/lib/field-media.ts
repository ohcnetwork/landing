export interface FieldScene {
  image: string
  video?: string
  alt: string
  location: string
}

export const field = {
  hospital: {
    image: '/field/ramgarh-visit.webp',
    video: '/field/ramgarh-visit.mp4',
    alt: 'Doctors and the CARE team reviewing a workflow together on a laptop',
    location: 'Sadar Hospital, Ramgarh, Jharkhand',
  },
  imphal: {
    image: '/field/jnims-imphal.webp',
    alt: 'The team discussing CARE around a table in the hospital’s TeleICU hub',
    location: 'JNIMS, Imphal, Manipur',
  },
  teleicu: {
    image: '/field/teleicu-ranchi.webp',
    video: '/field/teleicu-ranchi.mp4',
    alt: 'A doctor explaining how remote rounds work at the TeleICU hub',
    location: 'TeleICU hub, Ranchi, Jharkhand',
  },
  clinic: {
    image: '/field/ramgarh-phc.webp',
    video: '/field/ramgarh-phc.mp4',
    alt: 'A health worker using a stethoscope and cuff to check blood pressure',
    location: 'Bazar Tand Urban PHC, Ramgarh, Jharkhand',
  },
  subcentre: {
    image: '/field/marangmarcha.webp',
    video: '/field/marangmarcha.mp4',
    alt: 'The team visits the Marangmarcha health centre and walks through its courtyard',
    location: 'Marangmarcha Health Sub Centre, Jharkhand',
  },
  lab: {
    image: '/field/ramgarh-lab.webp',
    video: '/field/ramgarh-lab.mp4',
    alt: 'A technician collecting a printout from a laboratory analyser',
    location: 'Sadar Hospital laboratory, Ramgarh, Jharkhand',
  },
  bhutan: {
    image: '/blog/activities/care-live-in-bhutan/cover.jpg',
    alt: 'The OHC team outdoors during a visit to Bhutan for the national home care grid',
    location: 'Home care grid, Bhutan',
  },
  oxygen: {
    image: '/field/oxygen-control-room.webp',
    video: '/field/oxygen-control-room.mp4',
    alt: 'A team following oxygen supply and demand on the CARE dashboard',
    location: 'Oxygen control room, Kerala, 2021',
  },
  response: {
    image: '/field/response-team.webp',
    alt: 'Four members of a rapid response team standing beside their ambulance',
    location: 'Rapid response team, Kerala, 2021',
  },
  transport: {
    image: '/field/oxygen-transport.webp',
    alt: 'Two orange tankers waiting to transport medical oxygen',
    location: 'Oxygen transport, Kerala, 2021',
  },
  ward: {
    image: '/field/treatment-centre.webp',
    video: '/field/treatment-centre.mp4',
    alt: 'Rows of beds in a temporary COVID-19 ward and staff organising medical supplies',
    location: 'COVID-19 care centre, Ernakulam, 2021',
  },
  oxygenLines: {
    image: '/field/oxygen-lines.webp',
    video: '/field/oxygen-lines.mp4',
    alt: 'A close look at the pipes, valves and rows of cylinders supplying oxygen to the care centre',
    location: 'Medical oxygen supply, Ernakulam, 2021',
  },
  office: {
    image: '/field/temporary-office.webp',
    alt: 'Staff working at laptops in the temporary control room at the BPCL centre',
    location: 'BPCL control room, Ernakulam, 2021',
  },
  devDay: {
    image: '/blog/activities/dev-days-ernakulam-calicut/cover.jpg',
    alt: 'Developers gathered for an OHC and GitHub workshop in Ernakulam',
    location: 'Dev Day, Ernakulam, 2026',
  },
  indiaFoss: {
    image: '/blog/activities/indiafoss-2026/care-stall.jpg',
    alt: 'The team standing behind the CARE stall at IndiaFOSS',
    location: 'IndiaFOSS, Bengaluru, 2026',
  },
  homeCare: {
    image: '/blog/activities/care-live-in-bhutan/demonstration.jpg',
    alt: 'A group gathered around a laptop for a demonstration of CARE for palliative care',
    location: 'Palliative care demonstration, Bhutan, 2026',
  },
  centre: {
    image: '/field/family-health-centre.webp',
    alt: 'An ambulance parked at the entrance to a family health centre in Kerala',
    location: 'Family health centre, Kerala, 2021',
  },
} satisfies Record<string, FieldScene>
