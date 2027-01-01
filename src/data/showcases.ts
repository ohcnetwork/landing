/**
 * Talks, demos, films, decks and press about CARE, for /showcases and the
 * home page highlight. Every link here was checked when it was added
 * (December 2026). Add new items at the top of their list, newest first.
 *
 * YouTube posters live in /public/showcases/yt/<id>.jpg so that nothing
 * loads from YouTube until a visitor presses play.
 */

export type ShowcaseMedia =
  | { kind: 'youtube'; id: string; poster?: string }
  | { kind: 'film'; src: string; poster: string; duration: string }
  | { kind: 'image'; src: string; alt: string; position?: string }
  /** A typeset cover, for items with no picture of their own. */
  | { kind: 'cover'; label: string; sub?: string }

export interface Talk {
  title: string
  kind: 'Keynote' | 'Talk' | 'Panel' | 'Demo' | 'Livestream' | 'Launch'
  event: string
  place?: string
  speakers?: string
  date: string
  summary: string
  href: string
  linkLabel: string
  external?: boolean
  media: ShowcaseMedia
}

export interface Video {
  title: string
  kind: 'Demo' | 'Film' | 'Field story' | 'Walkthrough'
  by: string
  date?: string
  summary: string
  media: ShowcaseMedia
  /** For videos hosted elsewhere (Loom, Vimeo): opens in a new tab. */
  href?: string
  duration?: string
}

export interface Deck {
  title: string
  context: string
  date?: string
  href: string
}

/** The deck's own share image, saved from decks.ohc.network/<path>/og.png. */
export const deckImage = (href: string) =>
  `/showcases/decks/${href.replace(/\/$/, '').split('/').pop()}.jpg`

export interface PressItem {
  title: string
  publisher: string
  date?: string
  summary: string
  href: string
  /** A photo of what the piece is about, from our own field photography. */
  image: { src: string; alt: string }
}

const yt = (id: string) => `/showcases/yt/${id}.jpg`

/* ------------------------------------------------------------------ talks */

