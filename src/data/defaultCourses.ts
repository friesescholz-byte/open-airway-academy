import { ASSETS } from '../constants/assets';
import seedCoursesJson from './seedCourses.json';
import seedSpeakersJson from './seedSpeakers.json';
import seedPartnersJson from './seedPartners.json';
import type {
  CourseModule,
  DoctorTestimonial,
  DriveFileItem,
  FounderProfile,
  PartnerPractice,
  SpeakerProfile,
  VenueLocation,
} from '../types/academy';

export const DEFAULT_COURSES: CourseModule[] = seedCoursesJson as CourseModule[];

export const FOUNDERS: FounderProfile[] = [
  {
    id: 'matthias-mueller',
    name: 'Dr. Matthias Müller',
    role: 'Geschäftsführung Open Airway GmbH · Zahnarzt',
    city: 'Standort Hamburg (Johannisbollwerk 19)',
    photo: ASSETS.founderMatthias,
    quote: 'Klinische Diagnostik und die Umsetzung funktioneller Atemwegskonzepte in der zahnärztlichen Praxis.',
    bio: 'Dr. Matthias Müller ist Geschäftsführer der Open Airway GmbH, Leiter der Praxis für Zahnheilkunde Dr. Müller | Dr. Bethge am Standort Hamburg und Referent in Kurs 2 und Kurs 5.',
    credentials: [],
  },
  {
    id: 'kathrin-falk',
    name: 'Kathrin Falk',
    role: 'Geschäftsführung Open Airway GmbH · Inhaltlich Verantwortliche',
    city: 'Hamburg',
    photo: ASSETS.founderKathrin,
    quote: 'Strukturierte Praxiseinbindung, Myo-Coach-Konzepte und Aufbau interdisziplinärer lokaler Standorte.',
    bio: 'Kathrin Falk verantwortet als Geschäftsführerin die inhaltliche Leitung gemäß § 55 Abs. 2 RStV sowie als Referentin in Kurs 5 die organisatorische Praxisstruktur rund um Myo-Coaching und interdisziplinäre Netzwerke.',
    credentials: [],
  },
  {
    id: 'christian-leonhardt',
    name: 'Dr. Christian Leonhardt',
    role: 'Geschäftsführung Open Airway GmbH · Zahnarzt',
    city: 'Augsburg',
    photo: ASSETS.referentLeonhardt,
    quote: 'Der Faktor „Airway“ in der modernen Zahnmedizin — Grundlagen für Diagnostik und Prävention.',
    bio: 'Dr. Christian Leonhardt ist Zahnarzt in Augsburg, Mitgründer und Geschäftsführer der Open Airway GmbH sowie Initiator atemwegsorientierter zahnärztlicher Fortbildungskonzepte.',
    credentials: [],
  },
];

export const SPEAKERS: SpeakerProfile[] = seedSpeakersJson as SpeakerProfile[];

