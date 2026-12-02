import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Check,
  CheckCircle2,
  ChevronDown,
  Lock,
  ArrowRight,
  AlertCircle,
  Sparkles,
  CalendarCheck,
  FileText,
  Plus,
  Minus,
} from 'lucide-react';
import { useAcademy } from '../../context/AcademyContext';
import { TurnstileWidget } from './TurnstileWidget';

interface BookingSuccessData {
  bookingId: string;
  autoUnlocked: boolean;
  campusEmail: string;
  issuedAccessCode: string;
  message: string;
}

interface BookingLeadSectionProps {
  variant?: 'info-only' | 'booking-only' | 'full' | 'drawer';
}

export const BookingLeadSection: React.FC<BookingLeadSectionProps> = ({
  variant = 'full',
}) => {
  const {
    courses,
    preselectedCourseIds,
    courseQuantities,
    getCourseQuantity,
    setCourseQuantity,
    toggleCourseSelection,
    clearCourseSelection,
    bookingMode,
    setBookingMode,
  } = useAcademy();

  const effectiveMode: 'booking' | 'expose' =
    variant === 'info-only'
      ? 'expose'
      : variant === 'booking-only' || variant === 'drawer'
      ? 'booking'
      : bookingMode;

  const isInfoOnly = variant === 'info-only';
  const isDrawer = variant === 'drawer';
  const showModeSwitcher = variant === 'full';

  const [turnstileToken, setTurnstileToken] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successData, setSuccessData] = useState<BookingSuccessData | null>(null);
  const [showOptional, setShowOptional] = useState(false);

  const [formData, setFormData] = useState({
    titlePrefix: 'Dr. med. dent.',
    name: '',
    practiceName: '',
    efnNumber: '',
    email: '',
    phone: '',
    address: '',
    message: '',
    privacyAccepted: false,
  });

  const toggleCourse = (id: string) => {
    setErrorMsg('');
    toggleCourseSelection(id);
  };

  // Offizielle Paket- & Rabattlogik (Ab 3 Einzelkursen: 100 € Rabatt pro Kurs & Teilnehmer)
  const selectedCourses = courses.filter((c) => preselectedCourseIds.includes(c.id));
  const totalSeats = selectedCourses.reduce((sum, c) => sum + getCourseQuantity(c.id), 0);
  const standardSelected = selectedCourses.filter((c) => c.id !== 'kfo-curriculum');
  const discountApplied =
    standardSelected.length >= 3
      ? standardSelected.reduce((sum, c) => sum + 100 * getCourseQuantity(c.id), 0)
      : 0;
  const rawTotalNet = selectedCourses.reduce(
    (sum, c) => sum + (c.priceNet || 0) * getCourseQuantity(c.id),
    0
  );
  const totalNet = Math.max(0, rawTotalNet - discountApplied);
  const noCourseSelected = effectiveMode === 'booking' && preselectedCourseIds.length === 0;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (noCourseSelected) {
      setErrorMsg('Bitte wählen Sie mindestens einen Kurs aus, um fortzufahren.');
      return;
    }

    if (!turnstileToken) {
      setErrorMsg('Bitte bestätigen Sie kurz die Sicherheitsprüfung (Cloudflare Turnstile).');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode: effectiveMode,
          selectedCourseIds: effectiveMode === 'booking' ? preselectedCourseIds : [],
          courseQuantities: effectiveMode === 'booking' ? courseQuantities : {},
          totalNet: effectiveMode === 'booking' ? totalNet : 0,
          ...formData,
          turnstileToken,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setErrorMsg(data.error || 'Die Übermittlung ist fehlgeschlagen. Bitte prüfen Sie Ihre Eingaben.');
      } else {
        setSuccessData(data);
        if (data.autoUnlocked && data.campusEmail) {
          sessionStorage.setItem('oa_recent_campus_email', data.campusEmail);
          if (data.issuedAccessCode) {
            sessionStorage.setItem('oa_recent_campus_code', data.issuedAccessCode);
          }
        }
      }
    } catch {
      setErrorMsg('Verbindungsfehler beim Senden Ihrer Anfrage. Bitte versuchen Sie es erneut.');
    } finally {
      setSubmitting(false);
    }
  };

  const cardNode = (
    <div className={isDrawer ? "bg-white overflow-hidden" : "bg-white rounded-3xl border border-slate-200/90 shadow-[0_24px_60px_-24px_rgba(19,41,75,0.14)] overflow-hidden"}>
          {showModeSwitcher && (
            <div className="bg-[#EEF3F8] p-2.5 sm:p-3 border-b border-slate-200/90 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setBookingMode('booking');
                  setSuccessData(null);
                  setErrorMsg('');
                }}
                className={`flex items-start gap-3.5 text-left px-4 sm:px-5 py-3.5 rounded-2xl transition-all border ${
                  effectiveMode === 'booking'
                    ? 'bg-[#13294B] text-white border-[#13294B] shadow-md'
                    : 'bg-white text-[#13294B] border-slate-200 hover:border-[#64B2E4] hover:bg-[#F7FAFC]'
                }`}
              >
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5 ${
                    effectiveMode === 'booking'
                      ? 'bg-white/15 text-[#64B2E4]'
                      : 'bg-[#EBF5FC] text-[#2B4C6F]'
                  }`}
                >
                  <CalendarCheck className="w-[18px] h-[18px]" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-sm sm:text-[15px] font-extrabold">
                      Kurs anmelden
                    </span>
                    {effectiveMode === 'booking' && (
                      <span className="text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#64B2E4] text-[#13294B]">
                        Aktiv
                      </span>
                    )}
                  </div>
                  <p
                    className={`text-xs mt-0.5 leading-snug ${
                      effectiveMode === 'booking' ? 'text-[#C8D8EA]' : 'text-slate-500'
                    }`}
                  >
                    Präsenzplatz buchen &amp; sofortigen Campus-Zugang erhalten
                  </p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => {
                  setBookingMode('expose');
                  setSuccessData(null);
                  setErrorMsg('');
                }}
                className={`flex items-start gap-3.5 text-left px-4 sm:px-5 py-3.5 rounded-2xl transition-all border ${
                  effectiveMode === 'expose'
                    ? 'bg-[#13294B] text-white border-[#13294B] shadow-md'
                    : 'bg-white text-[#13294B] border-slate-200 hover:border-[#64B2E4] hover:bg-[#F7FAFC]'
                }`}
              >
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5 ${
                    effectiveMode === 'expose'
                      ? 'bg-white/15 text-[#64B2E4]'
                      : 'bg-[#EBF5FC] text-[#2B4C6F]'
                  }`}
                >
                  <FileText className="w-[18px] h-[18px]" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-sm sm:text-[15px] font-extrabold">
                      Info-Paket anfordern
                    </span>
                    {effectiveMode === 'expose' && (
                      <span className="text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#64B2E4] text-[#13294B]">
                        Aktiv
                      </span>
                    )}
                  </div>
                  <p
                    className={`text-xs mt-0.5 leading-snug ${
                      effectiveMode === 'expose' ? 'text-[#C8D8EA]' : 'text-slate-500'
                    }`}
                  >
                    Kurs-Exposé &amp; Termine unverbindlich per E-Mail
                  </p>
                </div>
              </button>
            </div>
          )}

          {successData ? (
            <div className="p-8 sm:p-12">
              <div className="max-w-2xl mx-auto text-center space-y-6">
                <div className="w-16 h-16 rounded-2xl bg-[#EBF5FC] text-[#2B4C6F] border border-[#64B2E4]/40 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-[#181716]">
                  {successData.autoUnlocked
                    ? 'Anmeldung bestätigt & Campus automatisch freigeschaltet'
                    : 'Ihr Info-Paket ist unterwegs'}
                </h3>
                <p className="text-slate-600 text-base leading-relaxed">
                  {successData.message}
                </p>

                {successData.autoUnlocked && (
                  <div className="bg-[#F7FAFC] border border-[#64B2E4]/50 rounded-2xl p-6 text-left space-y-4">
                    <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-[#2B4C6F]">
                      <Sparkles className="w-4 h-4 text-[#3E92CA]" />
                      <span>Ihr automatischer Teilnehmer-Zugang (Sofort aktiv)</span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                      <div className="bg-white p-3.5 rounded-xl border border-slate-200">
                        <div className="text-xs text-slate-500">Registrierte E-Mail</div>
                        <div className="font-bold text-[#181716] mt-0.5 break-all">
                          {successData.campusEmail}
                        </div>
                      </div>
                      <div className="bg-white p-3.5 rounded-xl border border-slate-200">
                        <div className="text-xs text-slate-500">Persönlicher Zugangscode</div>
                        <div className="font-mono font-extrabold text-[#2B4C6F] text-base mt-0.5">
                          {successData.issuedAccessCode}
                        </div>
                      </div>
                    </div>
                    <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                      <span className="text-xs text-slate-500">
                        Vorgangs-Nr.: <strong>{successData.bookingId}</strong>
                      </span>
                      <Link
                        to="/mitgliederbereich/"
                        className="btn-primary-tactile text-sm py-2.5 px-5"
                      >
                        <Lock className="w-4 h-4 text-[#64B2E4]" />
                        <span>Direkt zum Mitglieder-Campus</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                )}

                <div>
                  <button
                    type="button"
                    onClick={() => setSuccessData(null)}
                    className="text-sm font-bold text-[#2B4C6F] hover:underline"
                  >
                    Neue Anfrage senden
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className={isDrawer ? "grid grid-cols-1 divide-y divide-slate-200/80" : "grid grid-cols-1 lg:grid-cols-12"}>
              {effectiveMode === 'booking' ? (
                <div className={isDrawer ? "bg-[#F8FAFC] p-5 sm:p-6 flex flex-col justify-between gap-5" : "lg:col-span-5 bg-[#F8FAFC] p-6 sm:p-8 border-b lg:border-b-0 lg:border-r border-slate-200/80 flex flex-col justify-between gap-5"}>
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3.5">
                      <span className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#2B4C6F]">
                        1. Kurse wählen
                      </span>
                      <div className="flex items-center gap-2.5">
                        {preselectedCourseIds.length > 0 && (
                          <button
                            type="button"
                            onClick={clearCourseSelection}
                            className="text-[11px] font-semibold text-slate-500 hover:text-[#13294B] underline"
                          >
                            Auswahl leeren
                          </button>
                        )}
                        <span className="text-xs font-bold text-[#2B4C6F]">
                          {totalSeats} {totalSeats === 1 ? 'Platz' : 'Plätze'}
                        </span>
                      </div>
                    </div>

                    <div className="bg-white rounded-2xl border border-slate-200/90 divide-y divide-slate-100 overflow-hidden">
                      {courses.map((course) => {
                        const active = preselectedCourseIds.includes(course.id);
                        const qty = getCourseQuantity(course.id);
                        const compactDate =
                          course.status === 'on-demand'
                            ? 'Campus / Folgetermin auf Anfrage'
                            : course.dates.split('(')[0].trim();
                        return (
                          <div
                            key={course.id}
                            role="button"
                            tabIndex={0}
                            onClick={() => toggleCourse(course.id)}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter' || e.key === ' ') {
                                e.preventDefault();
                                toggleCourse(course.id);
                              }
                            }}
                            aria-pressed={active}
                            className={`w-full text-left px-4 py-3.5 transition-colors flex items-start gap-3 cursor-pointer ${
                              active
                                ? 'bg-[#EBF5FC]/60 shadow-[inset_3px_0_0_#FCDC34]'
                                : 'hover:bg-slate-50/90'
                            }`}
                          >
                            <div
                              className={`w-[18px] h-[18px] mt-0.5 rounded border flex items-center justify-center flex-shrink-0 transition-colors ${
                                active
                                  ? 'bg-[#13294B] border-[#13294B] text-white'
                                  : 'border-slate-300 bg-white'
                              }`}
                            >
                              {active && <Check className="w-3 h-3 stroke-[3]" />}
                            </div>
                            <div className="min-w-0 flex-1">
                              <div className="flex items-baseline justify-between gap-2">
                                <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#2B4C6F]">
                                  <span>{course.moduleNumber}</span>
                                  <span className="text-slate-300">·</span>
                                  <span className="text-[#3E92CA]">{course.location}</span>
                                </div>
                                <span className="text-xs font-bold text-[#13294B] whitespace-nowrap">
                                  {(course.priceNet * Math.max(1, qty)).toLocaleString('de-DE')} €
                                </span>
                              </div>
                              <div className="text-[13px] font-bold text-[#181716] leading-snug mt-1">
                                {course.title}
                              </div>
                              <div className="flex flex-wrap items-center justify-between gap-2 mt-1.5">
                                <div className="text-[11px] text-slate-500 leading-snug">
                                  {compactDate} · {course.venueName}
                                </div>
                                {active && (
                                  <div
                                    onClick={(e) => e.stopPropagation()}
                                    className="inline-flex items-center rounded-lg bg-white border border-slate-200 shadow-2xs overflow-hidden"
                                  >
                                    <button
                                      type="button"
                                      onClick={() => setCourseQuantity(course.id, qty - 1)}
                                      aria-label="Teilnehmerzahl verringern"
                                      className="px-2 py-1 text-[#13294B] hover:bg-slate-100 transition-colors"
                                    >
                                      <Minus className="w-3 h-3" strokeWidth={2.5} />
                                    </button>
                                    <span className="px-2 text-[11px] font-bold text-[#13294B] tabular-nums select-none">
                                      {qty} Pers.
                                    </span>
                                    <button
                                      type="button"
                                      onClick={() => setCourseQuantity(course.id, qty + 1)}
                                      aria-label="Weitere Person hinzufügen"
                                      className="px-2 py-1 text-[#13294B] hover:bg-slate-100 transition-colors"
                                    >
                                      <Plus className="w-3 h-3" strokeWidth={2.5} />
                                    </button>
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200">
                    <div className="text-xs font-bold uppercase tracking-[0.14em] text-[#2B4C6F] mb-3">
                      Ihre Auswahl
                    </div>
                    {selectedCourses.length === 0 ? (
                      <div className="text-xs font-medium text-slate-600 leading-relaxed">
                        Noch kein Kurs ausgewählt. Wählen Sie oben mindestens einen Kurs aus, um die Anmeldung abzuschließen.
                      </div>
                    ) : (
                      <div className="space-y-3">
                        <ul className="divide-y divide-slate-100">
                          {selectedCourses.map((c) => {
                            const qty = getCourseQuantity(c.id);
                            return (
                              <li key={c.id} className="py-2.5 first:pt-0 flex items-start justify-between gap-3">
                                <div className="min-w-0">
                                  <div className="text-[13px] font-bold text-[#181716] leading-snug">
                                    {qty > 1 ? `${qty} × ` : ''}
                                    {c.moduleNumber}: {c.title}
                                  </div>
                                  <div className="text-[11px] text-slate-600 leading-snug mt-1">
                                    {qty > 1
                                      ? `${qty} Teilnehmerplätze · ${(c.priceNet || 0).toLocaleString('de-DE')} € pro Person`
                                      : c.status === 'on-demand'
                                      ? 'Termin auf Anfrage'
                                      : c.dates.split('(')[0].trim()}
                                  </div>
                                  <div className="text-[11px] text-slate-600 leading-snug">
                                    {c.venueName}
                                    {c.venueAddress && c.venueAddress !== c.venueName ? `, ${c.venueAddress}` : ''}
                                  </div>
                                </div>
                                <span className="text-xs font-bold text-[#13294B] whitespace-nowrap pt-0.5">
                                  {((c.priceNet || 0) * qty).toLocaleString('de-DE')} €
                                </span>
                              </li>
                            );
                          })}
                        </ul>
                        {discountApplied > 0 && (
                          <div className="flex justify-between text-xs font-bold text-[#2B4C6F] pt-2 border-t border-slate-100">
                            <span>Paket-Rabatt (ab 3 Kursen)</span>
                            <span>−{discountApplied.toLocaleString('de-DE')} €</span>
                          </div>
                        )}
                        <div className="flex items-baseline justify-between pt-2 border-t border-slate-100">
                          <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                            Gesamt netto ({totalSeats} {totalSeats === 1 ? 'Platz' : 'Plätze'})
                          </span>
                          <span className="font-display text-xl font-bold text-[#13294B]">
                            {totalNet.toLocaleString('de-DE')} €
                            <span className="text-[11px] font-normal text-slate-500 ml-1">zzgl. MwSt.</span>
                          </span>
                        </div>
                        {totalSeats > selectedCourses.length && (
                          <div className="text-[11px] text-slate-600 bg-[#FFF8DB]/80 border border-[#FCDC34]/50 rounded-xl px-3 py-2 leading-relaxed">
                            Mehrfachbuchung: Namen weiterer Teilnehmerinnen &amp; Teilnehmer können Sie unten einfach bei den Anmerkungen eintragen.
                          </div>
                        )}
                        <div className="pt-2 border-t border-slate-100 flex items-center gap-2 text-[11px] text-slate-600">
                          <Lock className="w-3.5 h-3.5 text-[#3E92CA] flex-shrink-0" strokeWidth={1.5} />
                          <span>Rechnung nach Anmeldung · Sofortige Campus-Freischaltung</span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <div className="lg:col-span-5 bg-[#13253F] text-white p-6 sm:p-7 flex flex-col justify-between gap-5">
                  <div className="space-y-4">
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#9CC2E0]">
                        Kostenlos per E-Mail
                      </span>
                      <h3 className="font-display text-xl sm:text-2xl font-extrabold text-white leading-tight mt-1.5">
                        Alle Kurse in einer kompakten Mappe.
                      </h3>
                      <p className="text-sm text-[#C3D1E1] leading-relaxed mt-2">
                        Inhalte, Termine und Referenten kompakt zusammengestellt — ideal zur Abstimmung im Praxisteam.
                      </p>
                    </div>

                    <ul className="space-y-2.5 text-sm text-white/95 pt-3 border-t border-white/15">
                      <li className="flex items-center gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-airway-sun flex-shrink-0" />
                        <span>Lehrpläne der Kurse 2–5</span>
                      </li>
                      <li className="flex items-center gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-airway-sun flex-shrink-0" />
                        <span>KFO Aligner Curriculum 2027</span>
                      </li>
                      <li className="flex items-center gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-airway-sun flex-shrink-0" />
                        <span>Termine, Referenten &amp; Hotels</span>
                      </li>
                    </ul>
                  </div>

                  <div className="pt-3 border-t border-white/15 text-xs text-[#C3D1E1]">
                    <span>Direkt einen Kurs buchen?</span>{' '}
                    <Link
                      to="/kurse/"
                      className="text-airway-sun font-bold hover:text-white underline underline-offset-4 ml-1"
                    >
                      Zur Kursauswahl
                    </Link>
                  </div>
                </div>
              )}

              <div className={isDrawer ? 'p-5 sm:p-6 space-y-5' : `lg:col-span-7 p-6 sm:p-7 ${isInfoOnly ? 'space-y-4' : 'lg:p-10 space-y-5'}`}>
                <div className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#2B4C6F]">
                  {isInfoOnly ? 'Wohin dürfen wir das Info-Paket senden?' : '2. Ihre Praxisdaten'}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-12 gap-3.5">
                  <div className="sm:col-span-5">
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      Anrede
                    </label>
                    <select
                      value={formData.titlePrefix}
                      onChange={(e) => setFormData({ ...formData, titlePrefix: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-[#FAF9F6]/60 focus:bg-white text-sm font-medium focus:outline-none focus:border-[#2B4C6F]"
                    >
                      <option value="Dr. med. dent.">Dr. med. dent.</option>
                      <option value="Dr. med.">Dr. med.</option>
                      <option value="Prof. Dr.">Prof. Dr.</option>
                      <option value="ZÄ / ZA">ZÄ / ZA</option>
                      <option value="Frau">Frau</option>
                      <option value="Herr">Herr</option>
                    </select>
                  </div>
                  <div className="sm:col-span-7">
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      Vor- &amp; Nachname *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="z. B. Dr. Julia Hartmann"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-[#FAF9F6]/60 focus:bg-white text-sm focus:outline-none focus:border-[#2B4C6F]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      {isInfoOnly ? 'Praxis / Klinik (optional)' : 'Praxisname / Klinik *'}
                    </label>
                    <input
                      type="text"
                      required={!isInfoOnly}
                      placeholder="z. B. Praxis am Rathaus"
                      value={formData.practiceName}
                      onChange={(e) => setFormData({ ...formData, practiceName: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-[#FAF9F6]/60 focus:bg-white text-sm focus:outline-none focus:border-[#2B4C6F]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      {effectiveMode === 'booking' ? 'E-Mail (auch Campus-Login) *' : 'E-Mail-Adresse *'}
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="praxis@beispiel.de"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-[#FAF9F6]/60 focus:bg-white text-sm focus:outline-none focus:border-[#2B4C6F]"
                    />
                  </div>
                </div>

                {!isInfoOnly && (
                  <>
                    <div className={`grid grid-cols-1 ${effectiveMode === 'booking' ? 'sm:grid-cols-2' : ''} gap-3.5`}>
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1.5">
                          Telefonnummer *
                        </label>
                        <input
                          type="tel"
                          required
                          placeholder="+49 40 1234567"
                          value={formData.phone}
                          onChange={(e) => {
                            const val = e.target.value;
                            if (/^[0-9+\s()/-]*$/.test(val)) {
                              setFormData({ ...formData, phone: val });
                            }
                          }}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-[#FAF9F6]/60 focus:bg-white text-sm focus:outline-none focus:border-[#2B4C6F]"
                        />
                      </div>
                      {effectiveMode === 'booking' && (
                        <div>
                          <label className="block text-xs font-bold text-slate-700 mb-1.5">
                            Rechnungsanschrift (Straße, PLZ, Ort) *
                          </label>
                          <input
                            type="text"
                            required
                            placeholder="Musterstraße 12, 20459 Hamburg"
                            value={formData.address}
                            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-[#FAF9F6]/60 focus:bg-white text-sm focus:outline-none focus:border-[#2B4C6F]"
                          />
                        </div>
                      )}
                    </div>

                    <div>
                      <button
                        type="button"
                        onClick={() => setShowOptional((v) => !v)}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#2B4C6F] hover:text-[#13294B] transition-colors"
                      >
                        <ChevronDown
                          className={`w-3.5 h-3.5 transition-transform ${showOptional ? 'rotate-180' : ''}`}
                        />
                        <span>EFN-Nummer oder Anmerkung hinzufügen (optional)</span>
                      </button>

                      {showOptional && (
                        <div className="mt-3 pt-3 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                          <div>
                            <label className="block text-xs font-bold text-slate-700 mb-1">
                              EFN-Nummer
                            </label>
                            <input
                              type="text"
                              placeholder="15-stellig"
                              value={formData.efnNumber}
                              onChange={(e) => setFormData({ ...formData, efnNumber: e.target.value })}
                              className="w-full px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-sm focus:outline-none focus:border-[#2B4C6F]"
                            />
                          </div>
                          <div className="sm:col-span-2">
                            <label className="block text-xs font-bold text-slate-700 mb-1">
                              Anmerkung an die Kursleitung
                            </label>
                            <input
                              type="text"
                              placeholder="z. B. gemeinsame Praxisanmeldung oder Standortfragen"
                              value={formData.message}
                              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                              className="w-full px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-sm focus:outline-none focus:border-[#2B4C6F]"
                            />
                          </div>
                        </div>
                      )}
                    </div>
                  </>
                )}

                <label className="flex items-start gap-2.5 text-xs text-slate-600 cursor-pointer pt-0.5">
                  <input
                    type="checkbox"
                    required
                    checked={formData.privacyAccepted}
                    onChange={(e) =>
                      setFormData({ ...formData, privacyAccepted: e.target.checked })
                    }
                    className="mt-0.5 rounded border-slate-300 text-[#2B4C6F] focus:ring-[#2B4C6F]"
                  />
                  <span>
                    Ich stimme der Verarbeitung meiner Angaben gemäß{' '}
                    <Link to="/datenschutz/" className="text-[#2B4C6F] underline font-semibold">
                      Datenschutz
                    </Link>{' '}
                    und{' '}
                    <Link to="/agb/" className="text-[#2B4C6F] underline font-semibold">
                      AGB
                    </Link>{' '}
                    zu.
                  </span>
                </label>

                <TurnstileWidget
                  onVerify={(token) => {
                    setTurnstileToken(token);
                    setErrorMsg('');
                  }}
                  onExpire={() => setTurnstileToken('')}
                />

                {errorMsg && (
                  <div className="flex items-center gap-2 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs sm:text-sm font-medium">
                    <AlertCircle className="w-4 h-4 flex-shrink-0" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting || noCourseSelected}
                  className={`w-full sm:w-auto px-7 py-3.5 transition-all ${
                    noCourseSelected
                      ? 'inline-flex items-center justify-center gap-2 rounded-xl bg-slate-200 text-slate-500 border border-slate-300 font-bold text-sm cursor-not-allowed'
                      : 'btn-primary-tactile disabled:opacity-60'
                  }`}
                >
                  <span>
                    {submitting
                      ? 'Wird verarbeitet...'
                      : noCourseSelected
                      ? 'Bitte zuerst Kurs wählen'
                      : effectiveMode === 'booking'
                      ? 'Verbindlich anmelden & Campus freischalten'
                      : 'Info-Paket kostenlos anfordern'}
                  </span>
                  <ArrowRight
                    className={`w-4 h-4 ${noCourseSelected ? 'text-slate-400' : 'text-airway-sun'}`}
                  />
                </button>
              </div>
            </form>
          )}
        </div>
  );

  if (isDrawer) {
    return cardNode;
  }

  return (
    <section
      id="anfrage"
      className={`relative overflow-hidden scroll-mt-24 ${isInfoOnly ? 'pt-20 sm:pt-24 pb-16 sm:pb-20' : 'pt-28 sm:pt-36 pb-20 sm:pb-24'}`}
      style={{
        background: 'linear-gradient(160deg, #E8F1FA 0%, #DFECF8 54%, #EEF5FB 100%)',
      }}
    >
      {/* Schicker zweilagiger Airflow-Wellenübergang vom weißen Abschnitt darüber */}
      <div
        className="absolute inset-x-0 top-0 h-24 sm:h-32 pointer-events-none select-none z-10 overflow-hidden"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 1440 132"
          preserveAspectRatio="none"
          className="w-full h-full"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="bookingTopFlow1" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#64B2E4" stopOpacity="0.12" />
              <stop offset="30%" stopColor="#3E92CA" stopOpacity="0.58" />
              <stop offset="72%" stopColor="#2B4C6F" stopOpacity="0.44" />
              <stop offset="100%" stopColor="#64B2E4" stopOpacity="0.12" />
            </linearGradient>
            <linearGradient id="bookingTopFlow2" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#3E92CA" stopOpacity="0" />
              <stop offset="50%" stopColor="#249CE3" stopOpacity="0.72" />
              <stop offset="100%" stopColor="#64B2E4" stopOpacity="0" />
            </linearGradient>
          </defs>
          {/* Zweite weiche Hintergrund-Wellenkontur für räumliche Tiefe */}
          <path
            d="M 0,0 L 1440,0 L 1440,68 C 1150,104 830,36 470,82 C 250,110 108,82 0,56 Z"
            fill="#FFFFFF"
            fillOpacity="0.58"
          />
          {/* Primäre saubere Übergangswelle vom #FFFFFF darüber */}
          <path
            d="M 0,0 L 1440,0 L 1440,48 C 1170,88 850,14 490,62 C 265,92 115,64 0,36 Z"
            fill="#FFFFFF"
          />
          {/* Fließende Airflow-Doppellinien auf der Wellenkante */}
          <path
            d="M -40,32 C 110,62 265,92 492,62 C 852,14 1172,88 1480,44"
            stroke="url(#bookingTopFlow1)"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M -40,32 C 110,62 265,92 492,62 C 852,14 1172,88 1480,44"
            stroke="url(#bookingTopFlow2)"
            strokeWidth="2.6"
            strokeLinecap="round"
            className="hero-airway-pulse"
          />
          <path
            d="M -40,56 C 120,82 260,108 478,82 C 838,36 1155,104 1480,64"
            stroke="url(#bookingTopFlow1)"
            strokeWidth="1.25"
            strokeLinecap="round"
            strokeDasharray="6 7"
            opacity="0.65"
          />
        </svg>
      </div>

      {/* Architektonischer Airflow- & Exposé-Hintergrund passend zu den oberen Sektionen */}
      <div
        className="absolute inset-0 pointer-events-none select-none z-0 overflow-hidden"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 1440 860"
          preserveAspectRatio="xMidYMid slice"
          className="w-full h-full"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <radialGradient id="bookingGlowHub" cx="50%" cy="54%" r="52%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.92" />
              <stop offset="56%" stopColor="#F2F7FC" stopOpacity="0.52" />
              <stop offset="100%" stopColor="#DFECF8" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="bookingBgWave" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#64B2E4" stopOpacity="0.06" />
              <stop offset="36%" stopColor="#3E92CA" stopOpacity="0.22" />
              <stop offset="74%" stopColor="#2B4C6F" stopOpacity="0.24" />
              <stop offset="100%" stopColor="#64B2E4" stopOpacity="0.06" />
            </linearGradient>
            <linearGradient id="dossierLineGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#1C334D" stopOpacity="0.26" />
              <stop offset="72%" stopColor="#1C334D" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#1C334D" stopOpacity="0.02" />
            </linearGradient>
          </defs>

          <rect width="1440" height="860" fill="url(#bookingGlowHub)" />

          {/* Breite durchlaufende Airflow-Wellen hinter der Exposé-Sektion */}
          <path d="M -80,210 C 220,152 495,254 775,202 C 1045,152 1285,222 1520,178" stroke="url(#bookingBgWave)" strokeWidth="1.35" />
          <path d="M -80,260 C 245,204 515,302 795,248 C 1065,198 1295,268 1520,224" stroke="url(#bookingBgWave)" strokeWidth="1.15" strokeDasharray="5 6" opacity="0.78" />
          <path
            d="M -80,210 C 220,152 495,254 775,202 C 1045,152 1285,222 1520,178"
            stroke="#249CE3"
            strokeWidth="1.65"
            strokeLinecap="round"
            opacity="0.24"
            className="hero-airway-pulse"
          />
          <path
            d="M -80,610 C 230,542 520,654 810,592 C 1090,532 1310,610 1520,570"
            stroke="url(#bookingBgWave)"
            strokeWidth="1.45"
          />
          <path
            d="M -80,610 C 230,542 520,654 810,592 C 1090,532 1310,610 1520,570"
            stroke="#249CE3"
            strokeWidth="1.75"
            strokeLinecap="round"
            opacity="0.26"
            className="hero-airway-pulse-slow"
          />
          <path d="M -80,664 C 250,602 545,706 835,646 C 1110,590 1320,660 1520,622" stroke="url(#bookingBgWave)" strokeWidth="1.1" opacity="0.72" />

          {/* Polar-Koordinatenringe an beiden Seiten */}
          <g transform="translate(152, 560)">
            <circle r="138" stroke="#2B4C6F" strokeWidth="0.9" strokeDasharray="3 6" opacity="0.16" />
            <circle r="222" stroke="#3E92CA" strokeWidth="0.85" strokeDasharray="5 8" opacity="0.13" />
            <circle r="304" stroke="#2B4C6F" strokeWidth="0.7" opacity="0.08" />
            <line x1="-190" y1="0" x2="190" y2="0" stroke="#2B4C6F" strokeWidth="0.7" strokeDasharray="4 6" opacity="0.11" />
          </g>
          <g transform="translate(1208, 260)">
            <circle r="134" stroke="#2B4C6F" strokeWidth="0.9" strokeDasharray="3 6" opacity="0.16" />
            <circle r="218" stroke="#3E92CA" strokeWidth="0.85" strokeDasharray="5 8" opacity="0.13" />
            <circle r="304" stroke="#2B4C6F" strokeWidth="0.75" opacity="0.08" />
            <line x1="-240" y1="0" x2="240" y2="0" stroke="#2B4C6F" strokeWidth="0.7" strokeDasharray="4 6" opacity="0.10" />
            <line x1="0" y1="-190" x2="0" y2="230" stroke="#2B4C6F" strokeWidth="0.7" strokeDasharray="4 6" opacity="0.10" />
          </g>

          {/* Feine Linienzeichnung eines offenen Kurs-Exposés / Info-Dossiers (rechts oben hinter der Exposé-Kachel) */}
          <g transform="translate(1038, 108) rotate(-4)">
            {/* Hinteres Deckblatt */}
            <rect
              x="28"
              y="-14"
              width="246"
              height="324"
              rx="18"
              fill="rgba(255,255,255,0.52)"
              stroke="url(#dossierLineGrad)"
              strokeWidth="1.4"
            />
            {/* Vorderes Exposé-Blatt */}
            <rect
              x="0"
              y="12"
              width="248"
              height="326"
              rx="18"
              fill="rgba(255,255,255,0.78)"
              stroke="url(#dossierLineGrad)"
              strokeWidth="1.6"
            />
            {/* Akzent-Kopfband & feiner Airway-Folio-Bogen */}
            <path d="M 28,58 H 148" stroke="#249CE3" strokeWidth="2.4" strokeLinecap="round" opacity="0.34" />
            <path d="M 28,74 H 212" stroke="#1C334D" strokeWidth="1.3" strokeLinecap="round" opacity="0.22" />
            <path d="M 28,90 H 184" stroke="#1C334D" strokeWidth="1.15" strokeLinecap="round" opacity="0.16" />

            {/* Abstrahierte Kurszeilen auf dem Exposé */}
            <rect x="28" y="114" width="190" height="44" rx="8" stroke="#2B4C6F" strokeWidth="1.1" opacity="0.18" fill="rgba(235,245,252,0.55)" />
            <path d="M 42,130 H 140 M 42,144 H 178" stroke="#2B4C6F" strokeWidth="1.1" strokeLinecap="round" opacity="0.20" />
            <circle cx="198" cy="136" r="6" stroke="#249CE3" strokeWidth="1.4" opacity="0.35" />

            <rect x="28" y="172" width="190" height="44" rx="8" stroke="#2B4C6F" strokeWidth="1.1" opacity="0.16" fill="rgba(235,245,252,0.42)" />
            <path d="M 42,188 H 152 M 42,202 H 168" stroke="#2B4C6F" strokeWidth="1.1" strokeLinecap="round" opacity="0.18" />

            <rect x="28" y="230" width="190" height="44" rx="8" stroke="#2B4C6F" strokeWidth="1.1" opacity="0.14" fill="rgba(235,245,252,0.34)" />
            <path d="M 42,246 H 132 M 42,260 H 184" stroke="#2B4C6F" strokeWidth="1.1" strokeLinecap="round" opacity="0.16" />

            {/* Markanter Open Airway Flow-Bogen auf dem Exposé-Cover */}
            <path d="M 192,42 C 204,50 206,64 196,74 C 190,80 182,78 178,72" stroke="#249CE3" strokeWidth="1.5" strokeLinecap="round" opacity="0.35" />
          </g>

          {/* Feine Referenzkreuze */}
          <g stroke="#2B4C6F" strokeWidth="1" opacity="0.22">
            <path d="M 104,196 v10 M 99,201 h10" />
            <path d="M 1344,612 v10 M 1339,617 h10" />
            <path d="M 996,172 v8 M 992,176 h8" />
          </g>
        </svg>
      </div>

      <div className={`relative z-10 ${isInfoOnly ? 'max-w-4xl' : 'max-w-6xl'} mx-auto px-4 sm:px-6 lg:px-8`}>
        {/* Aufgeräumter Section-Header */}
        <div className={`${isInfoOnly ? 'max-w-2xl mb-8' : 'max-w-3xl mb-8'}`}>
          <span className="editorial-eyebrow">
            {isInfoOnly
              ? 'Kostenloses Info-Paket'
              : variant === 'booking-only'
              ? 'Verbindliche Kursanmeldung'
              : 'Förmliche Anmeldung & Exposé'}
          </span>
          <span className="oa-accent-rule oa-accent-rule--ink mt-3 mb-4" aria-hidden="true" />
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#13294B] tracking-tight leading-[1.12]">
            {isInfoOnly
              ? 'Alle Kurse & Termine als Exposé erhalten.'
              : variant === 'booking-only'
              ? 'Kursplatz verbindlich reservieren.'
              : 'Möchten Sie Ihr Praxisspektrum um Airway-Konzepte erweitern?'}
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            {isInfoOnly
              ? 'Lassen Sie sich unsere kompakte Akademie-Übersicht bequem per E-Mail zusenden — unverbindlich und ideal zur Abstimmung im Praxisteam.'
              : variant === 'booking-only'
              ? 'Wählen Sie Ihre Kurse aus. Unter „Ihre Auswahl“ sehen Sie jederzeit genau, was Sie buchen: Kurs, Termin, Veranstaltungsort und Preis. Ab 3 Kursen werden automatisch 100 € Rabatt pro Kurs berücksichtigt.'
              : 'Wählen Sie direkt im Formular zwischen verbindlicher Kursanmeldung mit sofortigem Campus-Zugang oder unserem unverbindlichen Kurs-Exposé.'}
          </p>
        </div>

        {cardNode}
      </div>
    </section>
  );
};
