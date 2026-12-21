import { IconChevron } from './Icons.jsx';

/**
 * Bahnendiagramm: eine Zeile je Beteiligtem, eine Spalte je Etappe.
 *
 * In der einfachen Ansicht wird nur die Kundenbahn gezeigt, der Weg, den
 * die antragstellende Person geht. Im Expert Mode kommen die Orchestrierung
 * und die angebundenen Systeme dazu.
 *
 * Das Ganze scrollt waagrecht, statt die Karten unlesbar schmal zu machen.
 */
export default function ProcessFlow({ process: p, expert }) {
  const lanes = expert ? p.lanes : p.lanes.slice(0, 1);

  return (
    <section className="card" style={{ gap: 16 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, alignItems: 'baseline', flexWrap: 'wrap' }}>
        <div className="stack" style={{ gap: 4 }}>
          <span className="eyebrow">Prozessablauf</span>
          <h2 style={{ fontSize: 20 }}>{p.title}</h2>
        </div>
        <span className="meta" style={{ fontSize: 12.5 }}>{p.source}</span>
      </div>

      <p className="meta" style={{ fontSize: 13.5, lineHeight: 1.6, maxWidth: '78ch' }}>
        {expert
          ? p.subtitle
          : 'Die sieben Etappen aus Sicht der antragstellenden Person. Der Expert Mode zeigt '
            + 'zusätzlich, was der Credential Hub dabei orchestriert und welche Systeme angebunden sind.'}
      </p>

      <div className="swim" role="group" aria-label={p.title}>
        <div className="swim__inner">
          {lanes.map((lane) => (
            <div key={lane.id} className={`swim__lane swim__lane--${lane.tone}`}>
              <div className="swim__label">
                <span className="swim__label-title">{lane.label}</span>
                <span className="swim__label-note">{lane.note}</span>
              </div>

              <div className="swim__row">
                {lane.steps.map((s, i) => (
                  <div key={s.title} className="swim__cell">
                    <article className="swim__card">
                      <div className="swim__head">
                        <span className="swim__tag">{s.tag}</span>
                        <span className="swim__num">{i + 1}</span>
                      </div>
                      <span className="swim__title">{s.title}</span>
                      {s.text && <span className="swim__text">{s.text}</span>}
                      {s.bullets && (
                        <ul className="swim__list">
                          {s.bullets.map((b) => <li key={b}>{b}</li>)}
                        </ul>
                      )}
                      {s.component && <span className="swim__component">{s.component}</span>}
                    </article>
                    {i < lane.steps.length - 1 && (
                      <span className="swim__arrow" aria-hidden="true"><IconChevron size={16} /></span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="swim__deliver">
        <span className="swim__deliver-label">Lieferprodukte</span>
        <div className="swim__deliver-items">
          {p.deliverables.map((d) => (
            <span key={d} className="swim__pill">{d}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
