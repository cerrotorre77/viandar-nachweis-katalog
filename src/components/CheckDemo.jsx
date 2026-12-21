import { useMemo, useState } from 'react';
import { IconCheck, IconClose, IconQr, IconShield, IconWarn } from './Icons.jsx';
import { sampleValue, WALLET_HOLDER } from '../data/walletSim.js';

/*
 * swiyu Wallet und swiyu Check im Zusammenspiel, als Simulation.
 *
 * Quelle ist swiyu.admin.ch, Stand 12.11.2026:
 *   - swiyu Check ist noch nicht erschienen. Ein Erscheinungsdatum gibt es nicht.
 *   - swiyu Check prüft nur e-IDs: das Alter (16, 18, 65) mit Gesichtsbild und
 *     Gültigkeitsstatus, oder die Personendaten Gesichtsbild, Vor- und
 *     Nachname, Geburtsdatum, e-ID-Nummer, immer gemeinsam. Keine AHV-Nummer.
 *   - Zwei Abläufe: swiyu Check zeigt einen QR-Code, die Wallet tippt auf
 *     «Scannen». Oder die Wallet zeigt auf dem Startbildschirm einen QR-Code,
 *     swiyu Check scannt ihn. Dafür braucht es Bluetooth und Internet.
 *   - In der Wallet heissen die Knöpfe «Ablehnen» und «Erlauben».
 *   - Den eLFA prüft man heute mit der Webapplikation Licence Check.
 *
 * Lernfahrausweis, Betreibungsregisterauszug, Wohnsitzbestätigung und
 * Strafregisterauszug sind eine Erweiterung, die swiyu Check heute nicht
 * kennt. Sie sind im Bild als Vorschlag gekennzeichnet.
 *
 * Das Aussehen der Wallet folgt den Bildern auf swiyu.admin.ch. Von swiyu
 * Check gibt es keine Bilder, ihr Startbildschirm ist ein Entwurf im selben Stil.
 */

const NUMBER_EID = 'E-ID-2027-551903';

/* Die Nachweise in der Wallet, in der Reihenfolge des Startbildschirms */
const CREDS = {
  'e-id': { name: 'e-ID', issuer: 'Bundesamt für Polizei fedpol', color: '#d8232a', mark: 'cross' },
  elfa: { name: 'Lernfahrausweis', issuer: 'Strassenverkehrsamt Appenzell I.Rh.', color: '#575757', mark: 'L' },
  betreibungsauszug: { name: 'Betreibungsregisterauszug', issuer: sampleValue('issuing_authority') || 'Betreibungsamt', color: '#3d4c57', mark: 'B' },
  wohnsitzbestaetigung: { name: 'Wohnsitzbestätigung', issuer: 'Einwohnerdienste Appenzell', color: '#5e5e5e', mark: 'W' },
  strafregisterauszug: { name: 'Strafregisterauszug', issuer: 'Bundesamt für Justiz', color: '#787878', mark: 'S' },
};

const v = (key, fallback) => sampleValue(key) ?? fallback;

