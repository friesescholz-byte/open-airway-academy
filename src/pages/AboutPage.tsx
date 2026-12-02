import React, { useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useAcademy } from '../context/AcademyContext';

const ease = [0.22, 1, 0.36, 1] as const;

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};

const FOUNDERS_PHOTO =
  'https://pub-b33108412309406a9a941ddc51e9a5b9.r2.dev/open-airway-academy/media/team-referenten/gruender-dr-mueller-kathrin-falk.webp';

const ACADEMY_HERO_PHOTO =
  'https://pub-b33108412309406a9a941ddc51e9a5b9.r2.dev/open-airway-academy/media/kurse-workshop/workshop-abschluss-gruppenfoto.webp';

/**
 * „Unser Ansatz“ (ersetzt „Leitbild“).
 * HINWEIS: Arbeitsfassung, abgeleitet aus vorhandenen Inhalten.
 * Open Airway liefert den finalen Text zum Alleinstellungsmerkmal nach.
 */
const APPROACH = [
  {
    title: 'Interdisziplinär gedacht',
    text: 'Atmung, Schlaf und Kieferentwicklung lassen sich nicht getrennt betrachten. Deshalb unterrichten bei uns Zahnärzte und Kieferorthopäden gemeinsam mit Spezialisten aus HNO-Heilkunde, Schlafmedizin, Myofunktion und Atemphysiologie – aus Deutschland, Großbritannien, Irland, den USA und Australien.',
  },
  {
    title: 'Einzelkurse, die für sich stehen',
    text: 'Jeder Kurs ist in sich abgeschlossen und einzeln buchbar. Sie wählen das Thema, das in Ihrer Praxis gerade gebraucht wird, und setzen das Gelernte am nächsten Praxistag um.',
  },
  {
    title: 'Strukturierte Praxiseinbindung',
    text: 'Wissen allein verändert noch keinen Behandlungsablauf. Wir zeigen, wie Screening, Abläufe und Rollen im Team funktionieren – und wie ein MyoCoach die Patienten zwischen den Terminen begleitet.',
  },
  {
    title: 'Lokale Standorte, die sichtbar sind',
    text: 'Praxen, die unsere Kurse absolviert haben, bauen gemeinsam mit HNO, Osteopathie, Hebammen und weiteren Fachrichtungen interdisziplinäre Open Airway Standorte auf. So finden Familien vor Ort die richtigen Ansprechpartner.',
  },
];

const isLeonhardt = (sp: { id: string; name: string }) =>
  sp.id.toLowerCase().includes('leonhardt') || sp.name.toLowerCase().includes('leonhardt');

