import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Mail, MapPin, Phone } from 'lucide-react';
import { ASSETS } from '../constants/assets';
import { PracticeFinderSection } from '../components/shared/PracticeFinderSection';

const ease = [0.22, 1, 0.36, 1] as const;

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
};

const R2_STANDORTE =
  'https://pub-b33108412309406a9a941ddc51e9a5b9.r2.dev/open-airway-academy/media/standorte';

const PARTNERS = [
  {
    id: 'dachau',
    city: 'Dachau · Raum München',
    name: 'Open Airway Dachau',
    logo: `${R2_STANDORTE}/dachau/logo-open-airway-dachau-weiss.webp`,
    practice: 'Kompetenzteam für Zahnheilkunde · Karin Bader M.Sc.',
    address: 'Schleißheimer Str. 12, 85221 Dachau',
    phone: '+49 (0)8131 3669910',
    email: 'dachau@open-airway.de',
    audience: 'Begleitung für Säuglinge, Kinder, Jugendliche und Erwachsene',
    disciplines: 'Zahnheilkunde & KFO, HNO, Hebammen, Orthopädie und Osteopathie',
    to: '/standorte/dachau/',
  },
  {
    id: 'hamburg',
    city: 'Hamburg',
    name: 'Open Airway Hamburg',
    logo: `${R2_STANDORTE}/hamburg/logo-open-airway-hamburg-weiss.webp`,
    practice: 'Praxis für Zahnheilkunde Dr. Müller | Dr. Bethge',
    address: 'Johannisbollwerk 19, 20459 Hamburg',
    phone: '+49 (0)40 – 433839',
    email: 'hamburg@open-airway.de',
    audience: 'Begleitung für Kinder, Jugendliche und Erwachsene',
    disciplines: 'Zahnheilkunde & KFO, HNO, Neurofeedback Training, Kinder- & Jugendmedizin und Osteopathie',
    to: '/standorte/hamburg/',
  },
];

