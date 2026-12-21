import { Link } from 'react-router-dom';
import { useViewMode } from '../components/ViewMode.jsx';
import { StatusBadge, Stat } from '../components/Common.jsx';
import { IconCard, IconBuilding, IconCap } from '../components/Icons.jsx';
import CatalogSearch from '../components/CatalogSearch.jsx';
import { credentials, featuredIds, stats, getCredential } from '../data/catalog.js';
import logo from '../assets.js';

function HeroCards() {
  return (
    // Auf schmalen Schirmen darf der Kartenfächer umbrechen, statt die Seite
    // nach rechts zu schieben. Er ist reine Dekoration.
    <div
      style={{
        display: 'flex', gap: 14, flexWrap: 'wrap', justifyContent: 'center', maxWidth: '100%',
      }}
      aria-hidden="true"
    >
      <div
        style={{
          width: 118, height: 156, borderRadius: 18, background: '#fff', transform: 'rotate(-6deg)',
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10,
        }}
      >
        <img src={logo.bund} alt="" style={{ width: 28, height: 32, objectFit: 'contain' }} />
        <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--ink)' }}>e-ID</span>
      </div>
      <div
        style={{
          width: 118, height: 156, borderRadius: 18, background: '#c9eada', marginTop: 22,
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10,
          color: 'var(--petrol-deep)',
        }}
      >
        <IconBuilding size={26} />
        <span style={{ fontSize: 12, fontWeight: 600 }}>Wohnsitz</span>
      </div>
      <div
        style={{
          width: 118, height: 156, borderRadius: 18, background: 'var(--teal)', transform: 'rotate(5deg)',
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10,
          color: 'var(--petrol-deep)',
        }}
      >
        <IconCap size={26} />
        <span style={{ fontSize: 12, fontWeight: 600 }}>Studicard</span>
      </div>
    </div>
  );
}

export default function Start() {
  const { expert } = useViewMode();
  const featured = featuredIds.map(getCredential).filter(Boolean);

  return (
    <>
      <section className="hero">
        <div style={{ display: 'flex', gap: 40, alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap' }}>
          <div className="stack" style={{ maxWidth: 700, gap: 16 }}>
            <span className="eyebrow eyebrow--light">Gemeinsam erwecken wir das Ökosystem zum Leben</span>
            <h1>Welche digitalen Nachweise gibt es und welche fehlen?</h1>
            <p>
              Der Katalog präsentiert, welche formellen digitalen Nachweise basierend auf der Swiyu
              Infrastruktur es in der Schweiz schon gibt, wer sie ausstellt und wo sie akzeptiert werden.
            </p>
            <div style={{ marginTop: 10 }}>
              <CatalogSearch />
            </div>
          </div>
          <HeroCards />
        </div>
      </section>

      {expert ? (
        <section className="grid grid-5" aria-label="Kennzahlen">
          <Stat value={stats.credentials} label="Nachweise" />
          <Stat value={stats.live} label="davon live" tone="var(--green-ink)" />
          <Stat value={stats.issuerGaps} label="Aussteller fehlt" tone="var(--amber-ink)" />
          <Stat value={stats.verifierGaps} label="Verifier fehlen" tone="var(--amber-ink)" />
          <Stat value={stats.useCases} label="Anwendungsfälle" />
        </section>
      ) : (
        <section className="grid grid-3" aria-label="Überblick">
          <Link className="card card-link" to="/nachweise">
            <span style={{ fontSize: 36, fontWeight: 600, letterSpacing: '-0.5px' }}>{stats.credentials}</span>
            <span style={{ fontSize: 16, fontWeight: 500 }}>Nachweise im Katalog</span>
            <p className="meta">{stats.live} davon werden heute schon ausgestellt, der Rest ist in Arbeit.</p>
          </Link>
          <Link className="card card-link" to="/use-cases/wohnungsmiete">
            <span style={{ fontSize: 36, fontWeight: 600, letterSpacing: '-0.5px' }}>{stats.useCases}</span>
            <span style={{ fontSize: 16, fontWeight: 500 }}>Anwendungsfälle</span>
            <p className="meta">Vom Mietvertrag bis zur Kontoeröffnung, je mit den nötigen Nachweisen.</p>
          </Link>
          <Link className="card card-link" to="/gap-board">
            <span style={{ fontSize: 36, fontWeight: 600, letterSpacing: '-0.5px', color: 'var(--amber-ink)' }}>
              {stats.issuerGaps + stats.verifierGaps}
            </span>
            <span style={{ fontSize: 16, fontWeight: 500 }}>offene Lücken</span>
            <p className="meta">Nachweise ohne Aussteller und Nachweise ohne Prüfstellen.</p>
          </Link>
        </section>
      )}

      <section className="stack">
        <h2 style={{ fontSize: 20 }}>Häufig gesucht</h2>
        <div className="grid grid-4">
          {featured.map((c) => (
            <Link
              key={c.id}
              to={`/nachweise/${c.id}`}
              className={`card card--sm card-link${c.attributes ? ' card--accent' : ''}`}
            >
              <span style={{ fontSize: 17, fontWeight: 600 }}>{c.name}</span>
              <p className="meta" style={{ flexGrow: 1 }}>{c.summary}</p>
              {c.gap ? (
                <StatusBadge status="open" label="Prüfstellen gesucht" />
              ) : (
                <StatusBadge status={c.status} plain />
              )}
            </Link>
          ))}
        </div>
      </section>

      <section className="card" style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 24 }}>
        <div className="stack" style={{ gap: 4 }}>
          <span style={{ fontSize: 16, fontWeight: 600 }}>
            {expert ? 'Lieber nur das Wesentliche?' : 'Sie brauchen Schemas, Governance und Reifegrade?'}
          </span>
          <span className="meta">
            {expert
              ? 'Die einfache Ansicht zeigt jeden Nachweis in Alltagssprache, ohne Schema-IDs und Metadaten.'
              : 'Der Expert Mode zeigt jeden Eintrag mit Attributen, Vertrauensregister und Lebenszyklus.'}
          </span>
        </div>
        <Link to="/nachweise" className="btn">
          <IconCard size={18} /> Zu den Nachweisen
        </Link>
      </section>
    </>
  );
}
