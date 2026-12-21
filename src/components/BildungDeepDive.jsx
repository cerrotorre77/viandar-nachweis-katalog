import { DeepFocus, LawBox } from './EidDeepDive.jsx';
import { IconCheck, IconLock } from './Icons.jsx';
import { VERIFIER, ZKP } from '../data/bildungVerifier.js';

/**
 * Vertiefungen zum Bildungsnachweis non-formal.
 *
 * «VerifierFocus» und «VerifierLawBox» nutzen dieselben Bausteine wie die
 * Vertiefungen zur e-ID, weil die Daten gleich aufgebaut sind: Fakten,
 * Rechtsgrundlagen und je Prüfstelle eine Karte.
 *
 * «VerifierZkp» braucht eine eigene Form. Verglichen werden hier nicht zwei
 * Welten, sondern zwei Verfahren an derselben Anforderung, also drei Spalten
 * statt der zwei von «LegalGap».
 */

export function VerifierLawBox() {
  return <LawBox where={VERIFIER.where} />;
}

export function VerifierFocus() {
  return (
    <DeepFocus
      data={VERIFIER}
      factsLabel="Was heute geprüft wird und was nicht"
      legalLabel="Worauf sich eine Prüfung stützen kann"
      sectorsLabel="Je Prüfstelle die Grundlage und der Datenbedarf"
    />
  );
}

/**
 * Selektive Offenlegung gegen echten Zero-Knowledge-Beweis, an einer
 * Anforderungsliste durchgespielt. Die mittlere Spalte ist das, was swiyu
 * heute kann, die rechte das, was ein Beweisverfahren zusätzlich brächte.
 */
export function VerifierZkp() {
  return (
    <section className="card deep" style={{ gap: 18 }}>
      <div className="stack" style={{ gap: 9, maxWidth: '72ch' }}>
        <span className="eyebrow">{ZKP.eyebrow}</span>
        <h2 style={{ fontSize: 20, lineHeight: 1.2 }}>{ZKP.title}</h2>
        <p className="meta" style={{ fontSize: 14.5, lineHeight: 1.6 }}>{ZKP.lead}</p>
      </div>

      <div className="table-scroll">
        <table className="data-table data-table--cards">
          <thead>
            <tr>
              <th scope="col">Anforderung</th>
              <th scope="col">SD-JWT VC in swiyu, heute</th>
              <th scope="col">Mit einem echten Beweisverfahren</th>
            </tr>
          </thead>
          <tbody>
            {ZKP.rows.map((r) => (
              <tr key={r.topic}>
                <td className="cell-head" style={{ fontWeight: 600 }}>{r.topic}</td>
                <td data-label="SD-JWT VC in swiyu, heute">{r.today}</td>
                <td data-label="Mit einem echten Beweisverfahren" style={{ color: 'var(--muted)' }}>{r.zkp}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="stack" style={{ gap: 10 }}>
        <span className="eyebrow" style={{ fontSize: 9.5 }}>Was daraus folgt</span>
        {ZKP.findings.map((f) => (
          <div key={f} style={{ display: 'flex', gap: 11, alignItems: 'flex-start' }}>
            <span style={{ color: 'var(--teal-ink)', flexShrink: 0, marginTop: 2 }}><IconCheck size={16} /></span>
            <span style={{ fontSize: 14, lineHeight: 1.5 }}>{f}</span>
          </div>
        ))}
      </div>

      <div className="row-item" style={{ background: 'var(--ice-2)', alignItems: 'flex-start' }}>
        <span style={{ color: 'var(--teal-ink)', flexShrink: 0, marginTop: 1 }}><IconLock size={18} /></span>
        <span style={{ fontSize: 14, lineHeight: 1.55, color: 'var(--ink-2)' }}>{ZKP.closing}</span>
      </div>
    </section>
  );
}
