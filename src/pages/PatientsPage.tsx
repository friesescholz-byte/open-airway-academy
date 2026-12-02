import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Activity,
  AlertCircle,
  ArrowRight,
  Baby,
  Brain,
  CheckCircle2,
  ChevronDown,
  Ear,
  Flame,
  HeartPulse,
  HelpCircle,
  Moon,
  Scale,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Wind,
} from 'lucide-react';
import { ASSETS } from '../constants/assets';
import { AcademyHeroButton } from '../components/shared/AcademyHeroButton';
import { PracticeFinderSection } from '../components/shared/PracticeFinderSection';

const patEase = [0.22, 1, 0.36, 1] as const;

export const PatientsPage: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [symptomTab, setSymptomTab] = useState<'babys' | 'kinder' | 'erwachsene'>('kinder');

  const scrollToId = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const patientFaqs = [
    {
      q: 'Warum ist ständige Mundatmung bei meinem Kind ein Warnsignal?',
      a: 'Die Nase filtert, erwärmt und befeuchtet die Luft und bildet Stickoxid für die Sauerstoffaufnahme. Bei Mundatmung trocknen Schleimhäute aus, die Zunge sinkt vom Gaumen ab, der Oberkiefer wächst zu schmal und der Schlaf wird unruhig.',
    },
    {
      q: 'Was hat Schnarchen oder Schlafapnoe mit dem Zahnarzt zu tun?',
      a: 'Kieferform, Zungenlage und Rachen bilden eine Einheit: Ein schmaler Kiefer oder zurückfallender Unterkiefer verengt nachts den Luftweg. Rund jeder dritte Schnarcher hat eine Schlafapnoe — genau diese Engstellen prüfen zertifizierte Open Airway Praxen.',
    },
    {
      q: 'Ab welchem Alter lohnt sich eine Untersuchung?',
      a: 'Schon im Babyalter (0–3 Jahre) bei Stillproblemen, verkürztem Zungenband oder offenem Mund sowie ab 3–8 Jahren im Milchgebiss. Je früher das Kieferwachstum genutzt wird, desto einfacher lassen sich Engstellen vermeiden.',
    },
    {
      q: 'Wie hängen Gewicht, Stoffwechsel und nächtliche Atmung zusammen?',
      a: 'Fett lagert sich auch unsichtbar an Zunge, Rachen und Zwerchfell ab und verengt den Atemweg im Schlaf. Das Be Fit 4-Phasen-Programm baut dieses Fett gezielt ab, ohne Muskelmasse oder Grundumsatz zu senken.',
    },
  ];

  return (
    <div className="bg-[#FBF9F5] text-[#181716]">
      {/* =================================================================== */}
      {/* 1. HERO FÜR PATIENTEN & ELTERN (BLAU + FESTSTEHENDES BILD + 1 CTA)  */}
      {/* =================================================================== */}
      <section className="relative pt-12 sm:pt-16 lg:pt-20 pb-36 sm:pb-44 overflow-hidden bg-[#0E1E38] text-white">
        {/* Eigenständiges Schlaf- & Nasenatmungs-Motiv, am Desktop feststehend */}
        <div className="absolute inset-0 pointer-events-none select-none z-0 overflow-hidden" aria-hidden="true">
          <div
            className="hidden lg:block absolute inset-0 bg-cover bg-no-repeat lg:bg-fixed"
            style={{
              backgroundImage: `url(${ASSETS.heroPatientSleep})`,
              backgroundPosition: '70% center',
              opacity: 0.78,
            }}
          />
          <div
            className="lg:hidden absolute inset-0 bg-cover bg-no-repeat"
            style={{
              backgroundImage: `url(${ASSETS.heroPatientSleepMobile})`,
              backgroundPosition: '72% 100%',
              opacity: 0.70,
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(96deg, rgba(14,30,56,0.97) 0%, rgba(14,30,56,0.88) 40%, rgba(14,30,56,0.44) 70%, rgba(14,30,56,0.18) 100%)',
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

        {/* Hauchzarte Airflow-Führungslinie & Eckring (lässt das Patientenmotiv komplett atmen) */}
        <div
          className="hidden lg:block absolute right-0 top-0 bottom-0 w-[64%] xl:w-[60%] 2xl:w-[56%] pointer-events-none z-[5] overflow-hidden opacity-[0.22]"
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 1000 1000"
            preserveAspectRatio="none"
            className="w-full h-full"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M 210,0 C 142,205 114,430 152,645 C 185,830 254,940 306,1000"
              stroke="#9CC2E0"
              strokeOpacity="0.45"
              strokeWidth="1.5"
              strokeDasharray="9 7"
            />
            <circle cx="892" cy="142" r="98" stroke="rgba(255,255,255,0.22)" strokeWidth="1.25" />
            <circle cx="892" cy="142" r="56" stroke="rgba(252,220,52,0.4)" strokeWidth="1.4" />
          </svg>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: patEase }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start"
          >
            <div className="lg:col-span-7 space-y-6 lg:space-y-7 lg:pt-4">
              <div>
                <div className="text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.16em] text-[#9CC2E0]">
                  Verständliche Aufklärung für Patienten &amp; Eltern
                </div>
                <span className="oa-accent-rule mt-3" aria-hidden="true" />
              </div>

              <h1 className="font-display text-[40px] sm:text-[54px] lg:text-[60px] xl:text-[66px] font-extrabold text-white tracking-[-0.03em] leading-[1.03]">
                Richtig atmen. Erholsam schlafen.{' '}
                <span className="text-airway-sun">Ursachen erkennen.</span>
              </h1>

              <p className="text-[16px] sm:text-[18px] text-[#C9D6E6] leading-[1.65] max-w-[540px]">
                Schnarchen, offener Mund, Tagesmüdigkeit oder Zähneknirschen haben oft dieselbe Ursache: verengte Atemwege. Unsere Schaubilder zeigen Ihnen auf einen Blick, wie alles zusammenhängt.
              </p>

              <div className="pt-2">
                <AcademyHeroButton
                  to="/patienten/#praxisfinder"
                  onClick={() => scrollToId('praxisfinder')}
                  text="Zertifizierte Praxis finden"
                />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Nahtloser Airflow-Übergang in die Patientensektion (#EDF4FA) */}
        <div className="absolute inset-x-0 bottom-0 h-28 sm:h-36 pointer-events-none select-none z-10 overflow-hidden" aria-hidden="true">
          <svg
            viewBox="0 0 1440 160"
            preserveAspectRatio="none"
            className="w-full h-full"
            fill="none"
          >
            <defs>
              <linearGradient id="patHeroWave1" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#64B2E4" stopOpacity="0" />
                <stop offset="28%" stopColor="#64B2E4" stopOpacity="0.48" />
                <stop offset="56%" stopColor="#FCDC34" stopOpacity="0.45" />
                <stop offset="82%" stopColor="#8AC8EE" stopOpacity="0.42" />
                <stop offset="100%" stopColor="#2B4C6F" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="patHeroWave2" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#8AC8EE" stopOpacity="0" />
                <stop offset="42%" stopColor="#BAE6FD" stopOpacity="0.62" />
                <stop offset="72%" stopColor="#FCDC34" stopOpacity="0.34" />
                <stop offset="100%" stopColor="#64B2E4" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="patHeroWaveMist" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#8AC8EE" stopOpacity="0.14" />
                <stop offset="100%" stopColor="#EDF4FA" stopOpacity="0" />
              </linearGradient>
            </defs>

            <path
              d="M 0,68 C 340,136 740,14 1110,64 C 1270,86 1375,78 1440,58 L 1440,160 L 0,160 Z"
              fill="url(#patHeroWaveMist)"
            />
            <path
              d="M 0,94 C 350,146 730,36 1095,80 C 1265,100 1375,92 1440,74 L 1440,161 L 0,161 Z"
              fill="#EDF4FA"
            />
            <path
              d="M -40,86 C 320,142 715,28 1095,74 C 1270,95 1380,86 1480,66"
              stroke="url(#patHeroWave1)"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            <path
              d="M -40,86 C 320,142 715,28 1095,74 C 1270,95 1380,86 1480,66"
              stroke="url(#patHeroWave2)"
              strokeWidth="2.1"
              strokeLinecap="round"
              className="hero-airway-pulse"
            />
            <path
              d="M -40,66 C 335,126 730,12 1115,58 C 1280,78 1385,72 1480,52"
              stroke="url(#patHeroWave1)"
              strokeWidth="1.15"
              strokeLinecap="round"
              opacity="0.55"
              className="hero-airway-pulse-slow"
            />
          </svg>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 2. URSACHEN & SCHAUBILD 1: NASENATMUNG VS. MUNDATMUNG (GROSSE SCHRIFT) */}
      {/* =================================================================== */}
      <section
        id="ursachen"
        className="relative py-16 sm:py-22 bg-[#EDF4FA] border-b border-[#D8E6F2] overflow-hidden scroll-mt-20"
      >
        {/* Anatomisches Profil- & Atemwegs-Wasserzeichen im Hintergrund */}
        <div
          className="pointer-events-none select-none absolute inset-0 overflow-hidden z-0"
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 1440 900"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full object-cover opacity-90"
            preserveAspectRatio="xMidYMid slice"
          >
            <path
              d="M -80,180 C 320,80 760,280 1520,120"
              stroke="#2B4C6F"
              strokeOpacity="0.09"
              strokeWidth="1.5"
            />
            <path
              d="M -80,740 C 420,620 920,820 1520,660"
              stroke="#3E92CA"
              strokeOpacity="0.12"
              strokeWidth="1.5"
              strokeDasharray="8 8"
            />
            <g transform="translate(940, 60)" stroke="#1D3B5E" fill="none">
              <circle cx="240" cy="300" r="240" strokeOpacity="0.08" strokeWidth="1.4" />
              <circle
                cx="240"
                cy="300"
                r="175"
                stroke="#3E92CA"
                strokeOpacity="0.12"
                strokeWidth="1.2"
                strokeDasharray="6 6"
              />
              <path
                d="M 180,90 C 125,105 95,155 90,210 C 85,245 55,280 52,300 C 50,315 72,324 80,335 C 72,348 68,360 76,372 C 70,384 74,398 88,406 C 85,435 92,462 125,472 C 168,484 220,470 250,495"
                strokeOpacity="0.15"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <path
                d="M 25,288 C 75,282 135,286 185,315 C 228,340 248,395 250,485"
                stroke="#3E92CA"
                strokeOpacity="0.22"
                strokeWidth="3"
                strokeDasharray="7 6"
              />
            </g>
          </svg>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.55, ease: patEase }}
            className="max-w-3xl space-y-3"
          >
            <span className="editorial-eyebrow">1. Ursachen einfach erklärt</span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-extrabold text-[#13294B] leading-[1.08]">
              Das Grundprinzip: Warum die Nase den Kiefer und den Schlaf steuert.
            </h2>
            <p className="text-base sm:text-lg text-[#3E4F65] leading-relaxed">
              Dieses Schaubild zeigt Schritt für Schritt, was im Körper passiert, wenn wir durch die Nase oder durch den Mund atmen:
            </p>
          </motion.div>

          {/* VERGLEICHS-SCHEMA 1: NASENATMUNG VS. MUNDATMUNG IM DIREKTEN GEGENÜBER */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-stretch">
            {/* Linke Spalte: Gesunde Nasenatmung */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, ease: patEase }}
              className="oa-hover-card bg-white rounded-3xl border border-[#BFD9EE] shadow-subtle overflow-hidden flex flex-col"
            >
              <div className="aspect-[16/9] w-full overflow-hidden bg-[#E5EFF7]">
                <img
                  src={ASSETS.patientSleep}
                  alt="Ruhiger Schlaf bei geschlossenen Lippen durch gesunde Nasenatmung"
                  className="oa-hover-img w-full h-full object-cover object-center"
                  loading="lazy"
                />
              </div>

              <div className="p-6 sm:p-8 flex-1 flex flex-col">
                <div className="pb-5 border-b border-slate-100 space-y-2.5">
                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-[#2B4C6F] text-white text-xs font-extrabold uppercase tracking-wider">
                    <Wind className="w-3.5 h-3.5 text-[#8AC8EE]" />
                    Idealfall · Gesunde Nasenatmung (Tag &amp; Nacht)
                  </span>
                  <h3 className="font-display text-2xl font-extrabold text-[#13294B] leading-snug">
                    Mund geschlossen · Luft strömt ruhig durch die Nase
                  </h3>
                </div>

                <ol className="mt-5 space-y-3 flex-1">
                  {[
                    { nr: '1', label: 'Atmung', t: 'Nase filtert', s: 'Wärmt die Luft & bildet Stickoxid (O₂-Aufnahme).' },
                    { nr: '2', label: 'Zunge', t: 'Zunge oben', s: 'Ruht sanft oben am Gaumen und gibt Halt.' },
                    { nr: '3', label: 'Kiefer', t: 'Breiter Kiefer', s: 'Genug Platz für alle Zähne & weite Nasenwege.' },
                    { nr: '4', label: 'Schlaf', t: 'Tiefer Schlaf', s: 'Ruhiges Gehirn, Erholung & volle Konzentration.' },
                  ].map((item, idx) => (
                    <motion.li
                      key={item.nr}
                      initial={{ opacity: 0, x: -12 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: '-40px' }}
                      transition={{ duration: 0.45, delay: 0.08 * idx, ease: patEase }}
                      className="group relative bg-[#F4F9FD] hover:bg-[#EBF5FC] rounded-2xl p-4 sm:p-5 border border-[#D5E6F4] hover:border-[#64B2E4] hover:-translate-y-0.5 hover:shadow-md transition-all duration-300 flex items-start gap-4"
                    >
                      <div className="flex flex-col items-center flex-shrink-0 pt-0.5">
                        <span className="w-8 h-8 rounded-full bg-[#2B4C6F] group-hover:bg-[#1C334D] group-hover:scale-105 text-white text-xs font-extrabold flex items-center justify-center transition-all duration-300">
                          {item.nr}
                        </span>
                        {idx < 3 && (
                          <span className="w-[1.5px] h-4 bg-[#8AC8EE]/60 group-hover:bg-[#3E92CA] mt-1.5 rounded-full transition-colors duration-300" aria-hidden="true" />
                        )}
                      </div>
                      <div className="min-w-0">
                        <div className="text-[11px] font-bold uppercase tracking-wider text-[#3E92CA] group-hover:text-[#2B4C6F] transition-colors">
                          {item.label}
                        </div>
                        <div className="font-display text-lg font-extrabold text-[#13294B] leading-snug">
                          {item.t}
                        </div>
                        <p className="text-sm sm:text-[15px] text-slate-700 mt-0.5 leading-relaxed">
                          {item.s}
                        </p>
                      </div>
                    </motion.li>
                  ))}
                </ol>
              </div>
            </motion.div>

            {/* Rechte Spalte: Dauerhafte Mundatmung */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, delay: 0.08, ease: patEase }}
              className="oa-hover-card bg-white rounded-3xl border border-airway-sunDeep/55 shadow-subtle overflow-hidden flex flex-col"
            >
              <div className="aspect-[16/9] w-full overflow-hidden bg-[#FDF6DC]">
                <img
                  src="https://pub-b33108412309406a9a941ddc51e9a5b9.r2.dev/open-airway-academy/media/patienten/patienten-kind-mundatmung-02.webp"
                  alt="Schlafendes Kind mit offenem Mund als sichtbares Zeichen einer Mundatmung"
                  className="oa-hover-img w-full h-full object-cover object-center"
                  loading="lazy"
                />
              </div>

              <div className="p-6 sm:p-8 flex-1 flex flex-col">
                <div className="pb-5 border-b border-slate-100 space-y-2.5">
                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-[#13253F] text-white text-xs font-extrabold uppercase tracking-wider">
                    <AlertCircle className="w-3.5 h-3.5 text-airway-sun" />
                    Warnsignal · Bei 2 von 4 Kindern sichtbar
                  </span>
                  <h3 className="font-display text-2xl font-extrabold text-[#181716] leading-snug">
                    Dauerhafte Mundatmung · Die Kettenreaktion
                  </h3>
                </div>

                <ol className="mt-5 space-y-3 flex-1">
                  {[
                    { nr: '1', label: 'Atmung', t: 'Trockene Luft', s: 'Ungefilterte Luft reizt Mandeln & Mittelohr.' },
                    { nr: '2', label: 'Zunge', t: 'Zunge sinkt ab', s: 'Am oberen Gaumen fehlt der formende Gegendruck.' },
                    { nr: '3', label: 'Kiefer', t: 'Schmaler Kiefer', s: 'Hoher Gaumen & eng oder schief stehende Zähne.' },
                    { nr: '4', label: 'Schlaf', t: 'Enger Rachen', s: 'Unruhiger Schlaf, Schnarchen & Tagesmüdigkeit.' },
                  ].map((item, idx) => (
                    <motion.li
                      key={item.nr}
                      initial={{ opacity: 0, x: 12 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: '-40px' }}
                      transition={{ duration: 0.45, delay: 0.08 * idx, ease: patEase }}
                      className="group relative bg-airway-sunSoft hover:bg-[#FFF4BF] rounded-2xl p-4 sm:p-5 border border-airway-sun/55 hover:border-airway-sunDeep hover:-translate-y-0.5 hover:shadow-md transition-all duration-300 flex items-start gap-4"
                    >
                      <div className="flex flex-col items-center flex-shrink-0 pt-0.5">
                        <span className="w-8 h-8 rounded-full bg-[#13253F] group-hover:bg-airway-sun text-airway-sun group-hover:text-[#13253F] group-hover:scale-105 text-xs font-extrabold flex items-center justify-center transition-all duration-300">
                          {item.nr}
                        </span>
                        {idx < 3 && (
                          <span className="w-[1.5px] h-4 bg-airway-sunDeep/55 group-hover:bg-airway-sunDeep mt-1.5 rounded-full transition-colors duration-300" aria-hidden="true" />
                        )}
                      </div>
                      <div className="min-w-0">
                        <div className="text-[11px] font-bold uppercase tracking-wider text-airway-sunInk">
                          {item.label}
                        </div>
                        <div className="font-display text-lg font-extrabold text-[#181716] leading-snug">
                          {item.t}
                        </div>
                        <p className="text-sm sm:text-[15px] text-slate-700 mt-0.5 leading-relaxed">
                          {item.s}
                        </p>
                      </div>
                    </motion.li>
                  ))}
                </ol>
              </div>
            </motion.div>
          </div>

          {/* KLARER EINSTIEG & ÜBERSCHRIFT VOR DEN 4 PROBLEMSTELLUNGEN */}
          <div className="pt-8 space-y-7">
            <div className="max-w-3xl space-y-2.5">
              <span className="editorial-eyebrow">Typische Problemstellungen unserer Patienten</span>
              <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#13294B] leading-[1.1]">
                Mit welchen Beschwerden Patienten zu uns kommen — und wie wir die Ursache finden.
              </h3>
              <p className="text-base sm:text-lg text-[#3E4F65] leading-relaxed">
                Oft spüren Betroffene die Folgen einer verengten Atmung nicht direkt an der Nase, sondern durch schlechten Schlaf, Kopfschmerzen oder Verspannungen im Kiefer:
              </p>
            </div>

            {/* 4 GROSSE BILD-KACHELN IM 2ER-RASTER: DIE 4 AUSLÖSER AUF EINEN BLICK */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                img: ASSETS.patSchlafapnoe,
                tag: 'Schlaf & Sauerstoff',
                title: 'Nächtliche Atempausen (Schlafapnoe)',
                bullets: [
                  'Wiederholtes Stoppen und Starten der Atmung im Schlaf',
                  'Folge: Morgendlicher Kopfschmerz, Tagesmüdigkeit & Bluthochdruck',
                ],
              },
              {
                img: ASSETS.patKauorgan,
                tag: 'Feinste Sensorik · 1/100 mm',
                title: 'Das hochsensible Kauorgan',
                bullets: [
                  'Unsere Zähne spüren feinste Unterschiede von Hundertstel Millimetern',
                  'Fehlbelastungen führen zu Zähneknirschen, Nacken- & Kopfschmerzen',
                ],
              },
              {
                img: ASSETS.patUebergewicht,
                tag: 'Anatomische Engstelle',
                title: 'Übergewicht als Risikofaktor',
                bullets: [
                  'Unsichtbare Fettdepots an Zunge, Rachenwand und Zwerchfell',
                  'Verengen den oberen Luftweg und begünstigen Schnarchen',
                ],
              },
              {
                img: ASSETS.patUrsachen,
                tag: 'Ganzheitlicher Befund',
                title: 'Was wir in der Praxis untersuchen',
                bullets: [
                  'Nasenatmung, Zungenlage, Zungenband, Gaumen & Mandeln',
                  'Kiefergelenk, Mundöffnung, Zahnabrieb sowie Kopf- & Nackenmuskeln',
                ],
              },
            ].map((c, i) => (
              <div
                key={i}
                className="oa-hover-card bg-white rounded-3xl border border-slate-200/90 overflow-hidden shadow-subtle flex flex-col"
              >
                <div className="aspect-[16/9] w-full overflow-hidden bg-slate-100">
                  <img
                    src={c.img}
                    alt={c.title}
                    className="oa-hover-img w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="p-6 sm:p-7 space-y-3 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-xs font-extrabold uppercase tracking-wider text-[#3E92CA]">
                      {c.tag}
                    </span>
                    <h4 className="text-xl sm:text-2xl font-extrabold text-[#13294B] mt-1">{c.title}</h4>
                  </div>
                  <ul className="space-y-2.5 pt-3 border-t border-slate-100 text-[15px] text-slate-700">
                    {c.bullets.map((b, bi) => (
                      <li key={bi} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-[#3E92CA] mt-1 flex-shrink-0" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 3. DOMINO-DIAGRAMM (KOMPENSATION) & SCHNELLER SYMPTOM-CHECK         */}
      {/* =================================================================== */}
      <section className="py-20 sm:py-24 bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="space-y-6">
            <div className="max-w-2xl">
              <span className="editorial-eyebrow">Diagramm · Warum Beschwerden wandern</span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#13294B] mt-1">
                Der Domino-Effekt vom Baby bis zum Erwachsenen
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {[
                {
                  step: 'Stufe 1 · Babys & Kinder',
                  title: 'Falsches Muster startet',
                  points: [
                    'Offener Mund & chronische Mundatmung',
                    'Zunge liegt zu tief → der Kiefer wächst schmal',
                  ],
                  bar: 'border-t-4 border-t-[#64B2E4]',
                },
                {
                  step: 'Stufe 2 · Jugendliche',
                  title: 'Körper gleicht aus (Kompensation)',
                  points: [
                    'Kopf schiebt nach vorn, um den Luftweg zu öffnen',
                    'Nacken-, Kau- und Gesichtsmuskeln verspannen',
                  ],
                  bar: 'border-t-4 border-t-[#3E92CA]',
                },
                {
                  step: 'Stufe 3 · Erwachsene',
                  title: 'Reserve ist aufgebraucht',
                  points: [
                    'Schnarchen, Schlafapnoe & chronische Müdigkeit',
                    'Zähneknirschen, Kiefergelenk- & Kopfschmerz',
                  ],
                  bar: 'border-t-4 border-t-[#13294B]',
                },
              ].map((d, i) => (
                <div
                  key={i}
                  className={`oa-hover-card bg-[#FAF9F6] rounded-3xl p-7 border border-slate-200/90 ${d.bar} shadow-subtle space-y-4`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold uppercase tracking-wider text-[#2B4C6F]">
                      {d.step}
                    </span>
                    {i < 2 && <ArrowRight className="w-5 h-5 text-[#3E92CA] hidden lg:block" />}
                  </div>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-[#13294B]">{d.title}</h3>
                  <ul className="space-y-2.5 text-[15px] text-slate-700">
                    {d.points.map((pt, pi) => (
                      <li key={pi} className="flex items-start gap-2.5">
                        <span className="w-2 h-2 rounded-full bg-[#3E92CA] mt-2 flex-shrink-0" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Kompakter Symptom-Check mit gut lesbaren Schriften */}
          <div className="bg-[#F2F6FA] rounded-3xl p-7 sm:p-9 border border-[#D8E6F2] space-y-7">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#3E92CA]">
                  Schnell-Check nach Lebensphase
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#13294B] mt-1">
                  Typische Symptome auf einen Blick
                </h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {[
                  { id: 'babys', label: 'Babys (0–3 J.)' },
                  { id: 'kinder', label: 'Kinder & Jugendliche' },
                  { id: 'erwachsene', label: 'Erwachsene' },
                ].map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setSymptomTab(t.id as 'babys' | 'kinder' | 'erwachsene')}
                    className={`px-4 py-2.5 rounded-xl text-sm font-extrabold transition-all border ${
                      symptomTab === t.id
                        ? 'bg-[#13294B] text-white border-[#13294B]'
                        : 'bg-white text-[#13294B] border-slate-200 hover:border-[#2B4C6F]'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>

            {symptomTab === 'babys' && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {[
                  { icon: Baby, t: 'Still- & Trinkprobleme', s: 'Schwieriges Saugen, schnelles Ermüden oder verkürztes Zungenband.' },
                  { icon: Moon, t: 'Offener Mund im Schlaf', s: 'Hörbares Atmen, unruhiger Schlaf oder frühes Schnarchen.' },
                  { icon: Ear, t: 'Häufige Infekte', s: 'Wiederkehrende Mittelohr- und Mandelentzündungen.' },
                ].map((s, idx) => (
                  <div key={idx} className="oa-hover-card bg-white rounded-2xl p-6 border border-slate-200/90 flex items-start gap-4">
                    <div className="w-11 h-11 rounded-xl bg-[#EBF5FC] text-[#2B4C6F] flex items-center justify-center flex-shrink-0">
                      <s.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-lg font-extrabold text-[#13294B]">{s.t}</h4>
                      <p className="text-[15px] text-slate-700 mt-1 leading-relaxed">{s.s}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {symptomTab === 'kinder' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {[
                  { icon: Brain, t: 'Wenig Konzentration', s: 'Unruhiger Schlaf führt tagsüber zu Stress und Aufmerksamkeitsproblemen.' },
                  { icon: Ear, t: 'Mittelohr-Probleme', s: 'Trockene Mundluft begünstigt Ohren- und Atemwegsinfekte.' },
                  { icon: Wind, t: 'Mundtrockenheit', s: 'Trockene Schleimhäute erhöhen das Risiko für Karies & Entzündungen.' },
                  { icon: ShieldCheck, t: 'Vergrößerte Mandeln', s: 'Ständige Reizung der Mandeln durch ungefilterte Atemluft.' },
                  { icon: Sparkles, t: 'Muskel-Ungleichgewicht', s: 'Schwacher Lippenschluss und gestörtes Schluckmuster.' },
                  { icon: Activity, t: 'Haltungsschwäche', s: 'Vorgeschobener Kopf, um den Atemweg offenzuhalten.' },
                ].map((s, idx) => (
                  <div key={idx} className="oa-hover-card bg-white rounded-2xl p-6 border border-slate-200/90 flex items-start gap-4">
                    <div className="w-11 h-11 rounded-xl bg-[#EBF5FC] text-[#2B4C6F] flex items-center justify-center flex-shrink-0">
                      <s.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-lg font-extrabold text-[#13294B]">{s.t}</h4>
                      <p className="text-[15px] text-slate-700 mt-1 leading-relaxed">{s.s}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {symptomTab === 'erwachsene' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {[
                  { icon: Moon, t: 'Schnarchen & Apnoe', s: 'Nächtliche Atemaussetzer und morgendliche Erschöpfung.' },
                  { icon: HeartPulse, t: 'Bluthochdruck-Risiko', s: 'Nächtlicher Sauerstoffmangel belastet Herz und Gefäße.' },
                  { icon: Scale, t: 'Zähneknirschen & Pressen', s: 'Zahnabrieb und Überlastung durch nächtlichen Atemstress.' },
                  { icon: Activity, t: 'Nacken- & Kopfschmerz', s: 'Verspannte Halte- und Kaumuskulatur direkt nach dem Aufwachen.' },
                  { icon: Stethoscope, t: 'Kiefergelenk-Beschwerden', s: 'Knacken, Reiben oder eingeschränkte Mundöffnung.' },
                  { icon: Ear, t: 'Trockener Rachen', s: 'Gereizte Schleimhäute durch chronische Mundatmung.' },
                ].map((s, idx) => (
                  <div key={idx} className="oa-hover-card bg-white rounded-2xl p-6 border border-slate-200/90 flex items-start gap-4">
                    <div className="w-11 h-11 rounded-xl bg-[#EBF5FC] text-[#2B4C6F] flex items-center justify-center flex-shrink-0">
                      <s.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-lg font-extrabold text-[#13294B]">{s.t}</h4>
                      <p className="text-[15px] text-slate-700 mt-1 leading-relaxed">{s.s}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 4. BLAUER FLOW-TRENNER: DAS INTERDISZIPLINÄRE NETZWERK-SCHEMA       */}
      {/* =================================================================== */}
      <section className="relative bg-[#13294B] text-white overflow-hidden">
        <div className="w-full overflow-hidden leading-none pointer-events-none" aria-hidden="true">
          <svg viewBox="0 0 1440 70" preserveAspectRatio="none" className="w-full h-9 sm:h-14 block">
            <path
              d="M0,0 L1440,0 L1440,25 C1120,75 820,5 480,45 C240,70 110,35 0,20 Z"
              fill="#FFFFFF"
            />
          </svg>
        </div>

        <div
          className="absolute inset-0 bg-cover bg-center lg:bg-fixed opacity-[0.16] pointer-events-none"
          style={{ backgroundImage: `url(${ASSETS.patBreatheTrenner})` }}
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-3">
              <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#8AC8EE]">
                Individuelle Therapie · Expertennetzwerk
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold leading-[1.1]">
                6 Fachrichtungen arbeiten Hand in Hand für Ihre Ursache.
              </h2>
            </div>
            <div className="lg:col-span-5 flex lg:justify-end">
              <AcademyHeroButton
                to="/patienten/#praxisfinder"
                onClick={() => scrollToId('praxisfinder')}
                text="Standort in Ihrer Nähe finden"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
            {[
              ['Zahnmedizin & KFO', 'Kiefer & Biss'],
              ['HNO-Heilkunde', 'Nase & Mandeln'],
              ['Osteopathie', 'Faszien & Spannung'],
              ['Orthopädie', 'Körperhaltung'],
              ['Hebammen', 'Stillen & Zungenband'],
              ['Atemtraining', 'Myo-Coaching'],
            ].map(([name, role], i) => (
              <div
                key={i}
                className="bg-white/10 hover:bg-white/15 transition-colors backdrop-blur-xs rounded-2xl p-4 border border-white/15 text-center"
              >
                <div className="text-sm font-extrabold text-white">{name}</div>
                <div className="text-xs text-[#9CC2E0] mt-1">{role}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="w-full overflow-hidden leading-none pointer-events-none" aria-hidden="true">
          <svg viewBox="0 0 1440 70" preserveAspectRatio="none" className="w-full h-9 sm:h-14 block">
            <path
              d="M0,45 C320,5 680,75 1080,25 C1260,5 1370,30 1440,40 L1440,70 L0,70 Z"
              fill="#FBF9F5"
            />
          </svg>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 5. BABYS (0–3 JAHRE) — VISUELLES KRÄFTEDREIECK & 4 GROSSE KARTEN    */}
      {/* =================================================================== */}
      <section id="babys" className="py-20 sm:py-24 bg-[#FBF9F5] border-b border-slate-200/80 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-3xl space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.14em] text-[#2B4C6F]">
              <Baby className="w-4 h-4 text-[#3E92CA]" />
              <span>2. Therapie: Babys (0 – 3 Jahre)</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#13294B]">
              Gesunder Start: Wie Muskeln den Baby-Kiefer formen.
            </h2>
          </div>

          {/* Visuelle Formel: Zunge + Lippen = Breiter Gaumen */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
            {[
              {
                sym: '1 · Druck von innen',
                title: 'Zunge am Gaumen',
                sub: 'Formt bei jedem Schlucken den Oberkiefer von innen breit.',
                bg: 'bg-white border-slate-200',
              },
              {
                sym: '2 · Halt von außen',
                title: 'Lippen geschlossen',
                sub: 'Sanfter Lippenschluss führt die Zähne und sichert die Nasenatmung.',
                bg: 'bg-white border-slate-200',
              },
              {
                sym: '= Ergebnis',
                title: 'Freie Nase & gerade Zähne',
                sub: 'Harmonisches Gesichtswachstum statt hohem, engem Gaumen.',
                bg: 'bg-[#EDF4FA] border-[#BFD9EE]',
              },
            ].map((eq, i) => (
              <div
                key={i}
                className={`oa-hover-card rounded-2xl p-6 sm:p-7 border ${eq.bg} shadow-subtle space-y-2`}
              >
                <div className="text-xs font-extrabold uppercase tracking-wider text-[#3E92CA]">
                  {eq.sym}
                </div>
                <h3 className="text-xl font-extrabold text-[#13294B]">{eq.title}</h3>
                <p className="text-[15px] text-slate-700 leading-relaxed">{eq.sub}</p>
              </div>
            ))}
          </div>

          {/* 4 große Bild-Karten im 2er-Grid mit gut lesbarer Schrift */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                img: ASSETS.patBabyNasenatmung,
                title: '1. Warum die Nasenatmung so wichtig ist',
                points: [
                  'Filtert, erwärmt die Luft und bildet Stickoxid für die Lunge',
                  'Sichert ruhigen Tiefschlaf, gesundes Wachstum und Konzentration',
                ],
              },
              {
                img: ASSETS.patBabyStillen,
                title: '2. Stillen & die richtige Saugerform',
                points: [
                  'Aktives Stillen trainiert Zungen-, Lippen- und Kiefermuskulatur',
                  'Bei Flaschenernährung: physiologische Saugerform & gezielte Übungen',
                ],
              },
              {
                img: ASSETS.patBabyZungenband,
                title: '3. Zungenband frühzeitig prüfen',
                points: [
                  'Ein zu kurzes Zungenband hält die Zunge am Mundboden fest',
                  'Fundierte Funktions-Diagnostik erleichtert das Trinken und die Kieferformung',
                ],
              },
              {
                img: ASSETS.patBabySchnuller,
                title: '4. Der Schnuller: Mit Bedacht eingesetzt',
                points: [
                  'Flache Form wählen, die der Zunge am Gaumen Raum lässt',
                  'Nur gezielt zur Beruhigung nutzen und ab dem 1. Lebensjahr abgewöhnen',
                ],
              },
            ].map((b, i) => (
              <div
                key={i}
                className="oa-hover-card bg-white rounded-3xl border border-slate-200/90 overflow-hidden shadow-subtle flex flex-col"
              >
                <div className="aspect-[16/9] w-full overflow-hidden bg-slate-100">
                  <img
                    src={b.img}
                    alt={b.title}
                    className="oa-hover-img w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="p-6 sm:p-7 space-y-3 flex-1">
                  <h4 className="text-xl font-extrabold text-[#13294B]">{b.title}</h4>
                  <ul className="space-y-2.5 text-[15px] text-slate-700">
                    {b.points.map((pt, pi) => (
                      <li key={pi} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-[#3E92CA] mt-1 flex-shrink-0" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          {/* Kompakte Eltern-Checkliste mit Bild */}
          <div className="oa-hover-card bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-subtle grid grid-cols-1 lg:grid-cols-12 gap-7 items-center">
            <div className="lg:col-span-4">
              <img
                src={ASSETS.patBabyTraining}
                alt="Spielerisches Training & Eltern-Check"
                className="w-full aspect-[16/10] object-cover rounded-2xl"
                loading="lazy"
              />
            </div>
            <div className="lg:col-span-8 space-y-4">
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#3E92CA]">
                Eltern-Check &amp; Spielerisches Training
              </span>
              <h3 className="text-xl sm:text-2xl font-extrabold text-[#13294B]">
                Kurze tägliche Impulse für Lippen &amp; Zunge wirken oft schon vor jeder Zahnspange:
              </h3>
              <div className="flex flex-wrap gap-2.5 pt-1">
                {[
                  'Schläft mit offenem Mund / schnarcht',
                  'Mund steht auch tagsüber oft offen',
                  'Hörbares, unruhiges Atmen nachts',
                  'Häufige Mittelohr- oder Mandelinfekte',
                  'Zähne wachsen eng oder schief',
                ].map((chip, ci) => (
                  <span
                    key={ci}
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#EDF4FA] text-[#13294B] text-sm font-bold border border-[#CFE0EE]"
                  >
                    <AlertCircle className="w-4 h-4 text-[#3E92CA]" />
                    {chip}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 6. KINDER & JUGENDLICHE — DER VISUELLE 3-STUFEN-ALTERSFAHRPLAN      */}
      {/* =================================================================== */}
      <section id="kinder" className="py-20 sm:py-24 bg-white border-b border-slate-200/80 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-3xl space-y-2">
            <span className="editorial-eyebrow">3. Therapie: Kinder &amp; Jugendliche</span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#13294B]">
              Der Alters-Fahrplan: Wann welche Behandlung am meisten bewirkt.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {[
              {
                img: ASSETS.patKinderHeader,
                badge: '3 – 8 Jahre · Milchgebiss',
                highlight: 'Größter Hebel',
                title: '1. Muskeln & Nasenatmung',
                bullets: [
                  'Spielerisches Zungen- & Lippen-Training (Myo-Coaching)',
                  'Richtiges Schluckmuster lernen & Mundatmung abstellen',
                ],
              },
              {
                img: ASSETS.patKinderBehandlung,
                badge: '6 – 14 Jahre · Wechselgebiss',
                highlight: 'Wachstum nutzen',
                title: '2. Kiefer sanft ausformen',
                bullets: [
                  'Kieferwachstum mit herausnehmbaren Schienen/Geräten lenken',
                  'Platz für bleibende Zähne & weite Atemwege schaffen',
                ],
              },
              {
                img: ASSETS.patKinderZiele,
                badge: 'Ab 15 / 16 Jahre · Jugend',
                highlight: 'Feinkorrektur',
                title: '3. Zahnstellung korrigieren',
                bullets: [
                  'Kieferwachstum abgeschlossen → Zähne mit Alignern/Spange bewegen',
                  'Funktionelle Balance für freien Schlaf sichern',
                ],
              },
            ].map((st, i) => (
              <div
                key={i}
                className="oa-hover-card bg-[#FAF9F6] rounded-3xl border border-slate-200/90 overflow-hidden shadow-subtle flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100">
                    <img
                      src={st.img}
                      alt={st.title}
                      className="oa-hover-img w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-6 sm:p-7 space-y-3.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-md bg-[#13294B] text-white">
                        {st.badge}
                      </span>
                      <span className="text-xs font-extrabold text-[#3E92CA]">
                        {st.highlight}
                      </span>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-extrabold text-[#13294B]">{st.title}</h3>
                    <ul className="space-y-2.5 text-[15px] text-slate-700">
                      {st.bullets.map((b, bi) => (
                        <li key={bi} className="flex items-start gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-[#3E92CA] mt-1 flex-shrink-0" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 7. ERWACHSENE — 2 GROSSE VOLLE-BREITE SCHAUBILDER (SCHLAF & BISS)   */}
      {/* =================================================================== */}
      <section
        id="erwachsene"
        className="relative pb-20 sm:pb-24 bg-[#EDF4FA] border-b border-[#D8E6F2] overflow-hidden scroll-mt-20"
      >
        {/* Wellen-Übergang von Weiß in Eisblau */}
        <div className="w-full overflow-hidden leading-none pointer-events-none mb-12 sm:mb-14" aria-hidden="true">
          <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="w-full h-8 sm:h-12 block">
            <path
              d="M0,0 L1440,0 L1440,22 C1100,62 760,4 420,40 C210,60 90,28 0,15 Z"
              fill="#FFFFFF"
            />
          </svg>
        </div>

        {/* Dezentes medizinisch-architektonisches Hintergrunddesign */}
        <div
          className="pointer-events-none select-none absolute inset-0 overflow-hidden z-0"
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 1440 900"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full object-cover opacity-90"
            preserveAspectRatio="xMidYMid slice"
          >
            <circle cx="1220" cy="220" r="240" stroke="#2B4C6F" strokeOpacity="0.07" strokeWidth="1.5" />
            <circle
              cx="1220"
              cy="220"
              r="170"
              stroke="#3E92CA"
              strokeOpacity="0.11"
              strokeWidth="1.3"
              strokeDasharray="7 7"
            />
            <path
              d="M -60,420 C 340,300 820,520 1500,360"
              stroke="#3E92CA"
              strokeOpacity="0.12"
              strokeWidth="1.8"
              strokeDasharray="8 8"
            />
          </svg>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-3xl space-y-2">
            <span className="editorial-eyebrow">4. Therapie: Erwachsene</span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#13294B]">
              Zwei Schwerpunkte: Erholsamer Schlaf &amp; entspanntes Kiefergelenk.
            </h2>
          </div>

          <div className="space-y-6">
            {/* Schaubild A: Schnarchen & Schlafapnoe (Volle Breite, große Schrift) */}
            <div className="oa-hover-card bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-subtle space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center gap-5 pb-5 border-b border-slate-100">
                <img
                  src={ASSETS.patErwachseneSchnarchen}
                  alt="Schwerpunkt Schlaf & Schnarchen"
                  className="w-24 h-24 rounded-2xl object-cover border border-slate-200 flex-shrink-0"
                  loading="lazy"
                />
                <div>
                  <span className="text-xs font-extrabold uppercase tracking-wider text-[#3E92CA]">
                    Schaubild A · Jeder 3. Schnarcher ist von Schlafapnoe betroffen
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#13294B] mt-1">
                    Atmung, Schnarchen &amp; Schlafapnoe
                  </h3>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  {
                    tag: '1. Engstelle im Schlaf',
                    t: 'Rachen verengt sich',
                    s: 'Die Muskulatur entspannt sich: Das Gaumengewebe vibriert und die Zunge rutscht in den Atemweg.',
                  },
                  {
                    tag: '2. Reaktion des Körpers',
                    t: 'Sauerstoff sinkt ab',
                    s: 'Wiederholtes unbemerktes Aufwachen, morgendliche Kopfschmerzen, Tagesmüdigkeit & Bluthochdruck.',
                  },
                  {
                    tag: '3. Unser Therapieziel',
                    t: 'Atemweg nachts öffnen',
                    s: 'Individuelle Schienen- und Funktionstherapie hält den Rachen frei für tiefen, erholsamen Schlaf.',
                  },
                ].map((step, si) => (
                  <div
                    key={si}
                    className={`rounded-2xl p-5 border ${
                      si === 2 ? 'bg-[#EDF4FA] border-[#BFD9EE]' : 'bg-[#FAF9F6] border-slate-200/80'
                    }`}
                  >
                    <div className="text-xs font-extrabold uppercase text-[#3E92CA]">{step.tag}</div>
                    <div className="text-lg font-extrabold text-[#13294B] mt-1">{step.t}</div>
                    <p className="text-[15px] text-slate-700 mt-1.5 leading-relaxed">{step.s}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Schaubild B: Kiefer neu gedacht (Volle Breite, große Schrift) */}
            <div className="oa-hover-card bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-subtle space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center gap-5 pb-5 border-b border-slate-100">
                <img
                  src={ASSETS.patErwachseneKauorgan}
                  alt="Schwerpunkt Kiefer & Kauorgan"
                  className="w-24 h-24 rounded-2xl object-cover border border-slate-200 flex-shrink-0"
                  loading="lazy"
                />
                <div>
                  <span className="text-xs font-extrabold uppercase tracking-wider text-[#3E92CA]">
                    Schaubild B · Hochsensibles Tastempfinden von 1/100 Millimeter
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#13294B] mt-1">
                    Kiefergelenk, Zähneknirschen &amp; Biss
                  </h3>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  {
                    tag: '1. Auslöser im Gebiss',
                    t: 'Pressen & Fehlbiss',
                    s: 'Schon kleinste Störkontakte der Zähne sowie nächtliches Knirschen überlasten das Kauorgan.',
                  },
                  {
                    tag: '2. Folge im Körper',
                    t: 'Schmerz & Verschleiß',
                    s: 'Zahnabrieb, Kiefergelenkknacken sowie chronische Kopf-, Gesichts- und Nackenverspannungen.',
                  },
                  {
                    tag: '3. Unser Therapieziel',
                    t: 'Biss & Muskeln entlasten',
                    s: 'Moderne Funktionsdiagnostik bringt Zahnstellung, Kiefergelenk und Muskulatur ins Gleichgewicht.',
                  },
                ].map((step, si) => (
                  <div
                    key={si}
                    className={`rounded-2xl p-5 border ${
                      si === 2 ? 'bg-[#EDF4FA] border-[#BFD9EE]' : 'bg-[#FAF9F6] border-slate-200/80'
                    }`}
                  >
                    <div className="text-xs font-extrabold uppercase text-[#3E92CA]">{step.tag}</div>
                    <div className="text-lg font-extrabold text-[#13294B] mt-1">{step.t}</div>
                    <p className="text-[15px] text-slate-700 mt-1.5 leading-relaxed">{step.s}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 8. BE FIT PROGRAMM — VISUELLES 3-SCHRITTE- & 4-PHASEN-SCHEMA        */}
      {/* =================================================================== */}
      <section id="befit" className="py-20 sm:py-24 bg-white border-b border-slate-200/80 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-3xl space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.14em] text-[#2B4C6F]">
              <Flame className="w-4 h-4 text-[#3E92CA]" />
              <span>5. Ernährung: Be Fit Programm</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#13294B]">
              Wie Stoffwechsel und Gewicht Ihre Atemwege im Schlaf befreien.
            </h2>
          </div>

          {/* 3 Bild-Schritte: Ursache -> Ketogene Kur -> Freier Schlaf */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {[
              {
                img: ASSETS.patBefitGewicht,
                tag: '1. Das Problem im Rachen',
                title: 'Unsichtbare Fettablagerungen',
                points: [
                  'Fett lagert sich auch an Zunge, Rachen & Zwerchfell an',
                  'Verengt den Luftweg & begünstigt Schnarchen / Apnoe',
                ],
              },
              {
                img: ASSETS.patBefitStoffwechsel,
                tag: '2. Die Be Fit Lösung',
                title: 'Ketogene Stoffwechselkur',
                points: [
                  'Baut gezielt inneres Fett ab (Ketonkörper statt Zucker)',
                  'Muskeln & Grundumsatz bleiben erhalten → kein Jo-Jo-Effekt',
                ],
              },
              {
                img: ASSETS.patBefitInterdisziplinaer,
                tag: '3. Das Ergebnis',
                title: 'Freie Atmung & Energie',
                points: [
                  '4 Mahlzeiten täglich ohne Hungergefühl',
                  'Entlastete Atemwege für tiefen, erholsamen Schlaf',
                ],
              },
            ].map((bf, i) => (
              <div
                key={i}
                className="oa-hover-card bg-[#FAF9F6] rounded-3xl border border-slate-200/90 overflow-hidden shadow-subtle flex flex-col"
              >
                <div className="aspect-[16/9] w-full overflow-hidden bg-slate-100">
                  <img
                    src={bf.img}
                    alt={bf.title}
                    className="oa-hover-img w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="p-6 sm:p-7 space-y-3">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-[#3E92CA]">
                    {bf.tag}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-[#13294B]">{bf.title}</h3>
                  <ul className="space-y-2 text-[15px] text-slate-700 pt-1">
                    {bf.points.map((pt, pi) => (
                      <li key={pi} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-[#3E92CA] mt-1 flex-shrink-0" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          {/* Der 4-Phasen-Zeitstrahl mit großer Schrift */}
          <div className="bg-[#F2F6FA] rounded-3xl p-6 sm:p-8 border border-[#D8E6F2] space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#13294B]">
                Der Be Fit Ablauf in 4 einfachen Phasen
              </h3>
              <span className="text-sm font-bold text-[#2B4C6F]">
                4 Mahlzeiten täglich · Gründlich kauen · Viel trinken
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { p: 'Phase 1', t: 'Vorbereitung', s: 'Vitalstoffe auffüllen, Darmflora und Leber auf die Umstellung vorbereiten.' },
                { p: 'Phase 2 · 28 Tage', t: 'Aktivierung', s: 'Weiße & grüne Tage (Eiweiß + Gemüse), 4 Mahlzeiten täglich ohne Hunger.' },
                { p: 'Phase 3', t: 'Stabilisierung', s: 'Freie „rote Tage“ werden gezielt durch „weiße Ausgleichstage“ balanciert.' },
                { p: 'Phase 4 · Alltag', t: 'Lifestyle', s: '2–4 weiße Tage pro Monat sichern dauerhaft Wunschgewicht & Schlafqualität.' },
              ].map((ph, idx) => (
                <div key={idx} className="oa-hover-card bg-white rounded-2xl p-5 sm:p-6 border border-slate-200/90 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold uppercase px-2.5 py-1 rounded-md bg-[#13294B] text-white">
                      {ph.p}
                    </span>
                    {idx < 3 && <ArrowRight className="w-4 h-4 text-[#3E92CA] hidden lg:block" />}
                  </div>
                  <div className="text-lg font-extrabold text-[#13294B] pt-1">{ph.t}</div>
                  <p className="text-[15px] text-slate-700 leading-relaxed">{ph.s}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 9. HÄUFIGE FRAGEN VON PATIENTEN & ELTERN (ÜBER DEM PRAXISFINDER!)   */}
      {/* =================================================================== */}
      <section id="faq" className="py-20 sm:py-24 bg-[#FAF9F6] border-b border-slate-200/80 scroll-mt-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <span className="editorial-eyebrow mb-2">Kurz &amp; verständlich beantwortet</span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#181716]">
              Häufige Fragen von Patienten &amp; Eltern
            </h2>
          </div>

          <div className="space-y-3.5">
            {patientFaqs.map((faq, idx) => {
              const open = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="oa-hover-card bg-white rounded-2xl border border-slate-200/90 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(open ? null : idx)}
                    className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 text-base sm:text-lg font-bold text-[#181716]"
                  >
                    <span className="flex items-center gap-3">
                      <HelpCircle className="w-5 h-5 text-[#3E92CA] flex-shrink-0" />
                      <span>{faq.q}</span>
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#2B4C6F] flex-shrink-0 transition-transform ${
                        open ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {open && (
                    <div className="px-5 sm:px-6 pb-6 text-[15px] sm:text-base text-slate-700 leading-relaxed border-t border-slate-100 pt-4">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 10. PRAXISFINDER MIT SUCHLEISTE & KARTE (GANZ ZUM SCHLUSS!)         */}
      {/* =================================================================== */}
      <PracticeFinderSection
        id="praxisfinder"
        eyebrow="6. Praxisfinder & Zertifizierte Standorte"
        title="Ansprechpartner in Ihrer Nähe finden"
        subtitle="Suchen Sie gezielt nach Postleitzahl, Stadt, Praxis oder Behandler — direkt aus unserem Verzeichnis aller 31 zertifizierten Standorte und kooperierenden Ärzte."
        bgClass="bg-[#F5F3EF] scroll-mt-20"
        defaultShowMap={true}
        minimalCards={true}
      />
    </div>
  );
};
