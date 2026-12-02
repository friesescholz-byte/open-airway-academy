import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Play,
  X as CloseIcon,
} from 'lucide-react';
import { ASSETS } from '../constants/assets';
import { DOCTOR_TESTIMONIALS } from '../data/defaultCourses';
import { useAcademy } from '../context/AcademyContext';
import { AcademyHeroButton } from '../components/shared/AcademyHeroButton';
import { BookingLeadSection } from '../components/shared/BookingLeadSection';
import type { DoctorTestimonial, SpeakerProfile } from '../types/academy';

const ease = [0.22, 1, 0.36, 1] as const;

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
};

const GERMAN_MONTHS: Record<string, number> = {
  januar: 0, februar: 1, märz: 2, maerz: 2, april: 3, mai: 4, juni: 5,
  juli: 6, august: 7, september: 8, oktober: 9, november: 10, dezember: 11,
};

const parseCourseStart = (dates: string): number => {
  const yearMatch = dates.match(/(20\d{2})/);
  const monthMatch = dates.toLowerCase().match(/(januar|februar|märz|maerz|april|mai|juni|juli|august|september|oktober|november|dezember)/);
  const dayMatch = dates.match(/(\d{1,2})\./);
  if (!yearMatch || !monthMatch) return Number.MAX_SAFE_INTEGER;
  return new Date(Number(yearMatch[1]), GERMAN_MONTHS[monthMatch[1]], dayMatch ? Number(dayMatch[1]) : 1).getTime();
};

const formatCourseDates = (dates: string): { main: string; extra?: string } => {
  const parts = dates.split('·').map((p) => p.trim()).filter(Boolean);
  if (parts.length <= 1) return { main: dates };
  const year = dates.match(/(20\d{2})/)?.[1];
  const first = year && !parts[0].includes(year) ? `${parts[0]} ${year}` : parts[0];
  return { main: first, extra: `und ${parts.length - 1} weitere Termine` };
};

const EXCLUDED_SPEAKER_KEYS = ['leon' + 'hardt'];
const isExcludedSpeaker = (sp: SpeakerProfile) =>
  EXCLUDED_SPEAKER_KEYS.some((key) => sp.id.toLowerCase().includes(key) || sp.name.toLowerCase().includes(key));

const displayRole = (sp: SpeakerProfile) =>
  sp.role
    .replace(/Zahnarzt\s*&\s*Geschäftsführer/i, 'Zahnarzt & Praxisinhaber')
    .replace(/Geschäftsführ(ung|er|erin)\s*·\s*/i, '')
    .trim();

const displaySpecialty = (sp: SpeakerProfile) => sp.specialty.split(' · ')[0];