export const talks: Talk[] = [
  {
    title: 'CARE Matcha Demo Day',
    kind: 'Demo',
    event: 'CARE 3.1 launch',
    place: 'Online',
    speakers: 'The CARE team',
    date: 'December 2026',
    summary:
      'A live tour of CARE 3.1: admissions, forms that act, encounter workspaces, plugins and CARE AI, with the launch keynote.',
    href: 'https://decks.ohc.network/core/care-3-1-keynote/',
    linkLabel: 'Open the keynote deck',
    external: true,
    media: {
      kind: 'image',
      src: '/events/care-matcha/matcha-demo-day.jpg',
      alt: 'CARE Matcha Demo Day',
      position: 'object-left',
    },
  },
  {
    title: 'From Pull Requests to Patients',
    kind: 'Talk',
    event: 'IndiaFOSS 2026',
    place: 'Bengaluru',
    speakers: 'Bodhish Thomas',
    date: 'September 2026',
    summary:
      'How CARE grew from a COVID-19 war room into a Digital Public Good, and the community, governance and funding work it takes to sustain it.',
    href: 'https://decks.ohc.network/talks/pull-requests-to-patients/',
    linkLabel: 'Open the deck',
    external: true,
    media: {
      kind: 'image',
      src: '/field/care-stall-team.webp',
      alt: 'The OHC team at the CARE stall at IndiaFOSS 2026',
      position: 'object-[50%_30%]',
    },
  },
  {
    title: 'CARE and Filly at the CAIK first cohort',
    kind: 'Panel',
    event: 'Centre for AI in Keralam',
    place: 'Thiruvananthapuram',
    speakers: 'Bodhish Thomas',
    date: 'September 2026',
    summary:
      'CARE and its ambient clinical documentation assistant, shown to the first acceleration cohort of Kerala’s AI centre.',
    href: '/blog/ohc-joins-caik-first-cohort-2026',
    linkLabel: 'Read the story',
    media: {
      kind: 'image',
      src: '/field/caik-minister-demo.webp',
      alt: 'The OHC team demonstrates Filly to P K Kunhalikutty, Kerala’s Minister for Industries and Information Technology, in Thiruvananthapuram',
      position: 'object-[50%_40%]',
    },
  },
  {
    title: 'Open healthcare on the GitHub Universe main stage',
    kind: 'Keynote',
    event: 'GitHub Universe 2025',
    place: 'San Francisco',
    speakers: 'Bodhish Thomas and Jigin Chandi George',
    date: 'October 2025',
    summary:
      'How an open-source, AI-assisted hospital platform built on GitHub serves health systems for millions of people in India.',
    href: 'https://www.xataka.com.br/informatica/quando-codigo-aberto-salva-vidas-open-source-e-ia-aceleram-gestao-hospitalar-para-milhoes-na-india',
    linkLabel: 'Read the coverage',
    external: true,
    media: {
      kind: 'image',
      src: '/field/gh-devs-women.webp',
      alt: 'Three CARE engineers lean in over a laptop, in a still from the GitHub film',
      position: 'object-[50%_20%]',
    },
  },
  {
    title: 'Better healthcare tools for everyone!',
    kind: 'Talk',
    event: 'COSCUP 2025',
    place: 'Taipei',
    speakers: 'Vysakh Premkumar',
    date: 'August 2025',
    summary:
      'From a COVID-19 tool for ICU beds and oxygen in Kerala to TeleICUs in rural districts and a statewide palliative care grid.',
    href: 'https://pretalx.coscup.org/coscup-2025/talk/PTURTS/',
    linkLabel: 'See the talk',
    external: true,
    media: {
      kind: 'image',
      src: '/field/gh-monitor-close.webp',
      alt: 'A bedside monitor showing a patient’s vitals in an ICU',
    },
  },
  {
    title: 'Launching the Kerala Palliative Care Grid',
    kind: 'Launch',
    event: 'Kerala Palliative Care Grid launch',
    place: 'Kochi',
    date: 'June 2025',
    summary:
      'At a launch presided over by the Chief Minister of Kerala, more than 3,000 people from palliative care units, NGOs and student volunteers saw CARE demonstrated.',
    href: '/blog/pharmacy-module-and-kerala-care-scale',
    linkLabel: 'Read the story',
    media: {
      kind: 'image',
      src: '/field/arike-departure.webp',
      alt: 'An Arike nurse leaves the office for a home visit',
    },
  },
  {
    title: 'CARE’s new architecture at the UN',
    kind: 'Demo',
    event: 'UN Open Source Week 2025',
    place: 'United States',
    speakers: 'Bodhish Thomas',
    date: 'June 2025',
    summary:
      'A demonstration of CARE and its FHIR-aligned architecture, given while mentoring at the UN Tech Over Hackathon.',
    href: '/blog/pharmacy-module-and-kerala-care-scale',
    linkLabel: 'Read the story',
    media: {
      kind: 'image',
      src: '/field/review-audience-wide.webp',
      alt: 'Doctors at JNIMS watch a CARE demo of the consultation view',
    },
  },
  {
    title: 'Open Source Friday with Open Healthcare Network',
    kind: 'Livestream',
    event: 'GitHub Open Source Friday',
    speakers: 'Bodhish Thomas',
    date: 'GitHub livestream',
    summary:
      'A conversation on GitHub’s livestream about building CARE in the open with hundreds of contributors.',
    href: 'https://www.youtube.com/watch?v=ukMuK_eq8Rw',
    linkLabel: 'Watch on YouTube',
    external: true,
    media: { kind: 'youtube', id: 'ukMuK_eq8Rw', poster: yt('ukMuK_eq8Rw') },
  },
  {
    title: 'CoronaSafe Network',
    kind: 'Talk',
    event: 'FOSS United meetup',
    place: 'Online',
    speakers: 'Bodhish Thomas',
    date: 'May 2021',
    summary:
      'How volunteers built the open-source platform behind Kerala’s COVID-19 war rooms, as the second wave hit.',
    href: 'https://forum.fossunited.org/t/foss-meetup-may-2021/671',
    linkLabel: 'See the meetup',
    external: true,
    media: {
      kind: 'image',
      src: '/home/photos/oxygen-road-800.webp',
      alt: 'An oxygen tanker on the road in Kerala, 2021',
    },
  },
]

/* ----------------------------------------------------------- highlight */

export const highlight = {
  title: 'Satya Nadella on Open Healthcare Network',
  quote: 'It’s fantastic to see what they’re doing',
  text: 'In a keynote, Microsoft’s Chairman and CEO points to the open-source EMR and TeleICU that Open Healthcare Network built with the 10BedICU project, a community born on GitHub.',
  film: {
    src: '/home/today/satya.mp4',
    poster: '/home/today/satya.webp',
    captions: '/home/today/satya.vtt',
    duration: '0:33',
  },
  href: 'https://www.youtube.com/watch?v=_qiFWr6adAc',
}

