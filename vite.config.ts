import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

function loadDevVars(rootDir: string): Record<string, string> {
  const vars: Record<string, string> = {};
  const varsPath = path.join(rootDir, '.dev.vars');
  if (!fs.existsSync(varsPath)) return vars;
  const lines = fs.readFileSync(varsPath, 'utf8').split(/\r?\n/);
  for (const line of lines) {
    const m = /^\s*([A-Za-z0-9_]+)\s*=\s*"?(.*?)"?\s*$/.exec(line);
    if (m) vars[m[1]] = m[2];
  }
  return vars;
}

function readSeedJson(rootDir: string, fileName: string) {
  const seedPath = path.join(rootDir, 'src', 'data', fileName);
  return JSON.parse(fs.readFileSync(seedPath, 'utf8'));
}

function getDefaultDriveFiles() {
  return [
    {
      id: 'drv-1',
      folder: 'praesentationen',
      courseRef: 'Kurs 2 · München',
      title: 'Master-Slide-Deck: DVT Atemwegsdiagnostik & Klinische Workflows (DE/EN)',
      fileName: 'OAA_Kurs2_Master_Deck_2026_v4.pptx',
      fileType: 'PPTX',
      sizeLabel: '48.4 MB',
      uploadedBy: 'Dr. Matthias Müller',
      uploadedAt: '2026-11-10',
      allowedRoles: ['super_admin', 'speaker'],
      notes: 'Aktuelle Masterfolien inkl. anonymisierter CBCT-Fallbeispiele für Highlight Towers.',
    },
    {
      id: 'drv-2',
      folder: 'praesentationen',
      courseRef: 'Kurs 3 · Hamburg',
      title: 'Speaker Presentation: Function Defines Form — MARPE & Interceptive Ortho',
      fileName: 'Decker_Kurs3_Hamburg_Keynote.key',
      fileType: 'KEY',
      sizeLabel: '112.0 MB',
      uploadedBy: 'Dr. Steffen Decker',
      uploadedAt: '2026-11-12',
      allowedRoles: ['super_admin', 'speaker'],
      notes: 'Enthält hochauflösende klinische Patientenverläufe (nur für Referenten-Gebrauch).',
    },
    {
      id: 'drv-3',
      folder: 'briefings',
      courseRef: 'Kurs 4 · München',
      title: 'Speaker-Briefing & Technischer Ablaufplan (Chernobilsky / McKeown)',
      fileName: 'OAA_Kurs4_Speaker_Briefing_2027.pdf',
      fileType: 'PDF',
      sizeLabel: '4.2 MB',
      uploadedBy: 'Kathrin Falk',
      uploadedAt: '2026-11-14',
      allowedRoles: ['super_admin', 'speaker', 'orga'],
      notes: 'Zeitslots, Bühnentechnik, Mikrofonierung und Hoteltransfers für beide Referenten.',
    },
    {
      id: 'drv-4',
      folder: 'orga',
      courseRef: 'Standortaufbau & Events',
      title: 'Catering-, Raumtechnik- & Zertifikate-Checkliste Highlight Towers / GINN',
      fileName: 'OAA_Event_Orga_Masterliste_2026.docx',
      fileType: 'DOCX',
      sizeLabel: '1.8 MB',
      uploadedBy: 'Kathrin Falk',
      uploadedAt: '2026-11-16',
      allowedRoles: ['super_admin', 'orga'],
      notes: 'Checkliste für Empfang, BZÄK-Unterschriftenlisten, Namensschilder und Technik-Probe.',
    },
    {
      id: 'drv-5',
      folder: 'vorlagen',
      courseRef: 'KFO Aligner Curriculum',
      title: 'Interne Referenten-Bewertungsbögen & ClinCheck-Fallbibliothek',
      fileName: 'Diemer_KFO_Curriculum_Fallbibliothek.pdf',
      fileType: 'PDF',
      sizeLabel: '22.6 MB',
      uploadedBy: 'Dr. Josef Diemer',
      uploadedAt: '2026-11-18',
      allowedRoles: ['super_admin', 'speaker'],
      notes: 'Nicht für die öffentliche Weitergabe bestimmt — Grundlage für Live-Besprechungen.',
    },
  ];
}