/* Was swiyu Check je Prüfung anfragt */
const CHECKS = [
  {
    id: 'eid-age', cred: 'e-id', official: true, title: 'Alter prüfen', sub: 'Gesichtsbild und Mindestalter',
  },
  {
    id: 'eid-person', cred: 'e-id', official: true, title: 'Personendaten prüfen', sub: 'Gesichtsbild, Name, Geburtsdatum, e-ID-Nummer',
    fields: () => [
      { k: 'portrait', label: 'Gesichtsbild', value: 'portrait' },
      { k: 'given', label: 'Vorname', value: v('given_name', 'Martina') },
      { k: 'family', label: 'Nachname', value: v('family_name', 'Muster') },
      { k: 'birth', label: 'Geburtsdatum', value: v('birth_date', '12.01.2002') },
      { k: 'nr', label: 'e-ID-Nummer', value: NUMBER_EID },
    ],
  },
  {
    id: 'elfa', cred: 'elfa', title: 'Lernfahrausweis prüfen', sub: 'Foto, Kategorie, Zusatzangaben, Ablaufdatum',
    note: 'Entspricht der Minimalprüfung von Licence Check. Heute prüft man den eLFA dort, nicht mit swiyu Check.',
    fields: () => [
      { k: 'portrait', label: 'Foto', value: 'portrait' },
      { k: 'cat', label: 'Kategorie', value: 'B' },
      { k: 'add', label: 'Zusatzangaben', value: 'keine' },
      { k: 'exp', label: 'Ablaufdatum', value: '17.09.2027' },
    ],
  },
  {
    id: 'betreibung', cred: 'betreibungsauszug', title: 'Betreibungen prüfen', sub: 'Name, Geburtsdatum, Einträge, Ausstellungsdatum',
    fields: () => [
      { k: 'name', label: 'Name', value: `${v('given_name', 'Martina')} ${v('family_name', 'Muster')}` },
      { k: 'birth', label: 'Geburtsdatum', value: v('birthdate', '12.01.2002') },
      { k: 'entries', label: 'Einträge im Betreibungsregister', value: v('debt_register_entries', '0') },
      { k: 'loss', label: 'Verlustscheine', value: v('loss_certificates_count', '0') },
      { k: 'date', label: 'Ausstellungsdatum', value: v('issuing_date', '11.07.2025') },
    ],
  },
  {
    id: 'wohnsitz', cred: 'wohnsitzbestaetigung', title: 'Wohnsitz prüfen', sub: 'Name, Adresse, Gemeinde, Wohnsitzart',
    fields: () => [
      { k: 'name', label: 'Name', value: `${v('givenname', 'Martina')} ${v('familyname', 'Muster')}` },
      { k: 'street', label: 'Strasse und Hausnummer', value: v('residencestreet', 'Waldgasse 22') },
      { k: 'town', label: 'PLZ und Ort', value: `${v('residencepostalcode', '9050')} ${v('residencetown', 'Appenzell')}` },
      { k: 'type', label: 'Wohnsitzart', value: v('residencetype', 'Hauptwohnsitz') },
      { k: 'date', label: 'Ausstellungsdatum', value: v('issuancedate', '18.09.2026') },
    ],
  },
  {
    id: 'straf', cred: 'strafregisterauszug', title: 'Strafregister prüfen', sub: 'Name, Geburtsdatum, Auszugsart, Einträge',
    fields: () => [
      { k: 'name', label: 'Name', value: `${v('givenname', 'Martina')} ${v('familyname', 'Muster')}` },
      { k: 'birth', label: 'Geburtsdatum', value: v('dateofbirth', '12.01.2002') },
      { k: 'type', label: 'Auszugsart', value: v('extracttype', 'Privatauszug') },
      { k: 'entries', label: 'Einträge vorhanden', value: v('hasentries', 'nein') },
      { k: 'ref', label: 'Stichdatum', value: v('referencedate', '01.09.2026') },
    ],
  },
];

const AGES = [16, 18, 65];

function ageOf(dmy) {
  const [d, m, y] = String(dmy).split('.').map(Number);
  const now = new Date();
  let age = now.getFullYear() - y;
  if (now.getMonth() + 1 < m || (now.getMonth() + 1 === m && now.getDate() < d)) age -= 1;
  return age;
}

function fieldsFor(check, minAge) {
  if (check.id === 'eid-age') {
    const birth = v('birth_date', '12.01.2002');
    return [
      { k: 'portrait', label: 'Gesichtsbild', value: 'portrait' },
      { k: 'age', label: `${minAge} Jahre oder älter`, value: ageOf(birth) >= minAge ? 'ja' : 'nein' },
    ];
  }
  return check.fields();
}

/* --------------------------- kleine Bausteine --------------------------- */

