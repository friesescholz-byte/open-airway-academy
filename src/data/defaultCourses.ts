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
    role: 'Gründer & Geschäftsführer · Zahnarzt',
    city: 'Hamburg',
    photo: ASSETS.founderMatthias,
    quote: 'Wenn man einmal verstanden hat, wie eng Atmung, Schlaf und Kieferentwicklung zusammenhängen, schaut man jedem Patienten anders in den Mund.',
    bio: 'Dr. Matthias Müller ist Zahnarzt und Inhaber der Praxis für Zahnheilkunde Dr. Müller | Dr. Bethge in Hamburg. Seit Jahren beschäftigt ihn die Frage, warum so viele Kinder durch den Mund atmen und so viele Erwachsene schlecht schlafen. Diese Erfahrung aus dem Praxisalltag gibt er als Referent in Kurs 2 und Kurs 5 weiter.',
    credentials: [],
  },
  {
    id: 'kathrin-falk',
    name: 'Kathrin Falk',
    role: 'Gründerin & Geschäftsführerin · MyoCoach',
    city: 'Hamburg',
    photo: ASSETS.founderKathrin,
    quote: 'Gutes Wissen allein verändert noch keine Praxis. Es braucht klare Abläufe und ein Team, das mitzieht.',
    bio: 'Kathrin Falk sorgt dafür, dass aus Fortbildung gelebter Praxisalltag wird: mit strukturierter Praxiseinbindung, MyoCoach-Konzepten und dem Aufbau interdisziplinärer lokaler Standorte. In Kurs 5 zeigt sie, wie Teams das Airway-Konzept Schritt für Schritt umsetzen.',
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
      'Veranstaltungsort für das KFO Aligner Curriculum 2027 mit Dr. Josef Diemer (vier Kurstermine à 2 Tage am 14.–15. Mai, 25.–26. Juni, 01.–02. Oktober und 12.–13. November 2027 in deutscher Kurssprache).',
    photo: ASSETS.eventExchange,
    highlights: ['KFO Aligner Curriculum (4 Kurstermine)', 'Kurssprache Deutsch · Fr & Sa', 'Frühstück, Mittagessen & Getränke inklusive'],
  },
];

export const PARTNER_PRACTICES: PartnerPractice[] = seedPartnersJson as PartnerPractice[];

const R2_CURATED = 'https://pub-b33108412309406a9a941ddc51e9a5b9.r2.dev/open-airway-academy/media';