/* ------------------------------------------------------- product demos */

export const demos: Video[] = [
  {
    title: 'CARE 3.1 Matcha, a product walkthrough',
    kind: 'Walkthrough',
    by: 'Open Healthcare Network',
    date: 'December 2026',
    summary: 'The new admission flow, encounter workspaces and forms in 3.1.',
    media: {
      kind: 'image',
      src: '/field/care-walkthrough.webp',
      alt: 'An encounter in CARE 3.1 with allergy and drug interaction alerts',
    },
    href: '/releases/care-matcha',
  },
  {
    title: 'How to build healthcare apps on CARE',
    kind: 'Walkthrough',
    by: 'Open Healthcare Network',
    summary:
      'A developer tour of extending CARE with plugins, forms and open APIs.',
    media: {
      kind: 'image',
      src: '/showcases/video/build-on-care.jpg',
      alt: 'The first frame of the walkthrough',
    },
    href: 'https://www.loom.com/share/524a50d9b57142d7853c3acf35035250',
  },
  {
    title: 'TeleICU demo at the launch of 10BedICU in Assam',
    kind: 'Demo',
    by: '10BedICU',
    date: '2023',
    summary:
      'Hub doctors follow district ICU patients live, with cameras, monitors and the CARE record side by side.',
    media: { kind: 'youtube', id: 'Z69cNgOii6Y', poster: yt('Z69cNgOii6Y') },
  },
  {
    title: 'CARE overview',
    kind: 'Demo',
    by: 'Open Healthcare Network',
    date: 'June 2023',
    summary:
      'A walkthrough of patients, facilities, consultations and ICU monitoring in CARE 2.',
    media: { kind: 'youtube', id: '0Lu9ecUWqYQ', poster: yt('0Lu9ecUWqYQ') },
  },
  {
    title: 'MediSpeak, bilingual speech to the record',
    kind: 'Demo',
    by: 'MediSpeak',
    date: 'October 2023',
    summary:
      'A conversation in Malayalam and English fills in the EMR form, the start of voice notes in CARE.',
    media: {
      kind: 'image',
      src: '/showcases/video/medispeak-demo.jpg',
      alt: 'MediSpeak filling an EMR form from a conversation',
    },
    href: 'https://vimeo.com/878532555',
  },
  {
    title: 'The first CoronaSafe demo',
    kind: 'Demo',
    by: 'CoronaSafe Network',
    date: 'April 2020',
    summary:
      'The very first walkthrough, weeks into Kerala’s COVID-19 response.',
    media: { kind: 'youtube', id: 'gNZqeAAs3aM', poster: yt('gNZqeAAs3aM') },
  },
]

/* --------------------------------------------------------------- films */