/* Ein QR-Code als Muster. Er sieht aus wie einer, kodiert aber nichts. */
export function FakeQr({ seed = 1, size = 190 }) {
  const n = 25;
  const cells = useMemo(() => {
    let x = seed * 9301 + 49297;
    const rnd = () => { x = (x * 9301 + 49297) % 233280; return x / 233280; };
    const out = [];
    const inBox = (r, c, r0, c0) => r >= r0 && r < r0 + 7 && c >= c0 && c < c0 + 7;
    for (let r = 0; r < n; r += 1) {
      for (let c = 0; c < n; c += 1) {
        if (inBox(r, c, 0, 0) || inBox(r, c, 0, n - 7) || inBox(r, c, n - 7, 0)) continue;
        if (rnd() > 0.52) out.push([r, c]);
      }
    }
    return out;
  }, [seed]);
  const box = (r0, c0) => (
    <g key={`${r0}-${c0}`}>
      <rect x={c0} y={r0} width="7" height="7" fill="#092740" />
      <rect x={c0 + 1} y={r0 + 1} width="5" height="5" fill="#fff" />
      <rect x={c0 + 2} y={r0 + 2} width="3" height="3" fill="#092740" />
    </g>
  );
  return (
    <svg width={size} height={size} viewBox={`-2 -2 ${n + 4} ${n + 4}`} role="img" aria-label="Simulierter QR-Code, kodiert nichts">
      <rect x="-2" y="-2" width={n + 4} height={n + 4} fill="#fff" />
      {cells.map(([r, c]) => <rect key={`${r}-${c}`} x={c} y={r} width="1" height="1" fill="#092740" />)}
      {box(0, 0)}
      {box(0, n - 7)}
      {box(n - 7, 0)}
    </svg>
  );
}

function Portrait({ size = 44 }) {
  return (
    <span className="sw-portrait" style={{ width: size, height: size, fontSize: size * 0.34 }} aria-label="Gesichtsbild, simuliert">MM</span>
  );
}

function CredIcon({ id, size = 46 }) {
  const c = CREDS[id];
  return (
    <span className="sw-cred-icon" style={{ background: c.color, width: size, height: size * 1.3 }} aria-hidden="true">
      {c.mark === 'cross' ? <span className="sw-cross" /> : <span className="sw-cred-icon__l">{c.mark}</span>}
    </span>
  );
}

function AppIcon({ app }) {
  return (
    <span className={`sw-app-icon sw-app-icon--${app}`} aria-hidden="true">
      <span className="sw-cross sw-cross--small" />
      {app === 'check' && <span className="sw-app-icon__check"><IconCheck size={13} /></span>}
    </span>
  );
}

function Fields({ items }) {
  return (
    <div className="sw-fields">
      {items.map((f) => (
        <div key={f.k} className="sw-field">
          <span className="sw-field__k">{f.label}</span>
          {f.value === 'portrait' ? <Portrait size={40} /> : <span className="sw-field__v">{f.value}</span>}
        </div>
      ))}
    </div>
  );
}

function Head({ app, sub }) {
  return (
    <div className="sw-head">
      <AppIcon app={app} />
      <span className="sw-head__t">{app === 'check' ? 'swiyu Check' : 'swiyu Wallet'}</span>
      {sub && <span className="sw-head__s">{sub}</span>}
    </div>
  );
}

/* ----------------------------- swiyu Wallet ----------------------------- */

