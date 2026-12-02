import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Building2,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Map as MapIcon,
  MapPin,
  Search,
  Stethoscope,
  X as CloseIcon,
} from 'lucide-react';
import { useAcademy } from '../../context/AcademyContext';

const PARTNERS_PER_PAGE = 6;
const MAP_EMBED_URL =
  'https://www.google.com/maps/d/u/0/embed?mid=1qemQgirGYoXv9XLjErtpo94cyfHZizU&hl=de';
const MAP_VIEWER_URL =
  'https://www.google.com/maps/d/u/0/viewer?mid=1qemQgirGYoXv9XLjErtpo94cyfHZizU&hl=de&femb=1&ll=50.5%2C10.5&z=6';

interface PracticeFinderSectionProps {
  id?: string;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  bgClass?: string;
  defaultShowMap?: boolean;
  minimalCards?: boolean;
  bottomSlot?: React.ReactNode;
}

// „Open Airway Partner“ (eigene lokale Homepage) vs. „Open Airway Standort“ (Praxen, die Kurse
// absolviert haben und das Airway-Konzept anbieten).
type CategoryFilter = 'all' | 'partner' | 'standort';
const isPartnerEntry = (badgeType?: string) => badgeType === 'partner';

export const PracticeFinderSection: React.FC<PracticeFinderSectionProps> = ({
  id = 'network',
  eyebrow = 'Praxisfinder & Ärztenetzwerk',
  title,
  subtitle,
  bgClass = 'bg-[#F7FAFC]',
  defaultShowMap = true,
  minimalCards = false,
  bottomSlot,
}) => {
  const { partners } = useAcademy();
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('all');
  const [selectedCity, setSelectedCity] = useState<string>('all');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [showMap, setShowMap] = useState<boolean>(defaultShowMap);

  const uniqueCities = useMemo(() => {
    const cities = Array.from(
      new Set(partners.map((p) => p.city?.trim()).filter(Boolean))
    );
    return cities.sort((a, b) => a.localeCompare(b, 'de'));
  }, [partners]);

  const partnerCount = useMemo(
    () => partners.filter((p) => isPartnerEntry(p.badgeType)).length,
    [partners]
  );
  const standortCount = useMemo(
    () => partners.filter((p) => !isPartnerEntry(p.badgeType)).length,
    [partners]
  );

  const filteredPartners = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return partners.filter((p) => {
      const matchesCat =
        categoryFilter === 'all'
          ? true
          : categoryFilter === 'partner'
          ? isPartnerEntry(p.badgeType)
          : !isPartnerEntry(p.badgeType);
      const matchesCity = selectedCity === 'all' || p.city?.trim() === selectedCity;
      const matchesQuery =
        !q ||
        `${p.city} ${p.practiceName} ${p.leadDoctor} ${p.address} ${p.focus}`
          .toLowerCase()
          .includes(q);
      return matchesCat && matchesCity && matchesQuery;
    });
  }, [partners, searchQuery, categoryFilter, selectedCity]);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, categoryFilter, selectedCity]);

  const totalPages = Math.max(1, Math.ceil(filteredPartners.length / PARTNERS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedPartners = filteredPartners.slice(
    (safePage - 1) * PARTNERS_PER_PAGE,
    safePage * PARTNERS_PER_PAGE
  );

  const rangeStart = filteredPartners.length === 0 ? 0 : (safePage - 1) * PARTNERS_PER_PAGE + 1;
  const rangeEnd = Math.min(safePage * PARTNERS_PER_PAGE, filteredPartners.length);

  return (
    <section id={id} className={`py-20 sm:py-24 ${bgClass}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-3xl">
            <span className="editorial-eyebrow mb-3">{eyebrow}</span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#181716]">
              {title}
            </h2>
            {subtitle && (
              <p className="mt-4 text-base text-slate-600 leading-relaxed">{subtitle}</p>
            )}
          </div>

          <button
            type="button"
            onClick={() => setShowMap((v) => !v)}
            className="btn-secondary-tactile self-start lg:self-auto text-xs py-2.5 px-4 whitespace-nowrap bg-white"
          >
            <MapIcon className="w-4 h-4 text-[#2B4C6F]" />
            <span>{showMap ? 'Karte ausblenden' : 'Standortkarte anzeigen'}</span>
          </button>
        </div>

        {/* Aufgeräumte Suchleiste & Filterleiste */}
        <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/90 shadow-subtle mb-8 space-y-4">
          <div className="flex flex-col lg:flex-row lg:items-center gap-3.5">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[#2B4C6F] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Nach Name, Praxis, Ort oder PLZ suchen…"
                aria-label="Nach Name, Praxis, Adresse oder PLZ suchen"
                className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-slate-300 text-sm text-[#181716] bg-[#FBF9F5] focus:bg-white focus:outline-none focus:border-[#2B4C6F]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#181716]"
                  aria-label="Suche zurücksetzen"
                >
                  <CloseIcon className="w-4 h-4" />
                </button>
              )}
            </div>

            {uniqueCities.length > 0 && (
              <div className="sm:w-56">
                <select
                  value={selectedCity}
                  onChange={(e) => setSelectedCity(e.target.value)}
                  aria-label="Nach Stadt oder Ort filtern"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold text-[#181716] bg-[#FBF9F5] focus:bg-white focus:outline-none focus:border-[#2B4C6F]"
                >
                  <option value="all">Alle Orte ({uniqueCities.length})</option>
                  {uniqueCities.map((city) => (
                    <option key={city} value={city}>
                      {city}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setCategoryFilter('all')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors border ${
                  categoryFilter === 'all'
                    ? 'bg-[#13294B] text-white border-[#13294B]'
                    : 'bg-[#F7FAFC] text-slate-700 border-slate-200 hover:border-[#2B4C6F]'
                }`}
              >
                Alle ({partners.length})
              </button>
              <button
                type="button"
                onClick={() => setCategoryFilter('partner')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors border ${
                  categoryFilter === 'partner'
                    ? 'bg-[#13294B] text-white border-[#13294B]'
                    : 'bg-[#F7FAFC] text-slate-700 border-slate-200 hover:border-[#2B4C6F]'
                }`}
              >
                Open Airway Partner ({partnerCount})
              </button>
              <button
                type="button"
                onClick={() => setCategoryFilter('standort')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors border ${
                  categoryFilter === 'standort'
                    ? 'bg-[#13294B] text-white border-[#13294B]'
                    : 'bg-[#F7FAFC] text-slate-700 border-slate-200 hover:border-[#2B4C6F]'
                }`}
              >
                Open Airway Standorte ({standortCount})
              </button>
            </div>

            <div className="text-xs font-semibold text-slate-500">
              <strong>{filteredPartners.length}</strong>{' '}
              {filteredPartners.length === 1 ? 'Eintrag' : 'Einträge'} · 6 pro Seite
            </div>
          </div>
        </div>

        {/* 6-Einträge-Ansicht */}
        {paginatedPartners.length === 0 ? (
          <div className="bg-white rounded-3xl p-10 border border-slate-200 text-center space-y-3 mb-10">
            <div className="text-base font-extrabold text-[#181716]">
              Keine passenden Praxen oder Standorte gefunden
            </div>
            <p className="text-sm text-slate-600">
              Prüfen Sie Ihre Eingabe oder setzen Sie die Filterung zurück.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setCategoryFilter('all');
                setSelectedCity('all');
              }}
              className="btn-secondary-tactile text-xs py-2 px-4 inline-flex"
            >
              Filter zurücksetzen
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
            {paginatedPartners.map((p) => {
              const hasExternalUrl = Boolean(p.path && p.path.startsWith('http'));
              const hasInternalPage = Boolean(p.path && p.path.startsWith('/') && !p.path.includes('#'));
              const isPartner = isPartnerEntry(p.badgeType);
              return (
                <div
                  key={p.id}
                  id={p.id}
                  className="oa-hover-card bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/90 border-b-[4px] border-b-slate-300 shadow-subtle flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3.5">
                    <div className="flex items-center justify-between gap-4">
                      {p.logo ? (
                        <img
                          src={p.logo}
                          alt={`Open Airway ${p.city}`}
                          className="h-11 sm:h-12 w-auto object-contain"
                          loading="lazy"
                        />
                      ) : (
                        <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#2B4C6F]">
                          <Stethoscope className="w-4 h-4 text-[#3E92CA]" />
                          <span>{p.city}</span>
                        </div>
                      )}
                      <span
                        className={`text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-md ${
                          isPartner
                            ? 'bg-[#13294B] text-white border border-[#13294B]'
                            : 'bg-[#EBF5FC] text-[#2B4C6F] border border-[#64B2E4]/40'
                        }`}
                      >
                        {isPartner ? 'Open Airway Partner' : 'Open Airway Standort'}
                      </span>
                    </div>

                    <div>
                      <h3 className="text-lg sm:text-xl font-extrabold text-[#181716] leading-snug">
                        {p.practiceName}
                      </h3>
                      <div className="text-sm font-bold text-[#2B4C6F] mt-1">{p.leadDoctor}</div>
                    </div>

                    <div className="flex items-start gap-2 text-sm text-slate-600">
                      <Building2 className="w-4 h-4 text-[#3E92CA] mt-0.5 flex-shrink-0" />
                      <span>{p.address}</span>
                    </div>

                    {!minimalCards && p.focus && (
                      <p className="text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3.5">
                        {p.focus}
                      </p>
                    )}
                  </div>

                  {hasInternalPage && p.path && (
                    <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                      <Link
                        to={p.path}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#2B4C6F] hover:text-[#13294B] transition-colors"
                      >
                        <span>Zur Seite von Open Airway {p.city}</span>
                        <ArrowRight className="w-3.5 h-3.5 text-[#3E92CA]" strokeWidth={1.5} />
                      </Link>
                    </div>
                  )}

                  {hasExternalUrl && p.path && (
                    <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                      <a
                        href={p.path}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#2B4C6F] hover:text-[#13294B] transition-colors"
                      >
                        <span>Zur Praxis-Website</span>
                        <ExternalLink className="w-3.5 h-3.5 text-[#3E92CA]" />
                      </a>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* Seitennavigation (immer 6 pro Seite) */}
        {filteredPartners.length > 0 && (
          <div className="flex flex-wrap items-center justify-between gap-4 mb-12 px-1">
            <div className="text-xs font-semibold text-slate-500">
              Angezeigt werden <strong>{rangeStart}–{rangeEnd}</strong> von{' '}
              <strong>{filteredPartners.length}</strong> Einträgen (Seite {safePage} von{' '}
              {totalPages})
            </div>

            {totalPages > 1 && (
              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  disabled={safePage === 1}
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  className="inline-flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-bold border border-slate-200 bg-white text-[#181716] disabled:opacity-40 hover:border-[#2B4C6F] transition-colors"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  <span>Zurück</span>
                </button>
                {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((pageNum) => (
                  <button
                    key={pageNum}
                    type="button"
                    onClick={() => setCurrentPage(pageNum)}
                    className={`w-9 h-9 rounded-xl text-xs font-extrabold border transition-colors ${
                      safePage === pageNum
                        ? 'bg-[#13294B] text-white border-[#13294B]'
                        : 'bg-white text-slate-700 border-slate-200 hover:border-[#2B4C6F]'
                    }`}
                  >
                    {pageNum}
                  </button>
                ))}
                <button
                  type="button"
                  disabled={safePage === totalPages}
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                  className="inline-flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-bold border border-slate-200 bg-white text-[#181716] disabled:opacity-40 hover:border-[#2B4C6F] transition-colors"
                >
                  <span>Nächste Seite</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>
        )}

        {/* Eingebettete interaktive Open Airway Standort-Karte */}
        {showMap && (
          <div className="bg-white rounded-3xl border border-slate-200/90 shadow-subtle overflow-hidden mb-12">
            <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-4 border-b border-slate-100 bg-[#FAF9F6]">
              <div className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-[#2B4C6F]" />
                <span className="text-sm font-extrabold text-[#13294B]">
                  Interaktive Open Airway Standort-Karte (DACH)
                </span>
              </div>
              <a
                href={MAP_VIEWER_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#2B4C6F] hover:text-[#13294B]"
              >
                <span>In Google Maps öffnen</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
            <div className="w-full h-[380px] sm:h-[460px] bg-slate-100">
              <iframe
                src={MAP_EMBED_URL}
                title="Open Airway Standorte und kooperierende Ärzte Karte"
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        )}

        {bottomSlot}
      </div>
    </section>
  );
};
