import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Play,
  Calendar,
  MapPin,
  Download,
  X as CloseIcon,
} from 'lucide-react';
import { ASSETS } from '../constants/assets';
import { DOCTOR_TESTIMONIALS } from '../data/defaultCourses';
import { useAcademy } from '../context/AcademyContext';
import { AcademyHeroButton } from '../components/shared/AcademyHeroButton';
import { BookingLeadSection } from '../components/shared/BookingLeadSection';
import type { DoctorTestimonial } from '../types/academy';

const ease = [0.22, 1, 0.36, 1] as const;

const HERO_UPCOMING_COURSES = [
  {
    id: 'kurs-2',
    day: '11.–12.',
    monthYear: 'Dez 2026',
    title: 'Kurs 2 · Diagnostik & Therapie',
    meta: 'München',
  },
  {
    id: 'kurs-3',
    day: '19.–20.',
    monthYear: 'Mär 2027',
    title: 'Kurs 3 · Kinder & Jugendliche (KFO)',
    meta: 'Hamburg',
  },
  {
    id: 'kfo-curriculum',
    day: '14.–15.',
    monthYear: 'Mai 2027',
    title: 'KFO Aligner Curriculum · 4 Module',
    meta: 'Frankfurt am Main',
  },
  {
    id: 'kurs-4',
    day: '4.–5.',
    monthYear: 'Jun 2027',
    title: 'Kurs 4 · Atmung & Schlaf verstehen',
    meta: 'München',
  },
  {
    id: 'kurs-5',
    day: '16.–17.',
    monthYear: 'Jul 2027',
    title: 'Kurs 5 · Umsetzung in der Praxis',
    meta: 'München',
  },
];