function WalletScreen({ s, check, act }) {
  const revokedId = s.revoked ? check.cred : null;

  if (s.step === 'qr' && s.flow === 'checkShows') {
    return (
      <div className="phone__screen sw-screen">
        <button type="button" className="sw-x" onClick={act.reset} aria-label="Schliessen"><IconClose size={16} /></button>
        <div className="sw-body sw-center">
          <span className="sw-camera" aria-hidden="true"><span className="sw-camera__lens" /></span>
          <span className="sw-text">Scannen Sie den QR-Code von swiyu Check.</span>
          <button type="button" className="sw-pill" onClick={act.scan}><IconQr size={18} /> Code erfassen</button>
        </div>
      </div>
    );
  }

  if (s.step === 'qr' && s.flow === 'walletShows') {
    return (
      <div className="phone__screen sw-screen">
        <button type="button" className="sw-x" onClick={act.reset} aria-label="Schliessen"><IconClose size={16} /></button>
        <div className="sw-body sw-center">
          <span className="sw-h">Ihr QR-Code</span>
          <span className="sw-qr"><FakeQr seed={s.seed + 7} /></span>
          <span className="sw-text">Lassen Sie die Prüferin oder den Prüfer diesen Code scannen. Bluetooth ist aktiviert.</span>
        </div>
      </div>
    );
  }

  if (s.step === 'request') {
    const fields = fieldsFor(check, s.minAge);
    return (
      <div className="phone__screen sw-screen">
        <Head app="wallet" sub="Anfrage" />
        <div className="sw-body">
          <div className="sw-org">
            <span className="sw-org__t">swiyu Check</span>
            <span className="sw-org__ok"><IconCheck size={13} /> Verifizierte Organisation</span>
          </div>
          <span className="sw-text" style={{ color: '#092740', fontWeight: 500 }}>möchte folgende Angaben sehen:</span>
          <div className="sw-req">
            <div className="sw-req__cred">
              <CredIcon id={check.cred} size={30} />
              <span className="stack" style={{ gap: 1 }}>
                <span style={{ fontWeight: 600 }}>{CREDS[check.cred].name}</span>
                <span className="sw-mini">{CREDS[check.cred].issuer}</span>
              </span>
            </div>
            <div className="sw-chips">{fields.map((f) => <span key={f.k} className="sw-chip">{f.label}</span>)}</div>
          </div>
          <Fields items={fields} />
        </div>
        <div className="sw-foot sw-foot--two">
          <button type="button" className="sw-btn sw-btn--dark" onClick={act.decline}>Ablehnen</button>
          <button type="button" className="sw-btn sw-btn--green" onClick={act.allow}>Erlauben</button>
        </div>
      </div>
    );
  }

  if (s.step === 'result' || s.step === 'declined') {
    const ok = s.step === 'result';
    return (
      <div className="phone__screen sw-screen">
        <Head app="wallet" />
        <div className="sw-body sw-center">
          <span className={`sw-state ${ok ? 'sw-state--ok' : 'sw-state--neutral'}`}>{ok ? <IconCheck size={30} /> : <IconClose size={28} />}</span>
          <span className="sw-h">{ok ? 'Erfolgreich geprüft' : 'Abgelehnt'}</span>
          <span className="sw-text">{ok ? 'Ihre Daten wurden übermittelt.' : 'Es wurden keine Daten übermittelt.'}</span>
          <span className="sw-mini">Der Vorgang steht unter «Letzte Aktivitäten».</span>
        </div>
        <div className="sw-foot"><button type="button" className="sw-btn sw-btn--dark" onClick={act.reset}>Fertig</button></div>
      </div>
    );
  }

  /* Startbildschirm, wie auf swiyu.admin.ch */
  const busy = s.step !== 'setup';
  return (
    <div className="phone__screen sw-screen">
      <Head app="wallet" />
      <div className="sw-body">
        <div className="sw-list">
          {Object.keys(CREDS).map((id) => (
            <div key={id} className={`sw-item${busy && id === check.cred ? ' is-active' : ''}`}>
              <CredIcon id={id} />
              <span className="stack" style={{ gap: 2, minWidth: 0 }}>
                <span className="sw-item__name">{CREDS[id].name}</span>
                <span className="sw-item__holder">{WALLET_HOLDER}</span>
                {revokedId === id
                  ? <span className="sw-item__bad"><IconClose size={12} /> Widerrufen</span>
                  : <span className="sw-item__ok"><IconCheck size={12} /> Gültig</span>}
              </span>
            </div>
          ))}
        </div>
      </div>
      <div className="sw-dock">
        <button type="button" className="sw-pill" onClick={act.walletScan} disabled={!(busy && s.step === 'waitWallet' && s.flow === 'checkShows')}>
          <IconQr size={18} /> Scannen
        </button>
        <button type="button" className="sw-round" onClick={act.walletShow} disabled={!(busy && s.step === 'waitWallet' && s.flow === 'walletShows')} aria-label="Eigenen QR-Code zeigen">
          <IconQr size={18} />
        </button>
      </div>
    </div>
  );
}

/* ----------------------------- swiyu Check ------------------------------ */

