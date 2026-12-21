import { useState } from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import { useViewMode } from '../components/ViewMode.jsx';
import { Breadcrumb, StatusBadge, KeyValue } from '../components/Common.jsx';
import { IconCheck, IconLock, IconBuilding, IconCap, IconWarn, IconCard, IconClipboard, IconChevron } from '../components/Icons.jsx';
import { getCredential, STATUS } from '../data/catalog.js';
import { BRA_MAPPING } from '../data/braProcess.js';
import { AhvFocus, AhvLawBox, AlterFocus, AlterLawBox, AlterGap, LegalGap } from '../components/EidDeepDive.jsx';
import { VerifierFocus, VerifierLawBox, VerifierZkp } from '../components/BildungDeepDive.jsx';
import { Factsheet, FactsheetButton } from '../components/Factsheet.jsx';
import DataMapping from '../components/DataMapping.jsx';
import logo from '../assets.js';
import { getStd, STD_NOTE, stdName } from '../data/standards';

/**
 * Verweise auf die Live-Demo und den Anwendungsfall, wo beides hinterlegt
 * ist, steht es direkt unter den Ausstellern.
 */
function DemoLinks({ c, compact }) {
  if (!c.demo && !c.useCaseId && !c.externalDemo) return null;
  return (
    <div className="stack" style={{ gap: 9, marginTop: compact ? 0 : 4 }}>
      {c.demo && (
        <Link to={c.demo.to} className="btn btn--teal">
          {c.demo.cta || c.demo.label}
        </Link>
      )}
      {c.externalDemo && (
        <a
          href={c.externalDemo.href}
          className="btn btn--ghost"
          style={compact ? { background: '#fff' } : undefined}
        >
          {c.externalDemo.label}
        </a>
      )}
      {c.useCaseId && (
        <Link
          to={`/use-cases/${c.useCaseId}`}
          className="btn btn--ghost"
          style={compact ? { background: '#fff' } : undefined}
        >
          Zum Anwendungsfall
        </Link>
      )}
    </div>
  );
}

/** Verweis auf den Standardisierungsprozess, gilt für alle Nachweise im Ambitionsniveau 2. */
function Al2Note({ compact, text }) {
  return (
    <Link to="/standardisierung" className="card card--sm card-link" style={{ gap: 7 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
        <span style={{ color: 'var(--teal-ink)', display: 'flex' }}><IconClipboard size={17} /></span>
        <span style={{ fontSize: compact ? 14 : 14.5, fontWeight: 600 }}>Ambitionsniveau 2</span>
      </div>
      <span className="meta" style={{ fontSize: 13, lineHeight: 1.55 }}>
        {text || (
          <>
            Was in diesem Nachweis steht, legt nicht das Gesetz fest, sondern die Arbeitsgruppe iSVC der
            Digitalen Verwaltung Schweiz. Sie standardisiert die Schemas des Ambitionsniveaus 2 auf I14Y.
          </>
        )}
      </span>
      <span style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 500, color: 'var(--teal-ink)' }}>
        Prozess ansehen <IconChevron size={15} />
      </span>
    </Link>
  );
}

/** Der eCH-Standard hinter dem Nachweis. */
/**
 * Die Wertelisten des Normblocks, als Beispiel bedienbar. Die Auswahl zeigt,
 * welcher Wert im Nachweis stünde. Sie verändert nichts und wird nicht
 * gespeichert, es geht allein darum, die vorgeschlagenen Kategorien zu sehen.
 */
