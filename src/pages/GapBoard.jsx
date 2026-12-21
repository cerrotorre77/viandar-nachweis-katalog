import { Link } from 'react-router-dom';
import { useViewMode } from '../components/ViewMode.jsx';
import { IconCap } from '../components/Icons.jsx';
import { verifierMailto } from './NachweisDetail.jsx';
import { issuerGaps, verifierGaps, stats, getCredential } from '../data/catalog.js';

/**
 * Die beiden Nachweise, die heute ausgestellt werden und auf Prüfstellen
 * warten, gleiche Darstellung, eigene Zahlen.
 */
const FEATURED = [
  {
    id: 'studicard',
    onboardLabel: 'Hochschulen an Bord',
    onboardCount: '4',
    text:
      'swissuniversities stellt die Studicard als technischer Issuer auf der '
      + 'swiyu-Vertrauensinfrastruktur aus. Studierende holen sie sich mit ihrem '
      + 'Switch-edu-ID-Login. UZH, ETH Zürich, EPFL und ZHAW sind die ersten Hochschulen an Bord, '
      + 'weitere können ohne eigene Infrastruktur dazukommen. Was fehlt, ist die Gegenseite: '
      + 'Stellen, die den Nachweis statt der Plastikkarte akzeptieren.',
  },
  {
    id: 'ausbildungsnachweis',
    onboardLabel: 'Bildungsanbieter an Bord',
    onboardCount: '30',
    text:
      'Kursanbieter stellen ihre Zertifikate über die SVEB-Heidi-Instanz digital aus, je nach '
      + 'eigener Software über die Vollintegration, das Issuer-Portal oder Issuer Light. 30 '
      + 'Bildungsanbieter sind an Bord, weitere kommen ohne eigene Infrastruktur dazu. Was fehlt, '
      + 'ist die Gegenseite: Stellen, die den Nachweis annehmen, statt einen PDF-Scan zu verlangen.',
  },
];

function scoreTone(n) {
  if (n >= 80) return 'var(--green-ink)';
  if (n >= 70) return 'var(--teal-ink)';
  return 'var(--amber-ink)';
}

function GapCard({ g }) {
  return (
    <article className="card card--sm" style={{ gap: 13 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, alignItems: 'flex-start' }}>
        <div className="stack" style={{ gap: 5 }}>
          <span className="eyebrow" style={{ fontSize: 9.5 }}>{g.owner}</span>
          {g.credential ? (
            <Link
              to={`/nachweise/${g.credential}`}
              style={{ fontSize: 16.5, fontWeight: 600, lineHeight: 1.25, color: 'inherit' }}
            >
              {g.name}
            </Link>
          ) : (
            <span style={{ fontSize: 16.5, fontWeight: 600, lineHeight: 1.25 }}>{g.name}</span>
          )}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flexShrink: 0 }}>
          <span style={{ fontSize: 28, fontWeight: 600, lineHeight: 1, color: scoreTone(g.score) }}>{g.score}</span>
          <span className="stat__label" style={{ fontSize: 8.5 }}>Score</span>
        </div>
      </div>
      <span className="mono" style={{ fontSize: 10.5 }}>{g.schema}</span>
      <p className="meta" style={{ fontSize: 12 }}>{g.text}</p>
      <div className={`bar${g.score >= 80 ? '' : g.score >= 70 ? ' bar--teal' : ' bar--amber'}`}>
        <span style={{ width: `${g.score}%` }} />
      </div>
      <div
        style={{
          marginTop: 'auto', paddingTop: 11, borderTop: '1px solid var(--border)',
          display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 10,
        }}
      >
        {g.to ? <Link to={g.to} style={{ fontSize: 11 }}>{g.meta}</Link> : <span className="meta" style={{ fontSize: 11 }}>{g.meta}</span>}
        {g.credential
          ? <Link to={`/nachweise/${g.credential}`} className="badge badge--open">Nachweis ansehen</Link>
          : <span className="badge badge--open">Bedarf deklariert</span>}
      </div>
    </article>
  );
}

