import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  BookOpen,
  Users,
  Plus,
  Save,
  Trash2,
  Check,
  LogOut,
  AlertCircle,
  ExternalLink,
  FolderLock,
  MapPin,
  UserCheck,
} from 'lucide-react';
import { useAcademy } from '../context/AcademyContext';
import { ASSETS } from '../constants/assets';
import { TurnstileWidget } from '../components/shared/TurnstileWidget';
import type {
  BookingRecord,
  CampusMaterial,
  CourseModule,
  MemberAccount,
  PartnerPractice,
  SpeakerProfile,
} from '../types/academy';

export const AdminPortalPage: React.FC = () => {
  const { refreshCourses, refreshSpeakers, refreshPartners } = useAcademy();
  const [token, setToken] = useState<string>(() => sessionStorage.getItem('oa_admin_token') || '');
  const [password, setPassword] = useState('');
  const [turnstileToken, setTurnstileToken] = useState('');
  const [authError, setAuthError] = useState('');
  const [loading, setLoading] = useState(false);

  const [activeTab, setActiveTab] = useState<
    'courses' | 'speakers' | 'partners' | 'members' | 'bookings'
  >('courses');
  const [courses, setCourses] = useState<CourseModule[]>([]);
  const [speakers, setSpeakers] = useState<SpeakerProfile[]>([]);
  const [partners, setPartners] = useState<PartnerPractice[]>([]);
  const [bookings, setBookings] = useState<BookingRecord[]>([]);
  const [members, setMembers] = useState<MemberAccount[]>([]);
  const [selectedCourseId, setSelectedCourseId] = useState<string>('');
  const [selectedSpeakerId, setSelectedSpeakerId] = useState<string>('');
  const [selectedPartnerId, setSelectedPartnerId] = useState<string>('');
  const [saveToast, setSaveToast] = useState('');

  // Neuen Teilnehmer anlegen
  const [newMemberEmail, setNewMemberEmail] = useState('');
  const [newMemberName, setNewMemberName] = useState('');
  const [newMemberPractice, setNewMemberPractice] = useState('');

  // Neues Campus-Material für gewählten Kurs
  const [newMatTitle, setNewMatTitle] = useState('');
  const [newMatType, setNewMatType] = useState<CampusMaterial['type']>('video');
  const [newMatMeta, setNewMatMeta] = useState('45 Min · HD-Video');
  const [newMatUrl, setNewMatUrl] = useState('#video-stream');

  const fetchOverview = async (authToken: string) => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/overview', {
        headers: { Authorization: `Bearer ${authToken}` },
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setCourses(data.courses || []);
        setSpeakers(data.speakers || []);
        setPartners(data.partners || []);
        setBookings(data.bookings || []);
        setMembers(data.members || []);
        if (!selectedCourseId && data.courses?.length > 0) {
          setSelectedCourseId(data.courses[0].id);
        }
        if (!selectedSpeakerId && data.speakers?.length > 0) {
          setSelectedSpeakerId(data.speakers[0].id);
        }
        if (!selectedPartnerId && data.partners?.length > 0) {
          setSelectedPartnerId(data.partners[0].id);
        }
      } else {
        sessionStorage.removeItem('oa_admin_token');
        setToken('');
      }
    } catch {
      // ignore
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) fetchOverview(token);
  }, [token]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    if (!turnstileToken) {
      setAuthError('Bitte bestätigen Sie kurz die Turnstile-Sicherheitsprüfung.');
      return;
    }
    setLoading(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ scope: 'admin', password, turnstileToken }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setAuthError(data.error || 'Anmeldung fehlgeschlagen.');
      } else {
        sessionStorage.setItem('oa_admin_token', data.token);
        setToken(data.token);
      }
    } catch {
      setAuthError('Verbindungsfehler bei der Anmeldung.');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem('oa_admin_token');
    setToken('');
  };

  const flashToast = (msg: string) => {
    setSaveToast(msg);
    setTimeout(() => setSaveToast(''), 3500);
  };

  const persistCourses = async (updatedList: CourseModule[], msg = 'Kursdaten gespeichert & live aktualisiert.') => {
    const res = await fetch('/api/admin/courses', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ courses: updatedList }),
    });
    if (res.ok) {
      setCourses(updatedList);
      await refreshCourses();
      flashToast(msg);
    }
  };

  const persistSpeakers = async (updatedList: SpeakerProfile[], msg = 'Referenten & Beirat live gespeichert.') => {
    const res = await fetch('/api/admin/speakers', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ speakers: updatedList }),
    });
    if (res.ok) {
      setSpeakers(updatedList);
      await refreshSpeakers();
      flashToast(msg);
    }
  };

  const persistPartners = async (updatedList: PartnerPractice[], msg = 'Kooperierende Ärzte & Standorte live gespeichert.') => {
    const res = await fetch('/api/admin/partners', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ partners: updatedList }),
    });
    if (res.ok) {
      setPartners(updatedList);
      await refreshPartners();
      flashToast(msg);
    }
  };

  const activeCourse = courses.find((c) => c.id === selectedCourseId) || courses[0];
  const activeSpeaker = speakers.find((s) => s.id === selectedSpeakerId) || speakers[0];
  const activePartner = partners.find((p) => p.id === selectedPartnerId) || partners[0];

  const updateActiveField = <K extends keyof CourseModule>(field: K, value: CourseModule[K]) => {
    if (!activeCourse) return;
    setCourses((prev) =>
      prev.map((c) => (c.id === activeCourse.id ? { ...c, [field]: value } : c))
    );
  };

  const updateActiveSpeakerField = <K extends keyof SpeakerProfile>(field: K, value: SpeakerProfile[K]) => {
    if (!activeSpeaker) return;
    setSpeakers((prev) =>
      prev.map((s) => (s.id === activeSpeaker.id ? { ...s, [field]: value } : s))
    );
  };

  const updateActivePartnerField = <K extends keyof PartnerPractice>(field: K, value: PartnerPractice[K]) => {
    if (!activePartner) return;
    setPartners((prev) =>
      prev.map((p) => (p.id === activePartner.id ? { ...p, [field]: value } : p))
    );
  };

  const handleAddSpeaker = () => {
    const created: SpeakerProfile = {
      id: 'ref-' + Date.now().toString().slice(-5),
      name: 'Dr. med. dent. Neuer Referent',
      role: 'Zahnarzt / Facharzt · Stadt',
      specialty: 'Airway-Diagnostik & Therapie',
      cityCountry: 'Deutschland · Referent',
      photo: ASSETS.icon,
      bio: 'Kurzbiografie und fachlicher Schwerpunkt im Bereich atemwegsorientierte Zahnmedizin und Schlaf.',
    };
    const next = [...speakers, created];
    setSpeakers(next);
    setSelectedSpeakerId(created.id);
    persistSpeakers(next, 'Neuer Referent / Beirat hinzugefügt!');
  };

  const handleDeleteSpeaker = (id: string) => {
    const next = speakers.filter((s) => s.id !== id);
    setSpeakers(next);
    if (selectedSpeakerId === id && next[0]) setSelectedSpeakerId(next[0].id);
    persistSpeakers(next, 'Referent entfernt.');
  };

  const handleAddPartner = () => {
    const created: PartnerPractice = {
      id: 'kooperation-' + Date.now().toString().slice(-5),
      city: 'München',
      practiceName: 'Neue Praxis für Atemweg & Zahnmedizin',
      leadDoctor: 'Dr. med. dent. Vorname Nachname',
      address: 'Musterstraße 10, 80331 München',
      badgeType: 'kooperation',
      logo: '',
      path: '/standorte/#network',
      focus: 'Interdisziplinäre Kooperation für Nasenatmung, Kieferentwicklung und gesunden Schlaf.',
    };
    const next = [created, ...partners];
    setPartners(next);
    setSelectedPartnerId(created.id);
    persistPartners(next, 'Neuer kooperierender Arzt / Standort angelegt!');
  };

  const handleDeletePartner = (id: string) => {
    const next = partners.filter((p) => p.id !== id);
    setPartners(next);
    if (selectedPartnerId === id && next[0]) setSelectedPartnerId(next[0].id);
    persistPartners(next, 'Praxis / Eintrag entfernt.');
  };

  const handleAddCourse = () => {
    const id = 'kurs-' + (courses.length + 1) + '-' + Date.now().toString().slice(-3);
    const created: CourseModule = {
      id,
      code: `MODUL ${courses.length + 1}`,
      moduleNumber: `Kurs ${courses.length + 1}`,
      title: 'Neues Airway-Fortbildungsmodul',
      subtitle: 'Praxisorientiertes Curriculum für Zahnärzte und Kieferorthopäden',
      dates: 'Termin folgt 2027',
      schedule: 'Freitag 12:00 – 17:30 Uhr · Samstag 09:00 – 17:00 Uhr',
      location: 'München',
      venueName: 'Highlight Towers München',
      venueAddress: 'Mies-van-der-Rohe-Straße 6, 80807 München',
      language: 'Deutsch',
      cmePoints: 'Inkl. Teilnahmezertifikat',
      priceNet: 1500,
      priceLabel: '1.500 € zzgl. MwSt.',
      discountNote: 'Ab 3 Kursen: 100 € Rabatt pro Kurs',
      targetAudience: 'Zahnärzte & Kieferorthopäden',
      speakers: ['Dr. Matthias Müller'],
      summary: 'Beschreibung des neuen Kurses im einheitlichen Design.',
      contents: ['Praxisrelevanter Schwerpunkt 1', 'Hands-on Fallbesprechung'],
      goals: ['Direkte Integration in den Praxisalltag'],
      includes: ['Kaffeepausen & Mittagessen', 'Teilnahmezertifikat', 'Campus-Zugang'],
      pdfUrl: 'https://open-airway.de/kurse/',
      status: 'open',
      campusMaterials: [],
    };
    const next = [...courses, created];
    setCourses(next);
    setSelectedCourseId(created.id);
    persistCourses(next, 'Neues Kurs-Modul angelegt!');
  };

  const handleAddMaterial = () => {
    if (!activeCourse || !newMatTitle.trim()) return;
    const item: CampusMaterial = {
      id: 'mat-' + Date.now(),
      type: newMatType,
      title: newMatTitle.trim(),
      description: 'Hochgeladen im Betreiber-CMS für Kursteilnehmer.',
      meta: newMatMeta.trim() || 'Dokument',
      url: newMatUrl.trim() || '#campus-item',
      updatedAt: new Date().toISOString().slice(0, 10),
    };
    const updated = courses.map((c) =>
      c.id === activeCourse.id
        ? { ...c, campusMaterials: [...(c.campusMaterials || []), item] }
        : c
    );
    setNewMatTitle('');
    persistCourses(updated, 'Campus-Inhalt zum Kurs hinzugefügt!');
  };

  const handleRemoveMaterial = (matId: string) => {
    if (!activeCourse) return;
    const updated = courses.map((c) =>
      c.id === activeCourse.id
        ? { ...c, campusMaterials: (c.campusMaterials || []).filter((m) => m.id !== matId) }
        : c
    );
    persistCourses(updated, 'Campus-Inhalt entfernt.');
  };

  const toggleMemberCourseUnlock = async (member: MemberAccount, courseId: string) => {
    const current = member.unlockedCourseIds || [];
    const nextIds = current.includes(courseId)
      ? current.filter((x) => x !== courseId)
      : [...current, courseId];

    const res = await fetch('/api/admin/members/unlock', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        email: member.email,
        name: member.name,
        practiceName: member.practiceName,
        unlockedCourseIds: nextIds,
      }),
    });
    const data = await res.json();
    if (res.ok && data.success) {
      setMembers(data.members);
      flashToast(`Freischaltung für ${member.name} aktualisiert.`);
    }
  };

  const handleCreateMember = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMemberEmail.trim()) return;
    const res = await fetch('/api/admin/members/unlock', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        email: newMemberEmail.trim(),
        name: newMemberName.trim() || newMemberEmail.trim(),
        practiceName: newMemberPractice.trim() || 'Praxis',
        unlockedCourseIds: courses[1] ? [courses[1].id] : [],
      }),
    });
    const data = await res.json();
    if (res.ok && data.success) {
      setMembers(data.members);
      setNewMemberEmail('');
      setNewMemberName('');
      setNewMemberPractice('');
      flashToast('Neuer Teilnehmer angelegt & Zugangscode erstellt.');
    }
  };

  if (!token) {
    return (
      <div className="min-h-[82vh] bg-[#FBF9F5] flex items-center justify-center py-16 px-4">
        <div className="max-w-md w-full bg-white rounded-3xl p-8 sm:p-10 border border-slate-200/90 border-b-[4px] border-b-slate-300 shadow-elevated space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-[#2B4C6F] text-white flex items-center justify-center">
              <ShieldCheck className="w-6 h-6 text-[#64B2E4]" />
            </div>
            <div>
              <div className="text-xs font-extrabold uppercase tracking-wider text-[#3E92CA]">
                Scholz &amp; Friese · Betreiber-CMS
              </div>
              <h1 className="text-xl font-extrabold text-[#181716]">
                Akademie Admin-Panel
              </h1>
            </div>
          </div>

          <p className="text-sm text-slate-600 leading-relaxed">
            Zentrale Pflege aller Kurs-Module im einheitlichen Design, Verwaltung eingehender Anmeldungen sowie Freischaltung der Mitgliederbereich-Zugänge.
          </p>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Administrator-Passwort *
              </label>
              <input
                type="password"
                name="password"
                required
                placeholder="Admin-Passwort eingeben"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-[#2B4C6F]"
              />
            </div>

            <div className="cf-turnstile-host">
              <TurnstileWidget
                onVerify={(t) => {
                  setTurnstileToken(t);
                  setAuthError('');
                }}
                onExpire={() => setTurnstileToken('')}
              />
            </div>

            {authError && (
              <div className="flex items-center gap-2 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>{authError}</span>
              </div>
            )}

            <button type="submit" disabled={loading} className="btn-primary-tactile w-full py-3.5">
              <span>{loading ? 'Prüfe Berechtigung...' : 'Admin-Dashboard öffnen'}</span>
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[85vh] bg-[#FBF9F5] py-10 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Admin Top Header */}
        <div className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200 shadow-subtle flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="text-xs font-extrabold uppercase tracking-wider text-[#3E92CA]">
              Betreiber-Dashboard &amp; Kurs-CMS
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#181716]">
              Open Airway Academy Verwaltung
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link to="/intern/" className="btn-secondary-tactile text-xs py-2.5 px-4">
              <FolderLock className="w-4 h-4 text-[#2B4C6F]" />
              <span>Zum Referenten-Drive</span>
            </Link>
            <Link to="/kurse/" className="btn-secondary-tactile text-xs py-2.5 px-4">
              <ExternalLink className="w-4 h-4 text-[#2B4C6F]" />
              <span>Live Kurs-Seite</span>
            </Link>
            <button type="button" onClick={handleLogout} className="btn-secondary-tactile text-xs py-2.5 px-4">
              <LogOut className="w-4 h-4" />
              <span>Logout</span>
            </button>
          </div>
        </div>

        {saveToast && (
          <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-bold flex items-center gap-2">
            <Check className="w-4 h-4" />
            <span>{saveToast}</span>
          </div>
        )}

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-3">
          {[
            { id: 'courses', label: `Kurs-CMS (${courses.length})`, icon: BookOpen },
            { id: 'speakers', label: `Referenten & Beirat (${speakers.length})`, icon: UserCheck },
            { id: 'partners', label: `Kooperierende Ärzte & Standorte (${partners.length})`, icon: MapPin },
            { id: 'members', label: `Teilnehmer & Freischaltung (${members.length})`, icon: Users },
            { id: 'bookings', label: `Anmeldungen & Exposés (${bookings.length})`, icon: ShieldCheck },
          ].map((tab) => {
            const TabIcon = tab.icon;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id as any)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold border transition-all ${
                  activeTab === tab.id
                    ? 'bg-[#2B4C6F] text-white border-[#1C334D]'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-[#2B4C6F]'
                }`}
              >
                <TabIcon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* TAB 1: KURS CMS */}
        {activeTab === 'courses' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-4 space-y-3">
              <button
                type="button"
                onClick={handleAddCourse}
                className="btn-primary-tactile w-full text-xs py-3"
              >
                <Plus className="w-4 h-4 text-[#64B2E4]" />
                <span>Neues Kurs-Modul anlegen</span>
              </button>

              <div className="space-y-2">
                {courses.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setSelectedCourseId(c.id)}
                    className={`w-full text-left p-4 rounded-2xl border transition-all ${
                      activeCourse?.id === c.id
                        ? 'bg-white border-[#2B4C6F] shadow-sm border-l-4 border-l-[#64B2E4]'
                        : 'bg-white/70 border-slate-200 hover:bg-white'
                    }`}
                  >
                    <div className="flex items-center justify-between text-[11px] font-extrabold text-[#3E92CA] uppercase">
                      <span>{c.moduleNumber}</span>
                      <span className="text-slate-500">{c.priceLabel}</span>
                    </div>
                    <div className="font-bold text-sm text-[#181716] mt-1 line-clamp-1">{c.title}</div>
                    <div className="text-xs text-slate-500 mt-0.5">{c.dates} · {c.location}</div>
                  </button>
                ))}
              </div>
            </div>

            {activeCourse && (
              <div className="lg:col-span-8 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-premium space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-200">
                  <div>
                    <div className="text-xs font-extrabold uppercase tracking-wider text-[#3E92CA]">
                      Einheitliches Kurs-Template bearbeiten
                    </div>
                    <h2 className="text-xl font-extrabold text-[#181716]">{activeCourse.moduleNumber}</h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => persistCourses(courses)}
                    className="btn-primary-tactile text-xs py-2.5 px-5"
                  >
                    <Save className="w-4 h-4 text-[#64B2E4]" />
                    <span>Änderungen live speichern</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">Modul-Bezeichnung</label>
                    <input
                      type="text"
                      value={activeCourse.moduleNumber}
                      onChange={(e) => updateActiveField('moduleNumber', e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-300"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">Preis-Anzeige (Netto)</label>
                    <input
                      type="text"
                      value={activeCourse.priceLabel}
                      onChange={(e) => updateActiveField('priceLabel', e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-300"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold text-slate-600 mb-1">Kurstitel</label>
                    <input
                      type="text"
                      value={activeCourse.title}
                      onChange={(e) => updateActiveField('title', e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-300 font-bold"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">Datum</label>
                    <input
                      type="text"
                      value={activeCourse.dates}
                      onChange={(e) => updateActiveField('dates', e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-300"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">Veranstaltungsort / Location</label>
                    <input
                      type="text"
                      value={activeCourse.venueName}
                      onChange={(e) => updateActiveField('venueName', e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-300"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">Referenten (kommagetrennt)</label>
                    <input
                      type="text"
                      value={activeCourse.speakers.join(', ')}
                      onChange={(e) =>
                        updateActiveField(
                          'speakers',
                          e.target.value.split(',').map((s) => s.trim()).filter(Boolean)
                        )
                      }
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-300"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">Zertifikat &amp; Hinweis</label>
                    <input
                      type="text"
                      value={activeCourse.cmePoints}
                      onChange={(e) => updateActiveField('cmePoints', e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-300"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold text-slate-600 mb-1">Kurzbeschreibung</label>
                    <textarea
                      rows={3}
                      value={activeCourse.summary}
                      onChange={(e) => updateActiveField('summary', e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-300"
                    />
                  </div>
                </div>

                {/* Kunden-Campus-Materialien verwalten */}
                <div className="pt-6 border-t border-slate-200 space-y-4">
                  <h3 className="text-base font-extrabold text-[#181716]">
                    Mitgliederbereich-Inhalte für {activeCourse.moduleNumber} (nur für Kursteilnehmer)
                  </h3>

                  <div className="space-y-2">
                    {(activeCourse.campusMaterials || []).map((m) => (
                      <div
                        key={m.id}
                        className="p-3.5 rounded-xl bg-[#FBF9F5] border border-slate-200 flex items-center justify-between gap-3"
                      >
                        <div>
                          <div className="text-xs font-bold uppercase text-[#2B4C6F]">
                            {m.type} · {m.meta}
                          </div>
                          <div className="text-sm font-bold text-[#181716]">{m.title}</div>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleRemoveMaterial(m.id)}
                          className="p-2 rounded-lg text-rose-600 hover:bg-rose-50"
                          title="Entfernen"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>

                  <div className="p-4 rounded-2xl bg-[#F7FAFC] border border-slate-200 grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
                    <div className="sm:col-span-3">
                      <label className="block text-[11px] font-bold text-slate-600 mb-1">Typ</label>
                      <select
                        value={newMatType}
                        onChange={(e) => setNewMatType(e.target.value as CampusMaterial['type'])}
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs font-bold"
                      >
                        <option value="video">Video-Replay</option>
                        <option value="pdf">Kurs-Skript / PDF</option>
                        <option value="template">Praxis-Vorlage</option>
                        <option value="article">Fachartikel</option>
                      </select>
                    </div>
                    <div className="sm:col-span-5">
                      <label className="block text-[11px] font-bold text-slate-600 mb-1">Titel des Inhalts</label>
                      <input
                        type="text"
                        placeholder="z. B. Checkliste DVT Befundung"
                        value={newMatTitle}
                        onChange={(e) => setNewMatTitle(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-[11px] font-bold text-slate-600 mb-1">Meta / Dauer</label>
                      <input
                        type="text"
                        value={newMatMeta}
                        onChange={(e) => setNewMatMeta(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <button
                        type="button"
                        onClick={handleAddMaterial}
                        className="w-full py-2 px-3 rounded-xl bg-[#2B4C6F] text-white text-xs font-bold hover:bg-[#1C334D]"
                      >
                        + Hinzufügen
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 2: REFERENTEN & WISSENSCHAFTLICHER BEIRAT */}
        {activeTab === 'speakers' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-4 space-y-3">
              <button
                type="button"
                onClick={handleAddSpeaker}
                className="btn-primary-tactile w-full text-xs py-3"
              >
                <Plus className="w-4 h-4 text-[#64B2E4]" />
                <span>Neuen Referenten / Beirat anlegen</span>
              </button>

              <div className="space-y-2">
                {speakers.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setSelectedSpeakerId(s.id)}
                    className={`w-full text-left p-3.5 rounded-2xl border transition-all flex items-center gap-3 ${
                      activeSpeaker?.id === s.id
                        ? 'bg-white border-[#2B4C6F] shadow-sm border-l-4 border-l-[#64B2E4]'
                        : 'bg-white/70 border-slate-200 hover:bg-white'
                    }`}
                  >
                    <img
                      src={s.photo || ASSETS.icon}
                      alt={s.name}
                      className="w-11 h-11 rounded-full object-cover border border-slate-200 bg-white flex-shrink-0"
                    />
                    <div className="min-w-0">
                      <div className="font-bold text-sm text-[#181716] truncate">{s.name}</div>
                      <div className="text-xs text-slate-500 truncate">{s.role}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {activeSpeaker && (
              <div className="lg:col-span-8 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-premium space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-200">
                  <div className="flex items-center gap-3.5">
                    <img
                      src={activeSpeaker.photo || ASSETS.icon}
                      alt={activeSpeaker.name}
                      className="w-14 h-14 rounded-full object-cover border border-slate-200 bg-white"
                    />
                    <div>
                      <div className="text-xs font-extrabold uppercase tracking-wider text-[#3E92CA]">
                        Referenten &amp; Wissenschaftlicher Beirat
                      </div>
                      <h2 className="text-xl font-extrabold text-[#181716]">{activeSpeaker.name}</h2>
                    </div>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => handleDeleteSpeaker(activeSpeaker.id)}
                      className="px-3.5 py-2.5 rounded-xl text-xs font-bold text-rose-700 bg-rose-50 hover:bg-rose-100 border border-rose-200"
                    >
                      Entfernen
                    </button>
                    <button
                      type="button"
                      onClick={() => persistSpeakers(speakers)}
                      className="btn-primary-tactile text-xs py-2.5 px-5"
                    >
                      <Save className="w-4 h-4 text-[#64B2E4]" />
                      <span>Änderungen live speichern</span>
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">Name &amp; Titel</label>
                    <input
                      type="text"
                      value={activeSpeaker.name}
                      onChange={(e) => updateActiveSpeakerField('name', e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-300 font-bold"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">Rolle &amp; Standort</label>
                    <input
                      type="text"
                      value={activeSpeaker.role}
                      onChange={(e) => updateActiveSpeakerField('role', e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-300"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">Schwerpunkt &amp; Kurse</label>
                    <input
                      type="text"
                      value={activeSpeaker.specialty}
                      onChange={(e) => updateActiveSpeakerField('specialty', e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-300"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">Badge (Stadt / Kurzinfo)</label>
                    <input
                      type="text"
                      value={activeSpeaker.cityCountry}
                      onChange={(e) => updateActiveSpeakerField('cityCountry', e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-300"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold text-slate-600 mb-1">Profilfoto URL (WebP / R2)</label>
                    <input
                      type="url"
                      value={activeSpeaker.photo}
                      onChange={(e) => updateActiveSpeakerField('photo', e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs font-mono"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold text-slate-600 mb-1">Kurzbiografie</label>
                    <textarea
                      rows={4}
                      value={activeSpeaker.bio}
                      onChange={(e) => updateActiveSpeakerField('bio', e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-300"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 3: KOOPERIERENDE ÄRZTE & STANDORTE (LOKAL VERNETZT) */}
        {activeTab === 'partners' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-4 space-y-3">
              <button
                type="button"
                onClick={handleAddPartner}
                className="btn-primary-tactile w-full text-xs py-3"
              >
                <Plus className="w-4 h-4 text-[#64B2E4]" />
                <span>Kooperierenden Arzt / Standort anlegen</span>
              </button>

              <div className="space-y-2">
                {partners.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setSelectedPartnerId(p.id)}
                    className={`w-full text-left p-4 rounded-2xl border transition-all ${
                      activePartner?.id === p.id
                        ? 'bg-white border-[#2B4C6F] shadow-sm border-l-4 border-l-[#64B2E4]'
                        : 'bg-white/70 border-slate-200 hover:bg-white'
                    }`}
                  >
                    <div className="flex items-center justify-between text-[11px] font-extrabold text-[#3E92CA] uppercase">
                      <span>{p.city}</span>
                      <span className="text-slate-500">
                        {p.badgeType === 'standort'
                          ? 'Standort'
                          : p.badgeType === 'partner'
                          ? 'Partner'
                          : 'Kooperierender Arzt'}
                      </span>
                    </div>
                    <div className="font-bold text-sm text-[#181716] mt-1 line-clamp-1">{p.practiceName}</div>
                    <div className="text-xs text-slate-500 mt-0.5 line-clamp-1">{p.leadDoctor}</div>
                  </button>
                ))}
              </div>
            </div>

            {activePartner && (
              <div className="lg:col-span-8 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-premium space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-200">
                  <div>
                    <div className="text-xs font-extrabold uppercase tracking-wider text-[#3E92CA]">
                      Lokal vernetzt · Praxis- &amp; Ärztenetzwerk
                    </div>
                    <h2 className="text-xl font-extrabold text-[#181716]">{activePartner.practiceName}</h2>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => handleDeletePartner(activePartner.id)}
                      className="px-3.5 py-2.5 rounded-xl text-xs font-bold text-rose-700 bg-rose-50 hover:bg-rose-100 border border-rose-200"
                    >
                      Entfernen
                    </button>
                    <button
                      type="button"
                      onClick={() => persistPartners(partners)}
                      className="btn-primary-tactile text-xs py-2.5 px-5"
                    >
                      <Save className="w-4 h-4 text-[#64B2E4]" />
                      <span>Änderungen live speichern</span>
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">Status / Kategorie</label>
                    <select
                      value={activePartner.badgeType}
                      onChange={(e) =>
                        updateActivePartnerField('badgeType', e.target.value as PartnerPractice['badgeType'])
                      }
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-300 bg-white font-semibold"
                    >
                      <option value="kooperation">Kooperierender Arzt</option>
                      <option value="partner">Open Airway Partner</option>
                      <option value="standort">Open Airway Standort</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">Standort / Stadt *</label>
                    <input
                      type="text"
                      value={activePartner.city}
                      onChange={(e) => updateActivePartnerField('city', e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-300 font-bold"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold text-slate-600 mb-1">Name (Praxis / Klinik) *</label>
                    <input
                      type="text"
                      value={activePartner.practiceName}
                      onChange={(e) => updateActivePartnerField('practiceName', e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-300 font-bold"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold text-slate-600 mb-1">Behandelnder Arzt &amp; Kontaktdaten *</label>
                    <input
                      type="text"
                      value={activePartner.leadDoctor}
                      onChange={(e) => updateActivePartnerField('leadDoctor', e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-300"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold text-slate-600 mb-1">Vollständige Adresse (Straße, PLZ, Ort) *</label>
                    <input
                      type="text"
                      value={activePartner.address}
                      onChange={(e) => updateActivePartnerField('address', e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-300"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold text-slate-600 mb-1">Schwerpunkt &amp; interdisziplinäre Beschreibung</label>
                    <textarea
                      rows={3}
                      value={activePartner.focus}
                      onChange={(e) => updateActivePartnerField('focus', e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-300"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">Praxis-Website / Link (optional)</label>
                    <input
                      type="url"
                      placeholder="https://www.praxis-beispiel.de"
                      value={activePartner.path || ''}
                      onChange={(e) => updateActivePartnerField('path', e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">Logo-URL (optional)</label>
                    <input
                      type="url"
                      placeholder="https://... (leer lassen für Standard-Darstellung)"
                      value={activePartner.logo || ''}
                      onChange={(e) => updateActivePartnerField('logo', e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs font-mono"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 4: TEILNEHMER & FREISCHALTUNG */}
        {activeTab === 'members' && (
          <div className="space-y-6">
            <form
              onSubmit={handleCreateMember}
              className="bg-white rounded-3xl p-6 border border-slate-200 grid grid-cols-1 sm:grid-cols-4 gap-4 items-end"
            >
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Teilnehmer E-Mail *</label>
                <input
                  type="email"
                  required
                  placeholder="dr.mustermann@praxis.de"
                  value={newMemberEmail}
                  onChange={(e) => setNewMemberEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Name &amp; Titel</label>
                <input
                  type="text"
                  placeholder="Dr. Max Mustermann"
                  value={newMemberName}
                  onChange={(e) => setNewMemberName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Praxisname</label>
                <input
                  type="text"
                  placeholder="Praxis am Markt"
                  value={newMemberPractice}
                  onChange={(e) => setNewMemberPractice(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                />
              </div>
              <button type="submit" className="btn-primary-tactile text-xs py-3">
                + Teilnehmer freischalten
              </button>
            </form>

            <div className="space-y-4">
              {members.map((m) => (
                <div
                  key={m.id}
                  className="bg-white rounded-3xl p-6 border border-slate-200 flex flex-col lg:flex-row lg:items-center justify-between gap-5"
                >
                  <div>
                    <div className="font-extrabold text-base text-[#181716]">{m.name}</div>
                    <div className="text-xs text-slate-500 mt-0.5">
                      {m.practiceName} · <strong>{m.email}</strong> · Campus-Code:{' '}
                      <code className="bg-[#EBF5FC] text-[#2B4C6F] px-2 py-0.5 rounded font-bold">
                        {m.accessCodeDisplay || '—'}
                      </code>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {courses.map((c) => {
                      const unlocked = (m.unlockedCourseIds || []).includes(c.id);
                      return (
                        <button
                          key={c.id}
                          type="button"
                          onClick={() => toggleMemberCourseUnlock(m, c.id)}
                          className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all flex items-center gap-1.5 ${
                            unlocked
                              ? 'bg-[#2B4C6F] text-white border-[#1C334D]'
                              : 'bg-slate-50 text-slate-500 border-slate-200 hover:border-slate-400'
                          }`}
                        >
                          {unlocked && <Check className="w-3.5 h-3.5 text-[#64B2E4]" />}
                          <span>{c.moduleNumber}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: EINGEGANGENE ANMELDUNGEN */}
        {activeTab === 'bookings' && (
          <div className="space-y-4">
            {bookings.map((b) => (
              <div key={b.id} className="bg-white rounded-2xl p-6 border border-slate-200 flex flex-col sm:flex-row justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-extrabold uppercase px-2.5 py-0.5 rounded-md bg-[#EBF5FC] text-[#2B4C6F]">
                      {b.mode === 'booking' ? 'Verbindliche Buchung' : 'Exposé-Anfrage'}
                    </span>
                    <span className="text-xs text-slate-400">{b.createdAt.slice(0, 10)}</span>
                    {b.autoUnlocked && (
                      <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-md">
                        ✓ Auto-Campus aktiv
                      </span>
                    )}
                  </div>
                  <div className="font-extrabold text-base text-[#181716]">
                    {b.titlePrefix} {b.name} · {b.practiceName}
                  </div>
                  <div className="text-xs text-slate-600">
                    {b.email} · {b.phone} {b.efnNumber ? `· EFN: ${b.efnNumber}` : ''}
                  </div>
                  <div className="text-xs text-[#2B4C6F] font-semibold pt-1">
                    Module: {b.selectedCourseIds.join(', ') || 'Allgemeines Info-Paket'}
                  </div>
                </div>
                {b.totalNet > 0 && (
                  <div className="text-right font-extrabold text-lg text-[#2B4C6F]">
                    {b.totalNet.toLocaleString('de-DE')} € netto
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
