import React, { useState } from 'react';
import { COMPANY_INFO } from '../constants/assets';
import { CheckCircle2, Mail } from 'lucide-react';

export const ImpressumPage: React.FC = () => (
  <div className="bg-white py-16 sm:py-24">
    <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-6 text-slate-700 leading-relaxed">
      <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#181716]">Impressum</h1>
      <div className="space-y-1 text-sm sm:text-base">
        <p className="font-bold text-[#181716]">Angaben gemäß § 5 TMG</p>
        <p>{COMPANY_INFO.companyName}</p>
        <p>{COMPANY_INFO.street}</p>
        <p>{COMPANY_INFO.zipCity}</p>
      </div>
      <div className="space-y-1 text-sm sm:text-base">
        <p className="font-bold text-[#181716]">Vertreten durch die Geschäftsführung:</p>
        <p>{COMPANY_INFO.managingDirectors}</p>
      </div>
      <div className="space-y-1 text-sm sm:text-base">
        <p>
          <strong>Kontakt:</strong>{' '}
          <a href={`mailto:${COMPANY_INFO.email}`} className="text-[#2B4C6F] underline">
            {COMPANY_INFO.email}
          </a>
        </p>
        <p>
          <strong>Website:</strong> {COMPANY_INFO.website}
        </p>
      </div>
      <div className="space-y-1 text-sm sm:text-base">
        <p className="font-bold text-[#181716]">Registereintrag:</p>
        <p>
          Eintragung im Handelsregister. Registergericht: {COMPANY_INFO.registerCourt}{' '}
          Handelsregisternummer: {COMPANY_INFO.hrb}.
        </p>
      </div>
      <div className="space-y-1 text-sm sm:text-base">
        <p className="font-bold text-[#181716]">Umsatzsteuer-ID:</p>
        <p>
          Umsatzsteuer-Identifikationsnummer gemäß § 27a Umsatzsteuergesetz: {COMPANY_INFO.vatId}.
        </p>
      </div>
      <div className="space-y-1 text-sm sm:text-base">
        <p className="font-bold text-[#181716]">Inhaltlich Verantwortlicher gemäß § 55 Abs. 2 RStV:</p>
        <p>{COMPANY_INFO.responsibleContent}</p>
      </div>
    </div>
  </div>
);

export const PrivacyPage: React.FC = () => (
  <div className="bg-white py-16 sm:py-24">
    <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-6 text-slate-700 text-sm sm:text-base leading-relaxed">
      <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#181716]">
        Datenschutzerklärung – Open Airway GmbH
      </h1>

      <div className="space-y-2">
        <h2 className="font-display text-xl font-bold text-[#181716]">Verantwortlicher</h2>
        <p>
          {COMPANY_INFO.companyName}, {COMPANY_INFO.street}, {COMPANY_INFO.zipCity}, E-Mail:{' '}
          <a href={`mailto:${COMPANY_INFO.email}`} className="text-[#2B4C6F] underline">
            {COMPANY_INFO.email}
          </a>
        </p>
      </div>

      <div className="space-y-2">
        <h2 className="font-display text-xl font-bold text-[#181716]">
          Erhebung und Verarbeitung personenbezogener Daten
        </h2>
        <p>
          Beim Besuch unserer Website erheben wir technische Zugriffsdaten (z. B. IP-Adresse, Browsertyp, Zeitstempel), die zur sicheren Bereitstellung der Website dienen. Wenn Sie uns über Formulare oder per E-Mail kontaktieren oder sich für Schulungen anmelden, verarbeiten wir personenbezogene Daten wie Name, E-Mail-Adresse, Adresse, ggf. Berufsbezeichnung und Zahlungsinformationen.
        </p>
      </div>

      <div className="space-y-2">
        <h2 className="font-display text-xl font-bold text-[#181716]">Zwecke und Rechtsgrundlagen</h2>
        <ul className="list-disc pl-5 space-y-1.5">
          <li>Durchführung und Organisation von Schulungen sowie Bereitstellung des geschützten Mitglieder-Campus (Art. 6 Abs. 1 lit. b DSGVO)</li>
          <li>Erfüllung gesetzlicher Vorgaben (Art. 6 Abs. 1 lit. c DSGVO)</li>
          <li>Kommunikation, Sicherheitsschutz über Cloudflare Turnstile und Service (Art. 6 Abs. 1 lit. f DSGVO)</li>
          <li>Freiwillige Zustimmung bei optionalen Angeboten (Art. 6 Abs. 1 lit. a DSGVO)</li>
        </ul>
      </div>

      <div className="space-y-2">
        <h2 className="font-display text-xl font-bold text-[#181716]">Weitergabe an Dritte</h2>
        <p>
          Eine Weitergabe erfolgt ausschließlich an vertraglich gebundene Dienstleister (z. B. Zahlungsanbieter, IT-Dienstleister) oder bei rechtlicher Verpflichtung. Alle Partner sind zur DSGVO-Konformität verpflichtet.
        </p>
      </div>

      <div className="space-y-2">
        <h2 className="font-display text-xl font-bold text-[#181716]">Speicherdauer</h2>
        <p>
          Daten werden nur so lange gespeichert, wie dies für die genannten Zwecke oder gesetzliche Aufbewahrungspflichten erforderlich ist.
        </p>
      </div>

      <div className="space-y-2">
        <h2 className="font-display text-xl font-bold text-[#181716]">Ihre Rechte</h2>
        <p>
          Sie haben Rechte auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit und Widerspruch. Zur Wahrnehmung Ihrer Rechte genügt eine E-Mail an:{' '}
          <a href={`mailto:${COMPANY_INFO.email}`} className="text-[#2B4C6F] underline">
            {COMPANY_INFO.email}
          </a>
          . Zudem besteht ein Beschwerderecht bei der zuständigen Datenschutzaufsichtsbehörde.
        </p>
      </div>

      <div className="space-y-2">
        <h2 className="font-display text-xl font-bold text-[#181716]">Cookies, Sicherheit &amp; Änderungen</h2>
        <p>
          Unsere Website verwendet technisch notwendige Sitzungsspeicherungen zur Bereitstellung der Website und der geschützten Portalbereiche. Die {COMPANY_INFO.companyName} trifft angemessene technische und organisatorische Maßnahmen zur Sicherung Ihrer Daten, u. a. SSL-/TLS-Verschlüsselung.
        </p>
        <p className="text-xs font-bold text-slate-500 pt-2">Stand: 31. Juli 2025</p>
      </div>
    </div>
  </div>
);

