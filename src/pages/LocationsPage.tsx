import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Check, ArrowRight } from 'lucide-react';
import { VENUES } from '../data/defaultCourses';
import { PracticeFinderSection } from '../components/shared/PracticeFinderSection';

export const LocationsPage: React.FC = () => {
  return (
    <div className="bg-[#FBF9F5]">
      <section className="oa-subpage-hero pt-14 sm:pt-20 pb-16 sm:pb-20 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-5">
            <div className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#9CC2E0] border-l-2 border-[#64B2E4] pl-3.5">
              Veranstaltungsorte &amp; Regionales Netzwerk
            </div>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.06]">
              Standorte, Locations &amp; zertifizierte Partnerpraxen
            </h1>
            <p className="text-base sm:text-lg text-[#C3D1E1] leading-relaxed">
              Unsere Fortbildungen finden an ausgewählten Veranstaltungsorten in München, Hamburg und Frankfurt statt — und unsere Absolventen setzen das Gelernte an regionalen Open Airway Standorten sowie in kooperierenden Fachpraxen direkt für Patienten um.
            </p>
          </div>
        </div>
      </section>

      {/* Kurslocations mit stadt-architektonischem Gebäude-Hintergrunddesign */}
      <section className="relative py-20 sm:py-24 bg-[#F2F6FA] border-b border-slate-200/80 overflow-hidden">
        {/* Städtisches Skyline- & Architektur-Hintergrunddesign im Stil der Startseite */}
        <div
          className="absolute inset-0 pointer-events-none select-none z-0 overflow-hidden"
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 1440 760"
            preserveAspectRatio="xMidYMid slice"
            className="w-full h-full"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <linearGradient id="locCityFlow" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#64B2E4" stopOpacity="0.03" />
                <stop offset="38%" stopColor="#3E92CA" stopOpacity="0.16" />
                <stop offset="76%" stopColor="#2B4C6F" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#2B4C6F" stopOpacity="0.04" />
              </linearGradient>
              <linearGradient id="locHouseStroke" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#1C334D" stopOpacity="0.24" />
                <stop offset="72%" stopColor="#1C334D" stopOpacity="0.16" />
                <stop offset="100%" stopColor="#1C334D" stopOpacity="0.02" />
              </linearGradient>
              <linearGradient id="locHouseWash" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.72" />
                <stop offset="78%" stopColor="#EAF3FA" stopOpacity="0.38" />
                <stop offset="100%" stopColor="#F2F6FA" stopOpacity="0" />
              </linearGradient>
              <radialGradient id="locGlowHub" cx="76%" cy="28%" r="42%">
                <stop offset="0%" stopColor="#E1EFFA" stopOpacity="0.88" />
                <stop offset="65%" stopColor="#EAF3FA" stopOpacity="0.36" />
                <stop offset="100%" stopColor="#F2F6FA" stopOpacity="0" />
              </radialGradient>
            </defs>

            <rect width="1440" height="760" fill="url(#locGlowHub)" />

            {/* Topographie- & Airflow-Linien über der Stadtsilhouette */}
            <path d="M -80,92 C 260,148 620,68 960,152 C 1150,196 1315,152 1520,178" stroke="url(#locCityFlow)" strokeWidth="1.2" />
            <path d="M -80,140 C 295,198 645,102 980,174 C 1175,212 1335,174 1520,202" stroke="url(#locCityFlow)" strokeWidth="1.05" opacity="0.85" />
            <path
              d="M -80,140 C 295,198 645,102 980,174 C 1175,212 1335,174 1520,202"
              stroke="#249CE3"
              strokeWidth="1.5"
              strokeLinecap="round"
              opacity="0.24"
              className="hero-airway-pulse"
            />

            {/* Architektonische Polar-Kreise */}
            <g transform="translate(1065, 224)">
              <circle r="142" stroke="#2B4C6F" strokeWidth="0.8" strokeDasharray="3 6" opacity="0.11" />
              <circle r="236" stroke="#3E92CA" strokeWidth="0.8" strokeDasharray="5 8" opacity="0.09" />
              <circle r="330" stroke="#2B4C6F" strokeWidth="0.7" opacity="0.06" />
            </g>

            {/* Städtisches Ensemble: Hamburger Kontorhäuser + Münchner Twin Towers + Frankfurter Skyline */}
            <g transform="translate(690, 28)">
              <line x1="-60" y1="450" x2="720" y2="450" stroke="#2B4C6F" strokeWidth="0.9" strokeDasharray="5 6" opacity="0.15" />

              {/* Hanseatisches Giebelhaus */}
              <path
                d="M 16,464 L 16,230 L 66,182 L 116,230 L 116,464 Z"
                fill="url(#locHouseWash)"
                stroke="url(#locHouseStroke)"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
              <path d="M 38,248 H 94 M 38,284 H 94 M 38,320 H 94 M 38,356 H 94 M 66,192 V 454" stroke="#2B4C6F" strokeWidth="0.9" opacity="0.15" />

              {/* Altbau-Stadthaus mit Walmdach */}
              <path
                d="M 124,464 L 124,254 L 222,254 L 222,464 Z"
                fill="url(#locHouseWash)"
                stroke="url(#locHouseStroke)"
                strokeWidth="1.45"
                strokeLinejoin="round"
              />
              <path d="M 118,254 L 146,222 H 200 L 228,254" stroke="url(#locHouseStroke)" strokeWidth="1.4" />
              <path d="M 142,278 H 204 M 142,314 H 204 M 142,350 H 204 M 156,260 V 452 M 190,260 V 452" stroke="#1C334D" strokeWidth="0.85" opacity="0.14" />

              {/* Modernes Seminar- & Atriumhaus */}
              <path
                d="M 236,464 L 236,196 L 348,176 L 348,464 Z"
                fill="url(#locHouseWash)"
                stroke="url(#locHouseStroke)"
                strokeWidth="1.55"
                strokeLinejoin="round"
              />
              <path d="M 236,226 L 348,208 M 236,264 L 348,246 M 236,302 L 348,284 M 236,340 L 348,322 M 268,190 V 456 M 308,184 V 456" stroke="#2B4C6F" strokeWidth="0.9" opacity="0.16" />

              {/* Gläserne Twin Towers */}
              <path
                d="M 368,464 L 368,44 L 456,22 L 456,464 Z"
                fill="url(#locHouseWash)"
                stroke="url(#locHouseStroke)"
                strokeWidth="1.65"
                strokeLinejoin="round"
              />
              <path d="M 390,38 V 456 M 412,33 V 456 M 434,27 V 456" stroke="#2B4C6F" strokeWidth="0.85" opacity="0.16" />
              <path d="M 368,84 L 456,64 M 368,124 L 456,104 M 368,164 L 456,144 M 368,204 L 456,184 M 368,244 L 456,224 M 368,284 L 456,264" stroke="#1C334D" strokeWidth="0.85" opacity="0.14" />
              <path d="M 364,44 L 460,21" stroke="#249CE3" strokeWidth="2.1" strokeLinecap="round" opacity="0.34" />

              <path
                d="M 456,192 L 484,192 L 484,222 L 456,222 Z"
                fill="rgba(255,255,255,0.75)"
                stroke="#249CE3"
                strokeWidth="1.4"
                opacity="0.38"
              />

              <path
                d="M 484,464 L 484,82 L 566,100 L 566,464 Z"
                fill="url(#locHouseWash)"
                stroke="url(#locHouseStroke)"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
              <path d="M 506,86 V 456 M 526,91 V 456 M 546,96 V 456" stroke="#2B4C6F" strokeWidth="0.85" opacity="0.15" />
              <path d="M 484,126 L 566,144 M 484,166 L 566,184 M 484,206 L 566,224 M 484,246 L 566,264" stroke="#1C334D" strokeWidth="0.85" opacity="0.14" />

              {/* Frankfurter Quartiersgebäude */}
              <path
                d="M 578,464 L 578,208 L 672,226 L 672,464 Z"
                fill="url(#locHouseWash)"
                stroke="url(#locHouseStroke)"
                strokeWidth="1.45"
                strokeLinejoin="round"
              />
              <path d="M 602,212 V 454 M 626,217 V 454 M 650,222 V 454 M 578,256 L 672,274 M 578,296 L 672,314 M 578,336 L 672,354" stroke="#2B4C6F" strokeWidth="0.85" opacity="0.14" />
            </g>

            {/* Messkreuze */}
            <g stroke="#2B4C6F" strokeWidth="1" opacity="0.18">
              <path d="M 118,58 v10 M 113,63 h10" />
              <path d="M 1368,68 v10 M 1363,73 h10" />
            </g>
          </svg>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <span className="editorial-eyebrow mb-3">Seminar-Locations</span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#181716]">
              Lernen in inspirierender Atmosphäre
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
            {VENUES.map((v) => (
              <div
                key={v.id}
                className="oa-hover-card bg-white/95 backdrop-blur-[2px] rounded-3xl border border-slate-200/90 overflow-hidden shadow-subtle flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100">
                    <img
                      src={v.photo}
                      alt={v.name}
                      className="oa-hover-img w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-7 space-y-3">
                    <div className="text-xs font-extrabold uppercase tracking-widest text-[#3E92CA]">
                      {v.city}
                    </div>
                    <h3 className="text-xl font-extrabold text-[#181716]">{v.name}</h3>
                    <div className="flex items-start gap-2 text-xs text-slate-500">
                      <MapPin className="w-3.5 h-3.5 text-[#2B4C6F] mt-0.5 flex-shrink-0" />
                      <span>{v.address}</span>
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed">{v.description}</p>
                  </div>
                </div>
                <div className="px-7 pb-7 space-y-2">
                  {v.highlights.map((h, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs font-semibold text-[#181716]">
                      <Check className="w-3.5 h-3.5 text-[#2B4C6F]" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Zertifizierte Standorte, Partner & Kooperierende Ärzte mit Suche, 6er-Seitenaufteilung & Google-Maps-Karte */}
      <PracticeFinderSection
        id="network"
        eyebrow="Praxis-Netzwerk & Kooperierende Ärzte"
        title="Lokal vernetzt. Gemeinsam behandeln."
        subtitle="Qualifizierte Kursteilnehmer können mit unserer Begleitung einen eigenen Open Airway Standort oder eine Partnerpraxis etablieren — inklusive Aufnahme in unser regionales Zuweiser- und Ärztenetzwerk."
        bgClass="bg-[#F7FAFC]"
        defaultShowMap={true}
        minimalCards={false}
        bottomSlot={
          <div className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-200 shadow-premium flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-2xl space-y-2">
              <div className="text-xs font-extrabold uppercase tracking-widest text-[#2B4C6F]">
                Für Ärztinnen, Ärzte &amp; Praxisinhaber
              </div>
              <h3 className="text-2xl font-extrabold text-[#181716]">
                Eigenen Open Airway Standort in Ihrer Region aufbauen
              </h3>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Die Open Airway GmbH unterstützt Absolventen mit lokaler Webpräsenz, Patientenmaterialien und Aufnahme ins Zuweisernetzwerk. Details im Umsetzungsmodul (Kurs 5) oder auf Anfrage.
              </p>
            </div>
            <Link to="/kurse/#kurs-5" className="btn-primary-tactile whitespace-nowrap">
              <span>Standort-Modul (Kurs 5) ansehen</span>
              <ArrowRight className="w-4 h-4 text-[#64B2E4]" />
            </Link>
          </div>
        }
      />
    </div>
  );
};
