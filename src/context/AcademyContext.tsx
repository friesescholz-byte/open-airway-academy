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
  courseQuantities: Record<string, number>;
  getCourseQuantity: (courseId: string) => number;
  setCourseQuantity: (courseId: string, qty: number) => void;
  clearCourseSelection: () => void;
  toggleCourseSelection: (courseId: string) => void;
  bookingMode: 'booking' | 'expose';
  setBookingMode: React.Dispatch<React.SetStateAction<'booking' | 'expose'>>;
  bookingDrawerOpen: boolean;
  setBookingDrawerOpen: React.Dispatch<React.SetStateAction<boolean>>;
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
  const [courseQuantities, setCourseQuantities] = useState<Record<string, number>>({});
  const [bookingMode, setBookingMode] = useState<'booking' | 'expose'>('booking');
  const [bookingDrawerOpen, setBookingDrawerOpen] = useState(false);

  const getCourseQuantity = (courseId: string): number =>
    preselectedCourseIds.includes(courseId) ? Math.max(1, courseQuantities[courseId] || 1) : 0;

  const setCourseQuantity = (courseId: string, qty: number) => {
    const next = Math.max(0, Math.min(10, Math.round(qty)));
    setBookingMode('booking');
    if (next <= 0) {
      setPreselectedCourseIds((prev) => prev.filter((id) => id !== courseId));
      setCourseQuantities((prev) => {
        const copy = { ...prev };
        delete copy[courseId];
        return copy;
      });
      return;
    }
    setPreselectedCourseIds((prev) => (prev.includes(courseId) ? prev : [...prev, courseId]));
    setCourseQuantities((prev) => ({ ...prev, [courseId]: next }));
  };

  const clearCourseSelection = () => {
    setPreselectedCourseIds([]);
    setCourseQuantities({});
  };

  const toggleCourseSelection = (courseId: string) => {
    setBookingMode('booking');
    const exists = preselectedCourseIds.includes(courseId);
    if (exists) {
      setCourseQuantity(courseId, 0);
    } else {
      setCourseQuantity(courseId, 1);
    }
  };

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
      setCourseQuantities((prev) => (prev[courseId] ? prev : { ...prev, [courseId]: 1 }));
    }
    const onCoursesPage =
      location.pathname.startsWith('/kurse') || location.pathname.startsWith('/courses');

    if (mode === 'booking') {
      setBookingDrawerOpen(true);
      if (!onCoursesPage) {
        navigate('/kurse/');
      }
      return;
    }

    // Für Infopaket / Exposé: zur Startseiten-Box #anfrage scrollen
    if (onCoursesPage) {
      setBookingDrawerOpen(true);
      return;
    }
    const el = document.getElementById('anfrage');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      setBookingDrawerOpen(true);
      navigate('/kurse/');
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
        courseQuantities,
        getCourseQuantity,
        setCourseQuantity,
        clearCourseSelection,
        toggleCourseSelection,
        bookingMode,
        setBookingMode,
        bookingDrawerOpen,
        setBookingDrawerOpen,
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
