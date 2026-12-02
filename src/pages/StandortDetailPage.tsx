import React, { useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Calendar, Download, ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { ASSETS } from '../constants/assets';
import { useAcademy } from '../context/AcademyContext';

interface StandortDetailPageProps {
  standort: 'dachau' | 'hamburg';
}

const ease = [0.22, 1, 0.36, 1] as const;

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
};

const R2_BASE = 'https://pub-b33108412309406a9a941ddc51e9a5b9.r2.dev/open-airway-academy/media';
const R2_STANDORTE = `${R2_BASE}/standorte`;

interface PartnerDiscipline {
  discipline: string;
  partnerName: string;
  logo: string;
  surfaceBg?: string;
}

interface FlyerItem {
  category: string;
  title: string;
  image: string;
  pdfUrl: string;
}

interface OfferItem {
  title: string;
  text: string;
  to: string;
}

interface StandortConfig {
  key: 'dachau' | 'hamburg';
  city: string;
  pageTitle: string;
  metaDescription: string;
  logoWhite: string;
  welcomeText: string;
  nearbyCity?: string;
  contact: {
    practiceName: string;
    contactPerson?: string;
    street: string;
    zipCity: string;
    phone: string;
    phoneHref: string;
    email: string;
    mapsUrl: string;
  };
  photos: { src: string; alt: string; caption: string }[];
  offers: OfferItem[];
  platformTitle: string;
  disciplines: PartnerDiscipline[];
  flyers: FlyerItem[];
}

