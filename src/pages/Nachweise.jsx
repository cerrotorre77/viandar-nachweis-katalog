import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Link } from 'react-router-dom';
import { useViewMode } from '../components/ViewMode.jsx';
import { StatusBadge, Stat } from '../components/Common.jsx';
import { IconSearch, IconWarn, IconQr } from '../components/Icons.jsx';
import { credentials, sectors, stats, STATUS, useCases } from '../data/catalog.js';

const STATUS_FILTERS = [
  { key: 'live', label: 'Live' },
  { key: 'pilot', label: 'Pilot' },
  { key: 'planned', label: 'Geplant' },
  { key: 'open', label: 'Offene Anfrage' },
];

function Sidebar({ filter, setFilter }) {
  const counts = useMemo(() => {
    const c = {};
    credentials.forEach((x) => {
      c[x.status] = (c[x.status] || 0) + 1;
    });
    return c;
  }, []);

  return (
    <aside className="sidebar" aria-label="Filter">
      <div className="stack" style={{ gap: 7 }}>
        <span className="eyebrow">Entdecken</span>
        <button type="button" className="facet" aria-pressed={filter === 'alle'} onClick={() => setFilter('alle')}>
          <span>Nachweise</span>
          <span style={{ color: 'var(--teal-ink)' }}>{credentials.length}</span>
        </button>
        {STATUS_FILTERS.map((s) => (
          <button
            key={s.key}
            type="button"
            className="facet"
            aria-pressed={filter === s.key}
            onClick={() => setFilter(s.key)}
          >
            <span>{s.label}</span>
            <span style={{ color: 'var(--muted)' }}>{counts[s.key] || 0}</span>
          </button>
        ))}
      </div>

      <div className="stack" style={{ gap: 7 }}>
        <span className="eyebrow">Nach Sektor</span>
        {sectors.map((s) => (
          <button
            key={s}
            type="button"
            className="facet"
            aria-pressed={filter === s}
            onClick={() => setFilter(s)}
          >
            <span>{s}</span>
            <span style={{ color: 'var(--muted)' }}>
              {credentials.filter((c) => c.sector === s).length}
            </span>
          </button>
        ))}
      </div>

      <div className="stack" style={{ gap: 10 }}>
        <span className="eyebrow">Ambitionsniveau</span>
        {[
          ['AL1: e-ID und Beta-ID', 'var(--teal-light)'],
          ['AL2: weitere staatliche', 'var(--teal)'],
          ['AL3: private Nachweise', 'var(--green)'],
        ].map(([label, color]) => (
          <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: color }} />
            <span style={{ fontSize: 13, color: 'var(--ink-2)' }}>{label}</span>
          </div>
        ))}
      </div>
    </aside>
  );
}

/** Titel der Anwendungsfälle für die Verweise auf den Kacheln. */
const USE_CASE_LABEL = Object.fromEntries(
  Object.values(useCases).map((u) => [u.id, u.title]),
);

function CredentialCard({ c, expert }) {
  const hasLinks = Boolean(c.demo || c.useCaseId);

  return (
    <article className="card card--sm card--accent tile">
      {expert && (
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 8, alignItems: 'flex-start' }}>
          <span className="mono" style={{ flex: '1 1 180px', minWidth: 0 }}>{c.schema}</span>
          <span className={`badge ${STATUS[c.status].badge}`} style={{ maxWidth: '100%', whiteSpace: 'normal' }}>{c.statusLabel}</span>
        </div>
      )}
      <div className="stack" style={{ gap: 5 }}>
        {/* Der Titel-Link deckt die ganze Kachel ab (siehe .tile__link::after). */}
        <Link to={`/nachweise/${c.id}`} className="tile__link" style={{ fontSize: 16.5, fontWeight: 600 }}>
          {c.name}
        </Link>
        <span className="meta">{expert ? c.issuer : c.summary}</span>
      </div>

      {c.gap && (
        <span
          style={{
            display: 'flex', alignItems: 'center', gap: 7, padding: '7px 11px', borderRadius: 12,
            background: 'var(--amber-bg)', color: 'var(--amber-ink)', fontSize: 11.5,
          }}
        >
          <IconWarn size={13} /> {c.gap.text}
        </span>
      )}

      {hasLinks && (
        <div className="tile__links">
          {c.demo && (
            <Link to={c.demo.to} className="tile__chip tile__chip--demo" title={c.demo.label}>
              <IconQr size={13} /> Demo
            </Link>
          )}
          {c.useCaseId && USE_CASE_LABEL[c.useCaseId] && (
            <Link
              to={`/use-cases/${c.useCaseId}`}
              className="tile__chip"
              title={USE_CASE_LABEL[c.useCaseId]}
            >
              Anwendungsfall
            </Link>
          )}
        </div>
      )}

      {expert ? (
        <div
          style={{
            marginTop: 'auto', paddingTop: 11, borderTop: '1px solid var(--border)',
            display: 'flex', alignItems: 'center', gap: 7, flexWrap: 'wrap',
          }}
        >
          <span className="badge badge--pilot">{c.al}</span>
          <span className="badge badge--neutral">{c.sector}</span>
          <span className="meta" style={{ marginLeft: 'auto' }}>{c.reuse}</span>
        </div>
      ) : (
        <StatusBadge status={c.status} plain />
      )}
    </article>
  );
}

