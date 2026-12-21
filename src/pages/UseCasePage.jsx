import { Link, useParams, Navigate } from 'react-router-dom';
import { useViewMode } from '../components/ViewMode.jsx';
import { Breadcrumb } from '../components/Common.jsx';
import { IconCheck, IconQr } from '../components/Icons.jsx';
import { getUseCase, useCases } from '../data/catalog.js';
import ProcessFlow from '../components/ProcessFlow.jsx';
import { PROCESSES } from '../data/braProcess.js';

function FlowStep({ s }) {
  const cls =
    s.kind === 'gap' ? 'flow-step flow-step--gap' : s.kind === 'reuse' ? 'flow-step flow-step--reuse' : 'flow-step';
  const roleColor =
    s.kind === 'gap' ? 'var(--amber-ink)' : s.kind === 'reuse' ? 'var(--green-ink)' : 'var(--teal-ink)';
  return (
    <div className={cls}>
      <span className="eyebrow" style={{ color: roleColor, fontSize: 9, letterSpacing: '1px' }}>{s.role}</span>
      <span style={{ fontSize: 13.5, fontWeight: 600, lineHeight: 1.3 }}>{s.title}</span>
      <span style={{ fontSize: 11.5, lineHeight: 1.45, color: s.kind === 'gap' ? '#6b4a08' : 'var(--ink-2)' }}>
        {s.text}
      </span>
      {/* Fusszeile einheitlich: Nachweisname und Etappen-Tag in derselben
          Schrift, nur die Farbe unterscheidet sie. */}
      <span style={{ marginTop: 'auto', paddingTop: 8 }}>
        <span
          className="eyebrow flow-step__foot"
          style={{ fontSize: 10, color: s.cred ? roleColor : undefined }}
        >
          {s.cred || s.tag}
        </span>
      </span>
    </div>
  );
}

