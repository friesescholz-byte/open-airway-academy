import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  MapPin,
  Mail,
  Menu,
  X,
  ChevronDown,
  Lock,
  ArrowRight,
  Stethoscope,
  Users,
} from 'lucide-react';
import { ASSETS, COMPANY_INFO } from '../../constants/assets';
import { useAcademy } from '../../context/AcademyContext';

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [coursesMenuOpen, setCoursesMenuOpen] = useState(false);
  const [patientsMenuOpen, setPatientsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { courses } = useAcademy();
  const dropdownTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const patientsTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setCoursesMenuOpen(false);
    setPatientsMenuOpen(false);
    if (location.hash) {
      const id = location.hash.replace('#', '');
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 80);
    }
  }, [location]);

  const handleEnter = () => {
    if (dropdownTimerRef.current) clearTimeout(dropdownTimerRef.current);
    setPatientsMenuOpen(false);
    setCoursesMenuOpen(true);
  };

  const handleLeave = () => {
    dropdownTimerRef.current = setTimeout(() => setCoursesMenuOpen(false), 180);
  };

  const handlePatientsEnter = () => {
    if (patientsTimerRef.current) clearTimeout(patientsTimerRef.current);
    setCoursesMenuOpen(false);
    setPatientsMenuOpen(true);
  };

  const handlePatientsLeave = () => {
    patientsTimerRef.current = setTimeout(() => setPatientsMenuOpen(false), 180);
  };

  const patientChapters = [
    { id: 'ursachen', label: 'Ursachen & Symptome', sub: 'Nasen- vs. Mundatmung verstehen' },
    { id: 'babys', label: 'Babys (0–3 Jahre)', sub: 'Stillen, Zungenband & Schnuller' },
    { id: 'kinder', label: 'Kinder & Jugendliche', sub: 'Wachstumsfenster 3–16 Jahre' },
    { id: 'erwachsene', label: 'Erwachsene: Schlaf & Kiefer', sub: 'Schnarchen, Schlafapnoe & Kauorgan' },
    { id: 'befit', label: 'Ernährung: Be Fit', sub: 'Stoffwechsel & freie Atemwege' },
    { id: 'praxisfinder', label: 'Praxisfinder & Standorte', sub: '31 Praxen nach PLZ & Ort suchen' },
  ];

  const isPatientPage = location.pathname.startsWith('/patienten');

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Top Academic & Utility Bar */}
      <div className="bg-[#1C334D] text-slate-200 text-xs py-2 px-4 sm:px-6 lg:px-8 border-b border-white/10">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-2">
          <div className="flex items-center gap-4 sm:gap-6 flex-wrap">
            <span className="inline-flex items-center gap-1.5 text-slate-200">
              <MapPin className="w-3.5 h-3.5 text-[#64B2E4]" />
              <span>München · Hamburg · Frankfurt · Zertifiziertes Praxis-Netzwerk</span>
            </span>
          </div>
          <div className="flex items-center gap-4">
            <Link
              to={isPatientPage ? '/' : '/patienten/'}
              className="inline-flex items-center gap-1.5 font-semibold text-[#64B2E4] hover:text-white transition-colors"
            >
              {isPatientPage ? (
                <>
                  <Stethoscope className="w-3.5 h-3.5" />
                  <span>Für Zahnärzte &amp; KFOs</span>
                </>
              ) : (
                <>
                  <Users className="w-3.5 h-3.5" />
                  <span>Für Patienten &amp; Eltern</span>
                </>
              )}
            </Link>
            <span className="text-white/20 hidden sm:inline">|</span>
            <a
              href={`mailto:${COMPANY_INFO.email}`}
              className="hidden sm:inline-flex items-center gap-1.5 text-slate-300 hover:text-white transition-colors"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>{COMPANY_INFO.email}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav
        className={`bg-white/95 backdrop-blur-md transition-all duration-200 border-b ${
          scrolled ? 'border-slate-200/90 shadow-sm py-3' : 'border-slate-200/60 py-3.5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center group" aria-label="Open Airway Academy — Startseite">
            <img
              src={ASSETS.logoColor}
              alt="Open Airway Academy — Kompetenz für Schlaf & Atmung"
              className="h-11 sm:h-12 lg:h-13 w-auto object-contain transition-transform duration-200 group-hover:scale-[1.01]"
            />
          </Link>

          {/* Desktop 5-Page Architecture (kein Shop!) */}
          <div className="hidden lg:flex items-center gap-6 xl:gap-7 text-[14px] font-semibold text-slate-700">
            <Link
              to="/"
              className={`py-1 transition-colors hover:text-[#2B4C6F] ${
                location.pathname === '/' ? 'text-[#2B4C6F] font-bold border-b-2 border-[#64B2E4]' : ''
              }`}
            >
              Startseite
            </Link>

            {/* Kurse Dropdown */}
            <div className="relative py-2" onMouseEnter={handleEnter} onMouseLeave={handleLeave}>
              <div className="flex items-center gap-1">
                <Link
                  to="/kurse/"
                  className={`py-1 transition-colors hover:text-[#2B4C6F] ${
                    location.pathname.startsWith('/kurse')
                      ? 'text-[#2B4C6F] font-bold border-b-2 border-[#64B2E4]'
                      : ''
                  }`}
                >
                  Kurse
                </Link>
                <button
                  type="button"
                  onClick={() => setCoursesMenuOpen((v) => !v)}
                  aria-label="Kursmenü öffnen"
                  className="p-0.5 text-slate-400 hover:text-[#2B4C6F]"
                >
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform ${coursesMenuOpen ? 'rotate-180 text-[#2B4C6F]' : ''}`}
                  />
                </button>
              </div>

              {coursesMenuOpen && (
                <div className="absolute top-full -left-6 pt-2.5 z-50">
                  <div className="w-[460px] bg-white rounded-2xl shadow-elevated border border-slate-200/95 overflow-hidden">
                    <div className="p-4">
                      <div className="flex items-center justify-between px-2.5 pb-2.5 mb-2 border-b border-slate-100">
                        <span className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#2B4C6F]">
                          Die 4 Akademie-Module
                        </span>
                        <span className="text-[11px] font-medium text-slate-400">
                          Direkt auf Kursseite filtern
                        </span>
                      </div>

                      <div className="space-y-1">
                        {courses
                          .filter((c) => !c.id.includes('kfo'))
                          .map((c) => (
                            <Link
                              key={c.id}
                              to={`/kurse/?modul=${c.id}`}
                              onClick={() => setCoursesMenuOpen(false)}
                              className="group flex items-start gap-3 px-2.5 py-2.5 rounded-xl hover:bg-[#F4F8FC] transition-colors"
                            >
                              <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#2B4C6F] bg-[#EBF5FC] px-2 py-0.5 rounded-md whitespace-nowrap flex-shrink-0 mt-0.5">
                                {c.moduleNumber}
                              </span>
                              <div className="min-w-0 flex-1">
                                <div className="text-[13px] font-bold text-[#181716] group-hover:text-[#2B4C6F] leading-snug">
                                  {c.title}
                                </div>
                              </div>
                            </Link>
                          ))}
                      </div>

                      {/* KFO Aligner Curriculum (alle 4 Module zusammen) */}
                      {courses
                        .filter((c) => c.id.includes('kfo'))
                        .map((c) => (
                          <Link
                            key={c.id}
                            to={`/kurse/?modul=${c.id}`}
                            onClick={() => setCoursesMenuOpen(false)}
                            className="mt-3 pt-3 border-t border-slate-100 group block px-3 py-2.5 rounded-xl bg-[#F8FAFC] hover:bg-[#EBF5FC]/55 border border-slate-200/70 transition-colors"
                          >
                            <div className="flex items-center justify-between gap-2 text-[11px]">
                              <span className="font-extrabold uppercase tracking-wider text-[#2B4C6F]">
                                KFO Aligner Curriculum
                              </span>
                              <span className="font-bold text-[#13294B] bg-white px-2 py-0.5 rounded-md border border-slate-200 whitespace-nowrap">
                                Alle 4 Module zusammen
                              </span>
                            </div>
                            <div className="text-xs font-medium text-slate-600 mt-1">
                              Intensiv-Curriculum (Deutsch) mit Dr. Josef Diemer
                            </div>
                          </Link>
                        ))}
                    </div>

                    {/* Footer-Leiste */}
                    <div className="px-5 py-3 bg-[#F7FAFC] border-t border-slate-200/80 flex items-center justify-between gap-4">
                      <Link
                        to="/kurse/"
                        onClick={() => setCoursesMenuOpen(false)}
                        className="text-xs font-extrabold text-[#2B4C6F] hover:text-[#1C334D] inline-flex items-center gap-1.5"
                      >
                        <span>Alle Kurse &amp; Termine ansehen</span>
                        <ArrowRight className="w-3.5 h-3.5 text-[#3E92CA]" />
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <Link
              to="/ueber-uns/"
              className={`py-1 transition-colors hover:text-[#2B4C6F] ${
                location.pathname.startsWith('/ueber-uns')
                  ? 'text-[#2B4C6F] font-bold border-b-2 border-[#64B2E4]'
                  : ''
              }`}
            >
              Akademie &amp; Dozenten
            </Link>

            <Link
              to="/standorte/"
              className={`py-1 transition-colors hover:text-[#2B4C6F] ${
                location.pathname.startsWith('/standorte')
                  ? 'text-[#2B4C6F] font-bold border-b-2 border-[#64B2E4]'
                  : ''
              }`}
            >
              Standorte
            </Link>

            {/* Für Patienten Dropdown (sehr übersichtlich) */}
            <div
              className="relative py-2"
              onMouseEnter={handlePatientsEnter}
              onMouseLeave={handlePatientsLeave}
            >
              <div className="flex items-center gap-1">
                <Link
                  to="/patienten/"
                  className={`py-1 transition-colors hover:text-[#2B4C6F] ${
                    location.pathname.startsWith('/patienten')
                      ? 'text-[#2B4C6F] font-bold border-b-2 border-[#64B2E4]'
                      : ''
                  }`}
                >
                  Für Patienten
                </Link>
                <button
                  type="button"
                  onClick={() => setPatientsMenuOpen((v) => !v)}
                  aria-label="Patientenmenü öffnen"
                  className="p-0.5 text-slate-400 hover:text-[#2B4C6F]"
                >
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform ${
                      patientsMenuOpen ? 'rotate-180 text-[#2B4C6F]' : ''
                    }`}
                  />
                </button>
              </div>

              {patientsMenuOpen && (
                <div className="absolute top-full right-0 pt-2.5 z-50">
                  <div className="w-[320px] bg-white rounded-2xl shadow-elevated border border-slate-200/95 overflow-hidden p-3">
                    <div className="px-2.5 pb-2 mb-1.5 border-b border-slate-100">
                      <span className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#2B4C6F]">
                        Für Patienten &amp; Eltern
                      </span>
                    </div>
                    <div className="space-y-0.5">
                      {patientChapters.map((ch) => (
                        <Link
                          key={ch.id}
                          to={`/patienten/#${ch.id}`}
                          onClick={() => {
                            setPatientsMenuOpen(false);
                            if (location.pathname.startsWith('/patienten')) {
                              document.getElementById(ch.id)?.scrollIntoView({ behavior: 'smooth' });
                            }
                          }}
                          className="group flex items-center justify-between gap-3 px-2.5 py-2 rounded-xl hover:bg-[#F4F8FC] transition-colors"
                        >
                          <div>
                            <div className="text-[13px] font-bold text-[#181716] group-hover:text-[#2B4C6F] leading-snug">
                              {ch.label}
                            </div>
                            <div className="text-[11px] text-slate-500">{ch.sub}</div>
                          </div>
                          <ArrowRight className="w-3.5 h-3.5 text-slate-300 group-hover:text-[#2B4C6F] group-hover:translate-x-0.5 transition-all flex-shrink-0" />
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="hidden lg:flex items-center gap-3">
            <Link
              to="/mitgliederbereich/"
              className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold border transition-all ${
                location.pathname.startsWith('/mitgliederbereich')
                  ? 'bg-[#EBF5FC] text-[#2B4C6F] border-[#64B2E4]'
                  : 'bg-white text-slate-700 border-slate-300/90 hover:border-[#2B4C6F] hover:text-[#2B4C6F]'
              }`}
            >
              <Lock className="w-3.5 h-3.5 text-[#3E92CA]" />
              <span>Campus Login</span>
            </Link>
            <Link
              to="/kurse/#anfrage"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#2B4C6F] hover:bg-[#1C334D] text-white text-xs font-bold border border-[#1C334D] border-b-[3px] border-b-[#132437] shadow-xs transition-all"
            >
              <span>Kurs anmelden</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#64B2E4]" />
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Navigation umschalten"
            className="lg:hidden p-2 rounded-xl border border-slate-200 text-[#181716] hover:bg-slate-50"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden bg-white border-t border-slate-200 px-4 py-5 space-y-2 shadow-lg">
            <Link to="/" className="block px-3 py-2.5 rounded-xl font-bold text-[#181716] hover:bg-slate-50">
              Startseite (Akademie)
            </Link>
            <Link to="/kurse/" className="block px-3 py-2.5 rounded-xl font-bold text-[#181716] hover:bg-slate-50">
              Kurse &amp; Curricula (Kurse 2–5 + KFO)
            </Link>
            <Link to="/ueber-uns/" className="block px-3 py-2.5 rounded-xl font-bold text-[#181716] hover:bg-slate-50">
              Akademie &amp; Dozenten
            </Link>
            <Link to="/standorte/" className="block px-3 py-2.5 rounded-xl font-bold text-[#181716] hover:bg-slate-50">
              Standorte &amp; Partnerpraxen
            </Link>
            <Link to="/patienten/" className="block px-3 py-2.5 rounded-xl font-bold text-[#2B4C6F] bg-[#EBF5FC]/60">
              Informationen für Patienten &amp; Eltern
            </Link>
            <div className="pt-3 border-t border-slate-100 grid grid-cols-2 gap-2.5">
              <Link
                to="/mitgliederbereich/"
                className="flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl border border-slate-300 font-bold text-xs text-[#181716]"
              >
                <Lock className="w-3.5 h-3.5 text-[#3E92CA]" />
                <span>Campus Login</span>
              </Link>
              <Link
                to="/kurse/#anfrage"
                className="flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-[#2B4C6F] text-white font-bold text-xs"
              >
                <span>Kurs anmelden</span>
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};
