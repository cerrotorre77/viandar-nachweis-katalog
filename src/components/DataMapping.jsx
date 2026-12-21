import { IconInfo, IconClipboard } from './Icons.jsx';

const ORIGIN_TONE = {
  System: 'map__origin--sys',
  BRA: 'map__origin--bra',
  'e-ID': 'map__origin--eid',
  Portal: 'map__origin--portal',
};

/** Das erzeugte PDF als schmale Vorschau neben der Tabelle. */
function SamplePdf({ s }) {
  const rows = (list) => list.map(([k, v]) => (
    <div key={k} className="map__pdf-row">
      <span>{k}</span>
      <span style={{ fontWeight: 500, textAlign: 'right' }}>{v}</span>
    </div>
  ));

  return (
    <aside className="map__pdf">
      <div className="map__pdf-head">
        <span className="map__pdf-mark" aria-hidden="true">PDF</span>
        <div className="stack" style={{ gap: 2 }}>
          <span style={{ fontSize: 14.5, fontWeight: 600 }}>Beispiel-PDF</span>
          <span className="meta" style={{ fontSize: 11.5 }}>Ansicht des erzeugten Auszugs</span>
        </div>
      </div>

      <div className="map__pdf-body">
        <div className="stack" style={{ gap: 2 }}>
          <span style={{ fontSize: 15, fontWeight: 700 }}>{s.brand}</span>
          <span className="meta" style={{ fontSize: 11.5 }}>{s.brandNote}</span>
        </div>

        <div className="stack" style={{ gap: 2, paddingTop: 4 }}>
          <span style={{ fontSize: 16, fontWeight: 600 }}>{s.title}</span>
          <span className="meta" style={{ fontSize: 12 }}>{s.scope}</span>
        </div>

        <div className="map__pdf-block">{rows(s.head)}</div>
        <span className="map__pdf-sub">Person</span>
        <div className="map__pdf-block">{rows(s.person)}</div>
        <div className="map__pdf-block">{rows(s.figures)}</div>

        <span className="map__pdf-sub">Bemerkungen</span>
        <span className="meta" style={{ fontSize: 11.5, lineHeight: 1.5 }}>{s.remarks}</span>

        <div className="map__pdf-attach">
          <span style={{ color: '#c0392b', display: 'flex' }}><IconClipboard size={16} /></span>
          <div className="stack" style={{ gap: 1 }}>
            <span style={{ fontSize: 12.5, fontWeight: 600 }}>Anhang</span>
            <span className="meta" style={{ fontSize: 11 }}>{s.attachment}</span>
          </div>
        </div>
      </div>
    </aside>
  );
}

/**
 * Datenmapping: Quelle → VC-Attribut → Feld im PDF, eine Zeile je Attribut.
 * Die Spalten bilden die drei Stufen der Vorlage ab.
 */
export default function DataMapping({ mapping: m }) {
  return (
    <section className="card" style={{ gap: 16 }}>
      <div className="stack" style={{ gap: 4 }}>
        <span className="eyebrow">Datenmapping</span>
        <h2 style={{ fontSize: 20 }}>{m.title}</h2>
        <span className="meta" style={{ fontSize: 12.5 }}>{m.source}</span>
      </div>

      <div className="card card--sm" style={{ flexDirection: 'row', gap: 11, alignItems: 'flex-start', padding: '12px 15px' }}>
        <span style={{ color: 'var(--teal-ink)', flexShrink: 0, marginTop: 1, display: 'flex' }}><IconInfo size={17} /></span>
        <span className="meta" style={{ fontSize: 12.5, lineHeight: 1.55 }}>{m.hint}</span>
      </div>

      <div className="map">
        <div className="map__table-wrap">
          <table className="data-table map__table data-table--cards">
            <thead>
              <tr>
                <th scope="col" colSpan={3}>{m.columns.source}</th>
                <th scope="col" colSpan={3}>{m.columns.vc}</th>
                <th scope="col">{m.columns.pdf}</th>
              </tr>
              <tr className="map__subhead">
                <th scope="col">#</th>
                <th scope="col">Quelle</th>
                <th scope="col">Eingabefeld</th>
                <th scope="col">Attribut</th>
                <th scope="col">Typ</th>
                <th scope="col">Kard.</th>
                <th scope="col">Feld im PDF</th>
              </tr>
            </thead>
            <tbody>
              {m.rows.map((r) => (
                <tr key={r.n}>
                  <td className="map__n cell-head"><span className="only-cards">Feld </span>{r.n}</td>
                  <td data-label="Quelle">
                    <span className={`map__origin ${ORIGIN_TONE[r.origin] || ''}`}>{r.origin}</span>
                  </td>
                  <td data-label="Eingabefeld"><span className="mono" style={{ fontSize: 11.5 }}>{r.field}</span></td>
                  <td data-label="Attribut">
                    <span className="mono" style={{ fontSize: 11.5, color: 'var(--teal-ink)', fontWeight: 600 }}>{r.attr}</span>
                    <br />
                    <span style={{ fontSize: 11.5, color: 'var(--muted)' }}>{r.attrLabel}</span>
                  </td>
                  <td data-label="Typ"><span className="map__type">{r.type}</span></td>
                  <td data-label="Kardinalität">
                    <span className={`map__card${r.card === '1..1' ? ' map__card--req' : ''}`}>{r.card}</span>
                  </td>
                  <td data-label="Feld im PDF">
                    <span style={{ fontSize: 12.5, fontWeight: 600 }}>
                      {r.pdfLabel}{r.required && <span style={{ color: 'var(--teal-ink)' }}>*</span>}
                    </span>
                    <br />
                    <span style={{ fontSize: 11.5, color: 'var(--ink-2)' }}>{r.pdfValue}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <span className="meta" style={{ fontSize: 11.5 }}>{m.legend}</span>
        </div>

        <SamplePdf s={m.sample} />
      </div>

      <div className="card card--warn" style={{ flexDirection: 'row', gap: 11, alignItems: 'flex-start', padding: '12px 15px' }}>
        <span style={{ color: 'var(--amber-ink)', flexShrink: 0, marginTop: 1, display: 'flex' }}><IconInfo size={17} /></span>
        <span style={{ fontSize: 12.5, lineHeight: 1.55, color: '#6b4a08' }}>{m.demoNote}</span>
      </div>
    </section>
  );
}