function CheckScreen({ s, check, act }) {
  if (s.step === 'setup') {
    return (
      <div className="phone__screen sw-screen sw-screen--check">
        <Head app="check" sub="Entwurf" />
        <div className="sw-body">
          <span className="sw-h">Was möchten Sie prüfen?</span>
          <span className="sw-group">e-ID</span>
          {CHECKS.filter((c) => c.official).map((c) => (
            <button key={c.id} type="button" className="sw-opt" aria-pressed={s.check === c.id} onClick={() => act.set({ check: c.id })}>
              <span className="sw-opt__t">{c.title}</span>
              <span className="sw-opt__s">{c.sub}</span>
            </button>
          ))}
          {s.check === 'eid-age' && (
            <div className="sw-seg" role="group" aria-label="Mindestalter">
              {AGES.map((a) => <button key={a} type="button" aria-pressed={s.minAge === a} onClick={() => act.set({ minAge: a })}>{a}+</button>)}
            </div>
          )}
          <span className="sw-group">Weitere Nachweise <span className="sw-tag">Vorschlag</span></span>
          {CHECKS.filter((c) => !c.official).map((c) => (
            <button key={c.id} type="button" className="sw-opt sw-opt--ext" aria-pressed={s.check === c.id} onClick={() => act.set({ check: c.id })}>
              <span className="sw-opt__t">{c.title}</span>
              <span className="sw-opt__s">{c.sub}</span>
            </button>
          ))}
          <span className="sw-group">Ablauf</span>
          <div className="sw-seg" role="group" aria-label="Ablauf">
            <button type="button" aria-pressed={s.flow === 'checkShows'} onClick={() => act.set({ flow: 'checkShows' })}>Code zeigen</button>
            <button type="button" aria-pressed={s.flow === 'walletShows'} onClick={() => act.set({ flow: 'walletShows' })}>Code scannen</button>
          </div>
        </div>
        <div className="sw-foot"><button type="button" className="sw-btn sw-btn--dark" onClick={act.start}>Prüfung starten</button></div>
      </div>
    );
  }

  if (s.step === 'offline') {
    return (
      <div className="phone__screen sw-screen sw-screen--check">
        <Head app="check" />
        <div className="sw-body sw-center">
          <span className="sw-state sw-state--bad"><IconWarn size={28} /></span>
          <span className="sw-h">Keine Internetverbindung</span>
          <span className="sw-text">swiyu Check braucht Internet und Bluetooth. Ohne Verbindung ist keine Prüfung möglich.</span>
        </div>
        <div className="sw-foot"><button type="button" className="sw-btn sw-btn--light" onClick={act.reset}>Zurück</button></div>
      </div>
    );
  }

  if (s.step === 'waitWallet') {
    const shows = s.flow === 'checkShows';
    return (
      <div className="phone__screen sw-screen sw-screen--check">
        <Head app="check" sub={check.title} />
        <div className="sw-body sw-center">
          {shows ? (
            <>
              <span className="sw-text" style={{ color: '#092740', fontWeight: 500 }}>Die Person scannt diesen Code mit ihrer swiyu Wallet.</span>
              <span className="sw-qr"><FakeQr seed={s.seed} /></span>
              <span className="sw-mini">Gilt nur für diese eine Prüfung.</span>
            </>
          ) : (
            <>
              <span className="sw-camera" aria-hidden="true"><span className="sw-camera__lens" /></span>
              <span className="sw-text">Die Person öffnet in ihrer Wallet ihren QR-Code. Danach scannen Sie ihn.</span>
            </>
          )}
        </div>
        <div className="sw-foot">
          {!shows && <button type="button" className="sw-btn sw-btn--dark" onClick={act.checkScan} disabled={!s.walletQr}>{s.walletQr ? 'Code scannen' : 'Warten auf den Code'}</button>}
          <button type="button" className="sw-btn sw-btn--light" onClick={act.reset}>Abbrechen</button>
        </div>
      </div>
    );
  }

  if (s.step === 'qr') {
    return (
      <div className="phone__screen sw-screen sw-screen--check">
        <Head app="check" sub={check.title} />
        <div className="sw-body sw-center">
          {s.flow === 'checkShows'
            ? <><span className="sw-qr"><FakeQr seed={s.seed} /></span><span className="sw-text">Die Wallet scannt gerade.</span></>
            : (
              <>
                <span className="sw-camera" aria-hidden="true"><span className="sw-camera__lens" /></span>
                <button type="button" className="sw-btn sw-btn--dark" style={{ width: '100%' }} onClick={act.checkScan}>Code scannen</button>
              </>
            )}
        </div>
        <div className="sw-foot"><button type="button" className="sw-btn sw-btn--light" onClick={act.reset}>Abbrechen</button></div>
      </div>
    );
  }

  if (s.step === 'request') {
    return (
      <div className="phone__screen sw-screen sw-screen--check">
        <Head app="check" sub={check.title} />
        <div className="sw-body">
          <span className="sw-spinner" aria-hidden="true" />
          <span className="sw-h">Warten auf Freigabe</span>
          <span className="sw-text">Die Person sieht in ihrer Wallet, was angefragt ist. Erst wenn sie erlaubt, kommen Daten an.</span>
          <div className="sw-chips">{fieldsFor(check, s.minAge).map((f) => <span key={f.k} className="sw-chip">{f.label}</span>)}</div>
        </div>
        <div className="sw-foot"><button type="button" className="sw-btn sw-btn--light" onClick={act.reset}>Abbrechen</button></div>
      </div>
    );
  }

  if (s.step === 'declined') {
    return (
      <div className="phone__screen sw-screen sw-screen--check">
        <Head app="check" sub="Ergebnis" />
        <div className="sw-body sw-center">
          <span className="sw-state sw-state--neutral"><IconClose size={28} /></span>
          <span className="sw-h">Abgelehnt</span>
          <span className="sw-text">Die Person hat die Anfrage abgelehnt. Es wurden keine Daten übermittelt.</span>
        </div>
        <div className="sw-foot"><button type="button" className="sw-btn sw-btn--dark" onClick={act.reset}>Neue Prüfung</button></div>
      </div>
    );
  }

  /* Ergebnis */
  const fields = fieldsFor(check, s.minAge);
  const revoked = s.revoked;
  const ageMiss = !revoked && check.id === 'eid-age' && fields[1].value === 'nein';
  const ok = !revoked && !ageMiss;
  let title = 'Gültig';
  if (revoked) title = 'Ungültig';
  else if (check.id === 'eid-age') title = ageMiss ? `Nicht ${s.minAge}+` : `${s.minAge}+ bestätigt`;
  return (
    <div className="phone__screen sw-screen sw-screen--check">
      <Head app="check" sub="Ergebnis" />
      <div className="sw-body">
        <div className={`sw-result ${ok ? 'sw-result--ok' : 'sw-result--bad'}`}>
          <span style={{ display: 'flex' }}>{ok ? <IconCheck size={24} /> : <IconClose size={24} />}</span>
          <span className="sw-result__t">{title}</span>
          <span className="sw-result__s">
            {revoked
              ? `${CREDS[check.cred].name}: widerrufen. Keine Daten angezeigt.`
              : ageMiss ? 'Die e-ID ist gültig, das Mindestalter ist nicht erreicht.' : `${CREDS[check.cred].name} echt und gültig.`}
          </span>
        </div>
        {!revoked && (check.id === 'eid-age'
          ? (
            <div className="sw-fields" style={{ flexDirection: 'row', alignItems: 'center', gap: 14, padding: 14 }}>
              <Portrait size={64} />
              <span className="sw-text" style={{ textAlign: 'left' }}>Gleicht das Gesichtsbild der Person vor Ihnen? Diesen Abgleich machen Sie selbst.</span>
            </div>
          )
          : <Fields items={fields} />)}
        <span className="sw-group" style={{ marginTop: 2 }}>Geprüft</span>
        <ul className="sw-checks">
          <li className="is-ok"><IconCheck size={13} /> Echtheit der Signatur</li>
          <li className="is-ok"><IconCheck size={13} /> Unversehrtheit der Angaben</li>
          <li className={revoked ? 'is-bad' : 'is-ok'}>{revoked ? <IconClose size={13} /> : <IconCheck size={13} />} {revoked ? 'Status: widerrufen' : 'Status: gültig'}</li>
          <li className="is-ok"><IconCheck size={13} /> {CREDS[check.cred].issuer} im Vertrauensregister</li>
        </ul>
        {check.note && <span className="sw-mini sw-mini--sim">{check.note}</span>}
        {!check.official && !check.note && <span className="sw-mini sw-mini--sim">Vorschlag. swiyu Check prüft heute nur die e-ID.</span>}
      </div>
      <div className="sw-foot"><button type="button" className="sw-btn sw-btn--dark" onClick={act.reset}>Neue Prüfung</button></div>
    </div>
  );
}

