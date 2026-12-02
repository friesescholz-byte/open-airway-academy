import SEED_COURSES from './src/data/seedCourses.json';
import SEED_SPEAKERS from './src/data/seedSpeakers.json';
import SEED_PARTNERS from './src/data/seedPartners.json';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
};

function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json', ...corsHeaders },
  });
}

async function verifyTurnstile(env, request, token) {
  if (!token) return false;
  const secret = env.TURNSTILE_SECRET_KEY;
  if (!secret) return true;
  const params = new URLSearchParams({ secret, response: token });
  const ip = request.headers.get('cf-connecting-ip');
  if (ip) params.append('remoteip', ip);
  const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST',
    body: params,
  });
  const data = await res.json();
  return Boolean(data && data.success);
}

async function getKvJson(env, key, fallback) {
  if (env.OPEN_AIRWAY_KV && typeof env.OPEN_AIRWAY_KV.get === 'function') {
    const raw = await env.OPEN_AIRWAY_KV.get(key);
    if (raw) {
      try {
        return JSON.parse(raw);
      } catch {
        return fallback;
      }
    }
  }
  return fallback;
}

async function putKvJson(env, key, value) {
  if (env.OPEN_AIRWAY_KV && typeof env.OPEN_AIRWAY_KV.put === 'function') {
    await env.OPEN_AIRWAY_KV.put(key, JSON.stringify(value));
  }
}

async function sendNotificationEmail(env, subject, html) {
  const resendKey = env.RESEND_API_KEY;
  if (!resendKey) return;
  const toEmail = env.RECIPIENT_EMAIL || 'mail@open-airway.de';
  await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${resendKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: 'Scholz & Friese Webdesign <noreply@scholz-friese-webdesign.de>',
      to: [toEmail],
      subject,
      html,
    }),
  });
}