export const TermsPage: React.FC = () => (
  <div className="bg-white py-16 sm:py-24">
    <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-5 text-slate-700 text-sm sm:text-base leading-relaxed">
      <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#181716]">AGB Open Airway GmbH</h1>

      <div className="space-y-1.5">
        <h2 className="font-display text-lg font-bold text-[#181716]">1. Vertragsparteien &amp; Geltung</h2>
        <p>
          Diese AGB gelten zwischen der Open Airway GmbH, Johannisbollwerk 19, 20459 Hamburg („Anbieter“) und dem Teilnehmer („Kunden“) für alle Schulungs- und Leistungsangebote; andere AGB des Kunden werden nicht anerkannt.
        </p>
      </div>

      <div className="space-y-1.5">
        <h2 className="font-display text-lg font-bold text-[#181716]">2. Vertragsschluss</h2>
        <p>
          Ein Vertrag kommt zustande durch die schriftliche Anmeldung durch den Kunden (z. B. E-Mail, Onlineformular) und die Annahme durch den Anbieter via Bestätigung.
        </p>
      </div>

      <div className="space-y-1.5">
        <h2 className="font-display text-lg font-bold text-[#181716]">3. Preise &amp; Zahlung</h2>
        <p>
          Alle Preise verstehen sich zuzüglich der gesetzlichen Mehrwertsteuer. Bei Online-Anmeldung ist die Zahlung unmittelbar mit Abschluss der Buchung bzw. gemäß Bestätigung fällig.
        </p>
      </div>

      <div className="space-y-1.5">
        <h2 className="font-display text-lg font-bold text-[#181716]">4. Leistungserbringung</h2>
        <p>Die Veranstaltungen finden zu den genannten Zeiten und Orten statt.</p>
      </div>

      <div className="space-y-1.5">
        <h2 className="font-display text-lg font-bold text-[#181716]">5. Rücktritt &amp; Ersatzteilnehmer</h2>
        <p>
          Der Kunde kann bis 60 Tage vor der Veranstaltung schriftlich zurücktreten. Die Nennung eines Ersatzteilnehmers ist möglich.
        </p>
      </div>

      <div className="space-y-1.5">
        <h2 className="font-display text-lg font-bold text-[#181716]">6. Haftung &amp; Gewährleistung</h2>
        <p>
          Sollten nach Leistungserbringung erkennbare Mängel auftreten, bitten wir um schriftliche Mitteilung innerhalb von 7 Tagen. Die Open Airway GmbH behält sich vor, nach eigenem Ermessen nachzubessern oder die Leistung abzulehnen. Für leichte Fahrlässigkeit wird nur im Rahmen des vorhersehbaren, vertragstypischen Schadens gehaftet. Eine Haftung für wirtschaftliche Folgeschäden, insbesondere entgangenen Gewinn, besteht nicht.
        </p>
      </div>

      <div className="space-y-1.5">
        <h2 className="font-display text-lg font-bold text-[#181716]">7. Absage durch den Anbieter</h2>
        <p>
          Der Anbieter behält sich vor, Veranstaltungen aus wichtigen Gründen – z. B. Erkrankung des Dozenten, höherer Gewalt oder bei Nichterreichen der Mindestteilnehmerzahl – abzusagen oder zu verlegen. Im Falle einer Absage werden bereits gezahlte Teilnahmegebühren vollständig erstattet. Weitere Ansprüche, insbesondere auf Schadensersatz, bestehen nicht. Personenbezogene Daten des Kunden werden DSGVO-konform verarbeitet.
        </p>
      </div>

      <div className="space-y-1.5">
        <h2 className="font-display text-lg font-bold text-[#181716]">8. Urheberrecht an Schulungsunterlagen</h2>
        <p>
          Die dem Kunden überlassenen Schulungsunterlagen sowie digitale Inhalte im Mitgliederbereich unterliegen dem Urheberrecht und dürfen ausschließlich für den persönlichen Gebrauch verwendet werden. Eine Weitergabe, Vervielfältigung oder Veröffentlichung – ganz oder teilweise – ist ohne ausdrückliche schriftliche Genehmigung durch den Anbieter nicht gestattet.
        </p>
      </div>

      <div className="space-y-1.5">
        <h2 className="font-display text-lg font-bold text-[#181716]">9. Bildrechte</h2>
        <p>
          Mit der Anmeldung zur Veranstaltung willigt der Teilnehmer/die Teilnehmerin ein, dass Foto- und Filmaufnahmen, die während der Veranstaltung von ihm/ihr gemacht werden, für redaktionelle Zwecke und zur Eigenwerbung des Veranstalters (auch nach Ende der Veranstaltung) genutzt werden dürfen. Dies umfasst insbesondere Aufnahmen von Sprechern, Diskussionen und Publikumsszenen.
        </p>
      </div>

      <div className="space-y-1.5">
        <h2 className="font-display text-lg font-bold text-[#181716]">10. Gerichtsstand &amp; Recht</h2>
        <p>Es gilt deutsches Recht. Gerichtsstand ist Hamburg.</p>
      </div>

      <div className="space-y-1.5">
        <h2 className="font-display text-lg font-bold text-[#181716]">11. Salvatorische Klausel</h2>
        <p>
          Falls eine Bestimmung dieser AGB unwirksam oder undurchführbar sein sollte, wird die Gültigkeit der übrigen Bestimmungen nicht berührt. Die betroffene Regelung wird durch eine gültige ersetzt, die dem angestrebten Sinn und wirtschaftlichen Zweck am nächsten kommt.
        </p>
      </div>
    </div>
  </div>
);