export const VENUES: VenueLocation[] = [
  {
    id: 'munich',
    name: 'Highlight Towers München',
    city: 'München',
    address: 'Mies-van-der-Rohe-Straße 6, 80807 München',
    description:
      'Veranstaltungsort für die Präsenzkurse 2, 4 und 5 in München. Alle empfohlenen Hotels (INNSiDE München Parkstadt Schwabing direkt nebenan, Motel One, Munich Marriott Hotel und Steigenberger Hotel München) sind fußläufig erreichbar.',
    photo: ASSETS.venueMunich,
    highlights: ['Kurse 2, 4 & 5 in München', 'Freitag 12:00–17:30 Uhr · Samstag 09:00–17:00 Uhr', '4 fußläufige Partner-Hotels'],
  },
  {
    id: 'hamburg',
    name: 'Ginn Hotel Hamburg',
    city: 'Hamburg',
    address: 'Große Elbstraße 39, 22767 Hamburg',
    description:
      'Austragungsort für Kurs 3 direkt an der Elbe in Hamburg-Altona. Für Kursteilnehmer steht ein eigenes Zimmerkontingent unter dem Stichwort „Open Airway“ (reservation@ginn-hotels.com, abrufbar bis 28 Tage vor Kursbeginn) bereit.',
    photo: ASSETS.eventHamburg,
    highlights: ['Kurs 3 in Hamburg', 'Zimmerkontingent „Open Airway“ bis 28 Tage vorher', 'Direkt an der Großen Elbstraße'],
  },
  {
    id: 'frankfurt',
    name: 'Frankfurt am Main (Zentrum)',
    city: 'Frankfurt am Main',
    address: 'Zentrale Tagungslocation in Frankfurt am Main',
    description:
      'Austragungsort für das vierteilige KFO Aligner Curriculum 2027 mit Dr. Josef Diemer (4 Module à 2 Tage am 14.–15. Mai, 25.–26. Juni, 01.–02. Oktober und 12.–13. November 2027 in deutscher Kurssprache).',
    photo: ASSETS.eventExchange,
    highlights: ['KFO Aligner Curriculum (4 Module)', 'Kurssprache Deutsch · Fr & Sa', 'Frühstück, Mittagessen & Getränke inklusive'],
  },
];

export const PARTNER_PRACTICES: PartnerPractice[] = seedPartnersJson as PartnerPractice[];

export const DOCTOR_TESTIMONIALS: DoctorTestimonial[] = [
  {
    id: 'preview-1',
    name: 'Video-Feedback · Teilnehmerstimme (In Vorbereitung)',
    specialty: 'Kategorie: Praxisumsetzung & Erstbefund',
    practice: 'Platzhalter für echte Kursteilnehmer-Aufzeichnung',
    city: 'Open Airway Academy',
    quote:
      '„Once you see, you cannot unsee it.“ — In diesem Bereich werden dokumentierte Videorückmeldungen aus den Kursen 2–5 sowie Erfahrungen nach der Umsetzung von Screening-Protokollen und Myo-Coach-Strukturen ergänzt.',
    courseAttended: 'Modul 2 & 5 · Vorschau-Slot',
    isVideo: true,
    videoPreviewImg: ASSETS.testimonialDentist1,
    videoDuration: 'In Vorbereitung',
    videoTranscript:
      'Redaktioneller Platzhalter: Sobald freigegebene Teilnehmer-Interviews aus unseren Veranstaltungen in München, Hamburg oder Frankfurt vorliegen, werden diese hier vom Akademie-Team im Admin-Dashboard hinterlegt.',
  },
  {
    id: 'preview-2',
    name: 'Video-Feedback · KFO & Kinderzahnheilkunde (In Vorbereitung)',
    specialty: 'Kategorie: Frühscreening & Interzeption',
    practice: 'Platzhalter für echte Kursteilnehmer-Aufzeichnung',
    city: 'Open Airway Academy',
    quote:
      '„Early recognition shapes lifelong development.“ — Dokumentierte Fallberichte teilnehmender Kieferorthopädinnen und Kieferorthopäden zu Frühinterventionen ab dem 4. Lebensjahr und MARPE-/Aligner-Strategien.',
    courseAttended: 'Modul 3 & KFO · Vorschau-Slot',
    isVideo: true,
    videoPreviewImg: ASSETS.testimonialDentist2,
    videoDuration: 'In Vorbereitung',
    videoTranscript:
      'Redaktioneller Platzhalter: Keine erfundenen Bewertungen — dieser Videobereich dient der Einbindung verifizierter Video-Interviews teilnehmender Praxen.',
  },
  {
    id: 'preview-3',
    name: 'Auswertung & Praxiseinsatz · Teilnehmerstimme (In Vorbereitung)',
    specialty: 'Kategorie: Interdisziplinäres Netzwerk',
    practice: 'Standorte & Kursabsolventen',
    city: 'DACH-Region',
    quote:
      '„Jeder Kurs steht für sich und ist einzeln buchbar.“ — Strukturierte Erfahrungsberichte aus dem Aufbau lokaler Netzwerke zwischen Zahnmedizin, KFO, HNO, Logopädie, Osteopathie und Atemtraining folgen nach Freigabe.',
    courseAttended: 'Kurse 2–5 · Vorschau-Slot',
    isVideo: false,
  },
];