export default function Nachweise() {
  const { expert } = useViewMode();
  const [filter, setFilter] = useState('alle');

  /*
   * Der Suchbegriff steht in der Adresse, damit die Suche auf der Startseite
   * hierher weiterreichen kann und ein Treffer teilbar bleibt. replace, damit
   * jeder Tastendruck nicht einen Schritt im Verlauf hinterlässt.
   */
  const [params, setParams] = useSearchParams();
  const query = params.get('q') || '';
  const setQuery = (v) => {
    const next = new URLSearchParams(params);
    if (v) next.set('q', v);
    else next.delete('q');
    setParams(next, { replace: true });
  };

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    return credentials.filter((c) => {
      const byFilter =
        filter === 'alle' || c.status === filter || c.sector === filter;
      const byQuery =
        !q ||
        [
          c.name, c.schema, c.issuer, c.summary, c.sector, c.format,
          ...(c.attributes || []).flatMap((a) => [a.label, a.art]),
        ]
          .filter(Boolean)
          .some((v) => v.toLowerCase().includes(q));
      return byFilter && byQuery;
    }).sort((a, b) => a.name.localeCompare(b.name, 'de', { sensitivity: 'base', numeric: true }));
  }, [filter, query]);

  const list = (
    <div className="stack">
      <div className="stack" style={{ gap: 14 }}>
        <div className="searchbar">
          <label className="visually-hidden" htmlFor="katalogsuche">Katalog durchsuchen</label>
          <div className="searchbar__field">
            <span style={{ color: 'var(--muted)', display: 'flex' }}><IconSearch size={18} /></span>
            <input
              id="katalogsuche"
              type="search"
              placeholder={expert ? 'Nachweise, Schemas, Aussteller …' : 'Nachweis suchen'}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
        </div>

        <div className="filter-row">
          <button type="button" className="filter" aria-pressed={filter === 'alle'} onClick={() => setFilter('alle')}>
            Alle
          </button>
          {STATUS_FILTERS.map((s) => (
            <button
              key={s.key}
              type="button"
              className="filter"
              aria-pressed={filter === s.key}
              onClick={() => setFilter(s.key)}
            >
              {s.label}
            </button>
          ))}
          {expert &&
            sectors.map((s) => (
              <button
                key={s}
                type="button"
                className="filter"
                aria-pressed={filter === s}
                onClick={() => setFilter(s)}
              >
                {s}
              </button>
            ))}
          <span className="meta" style={{ marginLeft: 'auto' }}>
            {shown.length} von {credentials.length} Einträgen
          </span>
        </div>
      </div>

      {shown.length === 0 ? (
        <div className="card">
          <span style={{ fontWeight: 600 }}>Kein Treffer</span>
          <p className="meta">Andere Suche versuchen oder den Filter zurücksetzen.</p>
          <button type="button" className="btn btn--ghost" style={{ alignSelf: 'flex-start' }} onClick={() => { setFilter('alle'); setQuery(''); }}>
            Filter zurücksetzen
          </button>
        </div>
      ) : (
        <div className="grid grid-3">
          {shown.map((c) => (
            <CredentialCard key={c.id} c={c} expert={expert} />
          ))}
        </div>
      )}
    </div>
  );

  return (
    <>
      <div className="stack" style={{ gap: 9 }}>
        {expert && <span className="eyebrow eyebrow--teal">Expert Mode · vollständige Metadaten</span>}
        <h1 style={{ fontSize: 30 }}>Nachweise im Katalog</h1>
      </div>

      {expert && (
        <div className="grid grid-5" aria-label="Kennzahlen">
          <Stat value={stats.credentials} label="Nachweise" />
          <Stat value={stats.live} label="davon live" tone="var(--green-ink)" />
          <Stat value={stats.issuerGaps} label="Aussteller fehlt" tone="var(--amber-ink)" />
          <Stat value={stats.verifierGaps} label="Verifier fehlen" tone="var(--amber-ink)" />
          <Stat value={stats.sectors} label="Sektoren" />
        </div>
      )}

      {expert ? (
        <div
          className="with-sidebar"
          style={{ display: 'grid', gridTemplateColumns: '250px minmax(0, 1fr)', gap: 24, alignItems: 'start' }}
        >
          <Sidebar filter={filter} setFilter={setFilter} />
          {list}
        </div>
      ) : (
        list
      )}
    </>
  );
}