export const CancellationPage: React.FC = () => {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ orderId: '', email: '', firstName: '', lastName: '', note: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="bg-white py-16 sm:py-24">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-6 text-slate-700 text-sm sm:text-base leading-relaxed">
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#181716]">
          Vertrag widerrufen
        </h1>
        <p>
          Für einen Widerruf oder eine schriftliche Rücktrittserklärung (vgl. § 5 AGB bis 60 Tage vor der Veranstaltung) übermitteln Sie uns bitte Ihre Bestell-/Vorgangsnummer sowie Ihre Kontaktdaten oder wenden Sie sich direkt per E-Mail an uns.
        </p>

        {sent ? (
          <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 space-y-2">
            <div className="flex items-center gap-2 font-bold">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              <span>Widerrufs-/Stornierungshinweis erfasst</span>
            </div>
            <p className="text-sm">
              Bitte senden Sie zur rechtsverbindlichen Aktenführung bei Bedarf zusätzlich eine kurze E-Mail mit Ihrer Bestellnummer ({form.orderId}) an{' '}
              <a href={`mailto:${COMPANY_INFO.email}`} className="font-bold underline">
                {COMPANY_INFO.email}
              </a>
              .
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="bg-[#FBF9F5] p-6 sm:p-8 rounded-3xl border border-slate-200 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Bestellnummer *</label>
                <input
                  type="text"
                  required
                  value={form.orderId}
                  onChange={(e) => setForm({ ...form, orderId: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">E-Mail *</label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm"
                />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Vorname</label>
                <input
                  type="text"
                  value={form.firstName}
                  onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Nachname *</label>
                <input
                  type="text"
                  required
                  value={form.lastName}
                  onChange={(e) => setForm({ ...form, lastName: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">Deine Kommentare</label>
              <textarea
                rows={3}
                value={form.note}
                onChange={(e) => setForm({ ...form, note: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <span className="text-xs text-slate-500">Es gilt unsere Datenschutzerklärung.</span>
              <button type="submit" className="btn-primary-tactile text-sm py-3 px-5">
                Widerruf bestätigen
              </button>
            </div>
          </form>
        )}

        <div className="p-5 rounded-2xl bg-[#FBF9F5] border border-slate-200 text-sm flex items-start gap-3">
          <Mail className="w-5 h-5 text-[#2B4C6F] flex-shrink-0 mt-0.5" />
          <div>
            <strong>{COMPANY_INFO.companyName}</strong>
            <br />
            {COMPANY_INFO.street}, {COMPANY_INFO.zipCity}
            <br />
            E-Mail: {COMPANY_INFO.email}
          </div>
        </div>
      </div>
    </div>
  );
};
