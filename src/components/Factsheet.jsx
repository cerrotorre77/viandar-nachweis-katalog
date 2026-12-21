import { STATUS } from '../data/catalog.js';
import { AHV, LEGAL_GAP } from '../data/eidAhv.js';
import { ALTER, ALTER_GAP } from '../data/eidAlter.js';
import { VERIFIER, ZKP } from '../data/bildungVerifier.js';
import { BRA_MAPPING } from '../data/braProcess.js';
import { getStd, STD_NOTE, stdName } from '../data/standards';

/**
 * Factsheet zu einem Nachweis, als Druckausgabe.
 *
 * Der Katalog ist eine statische Seite ohne Serverteil, ein Ausdruck über den
 * Browser ist darum der einzige Weg zu einer Datei, der ohne neue
 * Abhängigkeit auskommt. Das trifft sich gut: jeder Browser schreibt aus dem
 * Druckdialog heraus ein PDF, und die Seitenränder stimmen dann auch.
 *
 * Gedruckt wird nicht die Katalogseite, sondern dieser eigene Block. Er ist
 * am Bildschirm ausgeblendet und übernimmt im Druck die ganze Seite, die
 * Regeln dazu stehen am Ende von styles.css. Zwei Vorteile: das Factsheet
 * lässt sich für Papier eigenständig setzen, und wer auf der Nachweisseite
 * Strg und P drückt, bekommt ebenfalls das Factsheet statt einer zerrissenen
 * Bildschirmansicht.
 *
 * Das Blatt enthält alles, was die Seite zeigt, auch die Vertiefungen. Bei
 * der e-ID also die AHV-Nummer und die Altersprüfung samt ihren
 * Nachschlageboxen, beim Entwurf die Prüfstellen und die Frage nach dem
 * Beweisverfahren, bei der Beta-ID den Abgleich mit dem I14Y-Eintrag und beim
 * Betreibungsauszug die Feldabbildung der Arbeitsgruppe. Wer das Blatt in der
 * Hand hält, soll nichts auf der Webseite nachschauen müssen.
 */

/* ----------------------------- Bausteine ----------------------------- */

