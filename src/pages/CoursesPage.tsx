import React, { useState, useEffect } from 'react';
import { useSearchParams, useLocation } from 'react-router-dom';
import {
  Calendar,
  MapPin,
  Users,
  Download,
  CheckCircle2,
  Globe,
  Hotel,
  ArrowRight,
  ChevronDown,
} from 'lucide-react';
import { useAcademy } from '../context/AcademyContext';
import { BookingLeadSection } from '../components/shared/BookingLeadSection';

export const CoursesPage: React.FC = () => {
  const { courses, speakers, jumpToBookingForm } = useAcademy();
  const [searchParams, setSearchParams] = useSearchParams();
  const location = useLocation();
  const activeModul = searchParams.get('modul') || 'all';
  const singleModules = courses.filter((c) => !c.id.includes('kfo'));

  const [expandedIds, setExpandedIds] = useState<string[]>(() => {
    const hashId = location.hash ? location.hash.replace('#', '') : '';
    if (hashId && hashId !== 'anfrage') return [hashId];
    return [];
  });

  useEffect(() => {
    const hashId = location.hash ? location.hash.replace('#', '') : '';
    if (hashId && hashId !== 'anfrage') {
      setExpandedIds((prev) => (prev.includes(hashId) ? prev : [...prev, hashId]));
    }
  }, [location.hash]);

  useEffect(() => {
    if (activeModul !== 'all') {
      setExpandedIds((prev) => (prev.includes(activeModul) ? prev : [activeModul]));
    }
  }, [activeModul]);

  const setFilter = (modulId: string) => {
    if (modulId === 'all') {
      searchParams.delete('modul');
      setSearchParams(searchParams, { replace: true });
    } else {
      setSearchParams({ modul: modulId }, { replace: true });
    }
  };

  const toggleCourse = (courseId: string) => {
    setExpandedIds((prev) =>
      prev.includes(courseId) ? prev.filter((id) => id !== courseId) : [...prev, courseId]
    );
  };

  // Wenn ein Modul aus dem Header oder der Leiste gefiltert wird, wird dieses angezeigt
  // + das „KFO Aligner Curriculum“ (alle 4 Module zusammen) wird dabei immer mit angezeigt.
  const filteredCourses =
    activeModul === 'all'
      ? courses
      : activeModul === 'kfo-curriculum'
      ? courses.filter((c) => c.id === 'kfo-curriculum')
      : courses.filter((c) => c.id === activeModul || c.id.includes('kfo'));

  const allExpanded =
    filteredCourses.length > 0 && filteredCourses.every((c) => expandedIds.includes(c.id));

  const handleToggleAll = () => {
    if (allExpanded) {
      setExpandedIds([]);
    } else {
      setExpandedIds(filteredCourses.map((c) => c.id));
    }
  };

  const collageSpeakers = speakers.slice(0, 8);
  const row1 = collageSpeakers.slice(0, 3);
  const row2 = collageSpeakers.slice(3, 6);
  const row3 = collageSpeakers.slice(6, 8);

  return (
    <div className="bg-[#FBF9F5]">
      {/* Page Hero im Stil „Das Airway-Konzept“ mit schicker Dozenten-Kreiskollage rechts */}
      <section className="oa-subpage-hero pt-14 sm:pt-20 pb-12 sm:pb-14 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#9CC2E0] border-l-2 border-[#64B2E4] pl-3.5">
                Fortbildungsangebot · Open Airway Academy
              </div>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.06]">
                Kurse &amp; Curricula 2026 / 2027
              </h1>
              <p className="text-base sm:text-lg text-[#C3D1E1] leading-relaxed max-w-2xl">
                Vier praxisorientierte Einzelmodule (Kurse 2 bis 5) in München und Hamburg sowie das vierteilige KFO Aligner Curriculum in Frankfurt am Main. Jeder Einzelkurs steht für sich — inklusive Verpflegung und Teilnahmezertifikat.
              </p>
            </div>

            {/* Kompakte, edle Kreis-Kollage der Referenten auf der rechten Hero-Seite */}
            <div className="lg:col-span-5 flex lg:justify-end">
              <div className="relative w-full max-w-[330px] rounded-3xl border border-white/15 bg-white/[0.04] px-6 py-5 backdrop-blur-[2px]">
                {/* Dezente Polar-Ringe im Hintergrund */}
                <div
                  className="pointer-events-none absolute inset-0 overflow-hidden rounded-3xl"
                  aria-hidden="true"
                >
                  <div className="w-56 h-56 rounded-full border border-[#64B2E4]/15 absolute -right-12 -top-12" />
                  <div className="w-40 h-40 rounded-full border border-white/10 absolute -left-10 -bottom-10" />
                </div>

                <div className="relative z-10 flex flex-col items-center gap-2.5">
                  <div className="flex items-center justify-center gap-2.5">
                    {row1.map((sp) => (
                      <div
                        key={sp.id}
                        title={`${sp.name} — ${sp.role}`}
                        className="w-14 h-14 sm:w-16 sm:h-16 rounded-full overflow-hidden border-2 border-white/85 shadow-lg bg-[#1C334D] transition-transform duration-300 hover:scale-105"
                      >
                        <img
                          src={sp.photo}
                          alt={sp.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ))}
                  </div>
                  <div className="flex items-center justify-center gap-3 -my-1">
                    {row2.map((sp, i) => (
                      <div
                        key={sp.id}
                        title={`${sp.name} — ${sp.role}`}
                        className={`${
                          i === 1 ? 'w-16 h-16 sm:w-[70px] sm:h-[70px] border-[#64B2E4]' : 'w-14 h-14 sm:w-16 sm:h-16 border-white/85'
                        } rounded-full overflow-hidden border-2 shadow-lg bg-[#1C334D] transition-transform duration-300 hover:scale-105`}
                      >
                        <img
                          src={sp.photo}
                          alt={sp.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ))}
                  </div>
                  {row3.length > 0 && (
                    <div className="flex items-center justify-center gap-3">
                      {row3.map((sp) => (
                        <div
                          key={sp.id}
                          title={`${sp.name} — ${sp.role}`}
                          className="w-14 h-14 sm:w-16 sm:h-16 rounded-full overflow-hidden border-2 border-white/80 shadow-lg bg-[#1C334D] transition-transform duration-300 hover:scale-105"
                        >
                          <img
                            src={sp.photo}
                            alt={sp.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Aufgeräumte Modul-Filterleiste */}
          <div className="mt-10 pt-6 border-t border-white/15 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setFilter('all')}
              className={`px-4 py-2 rounded-xl text-xs font-extrabold transition-all border ${
                activeModul === 'all'
                  ? 'bg-white text-[#0E1E38] border-white shadow-xs'
                  : 'bg-white/10 text-[#C3D1E1] border-white/20 hover:bg-white/20 hover:text-white'
              }`}
            >
              Alle Kurse ({courses.length})
            </button>
            {singleModules.map((mod) => {
              const active = activeModul === mod.id;
              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => setFilter(mod.id)}
                  className={`px-4 py-2 rounded-xl text-xs font-extrabold transition-all border ${
                    active
                      ? 'bg-white text-[#0E1E38] border-white shadow-xs'
                      : 'bg-white/10 text-[#C3D1E1] border-white/20 hover:bg-white/20 hover:text-white'
                  }`}
                >
                  {mod.moduleNumber} · {mod.location}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Übersichtliche Kurse zum Ausklappen (Accordion) */}
      <section className="pt-14 pb-8 sm:pt-20 sm:pb-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-7">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#2B4C6F]">
                Alle Module kompakt im Überblick ({filteredCourses.length})
              </span>
              <p className="text-sm text-slate-600 mt-1">
                Klicken Sie einen Kurs an, um den vollständigen Lehrplan, Lernziele und Hotelempfehlungen auszuklappen.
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

          <div className="space-y-4">
            {filteredCourses.map((course) => {
              const isOpen = expandedIds.includes(course.id);
              return (
                <article
                  key={course.id}
                  id={course.id}
                  className={`scroll-mt-32 rounded-3xl border transition-all overflow-hidden ${
                    isOpen
                      ? 'bg-[#FBF9F5] border-[#2B4C6F]/40 shadow-premium'
                      : 'bg-white border-slate-200/90 hover:border-[#64B2E4]/70 shadow-subtle'
                  }`}
                >
                  {/* Kompakte Accordion Header-Zeile */}
                  <div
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

                      {/* Kompakt-Infozeile: Termin, Location & Referenten sofort lesbar */}
                      <div className="pt-1 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-slate-600 font-medium">
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5 text-[#3E92CA]" />
                          <strong className="text-[#181716]">{course.dates.split('(')[0].trim()}</strong>
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-[#3E92CA]" />
                          <span>
                            {course.location} · {course.venueName}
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
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            jumpToBookingForm(course.id, 'booking');
                          }}
                          className="btn-primary-tactile text-xs sm:text-sm py-2.5 px-4"
                        >
                          <span>Für Anmeldung auswählen</span>
                          <ArrowRight className="w-4 h-4 text-[#64B2E4]" />
                        </button>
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
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <BookingLeadSection variant="booking-only" />
    </div>
  );
};