export const AboutPage: React.FC = () => {
  const { speakers, jumpToBookingForm } = useAcademy();
  const navigate = useNavigate();
  const faculty = speakers.filter((sp) => !isLeonhardt(sp));

  const approachListRef = useRef<HTMLOListElement | null>(null);
  const { scrollYProgress: approachProgress } = useScroll({
    target: approachListRef,
    offset: ['start 75%', 'end 55%'],
  });
  const railScaleY = useTransform(approachProgress, [0, 1], [0.06, 1]);

  return (
    <div className="bg-[#FBF9F5]">
      {/* ------------------------------------------------------------------ */}
      {/* Hero                                                                 */}
      {/* ------------------------------------------------------------------ */}
      <section className="oa-subpage-hero pt-16 pb-20 sm:pt-24 sm:pb-28 border-b border-white/10">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={stagger}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <motion.div variants={fadeUp}>
                <span className="text-xs font-medium uppercase tracking-[0.18em] text-[#9CC2E0]">Akademie</span>
                <span className="oa-accent-rule mt-3" aria-hidden="true" />
              </motion.div>
              <motion.h1
                variants={fadeUp}
                className="mt-8 font-display text-[40px] sm:text-6xl lg:text-[64px] font-bold text-white tracking-tight leading-[1.06]"
              >
                Fortbildung, die in der Praxis ankommt.
              </motion.h1>
              <motion.p
                variants={fadeUp}
                className="mt-6 text-base sm:text-lg text-[#C3D1E1] leading-relaxed max-w-2xl"
              >
                Die Open Airway Academy bringt Zahnärzte, Kieferorthopäden und ihre Teams mit Spezialisten aus
                HNO-Heilkunde, Schlafmedizin und Atemphysiologie zusammen – in einzeln buchbaren Kursen, die man am
                nächsten Praxistag anwenden kann.
              </motion.p>
            </div>

            <motion.div variants={fadeUp} className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden border border-white/15 bg-[#09182E] aspect-[4/3] shadow-2xl">
                <img
                  src={ACADEMY_HERO_PHOTO}
                  alt="Teilnehmende der Open Airway Academy nach dem gemeinsamen Praxiskurs"
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* Unser Ansatz                                                         */}
      {/* ------------------------------------------------------------------ */}
      <section id="ansatz" className="relative py-24 sm:py-32 overflow-x-clip">
        {/* Dezent farblich angepasstes „Hand in Hand“-Hintergrunddesign im freien Bereich links unten */}
        <div
          className="hidden lg:block absolute inset-0 pointer-events-none select-none z-0 overflow-hidden opacity-60"
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 1440 820"
            preserveAspectRatio="xMidYMid slice"
            className="w-full h-full"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <linearGradient id="abtHandFlowWarm" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#64B2E4" stopOpacity="0.04" />
                <stop offset="32%" stopColor="#2B4C6F" stopOpacity="0.14" />
                <stop offset="68%" stopColor="#E9C200" stopOpacity="0.14" />
                <stop offset="100%" stopColor="#2B4C6F" stopOpacity="0.03" />
              </linearGradient>
              <linearGradient id="handStrokeWarm" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#1C334D" stopOpacity="0.22" />
                <stop offset="65%" stopColor="#2B4C6F" stopOpacity="0.18" />
                <stop offset="100%" stopColor="#E9C200" stopOpacity="0.12" />
              </linearGradient>
              <radialGradient id="abtGlowWarm" cx="30%" cy="68%" r="36%">
                <stop offset="0%" stopColor="#FFF8DB" stopOpacity="0.72" />
                <stop offset="55%" stopColor="#EEF5FB" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#FBF9F5" stopOpacity="0" />
              </radialGradient>
            </defs>

            <rect width="1440" height="820" fill="url(#abtGlowWarm)" />

            {/* Dezente Airflow-Linien durch den Abschnitt */}
            <path d="M -80,520 C 260,570 620,490 960,565 C 1150,605 1320,560 1520,585" stroke="url(#abtHandFlowWarm)" strokeWidth="1.15" />
            <path d="M -80,568 C 295,622 645,530 980,596 C 1175,634 1335,595 1520,620" stroke="url(#abtHandFlowWarm)" strokeWidth="1" opacity="0.75" />
            <path d="M -80,618 C 325,672 670,578 1005,625 C 1200,652 1345,632 1520,656" stroke="url(#abtHandFlowWarm)" strokeWidth="1" strokeDasharray="4 6" opacity="0.58" />

            {/* Dezente Polar-Kreise links unten hinter den Händen */}
            <g transform="translate(385, 555)">
              <circle r="110" stroke="#2B4C6F" strokeWidth="0.8" strokeDasharray="3 6" opacity="0.12" />
              <circle r="178" stroke="#E9C200" strokeWidth="0.9" strokeDasharray="5 8" opacity="0.22" />
              <circle r="245" stroke="#2B4C6F" strokeWidth="0.65" opacity="0.08" />
            </g>

            {/* Stilisierte „Hand in Hand“-Linienzeichnung unten links (unter dem einleitenden Textblock, verdeckt rechts nichts) */}
            <g transform="translate(185, 420) scale(0.72)">
              <path
                d="M 590,26 L 388,128 L 414,202 L 620,104 Z"
                fill="rgba(251,249,245,0.55)"
                stroke="url(#handStrokeWarm)"
                strokeWidth="1.45"
                strokeLinejoin="round"
              />
              <path d="M 410,117 L 436,191" stroke="#E9C200" strokeWidth="1.6" opacity="0.34" />

              <path
                d="M -60,296 L 166,184 L 194,258 L -34,368 Z"
                fill="rgba(251,249,245,0.60)"
                stroke="url(#handStrokeWarm)"
                strokeWidth="1.45"
                strokeLinejoin="round"
              />
              <path d="M 146,194 L 172,268" stroke="#E9C200" strokeWidth="1.6" opacity="0.34" />

              <path
                d="M 388,128 C 354,124 316,130 282,146 C 266,154 248,166 232,164 C 216,162 204,174 214,186 C 228,198 250,192 268,184 L 254,218 C 246,232 262,244 274,234 L 284,224 C 280,238 294,248 308,236 L 318,224 C 316,238 330,244 344,232 L 368,208 C 384,198 400,198 414,202"
                fill="rgba(251,249,245,0.55)"
                stroke="url(#handStrokeWarm)"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              <path
                d="M 166,184 C 194,162 232,142 268,136 C 286,132 308,136 322,146 C 332,154 328,168 312,172 C 296,176 280,174 268,180 C 296,184 324,188 338,198 C 346,204 340,216 326,216 L 288,208"
                fill="rgba(251,249,245,0.72)"
                stroke="url(#handStrokeWarm)"
                strokeWidth="1.55"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M 284,210 L 320,222 C 332,226 326,240 310,236 L 274,224"
                fill="rgba(251,249,245,0.68)"
                stroke="url(#handStrokeWarm)"
                strokeWidth="1.45"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M 272,226 L 302,238 C 314,242 308,255 292,250 L 260,238"
                fill="rgba(251,249,245,0.68)"
                stroke="url(#handStrokeWarm)"
                strokeWidth="1.45"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M 258,240 L 282,250 C 292,254 286,266 272,262 L 194,258"
                fill="rgba(251,249,245,0.68)"
                stroke="url(#handStrokeWarm)"
                strokeWidth="1.45"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              <path
                d="M 236,158 C 254,148 286,144 316,152"
                stroke="#E9C200"
                strokeWidth="2.1"
                strokeLinecap="round"
                opacity="0.40"
              />
              <path
                d="M 254,234 C 272,246 296,252 320,248"
                stroke="#3E92CA"
                strokeWidth="1.4"
                strokeLinecap="round"
                opacity="0.28"
              />

              <circle cx="272" cy="182" r="2.8" fill="#E9C200" opacity="0.45" />
              <circle cx="318" cy="152" r="2.4" fill="#2B4C6F" opacity="0.26" />
              <circle cx="292" cy="248" r="2.4" fill="#3E92CA" opacity="0.28" />
            </g>
          </svg>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-80px' }}
              variants={stagger}
              className="lg:col-span-5 lg:sticky lg:top-32"
            >
              <motion.div variants={fadeUp}>
                <span className="editorial-eyebrow">Unser Ansatz</span>
                <span className="oa-accent-rule oa-accent-rule--ink mt-3" aria-hidden="true" />
              </motion.div>
              <motion.h2
                variants={fadeUp}
                className="mt-8 font-display text-4xl sm:text-5xl font-bold text-[#181716] tracking-tight leading-[1.1]"
              >
                Den Atemweg immer <span className="oa-marker">mitdenken</span>.
              </motion.h2>
              <motion.p variants={fadeUp} className="mt-6 text-base sm:text-lg text-slate-600 leading-relaxed max-w-md">
                Mundatmung, Schnarchen und gestörter Schlaf zeigen sich oft zuerst im Mund – beim Zahnarzt und beim
                Kieferorthopäden. Wir möchten, dass Praxisteams diese Zeichen früh erkennen und wissen, was dann zu tun
                ist.
              </motion.p>
            </motion.div>

            <div className="lg:col-span-7 relative pl-5 sm:pl-7">
              {/* Scroll-geführte vertikale Fortschrittslinie */}
              <div
                aria-hidden="true"
                className="absolute left-0 top-2 bottom-2 w-[2px] bg-slate-200/80 rounded-full overflow-hidden"
              >
                <motion.div
                  className="w-full h-full origin-top bg-gradient-to-b from-[#2B4C6F] via-[#3E92CA] to-[#FCDC34]"
                  style={{ scaleY: railScaleY }}
                />
              </div>

              <ol
                ref={approachListRef}
                className="border-t border-slate-200 bg-[#FBF9F5]/80 lg:bg-transparent backdrop-blur-[1px] lg:backdrop-blur-none"
              >
                {APPROACH.map((item, i) => (
                  <motion.li
                    key={item.title}
                    initial={{ opacity: 0, y: 26 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-60px' }}
                    transition={{ duration: 0.55, delay: 0.08 * i, ease }}
                    className="group grid grid-cols-[3rem_1fr] sm:grid-cols-[4rem_1fr] gap-x-4 py-8 sm:py-10 px-3 sm:px-4 -mx-3 sm:-mx-4 rounded-2xl border-b border-slate-200 hover:bg-white/95 hover:border-slate-300/80 hover:shadow-[0_12px_30px_-18px_rgba(19,37,63,0.18)] transition-all duration-300"
                  >
                    <span className="w-9 h-9 rounded-full bg-white border border-slate-200 group-hover:bg-airway-sun group-hover:border-airway-sunDeep group-hover:scale-105 text-slate-500 group-hover:text-[#13253F] font-display text-xs font-extrabold flex items-center justify-center tabular-nums transition-all duration-300 mt-0.5">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <div>
                      <h3 className="font-display text-xl sm:text-2xl font-medium text-[#13253F] leading-snug">
                        {item.title}
                      </h3>
                      <p className="mt-3 text-[15px] sm:text-base text-slate-600 leading-relaxed max-w-xl">{item.text}</p>
                    </div>
                  </motion.li>
                ))}
              </ol>
            </div>
          </div>

          {/* Ein Hinweis: Infopaket */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            variants={fadeUp}
            className="mt-16 lg:mt-20 rounded-xl bg-airway-sunSoft border border-airway-sun/50 px-6 py-6 sm:px-10 sm:py-8 flex flex-col md:flex-row md:items-center justify-between gap-6"
          >
            <div className="max-w-2xl">
              <p className="font-display text-lg sm:text-xl font-medium text-[#181716]">
                Alle Kurse auf einen Blick – in einer Mappe.
              </p>
              <p className="mt-1.5 text-[15px] text-slate-700 leading-relaxed">
                Das Infopaket enthält Inhalte, Termine, Veranstaltungsorte und Referenten aller Kurse.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                jumpToBookingForm(undefined, 'expose');
                navigate('/#anfrage');
              }}
              className="inline-flex items-center gap-2 self-start md:self-auto h-11 px-5 rounded-lg bg-[#13253F] hover:bg-[#1C334D] text-white text-[14px] font-medium transition-colors whitespace-nowrap"
            >
              <span>Infopaket anfordern</span>
              <ArrowRight className="w-4 h-4 text-airway-sun" strokeWidth={1.5} />
            </button>
          </motion.div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* Gründer (klarer ruhiger Hintergrund + sticky Gründerfoto)           */}
      {/* ------------------------------------------------------------------ */}
      <section id="gruender" className="relative py-24 sm:py-32 bg-[#F2F6FA] border-y border-slate-200/80 overflow-x-clip">
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
            <motion.figure
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-80px' }}
              variants={fadeUp}
              className="lg:col-span-5 lg:sticky lg:top-36"
            >
              <div className="rounded-xl overflow-hidden border border-slate-200 bg-[#F5F3EF]">
                <img
                  src={FOUNDERS_PHOTO}
                  alt="Dr. Matthias Müller und Kathrin Falk, Gründer der Open Airway Academy"
                  className="w-full aspect-[4/5] object-cover object-[50%_60%]"
                  loading="lazy"
                />
              </div>
              <figcaption className="mt-4 text-[13px] text-slate-500">
                Dr. Matthias Müller und Kathrin Falk
              </figcaption>
            </motion.figure>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-80px' }}
              variants={stagger}
              className="lg:col-span-7"
            >
              <motion.div variants={fadeUp}>
                <span className="editorial-eyebrow">Die Gründer</span>
                <span className="oa-accent-rule oa-accent-rule--ink mt-3" aria-hidden="true" />
              </motion.div>
              <motion.h2
                variants={fadeUp}
                className="mt-8 font-display text-4xl sm:text-5xl font-bold text-[#181716] tracking-tight leading-[1.1]"
              >
                Warum wir Open Airway gegründet haben.
              </motion.h2>

              <motion.article variants={fadeUp} className="mt-14">
                <h3 className="font-display text-2xl sm:text-[28px] font-medium text-[#13253F]">Dr. Matthias Müller</h3>
                <p className="mt-1 text-[14px] text-slate-500">
                  Zahnarzt · Inhaber der Praxis für Zahnheilkunde Dr. Müller | Dr. Bethge, Hamburg
                </p>
                <div className="mt-6 space-y-4 text-base sm:text-[17px] text-slate-700 leading-relaxed max-w-2xl">
                  <p>
                    Matthias Müller hat in seiner Praxis immer wieder dieselben Kinder gesehen: offener Mund, enger
                    Kiefer, müde Augen. Und Erwachsene, die schnarchen, mit den Zähnen knirschen und morgens nicht
                    erholt sind. Lange galt das als Zufall. Heute weiß er, wie eng Atmung, Schlaf und
                    Kieferentwicklung zusammenhängen.
                  </p>
                  <p>
                    Seit er diese Zusammenhänge sieht, kann er sie nicht mehr übersehen. Genau diesen Blick möchte er an
                    Kolleginnen und Kollegen weitergeben – nicht als Theorie, sondern so, wie er ihn im eigenen
                    Praxisalltag lebt. Als Referent steht er dafür selbst in Kurs 2 und Kurs 5 vor den Teilnehmenden.
                  </p>
                </div>
                <blockquote className="mt-8 border-l-2 border-airway-sunDeep pl-5 font-display text-lg sm:text-xl text-[#13253F] leading-relaxed max-w-xl">
                  „Wenn man einmal verstanden hat, wie eng Atmung und Kieferentwicklung zusammenhängen, schaut man jedem
                  Patienten anders in den Mund.“
                </blockquote>
              </motion.article>

              <motion.article variants={fadeUp} className="mt-16 pt-14 border-t border-slate-200">
                <h3 className="font-display text-2xl sm:text-[28px] font-medium text-[#13253F]">Kathrin Falk</h3>
                <p className="mt-1 text-[14px] text-slate-500">Geschäftsführerin · Praxisstruktur &amp; MyoCoach</p>
                <div className="mt-6 space-y-4 text-base sm:text-[17px] text-slate-700 leading-relaxed max-w-2xl">
                  <p>
                    Kathrin Falk kennt die Frage, die nach jeder guten Fortbildung kommt: Und wie setzen wir das jetzt
                    am Montag um? Sie hat erlebt, dass neues Wissen nur dann bei Patienten ankommt, wenn die Abläufe
                    klar sind und das ganze Team mitzieht.
                  </p>
                  <p>
                    Deshalb kümmert sie sich um das, was nach dem Kurs passiert: die strukturierte Einbindung in die
                    Praxis, MyoCoach-Konzepte, die Patienten zwischen den Terminen begleiten, und den Aufbau
                    interdisziplinärer lokaler Standorte – damit Familien vor Ort die richtigen Ansprechpartner finden.
                  </p>
                </div>
                <blockquote className="mt-8 border-l-2 border-airway-sunDeep pl-5 font-display text-lg sm:text-xl text-[#13253F] leading-relaxed max-w-xl">
                  „Gutes Wissen allein verändert noch keine Praxis. Es braucht klare Abläufe und ein Team, das
                  mitzieht.“
                </blockquote>
              </motion.article>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* Dozenten-Teaser                                                      */}
      {/* ------------------------------------------------------------------ */}
      <section className="py-24 sm:py-32">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={stagger}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-end">
            <div className="lg:col-span-6">
              <motion.div variants={fadeUp}>
                <span className="editorial-eyebrow">Dozenten</span>
                <span className="oa-accent-rule oa-accent-rule--ink mt-3" aria-hidden="true" />
              </motion.div>
              <motion.h2
                variants={fadeUp}
                className="mt-8 font-display text-4xl sm:text-5xl font-bold text-[#181716] tracking-tight leading-[1.1]"
              >
                Lernen von denen, die es täglich tun.
              </motion.h2>
              <motion.p variants={fadeUp} className="mt-6 text-base sm:text-lg text-slate-600 leading-relaxed max-w-lg">
                Unsere Referentinnen und Referenten arbeiten selbst in Praxis und Klinik – in Kieferorthopädie,
                Zahnheilkunde, HNO-Heilkunde, Schlafmedizin und Atemphysiologie.
              </motion.p>
            </div>
            <motion.div variants={fadeUp} className="lg:col-span-6 lg:justify-self-end">
              <div className="flex flex-wrap gap-3 sm:gap-4 lg:justify-end">
                {faculty.map((sp) => (
                  <img
                    key={sp.id}
                    src={sp.photo}
                    alt={sp.name}
                    title={sp.name}
                    loading="lazy"
                    className="w-16 h-16 sm:w-[72px] sm:h-[72px] rounded-full object-cover border border-slate-200 bg-white"
                  />
                ))}
              </div>
            </motion.div>
          </div>
          <motion.div variants={fadeUp} className="mt-12">
            <Link
              to="/dozenten/"
              className="group inline-flex items-center gap-2 text-[15px] font-medium text-[#13253F] border-b border-[#13253F]/30 hover:border-[#13253F] pb-1 transition-colors"
            >
              <span>Alle Dozenten kennenlernen</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                strokeWidth={1.5}
              />
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* Abschluss: zurückhaltende Zeile wie im Impressum                     */}
      {/* ------------------------------------------------------------------ */}
      <div className="border-t border-slate-200/80">
        <p className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-[13px] text-slate-500">
          Dr. Matthias Müller und Kathrin Falk · Open Airway GmbH
        </p>
      </div>
    </div>
  );
};