export const DOCTOR_TESTIMONIALS: DoctorTestimonial[] = [
  {
    id: 'preview-kurs-2',
    name: 'Video-Feedback · Teilnehmerstimme (Vorschau-Slot)',
    specialty: 'Praxiseinstieg & Erstbefund',
    practice: 'Platzhalter für Teilnehmer-Interview Kurs 2',
    city: 'München · Highlight Towers',
    quote:
      '„Once you see it, you cannot unsee it.“ — In diesem Slot wird eine dokumentierte Teilnehmerstimme zur Integration von Atemwegs-Screening und DVT-Diagnostik in den zahnärztlichen Alltag ergänzt.',
    courseAttended: 'Kurs 2 · München',
    isVideo: true,
    videoPreviewImg: `${R2_CURATED}/kurse-muenchen/muenchen-glasfront-kursraum.webp`,
    videoDuration: 'Vorschau-Slot',
    videoTranscript:
      'Redaktioneller Platzhalter für Kurs 2 (Grundlegende Diagnostik und Behandlung der Atemwege im Praxisalltag umsetzen): Sobald freigegebene Teilnehmer-Videos aus München vorliegen, werden sie hier direkt eingespielt.',
  },
  {
    id: 'preview-kurs-3',
    name: 'Video-Feedback · Kinder & KFO (Vorschau-Slot)',
    specialty: 'Frühscreening & Entwicklung',
    practice: 'Platzhalter für Teilnehmer-Interview Kurs 3',
    city: 'Hamburg · GINN Hotel',
    quote:
      '„Early recognition shapes lifelong development.“ — Dokumentierte Erfahrungen teilnehmender Zahnärztinnen und Kieferorthopäden zu frühzeitigen Therapieentscheidungen bei Kindern und Jugendlichen.',
    courseAttended: 'Kurs 3 · Hamburg',
    isVideo: true,
    videoPreviewImg: `${R2_CURATED}/kurse-hamburg/hamburg-live-demo-kind.webp`,
    videoDuration: 'Vorschau-Slot',
    videoTranscript:
      'Redaktioneller Platzhalter für Kurs 3 (Airway-Aspekte bei Kindern und Jugendlichen in der kieferorthopädischen Praxis): Reserviert für authentische Stimmen aus Hamburg.',
  },
  {
    id: 'preview-kurs-4',
    name: 'Video-Feedback · Schlaf & Atmung (Vorschau-Slot)',
    specialty: 'HNO & Atemphysiologie',
    practice: 'Platzhalter für Teilnehmer-Interview Kurs 4',
    city: 'München · Highlight Towers',
    quote:
      '„Atmung und Schlaf im Zusammenhang verstehen.“ — Rückmeldungen teilnehmender Praxen zum Zusammenspiel aus HNO-Diagnostik, Atemphysiologie und schlafbezogenen Atemstörungen.',
    courseAttended: 'Kurs 4 · München',
    isVideo: true,
    videoPreviewImg: `${R2_CURATED}/kurse-muenchen/muenchen-publikum-aufmerksam.webp`,
    videoDuration: 'Vorschau-Slot',
    videoTranscript:
      'Redaktioneller Platzhalter für Kurs 4 (Atmung und Schlaf richtig verstehen): Platzhalter für verifizierte Interview-Clips nach Kursabschluss.',
  },
  {
    id: 'preview-kurs-5',
    name: 'Video-Feedback · Team & Umsetzung (Vorschau-Slot)',
    specialty: 'Praxiseinbindung & MyoCoach',
    practice: 'Platzhalter für Teilnehmer-Interview Kurs 5',
    city: 'München · Highlight Towers',
    quote:
      '„Vom Wissen direkt in feste Praxisabläufe.“ — Erfahrungsberichte zu Teamrollen, MyoCoach-Strukturen und dem konkreten Transfer am nächsten Arbeitstag in der eigenen Praxis.',
    courseAttended: 'Kurs 5 · München',
    isVideo: true,
    videoPreviewImg: `${R2_CURATED}/kurse-workshop/workshop-duo-fallbesprechung.webp`,
    videoDuration: 'Vorschau-Slot',
    videoTranscript:
      'Redaktioneller Platzhalter für Kurs 5 (Airway im Praxisalltag: Vom Wissen zur Umsetzung): Reserviert für echte Team-Rückmeldungen.',
  },
  {
    id: 'preview-kfo-curriculum',
    name: 'Video-Feedback · KFO Aligner (Vorschau-Slot)',
    specialty: 'Aligner-Planung & Okklusion',
    practice: 'Platzhalter für Absolventen-Interview',
    city: 'Frankfurt am Main',
    quote:
      '„Wer den Atemweg mitdenkt, plant Zahnbewegung anders.“ — Stimmen aus dem mehrteiligen KFO Aligner Curriculum rund um Funktion, Okklusion, Ästhetik und freie Atemwege.',
    courseAttended: 'KFO Aligner Curriculum · Frankfurt',
    isVideo: true,
    videoPreviewImg: `${R2_CURATED}/kurse-workshop/workshop-abschluss-gruppenfoto.webp`,
    videoDuration: 'Vorschau-Slot',
    videoTranscript:
      'Redaktioneller Platzhalter für das KFO Aligner Curriculum 2027 in Frankfurt am Main: Wird nach Freigabe mit realen Teilnehmerstimmen befüllt.',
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
    fileName: 'Diemer_KFO_Aligner_Fallbibliothek.pdf',
    fileType: 'PDF',
    sizeLabel: '22.6 MB',
    uploadedBy: 'Dr. Josef Diemer',
    uploadedAt: '2026-11-18',
    allowedRoles: ['super_admin', 'speaker'],
    notes: 'Nicht für die öffentliche Weitergabe bestimmt — Grundlage für Live-Besprechungen.',
  },
];
