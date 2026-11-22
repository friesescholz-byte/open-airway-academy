import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, FolderLock, SlidersHorizontal, ArrowUpRight } from 'lucide-react';
import { ASSETS, COMPANY_INFO } from '../../constants/assets';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#1C334D] text-slate-300 pt-16 pb-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 pb-14 border-b border-white/10">
          {/* Column 1: Company Profile */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="inline-block" aria-label="Open Airway Academy — Startseite">
              <img
                src={ASSETS.logoWhite}
                alt="Open Airway Academy"
                className="h-11 sm:h-12 w-auto object-contain opacity-95 hover:opacity-100 transition-opacity"
              />
            </Link>
            <p className="text-slate-300/90 text-sm leading-relaxed max-w-sm">
              Wissenschaftlich fundierte Fortbildungsakademie für Zahnärzte und Kieferorthopäden.
              Atemwegsorientierte Diagnostik, funktionelle Kieferentwicklung und gesunder Schlaf — direkt in der Praxis umsetzbar.
            </p>
            <div className="pt-2 space-y-2 text-sm">
              <div className="flex items-start gap-2.5 text-slate-200">
                <MapPin className="w-4 h-4 text-[#64B2E4] mt-0.5 flex-shrink-0" />
                <span>
                  {COMPANY_INFO.companyName} · {COMPANY_INFO.street}, {COMPANY_INFO.zipCity}
                </span>
              </div>
              <div className="flex items-center gap-2.5 text-slate-200">
                <Mail className="w-4 h-4 text-[#64B2E4] flex-shrink-0" />
                <a href={`mailto:${COMPANY_INFO.email}`} className="hover:text-[#64B2E4] transition-colors">
                  {COMPANY_INFO.email}
                </a>
              </div>
            </div>
          </div>

          {/* Column 2: Akademie & Ärzte */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-widest mb-4">
              Akademie (Ärzte)
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="text-slate-300 hover:text-white transition-colors">
                  Startseite
                </Link>
              </li>
              <li>
                <Link to="/kurse/" className="text-slate-300 hover:text-white transition-colors">
                  Kurs-Module (2–5 &amp; KFO)
                </Link>
              </li>
              <li>
                <Link to="/ueber-uns/" className="text-slate-300 hover:text-white transition-colors">
                  Gründer &amp; Referenten
                </Link>
              </li>
              <li>
                <Link to="/standorte/" className="text-slate-300 hover:text-white transition-colors">
                  Standorte &amp; Netzwerk
                </Link>
              </li>
              <li>
                <Link to="/mitgliederbereich/" className="text-[#64B2E4] hover:text-white font-semibold transition-colors inline-flex items-center gap-1">
                  <span>Mitglieder-Campus</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Patienten-Landingpage */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-widest mb-4">
              Für Patienten
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/patienten/" className="text-slate-300 hover:text-white transition-colors">
                  Patienten-Übersicht
                </Link>
              </li>
              <li>
                <Link to="/patienten/#ursachen" className="text-slate-300 hover:text-white transition-colors">
                  Ursachen &amp; Symptome
                </Link>
              </li>
              <li>
                <Link to="/patienten/#babys" className="text-slate-300 hover:text-white transition-colors">
                  Babys, Kinder &amp; Erwachsene
                </Link>
              </li>
              <li>
                <Link to="/patienten/#befit" className="text-slate-300 hover:text-white transition-colors">
                  Ernährung &amp; Schlaf (Be Fit)
                </Link>
              </li>
              <li>
                <Link to="/patienten/#praxisfinder" className="text-slate-300 hover:text-white transition-colors">
                  Zertifizierte Praxis finden
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Portale & Verwaltung */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-widest mb-4">
              System &amp; Intern
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/admin/" className="inline-flex items-center gap-2 text-slate-300 hover:text-[#64B2E4] transition-colors">
                  <SlidersHorizontal className="w-3.5 h-3.5 text-[#64B2E4]" />
                  <span>Betreiber Kurs-CMS &amp; Admin</span>
                </Link>
              </li>
              <li>
                <Link to="/intern/" className="inline-flex items-center gap-2 text-slate-300 hover:text-[#64B2E4] transition-colors">
                  <FolderLock className="w-3.5 h-3.5 text-[#64B2E4]" />
                  <span>Referenten &amp; Team Drive</span>
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} {COMPANY_INFO.companyName}. Alle Rechte vorbehalten.</p>
          <div className="flex flex-wrap items-center gap-5">
            <Link to="/impressum/" className="hover:text-white transition-colors">
              Impressum
            </Link>
            <Link to="/agb/" className="hover:text-white transition-colors">
              AGB
            </Link>
            <Link to="/datenschutz/" className="hover:text-white transition-colors">
              Datenschutz
            </Link>
            <Link to="/widerruf/" className="hover:text-white transition-colors">
              Widerruf
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