export const HomePage: React.FC = () => {
  const { courses, speakers, jumpToBookingForm } = useAcademy();
  const [activeVideo, setActiveVideo] = useState<DoctorTestimonial | null>(null);
  const [testimonialOffset, setTestimonialOffset] = useState(0);

  const upcomingCourses = useMemo(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const sorted = [...courses].sort((a, b) => parseCourseStart(a.dates) - parseCourseStart(b.dates));
    const future = sorted.filter((c) => parseCourseStart(c.dates) >= today.getTime());
    return (future.length > 0 ? future : sorted).slice(0, 4);
  }, [courses]);

  const visibleSpeakers = useMemo(() => speakers.filter((sp) => !isExcludedSpeaker(sp)), [speakers]);

  const R2_MEDIA = 'https://pub-b33108412309406a9a941ddc51e9a5b9.r2.dev/open-airway-academy/media';
  const eventGallery = [
    {
      img: `${R2_MEDIA}/kurse-muenchen/muenchen-glasfront-kursraum.webp`,
      title: 'Kursraum in München',
    },
    {
      img: `${R2_MEDIA}/kurse-hamburg/hamburg-live-demo-kind.webp`,
      title: 'Live-Demo im Praxisalltag',
    },
    {
      img: `${R2_MEDIA}/kurse-hamburg/hamburg-kleingruppen-workshop.webp`,
      title: 'Arbeit in Kleingruppen',
    },
    {
      img: `${R2_MEDIA}/kurse-muenchen/muenchen-once-you-see-it-aufsteller.webp`,
      title: 'Once you see it, you cannot unsee it',
    },
    {
      img: `${R2_MEDIA}/kurse-workshop/workshop-duo-fallbesprechung.webp`,
      title: 'Gemeinsame Fallbesprechung',
    },
    {
      img: `${R2_MEDIA}/kurse-hamburg/hamburg-beratung-familie-demo.webp`,
      title: 'Beratung für Familien',
    },
    {
      img: `${R2_MEDIA}/kurse-muenchen/muenchen-zertifikate-gruppenfoto.webp`,
      title: 'Abschluss & Zertifikate',
    },
    {
      img: `${R2_MEDIA}/kurse-hamburg/hamburg-gruppenfoto-hafen.webp`,
      title: 'Austausch in Hamburg',
    },
  ];

  return (
    <div className="bg-[#F2F6FA]">
      {/* =================================================================== */}
      {/* 1. HERO SECTION · FESTSTEHENDES MOTIV + BÖGEN + AIRFLOW-ÜBERGANG    */}
      {/* =================================================================== */}
      <section
        className="relative pt-10 sm:pt-14 lg:pt-16 pb-32 sm:pb-36 overflow-hidden bg-[#0E1E38] text-white"
        style={{ clipPath: 'inset(0)' }}
      >
        {/* Motiv Schlaf & Atmung: feststehend auf Desktop (lg:bg-fixed), rechts sichtbar */}
        <div className="absolute inset-0 pointer-events-none select-none z-0 overflow-hidden" aria-hidden="true">
          <div
            className="hidden lg:block absolute inset-0 bg-cover bg-no-repeat lg:bg-fixed"
            style={{
              backgroundImage: `url(${ASSETS.heroSchlafAtmung})`,
              backgroundPosition: '68% center',
              opacity: 0.74,
            }}
          />
          <div
            className="lg:hidden absolute inset-0 bg-cover bg-no-repeat"
            style={{
              backgroundImage: `url(${ASSETS.heroSchlafAtmungMobile})`,
              backgroundPosition: '72% 100%',
              opacity: 0.68,
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(96deg, rgba(14,30,56,0.97) 0%, rgba(14,30,56,0.88) 38%, rgba(14,30,56,0.44) 68%, rgba(14,30,56,0.18) 100%)',
            }}
          />
          <div
            className="absolute inset-x-0 bottom-0 h-56"
            style={{
              background:
                'linear-gradient(to bottom, rgba(14,30,56,0) 0%, rgba(14,30,56,0.45) 55%, rgba(14,30,56,0.92) 100%)',
            }}
          />
        </div>

        {/* Dezenter, feststehender Atem-Airflow direkt am Nasenloch (2× Einatmen, 2× Ausatmen) */}
        <div
          className="hidden lg:block lg:fixed lg:inset-0 pointer-events-none select-none z-[5]"
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 1920 1080"
            preserveAspectRatio="xMidYMid slice"
            className="w-full h-full"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <linearGradient id="oaNostrilBaseA" x1="1434" y1="504" x2="1890" y2="338" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#BAE6FD" stopOpacity="0" />
                <stop offset="12%" stopColor="#8AC8EE" stopOpacity="0.22" />
                <stop offset="65%" stopColor="#8AC8EE" stopOpacity="0.14" />
                <stop offset="100%" stopColor="#8AC8EE" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="oaNostrilBaseB" x1="1434" y1="505" x2="1885" y2="575" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FCDC34" stopOpacity="0" />
                <stop offset="14%" stopColor="#FCDC34" stopOpacity="0.18" />
                <stop offset="65%" stopColor="#8AC8EE" stopOpacity="0.12" />
                <stop offset="100%" stopColor="#8AC8EE" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="oaPulseIn" x1="1434" y1="504" x2="1890" y2="380" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#E0F2FE" stopOpacity="0" />
                <stop offset="10%" stopColor="#FCDC34" stopOpacity="0.88" />
                <stop offset="45%" stopColor="#BAE6FD" stopOpacity="0.82" />
                <stop offset="85%" stopColor="#64B2E4" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#64B2E4" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="oaPulseOut" x1="1434" y1="505" x2="1885" y2="575" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FCDC34" stopOpacity="0" />
                <stop offset="10%" stopColor="#FCDC34" stopOpacity="0.85" />
                <stop offset="48%" stopColor="#93C5FD" stopOpacity="0.72" />
                <stop offset="85%" stopColor="#64B2E4" stopOpacity="0.30" />
                <stop offset="100%" stopColor="#64B2E4" stopOpacity="0" />
              </linearGradient>
            </defs>

            {/* 4 feine Basis-Strömungslinien direkt ab Nasenloch (x≈1434, y≈504) */}
            <path
              d="M 1434,503 C 1476,492 1525,468 1598,430 C 1686,384 1790,348 1890,334"
              stroke="url(#oaNostrilBaseA)"
              strokeWidth="1"
              strokeLinecap="round"
            />
            <path
              d="M 1435,504 C 1480,499 1534,486 1612,465 C 1712,440 1810,426 1908,426"
              stroke="url(#oaNostrilBaseA)"
              strokeWidth="1"
              strokeLinecap="round"
            />
            <path
              d="M 1434,506 C 1480,510 1535,518 1614,528 C 1708,540 1800,542 1890,532"
              stroke="url(#oaNostrilBaseB)"
              strokeWidth="1"
              strokeLinecap="round"
            />
            <path
              d="M 1432,507 C 1474,518 1528,542 1602,572 C 1692,606 1780,618 1870,610"
              stroke="url(#oaNostrilBaseB)"
              strokeWidth="1"
              strokeLinecap="round"
            />

            {/* EINATMEN (Flows 1 & 2): laufen kurz nacheinander von rechts IN das Nasenloch */}
            <motion.path
              d="M 1434,503 C 1476,492 1525,468 1598,430 C 1686,384 1790,348 1890,334"
              pathLength={100}
              stroke="url(#oaPulseIn)"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeDasharray="22 130"
              animate={{ strokeDashoffset: [-102, 22, 22] }}
              transition={{ duration: 8, times: [0, 0.42, 1], repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.path
              d="M 1435,504 C 1480,499 1534,486 1612,465 C 1712,440 1810,426 1908,426"
              pathLength={100}
              stroke="url(#oaPulseIn)"
              strokeWidth="2.0"
              strokeLinecap="round"
              strokeDasharray="20 130"
              animate={{ strokeDashoffset: [-102, -102, 22, 22] }}
              transition={{ duration: 8, times: [0, 0.06, 0.48, 1], repeat: Infinity, ease: 'easeInOut' }}
            />

            {/* AUSATMEN (Flows 3 & 4): laufen kurz danach sanft AUS dem Nasenloch hinaus */}
            <motion.path
              d="M 1434,506 C 1480,510 1535,518 1614,528 C 1708,540 1800,542 1890,532"
              pathLength={100}
              stroke="url(#oaPulseOut)"
              strokeWidth="2.1"
              strokeLinecap="round"
              strokeDasharray="22 130"
              animate={{ strokeDashoffset: [22, 22, -102, -102] }}
              transition={{ duration: 8, times: [0, 0.48, 0.92, 1], repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.path
              d="M 1432,507 C 1474,518 1528,542 1602,572 C 1692,606 1780,618 1870,610"
              pathLength={100}
              stroke="url(#oaPulseOut)"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeDasharray="20 130"
              animate={{ strokeDashoffset: [22, 22, -102, -102] }}
              transition={{ duration: 8, times: [0, 0.54, 0.98, 1], repeat: Infinity, ease: 'easeInOut' }}
            />
          </svg>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start"
          >
            {/* Linke Spalte: Englische Kernbotschaft, CTA mit Gelb & dezenter Infomaterial-Hinweis */}
            <div className="lg:col-span-7 space-y-6 lg:space-y-7 lg:pt-4">
              <div>
                <div className="text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.16em] text-[#9CC2E0]">
                  Open Airway Academy · Fortbildung für Zahnärzte und Kieferorthopäden
                </div>
                <span className="oa-accent-rule mt-3" aria-hidden="true" />
              </div>

              <h1 className="font-display text-[44px] sm:text-[58px] lg:text-[64px] xl:text-[72px] font-extrabold text-white leading-[1.0] tracking-[-0.03em]">
                Once you see it,
                <br />
                you cannot
                <br />
                <span className="text-airway-sun">unsee it.</span>
              </h1>

              <p className="text-[16px] sm:text-[18px] text-[#C9D6E6] leading-[1.65] max-w-[520px]">
                Praxisnahe Fortbildung rund um Atemwege, Wachstum, Funktion und Schlaf — einzeln buchbar und direkt in Ihren Praxisalltag übertragbar.
              </p>

              <div className="pt-2 space-y-4">
                <AcademyHeroButton
                  to="/kurse/"
                  text="Kurse & Termine"
                />

                {/* Dezenter Infomaterial- & Akademie-Link direkt unter dem Haupt-CTA */}
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[13.5px] pl-1">
                  <button
                    type="button"
                    onClick={() => jumpToBookingForm(undefined, 'expose')}
                    className="group inline-flex items-center gap-2 font-semibold text-[#E8F0FA] hover:text-airway-sun transition-colors"
                  >
                    <span>Infopaket &amp; Kursmappe anfordern</span>
                    <ArrowRight className="w-3.5 h-3.5 text-airway-sun group-hover:translate-x-0.5 transition-transform" strokeWidth={2} />
                  </button>
                  <span className="text-white/25 hidden sm:inline" aria-hidden="true">|</span>
                  <Link
                    to="/akademie/"
                    className="inline-flex items-center gap-1.5 text-[#9CC2E0] hover:text-white transition-colors"
                  >
                    <span>Über die Akademie &amp; Gründer</span>
                    <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Ruhige 4-Säulen-Faktenleiste auf dem blauen Hero */}
          <div className="mt-14 lg:mt-20 border-t border-white/20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-white/15">
            {[
              ['Teilnahmezertifikat', 'Inkl. Kursverpflegung & Nachweis'],
              ['Internationale Referenten', 'Zahnmedizin, KFO, HNO & Atmung'],
              ['Einzeln buchbar', 'Nach Ihrem Schwerpunkt wählen'],
              ['Geschützter Campus', 'Video-Replays & Praxisvorlagen'],
            ].map(([title, sub]) => (
              <div key={title} className="py-5 lg:py-6 lg:px-6 first:lg:pl-0 last:lg:pr-0">
                <div className="font-display text-[16px] font-extrabold text-white">
                  {title}
                </div>
                <div className="text-sm text-[#B9C7D8] mt-1">
                  {sub}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Nahtloser, sanfter Airflow-Übergang in den nächsten Abschnitt (#F2F6FA) */}
        <div className="absolute inset-x-0 bottom-0 h-28 sm:h-36 pointer-events-none select-none z-10 overflow-hidden" aria-hidden="true">
          <svg
            viewBox="0 0 1440 160"
            preserveAspectRatio="none"
            className="w-full h-full"
            fill="none"
          >
            <defs>
              <linearGradient id="heroTransitionAirflow1" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#64B2E4" stopOpacity="0" />
                <stop offset="28%" stopColor="#64B2E4" stopOpacity="0.48" />
                <stop offset="56%" stopColor="#FCDC34" stopOpacity="0.45" />
                <stop offset="82%" stopColor="#8AC8EE" stopOpacity="0.42" />
                <stop offset="100%" stopColor="#2B4C6F" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="heroTransitionAirflow2" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#8AC8EE" stopOpacity="0" />
                <stop offset="42%" stopColor="#BAE6FD" stopOpacity="0.62" />
                <stop offset="72%" stopColor="#FCDC34" stopOpacity="0.34" />
                <stop offset="100%" stopColor="#64B2E4" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="heroWaveMist" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#8AC8EE" stopOpacity="0.14" />
                <stop offset="100%" stopColor="#F2F6FA" stopOpacity="0" />
              </linearGradient>
            </defs>

            {/* Zarter atmosphärischer Atem-Schleier direkt über der Kante */}
            <path
              d="M 0,68 C 340,136 740,14 1110,64 C 1270,86 1375,78 1440,58 L 1440,160 L 0,160 Z"
              fill="url(#heroWaveMist)"
            />

            {/* Eine ruhige, durchgehende Hauptwelle exakt in #F2F6FA */}
            <path
              d="M 0,94 C 350,146 730,36 1095,80 C 1265,100 1375,92 1440,74 L 1440,161 L 0,161 Z"
              fill="#F2F6FA"
            />

            {/* Feine, harmonische Airflow-Linien entlang der Kontur */}
            <path
              d="M -40,86 C 320,142 715,28 1095,74 C 1270,95 1380,86 1480,66"
              stroke="url(#heroTransitionAirflow1)"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            <path
              d="M -40,86 C 320,142 715,28 1095,74 C 1270,95 1380,86 1480,66"
              stroke="url(#heroTransitionAirflow2)"
              strokeWidth="2.1"
              strokeLinecap="round"
              className="hero-airway-pulse"
            />
            <path
              d="M -40,66 C 335,126 730,12 1115,58 C 1280,78 1385,72 1480,52"
              stroke="url(#heroTransitionAirflow1)"
              strokeWidth="1.15"
              strokeLinecap="round"
              opacity="0.55"
              className="hero-airway-pulse-slow"
            />
          </svg>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 2. EINBLICKE IN KURSE & PRAXISALLTAG (MIT VERZIERTER TOPOGRAPHIE)   */}
      {/* =================================================================== */}
      <section className="relative bg-[#F2F6FA] pt-8 sm:pt-12 pb-20 sm:pb-24 overflow-hidden">
        {/* Durchgängig verziertes Atemweg- & Topographie-Hintergrundnetz über die ganze Fläche */}
        <div
          className="absolute inset-0 pointer-events-none select-none z-0 overflow-hidden"
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 1440 720"
            preserveAspectRatio="xMidYMid slice"
            className="w-full h-full"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <linearGradient id="jawAirwayLumen" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#64B2E4" stopOpacity="0.16" />
                <stop offset="55%" stopColor="#3E92CA" stopOpacity="0.12" />
                <stop offset="100%" stopColor="#2B4C6F" stopOpacity="0.0" />
              </linearGradient>
              <linearGradient id="jawFadeDown" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#1C334D" stopOpacity="0.0" />
                <stop offset="16%" stopColor="#1C334D" stopOpacity="0.22" />
                <stop offset="76%" stopColor="#1C334D" stopOpacity="0.16" />
                <stop offset="100%" stopColor="#1C334D" stopOpacity="0.0" />
              </linearGradient>
              <linearGradient id="sec2FlowWide" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#64B2E4" stopOpacity="0.04" />
                <stop offset="35%" stopColor="#3E92CA" stopOpacity="0.18" />
                <stop offset="75%" stopColor="#2B4C6F" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#2B4C6F" stopOpacity="0.04" />
              </linearGradient>
              <radialGradient id="sec2GlowHub" cx="76%" cy="32%" r="36%">
                <stop offset="0%" stopColor="#E1EFFA" stopOpacity="0.85" />
                <stop offset="65%" stopColor="#EAF3FA" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#F2F6FA" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Subtile atmosphärische Aufhellung hinter dem Kiefer-/Atemwegszentrum */}
            <rect width="1440" height="720" fill="url(#sec2GlowHub)" />

            {/* Durchgehende Topographie- & Airflow-Wellen quer durch die komplette Section */}
            <path d="M -80,84 C 240,148 610,64 960,152 C 1140,196 1310,148 1520,174" stroke="url(#sec2FlowWide)" strokeWidth="1.2" />
            <path d="M -80,126 C 280,198 630,98 972,172 C 1165,212 1325,172 1520,198" stroke="url(#sec2FlowWide)" strokeWidth="1.05" opacity="0.85" />
            <path d="M -80,174 C 310,242 645,142 986,192 C 1190,224 1340,200 1520,228" stroke="url(#sec2FlowWide)" strokeWidth="1.15" />
            <path d="M -80,228 C 340,282 650,196 998,218 C 1205,232 1350,242 1520,264" stroke="url(#sec2FlowWide)" strokeWidth="0.95" strokeDasharray="4 6" opacity="0.7" />
            <path d="M -80,288 C 350,334 690,268 1030,270 C 1220,272 1370,295 1520,312" stroke="url(#sec2FlowWide)" strokeWidth="0.85" opacity="0.55" />

            {/* Sanft pulsierender Atemfluss entlang der Hauptwellen */}
            <path
              d="M -80,126 C 280,198 630,98 972,172 C 1165,212 1325,172 1520,198"
              stroke="#249CE3"
              strokeWidth="1.6"
              strokeLinecap="round"
              opacity="0.26"
              className="hero-airway-pulse"
            />
            <path
              d="M -80,174 C 310,242 645,142 986,192 C 1190,224 1340,200 1520,228"
              stroke="#64B2E4"
              strokeWidth="1.4"
              strokeLinecap="round"
              opacity="0.28"
              className="hero-airway-pulse-slow"
            />

            {/* Diagnostische Polar-Koordinatenbögen rund um den Kiefer-/Atemwegs-Bereich */}
            <g transform="translate(1095, 198)">
              <circle r="130" stroke="#2B4C6F" strokeWidth="0.85" strokeDasharray="3 6" opacity="0.11" />
              <circle r="210" stroke="#3E92CA" strokeWidth="0.85" strokeDasharray="5 8" opacity="0.10" />
              <circle r="295" stroke="#2B4C6F" strokeWidth="0.75" opacity="0.07" />
              <circle r="385" stroke="#3E92CA" strokeWidth="0.75" strokeDasharray="2 7" opacity="0.06" />
              <line x1="-260" y1="0" x2="260" y2="0" stroke="#2B4C6F" strokeWidth="0.65" strokeDasharray="4 6" opacity="0.08" />
              <line x1="0" y1="-210" x2="0" y2="230" stroke="#2B4C6F" strokeWidth="0.65" strokeDasharray="4 6" opacity="0.08" />
            </g>

            {/* Feine Referenzkreuze links & rechts für harmonische Gesamtkomposition */}
            <g stroke="#2B4C6F" strokeWidth="1" opacity="0.16">
              <path d="M 118,52 v10 M 113,57 h10" />
              <path d="M 1340,68 v10 M 1335,73 h10" />
              <path d="M 790,322 v8 M 786,326 h8" />
            </g>

            {/* Organisch verankerte Kiefer-, Profil- & Atemwegsansicht (rechts im Fluss) */}
            <g transform="translate(868, 34) scale(0.92)">
              {/* Menschliches Seitenprofil */}
              <path
                d="M 278,16 C 216,14 162,36 144,68 C 141,76 145,86 140,95 C 127,114 108,132 106,144 C 105,152 117,156 128,157 C 126,167 120,174 114,180 C 123,184 134,187 137,190 C 132,193 121,196 118,203 C 124,209 129,215 123,228 C 119,239 124,251 140,256 C 174,264 214,266 226,282 C 234,294 235,332 238,386"
                stroke="url(#jawFadeDown)"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Hinterkopf & Nacken */}
              <path
                d="M 278,16 C 354,18 424,56 446,120 C 460,162 448,212 420,248 C 402,272 396,315 406,386"
                stroke="url(#jawFadeDown)"
                strokeWidth="1.15"
                strokeLinecap="round"
                opacity="0.58"
              />

              {/* Offener Atemwegsraum (Nasopharynx -> Oropharynx -> Larynx) */}
              <path
                d="M 116,148 C 144,132 198,128 242,136 C 276,142 294,166 294,206 C 294,256 286,320 288,386 L 250,386 C 250,326 254,268 256,226 C 258,186 244,166 212,158 C 180,150 144,154 116,154 Z"
                fill="url(#jawAirwayLumen)"
              />
              {/* Intraluminale Atemfluss-Linien */}
              <path
                d="M 112,150 C 154,141 206,139 242,149 C 272,158 278,186 276,246 C 274,298 272,344 272,386"
                stroke="#249CE3"
                strokeWidth="1.35"
                strokeLinecap="round"
                opacity="0.32"
              />
              <path
                d="M 122,143 C 166,133 216,133 250,144 C 282,154 286,184 284,242 C 282,296 280,342 280,386"
                stroke="#64B2E4"
                strokeWidth="1"
                strokeDasharray="4 4"
                strokeLinecap="round"
                opacity="0.26"
              />

              {/* Oberkiefer (Maxilla) */}
              <path
                d="M 142,158 L 222,162 C 240,163 248,170 246,178 L 234,186 L 141,185 C 136,184 134,172 142,158 Z"
                fill="rgba(43, 76, 111, 0.045)"
                stroke="#1C334D"
                strokeWidth="1.35"
                strokeLinejoin="round"
                opacity="0.24"
              />
              {/* Obere Zahnreihe */}
              <g stroke="#1C334D" strokeWidth="1.15" opacity="0.28" fill="rgba(255,255,255,0.72)">
                <path d="M 140,185 L 136,204 Q 140,206 144,203 L 147,185 Z" />
                <path d="M 149,185 L 148,202 Q 152,204 156,201 L 157,185 Z" />
                <path d="M 159,185 L 159,200 L 163,205 L 167,200 L 168,185 Z" />
                <path d="M 170,185 L 170,200 Q 175,202 180,200 L 180,185 Z" />
                <path d="M 182,185 L 182,199 Q 187,201 192,199 L 192,185 Z" />
                <path d="M 194,185 L 194,199 Q 198,201 202,198 Q 206,201 210,199 L 210,185 Z" />
                <path d="M 212,185 L 212,198 Q 216,200 220,197 Q 224,200 227,198 L 227,185 Z" />
              </g>

              {/* Unterkiefer (Mandibula) */}
              <path
                d="M 326,138 C 334,136 340,144 338,158 L 341,222 C 342,240 332,250 310,252 L 156,256 C 140,256 132,248 134,234 L 141,210 L 234,210 C 248,210 258,202 264,186 L 288,144 C 292,138 298,142 302,154 C 306,164 316,164 320,152 C 322,144 323,139 326,138 Z"
                fill="rgba(43, 76, 111, 0.045)"
                stroke="#1C334D"
                strokeWidth="1.45"
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity="0.25"
              />
              {/* Kiefergelenkpfanne & Mandibularkanal */}
              <path d="M 310,130 Q 328,122 346,134" stroke="#2B4C6F" strokeWidth="1.15" strokeLinecap="round" opacity="0.24" />
              <path d="M 316,184 Q 302,226 254,232 L 176,232" stroke="#3E92CA" strokeWidth="0.95" strokeDasharray="3 4" opacity="0.22" />

              {/* Untere Zahnreihe */}
              <g stroke="#1C334D" strokeWidth="1.15" opacity="0.28" fill="rgba(255,255,255,0.72)">
                <path d="M 142,210 L 140,197 Q 144,195 147,197 L 148,210 Z" />
                <path d="M 150,210 L 150,197 L 154,193 L 158,197 L 159,210 Z" />
                <path d="M 161,210 L 161,197 Q 166,195 170,197 L 171,210 Z" />
                <path d="M 173,210 L 173,197 Q 178,195 182,197 L 182,210 Z" />
                <path d="M 184,210 L 184,197 Q 188,195 192,198 Q 196,195 200,197 L 200,210 Z" />
                <path d="M 202,210 L 202,197 Q 206,195 210,198 Q 214,195 218,197 L 218,210 Z" />
              </g>

              {/* Zungenrücken & kephalometrische Messpunkte */}
              <path d="M 152,193 C 184,187 224,188 244,204 C 254,214 254,228 248,242" stroke="#249CE3" strokeWidth="1.1" strokeDasharray="3 4" strokeLinecap="round" opacity="0.25" />
              <circle cx="328" cy="142" r="3" fill="#249CE3" opacity="0.28" />
              <circle cx="144" cy="252" r="2.8" fill="#2B4C6F" opacity="0.26" />
              <circle cx="142" cy="158" r="2.6" fill="#2B4C6F" opacity="0.24" />
              <circle cx="274" cy="212" r="3.2" fill="#249CE3" opacity="0.28" />
            </g>
          </svg>
        </div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12"
        >
          <div className="max-w-2xl">
            <span className="editorial-eyebrow mb-2">
              Einblicke &amp; Atmosphäre
            </span>
            <span className="oa-accent-rule oa-accent-rule--ink mb-4" aria-hidden="true" />
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#181716] tracking-tight leading-[1.1]">
              Einblicke in Kurse &amp; Praxisalltag
            </h2>
            <p className="mt-3 text-base sm:text-lg text-slate-600 leading-relaxed">
              Kollegialer Austausch, Hands-on Befunderhebung und Eindrücke aus unseren Fortbildungen sowie den regionalen Open Airway Partnerpraxen.
            </p>
            <div className="mt-6">
              <Link to="/kurse/" className="btn-secondary-tactile text-xs sm:text-sm py-3 px-5 inline-flex bg-white">
                <span>Alle Kurse &amp; Termine</span>
                <ArrowRight className="w-4 h-4 text-[#2B4C6F]" />
              </Link>
            </div>
          </div>
        </motion.div>

        {/* Nahtloser Marquee-Bilderstrom ohne Text-Überlagerungen auf den Fotos */}
        <div className="relative z-10 w-full overflow-hidden py-2">
          <div className="animate-marquee-left gap-6 px-3">
            {[...eventGallery, ...eventGallery].map((item, idx) => (
              <div
                key={idx}
                className="w-[310px] sm:w-[390px] flex-shrink-0 bg-white rounded-3xl border border-slate-200/80 overflow-hidden shadow-subtle"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100">
                  <img
                    src={item.img}
                    alt={item.title}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="px-5 py-4">
                  <div className="font-display font-bold text-[#181716] text-[15px] leading-snug">
                    {item.title}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 3. DAS AIRWAY-KONZEPT (EXAKTER CLAUDE-VORLAGEN-AUFBAU)              */}
      {/* =================================================================== */}
      <div className="oa-concept-wrap">
        {/* ============ INTRO ============ */}
        <section className="oa-sec oa-hero" style={{ padding: '128px 48px 0', color: '#ffffff' }}>
          <div style={{ maxWidth: '1160px', margin: '0 auto' }}>
            <div
              className="oa-split"
              style={{
                display: 'grid',
                gridTemplateColumns: 'minmax(0, 6.5fr) minmax(0, 5fr)',
                gap: '56px',
                alignItems: 'center',
                paddingBottom: '76px',
              }}
            >
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-80px' }}
                variants={fadeUp}
                style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}
              >
                <span
                  style={{
                    fontSize: '13px',
                    fontWeight: 600,
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    color: '#9cc2e0',
                  }}
                >
                  Das Airway-Konzept
                </span>
                <span className="oa-accent-rule" aria-hidden="true" />
                <h2
                  className="oa-h1 font-display"
                  style={{
                    margin: 0,
                    fontSize: '64px',
                    lineHeight: 1.03,
                    fontWeight: 700,
                    letterSpacing: '-0.035em',
                    color: '#ffffff',
                  }}
                >
                  Zahnmedizin hört nicht an den Zahnreihen auf.
                </h2>
                <p style={{ margin: 0, fontSize: '18px', lineHeight: 1.65, color: '#c3d1e1', maxWidth: '520px' }}>
                  Kieferwachstum, Zungenposition, freie Atemwege und gesunder Schlaf gehören zusammen. Hier erfahren Sie in drei Schritten, warum das für Ihre Praxis entscheidend ist.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 24, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.7, ease }}
                className="group relative rounded-2xl overflow-hidden border border-white/15 bg-[#071526] shadow-[0_24px_60px_-15px_rgba(0,0,0,0.55)] transition-all duration-500 hover:border-[#FCDC34]/50 hover:-translate-y-1"
              >
                <img
                  src={ASSETS.curriculumNasal}
                  alt="Anatomische Darstellung von Nasenhaupthöhle, Gaumen, Zunge und Rachenraum"
                  className="w-full h-auto block aspect-[794/540] object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]"
                  loading="lazy"
                />
                <div
                  className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ring-1 ring-inset ring-[#FCDC34]/25 rounded-2xl"
                  aria-hidden="true"
                />
              </motion.div>
            </div>

            <nav
              aria-label="Schritte"
              className="oa-steps"
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                borderTop: '1px solid rgba(255,255,255,0.35)',
              }}
            >
              <a
                href="#oa-problem"
                className="oa-step"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '16px',
                  padding: '24px 24px 28px 0',
                  textDecoration: 'none',
                  color: '#ffffff',
                  minHeight: '44px',
                }}
              >
                <span className="oa-step-t font-display" style={{ fontSize: '17px', fontWeight: 700 }}>
                  Das Problem
                </span>
                <svg
                  className="oa-step-a"
                  aria-hidden="true"
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#9cc2e0"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ transition: 'transform .2s', flexShrink: 0 }}
                >
                  <path d="M12 5v14M6 13l6 6 6-6" />
                </svg>
              </a>
              <a
                href="#oa-zusammenhang"
                className="oa-step oa-step-mid"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '16px',
                  padding: '24px 24px 28px',
                  borderLeft: '1px solid rgba(255,255,255,0.18)',
                  textDecoration: 'none',
                  color: '#ffffff',
                  minHeight: '44px',
                }}
              >
                <span className="oa-step-t font-display" style={{ fontSize: '17px', fontWeight: 700 }}>
                  Der Zusammenhang
                </span>
                <svg
                  className="oa-step-a"
                  aria-hidden="true"
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#9cc2e0"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ transition: 'transform .2s', flexShrink: 0 }}
                >
                  <path d="M12 5v14M6 13l6 6 6-6" />
                </svg>
              </a>
              <a
                href="#oa-loesung"
                className="oa-step oa-step-mid"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '16px',
                  padding: '24px 24px 28px',
                  borderLeft: '1px solid rgba(255,255,255,0.18)',
                  textDecoration: 'none',
                  color: '#ffffff',
                  minHeight: '44px',
                }}
              >
                <span className="oa-step-t font-display" style={{ fontSize: '17px', fontWeight: 700 }}>
                  Unsere Lösung
                </span>
                <svg
                  className="oa-step-a"
                  aria-hidden="true"
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#9cc2e0"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ transition: 'transform .2s', flexShrink: 0 }}
                >
                  <path d="M12 5v14M6 13l6 6 6-6" />
                </svg>
              </a>
            </nav>
          </div>
        </section>

        {/* ============ 01 PROBLEM ============ */}
        <section id="oa-problem" className="oa-sec oa-pat-r scroll-mt-24 overflow-x-clip" style={{ padding: '128px 48px' }}>
          <div
            className="oa-split"
            style={{
              maxWidth: '1160px',
              margin: '0 auto',
              display: 'grid',
              gridTemplateColumns: 'minmax(0, 5fr) minmax(0, 6fr)',
              gap: '96px',
              alignItems: 'start',
            }}
          >
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-80px' }}
              variants={fadeUp}
              className="lg:sticky lg:top-32"
              style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}
            >
              <span
                style={{
                  fontSize: '13px',
                  fontWeight: 600,
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  color: '#3d6e96',
                }}
              >
                Das Problem
              </span>
              <span className="oa-accent-rule oa-accent-rule--ink" aria-hidden="true" />
              <h3
                className="oa-h3 font-display"
                style={{
                  margin: 0,
                  fontSize: '44px',
                  lineHeight: 1.08,
                  fontWeight: 700,
                  letterSpacing: '-0.03em',
                  color: '#13294b',
                }}
              >
                Die Zahnstellung ist oft nur das Symptom.
              </h3>
              <p style={{ margin: 0, fontSize: '18px', lineHeight: 1.7, color: '#3e4f65' }}>
                Behandelt wird meist, was man sieht: Engstand, Kreuzbiss, Okklusion. Die Ursache liegt häufig tiefer – in der Atmung. Wer sie nicht mitdenkt, korrigiert Zähne und übersieht den Menschen dahinter.
              </p>
            </motion.div>

            <div style={{ display: 'flex', flexDirection: 'column', paddingTop: '12px' }}>
              <span
                style={{
                  fontSize: '13px',
                  fontWeight: 600,
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  color: '#5a6b80',
                  paddingBottom: '20px',
                  borderBottom: '1px solid #13294b',
                }}
              >
                Kennen Sie das aus Ihrer Praxis?
              </span>

              {[
                ['Engstand & schmaler Oberkiefer', 'Zu wenig Platz – nicht nur für die Zähne, auch für die Zunge.'],
                ['Offener Mund, Mundatmung', 'Oft schon bei Kleinkindern deutlich sichtbar.'],
                ['Schnarchen & unruhiger Schlaf', 'Bis hin zur obstruktiven Schlafapnoe.'],
                ['Müdigkeit & wenig Konzentration', 'Folgen, die weit über den Mund hinausreichen.'],
              ].map(([title, desc], idx) => (
                <motion.div
                  key={title}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.55, delay: idx * 0.06, ease }}
                  variants={{
                    hidden: { opacity: 0, y: 18 },
                    visible: { opacity: 1, y: 0 },
                  }}
                  className="oa-symptom-item cursor-default"
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '48px minmax(0, 1fr)',
                    gap: '16px',
                    padding: '34px 0',
                    borderBottom: '1px solid #e2e6ec',
                  }}
                >
                  <span className="oa-symptom-arrow" aria-hidden="true" style={{ display: 'flex', paddingTop: '4px' }}>
                    <svg
                      width="28"
                      height="20"
                      viewBox="0 0 28 20"
                      fill="none"
                      stroke="#3d6e96"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M2 10h23M18 3l7 7-7 7" />
                    </svg>
                  </span>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    <span className="font-display oa-symptom-title" style={{ fontSize: '21px', fontWeight: 700, letterSpacing: '-0.01em', color: '#13294b' }}>
                      {title}
                    </span>
                    <span style={{ fontSize: '16px', lineHeight: 1.55, color: '#5a6b80' }}>
                      {desc}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ============ 02 ZUSAMMENHANG ============ */}
        <section
          id="oa-zusammenhang"
          className="oa-sec scroll-mt-24 relative overflow-hidden"
          style={{ padding: '128px 48px 120px', background: '#13294b', color: '#ffffff' }}
        >
          {/* Leicht sichtbares, feststehendes zweites Hintergrundbild */}
          <div className="absolute inset-0 pointer-events-none select-none z-0 overflow-hidden" aria-hidden="true">
            <div
              className="absolute inset-0 bg-cover bg-center lg:bg-fixed saturate-[0.75] opacity-[0.20]"
              style={{ backgroundImage: `url(${ASSETS.eventHandson})` }}
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(135deg, rgba(19,41,75,0.72) 0%, rgba(19,41,75,0.42) 52%, rgba(14,30,56,0.78) 100%)',
              }}
            />
          </div>

          <div style={{ maxWidth: '1160px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '88px', position: 'relative', zIndex: 10 }}>
            <div
              className="oa-split"
              style={{
                display: 'grid',
                gridTemplateColumns: 'minmax(0, 5fr) minmax(0, 6fr)',
                gap: '96px',
                alignItems: 'end',
              }}
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
                <span
                  style={{
                    fontSize: '13px',
                    fontWeight: 600,
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    color: '#9cc2e0',
                  }}
                >
                  Der Zusammenhang
                </span>
                <h3
                  className="oa-h3 font-display"
                  style={{
                    margin: 0,
                    fontSize: '44px',
                    lineHeight: 1.08,
                    fontWeight: 700,
                    letterSpacing: '-0.03em',
                    color: '#ffffff',
                  }}
                >
                  Eine Kettenreaktion, die im Kiefer beginnt.
                </h3>
              </div>
              <p style={{ margin: 0, fontSize: '18px', lineHeight: 1.7, color: '#b9c7d8' }}>
                Kiefer, Zunge, Atemweg und Schlaf beeinflussen sich gegenseitig. Je früher man das erkennt, desto mehr lässt sich noch steuern – vor allem im Wachstum.
              </p>
            </div>

            <div style={{ position: 'relative' }}>
              <div
                className="oa-line"
                aria-hidden="true"
                style={{ position: 'absolute', left: 0, right: 0, top: '7px', height: '1px', background: '#4a6385' }}
              />
              <ol
                className="oa-chain"
                style={{
                  listStyle: 'none',
                  margin: 0,
                  padding: 0,
                  display: 'grid',
                  gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
                  gap: '40px',
                  position: 'relative',
                }}
              >
                {[
                  { word: 'Kiefer', desc: 'Der Oberkiefer entwickelt sich zu schmal.', active: false },
                  { word: 'Zunge', desc: 'Sie findet keinen Platz am Gaumen und liegt zu tief.', active: false },
                  { word: 'Atemweg', desc: 'Er wird enger, die Nasenatmung leidet.', active: false },
                  { word: 'Schlaf', desc: 'Erholung, Energie und Wachstum leiden mit.', active: true },
                ].map((node) => (
                  <li key={node.word} className="oa-chain-item cursor-default" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    <span
                      className="oa-chain-dot"
                      aria-hidden="true"
                      style={{
                        width: '15px',
                        height: '15px',
                        borderRadius: '999px',
                        background: node.active ? '#ffffff' : '#13294b',
                        border: node.active ? 'none' : '1px solid #b9c7d8',
                        boxSizing: 'border-box',
                      }}
                    />
                    <span
                      className="font-display oa-chain-word"
                      style={{ fontSize: '40px', lineHeight: 1, fontWeight: 700, letterSpacing: '-0.02em', color: '#ffffff' }}
                    >
                      {node.word}
                    </span>
                    <span
                      className="oa-chain-desc"
                      style={{
                        fontSize: '16px',
                        lineHeight: 1.6,
                        color: node.active ? '#ffffff' : '#b9c7d8',
                      }}
                    >
                      {node.desc}
                    </span>
                  </li>
                ))}
              </ol>
            </div>

            <p
              className="font-display"
              style={{
                margin: 0,
                paddingTop: '56px',
                borderTop: '1px solid #2c4568',
                fontSize: '34px',
                fontWeight: 500,
                letterSpacing: '-0.02em',
                lineHeight: 1.3,
                color: '#ffffff',
                maxWidth: '820px',
              }}
            >
              „Once you see it, you cannot unsee it.“
            </p>
          </div>
        </section>

        {/* ============ 03 LÖSUNG ============ */}
        <section id="oa-loesung" className="oa-sec oa-pat-l scroll-mt-24" style={{ padding: '128px 48px 112px' }}>
          <div style={{ maxWidth: '1160px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '72px' }}>
            <div
              className="oa-split"
              style={{
                display: 'grid',
                gridTemplateColumns: 'minmax(0, 5fr) minmax(0, 6fr)',
                gap: '96px',
                alignItems: 'end',
              }}
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
                <span
                  style={{
                    fontSize: '13px',
                    fontWeight: 600,
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    color: '#3d6e96',
                  }}
                >
                  Unsere Lösung
                </span>
                <h3
                  className="oa-h3 font-display"
                  style={{
                    margin: 0,
                    fontSize: '44px',
                    lineHeight: 1.08,
                    fontWeight: 700,
                    letterSpacing: '-0.03em',
                    color: '#13294b',
                  }}
                >
                  Vom mechanischen Blick zum Airway-Konzept.
                </h3>
              </div>
              <p style={{ margin: 0, fontSize: '18px', lineHeight: 1.7, color: '#3e4f65' }}>
                Unsere Kurse verbinden Zahnmedizin, Kieferorthopädie, HNO und Atemphysiologie. Das verändert Ihre Arbeit in vier Bereichen:
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <div
                className="oa-head oa-row"
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'minmax(0, 3fr) minmax(0, 4fr) minmax(0, 5fr)',
                  gap: '40px',
                  paddingBottom: '16px',
                  borderBottom: '1px solid #13294b',
                }}
              >
                <span />
                <span style={{ fontSize: '13px', fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#8592a3' }}>
                  Bisher
                </span>
                <span style={{ fontSize: '13px', fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#13294b' }}>
                  Mit Open Airway
                </span>
              </div>

              {[
                ['Diagnostik', 'Fokus auf Zahnstellung & Okklusion', 'DVT-Atemwegsvolumen, Zungenfunktion & Schlaf-Screening'],
                ['Kinder & Jugend', 'Abwarten, bis das Kieferwachstum abgeschlossen ist', 'Früherkennung ab 4 Jahren & gezielte Wachstumsförderung'],
                ['Erwachsene', 'Isolierte Schienen- oder Alignerplanung', 'Funktionelle Aligner- & Prothetik-Planung mit Zungenraum'],
                ['Wissen', 'Einzelne Wochenend-Skripte', 'Dauerhafter Campus mit Video-Replays & SOP-Vorlagen'],
              ].map(([label, oldWay, newWay]) => (
                <div
                  key={label}
                  className="oa-row oa-solution-item cursor-default"
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'minmax(0, 3fr) minmax(0, 4fr) minmax(0, 5fr)',
                    gap: '40px',
                    padding: '32px 0',
                    borderBottom: '1px solid #e2e6ec',
                    alignItems: 'baseline',
                  }}
                >
                  <span className="oa-sol-label" style={{ fontSize: '15px', fontWeight: 700, letterSpacing: '0.02em', color: '#13294b' }}>
                    {label}
                  </span>
                  <span className="oa-sol-old" style={{ fontSize: '17px', lineHeight: 1.5, color: '#8592a3' }}>
                    {oldWay}
                  </span>
                  <span className="font-display oa-sol-new" style={{ fontSize: '22px', lineHeight: 1.35, fontWeight: 700, letterSpacing: '-0.01em', color: '#13294b' }}>
                    {newWay}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

      </div>

      {/* =================================================================== */}
      {/* 4. DIE NÄCHSTEN TERMINE (DEZENTES HINTERGRUND-DESIGN + GELB-AKZENTE)*/}
      {/* =================================================================== */}
      <section id="kurse" className="relative scroll-mt-24 bg-[#FBF9F5] py-24 sm:py-32 border-t border-slate-200/70 overflow-hidden">
        {/* Dezentes Architektur- & Kalender-Wellen-Design im Hintergrund */}
        <div className="absolute inset-0 pointer-events-none select-none z-0 overflow-hidden" aria-hidden="true">
          <svg
            viewBox="0 0 1440 640"
            preserveAspectRatio="xMidYMid slice"
            className="w-full h-full"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <radialGradient id="sec4WarmGlow" cx="14%" cy="30%" r="42%">
                <stop offset="0%" stopColor="#FFF8DB" stopOpacity="0.88" />
                <stop offset="60%" stopColor="#FDF1BF" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#FBF9F5" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="sec4FlowAccent" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#E9C200" stopOpacity="0.06" />
                <stop offset="40%" stopColor="#E9C200" stopOpacity="0.24" />
                <stop offset="78%" stopColor="#3E92CA" stopOpacity="0.16" />
                <stop offset="100%" stopColor="#2B4C6F" stopOpacity="0.04" />
              </linearGradient>
            </defs>

            <rect width="1440" height="640" fill="url(#sec4WarmGlow)" />

            {/* Feine fließende Horizontlinien mit Gelb-Blau-Übergang */}
            <path d="M -80,140 C 260,88 610,192 980,118 C 1180,78 1340,124 1520,98" stroke="url(#sec4FlowAccent)" strokeWidth="1.25" />
            <path d="M -80,188 C 290,138 640,234 1005,164 C 1195,128 1345,170 1520,144" stroke="url(#sec4FlowAccent)" strokeWidth="1.05" strokeDasharray="5 7" opacity="0.8" />
            <path d="M -80,500 C 310,442 660,552 1030,478 C 1220,440 1365,488 1520,462" stroke="url(#sec4FlowAccent)" strokeWidth="1.15" opacity="0.72" />

            {/* Subtile Polar-Ringe unten links unter dem CTA */}
            <g transform="translate(185, 515)">
              <circle r="118" stroke="#E9C200" strokeWidth="0.9" strokeDasharray="4 7" opacity="0.22" />
              <circle r="192" stroke="#2B4C6F" strokeWidth="0.75" opacity="0.09" />
              <circle r="270" stroke="#E9C200" strokeWidth="0.75" strokeDasharray="2 7" opacity="0.14" />
            </g>

            {/* Feine Referenzkreuze */}
            <g stroke="#2B4C6F" strokeWidth="1" opacity="0.14">
              <path d="M 1340,84 v10 M 1335,89 h10" />
              <path d="M 110,82 v10 M 105,87 h10" />
            </g>
          </svg>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16"
          >
            <div className="lg:col-span-4 space-y-3">
              <span className="editorial-eyebrow">Fortbildungen 2026 / 2027</span>
              <span className="oa-accent-rule oa-accent-rule--ink" aria-hidden="true" />
              <h2 className="pt-3 font-display text-3xl sm:text-4xl lg:text-[44px] font-bold text-[#181716] tracking-tight leading-[1.1]">
                Die nächsten <span className="oa-marker">Termine</span>
              </h2>
              <p className="pt-3 text-base sm:text-lg text-slate-600 leading-relaxed max-w-sm">
                Jede Fortbildung ist einzeln buchbar. Inhalte, Referenten und Anmeldung finden Sie gesammelt auf einer
                Seite.
              </p>
              <div className="pt-6">
                <Link
                  to="/kurse/"
                  className="group inline-flex items-center gap-2.5 rounded-xl bg-[#13253F] hover:bg-[#0B1A30] text-white font-bold text-[15px] px-6 py-3.5 shadow-subtle transition-colors duration-200"
                >
                  <span>Alle Kurse &amp; Anmeldung</span>
                  <ArrowRight className="w-4 h-4 text-airway-sun transition-transform duration-200 group-hover:translate-x-0.5" strokeWidth={2} />
                </Link>
              </div>
            </div>

            <ul className="lg:col-span-8 border-t-2 border-[#13253F] bg-white/65 backdrop-blur-[2px] rounded-b-2xl">
              {upcomingCourses.map((course) => {
                const { main, extra } = formatCourseDates(course.dates);
                const badgeText = course.id.includes('kfo') ? 'KFO Aligner' : course.moduleNumber;
                return (
                  <li key={course.id} className="border-b border-slate-200/90 last:border-b-0">
                    <Link
                      to={`/kurse/#${course.id}`}
                      className="oa-hero-course group grid grid-cols-1 sm:grid-cols-[215px_minmax(0,1fr)_20px] gap-2 sm:gap-6 items-baseline py-6 sm:py-7 px-3 sm:px-5 transition-all hover:bg-white hover:shadow-[inset_3px_0_0_#FCDC34]"
                    >
                      <span className="space-y-1.5">
                        <span className="inline-block text-[10px] font-extrabold uppercase tracking-[0.14em] px-2.5 py-0.5 rounded-md bg-airway-sunSoft text-airway-sunInk border border-airway-sun/60">
                          {badgeText}
                        </span>
                        <span className="block font-display text-base sm:text-[17px] font-bold text-[#13253F]">{main}</span>
                        {extra && <span className="block text-xs text-slate-500">{extra}</span>}
                      </span>
                      <span className="min-w-0">
                        <span className="block font-display text-[17px] sm:text-lg font-medium text-[#181716] leading-snug group-hover:text-[#13253F]">
                          {course.title}
                        </span>
                        <span className="block text-sm text-slate-500 mt-1.5">
                          {course.location}
                          {course.venueName && course.venueName !== course.location ? ` · ${course.venueName}` : ''}
                        </span>
                      </span>
                      <ArrowRight
                        className="oa-go hidden sm:block w-4 h-4 text-[#2B4C6F] group-hover:text-[#13253F] self-center transition-transform duration-200"
                        strokeWidth={1.75}
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 5. TEILNEHMER-STIMMEN & ARZT-HINTERGRUND (HALB HINTER DER KACHEL)  */}
      {/* =================================================================== */}
      <section className="relative py-24 sm:py-32 bg-[#F2F6FA] border-b border-slate-200/80 overflow-hidden">
        {/* Topographie- & Arzt-Hintergrunddesign analog Section 2 (Arzt halb hinter rechter Kachel) */}
        <div
          className="absolute inset-0 pointer-events-none select-none z-0 overflow-hidden"
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 1440 880"
            preserveAspectRatio="xMidYMid slice"
            className="w-full h-full"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <linearGradient id="sec5FlowWide" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#64B2E4" stopOpacity="0.02" />
                <stop offset="42%" stopColor="#3E92CA" stopOpacity="0.10" />
                <stop offset="76%" stopColor="#2B4C6F" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#2B4C6F" stopOpacity="0.04" />
              </linearGradient>
              <linearGradient id="docCoatGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#1C334D" stopOpacity="0.25" />
                <stop offset="68%" stopColor="#1C334D" stopOpacity="0.20" />
                <stop offset="100%" stopColor="#1C334D" stopOpacity="0.02" />
              </linearGradient>
              <linearGradient id="docLumenGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#64B2E4" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#3E92CA" stopOpacity="0.08" />
              </linearGradient>
              <radialGradient id="sec5GlowHub" cx="76%" cy="28%" r="36%">
                <stop offset="0%" stopColor="#E1EFFA" stopOpacity="0.9" />
                <stop offset="65%" stopColor="#EAF3FA" stopOpacity="0.38" />
                <stop offset="100%" stopColor="#F2F6FA" stopOpacity="0" />
              </radialGradient>
            </defs>

            <rect width="1440" height="880" fill="url(#sec5GlowHub)" />

            {/* Durchgehende Topographie- & Airflow-Wellen */}
            <path d="M -80,92 C 250,152 620,72 965,158 C 1155,204 1320,158 1520,184" stroke="url(#sec5FlowWide)" strokeWidth="1.2" />
            <path d="M -80,136 C 285,204 640,108 980,182 C 1175,222 1335,182 1520,208" stroke="url(#sec5FlowWide)" strokeWidth="1.05" opacity="0.85" />
            <path d="M -80,186 C 320,250 650,154 995,204 C 1195,234 1345,212 1520,238" stroke="url(#sec5FlowWide)" strokeWidth="1.15" />
            <path d="M -80,242 C 345,292 655,208 1005,232 C 1210,246 1355,254 1520,274" stroke="url(#sec5FlowWide)" strokeWidth="0.95" strokeDasharray="4 6" opacity="0.7" />
            <path
              d="M -80,136 C 285,204 640,108 980,182 C 1175,222 1335,182 1520,208"
              stroke="#249CE3"
              strokeWidth="1.6"
              strokeLinecap="round"
              opacity="0.26"
              className="hero-airway-pulse"
            />
            <path
              d="M -80,186 C 320,250 650,154 995,204 C 1195,234 1345,212 1520,238"
              stroke="#64B2E4"
              strokeWidth="1.4"
              strokeLinecap="round"
              opacity="0.28"
              className="hero-airway-pulse-slow"
            />

            {/* Diagnostische Polar-Kreise um beide Ärzte herum */}
            <g transform="translate(1075, 245)">
              <circle r="136" stroke="#2B4C6F" strokeWidth="0.85" strokeDasharray="3 6" opacity="0.12" />
              <circle r="218" stroke="#3E92CA" strokeWidth="0.85" strokeDasharray="5 8" opacity="0.10" />
              <circle r="306" stroke="#2B4C6F" strokeWidth="0.75" opacity="0.07" />
              <circle r="395" stroke="#3E92CA" strokeWidth="0.75" strokeDasharray="2 7" opacity="0.06" />
              <line x1="-290" y1="0" x2="290" y2="0" stroke="#2B4C6F" strokeWidth="0.65" strokeDasharray="4 6" opacity="0.08" />
              <line x1="0" y1="-210" x2="0" y2="250" stroke="#2B4C6F" strokeWidth="0.65" strokeDasharray="4 6" opacity="0.08" />
            </g>

            {/* Feine medizinische Messkreuze */}
            <g stroke="#2B4C6F" strokeWidth="1" opacity="0.16">
              <path d="M 122,64 v10 M 117,69 h10" />
              <path d="M 1356,78 v10 M 1351,83 h10" />
              <path d="M 748,328 v8 M 744,332 h8" />
            </g>

            {/* Präzisions-Linienzeichnung: Arzt im Kittel & Stethoskop (rechts oben -> halb hinter Card 3) */}
            <g transform="translate(1018, 42)">
              {/* Softe Flächenfüllung für Kittel & Schulterbereich */}
              <path
                d="M 136,192 C 94,198 44,222 26,266 C 14,296 12,380 14,500 L 352,500 C 354,378 348,294 334,262 C 316,222 268,198 228,190 C 206,200 158,202 136,192 Z"
                fill="rgba(255,255,255,0.62)"
              />

              {/* Klassische Kopf- & Haar-Silhouette nach links blickend */}
              <path
                d="M 178,24 C 216,24 242,46 244,82 C 245,98 240,114 231,126 C 224,135 215,154 220,174"
                stroke="url(#docCoatGrad)"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              {/* Saubere Stirn-, Nasen-, Lippen-, Kinnlinie */}
              <path
                d="M 178,24 C 142,24 121,44 117,74 C 116,80 116,86 112,92 C 107,100 100,110 99,116 C 98,121 106,123 113,124 C 110,129 109,134 113,138 C 111,144 111,150 116,154 C 122,160 136,162 154,158 C 176,153 196,142 206,126"
                fill="rgba(255,255,255,0.48)"
                stroke="url(#docCoatGrad)"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Haarkontur & Ohr */}
              <path
                d="M 118,66 C 134,46 168,38 202,48 C 222,55 232,74 228,98"
                stroke="#1C334D"
                strokeWidth="1.15"
                strokeLinecap="round"
                opacity="0.24"
              />
              <path
                d="M 208,96 C 218,92 224,100 220,114 C 217,121 211,124 206,120"
                stroke="#1C334D"
                strokeWidth="1.15"
                strokeLinecap="round"
                opacity="0.24"
              />
              {/* Dezente Brillen-/Lupenlinie */}
              <path
                d="M 112,94 H 140 C 143,94 144,102 138,104 H 116"
                stroke="#2B4C6F"
                strokeWidth="1.35"
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity="0.38"
              />
              <path
                d="M 143,96 L 206,96"
                stroke="#2B4C6F"
                strokeWidth="1.2"
                strokeLinecap="round"
                opacity="0.32"
              />

              {/* Vorderer Halsansatz */}
              <path
                d="M 140,160 C 141,173 139,184 136,192"
                stroke="url(#docCoatGrad)"
                strokeWidth="1.45"
                strokeLinecap="round"
              />

              {/* Schulterkonturen & Arztkittel */}
              <path
                d="M 136,192 C 94,198 44,222 26,266 C 14,296 12,380 14,500"
                stroke="url(#docCoatGrad)"
                strokeWidth="1.65"
                strokeLinecap="round"
              />
              <path
                d="M 228,190 C 270,198 316,222 334,264 C 346,296 350,382 348,500"
                stroke="url(#docCoatGrad)"
                strokeWidth="1.65"
                strokeLinecap="round"
              />

              {/* Revers / Stehkragen & Kittel-Falten */}
              <path
                d="M 136,192 L 118,240 L 140,252 L 126,274 L 172,366 L 172,500"
                stroke="url(#docCoatGrad)"
                strokeWidth="1.35"
                strokeLinejoin="round"
              />
              <path
                d="M 228,190 L 244,238 L 222,250 L 236,272 L 184,366"
                stroke="url(#docCoatGrad)"
                strokeWidth="1.35"
                strokeLinejoin="round"
              />
              <path
                d="M 144,194 L 178,302 L 220,192 M 152,222 L 178,254 L 208,218"
                stroke="#2B4C6F"
                strokeWidth="1.1"
                opacity="0.22"
              />

              {/* Stethoskop (verläuft um den Nacken und hängt hinten hinter Kachel 3) */}
              <path
                d="M 138,190 C 124,232 126,282 150,312 C 168,334 200,334 218,312 C 240,282 240,230 226,190"
                stroke="#249CE3"
                strokeWidth="2.4"
                strokeLinecap="round"
                opacity="0.34"
              />
              <path
                d="M 186,330 C 196,356 212,368 228,390"
                stroke="#249CE3"
                strokeWidth="2.1"
                strokeLinecap="round"
                opacity="0.34"
              />
              <circle cx="234" cy="402" r="14" fill="rgba(255,255,255,0.86)" stroke="#249CE3" strokeWidth="2.1" opacity="0.44" />
              <circle cx="234" cy="402" r="5.5" fill="#249CE3" opacity="0.34" />

              {/* Brusttasche */}
              <path
                d="M 232,306 H 278 V 352 H 232 Z"
                stroke="#1C334D"
                strokeWidth="1.15"
                opacity="0.18"
              />
              <path d="M 248,292 V 316 M 256,296 V 316" stroke="#3E92CA" strokeWidth="1.3" strokeLinecap="round" opacity="0.28" />

              {/* Referenzpunkte */}
              <circle cx="112" cy="96" r="2.6" fill="#249CE3" opacity="0.30" />
              <circle cx="178" cy="254" r="2.8" fill="#2B4C6F" opacity="0.24" />
              <circle cx="234" cy="402" r="2.8" fill="#249CE3" opacity="0.34" />
            </g>

            {/* Etwas kleinere Ärztin direkt daneben im gleichen feinen Linienstil */}
            <g transform="translate(794, 98) scale(0.85)">
              {/* Weiche Kittel-Fläche für klare Überlappung vor dem Kollegen */}
              <path
                d="M 138,196 C 98,202 54,226 40,268 C 30,302 28,382 30,500 L 326,500 C 328,382 324,302 314,268 C 300,226 258,202 220,196 C 198,208 160,208 138,196 Z"
                fill="rgba(255,255,255,0.74)"
              />

              {/* Elegante Haar-Silhouette mit tiefem Knoten am Hinterkopf */}
              <path
                d="M 176,24 C 212,24 236,48 237,80 C 238,88 236,96 244,102 C 254,110 255,126 244,136 C 234,145 220,142 213,136 C 211,150 214,174 220,196"
                fill="rgba(255,255,255,0.45)"
                stroke="url(#docCoatGrad)"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Feines Gesichtsprofil nach links blickend */}
              <path
                d="M 176,24 C 142,24 123,44 120,72 C 119,80 116,87 108,101 C 102,110 101,115 107,117 C 112,118 116,121 114,126 C 112,130 113,134 117,137 C 115,143 117,150 124,155 C 134,160 152,158 174,151 C 194,144 206,134 214,118"
                fill="rgba(255,255,255,0.52)"
                stroke="url(#docCoatGrad)"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Haarwelle über Schläfe & dezentes Ohr */}
              <path
                d="M 122,64 C 138,48 168,42 198,54 C 216,62 225,80 223,104 C 222,116 216,126 210,129"
                stroke="#1C334D"
                strokeWidth="1.2"
                strokeLinecap="round"
                opacity="0.25"
              />
              <path
                d="M 142,42 C 172,34 204,42 224,66"
                stroke="#1C334D"
                strokeWidth="1.05"
                strokeLinecap="round"
                opacity="0.18"
              />
              <path
                d="M 207,98 C 216,95 220,102 217,114 C 214,120 209,122 205,119"
                stroke="#1C334D"
                strokeWidth="1.1"
                strokeLinecap="round"
                opacity="0.22"
              />

              {/* Halskontur */}
              <path
                d="M 142,158 C 143,173 141,186 138,196"
                stroke="url(#docCoatGrad)"
                strokeWidth="1.45"
                strokeLinecap="round"
              />

              {/* Schultern & taillierter Arztkittel */}
              <path
                d="M 138,196 C 98,202 54,226 40,268 C 30,302 28,382 30,500"
                stroke="url(#docCoatGrad)"
                strokeWidth="1.65"
                strokeLinecap="round"
              />
              <path
                d="M 220,196 C 258,202 300,226 314,268 C 324,302 328,382 326,500"
                stroke="url(#docCoatGrad)"
                strokeWidth="1.65"
                strokeLinecap="round"
              />

              {/* Tailliertes Revers & runder Blusenausschnitt */}
              <path
                d="M 138,196 L 122,240 L 142,250 L 130,270 L 174,358 L 174,500"
                stroke="url(#docCoatGrad)"
                strokeWidth="1.35"
                strokeLinejoin="round"
              />
              <path
                d="M 220,196 L 234,240 L 214,250 L 226,270 L 184,358"
                stroke="url(#docCoatGrad)"
                strokeWidth="1.35"
                strokeLinejoin="round"
              />
              <path
                d="M 146,198 L 179,288 L 212,198 M 156,204 C 169,226 189,226 202,204"
                stroke="#2B4C6F"
                strokeWidth="1.1"
                opacity="0.24"
              />

              {/* Stethoskop (im gleichen #249CE3 Akzent) */}
              <path
                d="M 144,194 C 132,232 134,274 156,300 C 172,318 196,318 210,298 C 228,272 230,232 218,194"
                stroke="#249CE3"
                strokeWidth="2.4"
                strokeLinecap="round"
                opacity="0.34"
              />
              <path
                d="M 184,314 C 192,338 202,354 214,376"
                stroke="#249CE3"
                strokeWidth="2.1"
                strokeLinecap="round"
                opacity="0.34"
              />
              <circle cx="219" cy="386" r="12" fill="rgba(255,255,255,0.88)" stroke="#249CE3" strokeWidth="2.1" opacity="0.44" />
              <circle cx="219" cy="386" r="5" fill="#249CE3" opacity="0.34" />

              {/* Brusttasche & Stiftlinie */}
              <path
                d="M 226,300 H 266 V 342 H 226 Z"
                stroke="#1C334D"
                strokeWidth="1.1"
                opacity="0.18"
              />
              <path d="M 240,288 V 310" stroke="#3E92CA" strokeWidth="1.25" strokeLinecap="round" opacity="0.28" />

              {/* Referenzpunkte */}
              <circle cx="112" cy="96" r="2.4" fill="#249CE3" opacity="0.30" />
              <circle cx="179" cy="244" r="2.6" fill="#2B4C6F" opacity="0.24" />
              <circle cx="219" cy="386" r="2.6" fill="#249CE3" opacity="0.34" />
            </g>
          </svg>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12 sm:mb-14 max-w-2xl">
            <span className="editorial-eyebrow mb-3">
              Praxiseindrücke &amp; Video-Slots · Alle 5 Kurse
            </span>
            <span className="oa-accent-rule oa-accent-rule--ink mb-4" aria-hidden="true" />
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#181716] tracking-tight leading-[1.1]">
              Stimmen &amp; Erfahrungen aus den Kursen
            </h2>
            <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
              Für jeden Kurs (Kurse 2–5 sowie KFO Aligner Curriculum) steht ein eigener Hochkant-Vorschau-Slot bereit — vorbereitet für dokumentierte Video-Interviews und Teilnehmerstimmen.
            </p>
          </div>

          {/* Desktop: Durchgängige horizontale Spur über alle 5 Hochkant-Video-Slots + Pfeile außen */}
          <div className="hidden lg:block relative">
            <button
              type="button"
              onClick={() => setTestimonialOffset((o) => Math.max(0, o - 1))}
              disabled={testimonialOffset === 0}
              aria-label="Vorherige Kurs-Stimme anzeigen"
              className="absolute -left-5 xl:-left-7 top-[44%] -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-white border border-slate-200 text-[#13253F] hover:border-airway-sunDeep hover:bg-airway-sunSoft disabled:opacity-35 disabled:pointer-events-none flex items-center justify-center transition-all shadow-[0_12px_30px_-8px_rgba(11,22,40,0.28)]"
            >
              <ChevronLeft className="w-5 h-5" strokeWidth={2.2} />
            </button>

            <button
              type="button"
              onClick={() =>
                setTestimonialOffset((o) =>
                  Math.min(Math.max(0, DOCTOR_TESTIMONIALS.length - 3), o + 1)
                )
              }
              disabled={testimonialOffset >= Math.max(0, DOCTOR_TESTIMONIALS.length - 3)}
              aria-label="Nächste Kurs-Stimme anzeigen"
              className="absolute -right-5 xl:-right-7 top-[44%] -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-[#13253F] hover:bg-[#1C334D] border border-white/15 text-white disabled:opacity-35 disabled:pointer-events-none flex items-center justify-center transition-all shadow-[0_12px_30px_-8px_rgba(11,22,40,0.45)]"
            >
              <ChevronRight className="w-5 h-5 text-airway-sun" strokeWidth={2.2} />
            </button>

            <div className="overflow-hidden -mx-3.5 py-2">
              <motion.div
                className="flex"
                style={{
                  width: `${(DOCTOR_TESTIMONIALS.length / 3) * 100}%`,
                  willChange: 'transform',
                }}
                animate={{
                  x: `-${testimonialOffset * (100 / DOCTOR_TESTIMONIALS.length)}%`,
                }}
                transition={{ duration: 0.55, ease }}
              >
                {DOCTOR_TESTIMONIALS.map((t) => (
                  <div
                    key={t.id}
                    style={{ width: `${100 / DOCTOR_TESTIMONIALS.length}%` }}
                    className="px-3.5 flex-shrink-0 flex"
                  >
                    <div className="oa-hover-card w-full bg-white/95 backdrop-blur-[2px] rounded-3xl border border-slate-200/90 border-b-[4px] border-b-slate-200 shadow-subtle flex flex-col justify-between overflow-hidden">
                      <div>
                        {t.isVideo && t.videoPreviewImg && (
                          <div className="bg-slate-100 border-b border-slate-200/80">
                            <div className="aspect-[4/5] w-full overflow-hidden">
                              <img
                                src={t.videoPreviewImg}
                                alt={t.courseAttended}
                                className="oa-hover-img w-full h-full object-cover object-top"
                              />
                            </div>
                            <button
                              type="button"
                              onClick={() => setActiveVideo(t)}
                              className="w-full px-5 py-3 bg-[#EBF5FC] hover:bg-airway-sunSoft text-[#13294B] text-xs font-extrabold flex items-center justify-between transition-colors"
                            >
                              <span className="inline-flex items-center gap-2">
                                <Play className="w-3.5 h-3.5 fill-current text-[#2B4C6F]" />
                                <span>Vorschau ansehen ({t.videoDuration})</span>
                              </span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        )}

                        <div className="p-6">
                          <div className="text-xs font-bold uppercase tracking-wider text-[#2B4C6F] mb-2.5">
                            {t.courseAttended}
                          </div>
                          <p className="text-sm text-slate-700 leading-relaxed">
                            {t.quote}
                          </p>
                        </div>
                      </div>

                      <div className="px-6 py-4 border-t border-slate-100 bg-[#FBF9F5]/60">
                        <div className="font-display font-extrabold text-sm text-[#181716]">{t.name}</div>
                        <div className="text-xs text-slate-500 mt-0.5">
                          {t.specialty} · {t.city}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </motion.div>
            </div>
          </div>

          {/* Mobile & Tablet: horizontal wischbar über alle 5 Hochkant-Kurse */}
          <div className="flex lg:hidden gap-5 overflow-x-auto pb-4 snap-x">
            {DOCTOR_TESTIMONIALS.map((t) => (
              <div
                key={t.id}
                className="w-[78vw] sm:w-[330px] flex-shrink-0 snap-start bg-white rounded-3xl border border-slate-200/90 border-b-[4px] border-b-slate-200 shadow-subtle flex flex-col justify-between overflow-hidden"
              >
                <div>
                  {t.isVideo && t.videoPreviewImg && (
                    <div className="bg-slate-100 border-b border-slate-200/80">
                      <div className="aspect-[4/5] w-full overflow-hidden">
                        <img
                          src={t.videoPreviewImg}
                          alt={t.courseAttended}
                          className="w-full h-full object-cover object-top"
                        />
                      </div>
                      <button
                        type="button"
                        onClick={() => setActiveVideo(t)}
                        className="w-full px-5 py-3 bg-[#EBF5FC] text-[#13294B] text-xs font-extrabold flex items-center justify-between"
                      >
                        <span className="inline-flex items-center gap-2">
                          <Play className="w-3.5 h-3.5 fill-current text-[#2B4C6F]" />
                          <span>Vorschau ansehen ({t.videoDuration})</span>
                        </span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}

                  <div className="p-6">
                    <div className="text-xs font-bold uppercase tracking-wider text-[#2B4C6F] mb-2.5">
                      {t.courseAttended}
                    </div>
                    <p className="text-sm text-slate-700 leading-relaxed">{t.quote}</p>
                  </div>
                </div>

                <div className="px-6 py-4 border-t border-slate-100 bg-[#FBF9F5]/60">
                  <div className="font-display font-extrabold text-sm text-[#181716]">{t.name}</div>
                  <div className="text-xs text-slate-500 mt-0.5">
                    {t.specialty} · {t.city}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 6. REFERENTEN & GESCHÄFTSFÜHRUNG (ARCHITEKTUR-HINTERGRUND)         */}
      {/* =================================================================== */}
      <section className="relative py-24 sm:py-32 bg-white overflow-hidden">
        {/* Architektur- & Gebäude-Linienzeichnung im Stil der Ärzte darüber */}
        <div
          className="absolute inset-0 pointer-events-none select-none z-0 overflow-hidden"
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 1440 720"
            preserveAspectRatio="xMidYMid slice"
            className="w-full h-full"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <linearGradient id="sec6FlowWide" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#64B2E4" stopOpacity="0.03" />
                <stop offset="38%" stopColor="#3E92CA" stopOpacity="0.16" />
                <stop offset="76%" stopColor="#2B4C6F" stopOpacity="0.20" />
                <stop offset="100%" stopColor="#2B4C6F" stopOpacity="0.04" />
              </linearGradient>
              <linearGradient id="bldgLineGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#1C334D" stopOpacity="0.25" />
                <stop offset="68%" stopColor="#1C334D" stopOpacity="0.18" />
                <stop offset="100%" stopColor="#1C334D" stopOpacity="0.02" />
              </linearGradient>
              <linearGradient id="bldgGlassWash" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#EAF3FA" stopOpacity="0.82" />
                <stop offset="75%" stopColor="#F2F6FA" stopOpacity="0.52" />
                <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
              </linearGradient>
              <radialGradient id="sec6GlowHub" cx="76%" cy="30%" r="38%">
                <stop offset="0%" stopColor="#E6F1FB" stopOpacity="0.82" />
                <stop offset="62%" stopColor="#F1F6FC" stopOpacity="0.34" />
                <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
              </radialGradient>
            </defs>

            <rect width="1440" height="720" fill="url(#sec6GlowHub)" />

            {/* Durchgehende Topographie- & Airflow-Linien */}
            <path d="M -80,96 C 260,152 630,66 965,148 C 1155,192 1320,148 1520,174" stroke="url(#sec6FlowWide)" strokeWidth="1.15" />
            <path d="M -80,144 C 295,204 650,104 985,176 C 1180,214 1335,176 1520,204" stroke="url(#sec6FlowWide)" strokeWidth="1.05" opacity="0.85" />
            <path d="M -80,198 C 325,254 670,158 1005,206 C 1200,234 1345,212 1520,236" stroke="url(#sec6FlowWide)" strokeWidth="1.05" strokeDasharray="4 6" opacity="0.65" />
            <path
              d="M -80,144 C 295,204 650,104 985,176 C 1180,214 1335,176 1520,204"
              stroke="#249CE3"
              strokeWidth="1.5"
              strokeLinecap="round"
              opacity="0.24"
              className="hero-airway-pulse"
            />

            {/* Architektonische Polar-Kreise & Maßlinien */}
            <g transform="translate(1082, 232)">
              <circle r="138" stroke="#2B4C6F" strokeWidth="0.8" strokeDasharray="3 6" opacity="0.11" />
              <circle r="228" stroke="#3E92CA" strokeWidth="0.8" strokeDasharray="5 8" opacity="0.09" />
              <circle r="318" stroke="#2B4C6F" strokeWidth="0.7" opacity="0.06" />
              <line x1="-290" y1="0" x2="290" y2="0" stroke="#2B4C6F" strokeWidth="0.65" strokeDasharray="4 6" opacity="0.08" />
              <line x1="0" y1="-190" x2="0" y2="230" stroke="#2B4C6F" strokeWidth="0.65" strokeDasharray="4 6" opacity="0.08" />
            </g>

            {/* Messkreuze */}
            <g stroke="#2B4C6F" strokeWidth="1" opacity="0.16">
              <path d="M 116,58 v10 M 111,63 h10" />
              <path d="M 1362,64 v10 M 1357,69 h10" />
              <path d="M 730,290 v8 M 726,294 h8" />
            </g>

            {/* Gebäude-Ensemble im feinen architektonischen Blueprint-/Linienstil (rechts, halb hinter den Kacheln) */}
            <g transform="translate(758, 32)">
              {/* Horizontale Basis-Maßlinie */}
              <line x1="-40" y1="448" x2="640" y2="448" stroke="#2B4C6F" strokeWidth="0.9" strokeDasharray="5 6" opacity="0.16" />

              {/* Gebäude 1 (Links): Moderner Praxis- & Seminar-Pavillon mit Auskragung */}
              <path
                d="M 18,468 L 18,246 L 136,216 L 194,232 L 194,468 Z"
                fill="url(#bldgGlassWash)"
                stroke="url(#bldgLineGrad)"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
              {/* Dachkante & Vordach */}
              <path d="M 10,248 L 136,214 L 202,232" stroke="#249CE3" strokeWidth="1.6" strokeLinecap="round" opacity="0.34" />
              <path d="M 28,284 H 184 M 28,318 H 184 M 28,352 H 184 M 28,386 H 184" stroke="#2B4C6F" strokeWidth="0.9" opacity="0.18" />
              <path d="M 56,240 V 454 M 96,228 V 454 M 136,218 V 454 M 166,226 V 454" stroke="#2B4C6F" strokeWidth="0.85" opacity="0.14" />

              {/* Gebäude 2 (Mitte): Zweigeschossiges Atrium-Glashaus / Konferenzhalle */}
              <path
                d="M 206,468 L 206,154 L 312,134 L 312,468 Z"
                fill="url(#bldgGlassWash)"
                stroke="url(#bldgLineGrad)"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
              <path d="M 206,178 H 312 M 206,214 H 312 M 206,250 H 312 M 206,286 H 312 M 206,322 H 312 M 206,358 H 312" stroke="#1C334D" strokeWidth="0.9" opacity="0.17" />
              <path d="M 232,150 V 456 M 259,145 V 456 M 286,140 V 456" stroke="#2B4C6F" strokeWidth="0.85" opacity="0.15" />

              {/* Skybridge / Glasbrücke zwischen Atrium & Zwillingsturm */}
              <path
                d="M 312,216 L 348,204 L 348,236 L 312,246 Z"
                fill="rgba(255,255,255,0.72)"
                stroke="#249CE3"
                strokeWidth="1.4"
                opacity="0.38"
              />

              {/* Gebäude 3 (Mitte-Rechts): Schlanker Twin-Glasturm A (inspiriert von München Highlight Towers) */}
              <path
                d="M 348,468 L 348,38 L 444,18 L 444,468 Z"
                fill="url(#bldgGlassWash)"
                stroke="url(#bldgLineGrad)"
                strokeWidth="1.65"
                strokeLinejoin="round"
              />
              {/* Vertikale Glasfassaden-Linien & Querverstrebung */}
              <path d="M 372,33 V 460 M 396,28 V 460 M 420,23 V 460" stroke="#2B4C6F" strokeWidth="0.9" opacity="0.17" />
              <path d="M 348,74 L 444,54 M 348,112 L 444,92 M 348,150 L 444,130 M 348,188 L 444,168 M 348,226 L 444,206 M 348,264 L 444,244 M 348,302 L 444,282 M 348,340 L 444,320 M 348,378 L 444,358" stroke="#1C334D" strokeWidth="0.85" opacity="0.15" />
              {/* Feine diagonale Glasfassaden-Betonung */}
              <path d="M 348,112 L 444,206 M 444,92 L 348,188" stroke="#3E92CA" strokeWidth="1" opacity="0.18" />

              {/* Skybridge zwischen den beiden Türmen */}
              <path
                d="M 444,184 L 472,184 L 472,216 L 444,216 Z"
                fill="rgba(255,255,255,0.76)"
                stroke="#249CE3"
                strokeWidth="1.4"
                opacity="0.38"
              />

              {/* Gebäude 4 (Rechts): Zweiter abgestufter Konferenz-Turm & Elb-Flügel */}
              <path
                d="M 472,468 L 472,82 L 552,98 L 552,468 Z"
                fill="url(#bldgGlassWash)"
                stroke="url(#bldgLineGrad)"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
              <path d="M 492,86 V 458 M 512,90 V 458 M 532,94 V 458" stroke="#2B4C6F" strokeWidth="0.9" opacity="0.16" />
              <path d="M 472,124 L 552,140 M 472,162 L 552,178 M 472,200 L 552,216 M 472,238 L 552,254 M 472,276 L 552,292 M 472,314 L 552,330 M 472,352 L 552,368" stroke="#1C334D" strokeWidth="0.85" opacity="0.14" />

              {/* Gebäude 5 (Ganz Rechts): Niedriger Campus- & Hafenflügel */}
              <path
                d="M 552,468 L 552,248 L 628,266 L 628,468 Z"
                fill="url(#bldgGlassWash)"
                stroke="url(#bldgLineGrad)"
                strokeWidth="1.45"
                strokeLinejoin="round"
              />
              <path d="M 572,253 V 454 M 594,258 V 454 M 612,262 V 454" stroke="#2B4C6F" strokeWidth="0.85" opacity="0.14" />
              <path d="M 552,292 L 628,310 M 552,330 L 628,348 M 552,368 L 628,386" stroke="#1C334D" strokeWidth="0.85" opacity="0.13" />

              {/* Feine Dach-Akzentlinien & Referenzpunkte */}
              <path d="M 344,39 L 448,17" stroke="#249CE3" strokeWidth="2.1" strokeLinecap="round" opacity="0.34" />
              <path d="M 470,81 L 556,99" stroke="#249CE3" strokeWidth="1.8" strokeLinecap="round" opacity="0.30" />
              <circle cx="444" cy="18" r="2.6" fill="#249CE3" opacity="0.36" />
              <circle cx="348" cy="38" r="2.4" fill="#2B4C6F" opacity="0.28" />
              <circle cx="136" cy="216" r="2.5" fill="#249CE3" opacity="0.32" />
            </g>
          </svg>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            className="max-w-3xl mb-14"
          >
            <span className="editorial-eyebrow mb-2">
              Interdisziplinäres Dozententeam
            </span>
            <span className="oa-accent-rule oa-accent-rule--ink mb-4" aria-hidden="true" />
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#181716] tracking-tight leading-[1.1]">
              Referenten &amp; Dozenten
            </h2>
            <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
              Spezialisten aus Kieferorthopädie, HNO-Heilkunde, Zahnheilkunde, Schlafmedizin und Atemphysiologie.
            </p>
            <div className="mt-6">
              <Link to="/dozenten/" className="btn-secondary-tactile text-sm py-3 px-5 inline-flex bg-white/95">
                <span>Alle Dozenten ansehen</span>
                <ArrowRight className="w-4 h-4 text-[#2B4C6F]" />
              </Link>
            </div>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            className="flex flex-wrap justify-center gap-5"
          >
            {visibleSpeakers.map((sp) => (
              <div
                key={sp.id}
                className="oa-hover-card w-full sm:w-[calc(50%-0.625rem)] lg:w-[calc(25%-0.95rem)] bg-[#FBF9F5]/94 backdrop-blur-[2px] rounded-2xl p-5 border border-slate-200/90 hover:bg-white transition-all flex items-center gap-4 shadow-[0_8px_24px_-16px_rgba(19,41,75,0.12)]"
              >
                <div className="w-16 h-16 rounded-2xl overflow-hidden border border-slate-200 bg-white flex-shrink-0">
                  <img
                    src={sp.photo}
                    alt={sp.name}
                    className="oa-hover-img w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="min-w-0">
                  <h3 className="font-display font-extrabold text-base text-[#181716] leading-snug">
                    {sp.name}
                  </h3>
                  <div className="text-xs font-semibold text-slate-600 mt-0.5 leading-snug">
                    {displayRole(sp)}
                  </div>
                  <div className="text-xs font-bold text-[#2B4C6F] mt-1 leading-snug">
                    {displaySpecialty(sp)}
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
          <p className="mt-10 text-xs sm:text-sm text-slate-500">Dr. Matthias Müller und Kathrin Falk · Open Airway GmbH</p>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 7. EINSTIEG FÜR PATIENTEN & ELTERN (AKZENTFLÄCHE GELB)              */}
      {/* =================================================================== */}
      <section className="pt-8 pb-6 bg-white border-t border-slate-200/60">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        >
          <div className="rounded-2xl bg-airway-sunSoft border border-airway-sun/60 p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
            <div className="space-y-1.5">
              <div className="text-xs font-bold uppercase tracking-widest text-airway-sunInk">
                Info für Patienten &amp; Eltern
              </div>
              <p className="text-base sm:text-lg font-bold text-[#181716]">
                Sie sind Patient oder Elternteil und informieren sich über Atmung, Schlaf, Schnarchen oder Mundatmung?
              </p>
            </div>
            <Link
              to="/patienten/"
              className="btn-primary-tactile text-sm py-3 px-5 whitespace-nowrap flex-shrink-0"
            >
              <span>Zur Patienteninformation</span>
              <ArrowRight className="w-4 h-4 text-airway-sun" />
            </Link>
          </div>
        </motion.div>
      </section>

      {/* =================================================================== */}
      {/* 8. LEAD-BOX: NUR KOMPAKTES INFO-PAKET (BUCHUNG AUF /KURSE/)          */}
      {/* =================================================================== */}
      <BookingLeadSection variant="info-only" />

      {/* Video-Vorschau Modal */}
      {activeVideo && (
        <div className="fixed inset-0 z-50 bg-[#181716]/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden border border-slate-200 shadow-elevated">
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-[#2B4C6F]">
                  Akademie-Vorschau · {activeVideo.courseAttended}
                </div>
                <div className="font-display font-extrabold text-base text-[#181716]">
                  {activeVideo.name}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                aria-label="Modal schließen"
                className="p-2 rounded-xl hover:bg-slate-100 text-slate-600"
              >
                <CloseIcon className="w-5 h-5" />
              </button>
            </div>
            {activeVideo.videoPreviewImg && (
              <div className="aspect-video bg-slate-900 relative overflow-hidden">
                <img
                  src={activeVideo.videoPreviewImg}
                  alt={activeVideo.name}
                  className="w-full h-full object-cover opacity-90"
                />
              </div>
            )}
            <div className="p-6 space-y-3">
              <p className="text-sm sm:text-base font-semibold text-[#181716] leading-relaxed">
                {activeVideo.quote}
              </p>
              {activeVideo.videoTranscript && (
                <p className="text-sm text-slate-600 leading-relaxed">
                  {activeVideo.videoTranscript}
                </p>
              )}
              <div className="pt-2 text-xs text-slate-500">
                {activeVideo.specialty} · {activeVideo.practice}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