const STANDORT_CONFIG: Record<'dachau' | 'hamburg', StandortConfig> = {
  dachau: {
    key: 'dachau',
    city: 'Dachau',
    pageTitle: 'Open Airway Dachau · Partnerstandort & Termine',
    metaDescription:
      'Open Airway Dachau: Begleitung für Säuglinge, Kinder, Jugendliche und Erwachsene — interdisziplinäres Netzwerk mit Kontakt, Fachbereichen, Flyern und Kursterminen.',
    logoWhite: `${R2_STANDORTE}/dachau/logo-open-airway-dachau-weiss.webp`,
    welcomeText:
      'Schön, dass Sie hier sind! Richtige Atmung ist die Basis für erholsamen Schlaf, und guter Schlaf ist die Grundlage für alle Lebensfunktionen. In Dachau begleiten wir Säuglinge, Kinder, Jugendliche und Erwachsene dabei, richtig zu atmen und besser zu schlafen: mit einer gründlichen Diagnostik und einer abgestimmten Behandlung durch Fachleute, die Hand in Hand arbeiten.',
    nearbyCity: 'München',
    contact: {
      practiceName: 'Kompetenzteam für Zahnheilkunde',
      contactPerson: 'Karin Bader M.Sc.',
      street: 'Schleißheimer Str. 12',
      zipCity: '85221 Dachau',
      phone: '+49 (0)8131 3669910',
      phoneHref: 'tel:+4981313669910',
      email: 'dachau@open-airway.de',
      mapsUrl: 'https://maps.app.goo.gl/bXKYUQVgbHXPGsADA',
    },
    photos: [
      {
        src: ASSETS.clinicConsultation,
        alt: 'Ruhige Beratung und Befundbesprechung in der Praxis',
        caption: 'Persönliche Diagnostik & Beratung vor Ort',
      },
      {
        src: `${R2_BASE}/patienten/patienten-kind-mundatmung-01.webp`,
        alt: 'Kindliche Atmung und Entwicklung im Blick',
        caption: 'Frühzeitiger Blick auf Nasenatmung und Entwicklung',
      },
      {
        src: `${R2_BASE}/kurse-workshop/workshop-tischgespraech-kleingruppe.webp`,
        alt: 'Interdisziplinärer fachlicher Austausch',
        caption: 'Abgestimmte Zusammenarbeit der Fachrichtungen',
      },
    ],
    offers: [
      {
        title: 'Säuglinge',
        text: 'Frühförderung von Nasenatmung sowie Training von Mund- und Gesichtsmuskulatur für einen gesunden Start ins Leben.',
        to: '/patienten/#babys',
      },
      {
        title: 'Kinder',
        text: 'Myofunktionelle Therapie fördert Nasenatmung, gesunden Schlaf und unterstützt eine natürliche Kiefer- und Zahnentwicklung.',
        to: '/patienten/#kinder',
      },
      {
        title: 'Jugendliche',
        text: 'Atemtraining für gleichmäßige und ruhige Atmung, welche Muskelaktivität, effektive Koordination und Stabilität unterstützt.',
        to: '/patienten/#kinder',
      },
      {
        title: 'Erwachsene',
        text: 'Mehr Lebensqualität durch gesunde Kieferfunktion, ruhigen und tiefen Schlaf, bessere Atmung sowie bewusste Ernährung.',
        to: '/patienten/#erwachsene',
      },
    ],
    platformTitle: 'Open Airway Plattform Dachau',
    disciplines: [
      {
        discipline: 'Zahnheilkunde & Kieferorthopädie',
        partnerName: 'Kompetenzteam für Zahnheilkunde',
        logo: `${R2_STANDORTE}/dachau/partner-kompetenzteam-zahnheilkunde.webp`,
        surfaceBg: 'bg-white',
      },
      {
        discipline: 'HNO',
        partnerName: 'Dres. Rother & Kollegen',
        logo: `${R2_STANDORTE}/dachau/partner-hno-dres-rother.webp`,
        surfaceBg: 'bg-white',
      },
      {
        discipline: 'Hebammen',
        partnerName: 'Katrin Andrä',
        logo: `${R2_STANDORTE}/dachau/partner-hebamme-katrin-andrae.webp`,
        surfaceBg: 'bg-white',
      },
      {
        discipline: 'Orthopädie',
        partnerName: 'Eric Fischer · Praxis für Orthopädie',
        logo: `${R2_STANDORTE}/dachau/partner-orthopaedie-eric-fischer.webp`,
        surfaceBg: 'bg-white',
      },
      {
        discipline: 'Osteopathie',
        partnerName: 'Osteopathie Kristina Lenz',
        logo: `${R2_STANDORTE}/dachau/partner-osteopathie-kristina-lenz.webp`,
        surfaceBg: 'bg-[#132C2B]',
      },
    ],
    flyers: [
      {
        category: 'Kleinkinder',
        title: 'Gesunder Start ins Leben – Frühförderung von Nasenatmung',
        image: `${R2_STANDORTE}/flyer/flyer-1.webp`,
        pdfUrl: 'https://open-airway.de/wp-content/uploads/2026/10/Kids-Intra.pdf',
      },
      {
        category: 'Kleinkinder',
        title: 'Gesunder Start ins Leben: Schnuller? – Die Basis für gesunde Atmung beginnt im Babyalter',
        image: `${R2_STANDORTE}/flyer/flyer-2.webp`,
        pdfUrl: 'https://open-airway.de/wp-content/uploads/2026/10/Baby-Training.pdf',
      },
      {
        category: 'Kinder',
        title: 'Richtig atmen, gut schlafen – Myofunktionelle Therapie für Kinder',
        image: `${R2_STANDORTE}/flyer/flyer-3.webp`,
        pdfUrl: 'https://open-airway.de/wp-content/uploads/2026/10/Myo-Kids-Training.pdf',
      },
      {
        category: 'Jugendliche & Erwachsene',
        title: 'Bewusst(er) atmen – Atemtraining für Jugendliche und Erwachsene',
        image: `${R2_STANDORTE}/flyer/flyer-4.webp`,
        pdfUrl: 'https://open-airway.de/wp-content/uploads/2026/10/Training-J-E.pdf',
      },
      {
        category: 'Erwachsene',
        title: 'Kiefer neu gedacht – Ihr Kauorgan steht im Mittelpunkt',
        image: `${R2_STANDORTE}/flyer/flyer-5.webp`,
        pdfUrl: 'https://open-airway.de/wp-content/uploads/2026/10/Funktion.pdf',
      },
      {
        category: 'Erwachsene',
        title: 'Endlich besser schlafen – Ihre Atmung steht im Mittelpunkt',
        image: `${R2_STANDORTE}/flyer/flyer-6.webp`,
        pdfUrl: 'https://open-airway.de/wp-content/uploads/2026/10/Schnarchen.pdf',
      },
    ],
  },
  hamburg: {
    key: 'hamburg',
    city: 'Hamburg',
    pageTitle: 'Open Airway Hamburg · Partnerstandort & Termine',
    metaDescription:
      'Open Airway Hamburg: Begleitung für Kinder, Jugendliche und Erwachsene — Praxis für Zahnheilkunde Dr. Müller | Dr. Bethge, Partnernetzwerk, Flyer und Kurstermine.',
    logoWhite: `${R2_STANDORTE}/hamburg/logo-open-airway-hamburg-weiss.webp`,
    welcomeText:
      'Schön, dass Sie hier sind! Richtige Atmung ist die Basis für erholsamen Schlaf, und guter Schlaf ist die Grundlage für alle Lebensfunktionen. In Hamburg begleiten wir Kinder, Jugendliche und Erwachsene dabei, richtig zu atmen und besser zu schlafen: mit einer gründlichen Diagnostik und einer abgestimmten Behandlung durch Fachleute, die Hand in Hand arbeiten.',
    contact: {
      practiceName: 'Praxis für Zahnheilkunde Dr. Müller | Dr. Bethge',
      street: 'Johannisbollwerk 19',
      zipCity: '20459 Hamburg',
      phone: '+49 (0)40 – 433839',
      phoneHref: 'tel:+4940433839',
      email: 'hamburg@open-airway.de',
      mapsUrl: 'https://g.co/kgs/3CBrXHq',
    },
    photos: [
      {
        src: ASSETS.hamburgSprechzimmer,
        alt: 'Sprechzimmer in der Praxis für Zahnheilkunde am Johannisbollwerk in Hamburg',
        caption: 'Praxisräume am Johannisbollwerk',
      },
      {
        src: `${R2_BASE}/kurse-hamburg/hamburg-beratung-familie-demo.webp`,
        alt: 'Aufklärung und gemeinsame Beratung in Hamburg',
        caption: 'Verständliche Aufklärung für Familien und Erwachsene',
      },
      {
        src: `${R2_BASE}/kurse-hamburg/hamburg-hafen-panorama.webp`,
        alt: 'Hamburger Hafen in direkter Nähe zum Standort Johannisbollwerk',
        caption: 'Standort direkt zwischen Hafen und Landungsbrücken',
      },
    ],
    offers: [
      {
        title: 'Kinder',
        text: 'Myofunktionelle Therapie fördert Nasenatmung, gesunden Schlaf und unterstützt eine natürliche Kiefer- und Zahnentwicklung.',
        to: '/patienten/#kinder',
      },
      {
        title: 'Jugendliche',
        text: 'Atemtraining für gleichmäßige und ruhige Atmung, welche Muskelaktivität, effektive Koordination und Stabilität unterstützt.',
        to: '/patienten/#kinder',
      },
      {
        title: 'Erwachsene',
        text: 'Mehr Lebensqualität durch gesunde Kieferfunktion, ruhigen und tiefen Schlaf, bessere Atmung sowie bewusste Ernährung.',
        to: '/patienten/#erwachsene',
      },
    ],
    platformTitle: 'Open Airway Plattform Hamburg',
    disciplines: [
      {
        discipline: 'Zahnheilkunde & Kieferorthopädie',
        partnerName: 'Dr. Müller | Dr. Bethge · Praxis für Zahnheilkunde',
        logo: `${R2_STANDORTE}/hamburg/partner-zahnheilkunde-mueller-bethge.webp`,
        surfaceBg: 'bg-white',
      },
      {
        discipline: 'HNO',
        partnerName: 'HNO Praxis Neuer Wall',
        logo: `${R2_STANDORTE}/hamburg/partner-hno-neuer-wall.webp`,
        surfaceBg: 'bg-[#468E8B]',
      },
      {
        discipline: 'Neurofeedback Training',
        partnerName: 'Lingens Institut für Verhaltens- und Lernstrategien',
        logo: `${R2_STANDORTE}/hamburg/partner-lingens-neurofeedback.webp`,
        surfaceBg: 'bg-white',
      },
      {
        discipline: 'Kinder- & Jugendmedizin',
        partnerName: 'Lingens & MacGowan · Praxisinstitut',
        logo: `${R2_STANDORTE}/hamburg/partner-kinder-jugendmedizin.webp`,
        surfaceBg: 'bg-white',
      },
      {
        discipline: 'Osteopathie',
        partnerName: 'Jörg Hügel · Heilpraktiker',
        logo: `${R2_STANDORTE}/hamburg/partner-osteopathie-joerg-huegel.webp`,
        surfaceBg: 'bg-[#C4D6DF]',
      },
    ],
    flyers: [
      {
        category: 'Kinder',
        title: 'Richtig atmen, gut schlafen – Myofunktionelle Therapie für Kinder',
        image: `${R2_STANDORTE}/flyer/flyer-3.webp`,
        pdfUrl: 'https://open-airway.de/wp-content/uploads/2026/10/MyoKidsfinal.pdf',
      },
      {
        category: 'Jugendliche & Erwachsene',
        title: 'Bewusst(er) atmen – Atemtraining für Jugendliche und Erwachsene',
        image: `${R2_STANDORTE}/flyer/flyer-4.webp`,
        pdfUrl: 'https://open-airway.de/wp-content/uploads/2026/10/AtemtrainingErwachsene.pdf',
      },
      {
        category: 'Erwachsene',
        title: 'Kiefer neu gedacht – Ihr Kauorgan steht im Mittelpunkt',
        image: `${R2_STANDORTE}/flyer/flyer-5.webp`,
        pdfUrl: 'https://open-airway.de/wp-content/uploads/2026/10/Funktion_final.pdf',
      },
      {
        category: 'Erwachsene',
        title: 'Endlich besser schlafen – Ihre Atmung steht im Mittelpunkt',
        image: `${R2_STANDORTE}/flyer/flyer-6.webp`,
        pdfUrl: 'https://open-airway.de/wp-content/uploads/2026/10/Schnarchenfinal.pdf',
      },
      {
        category: 'Erwachsene · Be Fit',
        title: 'Be Fit: Ernährung neu gedacht – Für mehr Gesundheit',
        image: `${R2_STANDORTE}/flyer/flyer-7.webp`,
        pdfUrl: 'https://open-airway.de/wp-content/uploads/2026/10/BeFIt.pdf',
      },
    ],
  },
};

