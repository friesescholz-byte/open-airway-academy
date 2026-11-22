import React, { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AcademyProvider } from './context/AcademyContext';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { HomePage } from './pages/HomePage';
import { CoursesPage } from './pages/CoursesPage';
import { AboutPage } from './pages/AboutPage';
import { LocationsPage } from './pages/LocationsPage';
import { PatientsPage } from './pages/PatientsPage';
import { MemberCampusPage } from './pages/MemberCampusPage';
import { AdminPortalPage } from './pages/AdminPortalPage';
import { InternalDrivePage } from './pages/InternalDrivePage';
import {
  ImpressumPage,
  PrivacyPage,
  TermsPage,
  CancellationPage,
} from './pages/LegalPages';

const SEO_ROUTE_META: Record<string, { title: string; description: string }> = {
  '/': {
    title: 'Open Airway Academy | Atemwegsorientierte Zahnmedizin & KFO-Fortbildung',
    description:
      'Wissenschaftlich fundierte Fortbildungen für Zahnärzte und Kieferorthopäden zu Atemwegen, Schlaf und Funktion. Kurse in München, Hamburg & Frankfurt sowie Mitglieder-Campus.',
  },
  '/kurse': {
    title: 'Kurse & Curricula (Kurse 2–5 + KFO Aligner Curriculum) | Open Airway Academy',
    description:
      'Alle 4 Fortbildungsmodule (Kurse 2 bis 5) und das KFO Aligner Curriculum in München, Hamburg & Frankfurt. Termine, Referenten, Teilnahmezertifikat und Anmeldung.',
  },
  '/patienten': {
    title: 'Infos für Patienten & Eltern: Schnarchen, Schlafapnoe & Mundatmung | Open Airway',
    description:
      'Verständliche Aufklärung über Mundatmung bei Kindern, Schnarchen, Schlafapnoe, Zungenband und Ernährung (Be Fit) – inklusive zertifiziertem Praxisfinder.',
  },
  '/ueber-uns': {
    title: 'Akademie, Gründer & Referenten | Open Airway Academy',
    description:
      'Lernen Sie die Gründer Dr. Matthias Müller, Kathrin Falk und Dr. Christian Leonhardt sowie unser internationales Referententeam kennen.',
  },
  '/standorte': {
    title: 'Standorte, Seminarlocations & Partnerpraxen | Open Airway Academy',
    description:
      'Highlight Towers München, GINN Hotel Hamburg sowie zertifizierte Open Airway Standorte und Partnerpraxen in Hamburg und Dachau.',
  },
  '/mitgliederbereich': {
    title: 'Mitglieder-Campus & Teilnehmer-Login | Open Airway Academy',
    description:
      'Geschützter Wissens-Campus für Kursteilnehmer: Dauerhafter Zugriff auf freigeschaltete Video-Replays, Fachartikel und Praxis-Vorlagen.',
  },
};

function RouteMetaAndScroll() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const cleanPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
    const meta = SEO_ROUTE_META[cleanPath] || SEO_ROUTE_META['/'];
    document.title = meta.title;
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) {
      descEl.setAttribute('content', meta.description);
    }

    if (hash) {
      setTimeout(() => {
        const target = document.getElementById(hash.substring(1));
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      }, 60);
      return;
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}

export const App: React.FC = () => {
  return (
    <AcademyProvider>
      <div className="min-h-screen flex flex-col bg-[#FBF9F5] text-[#181716] selection:bg-[#2B4C6F] selection:text-white">
        <RouteMetaAndScroll />
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/kurse" element={<CoursesPage />} />
            <Route path="/kurse/" element={<CoursesPage />} />
            <Route path="/courses" element={<CoursesPage />} />
            <Route path="/ueber-uns" element={<AboutPage />} />
            <Route path="/ueber-uns/" element={<AboutPage />} />
            <Route path="/standorte" element={<LocationsPage />} />
            <Route path="/standorte/" element={<LocationsPage />} />
            <Route path="/hamburg" element={<LocationsPage />} />
            <Route path="/hamburg/" element={<LocationsPage />} />
            <Route path="/dachau" element={<LocationsPage />} />
            <Route path="/dachau/" element={<LocationsPage />} />
            <Route path="/patienten" element={<PatientsPage />} />
            <Route path="/patienten/" element={<PatientsPage />} />
            <Route path="/patients" element={<PatientsPage />} />
            <Route path="/mitgliederbereich" element={<MemberCampusPage />} />
            <Route path="/mitgliederbereich/" element={<MemberCampusPage />} />
            <Route path="/login" element={<MemberCampusPage />} />
            <Route path="/admin" element={<AdminPortalPage />} />
            <Route path="/admin/" element={<AdminPortalPage />} />
            <Route path="/intern" element={<InternalDrivePage />} />
            <Route path="/intern/" element={<InternalDrivePage />} />
            <Route path="/referenten-drive" element={<InternalDrivePage />} />
            <Route path="/impressum" element={<ImpressumPage />} />
            <Route path="/impressum/" element={<ImpressumPage />} />
            <Route path="/datenschutz" element={<PrivacyPage />} />
            <Route path="/datenschutz/" element={<PrivacyPage />} />
            <Route path="/agb" element={<TermsPage />} />
            <Route path="/agb/" element={<TermsPage />} />
            <Route path="/widerruf" element={<CancellationPage />} />
            <Route path="/widerruf/" element={<CancellationPage />} />
            <Route path="/vertrag-widerrufen" element={<CancellationPage />} />
            <Route path="/vertrag-widerrufen/" element={<CancellationPage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </AcademyProvider>
  );
};

export default App;
