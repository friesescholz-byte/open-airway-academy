import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  FolderLock,
  Upload,
  FileText,
  Presentation,
  Trash2,
  Shield,
  LogOut,
  AlertCircle,
  Download,
  SlidersHorizontal,
} from 'lucide-react';
import { TurnstileWidget } from '../components/shared/TurnstileWidget';
import type { DriveFileItem, DriveRole } from '../types/academy';

const ROLE_LABELS: Record<DriveRole, { label: string; desc: string }> = {
  super_admin: {
    label: 'Super-Admin / Geschäftsführung',
    desc: 'Vollzugriff auf alle Vortragsfolien, Briefings, Orga-Dokumente inkl. Rechtevergabe & Löschung.',
  },
  speaker: {
    label: 'Dozent / Referent',
    desc: 'Zugriff auf interne Master-Präsentationen (PPTX/Keynote), Speaker-Briefings und Fallbibliotheken.',
  },
  orga: {
    label: 'Event-Orga & Partner-Team',
    desc: 'Zugriff auf Ablaufpläne, Speaker-Briefings und Checklisten (ohne vertrauliche Vortrags-Masterdecks).',
  },
};

export const InternalDrivePage: React.FC = () => {
  const [token, setToken] = useState<string>(() => sessionStorage.getItem('oa_drive_token') || '');
  const [role, setRole] = useState<DriveRole>(() => (sessionStorage.getItem('oa_drive_role') as DriveRole) || 'speaker');
  const [files, setFiles] = useState<DriveFileItem[]>([]);
  const [activeFolder, setActiveFolder] = useState<string>('alle');

  const [password, setPassword] = useState('');
  const [turnstileToken, setTurnstileToken] = useState('');
  const [authError, setAuthError] = useState('');
  const [loading, setLoading] = useState(false);

  // Upload state
  const [title, setTitle] = useState('');
  const [courseRef, setCourseRef] = useState('Kurs 2 · München');
  const [folder, setFolder] = useState<DriveFileItem['folder']>('praesentationen');
  const [fileName, setFileName] = useState('');
  const [fileType, setFileType] = useState<DriveFileItem['fileType']>('PPTX');
  const [notes, setNotes] = useState('');
  const [allowedRoles, setAllowedRoles] = useState<DriveRole[]>(['super_admin', 'speaker']);
  const [uploadMsg, setUploadMsg] = useState('');

  const loadFiles = async (authToken: string) => {
    setLoading(true);
    try {
      const res = await fetch('/api/drive/files', {
        headers: { Authorization: `Bearer ${authToken}` },
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setFiles(data.files || []);
        setRole(data.role);
      } else {
        sessionStorage.removeItem('oa_drive_token');
        setToken('');
      }
    } catch {
      // ignore
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) loadFiles(token);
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
        body: JSON.stringify({ scope: 'drive', password, turnstileToken }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setAuthError(data.error || 'Zugang verweigert.');
      } else {
        sessionStorage.setItem('oa_drive_token', data.token);
        sessionStorage.setItem('oa_drive_role', data.role);
        setRole(data.role);
        setToken(data.token);
      }
    } catch {
      setAuthError('Netzwerkfehler beim Drive-Login.');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem('oa_drive_token');
    sessionStorage.removeItem('oa_drive_role');
    setToken('');
    setFiles([]);
  };

  const toggleAllowedRole = (r: DriveRole) => {
    setAllowedRoles((prev) =>
      prev.includes(r) ? prev.filter((x) => x !== r) : [...prev, r]
    );
  };

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    setUploadMsg('');
    if (!title.trim()) return;
    const res = await fetch('/api/drive/files', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        title: title.trim(),
        courseRef,
        folder,
        fileName: fileName.trim() || `${title.trim().replace(/\s+/g, '_')}.${fileType.toLowerCase()}`,
        fileType,
        sizeLabel: '18.5 MB',
        notes,
        allowedRoles: allowedRoles.length ? allowedRoles : ['super_admin', 'speaker'],
      }),
    });
    const data = await res.json();
    if (res.ok && data.success) {
      setTitle('');
      setFileName('');
      setNotes('');
      setUploadMsg('Interne Datei im Referenten-Drive hinterlegt.');
      await loadFiles(token);
    } else {
      setUploadMsg(data.error || 'Upload fehlgeschlagen.');
    }
  };

  const handleDelete = async (id: string) => {
    const res = await fetch(`/api/drive/files?id=${encodeURIComponent(id)}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    if (res.ok) {
      await loadFiles(token);
    }
  };

  if (!token) {
    return (
      <div className="min-h-[82vh] bg-[#FBF9F5] flex items-center justify-center py-16 px-4">
        <div className="max-w-lg w-full bg-white rounded-3xl p-8 sm:p-10 border border-slate-200/90 border-b-[4px] border-b-slate-300 shadow-elevated space-y-6">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-[#1C334D] text-white flex items-center justify-center">
              <FolderLock className="w-6 h-6 text-[#64B2E4]" />
            </div>
            <div>
              <div className="text-xs font-extrabold uppercase tracking-wider text-[#3E92CA]">
                Streng getrennt vom Kundenbereich
              </div>
              <h1 className="text-xl font-extrabold text-[#181716]">
                Internes Referenten- &amp; Team-Drive
              </h1>
            </div>
          </div>

          <p className="text-sm text-slate-600 leading-relaxed">
            Geschützter Speicherort für Vortrags-Präsentationen (PPTX/Keynote), interne Dozenten-Briefings, Fallbibliotheken und Event-Orga. Berechtigungen richten sich automatisch nach Ihrem Zugangsschlüssel (Super-Admin, Referent oder Event-Orga).
          </p>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Rollen-Zugangsschlüssel *
              </label>
              <input
                type="password"
                name="password"
                required
                placeholder="Ihr Team- oder Referenten-Passwort"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-[#2B4C6F]"
              />
            </div>

            <TurnstileWidget
              onVerify={(t) => {
                setTurnstileToken(t);
                setAuthError('');
              }}
              onExpire={() => setTurnstileToken('')}
            />

            {authError && (
              <div className="flex items-center gap-2 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>{authError}</span>
              </div>
            )}

            <button type="submit" disabled={loading} className="btn-primary-tactile w-full py-3.5">
              <span>{loading ? 'Prüfe Rollen-Berechtigung...' : 'Referenten-Drive öffnen'}</span>
            </button>
          </form>
        </div>
      </div>
    );
  }

  const visibleFiles =
    activeFolder === 'alle' ? files : files.filter((f) => f.folder === activeFolder);

  return (
    <div className="min-h-[85vh] bg-[#FBF9F5] py-10 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header with Role Badge */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-subtle flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#2B4C6F] bg-[#EBF5FC] px-3 py-1 rounded-lg">
              <Shield className="w-3.5 h-3.5 text-[#3E92CA]" />
              <span>Aktive Rolle: {ROLE_LABELS[role]?.label}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#181716] pt-1">
              Internes Referenten- &amp; Präsentations-Drive
            </h1>
            <p className="text-xs sm:text-sm text-slate-500">
              {ROLE_LABELS[role]?.desc}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {role === 'super_admin' && (
              <Link to="/admin/" className="btn-secondary-tactile text-xs py-2.5 px-4">
                <SlidersHorizontal className="w-4 h-4 text-[#2B4C6F]" />
                <span>Betreiber Kurs-CMS</span>
              </Link>
            )}
            <button type="button" onClick={handleLogout} className="btn-secondary-tactile text-xs py-2.5 px-4">
              <LogOut className="w-4 h-4" />
              <span>Abmelden</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Sidebar Folders + Upload */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white rounded-3xl p-5 border border-slate-200 space-y-1.5">
              <div className="text-xs font-extrabold uppercase tracking-wider text-slate-400 px-3 pb-2">
                Interne Drive-Ordner
              </div>
              {[
                { key: 'alle', label: 'Alle freigegebenen Dateien' },
                { key: 'praesentationen', label: 'Vortrags-Präsentationen (PPTX / KEY)' },
                { key: 'briefings', label: 'Speaker-Briefings & Abläufe' },
                { key: 'orga', label: 'Event-Orga & Checklisten' },
                { key: 'vorlagen', label: 'Interne Fallbibliotheken' },
              ].map((f) => (
                <button
                  key={f.key}
                  type="button"
                  onClick={() => setActiveFolder(f.key)}
                  className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-colors ${
                    activeFolder === f.key
                      ? 'bg-[#2B4C6F] text-white'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>

            {/* Datei hochladen (nicht für Orga in Präsentationen) */}
            <form onSubmit={handleUpload} className="bg-white rounded-3xl p-6 border border-slate-200 space-y-4">
              <div className="flex items-center gap-2 font-extrabold text-sm text-[#181716]">
                <Upload className="w-4 h-4 text-[#3E92CA]" />
                <span>Interne Datei ablegen</span>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Titel / Inhalt *</label>
                <input
                  type="text"
                  required
                  placeholder="z. B. Kurs 3 Master-Folien 2027"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">Ordner</label>
                  <select
                    value={folder}
                    onChange={(e) => setFolder(e.target.value as DriveFileItem['folder'])}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs font-bold"
                  >
                    <option value="praesentationen">Präsentationen</option>
                    <option value="briefings">Briefings</option>
                    <option value="orga">Event-Orga</option>
                    <option value="vorlagen">Fallbibliothek</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">Format</label>
                  <select
                    value={fileType}
                    onChange={(e) => setFileType(e.target.value as DriveFileItem['fileType'])}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs font-bold"
                  >
                    <option value="PPTX">PPTX</option>
                    <option value="KEY">KEY</option>
                    <option value="PDF">PDF</option>
                    <option value="DOCX">DOCX</option>
                    <option value="MP4">MP4</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Kurs-Zuordnung</label>
                <input
                  type="text"
                  value={courseRef}
                  onChange={(e) => setCourseRef(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Datei auswählen (Metadaten / R2)</label>
                <input
                  type="file"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) setFileName(f.name);
                  }}
                  className="w-full text-xs text-slate-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1.5">Sichtbar für Rollen:</label>
                <div className="flex flex-wrap gap-2">
                  {(['super_admin', 'speaker', 'orga'] as DriveRole[]).map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => toggleAllowedRole(r)}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border ${
                        allowedRoles.includes(r)
                          ? 'bg-[#EBF5FC] text-[#2B4C6F] border-[#64B2E4]'
                          : 'bg-slate-50 text-slate-400 border-slate-200'
                      }`}
                    >
                      {r}
                    </button>
                  ))}
                </div>
              </div>

              {uploadMsg && <p className="text-xs font-bold text-[#2B4C6F]">{uploadMsg}</p>}

              <button type="submit" className="btn-primary-tactile w-full text-xs py-3">
                In Drive speichern
              </button>
            </form>
          </div>

          {/* File List */}
          <div className="lg:col-span-8 space-y-4">
            {visibleFiles.map((file) => (
              <div
                key={file.id}
                className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-subtle flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-[#EBF5FC] text-[#2B4C6F] flex items-center justify-center flex-shrink-0">
                    {file.fileType === 'PPTX' || file.fileType === 'KEY' ? (
                      <Presentation className="w-5 h-5" />
                    ) : (
                      <FileText className="w-5 h-5" />
                    )}
                  </div>
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2 text-[11px] font-extrabold uppercase tracking-wider text-[#3E92CA]">
                      <span>{file.fileType}</span>
                      <span>·</span>
                      <span>{file.courseRef}</span>
                      <span>·</span>
                      <span className="text-slate-400">{file.sizeLabel}</span>
                    </div>
                    <h3 className="font-extrabold text-base text-[#181716]">{file.title}</h3>
                    <div className="text-xs text-slate-500">
                      Datei: <code>{file.fileName}</code> · Von {file.uploadedBy} ({file.uploadedAt})
                    </div>
                    {file.notes && (
                      <p className="text-xs text-slate-600 pt-1">{file.notes}</p>
                    )}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {file.allowedRoles.map((ar) => (
                        <span
                          key={ar}
                          className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-slate-100 text-slate-600"
                        >
                          {ar}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 flex-shrink-0">
                  <button
                    type="button"
                    onClick={() => alert(`Geschützter Drive-Download vorbereitet: ${file.fileName}`)}
                    className="btn-secondary-tactile text-xs py-2 px-4"
                  >
                    <Download className="w-3.5 h-3.5 text-[#2B4C6F]" />
                    <span>Abrufen</span>
                  </button>
                  {role === 'super_admin' && (
                    <button
                      type="button"
                      onClick={() => handleDelete(file.id)}
                      className="p-2.5 rounded-xl border border-rose-200 text-rose-600 hover:bg-rose-50"
                      title="Nur Super-Admin: Entfernen"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
