import React from 'react';
import { Link } from 'react-router-dom';
import { Lock, Mail, MapPin } from 'lucide-react';
import { ASSETS, COMPANY_INFO } from '../../constants/assets';

const linkClass = 'text-[15px] text-white/70 hover:text-white transition-colors duration-200';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#13253F] text-white/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-10 pb-16 border-b border-white/10">
          {/* Marke */}
          <div className="md:col-span-5 lg:col-span-5 space-y-6">
            <Link to="/" className="inline-block" aria-label="Open Airway Academy — Startseite">
              <img src={ASSETS.logoWhite} alt="Open Airway Academy" className="h-11 sm:h-12 w-auto object-contain" />
            </Link>
            <p className="text-[15px] leading-relaxed text-white/70 max-w-sm">
              Fortbildung für Zahnärzte und Kieferorthopäden rund um Atmung, Schlaf und Funktion – und verständliche
              Information für Patienten und Eltern.
            </p>
            <div className="space-y-2.5 text-[14px]">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0 text-white/50" strokeWidth={1.5} />
                <span>
                  {COMPANY_INFO.companyName} · {COMPANY_INFO.street}, {COMPANY_INFO.zipCity}
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 flex-shrink-0 text-white/50" strokeWidth={1.5} />
                <a href={`mailto:${COMPANY_INFO.email}`} className="hover:text-white transition-colors">
                  {COMPANY_INFO.email}
                </a>
              </div>
            </div>
          </div>

          {/* Akademie */}
          <div className="md:col-span-3 lg:col-span-3 md:col-start-7 lg:col-start-7">
            <h2 className="text-[12px] font-medium uppercase tracking-[0.16em] text-white">Akademie</h2>
            <span className="oa-accent-rule mt-3 mb-6 !w-6" aria-hidden="true" />
            <ul className="space-y-3">
              <li>
                <Link to="/akademie/" className={linkClass}>
                  Akademie
                </Link>
              </li>
              <li>
                <Link to="/dozenten/" className={linkClass}>
                  Dozenten
                </Link>
              </li>
              <li>
                <Link to="/kurse/" className={linkClass}>
                  Kurse
                </Link>
              </li>
              <li>
                <Link to="/mitgliederbereich/" className={`${linkClass} inline-flex items-center gap-1.5`}>
                  <Lock className="w-3.5 h-3.5" strokeWidth={1.5} />
                  <span>Campus-Login</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Standorte & Patienten */}
          <div className="md:col-span-3 lg:col-span-3">
            <h2 className="text-[12px] font-medium uppercase tracking-[0.16em] text-white">Standorte</h2>
            <span className="oa-accent-rule mt-3 mb-6 !w-6" aria-hidden="true" />
            <ul className="space-y-3">
              <li>
                <Link to="/standorte/" className={linkClass}>
                  Standorte
                </Link>
              </li>
              <li>
                <Link to="/standorte/dachau/" className={linkClass}>
                  Open Airway Dachau
                </Link>
              </li>
              <li>
                <Link to="/standorte/hamburg/" className={linkClass}>
                  Open Airway Hamburg
                </Link>
              </li>
              <li className="pt-3">
                <Link to="/patienten/" className={linkClass}>
                  Für Patienten &amp; Eltern
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Rechtliches */}
        <div className="pt-8 flex flex-col-reverse sm:flex-row items-start sm:items-center justify-between gap-5 text-[13px] text-white/50">
          <p>
            © {new Date().getFullYear()} {COMPANY_INFO.companyName}
          </p>
          <nav aria-label="Rechtliches" className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link to="/impressum/" className="hover:text-white transition-colors">
              Impressum
            </Link>
            <Link to="/datenschutz/" className="hover:text-white transition-colors">
              Datenschutz
            </Link>
            <Link to="/agb/" className="hover:text-white transition-colors">
              AGB
            </Link>
            <Link to="/widerruf/" className="hover:text-white transition-colors">
              Widerruf
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
};
