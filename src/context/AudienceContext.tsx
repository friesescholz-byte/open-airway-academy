import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Zielgruppen-Zustand der Website.
 * - 'fachpublikum': Zahnärzte & Kieferorthopäden (Standard)
 * - 'patienten':    Patienten & Eltern
 *
 * Die Wahl bleibt beim Weiterklicken erhalten (localStorage 'oa-audience').
 * Eindeutige Routen setzen die Zielgruppe automatisch:
 *   /patienten…                  → 'patienten'
 *   /, /akademie, /dozenten, /kurse → 'fachpublikum' (Startseite = Fachpublikums-Startseite)
 * Neutrale Seiten (Standorte, Rechtliches, Campus) behalten die zuletzt gewählte Zielgruppe.
 */
export type Audience = 'fachpublikum' | 'patienten';

const STORAGE_KEY = 'oa-audience';

interface AudienceContextValue {
  audience: Audience;
  setAudience: (audience: Audience) => void;
}

const AudienceContext = createContext<AudienceContextValue | undefined>(undefined);

const readStoredAudience = (): Audience => {
  if (typeof window === 'undefined') return 'fachpublikum';
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return stored === 'patienten' ? 'patienten' : 'fachpublikum';
  } catch {
    return 'fachpublikum';
  }
};

const audienceForPath = (pathname: string): Audience | null => {
  const path = pathname.toLowerCase();
  if (path.startsWith('/patienten') || path.startsWith('/patients')) return 'patienten';
  if (
    path === '/' ||
    path.startsWith('/akademie') ||
    path.startsWith('/ueber-uns') ||
    path.startsWith('/dozenten') ||
    path.startsWith('/kurse') ||
    path.startsWith('/courses')
  ) {
    return 'fachpublikum';
  }
  return null;
};

export const AudienceProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const [audience, setAudienceState] = useState<Audience>(
    () => audienceForPath(location.pathname) ?? readStoredAudience()
  );

  const setAudience = useCallback((next: Audience) => {
    setAudienceState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* localStorage nicht verfügbar (z. B. Privatmodus) – Zustand bleibt im Speicher */
    }
  }, []);

  useEffect(() => {
    const routeAudience = audienceForPath(location.pathname);
    if (routeAudience && routeAudience !== audience) {
      setAudience(routeAudience);
    }
  }, [location.pathname, audience, setAudience]);

  return (
    <AudienceContext.Provider value={{ audience, setAudience }}>{children}</AudienceContext.Provider>
  );
};

export const useAudience = (): AudienceContextValue => {
  const ctx = useContext(AudienceContext);
  if (!ctx) {
    throw new Error('useAudience muss innerhalb von <AudienceProvider> verwendet werden.');
  }
  return ctx;
};