export const films: Video[] = [
  {
    title: 'A district hospital on CARE: Ramgarh, Jharkhand',
    kind: 'Film',
    by: 'Open Healthcare Network',
    summary: 'Registration to discharge on one record, at Sadar Hospital.',
    media: {
      kind: 'film',
      src: '/home/today/ramgarh-film.mp4',
      poster: '/home/today/ramgarh-film.webp',
      duration: '2:00',
    },
  },
  {
    title: 'A palliative care nurse’s day with CARE, Kerala',
    kind: 'Film',
    by: 'Open Healthcare Network',
    summary:
      'Home visits with Arike, and voice notes in the nurse’s own language.',
    media: {
      kind: 'film',
      src: '/home/today/arike-film.mp4',
      poster: '/home/today/arike-film.webp',
      duration: '1:30',
    },
  },
  {
    title: 'Improving healthcare in India',
    kind: 'Film',
    by: 'GitHub',
    summary: 'A short from GitHub on how open source widens access to care.',
    media: { kind: 'youtube', id: '7kU4-9iC1kg', poster: yt('7kU4-9iC1kg') },
  },
  {
    title: 'The 10BedICU project in Nagaland',
    kind: 'Field story',
    by: '10BedICU',
    summary:
      'Ten-bed ICUs on CARE TeleICU reach the remote districts of Nagaland.',
    media: { kind: 'youtube', id: 'lMTrirp__SI', poster: yt('lMTrirp__SI') },
  },
  {
    title: 'TeleICU impact story, Mysuru',
    kind: 'Field story',
    by: '10BedICU',
    summary:
      'A medical college hub supports district hospital ICUs through CARE.',
    media: { kind: 'youtube', id: 'vSu67-C8EnU', poster: yt('vSu67-C8EnU') },
  },
  {
    title: 'Launch of the TeleICU hub at JNIMS, Imphal',
    kind: 'Field story',
    by: 'KhutSem Live',
    summary:
      'The Chief Minister of Manipur opens the hub that links district ICUs.',
    media: { kind: 'youtube', id: '57-hIrwgo-o', poster: yt('57-hIrwgo-o') },
  },
  {
    title: 'Transforming critical care in rural India',
    kind: 'Field story',
    by: '10BedICU',
    summary: 'An overview of the 10BedICU programme and its TeleICU hubs.',
    media: { kind: 'youtube', id: 'SuPxpmmHjSw', poster: yt('SuPxpmmHjSw') },
  },
  {
    title: 'MediSpeak and Arike',
    kind: 'Field story',
    by: 'MediSpeak',
    date: 'November 2023',
    summary:
      'How speaking the visit note changed documentation for Arike’s home care teams.',
    media: {
      kind: 'image',
      src: '/showcases/video/medispeak-arike.jpg',
      alt: 'A social worker at Arike takes a call',
    },
    href: 'https://vimeo.com/882078797',
  },
  {
    title: 'How Ernakulam ran its COVID-19 war room on CARE',
    kind: 'Film',
    by: 'CoronaSafe Network',
    date: '2020',
    summary: 'Beds, oxygen and ambulances for a whole district, on one screen.',
    media: {
      kind: 'film',
      src: '/films/war-room-film.mp4',
      poster: '/films/war-room-film.webp',
      duration: '5:17',
    },
  },
  {
    title: 'The Ernakulam district mock drill',
    kind: 'Film',
    by: 'CoronaSafe Network',
    date: '2020',
    summary:
      'Volunteers, ambulances and hospitals rehearse the district’s COVID-19 response on CoronaSafe.',
    media: { kind: 'youtube', id: 'gu03tPszhII', poster: yt('gu03tPszhII') },
  },
]

/* --------------------------------------------------------------- decks */

export const decks: Deck[] = [
  {
    title: 'CARE 3.1 Keynote',
    context: 'CARE Matcha Demo Day',
    date: 'Dec 2026',
    href: 'https://decks.ohc.network/core/care-3-1-keynote/',
  },
  {
    title: 'CARE 3.1: What’s new',
    context: 'Release overview',
    date: 'Oct 2026',
    href: 'https://decks.ohc.network/core/care-3-1/',
  },
  {
    title: 'From Pull Requests to Patients',
    context: 'IndiaFOSS 2026',
    date: 'Sep 2026',
    href: 'https://decks.ohc.network/talks/pull-requests-to-patients/',
  },
  {
    title: 'Building healthcare models from Keralam, for the world',
    context: 'Proposal',
    date: 'Sep 2026',
    href: 'https://decks.ohc.network/proposals/keralam-healthcare-models/',
  },
  {
    title: 'CARE roadmap 2026 to 2027',
    context: 'Roadmap',
    href: 'https://decks.ohc.network/core/care-roadmap-2026-27/',
  },
  {
    title: 'CARE HMIS: open-source intelligent hospitals',
    context: 'Hospitals',
    href: 'https://decks.ohc.network/core/care-hmis/',
  },
  {
    title: 'CARE Palliative',
    context: 'Home and palliative care',
    href: 'https://decks.ohc.network/core/care-palliative/',
  },
  {
    title: 'Building health platforms with FHIR',
    context: 'Talk by Bodhish Thomas',
    href: 'https://decks.ohc.network/talks/building-health-platforms-with-fhir/',
  },
  {
    title: 'CARE 3.0',
    context: 'The FHIR-aligned rebuild',
    date: 'Feb 2025',
    href: 'https://decks.ohc.network/core/care-3-0/',
  },
  {
    title: 'CARE 2.0: Scaling beyond the pandemic',
    context: 'History',
    href: 'https://decks.ohc.network/core/care-1-0-threads/',
  },
  {
    title: 'CARE 1.0: The CoronaSafe story',
    context: 'History',
    href: 'https://decks.ohc.network/core/care-1-0/',
  },
]

/* --------------------------------------------------------------- press */