export const DEFAULT_DRIVE_FILES: DriveFileItem[] = [
  {
    id: 'drv-1',
    folder: 'praesentationen',
    courseRef: 'Kurs 2 · München',
    title: 'Master-Slide-Deck: DVT Atemwegsdiagnostik & Klinische Workflows (DE/EN)',
    fileName: 'OAA_Kurs2_Master_Deck_2026_v4.pptx',
    fileType: 'PPTX',
    sizeLabel: '48.4 MB',
    uploadedBy: 'Dr. Matthias Müller',
    uploadedAt: '2026-11-10',
    allowedRoles: ['super_admin', 'speaker'],
    notes: 'Aktuelle Masterfolien inkl. anonymisierter CBCT-Fallbeispiele für Highlight Towers.',
  },
  {
    id: 'drv-2',
    folder: 'praesentationen',
    courseRef: 'Kurs 3 · Hamburg',
    title: 'Speaker Presentation: Function Defines Form — MARPE & Interceptive Ortho',
    fileName: 'Decker_Kurs3_Hamburg_Keynote.key',
    fileType: 'KEY',
    sizeLabel: '112.0 MB',
    uploadedBy: 'Dr. Steffen Decker',
    uploadedAt: '2026-11-12',
    allowedRoles: ['super_admin', 'speaker'],
    notes: 'Enthält hochauflösende klinische Patientenverläufe (nur für Referenten-Gebrauch).',
  },
  {
    id: 'drv-3',
    folder: 'briefings',
    courseRef: 'Kurs 4 · München',
    title: 'Speaker-Briefing & Technischer Ablaufplan (Chernobilsky / McKeown)',
    fileName: 'OAA_Kurs4_Speaker_Briefing_2027.pdf',
    fileType: 'PDF',
    sizeLabel: '4.2 MB',
    uploadedBy: 'Kathrin Falk',
    uploadedAt: '2026-11-14',
    allowedRoles: ['super_admin', 'speaker', 'orga'],
    notes: 'Zeitslots, Bühnentechnik, Mikrofonierung und Hoteltransfers für beide Referenten.',
  },
  {
    id: 'drv-4',
    folder: 'orga',
    courseRef: 'Standortaufbau & Events',
    title: 'Catering-, Raumtechnik- & Zertifikate-Checkliste Highlight Towers / GINN',
    fileName: 'OAA_Event_Orga_Masterliste_2026.docx',
    fileType: 'DOCX',
    sizeLabel: '1.8 MB',
    uploadedBy: 'Kathrin Falk',
    uploadedAt: '2026-11-16',
    allowedRoles: ['super_admin', 'orga'],
    notes: 'Checkliste für Empfang, BZÄK-Unterschriftenlisten, Namensschilder und Technik-Probe.',
  },
  {
    id: 'drv-5',
    folder: 'vorlagen',
    courseRef: 'KFO Aligner Curriculum',
    title: 'Interne Referenten-Bewertungsbögen & ClinCheck-Fallbibliothek',
    fileName: 'Diemer_KFO_Curriculum_Fallbibliothek.pdf',
    fileType: 'PDF',
    sizeLabel: '22.6 MB',
    uploadedBy: 'Dr. Josef Diemer',
    uploadedAt: '2026-11-18',
    allowedRoles: ['super_admin', 'speaker'],
    notes: 'Nicht für die öffentliche Weitergabe bestimmt — Grundlage für Live-Besprechungen.',
  },
];