export default function GapBoard() {
  const { expert } = useViewMode();

  return (
    <>
      <section className="hero">
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 40, alignItems: 'flex-end', flexWrap: 'wrap' }}>
          <div className="stack hero__text" style={{ gap: 10 }}>
            <span className="eyebrow eyebrow--light">Was fehlt · katalogübergreifende offene Stellen</span>
            <h1>Was das Ökosystem braucht</h1>
            <p>
              Ein Nachweis wirkt erst, wenn beide Seiten da sind. Oben fehlen Aussteller für deklarierten
              Bedarf, unten fehlen Prüfstellen für Nachweise, die längst ausgestellt werden. Jede Karte
              führt auf den dokumentierten Nachweis, mit Attributset und Rechtsgrundlage je Merkmal.
            </p>
          </div>
          <div style={{ display: 'flex', gap: 30, flexWrap: 'wrap' }}>
            {[
              [stats.issuerGaps, 'Aussteller gesucht'],
              [stats.verifierGaps, 'Verifier gesucht'],
              [stats.blockedUseCases, 'Blockierte Anwendungsfälle'],
              [stats.queriesPerYear, 'Abfragen p.a. geschätzt'],
            ].map(([v, l]) => (
              <div key={l} className="stack" style={{ gap: 3 }}>
                <span style={{ fontSize: 30, fontWeight: 600, letterSpacing: '-0.5px' }}>{v}</span>
                <span className="eyebrow eyebrow--light" style={{ fontSize: 10 }}>{l}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="stack" style={{ gap: 14 }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 12, flexWrap: 'wrap' }}>
          <h2 style={{ fontSize: 19 }}>Aussteller gesucht</h2>
          <span className="meta">Bedarf ist deklariert, es fehlt die Stelle, die den Nachweis ausstellt</span>
        </div>
        <div className="grid grid-3">
          {issuerGaps.map((g) => (
            <GapCard key={g.schema} g={g} />
          ))}
        </div>
      </section>

      <section className="stack" style={{ gap: 14 }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 12, flexWrap: 'wrap' }}>
          <h2 style={{ fontSize: 19 }}>Verifier gesucht</h2>
          <span className="meta">Der Nachweis wird ausgestellt, es fehlen die Stellen, die ihn akzeptieren</span>
        </div>

        {FEATURED.map((f) => {
          const c = getCredential(f.id);
          return (
            <article
              key={f.id}
              className="card card--accent"
              style={{ flexDirection: 'row', gap: 32, alignItems: 'flex-start', flexWrap: 'wrap' }}
            >
              <div className="stack" style={{ gap: 12, flex: '1 1 340px', minWidth: 280 }}>
                <div className="chip-row" style={{ alignItems: 'center' }}>
                  <span style={{ fontSize: 20, fontWeight: 600 }}>{c.name}</span>
                  <span className="badge badge--live">Ausstellung live</span>
                  <span className="badge badge--open">0 Verifier registriert</span>
                  {expert && <span className="mono" style={{ fontSize: 10.5 }}>{c.schema}</span>}
                </div>
                <p className="meta" style={{ fontSize: 13.5, lineHeight: 1.55 }}>{f.text}</p>
                <div className="stack" style={{ gap: 8, paddingTop: 2 }}>
                  <span className="eyebrow">Gesuchte Prüfstellen</span>
                  <div className="chip-row">
                    {(c.verifierTargets || []).map((t) => (
                      <span key={t} className="chip" style={{ fontSize: 13 }}>{t}</span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="stack" style={{ gap: 12, width: 250, flexShrink: 0 }}>
                <div className="stack" style={{ gap: 10, padding: '16px 18px', borderRadius: 24, background: 'var(--ice)' }}>
                  {[
                    [f.onboardLabel, f.onboardCount, null],
                    ['Registrierte Verifier', '0', 'var(--amber-ink)'],
                    ['Attribute im Nachweis', String((c.attributes || []).length), null],
                  ].map(([k, v, tone]) => (
                    <div key={k} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                      <span style={{ fontSize: 12, color: 'var(--ink-2)' }}>{k}</span>
                      <span style={{ fontSize: 15, fontWeight: 600, color: tone || 'inherit' }}>{v}</span>
                    </div>
                  ))}
                </div>
                <a className="btn" href={verifierMailto(c.name, true)}>
                  Als Prüfstelle melden
                </a>
                <Link to={`/nachweise/${c.id}`} className="btn btn--ghost">
                  <IconCap size={18} /> Nachweis ansehen
                </Link>
              </div>
            </article>
          );
        })}

        <div className="grid grid-3">
          {verifierGaps.map((g) => (
            <article key={g.name} className="card card--sm">
              <span style={{ fontSize: 15.5, fontWeight: 600 }}>{g.name}</span>
              <p className="meta" style={{ fontSize: 12, flexGrow: 1 }}>{g.text}</p>
              <span style={{ fontSize: 11.5, color: 'var(--amber-ink)' }}>{g.meta}</span>
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
                <a href={verifierMailto(g.name, false)} style={{ fontSize: 12.5, fontWeight: 500 }}>
                  Als Prüfstelle melden
                </a>
                {g.to && <Link to={g.to} style={{ fontSize: 12.5 }}>Anwendungsfall</Link>}
                {g.credential && (
                  <Link to={`/nachweise/${g.credential}`} style={{ fontSize: 12.5 }}>Nachweis ansehen</Link>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
