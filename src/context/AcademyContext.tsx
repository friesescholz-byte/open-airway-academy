import React, { createContext, useContext, useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { DEFAULT_COURSES, PARTNER_PRACTICES, SPEAKERS } from '../data/defaultCourses';
import type { CourseModule, PartnerPractice, SpeakerProfile } from '../types/academy';

interface AcademyContextValue {
  courses: CourseModule[];
  loadingCourses: boolean;
  refreshCourses: () => Promise<void>;
  speakers: SpeakerProfile[];
  refreshSpeakers: () => Promise<void>;
  partners: PartnerPractice[];
  refreshPartners: () => Promise<void>;
  preselectedCourseIds: string[];
  setPreselectedCourseIds: React.Dispatch<React.SetStateAction<string[]>>;
  bookingMode: 'booking' | 'expose';
  setBookingMode: React.Dispatch<React.SetStateAction<'booking' | 'expose'>>;
  jumpToBookingForm: (courseId?: string, mode?: 'booking' | 'expose') => void;
}

const AcademyContext = createContext<AcademyContextValue | undefined>(undefined);

export const AcademyProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [courses, setCourses] = useState<CourseModule[]>(DEFAULT_COURSES);
  const [speakers, setSpeakers] = useState<SpeakerProfile[]>(SPEAKERS);
  const [partners, setPartners] = useState<PartnerPractice[]>(PARTNER_PRACTICES);
  const [loadingCourses, setLoadingCourses] = useState(false);
  const [preselectedCourseIds, setPreselectedCourseIds] = useState<string[]>([]);
  const [bookingMode, setBookingMode] = useState<'booking' | 'expose'>('booking');

  const refreshCourses = async () => {
    setLoadingCourses(true);
    try {
      const res = await fetch('/api/courses');
      if (res.ok) {
        const data = await res.json();
        if (data.success && Array.isArray(data.courses) && data.courses.length > 0) {
          setCourses(data.courses);
        }
      }
    } catch {
      // Keep default seed courses gracefully
    } finally {
      setLoadingCourses(false);
    }
  };

  const refreshSpeakers = async () => {
    try {
      const res = await fetch('/api/speakers');
      if (res.ok) {
        const data = await res.json();
        if (data.success && Array.isArray(data.speakers)) {
          setSpeakers(data.speakers);
        }
      }
    } catch {
      // Keep default seed speakers gracefully
    }
  };

  const refreshPartners = async () => {
    try {
      const res = await fetch('/api/partners');
      if (res.ok) {
        const data = await res.json();
        if (data.success && Array.isArray(data.partners)) {
          setPartners(data.partners);
        }
      }
    } catch {
      // Keep default seed partners gracefully
    }
  };

  useEffect(() => {
    refreshCourses();
    refreshSpeakers();
    refreshPartners();
  }, []);

  const jumpToBookingForm = (courseId?: string, mode: 'booking' | 'expose' = 'booking') => {
    setBookingMode(mode);
    if (courseId) {
      setPreselectedCourseIds((prev) => (prev.includes(courseId) ? prev : [...prev, courseId]));
    }
    const onCoursesPage =
      location.pathname.startsWith('/kurse') || location.pathname.startsWith('/courses');
    if (mode === 'booking' && !onCoursesPage) {
      navigate('/kurse/#anfrage');
      return;
    }
    const el = document.getElementById('anfrage');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <AcademyContext.Provider
      value={{
        courses,
        loadingCourses,
        refreshCourses,
        speakers,
        refreshSpeakers,
        partners,
        refreshPartners,
        preselectedCourseIds,
        setPreselectedCourseIds,
        bookingMode,
        setBookingMode,
        jumpToBookingForm,
      }}
    >
      {children}
    </AcademyContext.Provider>
  );
};

export const useAcademy = () => {
  const ctx = useContext(AcademyContext);
  if (!ctx) {
    throw new Error('useAcademy must be used inside AcademyProvider');
  }
  return ctx;
};
