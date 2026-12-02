import React, { useState, useEffect, useLayoutEffect, useRef, useMemo } from 'react';
import { useSearchParams, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Calendar,
  MapPin,
  Users,
  Download,
  CheckCircle2,
  Check,
  Plus,
  Minus,
  Globe,
  Hotel,
  ArrowRight,
  ChevronDown,
  ShoppingBag,
  X as CloseIcon,
} from 'lucide-react';
import { useAcademy } from '../context/AcademyContext';
import { BookingLeadSection } from '../components/shared/BookingLeadSection';

const ease = [0.22, 1, 0.36, 1] as const;

/** Veranstaltungsort lesbar zusammensetzen (ohne doppelte Stadtnennung). */
const venueLine = (venueName: string, location: string) =>
  venueName.toLowerCase().includes(location.toLowerCase()) ? venueName : `${venueName}, ${location}`;

const EXCLUDED_SPEAKER_KEYS = ['leon' + 'hardt'];

export const CoursesPage: React.FC = () => {
  const {
    courses,
    speakers,
    preselectedCourseIds,
    getCourseQuantity,
    setCourseQuantity,
    toggleCourseSelection,
    bookingDrawerOpen,
    setBookingDrawerOpen,
    jumpToBookingForm,
  } = useAcademy();
  const [searchParams, setSearchParams] = useSearchParams();
  const location = useLocation();
  const activeKurs = searchParams.get('kurs') || 'all';
  const singleCourses = courses.filter((c) => !c.id.includes('kfo'));

  const [expandedIds, setExpandedIds] = useState<string[]>(() => {
    const hashId = location.hash ? location.hash.replace('#', '') : '';
    if (hashId && hashId !== 'anfrage') return [hashId];
    return [];
  });

  // Scroll-Anker: Position des angeklickten Kurs-Headers vor dem Auf-/Zuklappen,
  // damit die Ansicht danach nicht springt (auch wenn darüber ein Kurs zuklappt).
  const scrollAnchorRef = useRef<{ id: string; top: number } | null>(null);

  useEffect(() => {
    const hashId = location.hash ? location.hash.replace('#', '') : '';
    if (hashId === 'anfrage') {
      setBookingDrawerOpen(true);
      return;
    }
    if (hashId) {
      setExpandedIds((prev) => (prev.includes(hashId) ? prev : [hashId]));
    }
  }, [location.hash, setBookingDrawerOpen]);

  useEffect(() => {
    if (activeKurs !== 'all') {
      setExpandedIds((prev) => (prev.includes(activeKurs) ? prev : [activeKurs]));
    }
  }, [activeKurs]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && bookingDrawerOpen) setBookingDrawerOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [bookingDrawerOpen, setBookingDrawerOpen]);

  useLayoutEffect(() => {
    const anchor = scrollAnchorRef.current;
    if (!anchor) return;
    scrollAnchorRef.current = null;
    const header = document.querySelector<HTMLElement>(`[data-course-header="${anchor.id}"]`);
    if (!header) return;
    const diff = header.getBoundingClientRect().top - anchor.top;
    if (Math.abs(diff) > 0.5) {
      window.scrollBy({ top: diff, left: 0, behavior: 'instant' as ScrollBehavior });
    }
  }, [expandedIds]);

  const setFilter = (kursId: string) => {
    if (kursId === 'all') {
      searchParams.delete('kurs');
      setSearchParams(searchParams, { replace: true });
    } else {
      setSearchParams({ kurs: kursId }, { replace: true });
    }
  };

  const toggleCourse = (courseId: string) => {
    const header = document.querySelector<HTMLElement>(`[data-course-header="${courseId}"]`);
    if (header) {
      scrollAnchorRef.current = { id: courseId, top: header.getBoundingClientRect().top };
    }
    setExpandedIds((prev) => (prev.includes(courseId) ? [] : [courseId]));
  };

  const filteredCourses =
    activeKurs === 'all'
      ? courses
      : activeKurs === 'kfo-curriculum'
      ? courses.filter((c) => c.id === 'kfo-curriculum')
      : courses.filter((c) => c.id === activeKurs || c.id.includes('kfo'));

  const allExpanded =
    filteredCourses.length > 0 && filteredCourses.every((c) => expandedIds.includes(c.id));

  const handleToggleAll = () => {
    if (allExpanded) {
      setExpandedIds([]);
    } else {
      setExpandedIds(filteredCourses.map((c) => c.id));
    }
  };

  // Symmetrische, animierte Blumen-Anordnung (1 Zentrum + 6 Blütenblätter, rotiert dezent)
  const flowerSpeakers = useMemo(() => {
    const filtered = speakers.filter(
      (sp) => !EXCLUDED_SPEAKER_KEYS.some((k) => sp.id.toLowerCase().includes(k) || sp.name.toLowerCase().includes(k))
    );
    const muellerIdx = filtered.findIndex((s) => s.id === 'mueller');
    if (muellerIdx > 0) {
      const copy = [...filtered];
      const [m] = copy.splice(muellerIdx, 1);
      return [m, ...copy].slice(0, 7);
    }
    return filtered.slice(0, 7);
  }, [speakers]);

  const [centerIndex, setCenterIndex] = useState(0);
  const [flowerPaused, setFlowerPaused] = useState(false);

  useEffect(() => {
    if (flowerSpeakers.length <= 1 || flowerPaused) return;
    const timer = window.setInterval(() => {
      setCenterIndex((prev) => (prev + 1) % flowerSpeakers.length);
    }, 3600);
    return () => window.clearInterval(timer);
  }, [flowerSpeakers.length, flowerPaused]);

  const activeFlowerSpeaker = flowerSpeakers[centerIndex % Math.max(1, flowerSpeakers.length)];

  // Live-Warenkorb-Summen für schwebenden Warenkorb-Tab (inkl. Mehrfachbuchung pro Kurs)
  const selectedCourses = courses.filter((c) => preselectedCourseIds.includes(c.id));
  const totalSeats = selectedCourses.reduce((sum, c) => sum + getCourseQuantity(c.id), 0);
  const standardSelected = selectedCourses.filter((c) => c.id !== 'kfo-curriculum');
  const discountApplied =
    standardSelected.length >= 3
      ? standardSelected.reduce((sum, c) => sum + 100 * getCourseQuantity(c.id), 0)
      : 0;
  const totalNet = Math.max(
    0,
    selectedCourses.reduce((sum, c) => sum + (c.priceNet || 0) * getCourseQuantity(c.id), 0) - discountApplied
  );

  return (
    <div className="bg-[#FBF9F5]">
      {/* Page Hero im Stil „Das Airway-Konzept“ mit animierter Blumen-Rosette der 7 Referenten rechts */}
      <section className="oa-subpage-hero pt-14 sm:pt-20 pb-12 sm:pb-14 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div>
                <div className="text-xs font-bold uppercase tracking-[0.18em] text-[#9CC2E0]">
                  Fortbildung · Open Airway Academy
                </div>
                <span className="oa-accent-rule mt-3" aria-hidden="true" />
              </div>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-[1.06]">
                Kurse 2026 / 2027
              </h1>
              <p className="text-base sm:text-lg text-[#C3D1E1] leading-relaxed max-w-2xl">
                Vier praxisorientierte Einzelkurse (Kurse 2 bis 5) in München und Hamburg sowie das KFO Aligner Curriculum in Frankfurt am Main. Jeder Kurs steht für sich und ist einzeln buchbar — inklusive Verpflegung und Teilnahmezertifikat.
              </p>
            </div>

            {/* Animierte symmetrische Blumen-Rosette: alle 7 Referenten wechseln sich dezent in der Mitte ab */}
            <div className="lg:col-span-5 flex flex-col items-center lg:items-end justify-center gap-3.5">
              <div
                onMouseEnter={() => setFlowerPaused(true)}
                onMouseLeave={() => setFlowerPaused(false)}
                className="relative w-[286px] h-[286px] sm:w-[306px] sm:h-[306px] rounded-full border border-white/12 bg-[#0B1E36]/45 backdrop-blur-xs flex items-center justify-center"
              >
                <div className="w-[198px] h-[198px] sm:w-[210px] sm:h-[210px] rounded-full border border-[#64B2E4]/20 pointer-events-none" aria-hidden="true" />
                <div className="absolute w-[108px] h-[108px] rounded-full border border-airway-sun/20 pointer-events-none" aria-hidden="true" />

                {flowerSpeakers.map((sp, idx) => {
                  const n = flowerSpeakers.length;
                  const safeCenter = centerIndex % n;
                  const isCenter = idx === safeCenter;
                  const rel = (idx - safeCenter + n) % n; // 1..n-1 für den äußeren Blütenkranz
                  const slotCount = Math.max(1, n - 1);
                  const angleRad = (((rel - 1) * (360 / slotCount) - 90) * Math.PI) / 180;
                  const radius = 100;
                  const targetX = isCenter ? 0 : Math.round(radius * Math.cos(angleRad));
                  const targetY = isCenter ? 0 : Math.round(radius * Math.sin(angleRad));

                  return (
                    <motion.button
                      key={sp.id}
                      type="button"
                      onClick={() => setCenterIndex(idx)}
                      aria-label={`${sp.name} in den Mittelpunkt rücken`}
                      title={`${sp.name} — ${sp.role}`}
                      initial={false}
                      animate={{
                        x: targetX,
                        y: targetY,
                        scale: isCenter ? 1.18 : 0.94,
                        opacity: isCenter ? 1 : 0.9,
                      }}
                      whileHover={{ scale: isCenter ? 1.2 : 1.06 }}
                      transition={{ duration: 0.9, ease }}
                      style={{ zIndex: isCenter ? 25 : 10 + rel }}
                      className={`absolute left-1/2 top-1/2 -ml-[32px] -mt-[32px] sm:-ml-[34px] sm:-mt-[34px] w-[64px] h-[64px] sm:w-[68px] sm:h-[68px] rounded-full overflow-hidden bg-[#1C334D] cursor-pointer focus:outline-none ${
                        isCenter
                          ? 'border-[2.5px] border-airway-sun shadow-[0_10px_28px_rgba(0,0,0,0.45)]'
                          : 'border-2 border-white/80 shadow-lg hover:border-airway-sun/80'
                      }`}
                    >
                      <img
                        src={sp.photo}
                        alt={sp.name}
                        className="w-full h-full object-cover"
                      />
                    </motion.button>
                  );
                })}
              </div>

              {/* Dezenter Fokus-Hinweis zum aktuell zentrierten Referenten */}
              {activeFlowerSpeaker && (
                <div className="w-[286px] sm:w-[306px] min-h-[38px] text-center">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeFlowerSpeaker.id}
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.35, ease }}
                    >
                      <div className="text-[13px] font-bold text-white tracking-tight">
                        {activeFlowerSpeaker.name}
                      </div>
                      <div className="text-[11px] text-[#9CC2E0] truncate">
                        {activeFlowerSpeaker.specialty.split(' · ')[0]}
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              )}
            </div>
          </div>

          {/* Aufgeräumte Kurs-Filterleiste */}
          <div className="mt-10 pt-6 border-t border-white/15 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setFilter('all')}
                className={`px-4 py-2 rounded-xl text-xs font-extrabold transition-all border ${
                  activeKurs === 'all'
                    ? 'bg-white text-[#0E1E38] border-white shadow-xs'
                    : 'bg-white/10 text-[#C3D1E1] border-white/20 hover:bg-white/20 hover:text-white'
                }`}
              >
                Alle Kurse ({courses.length})
              </button>
              {singleCourses.map((kurs) => {
                const active = activeKurs === kurs.id;
                return (
                  <button
                    key={kurs.id}
                    type="button"
                    onClick={() => setFilter(kurs.id)}
                    className={`px-4 py-2 rounded-xl text-xs font-extrabold transition-all border ${
                      active
                        ? 'bg-white text-[#0E1E38] border-white shadow-xs'
                        : 'bg-white/10 text-[#C3D1E1] border-white/20 hover:bg-white/20 hover:text-white'
                    }`}
                  >
                    {kurs.moduleNumber} · {kurs.location}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setBookingDrawerOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-airway-sun hover:bg-airway-sunDeep text-[#13253F] text-xs font-bold transition-colors"
            >
              <ShoppingBag className="w-3.5 h-3.5" strokeWidth={2} />
              <span>
                Warenkorb ({totalSeats})
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* Übersichtliche Kurse zum Ausklappen (Accordion) + direkt in den Warenkorb */}
      <section className="pt-14 pb-16 sm:pt-20 sm:pb-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-7">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#181716] tracking-tight">
                Hier sind alle Kurse kompakt im Überblick
              </h2>
              <span className="oa-accent-rule oa-accent-rule--ink mt-3" aria-hidden="true" />
              <p className="text-sm text-slate-600 mt-4">
                Termin, Veranstaltungsort und Preis stehen direkt am Kurs. Wählen Sie beliebige Kurse direkt für Ihren Warenkorb aus und öffnen Sie rechts die Anmeldung.
              </p>
            </div>
            <button
              type="button"
              onClick={handleToggleAll}
              className="btn-secondary-tactile text-xs py-2.5 px-4"
            >
              <ChevronDown
                className={`w-4 h-4 text-[#2B4C6F] transition-transform duration-300 ${
                  allExpanded ? 'rotate-180' : ''
                }`}
              />
              <span>{allExpanded ? 'Alle einklappen' : 'Alle Details aufklappen'}</span>
            </button>
          </div>

          <div className="space-y-4 [overflow-anchor:none]">
            {filteredCourses.map((course) => {
              const isOpen = expandedIds.includes(course.id);
              const inCart = preselectedCourseIds.includes(course.id);
              return (
                <article
                  key={course.id}
                  id={course.id}
                  className={`scroll-mt-32 rounded-3xl border transition-all overflow-hidden ${
                    inCart
                      ? 'bg-[#FBF9F5] border-airway-sunDeep/70 shadow-premium'
                      : isOpen
                      ? 'bg-[#FBF9F5] border-[#2B4C6F]/40 shadow-premium'
                      : 'bg-white border-slate-200/90 hover:border-[#64B2E4]/70 shadow-subtle'
                  }`}
                >
                  {/* Kompakte Accordion Header-Zeile */}
                  <div
                    data-course-header={course.id}
                    role="button"
                    tabIndex={0}
                    aria-expanded={isOpen}
                    onClick={() => toggleCourse(course.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        toggleCourse(course.id);
                      }
                    }}
                    className={`w-full text-left p-6 sm:p-8 cursor-pointer transition-colors flex flex-col lg:flex-row lg:items-center justify-between gap-6 ${
                      isOpen ? 'bg-white border-b border-slate-200/80' : 'hover:bg-[#F7FAFC]/60'
                    }`}
                  >
                    <div className="space-y-2.5 max-w-3xl">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="text-xs font-extrabold uppercase tracking-[0.15em] text-[#2B4C6F] bg-[#EBF5FC] px-3 py-1 rounded-lg border border-[#64B2E4]/30">
                          {course.code}
                        </span>
                        <span className="text-xs font-bold text-slate-500">
                          {course.cmePoints}
                        </span>
                      </div>
                      <h2 className="font-display text-xl sm:text-2xl lg:text-[26px] font-extrabold text-[#181716] leading-snug">
                        {course.title}
                      </h2>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {course.subtitle}
                      </p>

                      <div className="pt-1 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-slate-600 font-medium">
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5 text-[#3E92CA]" />
                          <strong className="text-[#181716]">{course.dates.split('(')[0].trim()}</strong>
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-[#3E92CA]" />
                          <span>
                            <span className="text-slate-500">Veranstaltungsort:</span>{' '}
                            <strong className="text-[#181716] font-medium">
                              {venueLine(course.venueName, course.location)}
                            </strong>
                          </span>
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Users className="w-3.5 h-3.5 text-[#3E92CA]" />
                          <span>{course.speakers.join(', ')}</span>
                        </span>
                      </div>
                    </div>

                    <div className="lg:text-right flex-shrink-0 flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-end justify-between gap-3">
                      <div>
                        <div className="font-display text-xl sm:text-2xl font-extrabold text-[#2B4C6F]">
                          {course.priceLabel}
                        </div>
                        {course.discountNote && (
                          <div className="text-xs font-semibold text-slate-500 mt-0.5">
                            {course.discountNote}
                          </div>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-2.5">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleCourse(course.id);
                          }}
                          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#EEF4FA] hover:bg-[#DCEBF9] text-[#13294B] font-bold text-xs transition-colors border border-[#64B2E4]/30"
                        >
                          <span>{isOpen ? 'Weniger anzeigen' : 'Details ausklappen'}</span>
                          <ChevronDown
                            className={`w-4 h-4 text-[#2B4C6F] transition-transform duration-300 ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                        {inCart ? (
                          <div
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center rounded-xl bg-airway-sun border border-airway-sunDeep text-[#13253F] overflow-hidden shadow-xs"
                          >
                            <button
                              type="button"
                              onClick={() => setCourseQuantity(course.id, getCourseQuantity(course.id) - 1)}
                              aria-label="Teilnehmerzahl verringern"
                              className="px-2.5 py-2.5 hover:bg-airway-sunDeep/40 transition-colors"
                            >
                              <Minus className="w-3.5 h-3.5" strokeWidth={2.5} />
                            </button>
                            <span className="px-2.5 text-xs sm:text-sm font-bold whitespace-nowrap select-none inline-flex items-center gap-1.5">
                              <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
                              <span>
                                {getCourseQuantity(course.id) === 1
                                  ? '1 Pers. im Warenkorb'
                                  : `${getCourseQuantity(course.id)} Pers. im Warenkorb`}
                              </span>
                            </span>
                            <button
                              type="button"
                              onClick={() => setCourseQuantity(course.id, getCourseQuantity(course.id) + 1)}
                              aria-label="Weitere Person für diesen Kurs hinzufügen"
                              className="px-2.5 py-2.5 hover:bg-airway-sunDeep/40 transition-colors"
                            >
                              <Plus className="w-3.5 h-3.5" strokeWidth={2.5} />
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleCourseSelection(course.id);
                            }}
                            aria-pressed={false}
                            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all border bg-[#13253F] hover:bg-[#1C334D] text-white border-[#13253F]"
                          >
                            <Plus className="w-4 h-4 text-airway-sun" strokeWidth={2} />
                            <span>In den Warenkorb</span>
                          </button>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Ausklappbarer Detail-Inhalt */}
                  {isOpen && (
                    <div className="p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
                      <div className="lg:col-span-7 space-y-6">
                        <div>
                          <h3 className="text-xs font-extrabold uppercase tracking-widest text-[#2B4C6F] mb-2">
                            Worum es geht
                          </h3>
                          <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                            {course.summary}
                          </p>
                        </div>

                        <div>
                          <h3 className="text-xs font-extrabold uppercase tracking-widest text-[#2B4C6F] mb-3">
                            Inhalte &amp; Schwerpunkte
                          </h3>
                          <ul className="space-y-2.5">
                            {course.contents.map((item, i) => (
                              <li key={i} className="flex items-start gap-2.5 text-sm text-slate-700">
                                <CheckCircle2 className="w-4 h-4 text-[#3E92CA] mt-0.5 flex-shrink-0" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <h3 className="text-xs font-extrabold uppercase tracking-widest text-[#2B4C6F] mb-2">
                            Klinisches Lernziel
                          </h3>
                          <div className="p-4 rounded-2xl bg-white border border-slate-200/80 space-y-1.5">
                            {course.goals.map((g, i) => (
                              <p key={i} className="text-sm font-semibold text-[#181716]">
                                • {g}
                              </p>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Organisatorisches */}
                      <div className="lg:col-span-5 space-y-5">
                        <div className="bg-white rounded-2xl p-6 border border-slate-200 space-y-4 text-sm">
                          <h3 className="text-xs font-extrabold uppercase tracking-widest text-[#2B4C6F]">
                            Organisatorisches
                          </h3>
                          <div className="flex items-start gap-3">
                            <Calendar className="w-4 h-4 text-[#3E92CA] mt-0.5 flex-shrink-0" />
                            <div>
                              <div className="font-bold text-[#181716]">{course.dates}</div>
                              <div className="text-xs text-slate-500 mt-0.5">{course.schedule}</div>
                            </div>
                          </div>
                          <div className="flex items-start gap-3">
                            <MapPin className="w-4 h-4 text-[#3E92CA] mt-0.5 flex-shrink-0" />
                            <div>
                              <div className="font-bold text-[#181716]">{course.venueName}</div>
                              <div className="text-xs text-slate-500 mt-0.5">{course.venueAddress}</div>
                            </div>
                          </div>
                          <div className="flex items-start gap-3">
                            <Users className="w-4 h-4 text-[#3E92CA] mt-0.5 flex-shrink-0" />
                            <div>
                              <div className="font-bold text-[#181716]">Referenten</div>
                              <div className="text-xs text-slate-600 mt-0.5">{course.speakers.join(', ')}</div>
                            </div>
                          </div>
                          <div className="flex items-start gap-3">
                            <Globe className="w-4 h-4 text-[#3E92CA] mt-0.5 flex-shrink-0" />
                            <div>
                              <div className="font-bold text-[#181716]">Kurssprache: {course.language}</div>
                              <div className="text-xs text-slate-500 mt-0.5">Zielgruppe: {course.targetAudience}</div>
                            </div>
                          </div>
                          {course.hotels && (
                            <div className="flex items-start gap-3 pt-2 border-t border-slate-100">
                              <Hotel className="w-4 h-4 text-[#3E92CA] mt-0.5 flex-shrink-0" />
                              <div>
                                <div className="font-bold text-[#181716] text-xs uppercase tracking-wider">Hotelempfehlungen</div>
                                <div className="text-xs text-slate-600 mt-0.5 leading-relaxed">{course.hotels}</div>
                              </div>
                            </div>
                          )}
                          <div className="pt-3 border-t border-slate-100 flex flex-wrap gap-2">
                            {course.includes.map((inc, i) => (
                              <span
                                key={i}
                                className="text-[11px] font-semibold text-[#2B4C6F] bg-[#EBF5FC] px-2.5 py-1 rounded-lg"
                              >
                                ✓ {inc}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="grid grid-cols-1 gap-3">
                          <button
                            type="button"
                            onClick={() => jumpToBookingForm(course.id, 'booking')}
                            className="btn-primary-tactile w-full text-xs sm:text-sm py-3.5"
                          >
                            <span>Jetzt im Warenkorb anmelden</span>
                            <ArrowRight className="w-4 h-4 text-[#64B2E4]" />
                          </button>

                          <a
                            href={course.pdfUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-secondary-tactile w-full text-xs sm:text-sm py-3.5"
                          >
                            <Download className="w-4 h-4 text-[#2B4C6F]" />
                            <span>Kursdetails als PDF herunterladen</span>
                          </a>
                        </div>
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>

          {/* Ruhiger Hinweis-Block am Seitenende zur Öffnung des Warenkorbs */}
          <div
            id="anfrage"
            className="mt-14 rounded-3xl bg-[#EDF4FA] border border-[#CFE0EE] p-7 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6 scroll-mt-24"
          >
            <div className="space-y-2 max-w-2xl">
              <div className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#2B4C6F]">
                Ihre Kursauswahl &amp; Anmeldung
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#13294B]">
                {totalSeats > 0
                  ? `${totalSeats} ${totalSeats === 1 ? 'Teilnehmerplatz' : 'Teilnehmerplätze'} gewählt · ${totalNet.toLocaleString('de-DE')} € netto`
                  : 'Bereit für Ihre Kursanmeldung?'}
              </h3>
              <p className="text-sm sm:text-base text-slate-600">
                Öffnen Sie den Warenkorb rechts an der Seite, um Ihre gewählten Kurse gesammelt anzufragen oder verbindlich zu buchen.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => setBookingDrawerOpen(true)}
                className="btn-primary-tactile whitespace-nowrap"
              >
                <ShoppingBag className="w-4 h-4 text-airway-sun" />
                <span>Warenkorb &amp; Anmeldung öffnen</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Schwebender Warenkorb-Button rechts unten, damit man beim Scrollen jederzeit Zugriff hat */}
      <AnimatePresence>
        {!bookingDrawerOpen && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.25, ease }}
            className="fixed bottom-5 right-5 z-40"
          >
            <button
              type="button"
              onClick={() => setBookingDrawerOpen(true)}
              className="group flex items-center gap-3.5 rounded-2xl bg-[#13253F] hover:bg-[#1C334D] text-white pl-4 pr-5 py-3.5 border border-white/15 shadow-[0_18px_42px_-12px_rgba(11,22,40,0.55)] transition-all"
            >
              <span className="relative flex items-center justify-center w-9 h-9 rounded-xl bg-airway-sun text-[#13253F] font-extrabold text-sm">
                <ShoppingBag className="w-4 h-4" strokeWidth={2} />
                {totalSeats > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 min-w-[20px] h-5 px-1 rounded-full bg-white text-[#13253F] text-[11px] font-extrabold flex items-center justify-center shadow-sm">
                    {totalSeats}
                  </span>
                )}
              </span>
              <span className="text-left">
                <span className="block text-xs font-bold uppercase tracking-wider text-[#9CC2E0]">
                  Warenkorb &amp; Anmeldung
                </span>
                <span className="block font-display text-sm font-bold text-white leading-tight mt-0.5">
                  {totalSeats > 0
                    ? `${totalSeats} ${totalSeats === 1 ? 'Platz' : 'Plätze'} · ${totalNet.toLocaleString('de-DE')} € netto`
                    : 'Kurse wählen oder öffnen'}
                </span>
              </span>
              <ArrowRight className="w-4 h-4 text-airway-sun transition-transform group-hover:translate-x-0.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Rechter Slide-Over Warenkorb & Buchungs-Drawer */}
      <AnimatePresence>
        {bookingDrawerOpen && (
          <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Warenkorb und Kursanmeldung">
            {/* Hintergrund-Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setBookingDrawerOpen(false)}
              className="fixed inset-0 bg-[#0B1E36]/55 backdrop-blur-[2px]"
            />

            {/* Herausfahrende Seitenleiste rechts */}
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.35, ease }}
              className="relative z-10 w-full max-w-2xl h-full bg-white shadow-2xl flex flex-col border-l border-slate-200"
            >
              {/* Fester Header mit klarer Schließen-Aktion */}
              <div className="bg-[#13253F] text-white px-5 sm:px-7 py-4 sm:py-5 flex items-center justify-between gap-4 border-b border-white/10 flex-shrink-0">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-airway-sun text-[#13253F] flex items-center justify-center flex-shrink-0">
                    <ShoppingBag className="w-4 h-4" strokeWidth={2} />
                  </div>
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#9CC2E0]">
                      Open Airway Academy
                    </div>
                    <h2 className="font-display text-lg sm:text-xl font-bold text-white leading-tight">
                      Warenkorb &amp; Kursanmeldung
                    </h2>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setBookingDrawerOpen(false)}
                  aria-label="Warenkorb schließen"
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition-colors"
                >
                  <span>Schließen</span>
                  <CloseIcon className="w-4 h-4" />
                </button>
              </div>

              {/* Scrollbarer Inhalt mit Kursauswahl & Formular */}
              <div className="flex-1 overflow-y-auto">
                <BookingLeadSection variant="drawer" />
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