function Rows({ title, rows, wide = false }) {
  if (!rows?.length) return null;
  return (
    <section className="fs__block">
      {title && <h2>{title}</h2>}
      <dl className={`fs__dl${wide ? ' fs__dl--wide' : ''}`}>
        {rows.map((r) => (
          <div key={r.k} className="fs__dl-row">
            <dt>{r.k}</dt>
            <dd>{r.v}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function Liste({ title, items, mark }) {
  if (!items?.length) return null;
  return (
    <section className="fs__block">
      {title && <h2>{title}</h2>}
      <ul className="fs__list">
        {items.map((i) => (
          <li key={typeof i === 'string' ? i : i.key}>
            {mark ? `${mark} ` : ''}
            {typeof i === 'string' ? i : i.text}
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Die Nachschlagebox einer Vertiefung, mit allen Stellen und Erlassen. */
function LawList({ where }) {
  if (!where?.groups?.length) return null;
  return (
    <section className="fs__block">
      <h3 className="fs__sub">{where.title}</h3>
      {where.groups.map((g) => (
        <div key={g.label} className="fs__laws">
          <span className="fs__laws-label">{g.label}</span>
          <ul className="fs__list fs__list--links">
            {g.items.map((i) => (
              <li key={i.url}>
                <strong>{i.k}</strong> {i.v}
                <span className="fs__url">{i.url}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}

/**
 * Eine Vertiefung: Einstieg, Fakten, Rechtsgrundlagen, Karten je Sektor und
 * ein Schlusssatz. Alle vier Vertiefungen im Katalog sind gleich aufgebaut.
 */
function DeepBlock({ data, factsLabel, legalLabel, sectorsLabel }) {
  return (
    <section className="fs__block fs__deep">
      <h2>{data.eyebrow}</h2>
      <h3 className="fs__deep-title">{data.title}</h3>
      <p className="fs__lead fs__lead--small">{data.lead}</p>

      <div className="fs__cols">
        <div>
          <h3 className="fs__sub">{factsLabel}</h3>
          <dl className="fs__dl fs__dl--one">
            {data.facts.map((f) => (
              <div key={f.k} className="fs__dl-row"><dt>{f.k}</dt><dd>{f.v}</dd></div>
            ))}
          </dl>
        </div>
        <div>
          <h3 className="fs__sub">{legalLabel}</h3>
          <dl className="fs__dl fs__dl--one">
            {data.legal.map((l) => (
              <div key={l.k} className="fs__dl-row"><dt>{l.k}</dt><dd>{l.v}</dd></div>
            ))}
          </dl>
        </div>
      </div>

      <h3 className="fs__sub">{sectorsLabel}</h3>
      <table className="fs__table">
        <thead>
          <tr>
            <th scope="col">Sektor</th>
            <th scope="col">Stelle</th>
            <th scope="col">Grundlage</th>
            <th scope="col">Bemerkung</th>
          </tr>
        </thead>
        <tbody>
          {data.sectors.map((s) => (
            <tr key={s.sector + s.company}>
              <td>{s.sector}</td>
              <td>{s.company}</td>
              <td>{s.basis}</td>
              <td>{s.note}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {data.closing && <p className="fs__note fs__note--boxed">{data.closing}</p>}
    </section>
  );
}

/** Eine Lücke, deren Zeilen aus Schlüssel und Wert bestehen. */
function KvGap({ data }) {
  return (
    <section className="fs__block">
      <h2>{data.eyebrow}</h2>
      <h3 className="fs__deep-title">{data.title}</h3>
      <p className="fs__lead fs__lead--small">{data.lead}</p>
      <dl className="fs__dl">
        {data.rows.map((r) => (
          <div key={r.k} className="fs__dl-row"><dt>{r.k}</dt><dd>{r.v}</dd></div>
        ))}
      </dl>
      <h3 className="fs__sub">Was daraus folgt</h3>
      <ul className="fs__list">{data.findings.map((f) => <li key={f}>{f}</li>)}</ul>
      {data.closing && <p className="fs__note">{data.closing}</p>}
    </section>
  );
}

/** Eine Lücke, deren Zeilen zwei oder drei Spalten vergleichen. */
function ColGap({ data, headers, keys, findingsLabel = 'Was daraus folgt' }) {
  return (
    <section className="fs__block">
      <h2>{data.eyebrow}</h2>
      <h3 className="fs__deep-title">{data.title}</h3>
      <p className="fs__lead fs__lead--small">{data.lead}</p>
      <table className="fs__table">
        <thead>
          <tr>{headers.map((h) => <th key={h} scope="col">{h}</th>)}</tr>
        </thead>
        <tbody>
          {data.rows.map((r) => (
            <tr key={r[keys[0]]}>
              {keys.map((k) => <td key={k}>{r[k]}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
      <h3 className="fs__sub">{findingsLabel}</h3>
      <ul className="fs__list">{data.findings.map((f) => <li key={f}>{f}</li>)}</ul>
      {data.closing && <p className="fs__note fs__note--boxed">{data.closing}</p>}
    </section>
  );
}

/** Der inhaltliche Standard hinter dem Nachweis. */
function NormBlock({ norm }) {
  return (
    <section className="fs__block">
      <h2>Inhaltlicher Standard</h2>
      <h3 className="fs__deep-title">{norm.title}</h3>
      <p className="fs__schema">{norm.id}</p>
      <dl className="fs__dl">
        <div className="fs__dl-row"><dt>Version</dt><dd>{norm.version}</dd></div>
        <div className="fs__dl-row"><dt>Stand</dt><dd>{norm.state}</dd></div>
        <div className="fs__dl-row"><dt>Trägerschaft</dt><dd>{norm.group}</dd></div>
      </dl>
      {norm.purpose && <p className="fs__note">{norm.purpose}</p>}

      {norm.elements?.length > 0 && (
        <>
          <h3 className="fs__sub">Merkmale des Standards</h3>
          <table className="fs__table">
            <thead>
              <tr>
                <th scope="col">Merkmal</th>
                <th scope="col">Bedeutung</th>
                <th scope="col">Pflicht</th>
              </tr>
            </thead>
            <tbody>
              {norm.elements.map((e) => (
                <tr key={e.k}>
                  <td>{e.k}</td>
                  <td>{e.v}</td>
                  <td>{e.req ? 'ja' : 'nein'}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {norm.elementsNote && <p className="fs__note">{norm.elementsNote}</p>}
        </>
      )}

      {norm.dropdowns?.length > 0 && (
        <div className="fs__block">
          <h4 className="fs__sub">Wertelisten, Vorschlag</h4>
          <ul className="fs__list">
            {norm.dropdowns.map((d) => (
              <li key={d.key}>
                <b>{d.label}</b> ({d.key}, {d.req ? 'Pflicht' : 'fakultativ'}): {d.options.join(', ')}
              </li>
            ))}
          </ul>
        </div>
      )}

      {norm.scope?.length > 0 && (
        <>
          <h3 className="fs__sub">Geltungsbereich</h3>
          <ul className="fs__list">
            {norm.scope.map((s) => <li key={s.label}>{s.on ? '✓ ' : '✗ '}{s.label}</li>)}
          </ul>
        </>
      )}

      {norm.principles?.length > 0 && (
        <>
          <h3 className="fs__sub">Grundsätze</h3>
          <ul className="fs__list">
            {norm.principles.map((p) => {
              const text = typeof p === 'string' ? p : p.text;
              const badge = typeof p === 'string' ? null : p.badge;
              return <li key={text}>{badge ? `${badge}: ${text}` : text}</li>;
            })}
          </ul>
        </>
      )}

      {norm.baseStandards?.length > 0 && (
        <>
          <h3 className="fs__sub">Zugrunde liegende Standards</h3>
          <dl className="fs__dl">
            {norm.baseStandards.map((b) => (
              <div key={b.id} className="fs__dl-row"><dt>{b.id}</dt><dd>{b.v}</dd></div>
            ))}
          </dl>
        </>
      )}

      {norm.contributors?.length > 0 && (
        <>
          <h3 className="fs__sub">Beteiligte</h3>
          <ul className="fs__list">{norm.contributors.map((k) => <li key={k}>{k}</li>)}</ul>
        </>
      )}
    </section>
  );
}

/** Die Feldabbildung der Arbeitsgruppe, Quelle auf Attribut auf PDF-Feld. */
function MappingBlock({ m }) {
  return (
    <section className="fs__block">
      <h2>Feldabbildung</h2>
      <h3 className="fs__deep-title">{m.title}</h3>
      <table className="fs__table">
        <thead>
          <tr>
            <th scope="col">Nr.</th>
            <th scope="col">Herkunft</th>
            <th scope="col">Quellfeld</th>
            <th scope="col">Attribut</th>
            <th scope="col">Typ</th>
            <th scope="col">Kard.</th>
            <th scope="col">Feld im PDF</th>
            <th scope="col">Pflicht</th>
          </tr>
        </thead>
        <tbody>
          {m.rows.map((r) => (
            <tr key={r.n}>
              <td>{r.n}</td>
              <td>{r.origin}</td>
              <td>{r.field}</td>
              <td className="fs__mono">{r.attr}</td>
              <td>{r.type}</td>
              <td>{r.card}</td>
              <td>{r.pdfLabel}</td>
              <td>{r.required ? 'ja' : 'nein'}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {m.legend && <p className="fs__note">{m.legend}</p>}
      {m.hint && <p className="fs__note">{m.hint}</p>}
      {m.source && <p className="fs__note">Quelle: {m.source}</p>}
      {m.demoNote && <p className="fs__note">{m.demoNote}</p>}
    </section>
  );
}

/**
 * Die Vertiefungen je Nachweis. Dieselbe Zuordnung wie auf der Webseite,
 * damit das Blatt nichts auslässt, was die Seite zeigt.
 */
function Vertiefungen({ id }) {
  if (id === 'e-id') {
    return (
      <>
        <DeepBlock
          data={AHV}
          factsLabel="Nummer und Register"
          legalLabel="Was die Verwendung bindet"
          sectorsLabel="Je Sektor eine Stelle, die die Nummer verwenden darf"
        />
        <LawList where={AHV.where} />
        <DeepBlock
          data={ALTER}
          factsLabel="Vom Geburtsdatum zur Altersgrenze"
          legalLabel="Die Artikel, auf die es ankommt"
          sectorsLabel="Je Sektor die Grenze und ihre Grundlage"
        />
        <LawList where={ALTER.where} />
        <KvGap data={ALTER_GAP} />
      </>
    );
  }
  if (id === 'beta-id') {
    return (
      <ColGap
        data={LEGAL_GAP}
        headers={['Thema', 'BGEID und Verordnung', 'Eintrag in I14Y']}
        keys={['topic', 'law', 'i14y']}
        findingsLabel="Befunde aus dem Abgleich"
      />
    );
  }
  if (id === 'bildungsnachweis-non-formal') {
    return (
      <>
        <DeepBlock
          data={VERIFIER}
          factsLabel="Was heute geprüft wird und was nicht"
          legalLabel="Worauf sich eine Prüfung stützen kann"
          sectorsLabel="Je Prüfstelle die Grundlage und der Datenbedarf"
        />
        <LawList where={VERIFIER.where} />
        <ColGap
          data={ZKP}
          headers={['Anforderung', 'SD-JWT VC in swiyu, heute', 'Mit einem echten Beweisverfahren']}
          keys={['topic', 'today', 'zkp']}
        />
      </>
    );
  }
  if (id === 'betreibungsauszug') return <MappingBlock m={BRA_MAPPING} />;
  return null;
}

/* ------------------------------- Knopf -------------------------------- */

export function FactsheetButton({ compact = false }) {
  return (
    <button
      type="button"
      className={`btn btn--ghost factsheet__trigger${compact ? ' factsheet__trigger--compact' : ''}`}
      onClick={() => window.print()}
    >
      Factsheet exportieren
    </button>
  );
}

/* Die Spalte «Standard und Verantwortung» im Factsheet. Die Links bleiben
   im PDF anklickbar. */
function FsStd({ s }) {
  if (!s) return <td />;
  const name = stdName(s);
  return (
    <td className="fs__std">
      {s.url && !s.hidden ? <a href={s.url}>{name}</a> : <span>{name}</span>}
      <span className="fs__std-owner">
        {s.owner
          ? `${s.owner}${s.ownerLong ? `, ${s.ownerLong}` : ''}${s.status ? ` · ${s.status}` : ''}`
          : (s.hidden ? 'Verantwortung nicht einsehbar' : 'Verantwortung offen')}
      </span>
      {s.refs?.length > 0 && (
        <span className="fs__std-refs">
          {s.refs.map((r, i) => (
            <span key={r.label}>{i > 0 && ' · '}{r.url ? <a href={r.url}>{r.label}</a> : r.label}</span>
          ))}
        </span>
      )}
      {s.note && <span className={`fs__std-note${s.warn ? ' fs__std-note--warn' : ''}`}>{s.note}</span>}
    </td>
  );
}

/* ------------------------------- Das Blatt ----------------------------- */

export function Factsheet({ c }) {
  const hasArt = (c.attributes || []).some((a) => a.art);
  const hasStd = (c.attributes || []).some((a) => getStd(c.id, a.key));
  /* Stehen alle Aussteller im selben Zustand, steht er einmal über der Liste
     statt vierzehnmal darin. Erst ab drei Einträgen, sonst liest sich «alle
     geplant» bei einer einzigen Stelle schief. */
  const zustaende = new Set((c.issuers || []).map((i) => i.state));
  const einZustand = (c.issuers || []).length >= 3 && zustaende.size === 1
    ? [...zustaende][0]
    : null;

  const kern = [
    { k: 'Status', v: c.statusLabel || STATUS[c.status]?.label },
    { k: 'Sektor', v: c.sector },
    { k: 'Ambitionsniveau', v: c.al?.replace('AL', '') },
    { k: 'Ausstellende Stelle', v: c.issuer || c.issuerShort },
    { k: 'Anzahl Aussteller', v: c.issuerCount },
    { k: 'Prüfstellen', v: c.verifiers?.length ? `${c.verifiers.length} erfasst` : 'keine erfasst' },
    { k: 'Abfragen pro Jahr', v: c.demand },
    { k: 'Mehrfachnutzung', v: c.reuse },
  ].filter((r) => r.v);

  return (
    <article className="factsheet" aria-hidden="true">
      <header className="fs__head">
        <span className="fs__eyebrow">Ecosystem Discovery Catalog · Factsheet</span>
        <h1>{c.name}</h1>
        <p className="fs__schema">
          {c.schema}
          {c.format ? ` · ${c.format}` : ''}
        </p>
        {(c.description || c.plain || c.summary) && (
          <p className="fs__lead">{c.description || c.plain || c.summary}</p>
        )}
        {c.plain && c.description && c.plain !== c.description && (
          <p className="fs__lead fs__lead--small">{c.plain}</p>
        )}
      </header>

      <Rows title="Kernangaben" rows={kern} />

      {c.attributes?.length > 0 && (
        <section className="fs__block">
          <h2>Attribute und selektive Offenlegung</h2>
          <table className="fs__table">
            <thead>
              <tr>
                <th scope="col">Attribut</th>
                <th scope="col">Bezeichnung</th>
                <th scope="col">Typ</th>
                <th scope="col">Pflicht</th>
                {hasArt && <th scope="col">Grundlage</th>}
                {hasStd && <th scope="col">Standard und Verantwortung</th>}
                <th scope="col">Einzeln</th>
              </tr>
            </thead>
            <tbody>
              {c.attributes.map((a) => (
                <tr key={a.key}>
                  <td className="fs__mono">{a.key}</td>
                  <td>{a.label}</td>
                  <td>{a.type}</td>
                  <td>{a.required ? 'ja' : 'nein'}</td>
                  {hasArt && <td>{a.art}</td>}
                  {hasStd && <FsStd s={getStd(c.id, a.key)} />}
                  <td>{a.sd ? 'ja' : 'nein'}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {hasStd && <p className="fs__note">{STD_NOTE}</p>}
          {c.privacyNote && <p className="fs__note">{c.privacyNote}</p>}
        </section>
      )}

      <div className="fs__cols">
        {c.issuers?.length > 0 && (
          <section className="fs__block">
            <h2>
              Aussteller
              {einZustand && (
                <span className="fs__h2-add"> alle {STATUS[einZustand]?.label || einZustand}</span>
              )}
            </h2>
            <ul className="fs__list">
              {c.issuers.map((i) => (
                <li key={i.name}>
                  {i.name}
                  {!einZustand && i.state && (
                    <span className="fs__state"> · {STATUS[i.state]?.label || i.state}</span>
                  )}
                </li>
              ))}
            </ul>
            {c.issuersNote && <p className="fs__note">{c.issuersNote}</p>}
          </section>
        )}

        <section className="fs__block">
          <h2>Prüfstellen</h2>
          {c.verifiers?.length > 0 ? (
            <ul className="fs__list">
              {c.verifiers.map((v) => (
                <li key={v.name}>
                  {v.name}
                  {v.count && <span className="fs__state"> · {v.count}</span>}
                </li>
              ))}
            </ul>
          ) : (
            <p className="fs__note">{c.verifiersEmpty || 'Keine Prüfstelle erfasst.'}</p>
          )}
          {c.verifierTargets?.length > 0 && (
            <>
              <h3 className="fs__sub">Wer prüfen könnte</h3>
              <ul className="fs__list">{c.verifierTargets.map((t) => <li key={t}>{t}</li>)}</ul>
            </>
          )}
          {c.gap?.text && <p className="fs__note">{c.gap.text}</p>}
        </section>
      </div>

      <Rows title="Schema, Format und Referenzen" rows={c.refs} />
      <Rows title="Governance und Vertrauen" rows={c.governance} />

      {c.norm && <NormBlock norm={c.norm} />}

      <Liste title="Wofür er gebraucht wird" items={c.uses} />

      {c.lifecycle?.length > 0 && (
        <section className="fs__block">
          <h2>Stand der Einführung</h2>
          <ul className="fs__list">
            {c.lifecycle.map((l) => (
              <li key={l.label}>
                {l.done ? '✓ ' : '○ '}
                {l.label}
                <span className="fs__state"> · {l.date}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {c.useCases?.length > 0 && (
        <section className="fs__block">
          <h2>Anwendungsfälle</h2>
          <ul className="fs__list">
            {c.useCases.map((u) => (
              <li key={u.title}>
                {u.title}
                <span className="fs__state"> · {u.meta}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Die Vertiefungen der Seite, damit das Blatt nichts auslässt. */}
      <Vertiefungen id={c.id} />

      {c.extraLinks?.length > 0 && (
        <section className="fs__block">
          <h2>Quellen</h2>
          <ul className="fs__list fs__list--links">
            {c.extraLinks.map((l) => (
              <li key={l.url}>
                {l.label}
                <span className="fs__url">{l.url}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      <footer className="fs__foot">
        <span>swiyu Ecosystem Discovery Catalog</span>
        <span>Stand {new Date().toLocaleDateString('de-CH')}</span>
      </footer>
    </article>
  );
}