export const press: PressItem[] = [
  {
    title:
      'Forget proprietary LLMs, open networks can unlock health AI’s UPI moment',
    publisher: 'Analytics India Magazine',
    date: 'Sep 2026',
    summary:
      'Why states that own their data on CARE can choose and swap the AI models they use.',
    href: 'https://analyticsindiamag.com/ai-features/forget-propreitary-llms-open-networks-can-unlock-health-ais-upi-moment',
    image: {
      src: '/field/ai-scribe-alt.webp',
      alt: 'Notes written by CARE’s AI scribe, each tagged with a SNOMED code',
    },
  },
  {
    title: 'Quando código aberto salva vidas',
    publisher: 'Xataka Brasil',
    date: 'Oct 2025',
    summary:
      'On OHC’s GitHub Universe keynote and open-source hospital software for millions in India.',
    href: 'https://www.xataka.com.br/informatica/quando-codigo-aberto-salva-vidas-open-source-e-ia-aceleram-gestao-hospitalar-para-milhoes-na-india',
    image: {
      src: '/field/gh-code.webp',
      alt: 'Code for CARE on a developer’s screen, in a still from the GitHub film',
    },
  },
  {
    title: '10BedICU',
    publisher: 'OpenAI',
    summary:
      'How 10BedICU builds CARE Scribe and discharge summaries for 200+ hospitals running CARE.',
    href: 'https://openai.com/index/10bedicu/',
    image: {
      src: '/field/icu-ward-2.webp',
      alt: 'An ICU ward in Ranchi, with nurses at the beds',
    },
  },
  {
    title: 'Rio launches 10-bed ICU project and Tele ICU hub',
    publisher: 'Government of Nagaland',
    date: 'Jan 2023',
    summary:
      'Twelve district hospital ICUs and a hub in Kohima, on the open-source CARE platform.',
    href: 'https://ipr.nagaland.gov.in/rio-launches-10-bed-icu-project-and-tele-icu-hub',
    image: {
      src: '/field/gh-icu-ward-wide.webp',
      alt: 'Setting up cameras in a new district hospital ICU',
    },
  },
  {
    title:
      '“10 Bed ICU” brings intensive care units to India’s rural towns and villages',
    publisher: 'Think Global Health',
    date: 'Oct 2022',
    summary:
      'Rural ICU teams linked to specialists through CARE, an open-source patient management tool.',
    href: 'https://www.thinkglobalhealth.org/article/10-bed-icu-brings-intensive-care-units-indias-rural-towns-and-villages',
    image: {
      src: '/field/gh-specialist-screen.webp',
      alt: 'A specialist at a TeleICU hub, with an ICU feed behind him',
    },
  },
  {
    title:
      'Connecting the dots: Kerala’s use of digital technology during the COVID-19 response',
    publisher: 'BMJ Global Health',
    date: 'Jul 2021',
    summary:
      'A peer-reviewed account of the volunteer-built CoronaSafe Network in Kerala’s response.',
    href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8300548',
    image: {
      src: '/home/photos/control-room-800.webp',
      alt: 'The district control room in Ernakulam, 2020',
    },
  },
  {
    title:
      '500 days after it was set up, India’s first Covid war room still teeming with activity',
    publisher: 'Onmanorama',
    date: 'Jun 2021',
    summary:
      'Inside Ernakulam’s war room, coordinated on the open-source CoronaSafe software.',
    href: 'https://www.onmanorama.com/news/kerala/2021/06/18/india-first-covid-war-room0still-teeming-with-activity-in-kerala.html',
    image: {
      src: '/home/photos/war-room-wide-800.webp',
      alt: 'The COVID-19 war room in Ernakulam',
    },
  },
  {
    title:
      'AICTE-trained engineering students’ COVID management software gets UN recognition',
    publisher: 'Careers360',
    date: 'Sep 2021',
    summary:
      'CoronaSafe Network, built by about 300 volunteers and student fellows, is named a Digital Public Good.',
    href: 'https://news.careers360.com/aicte-trained-engineering-students-covid-management-software-gets-un-recognition',
    image: {
      src: '/home/photos/isolation-ward-800.webp',
      alt: 'A sign for a corona isolation ward, Ernakulam, 2020',
    },
  },
  {
    title: 'Strength in numbers: handling disasters with data',
    publisher: 'IndiaAI, Government of India',
    date: 'May 2021',
    summary:
      'How CoronaSafe tracked beds, ICUs, oxygen and ambulances for a district.',
    href: 'https://indiaai.gov.in/article/strength-in-numbers-handling-disasters-with-data',
    image: {
      src: '/home/photos/oxygen-dashboard-800.webp',
      alt: 'An oxygen dashboard in the war room, 2021',
    },
  },
  {
    title:
      'After Ernakulam trial run, Kerala plans to launch Coronasafe in other districts',
    publisher: 'Onmanorama',
    date: 'Jun 2020',
    summary: 'The state looks to take the Ernakulam model statewide.',
    href: 'https://www.onmanorama.com/news/kerala/2020/06/11/ernakulam-model-covid-19-coronasafe-other-districts.html',
    image: {
      src: '/home/photos/ward-corridor-800.webp',
      alt: 'Health workers in PPE wheel a patient down a hospital corridor, Ernakulam',
    },
  },
  {
    title: 'After Sprinklr debacle, Kerala comes up with Coronasafe',
    publisher: 'Onmanorama',
    date: 'Jun 2020',
    summary:
      'Kerala turns to the open-source CoronaSafe Network for live bed and ventilator data.',
    href: 'https://www.onmanorama.com/news/kerala/2020/06/10/sprinklr-covid-19-coronasafe-health-department.html',
    image: {
      src: '/home/photos/control-room-desks-800.webp',
      alt: 'Desks in the Ernakulam control room',
    },
  },
  {
    title: 'Kerala uses open source public utility to fight COVID-19',
    publisher: 'Geospatial World',
    date: 'Mar 2020',
    summary:
      'An early look at the CoronaSafe portal and its Care module for hospitals and care centres.',
    href: 'https://www.geospatialworld.net/blogs/kerala-uses-open-source-public-utility-to-fight-covid-19/',
    image: {
      src: '/home/photos/rapid-response-team-800.webp',
      alt: 'A rapid response team in Ernakulam, 2020',
    },
  },
]

