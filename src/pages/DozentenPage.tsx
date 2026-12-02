import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { ASSETS } from '../constants/assets';
import { useAcademy } from '../context/AcademyContext';
import type { SpeakerProfile } from '../types/academy';

type Course = ReturnType<typeof useAcademy>['courses'][number];

const ease = [0.22, 1, 0.36, 1] as const;

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};

/** Reihenfolge: Gründer zuerst, danach alphabetisch nach Nachname */
const FOUNDER_ORDER = ['mueller', 'falk'];

const isLeonhardt = (sp: SpeakerProfile) =>
  sp.id.toLowerCase().includes('leonhardt') || sp.name.toLowerCase().includes('leonhardt');

const lastName = (name: string) =>
  name
    .trim()
    .split(/\s+/)
    .pop()!
    .toLowerCase()
    .replace(/[^a-zäöüß-]/g, '');

const coursesForSpeaker = (sp: SpeakerProfile, courses: Course[]) => {
  const ln = lastName(sp.name);
  return courses.filter((c) => c.speakers.some((n) => lastName(n) === ln));
};

const courseLabel = (c: Course) => (c.id.includes('kfo') ? 'KFO Aligner Curriculum' : c.moduleNumber);

export const DozentenPage: React.FC = () => {
  const { speakers, courses } = useAcademy();

  const faculty = useMemo(() => {
    const seen = new Set<string>();
    const unique = speakers.filter((sp) => {
      if (isLeonhardt(sp)) return false;
      const key = lastName(sp.name);
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
    return unique.sort((a, b) => {
      const fa = FOUNDER_ORDER.indexOf(a.id);
      const fb = FOUNDER_ORDER.indexOf(b.id);
      if (fa !== -1 || fb !== -1) return (fa === -1 ? 99 : fa) - (fb === -1 ? 99 : fb);
      return lastName(a.name).localeCompare(lastName(b.name), 'de');
    });
  }, [speakers]);

  return (
    <div className="bg-[#FBF9F5]">
      {/* Hero mit echtem Dozenten-Bild rechts */}
      <section className="oa-subpage-hero pt-14 pb-16 sm:pt-20 sm:pb-24 border-b border-white/10">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={stagger}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <motion.div variants={fadeUp}>
                <span className="text-xs font-medium uppercase tracking-[0.18em] text-[#9CC2E0]">Dozenten</span>
                <span className="oa-accent-rule mt-3" aria-hidden="true" />
              </motion.div>
              <motion.h1
                variants={fadeUp}
                className="mt-7 font-display text-[40px] sm:text-5xl lg:text-[62px] font-bold text-white tracking-tight leading-[1.06]"
              >
                Die Menschen hinter unseren Kursen.
              </motion.h1>
              <motion.p
                variants={fadeUp}
                className="mt-6 text-base sm:text-lg text-[#C3D1E1] leading-relaxed max-w-2xl"
              >
                Kieferorthopädie, Zahnheilkunde, HNO-Heilkunde, Schlafmedizin und Atemphysiologie: Unsere Referentinnen
                und Referenten kommen aus Deutschland, Großbritannien, Irland, den USA und Australien – und sie alle
                arbeiten selbst mit Patienten.
              </motion.p>
            </div>

            <motion.div variants={fadeUp} className="lg:col-span-5 flex lg:justify-end">
              <div className="w-full max-w-[360px] rounded-2xl overflow-hidden border border-white/15 bg-[#0B1E36]/60 shadow-2xl">
                <div className="aspect-[4/4.3] overflow-hidden">
                  <img
                    src={ASSETS.referentenQuartett}
                    alt="Referenten und Gründer der Open Airway Academy: Kathrin Falk, Dr. Barry Chernobilsky, Dr. Matthias Müller und Dr. Steffen Decker"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Liste */}
      <section className="py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ul className="border-t border-slate-200">
            {faculty.map((sp) => {
              const spCourses = coursesForSpeaker(sp, courses);
              const isFounder = FOUNDER_ORDER.includes(sp.id) || sp.isFounder;
              return (
                <motion.li
                  key={sp.id}
                  id={`dozent-${sp.id}`}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: '-60px' }}
                  variants={fadeUp}
                  className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 py-12 sm:py-16 border-b border-slate-200"
                >
                  <div className="md:col-span-3 lg:col-span-2">
                    <img
                      src={sp.photo}
                      alt={sp.name}
                      loading="lazy"
                      className="w-28 h-28 sm:w-32 sm:h-32 rounded-full object-cover border border-slate-200 bg-white"
                    />
                  </div>

                  <div className="md:col-span-9 lg:col-span-6">
                    <h2 className="font-display text-2xl sm:text-[32px] font-medium text-[#13253F] leading-tight">
                      {sp.name}
                    </h2>
                    <p className="mt-2 text-[14px] text-slate-500">
                      {isFounder ? `${sp.id === 'falk' ? 'Gründerin' : 'Gründer'} · ` : ''}
                      {sp.role}
                    </p>
                    <p className="mt-6 text-base sm:text-[17px] text-slate-700 leading-relaxed max-w-2xl">{sp.bio}</p>
                  </div>

                  <div className="md:col-start-4 md:col-span-9 lg:col-start-auto lg:col-span-4 lg:pl-10 lg:border-l lg:border-slate-200">
                    {spCourses.length > 0 && (
                      <>
                        <span className="text-[12px] font-medium uppercase tracking-[0.16em] text-slate-500">
                          {spCourses.length === 1 ? 'Kurs' : 'Kurse'}
                        </span>
                        <ul className="mt-4 space-y-4">
                          {spCourses.map((c) => (
                            <li key={c.id}>
                              <Link to={`/kurse/#${c.id}`} className="group block">
                                <span className="flex items-center gap-1.5 text-[13px] font-medium text-[#13253F]">
                                  {courseLabel(c)}
                                  <ArrowRight
                                    className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                                    strokeWidth={1.5}
                                  />
                                </span>
                                <span className="block mt-1 text-[15px] text-slate-700 leading-snug group-hover:text-[#13253F] transition-colors">
                                  {c.title}
                                </span>
                                <span className="block mt-1 text-[13px] text-slate-500">{c.location}</span>
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </>
                    )}
                  </div>
                </motion.li>
              );
            })}
          </ul>

          {/* Ein Hinweis */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            variants={fadeUp}
            className="mt-20 rounded-xl bg-airway-sunSoft border border-airway-sun/50 px-6 py-6 sm:px-10 sm:py-8 flex flex-col md:flex-row md:items-center justify-between gap-6"
          >
            <div className="max-w-2xl">
              <p className="font-display text-lg sm:text-xl font-medium text-[#181716]">
                Alle Kurse mit Terminen und Veranstaltungsorten
              </p>
              <p className="mt-1.5 text-[15px] text-slate-700 leading-relaxed">
                Jeder Kurs ist einzeln buchbar. In der Kursübersicht sehen Sie genau, was Sie buchen.
              </p>
            </div>
            <Link
              to="/kurse/"
              className="inline-flex items-center gap-2 self-start md:self-auto h-11 px-5 rounded-lg bg-[#13253F] hover:bg-[#1C334D] text-white text-[14px] font-medium transition-colors whitespace-nowrap"
            >
              <span>Zur Kursübersicht</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
            </Link>
          </motion.div>

          <div className="mt-12">
            <Link
              to="/akademie/"
              className="group inline-flex items-center gap-2 text-[15px] font-medium text-[#13253F] border-b border-[#13253F]/30 hover:border-[#13253F] pb-1 transition-colors"
            >
              <span>Mehr über die Akademie und ihre Gründer</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                strokeWidth={1.5}
              />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default DozentenPage;