export default {
  async fetch(request, env) {
    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: corsHeaders });
    }

    const url = new URL(request.url);
    const { pathname } = url;

    if (!pathname.startsWith('/api/')) {
      return env.ASSETS.fetch(request);
    }

    try {
      if (pathname === '/api/courses' && request.method === 'GET') {
        const courses = await getKvJson(env, 'courses', SEED_COURSES);
        return jsonResponse({ success: true, courses });
      }

      if (pathname === '/api/speakers' && request.method === 'GET') {
        const speakers = await getKvJson(env, 'speakers', SEED_SPEAKERS);
        return jsonResponse({ success: true, speakers });
      }

      if (pathname === '/api/partners' && request.method === 'GET') {
        const partners = await getKvJson(env, 'partners', SEED_PARTNERS);
        return jsonResponse({ success: true, partners });
      }

      if (pathname === '/api/bookings' && request.method === 'POST') {
        const body = await request.json();
        const tsOk = await verifyTurnstile(env, request, body.turnstileToken);
        if (!tsOk) {
          return jsonResponse({ success: false, error: 'Turnstile-Verifizierung fehlgeschlagen.' }, 400);
        }

        const courses = await getKvJson(env, 'courses', SEED_COURSES);
        const bookings = await getKvJson(env, 'bookings', []);
        const members = await getKvJson(env, 'members', []);

        const selectedIds = Array.isArray(body.selectedCourseIds) ? body.selectedCourseIds : [];
        const isBooking = body.mode === 'booking' && selectedIds.length > 0;
        const bookingId = 'bk-' + Date.now();
        const emailLower = String(body.email || '').trim().toLowerCase();

        const record = {
          id: bookingId,
          createdAt: new Date().toISOString(),
          mode: isBooking ? 'booking' : 'expose',
          selectedCourseIds: selectedIds,
          courseQuantities: body.courseQuantities && typeof body.courseQuantities === 'object' ? body.courseQuantities : {},
          totalNet: Number(body.totalNet || 0),
          titlePrefix: String(body.titlePrefix || ''),
          name: String(body.name || ''),
          practiceName: String(body.practiceName || ''),
          efnNumber: String(body.efnNumber || ''),
          email: emailLower,
          phone: String(body.phone || ''),
          address: String(body.address || ''),
          message: String(body.message || ''),
          status: isBooking ? 'freigeschaltet' : 'neu',
          autoUnlocked: isBooking,
        };

        bookings.unshift(record);
        await putKvJson(env, 'bookings', bookings);

        let issuedAccessCode = '';
        if (isBooking && emailLower) {
          const existing = members.find((m) => m.email.toLowerCase() === emailLower);
          if (existing) {
            existing.unlockedCourseIds = Array.from(new Set([...(existing.unlockedCourseIds || []), ...selectedIds]));
            issuedAccessCode = existing.accessCodeDisplay || '';
          } else {
            const bytes = new Uint8Array(3);
            crypto.getRandomValues(bytes);
            issuedAccessCode = 'OA-' + Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('').toUpperCase();
            members.unshift({
              id: 'mem-' + Date.now(),
              email: emailLower,
              name: `${record.titlePrefix ? record.titlePrefix + ' ' : ''}${record.name}`.trim(),
              practiceName: record.practiceName || 'Praxis',
              unlockedCourseIds: Array.from(new Set(selectedIds)),
              accessCodeDisplay: issuedAccessCode,
              createdAt: new Date().toISOString(),
            });
          }
          await putKvJson(env, 'members', members);
        }

        const selectedTitles = courses
          .filter((c) => selectedIds.includes(c.id))
          .map((c) => c.moduleNumber + ': ' + c.title)
          .join(', ');

        await sendNotificationEmail(
          env,
          `[open-airway-academy] ${isBooking ? 'Verbindliche Kursanmeldung' : 'Infopaket-Anfrage'} von ${record.name}`,
          `<p><strong>Name:</strong> ${record.titlePrefix} ${record.name}</p>
           <p><strong>Praxis:</strong> ${record.practiceName}</p>
           <p><strong>E-Mail:</strong> ${record.email}</p>
           <p><strong>Telefon:</strong> ${record.phone}</p>
           <p><strong>Kurse:</strong> ${selectedTitles || 'Allgemeines Infopaket'}</p>
           <p><strong>Auto-Campus-Freischaltung:</strong> ${isBooking ? 'Ja' : 'Nein'}</p>`
        );

        return jsonResponse({
          success: true,
          bookingId,
          autoUnlocked: isBooking,
          campusEmail: emailLower,
          issuedAccessCode,
          message: isBooking
            ? 'Ihre verbindliche Kursanmeldung ist eingegangen. Ihr Mitglieder-Campus wurde automatisch freigeschaltet.'
            : 'Vielen Dank. Wir senden Ihnen das Infopaket mit allen Kursinfos umgehend zu.',
        });
      }

      if (pathname === '/api/patient-inquiry' && request.method === 'POST') {
        const body = await request.json();
        const tsOk = await verifyTurnstile(env, request, body.turnstileToken);
        if (!tsOk) {
          return jsonResponse({ success: false, error: 'Turnstile-Prüfung fehlgeschlagen.' }, 400);
        }
        await sendNotificationEmail(
          env,
          `[open-airway-academy] Patienten-Anfrage (${body.ageGroup || 'Allgemein'})`,
          `<p><strong>Name:</strong> ${String(body.name || '')}</p>
           <p><strong>E-Mail:</strong> ${String(body.email || '')}</p>
           <p><strong>Region / Wunschstandort:</strong> ${String(body.region || '')}</p>
           <p><strong>Anliegen:</strong> ${String(body.message || '')}</p>`
        );
        return jsonResponse({
          success: true,
          message: 'Vielen Dank. Unser Team meldet sich zeitnah mit passenden Standort-Empfehlungen bei Ihnen.',
        });
      }

      if (pathname === '/api/auth/login' && request.method === 'POST') {
        const body = await request.json();
        const tsOk = await verifyTurnstile(env, request, body.turnstileToken);
        if (!tsOk) {
          return jsonResponse({ success: false, error: 'Bitte Turnstile bestätigen.' }, 400);
        }

        const scope = String(body.scope || 'admin');
        const password = String(body.password || '');
        const email = String(body.email || '').trim().toLowerCase();

        if (scope === 'admin') {
          const valid = env.ADMIN_PASSWORD || env.Passwort;
          if (valid && password === valid) {
            return jsonResponse({ success: true, token: 'oa_adm_' + crypto.randomUUID(), role: 'super_admin', name: 'Akademie-Leitung' });
          }
          return jsonResponse({ success: false, error: 'Ungültiges Admin-Passwort.' }, 401);
        }

        if (scope === 'drive') {
          let role = '';
          let name = '';
          if (env.DRIVE_ADMIN_PASSWORD && password === env.DRIVE_ADMIN_PASSWORD) {
            role = 'super_admin';
            name = 'Geschäftsführung / Super-Admin';
          } else if (env.DRIVE_SPEAKER_PASSWORD && password === env.DRIVE_SPEAKER_PASSWORD) {
            role = 'speaker';
            name = 'Dozent / Referent';
          } else if (env.DRIVE_ORGA_PASSWORD && password === env.DRIVE_ORGA_PASSWORD) {
            role = 'orga';
            name = 'Event-Orga & Partner-Support';
          }
          if (role) {
            return jsonResponse({ success: true, token: `oa_drv_${role}_` + crypto.randomUUID(), role, name });
          }
          return jsonResponse({ success: false, error: 'Ungültiger Drive-Zugang.' }, 401);
        }

        if (scope === 'campus') {
          const members = await getKvJson(env, 'members', []);
          const member = members.find((m) => m.email.toLowerCase() === email);
          if (member && ((member.accessCodeDisplay && password === member.accessCodeDisplay) || (env.CAMPUS_DEMO_PASSWORD && password === env.CAMPUS_DEMO_PASSWORD))) {
            return jsonResponse({ success: true, token: 'oa_cmp_' + btoa(email), member });
          }
          return jsonResponse({ success: false, error: 'E-Mail oder Zugangscode ungültig.' }, 401);
        }
      }

      const auth = (request.headers.get('authorization') || '').replace(/^Bearer\s+/i, '');

      if (pathname === '/api/campus/my-courses' && request.method === 'GET') {
        if (!auth.startsWith('oa_cmp_')) return jsonResponse({ success: false, error: 'Nicht autorisiert' }, 401);
        const email = atob(auth.replace('oa_cmp_', ''));
        const members = await getKvJson(env, 'members', []);
        const courses = await getKvJson(env, 'courses', SEED_COURSES);
        const member = members.find((m) => m.email.toLowerCase() === email.toLowerCase());
        const unlockedIds = member?.unlockedCourseIds || [];
        return jsonResponse({
          success: true,
          member,
          unlockedCourses: courses.filter((c) => unlockedIds.includes(c.id)),
          lockedCourses: courses.filter((c) => !unlockedIds.includes(c.id)),
        });
      }

      if (pathname === '/api/admin/overview' && request.method === 'GET') {
        if (!auth.startsWith('oa_adm_')) return jsonResponse({ success: false, error: 'Nicht autorisiert' }, 401);
        const courses = await getKvJson(env, 'courses', SEED_COURSES);
        const bookings = await getKvJson(env, 'bookings', []);
        const members = await getKvJson(env, 'members', []);
        const speakers = await getKvJson(env, 'speakers', SEED_SPEAKERS);
        const partners = await getKvJson(env, 'partners', SEED_PARTNERS);
        return jsonResponse({ success: true, courses, bookings, members, speakers, partners });
      }

      if (pathname === '/api/admin/courses' && request.method === 'POST') {
        if (!auth.startsWith('oa_adm_')) return jsonResponse({ success: false, error: 'Nicht autorisiert' }, 401);
        const body = await request.json();
        await putKvJson(env, 'courses', body.courses || []);
        return jsonResponse({ success: true, courses: body.courses || [] });
      }

      if (pathname === '/api/admin/speakers' && request.method === 'POST') {
        if (!auth.startsWith('oa_adm_')) return jsonResponse({ success: false, error: 'Nicht autorisiert' }, 401);
        const body = await request.json();
        await putKvJson(env, 'speakers', body.speakers || []);
        return jsonResponse({ success: true, speakers: body.speakers || [] });
      }

      if (pathname === '/api/admin/partners' && request.method === 'POST') {
        if (!auth.startsWith('oa_adm_')) return jsonResponse({ success: false, error: 'Nicht autorisiert' }, 401);
        const body = await request.json();
        await putKvJson(env, 'partners', body.partners || []);
        return jsonResponse({ success: true, partners: body.partners || [] });
      }

      if (pathname === '/api/admin/members/unlock' && request.method === 'POST') {
        if (!auth.startsWith('oa_adm_')) return jsonResponse({ success: false, error: 'Nicht autorisiert' }, 401);
        const body = await request.json();
        const members = await getKvJson(env, 'members', []);
        const email = String(body.email || '').trim().toLowerCase();
        const idx = members.findIndex((m) => m.email.toLowerCase() === email);
        if (idx >= 0) {
          members[idx].unlockedCourseIds = body.unlockedCourseIds || [];
        } else if (email) {
          members.unshift({
            id: 'mem-' + Date.now(),
            email,
            name: body.name || email,
            practiceName: body.practiceName || 'Praxis',
            unlockedCourseIds: body.unlockedCourseIds || [],
            accessCodeDisplay: 'OA-' + Date.now().toString(36).slice(-5).toUpperCase(),
            createdAt: new Date().toISOString(),
          });
        }
        await putKvJson(env, 'members', members);
        return jsonResponse({ success: true, members });
      }

      if (pathname === '/api/drive/files') {
        if (!auth.startsWith('oa_drv_')) return jsonResponse({ success: false, error: 'Nicht autorisiert' }, 401);
        const role = auth.split('_')[2] || 'speaker';
        const files = await getKvJson(env, 'drive_files', []);
        if (request.method === 'GET') {
          const visible = files.filter((f) => role === 'super_admin' || (f.allowedRoles || []).includes(role));
          return jsonResponse({ success: true, role, files: visible });
        }
        if (request.method === 'POST') {
          const body = await request.json();
          const newItem = { id: 'drv-' + Date.now(), ...body, uploadedAt: new Date().toISOString().slice(0, 10) };
          files.unshift(newItem);
          await putKvJson(env, 'drive_files', files);
          return jsonResponse({ success: true, file: newItem });
        }
        if (request.method === 'DELETE') {
          if (role !== 'super_admin') return jsonResponse({ success: false, error: 'Nur Super-Admins' }, 403);
          const id = url.searchParams.get('id');
          await putKvJson(env, 'drive_files', files.filter((f) => f.id !== id));
          return jsonResponse({ success: true });
        }
      }

      return jsonResponse({ success: false, error: 'Not found' }, 404);
    } catch (err) {
      return jsonResponse({ success: false, error: err.message || 'Server error' }, 500);
    }
  },
};