/* ----------------------------------------------------------- on the ground */

/** Launches, demos and meetings where the team showed CARE in person. */
export const onTheGround: {
  title: string
  place: string
  date: string
  href: string
  image: { src: string; alt: string; position?: string }
}[] = [
  {
    title: 'Working with the doctors at JNIMS',
    place: 'Imphal, Manipur',
    date: 'Dec 2026',
    href: '/blog/field-visits-jharkhand-manipur',
    image: {
      src: '/blog/activities/jharkhand-manipur-2026/jnims-doctors.jpg',
      alt: 'Doctors at JNIMS, Imphal, with the OHC and eGovernments Foundation teams',
    },
  },
  {
    title: 'Demonstration at AIIMS',
    place: 'New Delhi',
    date: 'Dec 2026',
    href: '/blog/demonstrating-care-at-aiims-delhi',
    image: {
      src: '/blog/activities/aiims-delhi-demonstration/trying-care.jpg',
      alt: 'People try CARE on a laptop during the demonstration at AIIMS, New Delhi',
    },
  },
  {
    title: 'Avança DPI workshop',
    place: 'Maputo, Mozambique',
    date: 'Nov 2026',
    href: '/blog/care-at-avanca-dpi-workshop-maputo',
    image: {
      src: '/field/maputo-speakers.webp',
      alt: 'Speakers at the Avança DPI workshop in Maputo',
    },
  },
  {
    title: 'GSoC Mentor Summit',
    place: 'Munich, Germany',
    date: 'Nov 2026',
    href: '/blog/gsoc-mentor-summit-2026',
    image: {
      src: '/blog/activities/gsoc-mentor-summit-2026/mentors.jpg',
      alt: 'Three people look at a laptop together at the GSoC Mentor Summit in Munich',
      position: 'object-[40%_35%]',
    },
  },
  {
    title: 'ABDM Sandbox workshop',
    place: 'New Delhi',
    date: 'Oct 2026',
    href: '/blog/revamping-abdm-sandbox-with-the-national-health-authority',
    image: {
      src: '/field/abdm-delhi-group.webp',
      alt: 'Participants and the team at the ABDM Sandbox workshop in New Delhi',
      position: 'object-[50%_70%]',
    },
  },
  {
    title: 'Telemedicine launch at Arike',
    place: 'Ernakulam',
    date: 'Oct 2026',
    href: '/blog/care-telemedicine-launched-at-arike',
    image: {
      src: '/blog/activities/arike-telemedicine-launch/launch.jpg',
      alt: 'Hibi Eden MP at the launch of CARE-based telemedicine at Arike',
      position: 'object-[50%_35%]',
    },
  },
  {
    title: 'CARE Clinic launch',
    place: 'IMA House, Kochi',
    date: 'Oct 2026',
    href: '/blog/launching-care-clinic-for-small-clinics',
    image: {
      src: '/blog/activities/care-clinic-launch/launch.jpg',
      alt: 'The CARE Clinic launch on stage at IMA House, with CARE on the big screen',
    },
  },
  {
    title: 'Demos for palliative care teams',
    place: 'Bhutan',
    date: 'Aug 2026',
    href: '/blog/care-goes-live-as-bhutans-national-home-care-grid',
    image: {
      src: '/blog/activities/care-live-in-bhutan/demonstration.jpg',
      alt: 'Health workers in Bhutan gather around a laptop for a demonstration of CARE',
    },
  },
  {
    title: 'CARE stall',
    place: 'IndiaFOSS, Bengaluru',
    date: 'Sep 2026',
    href: '/blog/care-at-indiafoss-2026',
    image: {
      src: '/field/care-stall-team.webp',
      alt: 'The OHC team at the CARE stall at IndiaFOSS 2026',
      position: 'object-[50%_15%]',
    },
  },
  {
    title: 'Dev Days with GitHub',
    place: 'Ernakulam and Calicut',
    date: 'Sep 2026',
    href: '/blog/dev-days-ernakulam-calicut',
    image: {
      src: '/blog/activities/dev-days-ernakulam-calicut/cover.jpg',
      alt: 'About fifty developers pose together at the Dev Day',
    },
  },
  {
    title: 'Training Pelsups to set up CARE',
    place: 'Bhutan',
    date: 'Sep 2026',
    href: '/blog/training-pelsups-to-set-up-care-in-bhutan',
    image: {
      src: '/field/bhutan-session.webp',
      alt: 'The OHC team runs a session on CARE around a long table in Bhutan',
      position: 'object-[50%_45%]',
    },
  },
  {
    title: 'CARE for Tamil Nadu’s public health system',
    place: 'Tamil Nadu',
    date: 'Jul 2026',
    href: '/blog/exploring-care-tamil-nadu-public-health-system',
    image: {
      src: '/blog/photos/tamil-nadu-nhm-care-mtm-discussion.jpg',
      alt: 'The team discusses CARE with Tamil Nadu’s National Health Mission',
    },
  },
  {
    title: 'With the home care team',
    place: 'Bhutan',
    date: 'Aug 2026',
    href: '/blog/care-goes-live-as-bhutans-national-home-care-grid',
    image: {
      src: '/blog/activities/care-live-in-bhutan/cover.jpg',
      alt: 'Health workers in Bhutan and the OHC team stand together in a mountain valley',
    },
  },
]