function readStore(rootDir: string) {
  const storePath = path.join(rootDir, '.dev-store.json');
  if (fs.existsSync(storePath)) {
    const existing = JSON.parse(fs.readFileSync(storePath, 'utf8'));
    let modified = false;
    if (!Array.isArray(existing.speakers)) {
      existing.speakers = readSeedJson(rootDir, 'seedSpeakers.json');
      modified = true;
    }
    if (!Array.isArray(existing.partners)) {
      existing.partners = readSeedJson(rootDir, 'seedPartners.json');
      modified = true;
    }
    if (modified) fs.writeFileSync(storePath, JSON.stringify(existing, null, 2));
    return existing;
  }
  const initial = {
    courses: readSeedJson(rootDir, 'seedCourses.json'),
    speakers: readSeedJson(rootDir, 'seedSpeakers.json'),
    partners: readSeedJson(rootDir, 'seedPartners.json'),
    bookings: [
      {
        id: 'bk-demo-1',
        createdAt: '2026-11-18T10:20:00Z',
        mode: 'booking',
        selectedCourseIds: ['kurs-2', 'kurs-3'],
        totalNet: 3500,
        titlePrefix: 'Dr. med. dent.',
        name: 'Henrik Lindemann',
        practiceName: 'KFO Praxis am Stadtpark',
        efnNumber: '276001234567890',
        email: 'teilnehmer@open-airway.de',
        phone: '+49 511 450012',
        address: 'Am Stadtpark 12, 30175 Hannover',
        status: 'freigeschaltet',
        autoUnlocked: true,
      },
    ],
    members: [
      {
        id: 'mem-demo-1',
        email: 'teilnehmer@open-airway.de',
        name: 'Dr. med. dent. Henrik Lindemann',
        practiceName: 'KFO Praxis am Stadtpark',
        unlockedCourseIds: ['kurs-2', 'kurs-3'],
        accessCodeDisplay: 'OA-DEMO-26',
        createdAt: '2026-11-18T10:20:00Z',
      },
    ],
    driveFiles: getDefaultDriveFiles(),
    patientInquiries: [],
  };
  fs.writeFileSync(storePath, JSON.stringify(initial, null, 2));
  return initial;
}

function writeStore(rootDir: string, data: unknown) {
  const storePath = path.join(rootDir, '.dev-store.json');
  fs.writeFileSync(storePath, JSON.stringify(data, null, 2));
}

async function verifyTurnstileLocal(secret: string | undefined, token: string | undefined) {
  if (!token) return false;
  if (!secret) return true;
  try {
    const params = new URLSearchParams({ secret, response: token });
    const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      body: params,
    });
    const data = (await res.json()) as { success?: boolean };
    return Boolean(data.success);
  } catch {
    return false;
  }
}

