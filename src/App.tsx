import React, { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AcademyProvider } from './context/AcademyContext';
import { AudienceProvider } from './context/AudienceContext';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { HomePage } from './pages/HomePage';
import { CoursesPage } from './pages/CoursesPage';
import { AboutPage } from './pages/AboutPage';
import DozentenPage from './pages/DozentenPage';
import StandortDetailPage from './pages/StandortDetailPage';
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

const AKADEMIE_META = {
  title: 'Akademie & Gründer | Open Airway Academy',
  description:
    'Die Open Airway Academy stellt sich vor: unser Ansatz für atemwegsorientierte Zahnmedizin, die Gründer Dr. Matthias Müller und Kathrin Falk und warum Praxen bei uns Kurse besuchen.',
};

const DACHAU_META = {
  title: 'Open Airway Dachau | Interdisziplinärer Standort bei München',
  description:
    'Open Airway Standort Dachau: Zahnheilkunde, Kieferorthopädie, HNO, Hebammen, Orthopädie und Osteopathie arbeiten im Airway-Konzept zusammen.',
};

const HAMBURG_META = {
  title: 'Open Airway Hamburg | Interdisziplinärer Standort',
  description:
    'Open Airway Standort Hamburg: Zahnheilkunde, Kieferorthopädie, HNO, Kinder- und Jugendmedizin, Neurofeedback und Osteopathie arbeiten im Airway-Konzept zusammen.',
};

const SEO_ROUTE_META: Record<string, { title: string; description: string }> = {
  '/': {
    title: 'Open Airway Academy | Fortbildung für Zahnärzte und Kieferorthopäden',
    description:
      'Wissenschaftlich fundierte Fortbildungen für Zahnärzte und Kieferorthopäden zu Atemwegen, Schlaf und Funktion – einzeln buchbare Kurse und Mitglieder-Campus.',
  },
  '/kurse': {
    title: 'Kurse & Termine | Open Airway Academy',
    description:
      'Alle Kurse der Open Airway Academy kompakt im Überblick – mit Veranstaltungsort, Terminen, Referenten und direkter Anmeldung. Inklusive KFO Aligner Curriculum.',
  },
  '/patienten': {
    title: 'Infos für Patienten & Eltern: Schnarchen, Schlafapnoe & Mundatmung | Open Airway',
    description:
      'Verständliche Aufklärung über Mundatmung bei Kindern, Schnarchen, Schlafapnoe, Zungenband und Ernährung (Be Fit) – inklusive Praxisfinder.',
  },
  '/akademie': AKADEMIE_META,
  '/ueber-uns': AKADEMIE_META,
  '/dozenten': {
    title: 'Dozenten | Referentinnen und Referenten der Open Airway Academy',
    description:
      'Unsere Dozentinnen und Dozenten aus Zahnheilkunde, Kieferorthopädie, HNO-Heilkunde, Schlafmedizin und Atemphysiologie – mit ihren Kursen bei Open Airway.',
  },
  '/standorte': {
    title: 'Standorte | Open Airway Partnerpraxen in Dachau und Hamburg',
    description:
      'Open Airway Standorte sind Praxen, die das Airway-Konzept interdisziplinär anbieten – aktuell in Dachau und Hamburg, demnächst in der Rhön und in Frankfurt am Main.',
  },
  '/standorte/dachau': DACHAU_META,
  '/dachau': DACHAU_META,
  '/standorte/hamburg': HAMBURG_META,
  '/hamburg': HAMBURG_META,
  '/mitgliederbereich': {
    title: 'Campus-Login für Kursteilnehmer | Open Airway Academy',
    description:
      'Geschützter Campus für Kursteilnehmer: dauerhafter Zugriff auf freigeschaltete Video-Replays, Fachartikel und Praxis-Vorlagen.',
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
      <AudienceProvider>
        <div className="min-h-screen flex flex-col bg-[#FBF9F5] text-[#181716] selection:bg-[#2B4C6F] selection:text-white">
          <RouteMetaAndScroll />
          <Navbar />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/kurse" element={<CoursesPage />} />
              <Route path="/kurse/" element={<CoursesPage />} />
              <Route path="/courses" element={<CoursesPage />} />
              <Route path="/akademie" element={<AboutPage />} />
              <Route path="/akademie/" element={<AboutPage />} />
              <Route path="/ueber-uns" element={<AboutPage />} />
              <Route path="/ueber-uns/" element={<AboutPage />} />
              <Route path="/dozenten" element={<DozentenPage />} />
              <Route path="/dozenten/" element={<DozentenPage />} />
              <Route path="/standorte" element={<LocationsPage />} />
              <Route path="/standorte/" element={<LocationsPage />} />
              <Route path="/standorte/dachau" element={<StandortDetailPage standort="dachau" />} />
              <Route path="/standorte/dachau/" element={<StandortDetailPage standort="dachau" />} />
              <Route path="/dachau" element={<StandortDetailPage standort="dachau" />} />
              <Route path="/dachau/" element={<StandortDetailPage standort="dachau" />} />
              <Route path="/standorte/hamburg" element={<StandortDetailPage standort="hamburg" />} />
              <Route path="/standorte/hamburg/" element={<StandortDetailPage standort="hamburg" />} />
              <Route path="/hamburg" element={<StandortDetailPage standort="hamburg" />} />
              <Route path="/hamburg/" element={<StandortDetailPage standort="hamburg" />} />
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
      </AudienceProvider>
    </AcademyProvider>
  );
};

export default App;
