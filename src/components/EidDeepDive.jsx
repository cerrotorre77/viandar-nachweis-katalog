import { KeyValue } from './Common.jsx';
import { IconLock, IconBuilding, IconCheck } from './Icons.jsx';
import { AHV, LEGAL_GAP } from '../data/eidAhv.js';
import { ALTER, ALTER_GAP } from '../data/eidAlter.js';

/**
 * Vertiefungen zur Basis e-ID.
 *
 * «AhvFocus» hebt die AHV-Nummer hervor, weil sie als einziges Feld der e-ID
 * ein eigenes Register und ein eigenes Gesetz hinter sich hat. «AlterFocus»
 * nimmt das Gegenstück, das Geburtsdatum, das fast nie im Original gebraucht
 * wird. «LegalGap» stellt der Rechtslage den Eintrag in I14Y gegenüber,
 * «AlterGap» die beschlossenen Kontrollpflichten, die noch nicht gelten.
 *
 * Beide Schwerpunkte teilen sich dieselben Bausteine, weil ihre Daten gleich
 * aufgebaut sind. Neue Vertiefungen brauchen nur eine Datendatei. «LawBox»
 * und «DeepFocus» sind darum exportiert, «BildungDeepDive.jsx» baut darauf
 * die Vertiefung zu den Prüfstellen des Bildungsnachweises.
 */

/**
 * Nachschlagebox mit allen Stellen und Erlassen zur AHV-Nummer. Sie steht in
 * der rechten Spalte der Nachweisseite, nicht im Textblock, damit sie beim
 * Lesen nicht dazwischenfunkt.
 */
export function LawBox({ where }) {
  return (
    <aside className="deep__laws">
      <h3 style={{ fontSize: 15.5, lineHeight: 1.25 }}>{where.title}</h3>
      {where.groups.map((g) => (
        <div key={g.label} className="stack" style={{ gap: 9 }}>
          <span className="eyebrow" style={{ fontSize: 9 }}>{g.label}</span>
          {g.items.map((i) => (
            <a key={i.url} className="deep__law" href={i.url} target="_blank" rel="noreferrer">
              <span className="deep__law-k">{i.k}</span>
              <span className="deep__law-v">{i.v}</span>
            </a>
          ))}
        </div>
      ))}
    </aside>
  );
}