export default function UseCasePage() {
  const { expert } = useViewMode();
  const { id } = useParams();
  const u = getUseCase(id);

  if (!u) return <Navigate to="/use-cases/wohnungsmiete" replace />;

  return (
    <>
      <Breadcrumb items={[{ label: 'Anwendungsfälle', to: '/nachweise' }, { label: u.sector }, { label: u.title }]} />

      <nav className="uc-list" aria-label="Anwendungsfälle">
        {Object.values(useCases).map((c) => (
          <Link
            key={c.id}
            to={`/use-cases/${c.id}`}
            className={`uc-list__item${c.id === u.id ? ' is-active' : ''}`}
            aria-current={c.id === u.id ? 'page' : undefined}
          >
            <span className="uc-list__sector">{c.sector}</span>
            <span className="uc-list__title">{c.title}</span>
          </Link>
        ))}
      </nav>

      <section className="hero">
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 36, flexWrap: 'wrap', alignItems: 'flex-start' }}>
          <div className="stack" style={{ gap: 12, maxWidth: 840 }}>
            <h1 style={{ fontSize: 'clamp(24px, 3.4vw, 32px)' }}>{u.title}</h1>
            <p>{expert ? u.description : u.summaryPlain}</p>
            <div className="chip-row" style={{ marginTop: 2 }}>
              <span className="badge" style={{ background: 'var(--teal-light)', color: 'var(--petrol-deep)' }}>{u.state}</span>
              <span className="badge" style={{ background: 'rgba(255,255,255,0.14)', color: '#f0f0f0' }}>Sektor {u.sector}</span>
              <span className="badge" style={{ background: 'var(--amber)', color: '#3a2a00' }}>
                {u.gapNote || 'Bedarf offen'}
              </span>
            </div>
          </div>
          <div className="stack" style={{ gap: 14, alignItems: 'flex-end', flexShrink: 0 }}>
            <div className="stack" style={{ gap: 3, textAlign: 'right' }}>
              <span className="eyebrow eyebrow--light">Vorgeschlagen von</span>
              <span style={{ fontSize: 13 }}>{u.proposedBy}</span>
            </div>
            {u.externalDemo && (
              <div className="stack" style={{ gap: 5, alignItems: 'flex-end' }}>
                <a href={u.externalDemo.href} className="btn btn--teal">
                  {u.externalDemo.label}
                </a>
                <span className="meta mono" style={{ fontSize: 11, color: '#f0f0f0' }}>
                  {u.externalDemo.note}
                </span>
              </div>
            )}
            <button type="button" className="btn btn--teal">Bedarf mittragen</button>
          </div>
        </div>
      </section>

      <section className="stack" style={{ gap: 13 }}>
        <h2 className="eyebrow">Prozessfluss</h2>
        <div className="grid grid-6">
          {u.flow.map((s) => (
            <FlowStep key={s.title} s={s} />
          ))}
        </div>
      </section>

      {u.processId && PROCESSES[u.processId] && (
        <ProcessFlow process={PROCESSES[u.processId]} expert={expert} />
      )}

      <section className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 12, flexWrap: 'wrap' }}>
          <h2 style={{ fontSize: 16 }}>Nachweise in diesem Anwendungsfall</h2>
          <span className="meta">
            {Object.entries(
              u.credentials.reduce((acc, c) => ({ ...acc, [c.state]: (acc[c.state] || 0) + 1 }), {}),
            )
              .map(([state, n]) => `${n} ${state.toLowerCase()}`)
              .join(' · ')}
          </span>
        </div>
        <div className="table-scroll">
          <table className="data-table data-table--cards">
            <thead>
              <tr>
                <th scope="col">Nachweis</th>
                <th scope="col">Aussteller</th>
                {expert && <th scope="col">Schema</th>}
                <th scope="col">Offengelegte Attribute</th>
                <th scope="col" style={{ textAlign: 'right' }}>Status</th>
              </tr>
            </thead>
            <tbody>
              {u.credentials.map((c) => (
                <tr key={c.name}>
                  <td className="cell-head" style={{ fontWeight: 600 }}>
                    {c.to ? <Link to={c.to} style={{ color: 'var(--ink)' }}>{c.name}</Link> : c.name}
                    {c.demo && (
                      <>
                        <br />
                        <Link to={c.demo} style={{ fontSize: 12, fontWeight: 500 }}>Demo öffnen →</Link>
                      </>
                    )}
                  </td>
                  <td data-label="Aussteller" style={{ color: c.tone === 'badge--open' ? 'var(--amber-ink)' : 'var(--ink-2)' }}>{c.issuer}</td>
                  {expert && <td data-label="Schema"><span className="mono">{c.schema}</span></td>}
                  <td data-label="Offengelegt" style={{ color: 'var(--ink-2)' }}>{c.disclosed}</td>
                  <td data-label="Status" className="cell-end" style={{ textAlign: 'right' }}>
                    <span className={`badge ${c.tone}`}>{c.state}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {u.vision && (
        <section className="card">
          <h2 style={{ fontSize: 18 }}>Vision</h2>
          <div className="grid grid-2" style={{ gap: '13px 26px' }}>
            {u.vision.map((v) => (
              <div key={v} style={{ display: 'flex', gap: 11, alignItems: 'flex-start' }}>
                <span style={{ color: 'var(--teal-ink)', flexShrink: 0, marginTop: 2, display: 'flex' }}>
                  <IconCheck size={17} />
                </span>
                <span style={{ fontSize: 14, lineHeight: 1.55 }}>{v}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {u.requirements && (
        <section className="grid grid-2">
          {u.requirements.map((r) => (
            <div key={r.title} className="card">
              <h2 style={{ fontSize: 16 }}>{r.title}</h2>
              <div className="stack" style={{ gap: 12 }}>
                {r.items.map((i) => (
                  <div key={i.k} className="stack" style={{ gap: 3 }}>
                    <span style={{ fontSize: 13.5, fontWeight: 600 }}>{i.k}</span>
                    <span className="meta" style={{ fontSize: 13, lineHeight: 1.55 }}>{i.v}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </section>
      )}

      {expert && (
        <section className="grid grid-4">
          {u.actors.map((a) => (
            <div key={a.role} className="card card--sm" style={{ background: 'var(--petrol-deep)', color: '#fff' }}>
              <span className="eyebrow eyebrow--light">{a.role}</span>
              <div className="stack" style={{ gap: 10 }}>
                {a.items.map((i) => (
                  <div key={i.name} className="stack" style={{ gap: 2 }}>
                    <span style={{ fontSize: 12.5, fontWeight: 600 }}>{i.name}</span>
                    <span style={{ fontSize: 11, lineHeight: 1.45, color: '#d1d1d1' }}>{i.note}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </section>
      )}
    </>
  );
}