export const StandortDetailPage: React.FC<StandortDetailPageProps> = ({ standort }) => {
  const { courses } = useAcademy();
  const cfg = STANDORT_CONFIG[standort];

  useEffect(() => {
    document.title = cfg.pageTitle;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', cfg.metaDescription);
  }, [cfg.pageTitle, cfg.metaDescription]);

  const localCourses = useMemo(() => {
    const cityLower = cfg.city.toLowerCase();
    return courses.filter(
      (c) =>
        c.location.toLowerCase().includes(cityLower) ||
        c.venueName.toLowerCase().includes(cityLower) ||
        c.venueAddress.toLowerCase().includes(cityLower)
    );
  }, [courses, cfg.city]);

  const nearbyCourses = useMemo(() => {
    if (localCourses.length > 0 || !cfg.nearbyCity) return [];
    const near = cfg.nearbyCity.toLowerCase();
    return courses.filter((c) => c.location.toLowerCase().includes(near));
  }, [courses, localCourses.length, cfg.nearbyCity]);

  return (
    <div className="bg-[#FBF9F5]">
      {/* Hero mit Logo, Willkommenstext und direktem Kontaktkasten */}
      <section className="oa-subpage-hero pt-12 pb-16 sm:pt-16 sm:pb-20 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/standorte/"
            className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-[#C3D1E1] hover:text-white transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" strokeWidth={1.75} />
            <span>Alle Standorte &amp; Partner</span>
          </Link>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-7 space-y-6">
              <img
                src={cfg.logoWhite}
                alt={`Open Airway ${cfg.city}`}
                className="h-14 sm:h-16 w-auto object-contain"
              />
              <div>
                <div className="text-xs font-medium uppercase tracking-[0.18em] text-[#9CC2E0]">
                  Open Airway Partner · Kompetenz für Schlaf &amp; Atmung
                </div>
                <span className="oa-accent-rule mt-3" aria-hidden="true" />
              </div>
              <h1 className="font-display text-3xl sm:text-5xl font-bold text-white tracking-tight leading-[1.08]">
                Willkommen bei Open Airway {cfg.city}
              </h1>
              <p className="text-base sm:text-lg text-[#C9D6E6] leading-relaxed max-w-2xl">
                {cfg.welcomeText}
              </p>
            </div>

            {/* Direkter Kontakt & Anschrift */}
            <aside className="lg:col-span-5">
              <div className="rounded-2xl border border-white/15 bg-[#0B1E36]/75 backdrop-blur-md p-6 sm:p-8 space-y-5">
                <div className="text-xs font-bold uppercase tracking-[0.16em] text-airway-sun">
                  Kontakt vor Ort
                </div>
                <div>
                  <h2 className="font-display text-xl font-bold text-white leading-snug">
                    {cfg.contact.practiceName}
                  </h2>
                  {cfg.contact.contactPerson && (
                    <p className="text-sm text-[#C9D6E6] mt-1">Ansprechpartnerin: {cfg.contact.contactPerson}</p>
                  )}
                </div>

                <div className="space-y-3 text-sm text-[#E2ECF7] pt-2 border-t border-white/10">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-[#9CC2E0] mt-0.5 flex-shrink-0" strokeWidth={1.5} />
                    <div>
                      <div>{cfg.contact.street}</div>
                      <div>{cfg.contact.zipCity}</div>
                    </div>
                  </div>
                  <a
                    href={cfg.contact.phoneHref}
                    className="flex items-center gap-3 hover:text-white transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#9CC2E0] flex-shrink-0" strokeWidth={1.5} />
                    <span>{cfg.contact.phone}</span>
                  </a>
                  <a
                    href={`mailto:${cfg.contact.email}`}
                    className="flex items-center gap-3 hover:text-white transition-colors"
                  >
                    <Mail className="w-4 h-4 text-[#9CC2E0] flex-shrink-0" strokeWidth={1.5} />
                    <span>{cfg.contact.email}</span>
                  </a>
                </div>

                <div className="pt-2 flex flex-wrap gap-3">
                  <a
                    href={cfg.contact.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-airway-sun hover:bg-airway-sunDeep text-[#13253F] font-bold text-sm px-5 py-3 transition-colors"
                  >
                    <span>Anfahrt (Google Maps)</span>
                    <ExternalLink className="w-4 h-4" strokeWidth={1.75} />
                  </a>
                  <a
                    href={`mailto:${cfg.contact.email}`}
                    className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/[0.06] hover:bg-white hover:text-[#13253F] text-white font-bold text-sm px-5 py-3 transition-colors"
                  >
                    <span>E-Mail schreiben</span>
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Ruhige Einblicke / Bilder */}
      <section className="py-16 sm:py-20 bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {cfg.photos.map((photo) => (
              <figure
                key={photo.src}
                className="overflow-hidden rounded-2xl bg-[#FBF9F5] border border-slate-200/80 flex flex-col"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100">
                  <img src={photo.src} alt={photo.alt} className="w-full h-full object-cover" loading="lazy" />
                </div>
                <figcaption className="px-5 py-3.5 text-xs sm:text-sm text-slate-600">{photo.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Kurstermine am jeweiligen Standort (übersichtlich & dynamisch) */}
      <section className="py-16 sm:py-20 bg-[#FBF9F5] border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <span className="editorial-eyebrow">Fortbildungen vor Ort</span>
              <span className="oa-accent-rule oa-accent-rule--ink mt-3" aria-hidden="true" />
              <h2 className="mt-5 font-display text-2xl sm:text-3xl font-bold text-[#181716]">
                Kurstermine in {cfg.city}
              </h2>
            </div>
            <Link
              to="/kurse/"
              className="text-sm font-bold text-[#2B4C6F] hover:underline inline-flex items-center gap-1.5"
            >
              <span>Alle Kurse im Überblick</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
            </Link>
          </div>

          {localCourses.length > 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200/90 divide-y divide-slate-200">
              {localCourses.map((c) => (
                <div
                  key={c.id}
                  className="p-6 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-5"
                >
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-3 text-xs font-bold uppercase tracking-wider text-[#2B4C6F]">
                      <span>{c.moduleNumber}</span>
                      <span className="text-slate-300">·</span>
                      <span className="inline-flex items-center gap-1.5 text-slate-700 normal-case tracking-normal font-semibold">
                        <Calendar className="w-3.5 h-3.5 text-[#3E92CA]" />
                        {c.dates}
                      </span>
                    </div>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-[#181716]">{c.title}</h3>
                    <p className="text-sm text-slate-600">
                      Veranstaltungsort: {c.venueName}, {c.venueAddress} · {c.priceLabel}
                    </p>
                  </div>
                  <Link to={`/kurse/#${c.id}`} className="btn-primary-tactile whitespace-nowrap self-start lg:self-center">
                    <span>Kurs ansehen &amp; anmelden</span>
                    <ArrowRight className="w-4 h-4 text-[#64B2E4]" />
                  </Link>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-slate-200/90 p-6 sm:p-8 space-y-5">
              <div className="space-y-1">
                <h3 className="font-display text-lg font-bold text-[#181716]">
                  Aktuell sind keine Kurse direkt in {cfg.city} geplant.
                </h3>
                {nearbyCourses.length > 0 && (
                  <p className="text-sm text-slate-600">
                    Die nächsten Termine finden ganz in der Nähe in {cfg.nearbyCity} statt:
                  </p>
                )}
              </div>
              {nearbyCourses.length > 0 && (
                <div className="border-t border-slate-100 divide-y divide-slate-100">
                  {nearbyCourses.slice(0, 2).map((c) => (
                    <div
                      key={c.id}
                      className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div>
                        <div className="text-xs font-bold text-[#2B4C6F]">
                          {c.moduleNumber} · {c.dates} · {c.venueName}, {c.location}
                        </div>
                        <div className="font-bold text-sm text-[#181716] mt-0.5">{c.title}</div>
                      </div>
                      <Link
                        to={`/kurse/#${c.id}`}
                        className="text-xs font-bold text-[#2B4C6F] hover:underline inline-flex items-center gap-1 whitespace-nowrap"
                      >
                        <span>Details &amp; Anmeldung</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Gut zu wissen (dezente Gelb-Fläche als Akzent) + Therapie-Angebot */}
      <section className="py-20 sm:py-24 bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={fadeUp}
            className="rounded-3xl bg-airway-sunSoft border border-airway-sun/65 p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
          >
            <div className="lg:col-span-5 space-y-3">
              <div className="text-xs font-bold uppercase tracking-[0.16em] text-airway-sunInk">
                Gut zu wissen
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#181716] leading-snug">
                Warum schlafen Sie nicht gut, und woher kommt das?
              </h2>
              <p className="text-sm sm:text-base text-slate-700">
                Vielleicht erkennen Sie sich in einer dieser Fragen wieder.
              </p>
            </div>
            <div className="lg:col-span-7 space-y-5">
              <ul className="space-y-3 text-base font-medium text-[#181716]">
                <li className="border-b border-airway-sun/45 pb-3">
                  Atmen Sie oder Ihr Kind häufig durch den Mund, auch nachts?
                </li>
                <li className="border-b border-airway-sun/45 pb-3">
                  Schnarchen Sie oder wachen Sie morgens müde auf, obwohl Sie lange geschlafen haben?
                </li>
                <li className="pb-1">
                  Knirschen Sie nachts mit den Zähnen oder haben Sie Verspannungen?
                </li>
              </ul>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <span className="text-sm text-slate-700 mr-1">Hier finden Sie die wichtigsten Hintergründe:</span>
                <Link to="/patienten/#ursachen" className="btn-primary-tactile text-xs py-2.5 px-4">
                  <span>Ursachen &amp; Symptome</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#64B2E4]" />
                </Link>
              </div>
            </div>
          </motion.div>

          {/* Altersgruppen-Angebot */}
          <div>
            <div className="max-w-2xl mb-10">
              <span className="editorial-eyebrow">Patienteninformation</span>
              <span className="oa-accent-rule oa-accent-rule--ink mt-3" aria-hidden="true" />
              <h2 className="mt-5 font-display text-3xl font-bold text-[#181716]">
                Für wen wir in {cfg.city} da sind
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {cfg.offers.map((offer) => (
                <div
                  key={offer.title}
                  className="bg-[#FBF9F5] rounded-2xl border border-slate-200/90 p-7 flex flex-col justify-between gap-5"
                >
                  <div className="space-y-2.5">
                    <h3 className="font-display text-xl font-bold text-[#181716]">{offer.title}</h3>
                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed">{offer.text}</p>
                  </div>
                  <Link
                    to={offer.to}
                    className="self-start inline-flex items-center gap-1.5 text-sm font-bold text-[#2B4C6F] hover:underline"
                  >
                    <span>Mehr dazu</span>
                    <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Open Airway Plattform – Fachbereiche & Logos */}
      <section className="py-20 sm:py-24 bg-[#FBF9F5] border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <span className="editorial-eyebrow">Interdisziplinäres Netzwerk</span>
            <span className="oa-accent-rule oa-accent-rule--ink mt-3" aria-hidden="true" />
            <h2 className="mt-5 font-display text-3xl sm:text-4xl font-bold text-[#181716]">
              {cfg.platformTitle}
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              Wir arbeiten vor Ort zusammen, abgestimmt auf die Bedürfnisse unserer Patienten.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {cfg.disciplines.map((d) => (
              <div
                key={d.discipline}
                className="bg-white rounded-2xl border border-slate-200/90 p-6 flex flex-col justify-between gap-4 shadow-subtle"
              >
                <div
                  className={`h-24 rounded-xl border border-slate-200/70 px-4 flex items-center justify-center overflow-hidden ${
                    d.surfaceBg || 'bg-white'
                  }`}
                >
                  <img
                    src={d.logo}
                    alt={d.partnerName}
                    className="max-h-16 w-auto max-w-full object-contain"
                    loading="lazy"
                  />
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-[#2B4C6F]">{d.discipline}</div>
                  <div className="font-bold text-sm text-[#181716] mt-1">{d.partnerName}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Flyer Download */}
      <section className="py-20 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <span className="editorial-eyebrow">Informationsmaterial</span>
            <span className="oa-accent-rule oa-accent-rule--ink mt-3" aria-hidden="true" />
            <h2 className="mt-5 font-display text-3xl sm:text-4xl font-bold text-[#181716]">
              Flyer Download
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Kompakte Patientenflyer von Open Airway {cfg.city} als PDF zum Lesen und Weitergeben.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {cfg.flyers.map((f) => (
              <a
                key={f.pdfUrl}
                href={f.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-[#FBF9F5] hover:bg-white rounded-2xl border border-slate-200/90 p-5 flex flex-col justify-between gap-5 transition-colors"
              >
                <div className="space-y-4">
                  <div className="aspect-[518/469] rounded-xl overflow-hidden bg-slate-100 border border-slate-200/60">
                    <img
                      src={f.image}
                      alt={f.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                      loading="lazy"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <div className="text-xs font-bold uppercase tracking-wider text-[#2B4C6F]">{f.category}</div>
                    <h3 className="font-display text-base font-bold text-[#181716] leading-snug">{f.title}</h3>
                  </div>
                </div>

                <div className="inline-flex items-center gap-2 text-xs font-bold text-[#13253F] group-hover:underline">
                  <Download className="w-4 h-4 text-[#2B4C6F]" strokeWidth={1.5} />
                  <span>PDF herunterladen</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default StandortDetailPage;
