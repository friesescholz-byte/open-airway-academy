import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, ChevronDown, Lock, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { ASSETS } from '../../constants/assets';
import { useAcademy } from '../../context/AcademyContext';
import { useAudience } from '../../context/AudienceContext';

const ease = [0.22, 1, 0.36, 1] as const;

type MenuKey = 'kurse' | 'standorte' | null;

/** Kapitel der Patientenseite (Anker in PatientsPage.tsx) */
const PATIENT_CHAPTERS = [
  { id: 'ursachen', label: 'Ursachen', long: 'Ursachen & Symptome' },
  { id: 'babys', label: 'Babys', long: 'Babys (0–3 Jahre)' },
  { id: 'kinder', label: 'Kinder', long: 'Kinder & Jugendliche' },
  { id: 'erwachsene', label: 'Erwachsene', long: 'Erwachsene: Schlaf & Kiefer' },
  { id: 'befit', label: 'Ernährung', long: 'Ernährung: Be Fit' },
  { id: 'faq', label: 'Häufige Fragen', long: 'Häufige Fragen' },
];

const STANDORT_LINKS = [
  { to: '/standorte/', label: 'Übersicht', sub: 'Alle Open Airway Standorte' },
  { to: '/standorte/dachau/', label: 'Open Airway Dachau', sub: 'Interdisziplinäres Netzwerk bei München' },
  { to: '/standorte/hamburg/', label: 'Open Airway Hamburg', sub: 'Interdisziplinäres Netzwerk in Hamburg' },
];

const isActivePath = (pathname: string, prefixes: string[]) =>
  prefixes.some((p) => pathname === p || pathname.startsWith(`${p}/`) || pathname.startsWith(p));

const ActiveBar: React.FC<{ show: boolean }> = ({ show }) =>
  show ? <span className="absolute left-0 right-0 -bottom-[3px] h-[2px] rounded-full bg-[#2B4C6F]" /> : null;

