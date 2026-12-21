import { Link } from 'react-router-dom';
import { STATUS } from '../data/catalog.js';
import logo from '../assets.js';

export function StatusBadge({ status, label, plain = false }) {
  const s = STATUS[status] || STATUS.live;
  return (
    <span className={`badge ${s.badge}`}>
      <span className="badge__dot" style={{ background: s.dot }} />
      {label || (plain ? s.plain : s.label)}
    </span>
  );
}

export function Stat({ value, label, tone }) {
  return (
    <div className="stat">
      <span className="stat__value" style={tone ? { color: tone } : undefined}>
        {value}
      </span>
      <span className="stat__label">{label}</span>
    </div>
  );
}

export function Breadcrumb({ items }) {
  return (
    <nav className="breadcrumb" aria-label="Brotkrumen">
      {items.map((it, i) => (
        <span key={it.label} style={{ display: 'contents' }}>
          {it.to ? <Link to={it.to}>{it.label}</Link> : <span style={{ color: 'var(--ink)' }}>{it.label}</span>}
          {i < items.length - 1 && <span aria-hidden="true">›</span>}
        </span>
      ))}
    </nav>
  );
}

export function KeyValue({ k, v }) {
  return (
    <div className="kv">
      <span className="kv__k">{k}</span>
      <span className="kv__v">{v}</span>
    </div>
  );
}

export function Footer() {
  return (
    <div className="container footer">
      <span>Schemas föderiert aus I14Y · basierend auf der Vertrauensinfrastruktur swiyu</span>
      <span className="footer__brand">
        <img src={logo.viandar} alt="" />
        <span>
          VIANDAR Consulting · Viandar GmbH · Giassa 7 · 7482 Bergün ·{' '}
          <a href="mailto:reto@viandar-consulting.ch">reto@viandar-consulting.ch</a>
        </span>
      </span>
    </div>
  );
}