export const HomePage: React.FC = () => {
  const { courses, speakers, jumpToBookingForm } = useAcademy();
  const [activeVideo, setActiveVideo] = useState<DoctorTestimonial | null>(null);
  const [selectedCity, setSelectedCity] = useState<'all' | 'Hamburg' | 'München' | 'Frankfurt am Main'>('all');

  const eventGallery = [
    {
      img: ASSETS.venueMunich,
      title: 'Highlight Towers München',
      sub: 'Veranstaltungsort für Kurs 2, Kurs 4 und Kurs 5 in München',
    },
    {
      img: ASSETS.eventHamburg,
      title: 'Ginn Hotel Hamburg',
      sub: 'Austragungsort für Kurs 3 direkt an der Elbe in Hamburg-Altona',
    },
    {
      img: ASSETS.eventExchange,
      title: 'Frankfurt am Main (Zentrum)',
      sub: 'Austragungsort für alle 4 Module des KFO Aligner Curriculums',
    },
    {
      img: ASSETS.eventHandson,
      title: 'Hands-on & Klinische Fallbeispiele',
      sub: 'Unmittelbarer Praxistransfer in direkter Zusammenarbeit',
    },
    {
      img: ASSETS.clinicConsultation,
      title: 'Standorte Hamburg & Dachau',
      sub: 'Zertifizierte Partner-Praxen für Kinder, Jugendliche und Erwachsene',
    },
  ];

  return (
    <div className="bg-[#F2F6FA]">
      {/* =================================================================== */}
      {/* 1. HERO SECTION (LINKS KERNBOTSCHAFT · RECHTS KURSTERMINE 2026/27) */}
      {/*    Offizielles Open Airway Bergpanorama (links präsent, sanft eingeblendet) */}
      {/* =================================================================== */}
      <section className="relative pt-10 sm:pt-14 lg:pt-16 pb-20 sm:pb-24 overflow-hidden bg-[#F5F3EE]">
        {/* Feststehendes Hero-Bergpanorama der Original-Website: links sichtbar, rechts & unten weich auslaufend */}
        <div className="absolute inset-0 pointer-events-none select-none z-0 overflow-hidden" aria-hidden="true">
          <div
            className="absolute inset-0 bg-cover bg-center lg:bg-fixed opacity-[0.58]"
            style={{
              backgroundImage: `url(${ASSETS.heroBerg})`,
              maskImage:
                'linear-gradient(90deg, rgba(0,0,0,1) 0%, rgba(0,0,0,0.92) 42%, rgba(0,0,0,0.20) 74%, rgba(0,0,0,0.04) 100%)',
              WebkitMaskImage:
                'linear-gradient(90deg, rgba(0,0,0,1) 0%, rgba(0,0,0,0.92) 42%, rgba(0,0,0,0.20) 74%, rgba(0,0,0,0.04) 100%)',
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(105deg, rgba(246,244,239,0.72) 0%, rgba(246,244,239,0.62) 46%, rgba(242,246,250,0.88) 100%)',
            }}
          />
          <div
            className="absolute inset-x-0 bottom-0 h-44"
            style={{
              background:
                'linear-gradient(to bottom, rgba(245,243,238,0) 0%, rgba(242,246,250,0.92) 78%, #F2F6FA 100%)',
            }}
          />
        </div>

        {/* Dezente weiße & blaue organische Formen auf der rechten Bühne (inspiriert von Rademacher, ruhig abgestimmt) */}
        <div
          className="hidden lg:block absolute right-0 top-0 bottom-0 w-[62%] xl:w-[58%] 2xl:w-[55%] pointer-events-none z-[5] overflow-hidden"
          style={{
            maskImage:
              'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 56%, rgba(0,0,0,0.28) 76%, rgba(0,0,0,0) 89%)',
            WebkitMaskImage:
              'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 56%, rgba(0,0,0,0.28) 76%, rgba(0,0,0,0) 89%)',
          }}
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 1000 1000"
            preserveAspectRatio="none"
            className="w-full h-full"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <linearGradient id="oaHeroWhite" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.92" />
                <stop offset="100%" stopColor="#F5FAFE" stopOpacity="0.82" />
              </linearGradient>
              <linearGradient id="oaHeroBlueGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#355D8A" stopOpacity="0.54" />
                <stop offset="55%" stopColor="#21436C" stopOpacity="0.64" />
                <stop offset="100%" stopColor="#13294B" stopOpacity="0.72" />
              </linearGradient>
              <linearGradient id="oaHeroSkyRibbon" x1="0%" y1="100%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#64B2E4" stopOpacity="0.40" />
                <stop offset="55%" stopColor="#3E92CA" stopOpacity="0.48" />
                <stop offset="100%" stopColor="#8BC9F0" stopOpacity="0.34" />
              </linearGradient>
            </defs>

            {/* Layer A: Weicher Eisblau-Bogen */}
            <path
              d="M 245,0 C 180,170 112,355 126,555 C 140,750 238,895 352,1000 L 1000,1000 L 1000,0 Z"
              fill="#DCEBF9"
              fillOpacity="0.48"
            />

            {/* Layer B: Großer strahlend weißer Bogen */}
            <path
              d="M 330,0 C 264,180 190,370 210,572 C 228,762 320,900 434,1000 L 1000,1000 L 1000,0 Z"
              fill="url(#oaHeroWhite)"
            />

            {/* Layer C: Dezenter Tiefblau-Bogen rechts außen */}
            <path
              d="M 555,0 C 482,190 408,385 428,590 C 445,775 532,905 640,1000 L 1000,1000 L 1000,0 Z"
              fill="url(#oaHeroBlueGrad)"
            />

            {/* Layer D: Fließende Weiß- & Hellblau-Wellenkante dazwischen */}
            <path
              d="M 490,1000 C 386,860 346,675 380,465 C 410,280 494,130 580,0 L 614,0 C 518,140 450,295 430,480 C 406,690 460,865 570,1000 Z"
              fill="url(#oaHeroSkyRibbon)"
            />
            <path
              d="M 470,1000 C 370,860 330,675 364,465 C 394,280 476,130 560,0 L 582,0 C 492,135 416,290 390,475 C 360,685 412,865 516,1000 Z"
              fill="#FFFFFF"
              fillOpacity="0.94"
            />

            {/* Layer E: Feine gestrichelte Airflow-Führungslinie & Eckringe */}
            <path
              d="M 210,0 C 142,205 114,430 152,645 C 185,830 254,940 306,1000"
              stroke="#2B4C6F"
              strokeOpacity="0.14"
              strokeWidth="2"
              strokeDasharray="9 7"
            />
            <path
              d="M 755,0 L 1000,0 L 1000,245 C 905,205 825,118 755,0 Z"
              fill="#FFFFFF"
              fillOpacity="0.11"
            />
            <circle cx="892" cy="142" r="98" stroke="rgba(255,255,255,0.18)" strokeWidth="1.5" />
            <circle cx="892" cy="142" r="56" stroke="rgba(100,178,228,0.38)" strokeWidth="1.75" />
          </svg>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 xl:gap-14 items-start"
          >
            {/* Linke Spalte: Akademie-Claim & primäre Handlungen */}
            <div className="lg:col-span-6 space-y-6 lg:space-y-7 lg:pt-4">
              <div className="text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.16em] text-[#2B4C6F] border-l-2 border-[#64B2E4] pl-3.5">
                Open Airway Academy · Fortbildung für Zahnmedizin &amp; KFO
              </div>

              <h1 className="font-display text-[44px] sm:text-[58px] lg:text-[64px] xl:text-[72px] font-extrabold text-[#13294B] leading-[0.98] tracking-[-0.04em]">
                Einmal gesehen.
                <br />
                Nie wieder
                <br />
                <span className="text-[#2B4C6F]">übersehen.</span>
              </h1>

              <p className="text-[16px] sm:text-[18px] text-[#3E4F65] leading-[1.65] max-w-[520px]">
                Praxisnahe Fortbildungen rund um Atemwege, Wachstum, Funktion und Schlaf — einzeln buchbar und direkt in Ihren Praxisalltag übertragbar.
              </p>

              <div className="pt-1 flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <AcademyHeroButton
                  to="/kurse/"
                  text="Kurs-Curriculum ansehen"
                />
                <button
                  type="button"
                  onClick={() => jumpToBookingForm(undefined, 'expose')}
                  className="btn-secondary-tactile self-stretch sm:self-auto whitespace-nowrap bg-white/95"
                >
                  <span>Info-Paket anfordern</span>
                  <ArrowRight className="w-4 h-4 text-[#2B4C6F]" />
                </button>
              </div>
            </div>

            {/* Rechte Spalte: Kompakte, rechtsbündige Termin-Übersicht etwas tiefer gesetzt & leicht größer */}
            <div className="lg:col-span-6 relative flex lg:justify-end lg:mt-14 xl:mt-16 lg:-mr-6 xl:-mr-14 2xl:-mr-20">
              {/* Mobile dezente weiße/blaue Form-Umrahmung hinter der Kurstermine-Karte */}
              <div
                className="lg:hidden -inset-2.5 absolute rounded-3xl overflow-hidden pointer-events-none"
                aria-hidden="true"
              >
                <svg viewBox="0 0 600 400" preserveAspectRatio="none" className="w-full h-full">
                  <path d="M 0,0 L 600,0 L 600,400 L 0,400 Z" fill="#EBF4FC" fillOpacity="0.7" />
                  <path d="M 220,0 L 600,0 L 600,400 L 120,400 C 160,260 190,130 220,0 Z" fill="#13294B" fillOpacity="0.12" />
                  <path d="M 195,0 L 222,0 C 192,135 162,265 125,400 L 98,400 C 138,265 170,135 195,0 Z" fill="#FFFFFF" fillOpacity="0.85" />
                </svg>
              </div>
              <div className="relative w-full lg:max-w-[415px] bg-white/95 backdrop-blur-md rounded-2xl border border-slate-200/90 shadow-[0_20px_50px_-18px_rgba(19,41,75,0.16)] overflow-hidden">
                <div>
                  {HERO_UPCOMING_COURSES.map((item, idx) => (
                    <Link
                      key={item.id}
                      to={`/kurse/#${item.id}`}
                      className={`oa-hero-course group grid grid-cols-[72px_minmax(0,1fr)_16px] gap-3.5 items-center px-5 sm:px-6 py-3 transition-colors hover:bg-[#F7FAFC] text-[#13294B] ${
                        idx === 0 ? 'border-l-[3px] border-l-[#2B4C6F] bg-[#F9FCFF]' : 'bg-white'
                      } ${
                        idx < HERO_UPCOMING_COURSES.length - 1 ? 'border-b border-slate-100' : ''
                      }`}
                    >
                      <span className="flex flex-col">
                        <span className="font-display text-[18px] sm:text-[19px] font-extrabold tracking-tight leading-none text-[#13294B]">
                          {item.day}
                        </span>
                        <span className="text-[11px] mt-0.5 font-medium text-slate-500">
                          {item.monthYear}
                        </span>
                      </span>

                      <span className="flex flex-col min-w-0">
                        <span className="text-[13.5px] sm:text-[14px] font-bold leading-snug text-[#13294B] truncate">
                          {item.title}
                        </span>
                        <span className="text-[11.5px] text-slate-500">
                          {item.meta}
                        </span>
                      </span>

                      <ArrowRight className="oa-go w-4 h-4 flex-shrink-0 text-[#2B4C6F] transition-transform duration-200" />
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Ruhige 4-Säulen-Faktenleiste unter dem Hero (wie Vorlage mit feinen Haarlinien) */}
          <div className="mt-12 lg:mt-16 border-t border-[#13294B]/80 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-[#C8C3B9]/70">
            {[
              ['Teilnahmezertifikat', 'Inkl. Kursverpflegung & Nachweis'],
              ['Internationale Referenten', 'Zahnmedizin, KFO, HNO & Atmung'],
              ['Einzeln buchbar', 'Ab 3 Kursen 100 € Rabatt pro Kurs'],
              ['Geschützter Campus', 'Video-Replays & Praxisvorlagen'],
            ].map(([title, sub]) => (
              <div key={title} className="py-5 lg:py-6 lg:px-6 first:lg:pl-0 last:lg:pr-0">
                <div className="font-display text-[16px] font-extrabold text-[#13294B]">
                  {title}
                </div>
                <div className="text-sm text-[#4F5F73] mt-1">
                  {sub}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Weicher Übergang zum nächsten Abschnitt mit fließendem, animiertem Airflow */}
        <div className="absolute inset-x-0 bottom-0 h-20 sm:h-24 pointer-events-none select-none z-10 overflow-hidden" aria-hidden="true">
          <svg
            viewBox="0 0 1440 120"
            preserveAspectRatio="none"
            className="w-full h-full"
            fill="none"
          >
            <defs>
              <linearGradient id="heroTransitionAirflow1" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#64B2E4" stopOpacity="0" />
                <stop offset="30%" stopColor="#3E92CA" stopOpacity="0.32" />
                <stop offset="70%" stopColor="#64B2E4" stopOpacity="0.38" />
                <stop offset="100%" stopColor="#2B4C6F" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="heroTransitionAirflow2" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#2B4C6F" stopOpacity="0" />
                <stop offset="45%" stopColor="#64B2E4" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#3E92CA" stopOpacity="0" />
              </linearGradient>
            </defs>
            {/* Organische Übergangsform in Section 2 (#F2F6FA) */}
            <path
              d="M 0,48 C 320,96 680,10 1040,56 C 1220,78 1340,70 1440,52 L 1440,120 L 0,120 Z"
              fill="#F2F6FA"
            />
            <path
              d="M 0,68 C 340,22 720,104 1080,62 C 1245,42 1355,48 1440,66 L 1440,120 L 0,120 Z"
              fill="#F2F6FA"
              opacity="0.72"
            />
            {/* Animierte Airflow-Stromlinien entlang des Übergangs */}
            <path
              d="M -40,50 C 310,94 670,12 1035,55 C 1225,77 1350,69 1480,50"
              stroke="url(#heroTransitionAirflow1)"
              strokeWidth="1.5"
              strokeLinecap="round"
              opacity="0.55"
            />
            <path
              d="M -40,50 C 310,94 670,12 1035,55 C 1225,77 1350,69 1480,50"
              stroke="url(#heroTransitionAirflow2)"
              strokeWidth="2.2"
              strokeLinecap="round"
              className="hero-airway-pulse"
            />
            <path
              d="M -40,70 C 330,24 715,102 1075,60 C 1245,41 1355,48 1480,66"
              stroke="url(#heroTransitionAirflow1)"
              strokeWidth="1.2"
              strokeLinecap="round"
              opacity="0.4"
            />
            <path
              d="M -40,70 C 330,24 715,102 1075,60 C 1245,41 1355,48 1480,66"
              stroke="url(#heroTransitionAirflow2)"
              strokeWidth="1.8"
              strokeLinecap="round"
              className="hero-airway-pulse-slow"
            />
          </svg>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 2. VERANSTALTUNGSORTE & PRAXIS-EINBLICKE (MIT VERZIERTER TOPOGRAPHIE)*/}
      {/* =================================================================== */}
      <section className="relative bg-[#F2F6FA] pt-14 sm:pt-18 pb-20 sm:pb-24 overflow-hidden">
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

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
          <div className="max-w-2xl">
            <span className="editorial-eyebrow mb-3">
              Einblicke &amp; Atmosphäre
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#181716] tracking-tight leading-[1.1]">
              Veranstaltungsorte &amp; Praxis-Einblicke
            </h2>
            <p className="mt-3 text-base sm:text-lg text-slate-600 leading-relaxed">
              Kollegialer Austausch, Hands-on Befunderhebung und Tagungsorte in München, Hamburg und Frankfurt am Main sowie unsere Standorte Hamburg und Dachau.
            </p>
            <div className="mt-6">
              <Link to="/standorte/" className="btn-secondary-tactile text-xs sm:text-sm py-3 px-5 inline-flex bg-white">
                <span>Zu den Locations &amp; Standorten</span>
                <ArrowRight className="w-4 h-4 text-[#2B4C6F]" />
              </Link>
            </div>
          </div>
        </div>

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
                <div className="p-5">
                  <div className="font-display font-bold text-[#181716] text-base leading-snug">
                    {item.title}
                  </div>
                  <div className="text-xs text-slate-600 mt-1 leading-relaxed">
                    {item.sub}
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
        <section className="oa-sec oa-hero" style={{ padding: '140px 48px 0', color: '#ffffff' }}>
          <div style={{ maxWidth: '1160px', margin: '0 auto' }}>
            <div
              className="oa-split"
              style={{
                display: 'grid',
                gridTemplateColumns: 'minmax(0, 7fr) minmax(0, 4fr)',
                gap: '80px',
                alignItems: 'end',
                paddingBottom: '88px',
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
                  Das Airway-Konzept
                </span>
                <h2
                  className="oa-h1 font-display"
                  style={{
                    margin: 0,
                    fontSize: '68px',
                    lineHeight: 1.02,
                    fontWeight: 700,
                    letterSpacing: '-0.035em',
                    color: '#ffffff',
                  }}
                >
                  Zahnmedizin hört nicht an den Zahnreihen auf.
                </h2>
              </div>
              <p style={{ margin: 0, fontSize: '18px', lineHeight: 1.65, color: '#c3d1e1' }}>
                Kieferwachstum, Zungenposition, freie Atemwege und gesunder Schlaf gehören zusammen. Hier erfahren Sie in drei Schritten, warum das für Ihre Praxis entscheidend ist.
              </p>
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
        <section id="oa-problem" className="oa-sec oa-pat-r scroll-mt-24" style={{ padding: '128px 48px' }}>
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
                Das Problem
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
                Die Zahnstellung ist oft nur das Symptom.
              </h3>
              <p style={{ margin: 0, fontSize: '18px', lineHeight: 1.7, color: '#3e4f65' }}>
                Behandelt wird meist, was man sieht: Engstand, Kreuzbiss, Okklusion. Die Ursache liegt häufig tiefer – in der Atmung. Wer sie nicht mitdenkt, korrigiert Zähne und übersieht den Menschen dahinter.
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', paddingTop: '24px' }}>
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
              ].map(([title, desc]) => (
                <div
                  key={title}
                  className="oa-symptom-item cursor-default"
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '48px minmax(0, 1fr)',
                    gap: '16px',
                    padding: '28px 0',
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
                </div>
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
      {/* 4. KURS- & STANDORT-ÜBERSICHT (BLAUER HINTERGRUND + FLOW-WELLEN)    */}
      {/* =================================================================== */}
      <section
        id="kurse"
        className="relative scroll-mt-24 overflow-hidden text-white pt-28 sm:pt-36 pb-28 sm:pb-36"
        style={{
          background: 'linear-gradient(155deg, #163159 0%, #13294B 54%, #0E1F3B 100%)',
        }}
      >
        {/* Oberer welliger Flow-Übergang von #FFFFFF (Lösung) ins Dunkelblau */}
        <div
          className="absolute inset-x-0 top-0 h-20 sm:h-28 pointer-events-none select-none z-10 overflow-hidden"
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 1440 120"
            preserveAspectRatio="none"
            className="w-full h-full"
            fill="none"
          >
            <defs>
              <linearGradient id="coursesTopFlow1" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#64B2E4" stopOpacity="0" />
                <stop offset="32%" stopColor="#64B2E4" stopOpacity="0.45" />
                <stop offset="72%" stopColor="#9CC2E0" stopOpacity="0.38" />
                <stop offset="100%" stopColor="#3E92CA" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="coursesTopFlow2" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#3E92CA" stopOpacity="0" />
                <stop offset="48%" stopColor="#64B2E4" stopOpacity="0.58" />
                <stop offset="100%" stopColor="#9CC2E0" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M 0,0 L 1440,0 L 1440,56 C 1180,22 860,96 480,48 C 260,20 110,44 0,68 Z"
              fill="#FFFFFF"
            />
            <path
              d="M -40,70 C 115,44 265,20 485,48 C 865,96 1185,22 1480,58"
              stroke="url(#coursesTopFlow1)"
              strokeWidth="1.6"
              strokeLinecap="round"
              opacity="0.7"
            />
            <path
              d="M -40,70 C 115,44 265,20 485,48 C 865,96 1185,22 1480,58"
              stroke="url(#coursesTopFlow2)"
              strokeWidth="2.4"
              strokeLinecap="round"
              className="hero-airway-pulse"
            />
            <path
              d="M -40,86 C 150,58 310,36 530,66 C 895,112 1205,40 1480,74"
              stroke="url(#coursesTopFlow1)"
              strokeWidth="1.3"
              strokeLinecap="round"
              opacity="0.5"
              className="hero-airway-pulse-slow"
            />
          </svg>
        </div>

        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#9CC2E0] border-l-2 border-[#64B2E4] pl-3.5 mb-3">
              Fortbildungsangebot 2026 / 2027
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-[1.1]">
              Welcher Kurs findet wo statt?
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#C3D1E1] leading-relaxed">
              Alle aktuellen Kurse &amp; Module im Überblick — nach Veranstaltungsort gefiltert oder komplett einsehbar. Einzelkurs: <strong className="text-white">1.500 € zzgl. MwSt.</strong> · Ab 3 Kursen: <strong className="text-white">100 € Rabatt pro Kurs</strong> (Kurse 2–5: <strong className="text-white">5.600 €</strong>) · KFO Aligner Curriculum (4 Module): <strong className="text-white">5.000 € zzgl. MwSt.</strong>
            </p>
            <div className="mt-6">
              <Link
                to="/kurse/"
                className="inline-flex items-center justify-center gap-2.5 px-5 py-3 rounded-xl bg-white hover:bg-[#EBF5FC] text-[#13294B] font-bold text-sm border border-white shadow-sm hover:-translate-y-0.5 transition-all"
              >
                <span>Vollständige Kursdetails</span>
                <ArrowRight className="w-4 h-4 text-[#2B4C6F]" />
              </Link>
            </div>
          </div>

          {/* Kompakte Sortier- & Filter-Buttons */}
          <div className="flex flex-wrap items-center gap-2 mb-6">
            {(['all', 'Hamburg', 'München', 'Frankfurt am Main'] as const).map((cityKey) => {
              const count =
                cityKey === 'all'
                  ? courses.length
                  : courses.filter((c) => c.location.toLowerCase().includes(cityKey === 'Frankfurt am Main' ? 'frankfurt' : cityKey.toLowerCase())).length;
              const isSelected = selectedCity === cityKey;
              return (
                <button
                  key={cityKey}
                  type="button"
                  onClick={() => setSelectedCity(cityKey)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors border ${
                    isSelected
                      ? 'bg-white text-[#13294B] border-white font-extrabold'
                      : 'bg-white/10 text-white border-white/25 hover:bg-white/20 hover:border-white/45'
                  }`}
                >
                  {cityKey === 'all' ? `Alle Standorte (${count})` : `${cityKey} (${count})`}
                </button>
              );
            })}
          </div>

          {/* Strukturierte Kurs- & Termin-Matrix auf Blau */}
          <div className="border-y border-white/20">
            <div className="hidden lg:grid lg:grid-cols-12 gap-6 py-3.5 px-2 text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#9CC2E0] border-b border-white/20">
              <div className="lg:col-span-2">Modul &amp; Sprache</div>
              <div className="lg:col-span-4">Kursthema &amp; Referenten</div>
              <div className="lg:col-span-2">Termin</div>
              <div className="lg:col-span-2">Stadt &amp; Location</div>
              <div className="lg:col-span-2 text-right">Gebühr &amp; Buchung</div>
            </div>

            <div className="divide-y divide-white/15">
              {courses
                .filter((course) => {
                  if (selectedCity === 'all') return true;
                  const target = selectedCity === 'Frankfurt am Main' ? 'frankfurt' : selectedCity.toLowerCase();
                  return course.location.toLowerCase().includes(target);
                })
                .map((course) => (
                  <article
                    key={course.id}
                    className="py-6 sm:py-7 px-2 hover:bg-white/[0.04] transition-colors grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-start lg:items-center"
                  >
                    {/* Spalte 1: Modul & Sprache */}
                    <div className="lg:col-span-2 space-y-1.5">
                      <span className="inline-block text-xs font-extrabold uppercase tracking-[0.14em] text-[#9CC2E0] bg-white/10 px-2.5 py-1 rounded-md border border-[#64B2E4]/35">
                        {course.moduleNumber}
                      </span>
                      <div className="text-xs text-[#B9C7D8] font-medium pt-0.5">
                        Kurssprache: {course.language}
                      </div>
                    </div>

                    {/* Spalte 2: Titel & Referenten */}
                    <div className="lg:col-span-4 space-y-1.5">
                      <h3 className="font-display text-lg sm:text-xl font-extrabold text-white leading-snug">
                        {course.title}
                      </h3>
                      <div className="text-xs sm:text-sm text-[#B9C7D8]">
                        Referenten: <strong className="text-white">{course.speakers.join(', ')}</strong>
                      </div>
                    </div>

                    {/* Spalte 3: Termin */}
                    <div className="lg:col-span-2 text-xs sm:text-sm text-[#C3D1E1] space-y-0.5">
                      <div className="flex items-start gap-2">
                        <Calendar className="w-4 h-4 text-[#64B2E4] mt-0.5 flex-shrink-0 lg:hidden" />
                        <div>
                          <div className="font-bold text-white leading-snug">{course.dates}</div>
                          <div className="text-xs text-[#B9C7D8] mt-0.5">{course.schedule}</div>
                        </div>
                      </div>
                    </div>

                    {/* Spalte 4: Veranstaltungsort (hervorgehoben) */}
                    <div className="lg:col-span-2 space-y-0.5">
                      <div className="inline-flex items-center gap-1.5 text-sm font-extrabold text-[#9CC2E0]">
                        <MapPin className="w-3.5 h-3.5 text-[#64B2E4] flex-shrink-0" />
                        <span>{course.location}</span>
                      </div>
                      <div className="text-xs text-[#C3D1E1] leading-snug">
                        {course.venueName}
                      </div>
                    </div>

                    {/* Spalte 5: Preis & Aktionen */}
                    <div className="lg:col-span-2 flex flex-row lg:flex-col items-center lg:items-end justify-between gap-2.5 pt-2 lg:pt-0">
                      <div className="lg:text-right">
                        <div className="font-display text-base font-extrabold text-white">
                          {course.priceLabel}
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Link
                          to={`/kurse/#${course.id}`}
                          className="text-xs font-bold text-[#9CC2E0] hover:text-white hover:underline"
                        >
                          Details
                        </Link>
                        <a
                          href={course.pdfUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs font-semibold text-[#C3D1E1] hover:text-white inline-flex items-center gap-1"
                        >
                          <Download className="w-3 h-3" />
                          <span>PDF</span>
                        </a>
                        <button
                          type="button"
                          onClick={() => jumpToBookingForm(course.id, 'booking')}
                          className="px-3.5 py-2 rounded-lg bg-white hover:bg-[#EBF5FC] text-[#13294B] text-xs font-extrabold transition-colors whitespace-nowrap"
                        >
                          Kurs wählen
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
            </div>
          </div>
        </div>

        {/* Unterer welliger Flow-Übergang in Section 5 (#F2F6FA) */}
        <div
          className="absolute inset-x-0 bottom-0 h-20 sm:h-28 pointer-events-none select-none z-10 overflow-hidden"
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 1440 120"
            preserveAspectRatio="none"
            className="w-full h-full"
            fill="none"
          >
            <defs>
              <linearGradient id="coursesBotFlow1" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#64B2E4" stopOpacity="0" />
                <stop offset="30%" stopColor="#64B2E4" stopOpacity="0.44" />
                <stop offset="72%" stopColor="#9CC2E0" stopOpacity="0.38" />
                <stop offset="100%" stopColor="#3E92CA" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="coursesBotFlow2" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#3E92CA" stopOpacity="0" />
                <stop offset="45%" stopColor="#64B2E4" stopOpacity="0.58" />
                <stop offset="100%" stopColor="#9CC2E0" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M 0,48 C 320,96 680,10 1040,56 C 1220,78 1340,70 1440,52 L 1440,120 L 0,120 Z"
              fill="#F2F6FA"
            />
            <path
              d="M 0,68 C 340,22 720,104 1080,62 C 1245,42 1355,48 1440,66 L 1440,120 L 0,120 Z"
              fill="#F2F6FA"
              opacity="0.72"
            />
            <path
              d="M -40,50 C 310,94 670,12 1035,55 C 1225,77 1350,69 1480,50"
              stroke="url(#coursesBotFlow1)"
              strokeWidth="1.6"
              strokeLinecap="round"
              opacity="0.65"
            />
            <path
              d="M -40,50 C 310,94 670,12 1035,55 C 1225,77 1350,69 1480,50"
              stroke="url(#coursesBotFlow2)"
              strokeWidth="2.4"
              strokeLinecap="round"
              className="hero-airway-pulse"
            />
            <path
              d="M -40,70 C 330,24 715,102 1075,60 C 1245,41 1355,48 1480,66"
              stroke="url(#coursesBotFlow1)"
              strokeWidth="1.3"
              strokeLinecap="round"
              opacity="0.48"
              className="hero-airway-pulse-slow"
            />
          </svg>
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
          <div className="max-w-2xl mb-14 sm:mb-16">
            <span className="editorial-eyebrow mb-3">
              Praxiseindrücke &amp; Video-Slots
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#181716] tracking-tight leading-[1.1]">
              Stimmen &amp; Erfahrungen aus den Kursen
            </h2>
            <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
              Strukturierter Bereich für dokumentierte Video-Interviews und Rückmeldungen teilnehmender Zahnärztinnen, Zahnärzte und Kieferorthopäden — authentisch und ohne erfundene Rezensionen.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
            {DOCTOR_TESTIMONIALS.map((t) => (
              <div
                key={t.id}
                className="oa-hover-card bg-white/95 backdrop-blur-[2px] rounded-3xl border border-slate-200/90 border-b-[4px] border-b-slate-200 shadow-subtle flex flex-col justify-between overflow-hidden"
              >
                <div>
                  {t.isVideo && t.videoPreviewImg && (
                    <div className="bg-slate-100 border-b border-slate-200/80">
                      <div className="aspect-video w-full overflow-hidden">
                        <img
                          src={t.videoPreviewImg}
                          alt={t.name}
                          className="oa-hover-img w-full h-full object-cover"
                          loading="lazy"
                        />
                      </div>
                      {/* Sauberer Play-Steg unterhalb des Fotos statt Überlagerung auf dem Gesicht */}
                      <button
                        type="button"
                        onClick={() => setActiveVideo(t)}
                        className="w-full px-5 py-3 bg-[#EBF5FC] hover:bg-[#dceefa] text-[#2B4C6F] text-xs font-extrabold flex items-center justify-between transition-colors"
                      >
                        <span className="inline-flex items-center gap-2">
                          <Play className="w-3.5 h-3.5 fill-current" />
                          <span>Vorschau ansehen ({t.videoDuration})</span>
                        </span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}

                  <div className="p-7">
                    <div className="text-xs font-bold uppercase tracking-wider text-[#3E92CA] mb-3">
                      {t.courseAttended}
                    </div>
                    <p className="text-sm sm:text-[15px] text-slate-700 leading-relaxed">
                      {t.quote}
                    </p>
                  </div>
                </div>

                <div className="px-7 py-5 border-t border-slate-100 bg-[#FBF9F5]/60">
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
          <div className="max-w-3xl mb-14">
            <span className="editorial-eyebrow mb-3">
              Interdisziplinäres Dozententeam
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#181716] tracking-tight leading-[1.1]">
              Referenten &amp; Geschäftsführung
            </h2>
            <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
              Spezialisten aus Kieferorthopädie, HNO-Heilkunde, Zahnheilkunde, Schlafmedizin und Atemphysiologie.
            </p>
            <div className="mt-6">
              <Link to="/ueber-uns/" className="btn-secondary-tactile text-sm py-3 px-5 inline-flex bg-white/95">
                <span>Geschäftsführung &amp; Referenten ansehen</span>
                <ArrowRight className="w-4 h-4 text-[#2B4C6F]" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {speakers.map((sp) => (
              <div
                key={sp.id}
                className="oa-hover-card bg-[#FBF9F5]/94 backdrop-blur-[2px] rounded-2xl p-5 border border-slate-200/90 hover:bg-white transition-all flex items-center gap-4 shadow-[0_8px_24px_-16px_rgba(19,41,75,0.12)]"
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
                    {sp.role}
                  </div>
                  <div className="text-xs font-bold text-[#2B4C6F] mt-1 leading-snug">
                    {sp.specialty}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 7. DISKRETER KASTEN: FÜR PATIENTEN                                  */}
      {/* =================================================================== */}
      <section className="pt-8 pb-6 bg-white border-t border-slate-200/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-[#F7FAFC] border border-slate-200/90 p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
            <div className="space-y-1">
              <div className="text-xs font-bold uppercase tracking-widest text-[#2B4C6F]">
                Patienten-Information &amp; Standorte
              </div>
              <p className="text-base sm:text-lg font-bold text-[#181716]">
                Sie sind Patient oder Elternteil und informieren sich über Atmung, Schlaf, Schnarchen oder Mundatmung?
              </p>
            </div>
            <Link
              to="/patienten/"
              className="btn-secondary-tactile text-sm py-3 px-5 whitespace-nowrap flex-shrink-0"
            >
              <span>Hier informieren</span>
              <ArrowRight className="w-4 h-4 text-[#2B4C6F]" />
            </Link>
          </div>
        </div>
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
