export type DriveRole = 'super_admin' | 'speaker' | 'orga';

export interface CampusMaterial {
  id: string;
  type: 'video' | 'pdf' | 'article' | 'template';
  title: string;
  description: string;
  meta: string;
  url: string;
  updatedAt: string;
}

export interface CourseModule {
  id: string;
  code: string;
  moduleNumber: string;
  title: string;
  subtitle: string;
  dates: string;
  schedule: string;
  location: string;
  venueName: string;
  venueAddress: string;
  hotels?: string;
  language: string;
  cmePoints: string;
  priceNet: number;
  priceLabel: string;
  discountNote?: string;
  targetAudience: string;
  speakers: string[];
  summary: string;
  contents: string[];
  goals: string[];
  includes: string[];
  pdfUrl: string;
  status: 'open' | 'coming-soon' | 'on-demand';
  campusMaterials: CampusMaterial[];
}

export interface SpeakerProfile {
  id: string;
  name: string;
  role: string;
  specialty: string;
  cityCountry: string;
  photo: string;
  bio: string;
  isFounder?: boolean;
}

export interface FounderProfile {
  id: string;
  name: string;
  role: string;
  city: string;
  photo: string;
  quote: string;
  bio: string;
  credentials: string[];
}

export interface VenueLocation {
  id: string;
  name: string;
  city: string;
  address: string;
  description: string;
  photo: string;
  highlights: string[];
}

export interface PartnerPractice {
  id: string;
  city: string;
  practiceName: string;
  leadDoctor: string;
  address: string;
  badgeType: 'standort' | 'partner' | 'kooperation';
  logo?: string;
  path?: string;
  focus: string;
}

export interface DoctorTestimonial {
  id: string;
  name: string;
  specialty: string;
  practice: string;
  city: string;
  quote: string;
  courseAttended: string;
  isVideo: boolean;
  videoPreviewImg?: string;
  videoDuration?: string;
  videoTranscript?: string;
}

export interface BookingRecord {
  id: string;
  createdAt: string;
  mode: 'booking' | 'expose';
  selectedCourseIds: string[];
  totalNet: number;
  titlePrefix?: string;
  name: string;
  practiceName: string;
  efnNumber?: string;
  email: string;
  phone: string;
  address?: string;
  message?: string;
  status: 'neu' | 'freigeschaltet' | 'abgeschlossen';
  autoUnlocked: boolean;
}

export interface MemberAccount {
  id: string;
  email: string;
  name: string;
  practiceName: string;
  unlockedCourseIds: string[];
  accessCodeDisplay?: string;
  createdAt: string;
}

export interface DriveFileItem {
  id: string;
  folder: 'praesentationen' | 'briefings' | 'orga' | 'vorlagen';
  courseRef: string;
  title: string;
  fileName: string;
  fileType: 'PPTX' | 'KEY' | 'PDF' | 'MP4' | 'DOCX';
  sizeLabel: string;
  uploadedBy: string;
  uploadedAt: string;
  allowedRoles: DriveRole[];
  downloadUrl?: string;
  notes?: string;
}