/* -------------------------------- Ablauf -------------------------------- */

const INITIAL = { check: 'eid-age', minAge: 18, flow: 'checkShows', revoked: false, online: true, step: 'setup', walletQr: false, seed: 3, log: [] };

export default function CheckDemo() {
  const [s, setS] = useState(INITIAL);
  const check = CHECKS.find((c) => c.id === s.check);
  const add = (p, ...lines) => [...p.log, ...lines];

  const act = {
    set: (patch) => setS((p) => ({ ...p, ...patch })),
    reset: () => setS((p) => ({ ...INITIAL, check: p.check, minAge: p.minAge, flow: p.flow, revoked: p.revoked, online: p.online, seed: p.seed + 1 })),
    start: () => setS((p) => {
      const c = CHECKS.find((x) => x.id === p.check);
      if (!p.online) return { ...p, step: 'offline', log: ['swiyu Check findet keine Internetverbindung. Die Prüfung startet nicht.'] };
      const what = c.id === 'eid-age' ? `Altersprüfung ${p.minAge}+` : c.title;
      return {
        ...p,
        step: 'waitWallet',
        walletQr: false,
        log: [
          `swiyu Check erzeugt eine Anfrage: ${what}. Sie gilt nur für diese eine Prüfung.`,
          p.flow === 'checkShows'
            ? 'swiyu Check zeigt den QR-Code. In der Wallet tippt die Person auf «Scannen».'
            : 'Die Person tippt in der Wallet auf das QR-Code-Symbol und zeigt ihren Code. swiyu Check scannt ihn.',
        ],
      };
    }),
    /* Ablauf 1: Wallet scannt den Code von swiyu Check */
    walletScan: () => setS((p) => (p.flow === 'checkShows' ? { ...p, step: 'qr' } : p)),
    scan: () => setS((p) => ({
      ...p,
      step: 'request',
      log: add(p, 'Die Wallet liest die Anfrage und baut über Bluetooth die Verbindung auf. Sie zeigt, welche Angaben verlangt sind und wer fragt.'),
    })),
    /* Ablauf 2: Wallet zeigt ihren Code, swiyu Check scannt */
    walletShow: () => setS((p) => ({ ...p, step: 'qr', walletQr: true })),
    checkScan: () => setS((p) => ({
      ...p,
      step: 'request',
      log: add(p, 'swiyu Check scannt den Code der Wallet. Die beiden Geräte verbinden sich über Bluetooth. Die Wallet zeigt die Anfrage.'),
    })),
    allow: () => setS((p) => ({
      ...p,
      step: 'result',
      log: add(
        p,
        'Die Person tippt auf «Erlauben». Die Wallet legt nur die angefragten Angaben offen, alle übrigen bleiben verborgen.',
        `swiyu Check prüft Signatur, Unversehrtheit und Status und schaut nach, ob die ausstellende Stelle im Vertrauensregister steht.${p.revoked ? ' Der Status lautet: widerrufen.' : ''}`,
        'swiyu Check zeigt das Ergebnis an und speichert keine Daten.',
      ),
    })),
    decline: () => setS((p) => ({ ...p, step: 'declined', log: add(p, 'Die Person tippt auf «Ablehnen». Es werden keine Daten übermittelt.') })),
  };

  /* Ablauf 2 braucht zwei Schritte auf zwei Geräten: Wallet zeigt den Code,
     swiyu Check scannt. Die Bildschirme dafür sind getrennt. */
  const walletState = s.flow === 'walletShows' && s.step === 'qr' ? { ...s, step: 'qr' } : s;
  const checkState = s.flow === 'walletShows' && s.step === 'qr' ? { ...s, step: 'waitWallet' } : s;

  const locked = s.step !== 'setup';

  return (
    <section className="card stack" style={{ gap: 18 }}>
      <div className="stack" style={{ gap: 6 }}>
        <span className="eyebrow eyebrow--teal">Prüfen</span>
        <h2 style={{ fontSize: 22 }}>swiyu Wallet und swiyu Check im Zusammenspiel</h2>
        <p className="meta" style={{ fontSize: 14, lineHeight: 1.6, maxWidth: 860 }}>
          Links die Wallet der Halterin, rechts die Prüf-App. Wählen Sie rechts, was geprüft wird, und spielen Sie den Ablauf
          auf beiden Geräten durch. swiyu Check ist laut Bund noch nicht erschienen und prüft dann nur die e-ID. Die übrigen
          Prüfungen sind ein Vorschlag, wie dasselbe Muster für weitere Nachweise aussähe.
        </p>
      </div>

      <div className="chk-controls">
        <div className="stack" style={{ gap: 6 }}>
          <span className="chk-label" style={{ margin: 0 }}>Geprüfter Nachweis</span>
          <div className="filter-row" style={{ margin: 0 }}>
            <button type="button" className="filter" aria-pressed={!s.revoked} disabled={locked} onClick={() => act.set({ revoked: false })}>Gültig</button>
            <button type="button" className="filter" aria-pressed={s.revoked} disabled={locked} onClick={() => act.set({ revoked: true })}>Widerrufen</button>
          </div>
        </div>
        <div className="stack" style={{ gap: 6 }}>
          <span className="chk-label" style={{ margin: 0 }}>Verbindung</span>
          <div className="filter-row" style={{ margin: 0 }}>
            <button type="button" className="filter" aria-pressed={s.online} disabled={locked} onClick={() => act.set({ online: true })}>Online</button>
            <button type="button" className="filter" aria-pressed={!s.online} disabled={locked} onClick={() => act.set({ online: false })}>Offline</button>
          </div>
        </div>
      </div>

      <div className="wallet-stage">
        <div className="wallet-col">
          <span className="wallet-col__head">
            <AppIcon app="wallet" />
            <span style={{ fontSize: 14, fontWeight: 600 }}>swiyu Wallet</span>
            <span className="meta" style={{ fontSize: 12.5 }}>· Halterin</span>
          </span>
          <div className="phone"><WalletScreen s={walletState} check={check} act={act} /></div>
        </div>
        <div className="wallet-col">
          <span className="wallet-col__head">
            <AppIcon app="check" />
            <span style={{ fontSize: 14, fontWeight: 600 }}>swiyu Check</span>
            <span className="meta" style={{ fontSize: 12.5 }}>· Prüfstelle, noch nicht erschienen</span>
          </span>
          <div className="phone"><CheckScreen s={checkState} check={check} act={act} /></div>
        </div>
      </div>

      <div className="chk-log">
        <span className="chk-label" style={{ margin: 0, display: 'flex', alignItems: 'center', gap: 7 }}>
          <IconShield size={15} /> Was im Hintergrund passiert
        </span>
        {s.log.length === 0
          ? <span className="meta" style={{ fontSize: 13 }}>Noch keine Prüfung gestartet. Rechts in swiyu Check auswählen und «Prüfung starten».</span>
          : <ol>{s.log.map((l, i) => <li key={`${i}-${l.slice(0, 12)}`}>{l}</li>)}</ol>}
        <span className="meta" style={{ fontSize: 12 }}>
          Simulation ohne echte Verbindung und ohne echte Daten. Grundlage ist swiyu.admin.ch, Stand 12.11.2026. Die Wallet
          folgt den Bildern dort. Für swiyu Check gibt es noch keine Bilder, ihr Startbildschirm ist ein Entwurf im selben Stil.
        </span>
      </div>
    </section>
  );
}