/* --------------------------------------------------------- recognition */

export const recognition: {
  title: string
  by: string
  date: string
  href: string
  media: ShowcaseMedia
}[] = [
  {
    title: 'Verified Digital Public Good',
    by: 'Digital Public Goods Alliance',
    date: 'CARE, since March 2023',
    href: 'https://www.digitalpublicgoods.net/r/care',
    media: {
      kind: 'image',
      src: '/blog/activities/avanca-dpi-maputo/presentation.jpg',
      alt: 'Viraj Tyagi, CEO of eGovernments Foundation, presents India’s digital public infrastructure, with Open Healthcare Network on the slide, in Maputo',
    },
  },
  {
    title: 'CoronaSafe Care listed as a Digital Public Good',
    by: 'Digital Public Goods Alliance',
    date: '2021',
    href: 'https://digitalpublicgoods.net/registry/coronasafe-care.html',
    media: {
      kind: 'image',
      src: '/home/photos/oxygen-tankers-800.webp',
      alt: 'Liquid oxygen tankers parked by the road in Ernakulam, 2021',
    },
  },
  {
    title: 'Maintainer of the Year, Vignesh Hari',
    by: 'FOSS United, IndiaFOSS 2026',
    date: 'September 2026',
    href: '/blog/care-at-indiafoss-2026',
    media: {
      kind: 'image',
      src: '/field/indiafoss-podium.webp',
      alt: 'Vignesh Hari with the Maintainer of the Year award at IndiaFOSS 2026',
      position: 'object-[72%_20%]',
    },
  },
]
