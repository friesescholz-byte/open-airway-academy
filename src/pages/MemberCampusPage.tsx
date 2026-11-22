import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Lock,
  Unlock,
  Play,
  FileText,
  BookOpen,
  ClipboardCheck,
  LogOut,
  CheckCircle2,
  ArrowRight,
  AlertCircle,
  X,
} from 'lucide-react';
import { TurnstileWidget } from '../components/shared/TurnstileWidget';
import type { CampusMaterial, CourseModule, MemberAccount } from '../types/academy';

export const MemberCampusPage: React.FC = () => {
  const [token, setToken] = useState<string>(() => sessionStorage.getItem('oa_campus_token') || '');
  const [member, setMember] = useState<MemberAccount | null>(null);
  const [unlockedCourses, setUnlockedCourses] = useState<CourseModule[]>([]);
  const [lockedCourses, setLockedCourses] = useState<Partial<CourseModule>[]>([]);

  const [email, setEmail] = useState(() => sessionStorage.getItem('oa_recent_campus_email') || '');
  const [password, setPassword] = useState(() => sessionStorage.getItem('oa_recent_campus_code') || '');
  const [turnstileToken, setTurnstileToken] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [activeMaterial, setActiveMaterial] = useState<CampusMaterial | null>(null);

  const loadMyCourses = async (authToken: string) => {
    setLoading(true);
    try {
      const res = await fetch('/api/campus/my-courses', {
        headers: { Authorization: `Bearer ${authToken}` },
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setMember(data.member);
        setUnlockedCourses(data.unlockedCourses || []);
        setLockedCourses(data.lockedCourses || []);
      } else {
        sessionStorage.removeItem('oa_campus_token');
        setToken('');
      }
    } catch {
      // ignore network error
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) {
      loadMyCourses(token);
    }
  }, [token]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    if (!turnstileToken) {
      setErrorMsg('Bitte bestätigen Sie kurz die Sicherheitsprüfung (Turnstile).');
      return;
    }
    setLoading(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          scope: 'campus',
          email: email.trim(),
          password,
          turnstileToken,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setErrorMsg(data.error || 'Anmeldung fehlgeschlagen.');
      } else {
        sessionStorage.setItem('oa_campus_token', data.token);
        setToken(data.token);
      }
    } catch {
      setErrorMsg('Netzwerkfehler bei der Anmeldung.');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem('oa_campus_token');
    setToken('');
    setMember(null);
    setUnlockedCourses([]);
  };

  const getMaterialIcon = (type: CampusMaterial['type']) => {
    switch (type) {
      case 'video':
        return Play;
      case 'pdf':
        return FileText;
      case 'article':
        return BookOpen;
      case 'template':
        return ClipboardCheck;
    }
  };

  if (!token) {
    return (
      <div className="min-h-[82vh] bg-[#FBF9F5]">
        <section className="oa-subpage-hero pt-14 sm:pt-16 pb-12 sm:pb-14 border-b border-white/10">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
            <div className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#9CC2E0] border-l-2 border-[#64B2E4] pl-3.5">
              Geschützter Wissens-Campus
            </div>
            <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-[1.06]">
              Mitgliederbereich für Kursteilnehmer
            </h1>
            <p className="text-base sm:text-lg text-[#C3D1E1] leading-relaxed max-w-2xl">
              Nach Ihrer Kursanmeldung werden Ihre gebuchten Module hier automatisch freigeschaltet: Dauerhafter Zugriff auf Video-Aufzeichnungen, Skripte, Fachartikel und Praxisvorlagen.
            </p>
          </div>
        </section>

        <div className="py-14 sm:py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <div className="bg-white rounded-2xl p-6 border border-slate-200/90 space-y-3 text-xs sm:text-sm text-slate-600 shadow-subtle">
                <div className="font-extrabold text-[#2B4C6F]">Wie erhalten Sie Ihren Zugang?</div>
                <p>
                  • Bei einer verbindlichen Kursanmeldung über das{' '}
                  <Link to="/kurse/#anfrage" className="text-[#2B4C6F] underline font-bold">
                    Anmeldeformular
                  </Link>{' '}
                  wird Ihr Konto automatisch erstellt und sofort freigeschaltet.
                </p>
                <p>
                  • Bestehende Kursteilnehmer nutzen ihre registrierte Praxis-E-Mail und den persönlichen Zugangscode (Demo-Praxis zum Testen: <code>teilnehmer@open-airway.de</code>).
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl p-7 sm:p-10 border border-slate-200/90 border-b-[4px] border-b-slate-300 shadow-elevated">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-11 h-11 rounded-xl bg-[#EBF5FC] text-[#2B4C6F] flex items-center justify-center">
                  <Lock className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-xl font-extrabold text-[#181716]">Campus Login</h2>
                  <p className="text-xs text-slate-500">Nur freigeschaltete Kurse sichtbar</p>
                </div>
              </div>

              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Registrierte Praxis-E-Mail *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="teilnehmer@open-airway.de"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-[#2B4C6F]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Persönlicher Zugangscode / Passwort *
                  </label>
                  <input
                    type="password"
                    required
                    placeholder="Ihr persönlicher Campus-Code"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-[#2B4C6F]"
                  />
                </div>

                <TurnstileWidget
                  onVerify={(t) => {
                    setTurnstileToken(t);
                    setErrorMsg('');
                  }}
                  onExpire={() => setTurnstileToken('')}
                />

                {errorMsg && (
                  <div className="flex items-center gap-2 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold">
                    <AlertCircle className="w-4 h-4 flex-shrink-0" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <button type="submit" disabled={loading} className="btn-primary-tactile w-full py-3.5">
                  <span>{loading ? 'Zugang wird geprüft...' : 'In den Campus einloggen'}</span>
                  <ArrowRight className="w-4 h-4 text-[#64B2E4]" />
                </button>
              </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[82vh] bg-[#FBF9F5] py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Top Welcome Bar */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-subtle flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#2B4C6F]">
              <Unlock className="w-4 h-4 text-[#3E92CA]" />
              <span>Persönlicher Wissens-Campus</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#181716]">
              Willkommen, {member?.name || 'Kollegin / Kollege'}
            </h1>
            <p className="text-sm text-slate-500">
              {member?.practiceName} · {member?.email} ·{' '}
              <strong className="text-[#2B4C6F]">{unlockedCourses.length} Kurs-Module freigeschaltet</strong>
            </p>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="btn-secondary-tactile text-xs py-2.5 px-4 self-start"
          >
            <LogOut className="w-4 h-4" />
            <span>Abmelden</span>
          </button>
        </div>

        {/* Freigeschaltete Kurse */}
        <div className="space-y-8">
          <h2 className="text-2xl font-extrabold text-[#181716]">
            Ihre freigeschalteten Kurs-Unterlagen &amp; Video-Replays
          </h2>

          {unlockedCourses.length === 0 ? (
            <div className="bg-white rounded-3xl p-10 border border-slate-200 text-center space-y-4">
              <p className="text-slate-600">Für Ihr Konto sind aktuell noch keine Kurse freigeschaltet.</p>
              <Link to="/kurse/#anfrage" className="btn-primary-tactile text-sm">
                Kurs auswählen &amp; buchen
              </Link>
            </div>
          ) : (
            <div className="space-y-8">
              {unlockedCourses.map((course) => (
                <div
                  key={course.id}
                  className="bg-white rounded-3xl border border-slate-200/90 border-b-[4px] border-b-[#2B4C6F] shadow-premium overflow-hidden"
                >
                  <div className="p-6 sm:p-8 bg-[#F7FAFC] border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#2B4C6F] mb-1">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                        <span>{course.moduleNumber} · Freigeschaltet</span>
                      </div>
                      <h3 className="text-xl sm:text-2xl font-extrabold text-[#181716]">
                        {course.title}
                      </h3>
                      <p className="text-xs text-slate-500 mt-1">
                        Referenten: {course.speakers.join(', ')} · {course.dates} ({course.location})
                      </p>
                    </div>
                  </div>

                  <div className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {(course.campusMaterials || []).map((mat) => {
                      const MatIcon = getMaterialIcon(mat.type);
                      const isExternal = mat.url.startsWith('http');
                      return (
                        <div
                          key={mat.id}
                          className="bg-[#FBF9F5] rounded-2xl p-5 border border-slate-200/80 flex flex-col justify-between gap-4 hover:bg-white hover:border-[#64B2E4] transition-all"
                        >
                          <div>
                            <div className="flex items-center justify-between gap-2 mb-3">
                              <span className="w-9 h-9 rounded-xl bg-[#EBF5FC] text-[#2B4C6F] flex items-center justify-center">
                                <MatIcon className="w-4 h-4" />
                              </span>
                              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                                {mat.meta}
                              </span>
                            </div>
                            <h4 className="font-extrabold text-sm text-[#181716] leading-snug mb-1.5">
                              {mat.title}
                            </h4>
                            <p className="text-xs text-slate-600 leading-relaxed">
                              {mat.description}
                            </p>
                          </div>

                          {isExternal ? (
                            <a
                              href={mat.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-xs font-extrabold text-[#2B4C6F] hover:underline inline-flex items-center gap-1.5"
                            >
                              <span>Unterlage öffnen / herunterladen</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </a>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setActiveMaterial(mat)}
                              className="text-xs font-extrabold text-[#2B4C6F] hover:underline inline-flex items-center gap-1.5 text-left"
                            >
                              <span>
                                {mat.type === 'video' ? 'Video-Aufzeichnung abspielen' : 'Inhalt im Campus öffnen'}
                              </span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Noch nicht gebuchte Kurse (dezent gesperrt) */}
        {lockedCourses.length > 0 && (
          <div className="space-y-5 pt-4">
            <h3 className="text-lg font-extrabold text-slate-700">
              Weitere Akademie-Module (nach Buchung verfügbar)
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {lockedCourses.map((lc) => (
                <div
                  key={lc.id}
                  className="bg-white/70 rounded-2xl p-5 border border-slate-200/80 flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs font-bold text-slate-400 mb-1.5">
                      <span>{lc.moduleNumber}</span>
                      <Lock className="w-3.5 h-3.5" />
                    </div>
                    <div className="font-bold text-sm text-slate-700 leading-snug">
                      {lc.title}
                    </div>
                    <div className="text-xs text-slate-500 mt-1">{lc.dates}</div>
                  </div>
                  <Link
                    to={`/kurse/#${lc.id}`}
                    className="text-xs font-bold text-[#2B4C6F] hover:underline inline-flex items-center gap-1"
                  >
                    <span>Modul ansehen &amp; buchen</span>
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Campus Viewer Modal */}
      {activeMaterial && (
        <div className="fixed inset-0 z-50 bg-[#181716]/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden border border-slate-200 shadow-elevated">
            <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-[#2B4C6F]">
                  Open Airway Campus · {activeMaterial.meta}
                </div>
                <div className="font-extrabold text-base text-[#181716]">
                  {activeMaterial.title}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setActiveMaterial(null)}
                className="p-2 rounded-xl hover:bg-slate-100 text-slate-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 sm:p-8 space-y-4">
              <div className="aspect-video rounded-2xl bg-[#1C334D] text-white flex flex-col items-center justify-center p-6 text-center space-y-3">
                <div className="w-14 h-14 rounded-full bg-[#64B2E4]/20 border border-[#64B2E4] flex items-center justify-center">
                  <Play className="w-6 h-6 text-[#64B2E4] fill-current" />
                </div>
                <div className="font-bold text-base max-w-md">{activeMaterial.title}</div>
                <p className="text-xs text-slate-300 max-w-md">{activeMaterial.description}</p>
                <span className="text-[11px] text-[#B6DDF7] font-semibold">
                  Bereitgestellt über den geschützten Mitglieder-Campus (Stand {activeMaterial.updatedAt})
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