export const Navbar: React.FC = () => {
  const location = useLocation();
  const { courses } = useAcademy();
  const { audience, setAudience } = useAudience();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<MenuKey>(null);
  const [scrolled, setScrolled] = useState(false);
  const [activeChapter, setActiveChapter] = useState<string | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const navRef = useRef<HTMLElement | null>(null);

  const isPatientMode = audience === 'patienten';
  const onPatientPage = location.pathname.startsWith('/patienten');
  const homePath = isPatientMode ? '/patienten/' : '/';

  /* Scroll-Zustand für feine Trennlinie */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* Bei Routenwechsel alles schließen & Hash-Anker ansteuern */
  useEffect(() => {
    setMobileOpen(false);
    setOpenMenu(null);
    if (location.hash) {
      const id = location.hash.replace('#', '');
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 80);
    }
  }, [location.pathname, location.hash]);

  /* Escape & Klick außerhalb schließen Dropdowns */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    const onClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setOpenMenu(null);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onClick);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onClick);
    };
  }, []);

  /* Mobile-Drawer: Body-Scroll sperren */
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  /* Scrollspy für Patienten-Kapitel */
  useEffect(() => {
    if (!onPatientPage) {
      setActiveChapter(null);
      return;
    }
    const sections = PATIENT_CHAPTERS.map((c) => document.getElementById(c.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (sections.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActiveChapter(visible[0].target.id);
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [onPatientPage, location.pathname]);

  const openWithHover = (key: MenuKey) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpenMenu(key);
  };
  const closeWithDelay = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpenMenu(null), 160);
  };

  const scrollToChapter = (id: string) => {
    setMobileOpen(false);
    if (onPatientPage) {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navLinkClass = (active: boolean) =>
    `relative py-2 text-[15px] font-medium transition-colors duration-200 ${
      active ? 'text-[#13253F]' : 'text-slate-600 hover:text-[#13253F]'
    }`;

  const singleCourses = courses.filter((c) => !c.id.includes('kfo'));
  const alignerCourses = courses.filter((c) => c.id.includes('kfo'));

  return (
    <header ref={navRef} className="sticky top-0 z-50 w-full">
      {/* ------------------------------------------------------------------ */}
      {/* Obere Leiste: Zielgruppen-Schalter + Campus-Login                    */}
      {/* ------------------------------------------------------------------ */}
      <div className="bg-[#13253F] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-stretch justify-between gap-4 h-10">
          <nav aria-label="Zielgruppe wählen" className="flex items-stretch w-full sm:w-auto">
            {(
              [
                {
                  key: 'fachpublikum' as const,
                  to: '/',
                  label: 'Info für Zahnärzte & Kieferorthopäden',
                  short: 'Zahnärzte & KFO',
                },
                {
                  key: 'patienten' as const,
                  to: '/patienten/',
                  label: 'Info für Patienten & Eltern',
                  short: 'Patienten & Eltern',
                },
              ]
            ).map((seg, idx) => {
              const active = audience === seg.key;
              return (
                <React.Fragment key={seg.key}>
                  {idx === 1 && (
                    <span aria-hidden="true" className="self-center h-3.5 w-px bg-white/20 mx-3 sm:mx-5" />
                  )}
                  <Link
                    to={seg.to}
                    onClick={() => setAudience(seg.key)}
                    aria-current={active ? 'true' : undefined}
                    className={`relative flex flex-1 sm:flex-none items-center justify-center sm:justify-start text-[12.5px] sm:text-[13px] tracking-[0.01em] transition-colors duration-200 ${
                      active ? 'text-white font-medium' : 'text-white/60 hover:text-white'
                    }`}
                  >
                    <span className="hidden md:inline">{seg.label}</span>
                    <span className="md:hidden">{seg.short}</span>
                    {active && (
                      <motion.span
                        layoutId="oa-audience-indicator"
                        transition={{ duration: 0.4, ease }}
                        className="absolute left-1/2 -translate-x-1/2 sm:left-0 sm:translate-x-0 bottom-0 h-[3px] w-8 rounded-t-sm bg-airway-sun"
                      />
                    )}
                  </Link>
                </React.Fragment>
              );
            })}
          </nav>

          <Link
            to="/mitgliederbereich/"
            className={`hidden sm:inline-flex items-center gap-1.5 text-[13px] transition-colors duration-200 ${
              location.pathname.startsWith('/mitgliederbereich') ? 'text-white' : 'text-white/60 hover:text-white'
            }`}
          >
            <Lock className="w-3.5 h-3.5" strokeWidth={1.5} />
            <span>Campus-Login</span>
          </Link>
        </div>
      </div>

      {/* ------------------------------------------------------------------ */}
      {/* Hauptnavigation                                                      */}
      {/* ------------------------------------------------------------------ */}
      <div
        className={`bg-white/95 backdrop-blur-md border-b transition-colors duration-200 ${
          scrolled ? 'border-slate-200' : 'border-slate-200/60'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-6">
          <Link
            to={homePath}
            className="flex items-center flex-shrink-0"
            aria-label={isPatientMode ? 'Open Airway — Information für Patienten & Eltern' : 'Open Airway Academy — Startseite'}
          >
            <img
              src={ASSETS.logoColor}
              alt="Open Airway Academy — Kompetenz für Schlaf & Atmung"
              className="h-10 sm:h-11 w-auto object-contain"
            />
          </Link>

          {/* Desktop-Navigation */}
          {!isPatientMode ? (
            <nav aria-label="Hauptnavigation" className="hidden lg:flex items-center gap-8 xl:gap-10">
              <Link to="/akademie/" className={navLinkClass(isActivePath(location.pathname, ['/akademie', '/ueber-uns']))}>
                Akademie
                <ActiveBar show={isActivePath(location.pathname, ['/akademie', '/ueber-uns'])} />
              </Link>
              <Link to="/dozenten/" className={navLinkClass(isActivePath(location.pathname, ['/dozenten']))}>
                Dozenten
                <ActiveBar show={isActivePath(location.pathname, ['/dozenten'])} />
              </Link>

              {/* Kurse */}
              <div className="relative" onMouseEnter={() => openWithHover('kurse')} onMouseLeave={closeWithDelay}>
                <div className="flex items-center gap-1">
                  <Link to="/kurse/" className={navLinkClass(isActivePath(location.pathname, ['/kurse', '/courses']))}>
                    Kurse
                    <ActiveBar show={isActivePath(location.pathname, ['/kurse', '/courses'])} />
                  </Link>
                  <button
                    type="button"
                    aria-label="Kursmenü öffnen"
                    aria-expanded={openMenu === 'kurse'}
                    onClick={() => setOpenMenu((m) => (m === 'kurse' ? null : 'kurse'))}
                    className="p-1 -mr-1 text-slate-400 hover:text-[#13253F] transition-colors"
                  >
                    <ChevronDown
                      strokeWidth={1.5}
                      className={`w-4 h-4 transition-transform duration-200 ${openMenu === 'kurse' ? 'rotate-180' : ''}`}
                    />
                  </button>
                </div>
                <AnimatePresence>
                  {openMenu === 'kurse' && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 6 }}
                      transition={{ duration: 0.25, ease }}
                      className="absolute top-full left-1/2 -translate-x-1/2 pt-4 z-50"
                    >
                      <div className="w-[440px] bg-white rounded-xl border border-slate-200 shadow-[0_20px_48px_-24px_rgba(19,37,63,0.28)] overflow-hidden">
                        <Link
                          to="/kurse/"
                          className="group flex items-center justify-between px-6 py-4 border-b border-slate-100 hover:bg-[#FBF9F5] transition-colors"
                        >
                          <span className="text-[15px] font-medium text-[#13253F]">Alle Kurse im Überblick</span>
                          <ArrowRight
                            strokeWidth={1.5}
                            className="w-4 h-4 text-slate-400 group-hover:text-[#13253F] group-hover:translate-x-0.5 transition-all"
                          />
                        </Link>
                        <ul className="py-2">
                          {[...singleCourses, ...alignerCourses].map((c) => (
                            <li key={c.id}>
                              <Link
                                to={`/kurse/#${c.id}`}
                                className="group flex items-baseline gap-4 px-6 py-3 hover:bg-[#FBF9F5] transition-colors"
                              >
                                <span className="w-[68px] flex-shrink-0 text-[12px] font-medium text-slate-500 leading-snug">
                                  {c.id.includes('kfo') ? 'Aligner' : c.moduleNumber}
                                </span>
                                <span className="min-w-0">
                                  <span className="block text-[14px] text-[#181716] leading-snug group-hover:text-[#13253F]">
                                    {c.title}
                                  </span>
                                  <span className="block text-[12px] text-slate-500 mt-0.5">{c.location}</span>
                                </span>
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Standorte */}
              <div className="relative" onMouseEnter={() => openWithHover('standorte')} onMouseLeave={closeWithDelay}>
                <div className="flex items-center gap-1">
                  <Link to="/standorte/" className={navLinkClass(isActivePath(location.pathname, ['/standorte', '/dachau', '/hamburg']))}>
                    Standorte
                    <ActiveBar show={isActivePath(location.pathname, ['/standorte', '/dachau', '/hamburg'])} />
                  </Link>
                  <button
                    type="button"
                    aria-label="Standortmenü öffnen"
                    aria-expanded={openMenu === 'standorte'}
                    onClick={() => setOpenMenu((m) => (m === 'standorte' ? null : 'standorte'))}
                    className="p-1 -mr-1 text-slate-400 hover:text-[#13253F] transition-colors"
                  >
                    <ChevronDown
                      strokeWidth={1.5}
                      className={`w-4 h-4 transition-transform duration-200 ${openMenu === 'standorte' ? 'rotate-180' : ''}`}
                    />
                  </button>
                </div>
                <AnimatePresence>
                  {openMenu === 'standorte' && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 6 }}
                      transition={{ duration: 0.25, ease }}
                      className="absolute top-full left-1/2 -translate-x-1/2 pt-4 z-50"
                    >
                      <div className="w-[320px] bg-white rounded-xl border border-slate-200 shadow-[0_20px_48px_-24px_rgba(19,37,63,0.28)] overflow-hidden py-2">
                        {STANDORT_LINKS.map((s, i) => (
                          <Link
                            key={s.to}
                            to={s.to}
                            className={`group block px-6 py-3 hover:bg-[#FBF9F5] transition-colors ${
                              i === 0 ? 'border-b border-slate-100 mb-1 pb-3.5' : ''
                            }`}
                          >
                            <span className="block text-[14px] font-medium text-[#181716] group-hover:text-[#13253F]">
                              {s.label}
                            </span>
                            <span className="block text-[12px] text-slate-500 mt-0.5">{s.sub}</span>
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </nav>
          ) : (
            <nav aria-label="Kapitel für Patienten & Eltern" className="hidden lg:flex items-center gap-6 xl:gap-8">
              {PATIENT_CHAPTERS.map((ch) => {
                const active = onPatientPage && activeChapter === ch.id;
                return (
                  <Link
                    key={ch.id}
                    to={`/patienten/#${ch.id}`}
                    title={ch.long}
                    onClick={() => scrollToChapter(ch.id)}
                    className={navLinkClass(active)}
                  >
                    {ch.label}
                    <ActiveBar show={active} />
                  </Link>
                );
              })}
            </nav>
          )}

          {/* Primäraktion */}
          <div className="hidden lg:flex items-center flex-shrink-0">
            {!isPatientMode ? (
              <Link
                to="/kurse/#anfrage"
                className="inline-flex items-center gap-2 h-11 px-5 rounded-lg bg-[#13253F] hover:bg-[#1C334D] text-white text-[14px] font-medium transition-colors duration-200"
              >
                <span>Kurs anmelden</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
              </Link>
            ) : (
              <Link
                to="/patienten/#praxisfinder"
                onClick={() => scrollToChapter('praxisfinder')}
                className="inline-flex items-center gap-2 h-11 px-5 rounded-lg bg-[#13253F] hover:bg-[#1C334D] text-white text-[14px] font-medium transition-colors duration-200"
              >
                <span>Praxis finden</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
              </Link>
            )}
          </div>

          {/* Mobile-Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Menü schließen' : 'Menü öffnen'}
            aria-expanded={mobileOpen}
            className="lg:hidden -mr-2 p-2.5 rounded-lg text-[#13253F] hover:bg-slate-100 transition-colors"
          >
            {mobileOpen ? <X className="w-6 h-6" strokeWidth={1.5} /> : <Menu className="w-6 h-6" strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      {/* ------------------------------------------------------------------ */}
      {/* Mobile-Drawer                                                        */}
      {/* ------------------------------------------------------------------ */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease }}
            className="lg:hidden absolute left-0 right-0 top-full h-[calc(100dvh-112px)] overflow-y-auto bg-[#FBF9F5] border-b border-slate-200"
          >
            <div className="px-5 sm:px-8 pt-4 pb-10 flex flex-col min-h-full">
              {!isPatientMode ? (
                <nav aria-label="Hauptnavigation mobil" className="divide-y divide-slate-200/80">
                  {[
                    { to: '/akademie/', label: 'Akademie', active: isActivePath(location.pathname, ['/akademie', '/ueber-uns']) },
                    { to: '/dozenten/', label: 'Dozenten', active: isActivePath(location.pathname, ['/dozenten']) },
                    { to: '/kurse/', label: 'Kurse', active: isActivePath(location.pathname, ['/kurse', '/courses']) },
                  ].map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      className="flex items-center justify-between py-4 text-[20px] font-medium text-[#13253F]"
                    >
                      <span>{item.label}</span>
                      {item.active && <span className="oa-accent-rule oa-accent-rule--ink !w-6" />}
                    </Link>
                  ))}
                  <div className="py-4">
                    <Link to="/standorte/" className="flex items-center justify-between text-[20px] font-medium text-[#13253F]">
                      <span>Standorte</span>
                      {isActivePath(location.pathname, ['/standorte', '/dachau', '/hamburg']) && (
                        <span className="oa-accent-rule oa-accent-rule--ink !w-6" />
                      )}
                    </Link>
                    <div className="mt-3 pl-4 border-l border-slate-200 space-y-2.5">
                      <Link to="/standorte/dachau/" className="block text-[15px] text-slate-600 hover:text-[#13253F]">
                        Open Airway Dachau
                      </Link>
                      <Link to="/standorte/hamburg/" className="block text-[15px] text-slate-600 hover:text-[#13253F]">
                        Open Airway Hamburg
                      </Link>
                    </div>
                  </div>
                </nav>
              ) : (
                <nav aria-label="Kapitel für Patienten & Eltern mobil" className="divide-y divide-slate-200/80">
                  {PATIENT_CHAPTERS.map((ch) => (
                    <Link
                      key={ch.id}
                      to={`/patienten/#${ch.id}`}
                      onClick={() => scrollToChapter(ch.id)}
                      className="flex items-center justify-between py-4 text-[19px] font-medium text-[#13253F]"
                    >
                      <span>{ch.long}</span>
                      <ArrowRight className="w-4 h-4 text-slate-400" strokeWidth={1.5} />
                    </Link>
                  ))}
                  <Link to="/standorte/" className="flex items-center justify-between py-4 text-[19px] font-medium text-[#13253F]">
                    <span>Standorte</span>
                    <ArrowRight className="w-4 h-4 text-slate-400" strokeWidth={1.5} />
                  </Link>
                </nav>
              )}

              <div className="mt-8 space-y-3">
                {!isPatientMode ? (
                  <Link
                    to="/kurse/#anfrage"
                    className="flex items-center justify-center gap-2 h-12 rounded-lg bg-[#13253F] text-white text-[15px] font-medium"
                  >
                    <span>Kurs anmelden</span>
                    <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
                  </Link>
                ) : (
                  <Link
                    to="/patienten/#praxisfinder"
                    onClick={() => scrollToChapter('praxisfinder')}
                    className="flex items-center justify-center gap-2 h-12 rounded-lg bg-[#13253F] text-white text-[15px] font-medium"
                  >
                    <span>Praxis finden</span>
                    <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
                  </Link>
                )}
                <Link
                  to="/mitgliederbereich/"
                  className="flex items-center justify-center gap-2 h-12 rounded-lg border border-slate-300 bg-white text-[#13253F] text-[15px] font-medium"
                >
                  <Lock className="w-4 h-4" strokeWidth={1.5} />
                  <span>Campus-Login</span>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