export function DeepFocus({ data, factsLabel, legalLabel, sectorsLabel }) {
  return (
    <section className="card card--accent deep" style={{ gap: 20 }}>
      {/* Einstieg über die ganze Breite der Box, nicht auf Lesebreite verengt. */}
      <div className="stack" style={{ gap: 9 }}>
        <span className="eyebrow">{data.eyebrow}</span>
        <h2 style={{ fontSize: 22, lineHeight: 1.2 }}>{data.title}</h2>
        <p style={{ fontSize: 15, lineHeight: 1.6, color: 'var(--ink-2)' }}>{data.lead}</p>
      </div>

      <div className="deep__cols">
        <div className="stack" style={{ gap: 13 }}>
          <span className="eyebrow" style={{ fontSize: 9.5 }}>{factsLabel}</span>
          <div className="stack" style={{ gap: 13 }}>
            {data.facts.map((f) => <KeyValue key={f.k} k={f.k} v={f.v} />)}
          </div>
        </div>

        <div className="stack" style={{ gap: 13 }}>
          <span className="eyebrow" style={{ fontSize: 9.5 }}>{legalLabel}</span>
          <div className="stack" style={{ gap: 13 }}>
            {data.legal.map((l) => <KeyValue key={l.k} k={l.k} v={l.v} />)}
          </div>
        </div>
      </div>

      <div className="stack" style={{ gap: 11 }}>
        <span className="eyebrow" style={{ fontSize: 9.5 }}>{sectorsLabel}</span>
        <div className="grid grid-3" style={{ gap: 13 }}>
          {data.sectors.map((s) => (
            <div key={s.sector} className="deep__sector">
              <span className="eyebrow" style={{ fontSize: 9, color: 'var(--teal-ink)' }}>{s.sector}</span>
              <span style={{ display: 'flex', gap: 9, alignItems: 'center' }}>
                <span style={{ color: 'var(--teal-ink)', flexShrink: 0, display: 'flex' }}>
                  <IconBuilding size={17} />
                </span>
                <span style={{ fontSize: 14.5, fontWeight: 600 }}>{s.company}</span>
              </span>
              <span className="badge badge--neutral" style={{ alignSelf: 'flex-start' }}>{s.basis}</span>
              <span className="meta" style={{ fontSize: 12.5, lineHeight: 1.5 }}>{s.note}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="row-item" style={{ background: 'var(--ice-2)', alignItems: 'flex-start' }}>
        <span style={{ color: 'var(--teal-ink)', flexShrink: 0, marginTop: 1 }}><IconLock size={18} /></span>
        <span style={{ fontSize: 14, lineHeight: 1.55, color: 'var(--ink-2)' }}>{data.closing}</span>
      </div>
    </section>
  );
}

export function LegalGap() {
  return (
    <section className="card deep" style={{ gap: 18 }}>
      <div className="stack" style={{ gap: 9, maxWidth: '72ch' }}>
        <span className="eyebrow">{LEGAL_GAP.eyebrow}</span>
        <h2 style={{ fontSize: 20, lineHeight: 1.2 }}>{LEGAL_GAP.title}</h2>
        <p className="meta" style={{ fontSize: 14.5, lineHeight: 1.6 }}>{LEGAL_GAP.lead}</p>
      </div>

      <div className="table-scroll">
        <table className="data-table data-table--cards">
          <thead>
            <tr>
              <th scope="col">Thema</th>
              <th scope="col">BGEID und Verordnung</th>
              <th scope="col">Eintrag in I14Y</th>
            </tr>
          </thead>
          <tbody>
            {LEGAL_GAP.rows.map((r) => (
              <tr key={r.topic}>
                <td className="cell-head" style={{ fontWeight: 600 }}>{r.topic}</td>
                <td data-label="BGEID und Verordnung">{r.law}</td>
                <td data-label="Eintrag in I14Y" style={{ color: 'var(--amber-ink)' }}>{r.i14y}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="stack" style={{ gap: 10 }}>
        <span className="eyebrow" style={{ fontSize: 9.5 }}>Befunde aus dem Abgleich</span>
        {LEGAL_GAP.findings.map((f) => (
          <div key={f} style={{ display: 'flex', gap: 11, alignItems: 'flex-start' }}>
            <span style={{ color: 'var(--teal-ink)', flexShrink: 0, marginTop: 2 }}><IconCheck size={16} /></span>
            <span style={{ fontSize: 14, lineHeight: 1.5 }}>{f}</span>
          </div>
        ))}
      </div>

      <p className="meta" style={{ fontSize: 13.5, lineHeight: 1.55, maxWidth: '72ch' }}>
        {LEGAL_GAP.closing}
      </p>
    </section>
  );
}

/* ----- Die beiden Schwerpunkte, als dünne Hüllen über den Bausteinen ----- */

export function AhvLawBox() {
  return <LawBox where={AHV.where} />;
}

export function AhvFocus() {
  return (
    <DeepFocus
      data={AHV}
      factsLabel="Nummer und Register"
      legalLabel="Was die Verwendung bindet"
      sectorsLabel="Je Sektor eine Stelle, die die Nummer verwenden darf"
    />
  );
}

export function AlterLawBox() {
  return <LawBox where={ALTER.where} />;
}

export function AlterFocus() {
  return (
    <DeepFocus
      data={ALTER}
      factsLabel="Vom Geburtsdatum zur Altersgrenze"
      legalLabel="Die Artikel, auf die es ankommt"
      sectorsLabel="Je Sektor die Grenze und ihre Grundlage"
    />
  );
}

/**
 * Die Lücke bei der Alterskontrolle. Schlichter als «LegalGap», weil hier
 * keine zwei Welten verglichen werden, sondern ein Erlass mit sich selber.
 */
export function AlterGap() {
  return (
    <section className="card deep" style={{ gap: 18 }}>
      <div className="stack" style={{ gap: 9, maxWidth: '72ch' }}>
        <span className="eyebrow">{ALTER_GAP.eyebrow}</span>
        <h2 style={{ fontSize: 20, lineHeight: 1.2 }}>{ALTER_GAP.title}</h2>
        <p className="meta" style={{ fontSize: 14.5, lineHeight: 1.6 }}>{ALTER_GAP.lead}</p>
      </div>

      <div className="grid grid-2" style={{ gap: 13 }}>
        {ALTER_GAP.rows.map((r) => <KeyValue key={r.k} k={r.k} v={r.v} />)}
      </div>

      <div className="stack" style={{ gap: 10 }}>
        <span className="eyebrow" style={{ fontSize: 9.5 }}>Was daraus folgt</span>
        {ALTER_GAP.findings.map((f) => (
          <div key={f} style={{ display: 'flex', gap: 11, alignItems: 'flex-start' }}>
            <span style={{ color: 'var(--teal-ink)', flexShrink: 0, marginTop: 2 }}><IconCheck size={16} /></span>
            <span style={{ fontSize: 14, lineHeight: 1.5 }}>{f}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
