import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { FOUNDERS } from '../data/defaultCourses';
import { useAcademy } from '../context/AcademyContext';

export const AboutPage: React.FC = () => {
  const { speakers } = useAcademy();

  return (
    <div className="bg-[#FBF9F5]">
      {/* Intro Hero im Stil „Das Airway-Konzept“ */}
      <section className="oa-subpage-hero pt-14 sm:pt-20 pb-16 sm:pb-20 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-5">
            <div className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#9CC2E0] border-l-2 border-[#64B2E4] pl-3.5">
              Akademie, Leitbild &amp; Fakultät
            </div>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.06]">
              Klinische Expertise trifft funktionelle Atemarbeit.
            </h1>
            <p className="text-base sm:text-lg text-[#C3D1E1] leading-relaxed">
              Die Gründer der Open Airway Academy verbinden verantwortungsvolle zahnärztliche Diagnostik mit praktischer Atem- und Myofunktionstherapie. Ihr gemeinsames Ziel: atemwegsorientierte Zahnmedizin so zu vermitteln, dass Praxisteams das Gelernte am nächsten Tag sicher anwenden können.
            </p>
          </div>
        </div>
      </section>

      {/* Founders Editorial Section mit Hand-in-Hand Linien-Hintergrund */}
      <section className="relative py-20 sm:py-28 bg-[#F2F6FA] overflow-hidden">
        {/* Hand-in-Hand Hintergrunddesign im Stil der Startseiten-Hintergründe */}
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
              <linearGradient id="abtHandFlow" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#64B2E4" stopOpacity="0.03" />
                <stop offset="40%" stopColor="#3E92CA" stopOpacity="0.14" />
                <stop offset="76%" stopColor="#2B4C6F" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#2B4C6F" stopOpacity="0.04" />
              </linearGradient>
              <linearGradient id="handStrokeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#1C334D" stopOpacity="0.26" />
                <stop offset="68%" stopColor="#1C334D" stopOpacity="0.20" />
                <stop offset="100%" stopColor="#1C334D" stopOpacity="0.03" />
              </linearGradient>
              <radialGradient id="abtGlowHub" cx="76%" cy="32%" r="42%">
                <stop offset="0%" stopColor="#E1EFFA" stopOpacity="0.90" />
                <stop offset="65%" stopColor="#EAF3FA" stopOpacity="0.38" />
                <stop offset="100%" stopColor="#F2F6FA" stopOpacity="0" />
              </radialGradient>
            </defs>

            <rect width="1440" height="720" fill="url(#abtGlowHub)" />

            {/* Fließende Airflow-Topographie durch den gesamten Abschnitt */}
            <path d="M -80,96 C 260,152 620,70 960,156 C 1150,200 1320,154 1520,180" stroke="url(#abtHandFlow)" strokeWidth="1.2" />
            <path d="M -80,146 C 295,204 645,108 980,182 C 1175,222 1335,182 1520,210" stroke="url(#abtHandFlow)" strokeWidth="1.05" opacity="0.85" />
            <path d="M -80,198 C 325,254 670,158 1005,208 C 1200,236 1345,214 1520,240" stroke="url(#abtHandFlow)" strokeWidth="1.05" strokeDasharray="4 6" opacity="0.68" />
            <path
              d="M -80,146 C 295,204 645,108 980,182 C 1175,222 1335,182 1520,210"
              stroke="#249CE3"
              strokeWidth="1.55"
              strokeLinecap="round"
              opacity="0.25"
              className="hero-airway-pulse"
            />

            {/* Diagnostische Polar-Kreise um den Handschlag / Zusammenarbeitspunkt */}
            <g transform="translate(1090, 206)">
              <circle r="134" stroke="#2B4C6F" strokeWidth="0.85" strokeDasharray="3 6" opacity="0.12" />
              <circle r="218" stroke="#3E92CA" strokeWidth="0.85" strokeDasharray="5 8" opacity="0.10" />
              <circle r="308" stroke="#2B4C6F" strokeWidth="0.7" opacity="0.07" />
              <line x1="-260" y1="0" x2="260" y2="0" stroke="#2B4C6F" strokeWidth="0.65" strokeDasharray="4 6" opacity="0.08" />
              <line x1="0" y1="-190" x2="0" y2="230" stroke="#2B4C6F" strokeWidth="0.65" strokeDasharray="4 6" opacity="0.08" />
            </g>

            {/* Stilisierte „Hand in Hand“-Linienzeichnung (zwei greifende Hände & Unterarme) */}
            <g transform="translate(820, 44)">
              {/* Rechter Unterarm / Ärmel von rechts oben nach schräg links-unten */}
              <path
                d="M 590,26 L 388,128 L 414,202 L 620,104 Z"
                fill="rgba(255,255,255,0.60)"
                stroke="url(#handStrokeGrad)"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
              {/* Manschette / Ärmelnaht rechts */}
              <path d="M 410,117 L 436,191" stroke="#249CE3" strokeWidth="1.5" opacity="0.34" />

              {/* Linker Unterarm / Kittel-Ärmel von links unten nach schräg rechts-oben */}
              <path
                d="M -60,296 L 166,184 L 194,258 L -34,368 Z"
                fill="rgba(255,255,255,0.66)"
                stroke="url(#handStrokeGrad)"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
              {/* Manschette links */}
              <path d="M 146,194 L 172,268" stroke="#249CE3" strokeWidth="1.5" opacity="0.34" />

              {/* Hinterer Handrücken (von rechts kommend) */}
              <path
                d="M 388,128 C 354,124 316,130 282,146 C 266,154 248,166 232,164 C 216,162 204,174 214,186 C 228,198 250,192 268,184 L 254,218 C 246,232 262,244 274,234 L 284,224 C 280,238 294,248 308,236 L 318,224 C 316,238 330,244 344,232 L 368,208 C 384,198 400,198 414,202"
                fill="rgba(255,255,255,0.58)"
                stroke="url(#handStrokeGrad)"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Vordere greifende Hand (von links kommend, schließt Hand in Hand) */}
              <path
                d="M 166,184 C 194,162 232,142 268,136 C 286,132 308,136 322,146 C 332,154 328,168 312,172 C 296,176 280,174 268,180 C 296,184 324,188 338,198 C 346,204 340,216 326,216 L 288,208"
                fill="rgba(255,255,255,0.78)"
                stroke="url(#handStrokeGrad)"
                strokeWidth="1.65"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Ineinandergreifende Fingerlinien (sanfter Griff) */}
              <path
                d="M 284,210 L 320,222 C 332,226 326,240 310,236 L 274,224"
                fill="rgba(255,255,255,0.72)"
                stroke="url(#handStrokeGrad)"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M 272,226 L 302,238 C 314,242 308,255 292,250 L 260,238"
                fill="rgba(255,255,255,0.72)"
                stroke="url(#handStrokeGrad)"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M 258,240 L 282,250 C 292,254 286,266 272,262 L 194,258"
                fill="rgba(255,255,255,0.72)"
                stroke="url(#handStrokeGrad)"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Feiner Daumen- & Handgelenk-Akzent in Open-Airway Cyan */}
              <path
                d="M 236,158 C 254,148 286,144 316,152"
                stroke="#249CE3"
                strokeWidth="2.1"
                strokeLinecap="round"
                opacity="0.36"
              />
              <path
                d="M 254,234 C 272,246 296,252 320,248"
                stroke="#3E92CA"
                strokeWidth="1.4"
                strokeLinecap="round"
                opacity="0.30"
              />

              {/* Referenzpunkte am Verbindungspunkt */}
              <circle cx="272" cy="182" r="2.8" fill="#249CE3" opacity="0.36" />
              <circle cx="318" cy="152" r="2.4" fill="#2B4C6F" opacity="0.28" />
              <circle cx="292" cy="248" r="2.4" fill="#249CE3" opacity="0.32" />
            </g>

            {/* Feine Referenzkreuze */}
            <g stroke="#2B4C6F" strokeWidth="1" opacity="0.16">
              <path d="M 118,58 v10 M 113,63 h10" />
              <path d="M 1362,64 v10 M 1357,69 h10" />
            </g>
          </svg>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-16">
            <span className="editorial-eyebrow mb-3">Die Gründer der Open Airway GmbH</span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#181716] tracking-tight">
              Verantwortung für Atmung, Wachstum &amp; Lebensqualität
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-12">
            {FOUNDERS.map((founder) => (
              <div
                key={founder.id}
                className="oa-hover-card space-y-5 flex flex-col justify-between bg-white/95 backdrop-blur-[2px] rounded-3xl p-7 border border-slate-200/90 shadow-subtle"
              >
                <div className="space-y-5">
                  <div className="flex items-center gap-4">
                    <div className="w-20 h-20 rounded-2xl overflow-hidden border border-slate-200 bg-white flex-shrink-0">
                      <img
                        src={founder.photo}
                        alt={founder.name}
                        className="oa-hover-img w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <h3 className="text-xl font-extrabold text-[#181716]">
                        {founder.name}
                      </h3>
                      <p className="text-xs font-bold text-[#2B4C6F] mt-0.5">
                        {founder.role}
                      </p>
                      <p className="text-xs text-slate-500 mt-0.5">{founder.city}</p>
                    </div>
                  </div>

                  <div className="font-display text-base font-bold text-[#2B4C6F] border-l-2 border-[#64B2E4] pl-4 py-1 leading-relaxed">
                    {founder.quote}
                  </div>

                  <p className="text-sm text-slate-600 leading-relaxed">
                    {founder.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Wissenschaftliches Leitbild */}
      <section className="py-16 sm:py-24 bg-white border-y border-slate-200/80">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <div className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#2B4C6F]">
            Leitgedanke auf Open Airway
          </div>
          <blockquote className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#181716] leading-snug">
            „The missing pillar in health is breath. It all starts there.“
          </blockquote>
          <p className="text-xs sm:text-sm text-slate-500 font-semibold">
            – James Nestor · Zitiert auf open-airway.de
          </p>
        </div>
      </section>

      {/* Gesamtes Referententeam (über Admin-Panel änderbar & erweiterbar) */}
      <section className="py-20 sm:py-28 bg-[#FBF9F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <span className="editorial-eyebrow mb-3">Internationales Dozententeam</span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#181716]">
                Referenten &amp; Wissenschaftlicher Beirat
              </h2>
            </div>
            <Link to="/kurse/" className="btn-primary-tactile text-sm py-3 px-5">
              <span>Kurse mit diesen Referenten</span>
              <ArrowRight className="w-4 h-4 text-[#64B2E4]" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {speakers.map((sp) => (
              <div
                key={sp.id}
                className="oa-hover-card bg-white rounded-2xl p-6 sm:p-7 border border-slate-200/80 flex items-start gap-5 shadow-subtle"
              >
                <div className="w-20 h-20 rounded-2xl overflow-hidden border border-slate-200 bg-white flex-shrink-0">
                  <img
                    src={sp.photo}
                    alt={sp.name}
                    className="oa-hover-img w-full h-full object-cover"
                  />
                </div>
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-lg font-extrabold text-[#181716]">{sp.name}</h3>
                    <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-md bg-[#EBF5FC] text-[#2B4C6F]">
                      {sp.cityCountry}
                    </span>
                  </div>
                  <div className="text-xs font-bold uppercase tracking-wider text-[#3E92CA]">
                    {sp.role} · {sp.specialty}
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed pt-1">{sp.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