function devApiPlugin(): Plugin {
  const activeTokens = new Map<string, { scope: string; role: string; email?: string; name?: string }>();

  return {
    name: 'open-airway-dev-api',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        if (!req.url || !req.url.startsWith('/api/')) return next();

        const rootDir = process.cwd();
        const env = loadDevVars(rootDir);
        const urlObj = new URL(req.url, 'http://localhost');
        const pathname = urlObj.pathname;

        const sendJson = (status: number, body: unknown) => {
          res.statusCode = status;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify(body));
        };

        let rawBody = '';
        if (req.method === 'POST' || req.method === 'PUT' || req.method === 'DELETE') {
          await new Promise<void>((resolve) => {
            req.on('data', (chunk) => (rawBody += chunk));
            req.on('end', () => resolve());
          });
        }

        let payload: Record<string, any> = {};
        if (rawBody) {
          try {
            payload = JSON.parse(rawBody);
          } catch {
            payload = {};
          }
        }

        const store = readStore(rootDir);

        // Public courses, speakers & partner network feeds
        if (pathname === '/api/courses' && req.method === 'GET') {
          return sendJson(200, { success: true, courses: store.courses });
        }
        if (pathname === '/api/speakers' && req.method === 'GET') {
          return sendJson(200, { success: true, speakers: store.speakers });
        }
        if (pathname === '/api/partners' && req.method === 'GET') {
          return sendJson(200, { success: true, partners: store.partners });
        }

        // Booking / Expose submission with auto-unlock
        if (pathname === '/api/bookings' && req.method === 'POST') {
          const okTs = await verifyTurnstileLocal(env.TURNSTILE_SECRET_KEY, payload.turnstileToken);
          if (!okTs) {
            return sendJson(400, { success: false, error: 'Bitte bestätigen Sie die Turnstile-Sicherheitsprüfung.' });
          }
          if (!payload.name || !payload.email) {
            return sendJson(400, { success: false, error: 'Bitte Name und E-Mail-Adresse ausfüllen.' });
          }

          const selectedIds: string[] = Array.isArray(payload.selectedCourseIds) ? payload.selectedCourseIds : [];
          const isBooking = payload.mode === 'booking' && selectedIds.length > 0;
          const bookingId = 'bk-' + Date.now();
          const newBooking = {
            id: bookingId,
            createdAt: new Date().toISOString(),
            mode: payload.mode === 'booking' ? 'booking' : 'expose',
            selectedCourseIds: selectedIds,
            courseQuantities: payload.courseQuantities && typeof payload.courseQuantities === 'object' ? payload.courseQuantities : {},
            totalNet: Number(payload.totalNet || 0),
            titlePrefix: payload.titlePrefix || '',
            name: String(payload.name),
            practiceName: String(payload.practiceName || ''),
            efnNumber: String(payload.efnNumber || ''),
            email: String(payload.email).trim().toLowerCase(),
            phone: String(payload.phone || ''),
            address: String(payload.address || ''),
            message: String(payload.message || ''),
            status: isBooking ? 'freigeschaltet' : 'neu',
            autoUnlocked: isBooking,
          };
          store.bookings.unshift(newBooking);

          let issuedAccessCode = '';
          if (isBooking) {
            const emailLower = newBooking.email;
            let member = store.members.find((m: any) => m.email.toLowerCase() === emailLower);
            if (!member) {
              issuedAccessCode = 'OA-' + crypto.randomBytes(3).toString('hex').toUpperCase();
              member = {
                id: 'mem-' + Date.now(),
                email: emailLower,
                name: `${newBooking.titlePrefix ? newBooking.titlePrefix + ' ' : ''}${newBooking.name}`.trim(),
                practiceName: newBooking.practiceName || 'Praxis',
                unlockedCourseIds: Array.from(new Set(selectedIds)),
                accessCodeDisplay: issuedAccessCode,
                createdAt: new Date().toISOString(),
              };
              store.members.unshift(member);
            } else {
              member.unlockedCourseIds = Array.from(new Set([...(member.unlockedCourseIds || []), ...selectedIds]));
              issuedAccessCode = member.accessCodeDisplay || env.CAMPUS_DEMO_PASSWORD || '';
            }
          }

          writeStore(rootDir, store);
          return sendJson(200, {
            success: true,
            bookingId,
            autoUnlocked: isBooking,
            campusEmail: newBooking.email,
            issuedAccessCode,
            message: isBooking
              ? 'Ihre verbindliche Kursanmeldung ist eingegangen. Ihr persönlicher Mitglieder-Campus wurde automatisch für die gebuchten Kurse freigeschaltet.'
              : 'Vielen Dank. Das gewünschte Infopaket sowie die Terminunterlagen wurden für Sie bereitgestellt.',
          });
        }

        // Patient inquiry endpoint
        if (pathname === '/api/patient-inquiry' && req.method === 'POST') {
          const okTs = await verifyTurnstileLocal(env.TURNSTILE_SECRET_KEY, payload.turnstileToken);
          if (!okTs) {
            return sendJson(400, { success: false, error: 'Bitte bestätigen Sie die Turnstile-Sicherheitsprüfung.' });
          }
          store.patientInquiries.unshift({
            id: 'pat-' + Date.now(),
            createdAt: new Date().toISOString(),
            ...payload,
            turnstileToken: undefined,
          });
          writeStore(rootDir, store);
          return sendJson(200, {
            success: true,
            message: 'Vielen Dank für Ihre Anfrage. Unser Patienten-Koordinationsteam meldet sich zeitnah mit einer passenden Empfehlung bei Ihnen.',
          });
        }

        // Unified Auth Login (Weymann Principle + Role Check)
        if (pathname === '/api/auth/login' && req.method === 'POST') {
          const okTs = await verifyTurnstileLocal(env.TURNSTILE_SECRET_KEY, payload.turnstileToken);
          if (!okTs) {
            return sendJson(400, { success: false, error: 'Turnstile-Prüfung fehlgeschlagen. Bitte bestätigen Sie den Check.' });
          }

          const scope = String(payload.scope || 'admin');
          const password = String(payload.password || '');
          const email = String(payload.email || '').trim().toLowerCase();

          if (scope === 'admin') {
            const validAdmin = env.ADMIN_PASSWORD || env.Passwort;
            if (validAdmin && password === validAdmin) {
              const token = 'oa_adm_' + crypto.randomUUID();
              activeTokens.set(token, { scope: 'admin', role: 'super_admin', name: 'Akademie-Leitung' });
              return sendJson(200, { success: true, token, role: 'super_admin', name: 'Akademie-Leitung' });
            }
            return sendJson(401, { success: false, error: 'Ungültiges Administrator-Passwort.' });
          }

          if (scope === 'drive') {
            let role = '';
            let displayName = '';
            if (env.DRIVE_ADMIN_PASSWORD && password === env.DRIVE_ADMIN_PASSWORD) {
              role = 'super_admin';
              displayName = 'Geschäftsführung / Super-Admin';
            } else if (env.DRIVE_SPEAKER_PASSWORD && password === env.DRIVE_SPEAKER_PASSWORD) {
              role = 'speaker';
              displayName = 'Dozent / Referent';
            } else if (env.DRIVE_ORGA_PASSWORD && password === env.DRIVE_ORGA_PASSWORD) {
              role = 'orga';
              displayName = 'Event-Orga & Partner-Support';
            }
            if (role) {
              const token = 'oa_drv_' + crypto.randomUUID();
              activeTokens.set(token, { scope: 'drive', role, name: displayName });
              return sendJson(200, { success: true, token, role, name: displayName });
            }
            return sendJson(401, { success: false, error: 'Ungültiger Drive-Zugangsschlüssel.' });
          }

          if (scope === 'campus') {
            const member = store.members.find((m: any) => m.email.toLowerCase() === email);
            const demoPw = env.CAMPUS_DEMO_PASSWORD;
            if (member && ((member.accessCodeDisplay && password === member.accessCodeDisplay) || (demoPw && password === demoPw))) {
              const token = 'oa_cmp_' + crypto.randomUUID();
              activeTokens.set(token, { scope: 'campus', role: 'member', email: member.email, name: member.name });
              return sendJson(200, { success: true, token, member });
            }
            return sendJson(401, { success: false, error: 'E-Mail oder persönlicher Zugangscode nicht erkannt.' });
          }

          return sendJson(400, { success: false, error: 'Unbekannter Login-Bereich.' });
        }

        // Auth check helper
        const authHeader = (req.headers.authorization || '').replace(/^Bearer\s+/i, '');
        const session = activeTokens.get(authHeader);

        // Campus Member Courses
        if (pathname === '/api/campus/my-courses' && req.method === 'GET') {
          if (!session || session.scope !== 'campus') {
            return sendJson(401, { success: false, error: 'Nicht autorisiert.' });
          }
          const member = store.members.find((m: any) => m.email.toLowerCase() === session.email);
          const unlockedIds: string[] = member?.unlockedCourseIds || [];
          const unlockedCourses = store.courses.filter((c: any) => unlockedIds.includes(c.id));
          const lockedCourses = store.courses
            .filter((c: any) => !unlockedIds.includes(c.id))
            .map((c: any) => ({ id: c.id, moduleNumber: c.moduleNumber, title: c.title, dates: c.dates, location: c.location }));
          return sendJson(200, { success: true, member, unlockedCourses, lockedCourses });
        }

        // Admin Overview & CMS
        if (pathname === '/api/admin/overview' && req.method === 'GET') {
          if (!session || session.scope !== 'admin') {
            return sendJson(401, { success: false, error: 'Admin-Sitzung erforderlich.' });
          }
          return sendJson(200, {
            success: true,
            courses: store.courses,
            bookings: store.bookings,
            members: store.members,
            speakers: store.speakers,
            partners: store.partners,
          });
        }

        if (pathname === '/api/admin/courses' && req.method === 'POST') {
          if (!session || session.scope !== 'admin') {
            return sendJson(401, { success: false, error: 'Admin-Sitzung erforderlich.' });
          }
          if (!Array.isArray(payload.courses)) {
            return sendJson(400, { success: false, error: 'Ungültige Kursliste.' });
          }
          store.courses = payload.courses;
          writeStore(rootDir, store);
          return sendJson(200, { success: true, courses: store.courses });
        }

        if (pathname === '/api/admin/speakers' && req.method === 'POST') {
          if (!session || session.scope !== 'admin') {
            return sendJson(401, { success: false, error: 'Admin-Sitzung erforderlich.' });
          }
          if (!Array.isArray(payload.speakers)) {
            return sendJson(400, { success: false, error: 'Ungültige Referenten-Liste.' });
          }
          store.speakers = payload.speakers;
          writeStore(rootDir, store);
          return sendJson(200, { success: true, speakers: store.speakers });
        }

        if (pathname === '/api/admin/partners' && req.method === 'POST') {
          if (!session || session.scope !== 'admin') {
            return sendJson(401, { success: false, error: 'Admin-Sitzung erforderlich.' });
          }
          if (!Array.isArray(payload.partners)) {
            return sendJson(400, { success: false, error: 'Ungültige Standort-/Partnerliste.' });
          }
          store.partners = payload.partners;
          writeStore(rootDir, store);
          return sendJson(200, { success: true, partners: store.partners });
        }

        if (pathname === '/api/admin/members/unlock' && req.method === 'POST') {
          if (!session || session.scope !== 'admin') {
            return sendJson(401, { success: false, error: 'Admin-Sitzung erforderlich.' });
          }
          const targetEmail = String(payload.email || '').trim().toLowerCase();
          const courseIds: string[] = Array.isArray(payload.unlockedCourseIds) ? payload.unlockedCourseIds : [];
          let member = store.members.find((m: any) => m.email.toLowerCase() === targetEmail);
          if (!member && targetEmail) {
            member = {
              id: 'mem-' + Date.now(),
              email: targetEmail,
              name: String(payload.name || targetEmail),
              practiceName: String(payload.practiceName || 'Praxis'),
              unlockedCourseIds: courseIds,
              accessCodeDisplay: 'OA-' + crypto.randomBytes(3).toString('hex').toUpperCase(),
              createdAt: new Date().toISOString(),
            };
            store.members.unshift(member);
          } else if (member) {
            member.unlockedCourseIds = courseIds;
          }
          writeStore(rootDir, store);
          return sendJson(200, { success: true, members: store.members });
        }

        // Internal Role-Based Drive
        if (pathname === '/api/drive/files') {
          if (!session || session.scope !== 'drive') {
            return sendJson(401, { success: false, error: 'Referenten-/Team-Drive Anmeldung erforderlich.' });
          }
          if (req.method === 'GET') {
            const visible = store.driveFiles.filter(
              (f: any) => session.role === 'super_admin' || (Array.isArray(f.allowedRoles) && f.allowedRoles.includes(session.role))
            );
            return sendJson(200, { success: true, role: session.role, files: visible });
          }
          if (req.method === 'POST') {
            if (session.role === 'orga' && payload.folder === 'praesentationen') {
              return sendJson(403, { success: false, error: 'Keine Schreibberechtigung für Dozenten-Präsentationen.' });
            }
            const newItem = {
              id: 'drv-' + Date.now(),
              folder: payload.folder || 'praesentationen',
              courseRef: payload.courseRef || 'Allgemein',
              title: payload.title || payload.fileName || 'Neues Dokument',
              fileName: payload.fileName || 'dokument.pdf',
              fileType: payload.fileType || 'PDF',
              sizeLabel: payload.sizeLabel || '2.4 MB',
              uploadedBy: session.name || session.role,
              uploadedAt: new Date().toISOString().slice(0, 10),
              allowedRoles: Array.isArray(payload.allowedRoles) && payload.allowedRoles.length > 0 ? payload.allowedRoles : ['super_admin', 'speaker'],
              notes: payload.notes || '',
            };
            store.driveFiles.unshift(newItem);
            writeStore(rootDir, store);
            return sendJson(200, { success: true, file: newItem });
          }
          if (req.method === 'DELETE') {
            if (session.role !== 'super_admin') {
              return sendJson(403, { success: false, error: 'Nur Super-Admins dürfen Dateien dauerhaft entfernen.' });
            }
            const id = urlObj.searchParams.get('id') || payload.id;
            store.driveFiles = store.driveFiles.filter((f: any) => f.id !== id);
            writeStore(rootDir, store);
            return sendJson(200, { success: true });
          }
        }

        return sendJson(404, { success: false, error: 'API Endpunkt nicht gefunden.' });
      });
    },
  };
}

export default defineConfig({
  server: { allowedHosts: true },
  plugins: [react(), devApiPlugin()],
});
