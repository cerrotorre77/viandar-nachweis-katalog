import { Link } from 'react-router-dom';
import { IconChevron, IconInfo } from '../components/Icons.jsx';
import {
  HEAD, PREMISE, MVP, ARCHETYPES, FINDINGS, GOV_ROLES, ANCHORING, PROTOTYPE_NOTE,
} from '../data/prestudy.js';

/** Verweis von einem Element der Vorstudie auf die Stelle im Prototyp. */
function SeeHere({ to, label }) {
  return (
    <Link to={to} className="pre-link">
      {label} <IconChevron size={14} />
    </Link>
  );
}

export default function EcosystemCatalog() {
  return (
    <>
      <section className="hero">
        <div className="stack hero__text" style={{ gap: 14 }}>
          <span className="eyebrow eyebrow--light">{HEAD.eyebrow}</span>
          <h1>{HEAD.title}</h1>
          <p>{HEAD.lead}</p>
        </div>
      </section>

      <section className="card">
        <div className="split" style={{ gap: 26 }}>
          <div className="stack" style={{ gap: 10 }}>
            <h2 style={{ fontSize: 20 }}>{PREMISE.title}</h2>
            <p style={{ fontSize: 14.5, lineHeight: 1.65 }}>{PREMISE.text}</p>
          </div>
          <div className="stack" style={{ gap: 9, padding: '17px 19px', borderRadius: 20, background: 'var(--ice)' }}>
            <span className="eyebrow">Was der Katalog nicht ist</span>
            <p className="meta" style={{ fontSize: 13.5, lineHeight: 1.6 }}>{PREMISE.boundary}</p>
          </div>
        </div>
      </section>

      <section className="stack" style={{ gap: 14 }}>
        <div className="stack" style={{ gap: 5 }}>
          <h2 style={{ fontSize: 22 }}>Fünf Kernfunktionen des MVP</h2>
        </div>

        <div className="stack" style={{ gap: 10 }}>
          {MVP.map((m) => (
            <article key={m.n} className="pre-row">
              <span className="pre-row__n">{m.n}</span>
              <div className="stack" style={{ gap: 5, flexGrow: 1, minWidth: 0 }}>
                <span style={{ fontSize: 16, fontWeight: 600 }}>{m.title}</span>
                <p className="meta" style={{ fontSize: 13.5, lineHeight: 1.55 }}>{m.text}</p>
              </div>
              <SeeHere to={m.to} label={m.linkLabel} />
            </article>
          ))}
        </div>
      </section>

      <section className="stack" style={{ gap: 14 }}>
        <div className="stack" style={{ gap: 5 }}>
          <h2 style={{ fontSize: 22 }}>Wer den Katalog benutzt</h2>
        </div>

        <div className="grid grid-3">
          {ARCHETYPES.map((a) => (
            <article key={a.title} className="card card--sm" style={{ gap: 7 }}>
              <span style={{ fontSize: 15.5, fontWeight: 600 }}>{a.title}</span>
              <p className="meta" style={{ fontSize: 13, lineHeight: 1.55, flexGrow: 1 }}>{a.text}</p>
              <SeeHere to={a.to} label={a.linkLabel} />
            </article>
          ))}
        </div>
      </section>

      <section className="card" style={{ gap: 15 }}>
        <div className="stack" style={{ gap: 4 }}>
          <span className="eyebrow">Aus der Ablaufarbeit</span>
          <h2 style={{ fontSize: 20 }}>Fünf Befunde</h2>
        </div>
        <div className="stack" style={{ gap: 0 }}>
          {FINDINGS.map((f, i) => (
            <div key={f.title} className="pre-finding">
              <span className="pre-finding__n">{i + 1}</span>
              <div className="stack" style={{ gap: 4 }}>
                <span style={{ fontSize: 15, fontWeight: 600 }}>{f.title}</span>
                <p className="meta" style={{ fontSize: 13.5, lineHeight: 1.55 }}>{f.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="card">
        <h2 style={{ fontSize: 20 }}>Rollen in der Governance des Katalogs</h2>
        <p className="meta" style={{ fontSize: 13.5, maxWidth: '80ch' }}>
          Breite Beteiligung am Eingang, strengere Kontrolle beim Reifegrad, bei der Publikation
          und bei der autoritativen Pflege.
        </p>
        <div className="grid grid-2" style={{ gap: '0 30px' }}>
          {GOV_ROLES.map(([role, text]) => (
            <div key={role} className="pre-role">
              <span className="pre-role__k">{role}</span>
              <span className="pre-role__v">{text}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="card card--dark" style={{ gap: 14 }}>
        <span className="eyebrow eyebrow--light">Verankerung und Betrieb</span>
        <h2 style={{ fontSize: 21 }}>{ANCHORING.title}</h2>
        <p style={{ maxWidth: '80ch' }}>{ANCHORING.text}</p>
        <p style={{ maxWidth: '80ch', color: '#c9eada' }}>{ANCHORING.synergy}</p>
        <Link to={ANCHORING.to} className="btn btn--teal" style={{ alignSelf: 'flex-start' }}>
          {ANCHORING.linkLabel} <IconChevron size={17} />
        </Link>
      </section>

      <section className="card card--sm" style={{ flexDirection: 'row', gap: 12, alignItems: 'flex-start' }}>
        <span style={{ color: 'var(--teal-ink)', flexShrink: 0, marginTop: 1, display: 'flex' }}>
          <IconInfo size={18} />
        </span>
        <span className="meta" style={{ fontSize: 12.5, lineHeight: 1.6 }}>{PROTOTYPE_NOTE}</span>
      </section>
    </>
  );
}
