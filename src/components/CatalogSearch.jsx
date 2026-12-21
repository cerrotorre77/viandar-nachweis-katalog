/**
 * Die Suche auf der Startseite.
 *
 * Vorher war das Feld ohne Funktion und der Knopf ein Verweis auf die Liste
 * der Nachweise. Jetzt sucht es wirklich, über alle Nachweise und alle
 * Anwendungsfälle, und zeigt die Treffer gleich unter dem Feld.
 *
 * Die Eingabe geht auch an die Nachweisliste weiter, als Abfrage in der
 * Adresse (/nachweise?q=…). So landet man dort mit gesetztem Suchbegriff
 * statt auf einer ungefilterten Liste.
 */
import { useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { credentials, useCases } from '../data/catalog.js';
import { IconSearch } from './Icons.jsx';

const MAX = 7;

/** Alles, was gefunden werden kann, einmal zusammengestellt. */
function buildIndex() {
  const entries = credentials.map((c) => ({
    kind: 'Nachweis',
    label: c.name,
    sub: c.issuerShort || c.sector,
    badge: c.statusLabel,
    to: `/nachweise/${c.id}`,
    haystack: [
      c.name, c.summary, c.schema, c.issuer, c.sector, c.format,
      ...(c.attributes || []).flatMap((a) => [a.label, a.art]),
    ].filter(Boolean).join(' ').toLowerCase(),
  }));

  for (const u of Object.values(useCases)) {
    entries.push({
      kind: 'Anwendungsfall',
      label: u.title,
      sub: u.sector,
      badge: u.state,
      to: `/use-cases/${u.id}`,
      haystack: [u.title, u.summaryPlain, u.description, u.sector]
        .filter(Boolean).join(' ').toLowerCase(),
    });
  }
  return entries;
}

/**
 * Treffer sortieren: zuerst, was mit dem Suchbegriff anfängt, dann was ihn
 * im Namen trägt, zuletzt was ihn nur irgendwo im Text hat. Innerhalb einer
 * Stufe kommen Anwendungsfälle vor Nachweise, weil sie der gröbere Einstieg
 * sind.
 */
function rank(entry, q) {
  const name = entry.label.toLowerCase();
  if (name.startsWith(q)) return 0;
  if (name.includes(q)) return 1;
  return 2;
}

export default function CatalogSearch() {
  const navigate = useNavigate();
  const index = useMemo(buildIndex, []);
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const box = useRef(null);

  const q = query.trim().toLowerCase();
  const hits = useMemo(() => {
    if (q.length < 2) return [];
    return index
      .filter((e) => e.haystack.includes(q))
      .map((e) => ({ e, r: rank(e, q) }))
      .sort((a, b) => a.r - b.r || (a.e.kind === b.e.kind ? 0 : a.e.kind === 'Anwendungsfall' ? -1 : 1))
      .slice(0, MAX)
      .map((x) => x.e);
  }, [index, q]);

  const show = open && q.length >= 2;

  function go(entry) {
    setOpen(false);
    navigate(entry.to);
  }

  /** Ohne Treffer landet die Eingabe als Abfrage in der Nachweisliste. */
  function submit(e) {
    e.preventDefault();
    if (!q) return;
    if (show && hits[active]) {
      go(hits[active]);
      return;
    }
    setOpen(false);
    navigate(`/nachweise?q=${encodeURIComponent(query.trim())}`);
  }

  function onKeyDown(e) {
    if (!show) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActive((i) => (i + 1) % hits.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActive((i) => (i - 1 + hits.length) % hits.length);
    } else if (e.key === 'Escape') {
      setOpen(false);
    }
  }

  return (
    <div
      ref={box}
      className="catalog-search"
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <form className="searchbar" onSubmit={submit}>
        <label className="visually-hidden" htmlFor="suche">Katalog durchsuchen</label>
        <div className="searchbar__field" style={{ maxWidth: 430 }}>
          <span style={{ color: 'var(--muted)', display: 'flex' }}><IconSearch size={19} /></span>
          <input
            id="suche"
            type="search"
            autoComplete="off"
            placeholder="Nachweis oder Anwendungsfall suchen"
            value={query}
            onChange={(e) => { setQuery(e.target.value); setActive(0); setOpen(true); }}
            onFocus={() => setOpen(true)}
            onKeyDown={onKeyDown}
            aria-expanded={show}
            aria-controls="suchtreffer"
            role="combobox"
            aria-autocomplete="list"
          />
        </div>
        <button type="submit" className="btn btn--teal">Suchen</button>
      </form>

      {show && (
        <div
          className="catalog-search__out"
          id="suchtreffer"
          role="listbox"
          /*
           * Der Klick darf den Fokus nicht aus dem Feld nehmen. Safari gibt
           * einem Link beim Anklicken gar keinen Fokus, dann wäre
           * relatedTarget leer, onBlur würde die Liste schliessen und der
           * Klick ginge ins Leere. Mit preventDefault auf mousedown bleibt
           * der Fokus im Feld und der Klick kommt an.
           */
          onMouseDown={(e) => e.preventDefault()}
        >
          {hits.length === 0 && (
            <p className="meta" style={{ padding: '12px 16px', margin: 0, fontSize: 13 }}>
              Nichts gefunden zu «{query.trim()}». Die ganze Liste steht unter{' '}
              <Link to="/nachweise">Nachweise</Link>.
            </p>
          )}
          {hits.map((h, i) => (
            <Link
              key={h.to}
              to={h.to}
              role="option"
              aria-selected={i === active}
              className={`catalog-search__hit${i === active ? ' is-active' : ''}`}
              onMouseEnter={() => setActive(i)}
              onClick={() => setOpen(false)}
            >
              <span className="catalog-search__kind">{h.kind}</span>
              <span className="catalog-search__name">{h.label}</span>
              {h.sub && <span className="catalog-search__sub">{h.sub}</span>}
              {h.badge && <span className="catalog-search__badge">{h.badge}</span>}
            </Link>
          ))}
          {hits.length > 0 && (
            <button
              type="button"
              className="catalog-search__all"
              onClick={() => { setOpen(false); navigate(`/nachweise?q=${encodeURIComponent(query.trim())}`); }}
            >
              Alle Treffer in der Nachweisliste zeigen
            </button>
          )}
        </div>
      )}
    </div>
  );
}