export const LocationsPage: React.FC = () => {
  return (
    <div className="bg-[#FBF9F5]">
      {/* Hero mit Split-Bild Hamburg & Dachau rechts */}
      <section className="oa-subpage-hero pt-14 pb-16 sm:pt-20 sm:pb-24 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <span className="text-xs font-medium uppercase tracking-[0.18em] text-[#9CC2E0]">
                Standorte &amp; Partner
              </span>
              <span className="oa-accent-rule mt-3" aria-hidden="true" />
              <h1 className="mt-7 font-display text-[40px] sm:text-5xl lg:text-[62px] font-bold text-white tracking-tight leading-[1.06]">
                Open Airway vor Ort.
              </h1>
              <p className="mt-6 text-base sm:text-lg text-[#C3D1E1] leading-relaxed max-w-2xl">
                Standorte sind Zahnarztpraxen und regionale Zentren, die unsere Kurse absolviert haben und das Airway-Konzept
                im Praxisalltag anbieten. Veranstaltungsorte unserer Fortbildungen finden Sie direkt beim jeweiligen Kurs.
              </p>
            </div>

            {/* Split-Bild rechts: Hamburg & Dachau */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden border border-white/15 bg-[#0B1E36]/75 shadow-2xl grid grid-cols-2 divide-x divide-white/15">
                <Link to="/standorte/hamburg/" className="group block focus:outline-none">
                  <div className="aspect-[4/4.6] overflow-hidden bg-[#0E1E38]">
                    <img
                      src={ASSETS.standortHamburgHero}
                      alt="Open Airway Partnerstandort Hamburg — Elbphilharmonie und Hafen"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="px-3.5 py-3 flex items-center justify-between gap-2 text-xs sm:text-[13px] font-semibold text-white group-hover:text-airway-sun transition-colors">
                    <span>Hamburg</span>
                    <ArrowRight className="w-3.5 h-3.5 text-airway-sun flex-shrink-0 group-hover:translate-x-0.5 transition-transform" strokeWidth={2} />
                  </div>
                </Link>

                <Link to="/standorte/dachau/" className="group block focus:outline-none">
                  <div className="aspect-[4/4.6] overflow-hidden bg-[#0E1E38]">
                    <img
                      src={ASSETS.standortDachauRegionHero}
                      alt="Open Airway Partnerstandort Dachau · Raum München bis zu den Alpen"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="px-3.5 py-3 flex items-center justify-between gap-2 text-xs sm:text-[13px] font-semibold text-white group-hover:text-airway-sun transition-colors">
                    <span>Dachau · München</span>
                    <ArrowRight className="w-3.5 h-3.5 text-airway-sun flex-shrink-0 group-hover:translate-x-0.5 transition-transform" strokeWidth={2} />
                  </div>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Unterscheidung Partner vs. Standort */}
      <section className="bg-white border-b border-slate-200/80 py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-14">
            <div className="space-y-2.5">
              <div className="text-xs font-bold uppercase tracking-[0.16em] text-[#2B4C6F]">
                Open Airway Partner
              </div>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-[#181716]">
                Regionale Netzwerke mit eigener lokaler Seite
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Open Airway Partner arbeiten vor Ort eng mit benachbarten Fachrichtungen wie HNO, Osteopathie,
                Kinderheilkunde oder Hebammen zusammen und stellen Patienten eigene lokale Informationen sowie
                Ansprechpartner bereit.
              </p>
            </div>
            <div className="space-y-2.5 md:border-l md:border-slate-200 md:pl-14">
              <div className="text-xs font-bold uppercase tracking-[0.16em] text-[#2B4C6F]">
                Open Airway Standorte
              </div>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-[#181716]">
                Zertifizierte Praxen nach absolvierten Kursen
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Absolventinnen und Absolventen der Open Airway Academy setzen Atemwegs-Screening, myofunktionelle
                Begleitung und abgestimmte Therapie direkt in ihrer eigenen Praxis um.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Open Airway Partner */}
      <section className="py-20 sm:py-24 bg-[#FBF9F5] border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={fadeUp}
            className="max-w-2xl mb-12"
          >
            <span className="editorial-eyebrow">Open Airway Partner</span>
            <span className="oa-accent-rule oa-accent-rule--ink mt-3" aria-hidden="true" />
            <h2 className="mt-6 font-display text-3xl sm:text-4xl font-bold text-[#181716] tracking-tight">
              Unsere lokalen Partnerseiten
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              Alle Informationen zu Sprechstunden, interdisziplinären Fachpraxen vor Ort, Informations-Flyern und
              Kursterminen am jeweiligen Standort.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {PARTNERS.map((p) => (
              <motion.article
                key={p.id}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-60px' }}
                variants={fadeUp}
                className="bg-white rounded-3xl border border-slate-200/90 shadow-subtle overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="bg-[#13253F] px-7 py-6 sm:px-8 sm:py-7 flex items-center justify-between gap-4 border-b border-white/10">
                    <img
                      src={p.logo}
                      alt={p.name}
                      className="h-12 sm:h-14 w-auto object-contain"
                      loading="lazy"
                    />
                    <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#9CC2E0]">
                      {p.city}
                    </span>
                  </div>

                  <div className="p-7 sm:p-8 space-y-5">
                    <div>
                      <h3 className="font-display text-2xl font-bold text-[#181716]">{p.name}</h3>
                      <p className="text-sm font-medium text-[#2B4C6F] mt-1">{p.practice}</p>
                    </div>

                    <p className="text-sm text-slate-600 leading-relaxed">
                      {p.audience}. Vor Ort vernetzt mit {p.disciplines}.
                    </p>

                    <div className="pt-2 border-t border-slate-100 space-y-2 text-sm text-slate-700">
                      <div className="flex items-start gap-2.5">
                        <MapPin className="w-4 h-4 text-[#2B4C6F] mt-0.5 flex-shrink-0" strokeWidth={1.5} />
                        <span>{p.address}</span>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <Phone className="w-4 h-4 text-[#2B4C6F] flex-shrink-0" strokeWidth={1.5} />
                        <span>{p.phone}</span>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <Mail className="w-4 h-4 text-[#2B4C6F] flex-shrink-0" strokeWidth={1.5} />
                        <span>{p.email}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="px-7 pb-7 sm:px-8 sm:pb-8">
                  <Link to={p.to} className="btn-primary-tactile w-full sm:w-auto">
                    <span>Partnerseite {p.id === 'dachau' ? 'Dachau' : 'Hamburg'} öffnen</span>
                    <ArrowRight className="w-4 h-4 text-airway-sun" />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>

          {/* Ausblick demnächst – dezente Gelb-Fläche */}
          <div className="mt-8 rounded-2xl bg-airway-sunSoft border border-airway-sun/60 px-6 py-5 sm:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="text-xs font-bold uppercase tracking-[0.14em] text-airway-sunInk">
                Im Aufbau · Demnächst
              </div>
              <p className="font-display text-lg font-bold text-[#181716] mt-0.5">
                Weitere Open Airway Partner: Rhön &amp; Frankfurt am Main
              </p>
            </div>
            <Link
              to="/kurse/#kurs-5"
              className="text-sm font-bold text-[#13253F] hover:underline inline-flex items-center gap-1.5 whitespace-nowrap"
            >
              <span>Partner werden (Kurs 5)</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
            </Link>
          </div>
        </div>
      </section>

      {/* Open Airway Standorte (Praxis-Netzwerk & Karte) */}
      <PracticeFinderSection
        id="network"
        eyebrow="Open Airway Standorte"
        title="Zertifizierte Praxen im deutschsprachigen Raum."
        subtitle="Diese Praxen haben unsere Fortbildungen absolviert und unterstützen Familien sowie erwachsene Patientinnen und Patienten nach dem Open Airway Konzept."
        bgClass="bg-white"
        defaultShowMap={true}
        minimalCards={false}
        bottomSlot={
          <div className="bg-[#FBF9F5] rounded-3xl p-8 sm:p-10 border border-slate-200 shadow-subtle flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-2xl space-y-2">
              <div className="text-xs font-bold uppercase tracking-widest text-[#2B4C6F]">
                Für Zahnärztinnen, Zahnärzte &amp; Kieferorthopäden
              </div>
              <h3 className="font-display text-2xl font-bold text-[#181716]">
                Eigenen Open Airway Standort in Ihrer Region aufbauen
              </h3>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Die Open Airway GmbH begleitet Praxisteams bei der strukturierten Umsetzung, mit Patientenmaterialien
                und der Aufnahme ins regionale Netzwerk. Alle Details dazu in Kurs 5 oder auf Anfrage.
              </p>
            </div>
            <Link to="/kurse/#kurs-5" className="btn-primary-tactile whitespace-nowrap">
              <span>Kurs 5 ansehen</span>
              <ArrowRight className="w-4 h-4 text-[#64B2E4]" />
            </Link>
          </div>
        }
      />
    </div>
  );
};