function NormDropdowns({ list, note }) {
  const [picked, setPicked] = useState({});
  return (
    <div className="stack" style={{ gap: 14, paddingTop: 12, borderTop: '1px solid var(--border)' }}>
      <div className="stack" style={{ gap: 4 }}>
        <span className="eyebrow">Wertelisten, Vorschlag zum Durchklicken</span>
        {note && <span className="meta" style={{ fontSize: 12 }}>{note}</span>}
      </div>
      <div className="grid grid-2" style={{ gap: '16px 24px' }}>
        {list.map((d) => {
          const value = picked[d.key] ?? d.options[0];
          return (
            <div key={d.key} className="stack" style={{ gap: 6 }}>
              <label className="stack" style={{ gap: 5 }}>
                <span style={{ fontSize: 13.5, fontWeight: 600 }}>
                  {d.label}{' '}
                  <span className="meta" style={{ fontWeight: 400, fontSize: 12 }}>
                    {d.req ? 'Pflicht' : 'fakultativ'}
                  </span>
                </span>
                <select
                  className="fld"
                  value={value}
                  onChange={(e) => setPicked((p) => ({ ...p, [d.key]: e.target.value }))}
                >
                  {d.options.map((o) => <option key={o} value={o}>{o}</option>)}
                </select>
              </label>
              <span className="mono" style={{ fontSize: 11, color: 'var(--teal-ink)' }}>
                {d.key} = "{value}"
              </span>
              {d.note && (
                <span className="meta" style={{ fontSize: 12, lineHeight: 1.5 }}>{d.note}</span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function NormSection({ n, expert }) {
  return (
    <section className="card">
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 14, alignItems: 'flex-start', flexWrap: 'wrap' }}>
        <div className="stack" style={{ gap: 3 }}>
          <span className="eyebrow">Norm</span>
          <h2 style={{ fontSize: expert ? 16 : 20 }}>{n.id} «{n.title}»</h2>
        </div>
        <div className="chip-row">
          <span className="badge badge--neutral">{n.version}</span>
          <span className="badge badge--pilot">{n.state}</span>
        </div>
      </div>

      <p style={{ fontSize: 14.5, lineHeight: 1.6, color: 'var(--ink-2)', maxWidth: '78ch' }}>
        {expert ? n.purpose : n.plain}
      </p>

      <div className="stack" style={{ gap: 9 }}>
        {n.scope.map((s) => (
          <div key={s.label} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
            <span style={{ color: s.on ? 'var(--teal-ink)' : 'var(--muted)', flexShrink: 0, marginTop: 2, display: 'flex' }}>
              {s.on ? <IconCheck size={16} /> : <IconWarn size={15} />}
            </span>
            <span style={{ fontSize: 14, lineHeight: 1.5, color: s.on ? 'var(--ink)' : 'var(--muted)' }}>
              {s.label}
            </span>
          </div>
        ))}
      </div>

      {expert && (
        <>
          <div className="table-scroll">
            <table className="data-table data-table--cards">
              <thead>
                <tr>
                  <th scope="col">Element</th>
                  <th scope="col">Inhalt</th>
                  <th scope="col">Pflicht</th>
                </tr>
              </thead>
              <tbody>
                {n.elements.map((e) => (
                  <tr key={e.k}>
                    <td className="cell-head"><span className="mono">{e.k}</span></td>
                    <td data-label="Inhalt">{e.v}</td>
                    <td data-label="Pflicht" style={{ color: 'var(--ink-2)' }}>{e.req ? 'zwingend' : 'optional'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="meta" style={{ fontSize: 12 }}>{n.elementsNote}</p>

          {n.dropdowns?.length > 0 && (
            <NormDropdowns list={n.dropdowns} note={n.dropdownsNote} />
          )}

          <div className="stack" style={{ gap: 8, paddingTop: 12, borderTop: '1px solid var(--border)' }}>
            <span className="eyebrow">Grundsätze für den Datenaustausch</span>
            {n.principles.map((p) => {
              /* Eine Zeichenkette bleibt zwingend, ein Objekt bringt sein eigenes Etikett mit. */
              const text = typeof p === 'string' ? p : p.text;
              const badge = typeof p === 'string' ? 'ZWINGEND' : p.badge || 'ZWINGEND';
              return (
                <div key={text} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                  <span className="badge badge--neutral" style={{ flexShrink: 0 }}>{badge}</span>
                  <span style={{ fontSize: 13.5, lineHeight: 1.5, color: 'var(--ink-2)' }}>{text}</span>
                </div>
              );
            })}
          </div>
        </>
      )}

      <div className="stack" style={{ gap: 8, paddingTop: 12, borderTop: '1px solid var(--border)' }}>
        <span className="eyebrow">Baut auf bestehenden Datenstandards auf</span>
        <div className="chip-row">
          {n.baseStandards.map((b) => (
            <span key={b.id} className="chip" style={{ fontSize: 12.5 }}>
              <span className="mono" style={{ fontSize: 11.5 }}>{b.id}</span> · {b.v}
            </span>
          ))}
        </div>
      </div>

      {expert && (
        <div className="stack" style={{ gap: 6 }}>
          <span className="eyebrow">Erarbeitet von</span>
          <span className="meta" style={{ fontSize: 12.5, lineHeight: 1.6 }}>
            {n.group}, mit {n.contributors.join(', ')}.
          </span>
        </div>
      )}

      <Link to="/standardisierung" style={{ fontSize: 14, fontWeight: 500 }}>
        Wie ein Schema im Ambitionsniveau 2 zum Standard wird →
      </Link>
    </section>
  );
}

function EduIdSection({ c }) {
  return (
    <section className="card">
      <div className="stack" style={{ gap: 6 }}>
        <h2 style={{ fontSize: 20 }}>So kommen Studierende zur Studicard</h2>
        <p className="meta">{c.eduid.intro}</p>
      </div>

      <a className="eduid-btn" href="https://eduid.ch" target="_blank" rel="noreferrer">
        <span>Login mit</span>
        <img src={logo.eduid} alt="Switch edu-ID" />
      </a>

      <div className="steps">
        {c.eduid.steps.map((s, i) => (
          <div key={s.title} className="stack" style={{ gap: 7 }}>
            <span className="step__num">{i + 1}</span>
            <span style={{ fontSize: 14, fontWeight: 500 }}>{s.title}</span>
            <span className="meta">{s.text}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

/** Vorbereitete Anmeldung als Prüfstelle, öffnet das Mailprogramm. */
export function verifierMailto(credentialName, isStudicard) {
  const subject = isStudicard
    ? 'Anmeldung als Verifier für StudiCard'
    : `Anmeldung als Verifier für ${credentialName}`;
  const body = [
    'Guten Tag',
    '',
    `wir möchten uns als Prüfstelle (Verifier) für den Nachweis «${credentialName}» registrieren.`,
    '',
    'Organisation:',
    'Ansprechperson:',
    'E-Mail / Telefon:',
    'Einsatzzweck (z. B. Studierendenrabatt, Kontoeröffnung, Zutritt):',
    'Erwartete Prüfungen pro Jahr:',
    'Gewünschter Start:',
    '',
    'Freundliche Grüsse',
  ].join('\n');
  return `mailto:heidi@ubique.ch?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function VerifierGapCallout({ c }) {
  return (
    <section
      className="card card--warn"
      style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 32, flexWrap: 'wrap' }}
    >
      <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start', minWidth: 0 }}>
        <span style={{ color: 'var(--amber-ink)', flexShrink: 0, marginTop: 2 }}><IconWarn size={26} /></span>
        <div className="stack" style={{ gap: 8 }}>
          <span style={{ fontSize: 19, fontWeight: 600 }}>Ausgestellt wird er, geprüft noch kaum</span>
          <span style={{ fontSize: 14.5, lineHeight: 1.55, color: '#6b4a08' }}>
            {c.gap?.callout
              || `Die ${c.name} sucht Prüfstellen. Überall dort, wo heute eine Plastikkarte am Schalter gezeigt wird, könnte sie digital akzeptiert werden:`}
          </span>
          <div className="chip-row" style={{ marginTop: 4 }}>
            {(c.verifierTargets || []).map((t) => (
              <span key={t} className="chip" style={{ background: '#fff', fontSize: 13.5 }}>{t}</span>
            ))}
          </div>
        </div>
      </div>
      <div className="stack" style={{ gap: 9, flexShrink: 0 }}>
        <a className="btn" href={verifierMailto(c.name, c.id === 'studicard')}>
          Als Prüfstelle melden
        </a>
        <Link to="/gap-board" className="btn btn--ghost" style={{ borderColor: '#c2a26a', color: '#6b4a08' }}>
          Alle Lücken
        </Link>
      </div>
    </section>
  );
}

function IssuerRegions({ regions }) {
  if (!regions?.length) return null;
  return regions.map((r) => (
    <div
      key={r.name}
      style={{ padding: '14px 16px', borderRadius: 18, background: 'var(--ice)', display: 'flex', flexDirection: 'column', gap: 9 }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <span style={{ color: 'var(--teal-ink)', display: 'flex', flexShrink: 0 }}><IconBuilding size={18} /></span>
        <span style={{ flexGrow: 1, fontSize: 13.5, fontWeight: 600 }}>{r.name}</span>
        <span className="badge badge--live">{r.municipalities.length} Gemeinden</span>
      </div>
      <span className="meta" style={{ fontSize: 12.5 }}>{r.note}</span>
      <div className="chip-row" style={{ gap: 6 }}>
        {r.municipalities.map((m) => (
          <span key={m} className="chip" style={{ background: '#fff', fontSize: 12, padding: '5px 11px' }}>
            {m}
          </span>
        ))}
      </div>
    </div>
  ));
}

function WalletPreview({ c }) {
  const isStudi = c.id === 'studicard';
  return (
    <section className="card card--dark">
      <span className="eyebrow eyebrow--light">In der Wallet</span>
      <div
        style={{
          borderRadius: 20, padding: '18px 20px', display: 'flex', flexDirection: 'column', gap: isStudi ? 30 : 12,
          background: isStudi ? 'var(--studi)' : '#fff',
          color: isStudi ? '#fff' : 'var(--ink)',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 }}>
          <div className="stack" style={{ gap: 3 }}>
            <span style={{ fontSize: 15, fontWeight: isStudi ? 500 : 600 }}>
              {isStudi ? 'Studierendenbescheinigung' : c.name}
            </span>
            <span style={{ fontSize: 12.5, color: isStudi ? '#c6c6c6' : 'var(--muted)' }}>
              {isStudi ? 'Martina Muster' : (c.walletPreview?.holder || 'Martina Meyer')}
            </span>
          </div>
          {isStudi ? (
            <span className="eth-mark" style={{ fontSize: 12 }}>ETH</span>
          ) : (
            <img src={logo.viandar} alt="" style={{ width: 20, height: 23, objectFit: 'contain' }} />
          )}
        </div>
        <span style={{ fontSize: 11.5, color: isStudi ? '#c6c6c6' : 'var(--muted)' }}>
          {isStudi
            ? 'gültig bis 31.01.2027'
            : (c.walletPreview?.foot || 'Gemeinde Weinfelden · gültig bis 04.12.2026')}
        </span>
      </div>
    </section>
  );
}

function Simple({ c }) {
  const pron = c.id === 'studicard' ? 'sie' : 'ihn';
  return (
    <>
      <div className="split">
        <div className="stack">
          <section className="card">
            <div className="chip-row">
              <StatusBadge status={c.status} plain />
              {c.gap && <StatusBadge status="open" label="Prüfstellen gesucht" />}
            </div>
            <h1 style={{ fontSize: 'clamp(28px, 4vw, 40px)', lineHeight: 1.14 }}>{c.name}</h1>
            <p className="lede">{c.plain || c.summary}</p>
          </section>

          {c.eduid && <EduIdSection c={c} />}

          {c.attributes && (
            <section className="card">
              <h2 style={{ fontSize: 20 }}>Was steht drin</h2>
              <div className="chip-row">
                {c.attributes.map((a) => (
                  <span key={a.key} className="chip">{a.label}</span>
                ))}
              </div>
              {c.privacyNote && (
                <div className="row-item" style={{ background: 'var(--ice-2)', alignItems: 'flex-start' }}>
                  <span style={{ color: 'var(--teal-ink)', flexShrink: 0, marginTop: 1 }}><IconLock size={18} /></span>
                  <span style={{ fontSize: 14, lineHeight: 1.55, color: 'var(--ink-2)' }}>{c.privacyNote}</span>
                </div>
              )}
            </section>
          )}

          {c.uses && (
            <section className="card">
              <h2 style={{ fontSize: 20 }}>Wofür Sie {pron} brauchen</h2>
              <div className="grid grid-2" style={{ gap: '14px 24px' }}>
                {c.uses.map((u) => (
                  <div key={u} style={{ display: 'flex', gap: 11, alignItems: 'flex-start' }}>
                    <span style={{ color: 'var(--teal-ink)', flexShrink: 0, marginTop: 2 }}><IconCheck size={17} /></span>
                    <span style={{ fontSize: 14.5, lineHeight: 1.5 }}>{u}</span>
                  </div>
                ))}
              </div>
              {c.useCases?.[0]?.to && (
                <Link to={c.useCases[0].to} style={{ fontSize: 14.5, fontWeight: 500 }}>
                  Anwendungsfall «{c.useCases[0].title}» ansehen →
                </Link>
              )}
            </section>
          )}
        </div>

        <div className="stack">
          <WalletPreview c={c} />

          <section className="card">
            <h2 style={{ fontSize: 17 }}>Wer stellt {pron} aus</h2>
            <IssuerRegions regions={c.issuerRegions} />
            <div className="stack" style={{ gap: 11 }}>
              {(c.issuers || []).map((i) => (
                <div key={i.name} style={{ display: 'flex', alignItems: 'center', gap: 11 }}>
                  <span style={{ color: 'var(--teal-ink)', flexShrink: 0 }}>
                    {c.id === 'studicard' ? <IconCap size={18} /> : <IconBuilding size={18} />}
                  </span>
                  <span style={{ flexGrow: 1, fontSize: 13.5 }}>{i.name}</span>
                  <span
                    style={{ width: 7, height: 7, borderRadius: '50%', background: STATUS[i.state]?.dot || 'var(--teal)' }}
                    aria-label={i.state}
                  />
                </div>
              ))}
              {!c.issuers?.length && c.issuersEmpty && (
                <p className="meta" style={{ color: 'var(--amber-ink)' }}>{c.issuersEmpty}</p>
              )}
              {c.issuersNote && <span className="meta">{c.issuersNote}</span>}
            </div>
            <DemoLinks c={c} />
          </section>

          {c.universities && (
            <section className="card">
              <h2 style={{ fontSize: 17 }}>Hochschulen an Bord</h2>
              <div className="chip-row">
                {c.universities.map((u) => (
                  <span key={u.short} className="chip" style={{ fontWeight: 500, fontSize: 13.5 }}>{u.short}</span>
                ))}
              </div>
              <p className="meta">
                Alle Schweizer Hochschulen können teilnehmen. Die Karte lässt sich an das Branding der
                Hochschule anpassen. Farbe und Icon.
              </p>
            </section>
          )}

          {c.al === 'AL2' && <Al2Note text={c.alNote} />}

          <section className="card card--sm">
            <span style={{ fontSize: 14.5, fontWeight: 600 }}>Sie sind Technischer Integrator?</span>
            <span className="meta">
              Der Expert Mode oben rechts zeigt Schema, Attribute, Vertrauensregister und Lebenszyklus.
            </span>
          </section>

        </div>
      </div>

      {/* Jede Vertiefung steht neben ihrer eigenen Nachschlagebox, beide
          auf gleicher Höhe beginnend. In der gemeinsamen rechten Spalte
          hätten die Boxen diese länger gemacht als die Hauptspalte. */}
      {c.id === 'e-id' && (
        <div className="split">
          <AhvFocus />
          <AhvLawBox />
        </div>
      )}
      {c.id === 'e-id' && (
        <div className="split">
          <AlterFocus />
          <AlterLawBox />
        </div>
      )}
      {c.id === 'e-id' && <AlterGap />}

      {c.id === 'bildungsnachweis-non-formal' && (
        <div className="split">
          <VerifierFocus />
          <VerifierLawBox />
        </div>
      )}
      {c.id === 'bildungsnachweis-non-formal' && <VerifierZkp />}

      {c.gap?.type === 'verifier' && <VerifierGapCallout c={c} />}
    </>
  );
}

/* Wo ein Attribut standardisiert ist und wer dafür einsteht. Oben die
   Quelle, verlinkt: ein Konzept in I14Y, ein eCH-Standard oder ein Gesetz.
   Darunter die verantwortliche Stelle mit dem Status, dann die Standards,
   auf die sich die Quelle stützt. Die Daten stehen in data/standards.js. */
function StdCell({ s }) {
  if (!s) return <td className="col-std" data-label="Standard" />;
  const ext = { target: '_blank', rel: 'noreferrer' };
  const name = stdName(s);
  const isNone = !s.concept && !s.source;
  return (
    <td className="col-std" data-label="Standard und Verantwortung">
      {s.url && !s.hidden ? (
        <a className={`std-concept${s.concept ? '' : ' std-concept--src'}`} href={s.url} {...ext}>{name}</a>
      ) : (
        <span className={`std-concept${isNone ? ' std-concept--none' : ''}${!s.concept && !isNone ? ' std-concept--src' : ''}`}>{name}</span>
      )}
      <span className="std-owner">
        {s.owner ? (
          <>
            <strong title={s.ownerLong}>{s.owner}</strong>
            {s.ownerLong && <span className="std-owner__long"> {s.ownerLong}</span>}
            {s.status && <span className={`std-status${s.warn ? ' std-status--warn' : ''}`}>{s.status}</span>}
          </>
        ) : (
          <span className="std-open">{s.hidden ? 'Verantwortung nicht einsehbar' : 'Verantwortung offen'}</span>
        )}
      </span>
      {s.refs && s.refs.length > 0 && (
        <span className="std-refs">
          {s.refs.map((r, i) => (
            <span key={r.label}>
              {i > 0 && ' · '}
              {r.url ? <a href={r.url} {...ext}>{r.label}</a> : r.label}
            </span>
          ))}
        </span>
      )}
      {s.note && <span className={`std-note${s.warn ? ' std-note--warn' : ''}`}>{s.note}</span>}
    </td>
  );
}

function Expert({ c }) {
  /* Jeder Nachweis führt je Attribut seine Grundlage mit, auf dem Niveau, das
     die Quelle hergibt: bei der e-ID der Artikel des BGEID, bei der
     Wohnsitzbestätigung der eCH-Standard, beim Bildungsnachweis das Merkmal
     aus der I14Y-Struktur, beim Mitarbeitendenausweis die Selbstdeklaration.
     Die Spalte erscheint, sobald mindestens ein Attribut eine Grundlage hat. */
  const hasArt = (c.attributes || []).some((a) => a.art);
  const hasStd = (c.attributes || []).some((a) => getStd(c.id, a.key));
  return (
    <>
      <section style={{ display: 'flex', justifyContent: 'space-between', gap: 40, alignItems: 'flex-start', flexWrap: 'wrap' }}>
        <div className="stack" style={{ gap: 11, maxWidth: 810 }}>
          <span className="mono" style={{ fontSize: 12 }}>
            {c.schema}{c.format ? ` · ${c.format}` : ''}
          </span>
          <h1 style={{ fontSize: 34, lineHeight: 1.12 }}>{c.name}</h1>
          <p className="meta" style={{ fontSize: 14.5, lineHeight: 1.6 }}>{c.description || c.plain || c.summary}</p>
          <div className="chip-row" style={{ marginTop: 3 }}>
            <span className={`badge ${STATUS[c.status].badge}`}>{c.statusLabel}</span>
            <span className="badge badge--pilot">Ambitionsniveau {c.al?.replace('AL', '')}</span>
            <span className="badge badge--neutral">{c.sector}</span>
            {c.id === 'studicard' && <span className="badge badge--open">0 Verifier registriert</span>}
          </div>
        </div>
        <div className="stack" style={{ gap: 9, width: 236, flexShrink: 0 }}>
          <button type="button" className="btn">Als Verifier registrieren</button>
          <button type="button" className="btn btn--ghost">Als Aussteller anmelden</button>
          <DemoLinks c={c} compact />
        </div>
      </section>

      {/* Die Attributtabelle steht über die ganze Breite. In der linken
          Spalte des Rasters brachen die sechs Spalten mitten im Wort. */}
      {c.attributes && (
        <section className="card">
          <h2 style={{ fontSize: 16 }}>Attribute und selektive Offenlegung</h2>
          <div className="table-scroll">
            <table className="data-table data-table--cards">
              <thead>
                <tr>
                  <th scope="col">Attribut</th>
                  <th scope="col">Bezeichnung</th>
                  <th scope="col">Typ</th>
                  <th scope="col">Pflicht</th>
                  {hasArt && <th scope="col">Grundlage</th>}
                  {hasStd && <th scope="col">Standard und Verantwortung</th>}
                  <th scope="col">Einzeln vorweisbar</th>
                </tr>
              </thead>
              <tbody>
                {c.attributes.map((a) => (
                  <tr key={a.key}>
                    <td className="cell-head">
                      <span className="mono">{a.key}</span>
                      {a.catalog && (
                        <>
                          {' '}
                          <span
                            className="attr-catalog"
                            title="Stammt aus einem offiziellen Katalog, nicht hier erfunden"
                          >
                            Katalog
                          </span>
                        </>
                      )}
                      {a.zas && (
                        <>
                          {' '}
                          <a
                            href="https://www.zas.admin.ch/de/ahv-nummer-identifikator"
                            target="_blank"
                            rel="noreferrer"
                            style={{ fontSize: 11, fontWeight: 500 }}
                          >
                            ZAS →
                          </a>
                        </>
                      )}
                    </td>
                    <td data-label="Bezeichnung">{a.label}</td>
                    <td data-label="Typ" className="nowrap" style={{ color: 'var(--ink-2)' }}>{a.type}</td>
                    <td data-label="Pflicht" className="nowrap" style={{ color: a.required ? 'var(--ink-2)' : 'var(--muted)' }}>{a.required ? 'ja' : 'nein'}</td>
                    {hasArt && (
                      <td data-label="Grundlage" className="col-grundlage" style={{ color: 'var(--muted)', fontSize: 12 }}>
                        {a.art}
                        {a.sveb && <span className="attr-sveb">SVEB: {a.sveb}</span>}
                        {a.diff && <span className="attr-diff">Abweichung: {a.diff}</span>}
                      </td>
                    )}
                    {hasStd && <StdCell s={getStd(c.id, a.key)} />}
                    <td data-label="Einzeln vorweisbar" className="nowrap" style={{ color: a.sd ? 'var(--green-ink)' : 'var(--muted)' }}>{a.sd ? 'ja' : 'nein'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {hasStd && <p className="meta" style={{ fontSize: 12 }}>{STD_NOTE}</p>}
          {c.privacyNote && <p className="meta" style={{ fontSize: 12 }}>{c.privacyNote}</p>}
        </section>
      )}

      {c.rcNotes && (
        <section className="card" style={{ gap: 10, borderLeft: '4px solid var(--amber)' }}>
          <h2 style={{ fontSize: 16 }}>Offene Punkte im Entwurf</h2>
          <p className="meta" style={{ fontSize: 13.5 }}>Beim Umsetzen des Entwurfs in diesen Release Candidate aufgefallen. Zur Klärung mit der Fachgruppe.</p>
          <ul style={{ margin: 0, paddingLeft: 20, display: 'flex', flexDirection: 'column', gap: 6, fontSize: 14, lineHeight: 1.55 }}>
            {c.rcNotes.map((n) => <li key={n}>{n}</li>)}
          </ul>
          {c.rcIsvc && (
            <div className="row-item" style={{ background: 'var(--ice-2)', alignItems: 'flex-start', flexWrap: 'wrap', gap: 10 }}>
              <span style={{ fontSize: 14, lineHeight: 1.55, flex: '1 1 320px' }}>{c.rcIsvc}</span>
              <Link to="/standardisierung?abschnitt=isvc" style={{ fontSize: 14, fontWeight: 500 }}>Empfehlungen an die AGr iSVC →</Link>
            </div>
          )}
        </section>
      )}

      <div className="split">
        <div className="stack">
          {c.refs && (
            <section className="card">
              <h2 style={{ fontSize: 16 }}>Schema, Format und Referenzen</h2>
              <div className="grid grid-3" style={{ gap: '17px 24px' }}>
                {c.refs.map((r) => (
                  <KeyValue key={r.k} k={r.k} v={r.v} />
                ))}
              </div>
              <div className="chip-row">
                <a className="chip" href={c.i14yUrl || 'https://www.i14y.admin.ch'} target="_blank" rel="noreferrer" style={{ fontSize: 12.5, fontWeight: 500 }}>
                  Schema in I14Y öffnen
                </a>
                <a className="chip" href="https://swiyu-admin-ch.github.io" target="_blank" rel="noreferrer" style={{ fontSize: 12.5, fontWeight: 500 }}>
                  swiyu Base &amp; Trust Registry
                </a>
                {(c.extraLinks || []).map((l) => (
                  <a
                    key={l.url}
                    className="chip"
                    href={l.url}
                    target="_blank"
                    rel="noreferrer"
                    style={{ fontSize: 12.5, fontWeight: 500 }}
                  >
                    {l.label}
                  </a>
                ))}
              </div>
            </section>
          )}

          {c.norm && <NormSection n={c.norm} expert />}

          {c.useCases && (
            <section className="card">
              <h2 style={{ fontSize: 16 }}>Wiederverwendung. Anwendungsfälle mit diesem Nachweis</h2>
              {c.useCases.map((u) => {
                const inner = (
                  <>
                    <span className="stack" style={{ gap: 3, flexGrow: 1 }}>
                      <span style={{ fontSize: 13.5, fontWeight: 600 }}>{u.title}</span>
                      <span className="meta" style={{ fontSize: 11.5 }}>{u.meta}</span>
                    </span>
                    <span className={`badge ${u.tone}`}>{u.state}</span>
                  </>
                );
                return u.to ? (
                  <Link key={u.title} to={u.to} className="row-item row-item--accent">{inner}</Link>
                ) : (
                  <div key={u.title} className="row-item">{inner}</div>
                );
              })}
            </section>
          )}
        </div>

        <div className="stack">
          <section className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
              <h2 style={{ fontSize: 15 }}>Aussteller</h2>
              <span className="meta">{c.issuerCount}</span>
            </div>
            <IssuerRegions regions={c.issuerRegions} />
            <div className="stack" style={{ gap: 11 }}>
              {(c.issuers || []).map((i) => (
                <div key={i.name} style={{ display: 'flex', alignItems: 'center', gap: 11 }}>
                  <span style={{ color: 'var(--teal-ink)', flexShrink: 0 }}><IconBuilding size={18} /></span>
                  <span style={{ flexGrow: 1, fontSize: 12.5 }}>{i.name}</span>
                  <span style={{ width: 7, height: 7, borderRadius: '50%', background: STATUS[i.state]?.dot }} />
                </div>
              ))}
              {!c.issuers?.length && c.issuersEmpty && (
                <p className="meta" style={{ color: 'var(--amber-ink)' }}>{c.issuersEmpty}</p>
              )}
              {c.issuersNote && <span className="meta">{c.issuersNote}</span>}
            </div>
          </section>

          <section className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
              <h2 style={{ fontSize: 15 }}>Deklarierte Nachfrage</h2>
              <span className="meta">Verifier</span>
            </div>
            {c.verifiers?.length ? (
              <div className="stack" style={{ gap: 10 }}>
                {c.verifiers.map((v) => (
                  <div key={v.name} style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ fontSize: 12.5 }}>{v.name}</span>
                    <span style={{ fontSize: 11.5, color: 'var(--teal-ink)' }}>{v.count}</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="meta" style={{ color: 'var(--amber-ink)' }}>{c.verifiersEmpty}</p>
            )}
            {c.demand && (
            <div style={{ paddingTop: 12, borderTop: '1px solid var(--border)' }} className="stack">
              <span style={{ fontSize: 21, fontWeight: 600, letterSpacing: '-0.4px' }}>{c.demand}</span>
              <span className="stat__label">Geschätzte Abfragen pro Jahr</span>
            </div>
            )}
          </section>

          {c.al === 'AL2' && <Al2Note compact text={c.alNote} />}

          {c.governance && (
            <section className="card">
              <h2 style={{ fontSize: 15 }}>Governance und Vertrauen</h2>
              {c.governance.map((g) => (
                <KeyValue key={g.k} k={g.k} v={g.v} />
              ))}
            </section>
          )}

          {c.lifecycle && (
            <section className="card">
              <h2 style={{ fontSize: 15 }}>Lebenszyklus</h2>
              <div className="stack" style={{ gap: 12 }}>
                {c.lifecycle.map((l) => (
                  <div key={l.label} style={{ display: 'flex', alignItems: 'center', gap: 11 }}>
                    <span
                      style={{ width: 9, height: 9, borderRadius: '50%', background: l.done ? 'var(--green)' : '#e0e0e0' }}
                    />
                    <span
                      style={{
                        flexGrow: 1, fontSize: 12.5,
                        color: l.done ? 'var(--ink-2)' : 'var(--muted)',
                        fontWeight: l.current ? 500 : 400,
                      }}
                    >
                      {l.label}
                    </span>
                    <span className="meta" style={{ fontSize: 11 }}>{l.date}</span>
                  </div>
                ))}
              </div>
            </section>
          )}

        </div>
      </div>

      {c.id === 'betreibungsauszug' && <DataMapping mapping={BRA_MAPPING} />}

      {/* Jede Vertiefung steht neben ihrer eigenen Nachschlagebox, beide
          auf gleicher Höhe beginnend. In der gemeinsamen rechten Spalte
          hätten die Boxen diese länger gemacht als die Hauptspalte. */}
      {c.id === 'e-id' && (
        <div className="split">
          <AhvFocus />
          <AhvLawBox />
        </div>
      )}
      {c.id === 'e-id' && (
        <div className="split">
          <AlterFocus />
          <AlterLawBox />
        </div>
      )}
      {c.id === 'e-id' && <AlterGap />}

      {c.id === 'bildungsnachweis-non-formal' && (
        <div className="split">
          <VerifierFocus />
          <VerifierLawBox />
        </div>
      )}
      {c.id === 'bildungsnachweis-non-formal' && <VerifierZkp />}

      {c.id === 'beta-id' && <LegalGap />}

      {c.gap?.type === 'verifier' && <VerifierGapCallout c={c} />}
    </>
  );
}

function Stub({ c }) {
  return (
    <div className="split">
      <section className="card">
        <StatusBadge status={c.status} label={c.statusLabel} />
        <h1 style={{ fontSize: 34 }}>{c.name}</h1>
        <p className="lede">{c.summary}</p>
        {c.plain && <p style={{ fontSize: 15.5, lineHeight: 1.65 }}>{c.plain}</p>}
        {c.description && (
          <p className="meta" style={{ fontSize: 14.5, lineHeight: 1.6 }}>{c.description}</p>
        )}
        <p className="meta">
          Für diesen Eintrag liegen im Prototyp nur die Katalog-Stammdaten vor. Attribute, Governance
          und Lebenszyklus sind noch nicht erfasst.
        </p>
      </section>
      <section className="card">
        <h2 style={{ fontSize: 17 }}>Stammdaten</h2>
        <KeyValue k="Schema" v={<span className="mono">{c.schema}</span>} />
        <KeyValue k="Aussteller" v={c.issuer} />
        <KeyValue k="Sektor" v={c.sector} />
        <KeyValue k="Ambitionsniveau" v={c.al} />
        <KeyValue k="Wiederverwendung" v={c.reuse} />
        {c.portal && (
          <KeyValue
            k="Bezugsstelle"
            v={
              <>
                <a href={c.portal.url} target="_blank" rel="noreferrer">{c.portal.name}</a>
                {c.portal.note ? `, ${c.portal.note}` : null}
              </>
            }
          />
        )}
        <Link to="/nachweise" className="btn btn--ghost" style={{ marginTop: 6 }}>
          <IconCard size={18} /> Zurück zum Katalog
        </Link>
      </section>
    </div>
  );
}

export default function NachweisDetail() {
  const { id } = useParams();
  const { expert } = useViewMode();
  const c = getCredential(id);

  if (!c) return <Navigate to="/nachweise" replace />;

  return (
    <>
      {/* Brotkrumen und Exportknopf teilen sich eine Zeile, damit der Knopf
          auf beiden Ansichten an derselben Stelle steht. */}
      <div className="detail__top">
        <Breadcrumb
          items={[
            { label: 'Nachweise', to: '/nachweise' },
            { label: c.sector },
            { label: c.name },
          ]}
        />
        <FactsheetButton compact />
      </div>
      {!c.attributes ? <Stub c={c} /> : expert ? <Expert c={c} /> : <Simple c={c} />}
      {/* Nur für den Druck. Am Bildschirm ausgeblendet. */}
      <Factsheet c={c} />
    </>
  );
}
