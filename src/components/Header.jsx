import { NavLink } from 'react-router-dom';
import { useViewMode } from './ViewMode.jsx';
import logo from '../assets.js';

const LINKS = [
  { to: '/ecosystem-catalog', label: 'Vorstudie' },
  { to: '/discovery-catalog', label: 'Discovery Catalog' },
  { to: '/use-cases/wohnungsmiete', label: 'Anwendungsfälle' },
  { to: '/standardisierung', label: 'Standardisierung' },
  { to: '/nachweise', label: 'Nachweise' },
  { to: '/gap-board', label: 'Was fehlt' },
  { to: '/dvs4u', label: 'DVS4U' },
];

export default function Header() {
  const { mode, expert, setMode } = useViewMode();

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <NavLink to="/" className="site-header__product vc-brand" aria-label="Zur Startseite">
          <img src={logo.viandar} alt="" />
          <span className="stack" style={{ gap: 0 }}>
            <span>swiyu Ecosystem Discovery Catalog</span>
            <span className="vc-brand__by">VIANDAR Consulting</span>
          </span>
        </NavLink>

        <nav className="site-nav" aria-label="Hauptnavigation">
          {LINKS.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) => (isActive ? 'is-active' : undefined)}
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div
          className={`mode-switch${expert ? ' mode-switch--expert' : ''}`}
          role="group"
          aria-label="Ansicht wählen"
        >
          <button type="button" aria-pressed={mode === 'einfach'} onClick={() => setMode('einfach')}>
            Einfach
          </button>
          <button type="button" aria-pressed={mode === 'expert'} onClick={() => setMode('expert')}>
            Expert
          </button>
        </div>

        <span className="tag-demo">Prototyp</span>
      </div>
    </header>
  );
}
