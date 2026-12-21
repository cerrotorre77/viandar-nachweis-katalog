import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  IconQr, IconClipboard, IconGear, IconChevron, IconDots, IconClose, IconCheck, IconShield,
} from '../components/Icons.jsx';
import logo from '../assets.js';
import { WALLET_ITEMS, getWalletItem } from '../data/walletSim.js';
import CheckDemo from '../components/CheckDemo.jsx';

/** Kürzel des Ausstellers für das runde Zeichen auf der Detailkarte. */
function initials(name = '') {
  const words = name.replace(/[^\p{L}\p{N} ]/gu, ' ').split(/\s+/).filter(Boolean);
  if (words.length === 0) return ', ';
  if (words.length === 1) return words[0].slice(0, 3).toUpperCase();
  return (words[0][0] + words[1][0]).toUpperCase();
}

function WalletBrand({ onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      style={{ border: 'none', background: 'transparent', padding: 0, textAlign: 'left', display: 'flex', flexDirection: 'column', gap: 3 }}
      aria-label="Heidi Wallet. Übersicht"
    >
      <img src={logo.heidi} alt="" style={{ width: 32, height: 37, objectFit: 'contain' }} />
      <span className="wallet-word">Heidi</span>
      <span className="wallet-sub">WALLET</span>
    </button>
  );
}

function HomeScreen({ onOpenList }) {
  const peek = WALLET_ITEMS.slice(0, 3);

  return (
    <div className="phone__screen wallet-home">
      <span className="wallet-home__facet" aria-hidden="true" />
      <span className="wallet-home__facet wallet-home__facet--low" aria-hidden="true" />

      <div style={{ position: 'relative', padding: '26px 24px 0', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <WalletBrand onClick={onOpenList} />
        <div style={{ display: 'flex', gap: 10, paddingTop: 6 }}>
          <button type="button" className="wallet-icon-btn" aria-label="Aktivitäten"><IconClipboard size={20} /></button>
          <button type="button" className="wallet-icon-btn" aria-label="Einstellungen"><IconGear size={20} /></button>
        </div>
      </div>

      <div style={{ position: 'relative', padding: '26px 24px 0', display: 'flex', flexDirection: 'column', flexGrow: 1, minHeight: 0 }}>
        <div aria-hidden="true" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          {peek.map((c, i) => (
            <span
              key={c.id}
              className="wallet-card-peek"
              style={{ width: 300 + i * 28, background: c.bg, marginTop: i === 0 ? 0 : -14 }}
            />
          ))}
        </div>

        <button
          type="button"
          className="wallet-glass"
          onClick={onOpenList}
          style={{ marginTop: -12, border: 'none', textAlign: 'left' }}
        >
          <svg width="62" height="50" viewBox="0 0 62 50" fill="none" aria-hidden="true">
            <rect x="2" y="4" width="46" height="33" rx="6" fill="#fff" stroke="#d7d7d7" strokeWidth="1.6" />
            <rect x="10" y="12" width="14" height="14" rx="3" fill="#d7d7d7" />
            <path d="M30 14h12M30 20h12M30 26h7" stroke="#d7d7d7" strokeWidth="2.6" strokeLinecap="round" />
            <circle cx="46" cy="34" r="13" fill="#6e6e6e" />
            <rect x="41" y="33" width="10" height="8" rx="1.8" fill="#fff" />
            <path d="M43.5 33v-2a2.5 2.5 0 0 1 5 0v2" stroke="#fff" strokeWidth="1.6" fill="none" />
          </svg>
          <span style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            <span style={{ fontSize: 27, fontWeight: 600, letterSpacing: '-0.7px', color: '#0a0a0a' }}>
              {WALLET_ITEMS.length} Nachweise
            </span>
            <span style={{ fontSize: 16, color: '#686868' }}>Ihre digitalen Nachweise</span>
          </span>
        </button>

        <div className="wallet-faq" style={{ marginTop: 14 }}>
          <span style={{ flexGrow: 1, display: 'flex', flexDirection: 'column', gap: 3 }}>
            <span style={{ fontSize: 21, fontWeight: 600, letterSpacing: '-0.4px', color: '#fff' }}>FAQ &amp; Demo</span>
            <span style={{ fontSize: 14.5, color: '#cfcfcf' }}>So funktionierts</span>
          </span>
          <span style={{ color: '#fff', display: 'flex' }}><IconChevron size={20} /></span>
        </div>
      </div>

      <div style={{ position: 'relative', padding: '0 24px 34px', display: 'flex', justifyContent: 'center' }}>
        <button type="button" className="wallet-scan">
          <IconQr size={26} /> SCANNEN
        </button>
      </div>
    </div>
  );
}

function ListScreen({ onBack, onOpen }) {
  return (
    <div className="phone__screen wallet-home">
      <span className="wallet-home__facet" aria-hidden="true" />

      <div style={{ position: 'relative', padding: '26px 24px 0', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <WalletBrand onClick={onBack} />
        <div style={{ display: 'flex', gap: 10, paddingTop: 6 }}>
          <button type="button" className="wallet-icon-btn" aria-label="Aktivitäten"><IconClipboard size={20} /></button>
          <button type="button" className="wallet-icon-btn" aria-label="Einstellungen"><IconGear size={20} /></button>
        </div>
      </div>

      <div style={{ position: 'relative', flexGrow: 1, minHeight: 0, padding: '22px 16px 0', overflowY: 'auto' }}>
        <div style={{ display: 'flex', flexDirection: 'column', paddingBottom: 20 }}>
          {WALLET_ITEMS.map((c, i) => (
            <button
              key={c.id}
              type="button"
              onClick={() => onOpen(c.id)}
              style={{
                background: c.bg,
                color: c.fg,
                border: 'none',
                textAlign: 'left',
                borderRadius: 18,
                padding: '13px 18px 24px',
                marginTop: i === 0 ? 0 : -12,
                boxShadow: '0 -2px 8px rgba(23, 23, 23,0.08)',
                position: 'relative',
                zIndex: i + 1,
                cursor: 'pointer',
              }}
            >
              <div style={{ fontSize: 18, fontWeight: 600, letterSpacing: '-0.3px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {c.name}
              </div>
              <div style={{ fontSize: 13.5, opacity: 0.75 }}>{c.holder}</div>
            </button>
          ))}
        </div>
      </div>

      <div style={{ position: 'relative', padding: '0 24px 30px', display: 'flex', justifyContent: 'flex-end' }}>
        <button
          type="button"
          aria-label="Scannen"
          style={{ width: 62, height: 62, borderRadius: 999, border: 'none', background: '#0a0a0a', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
        >
          <IconQr size={26} />
        </button>
      </div>
    </div>
  );
}

/** Detailsicht der Heidi Wallet, für jeden Nachweis dieselbe Struktur. */
function DetailScreen({ item, onBack }) {
  if (!item) return null;

  return (
    <div className="phone__screen studi-screen">
      <div style={{ padding: '26px 20px 16px', display: 'flex', alignItems: 'center', gap: 12 }}>
        <button type="button" className="studi-round-btn" aria-label="Weitere Optionen" style={{ color: '#5a6b7a' }}>
          <IconDots size={18} />
        </button>
        <span style={{ flexGrow: 1, textAlign: 'center', fontSize: 16.5, fontWeight: 600, letterSpacing: '-0.3px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
          {item.name}
        </span>
        <button type="button" className="studi-round-btn" aria-label="Schliessen" onClick={onBack} style={{ color: '#5a6b7a' }}>
          <IconClose size={17} />
        </button>
      </div>

      <div style={{ padding: '0 20px 8px', display: 'flex', flexDirection: 'column', gap: 16, flexGrow: 1, minHeight: 0, overflowY: 'auto' }}>
        <section className="studi-card" style={{ background: item.bg, color: item.fg }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
              <span style={{ fontSize: 16.5, fontWeight: 500, letterSpacing: '-0.2px' }}>{item.name}</span>
              <span style={{ fontSize: 15, opacity: 0.8 }}>{item.holder}</span>
            </div>
            <span className="eth-mark" style={{ fontSize: 13, flexShrink: 0, opacity: 0.85 }}>
              {initials(item.issuer)}
            </span>
          </div>
          <span
            className="studi-valid"
            style={{ borderColor: item.fg === '#fff' ? 'rgba(255,255,255,0.6)' : 'rgba(23, 23, 23,0.3)' }}
          >
            <IconCheck size={14} /> {item.status === 'live' ? 'Gültig' : 'Simuliert'}
          </span>
        </section>

        <section className="studi-fields">
          {item.fields.map((f) => (
            <div key={f.label} className="studi-field">
              <span className="studi-field__k">{f.label}</span>
              <span className="studi-field__v">{f.value}</span>
            </div>
          ))}
        </section>

        <section style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <span style={{ fontSize: 15, color: '#78899a' }}>Ausgestellt von</span>
          <div style={{ padding: '14px 18px', borderRadius: 20, background: '#fff', display: 'flex', alignItems: 'center', gap: 14 }}>
            <span
              className="eth-mark"
              style={{ width: 42, height: 42, borderRadius: 999, background: '#eff3fc', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, flexShrink: 0 }}
            >
              {initials(item.issuer)}
            </span>
            <span style={{ fontSize: 16, fontWeight: 500 }}>{item.issuer}</span>
          </div>
          <div style={{ padding: '14px 18px', borderRadius: 20, background: '#fff', display: 'flex', alignItems: 'center', gap: 14 }}>
            <span style={{ color: '#5e5e5e', flexShrink: 0, margin: '0 11px', display: 'flex' }}><IconShield size={20} /></span>
            <span style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <span style={{ fontSize: 15, fontWeight: 500 }}>Auf swiyu verifizierbar</span>
              <span style={{ fontSize: 12.5, color: '#78899a' }}>{item.schema}</span>
            </span>
          </div>
          {!item.fromSchema && (
            <span style={{ fontSize: 12, lineHeight: 1.5, color: '#78899a' }}>
              Für diesen Nachweis führt der Katalog noch keine Attribute, die Felder sind erfunden
              und zeigen nur, wie er in der Wallet aussehen könnte.
            </span>
          )}
        </section>
      </div>

      <div style={{ padding: '18px 20px 30px' }}>
        <button type="button" className="btn" style={{ width: '100%', height: 54, background: '#5e5e5e' }}>
          Vorweisen
        </button>
      </div>
    </div>
  );
}

/* ----------------------------------------------------------------
   swiyu Wallet, dieselben Inhalte im Erscheinungsbild des Bundes.
   ---------------------------------------------------------------- */

function SwiyuBar({ onHome }) {
  return (
    <div className="swiyu-bar">
      <button
        type="button"
        onClick={onHome}
        aria-label="swiyu. Übersicht"
        style={{ border: 'none', background: 'transparent', padding: 0, display: 'flex', alignItems: 'center', gap: 11 }}
      >
        <span className="swiyu-flag" aria-hidden="true" />
        <span className="swiyu-word">swiyu</span>
      </button>
      <button type="button" aria-label="Einstellungen" style={{ border: 'none', background: 'transparent', color: '#111', display: 'flex', padding: 0 }}>
        <IconGear size={22} />
      </button>
    </div>
  );
}

function SwiyuTabs({ onGo }) {
  const tabs = [
    ['home', 'Nachweise', <IconClipboard size={21} />],
    ['scan', 'Scannen', <IconQr size={21} />],
    ['activity', 'Aktivitäten', <IconShield size={21} />],
  ];
  return (
    <div className="swiyu-tabbar">
      {tabs.map(([k, label, icon]) => (
        <button
          key={k}
          type="button"
          className={`swiyu-tab${k === 'home' ? ' is-on' : ''}`}
          onClick={() => (k === 'home' ? onGo('home') : undefined)}
        >
          {icon}
          {label}
        </button>
      ))}
    </div>
  );
}

function SwiyuHome({ onOpenList, onGo }) {
  return (
    <div className="phone__screen swiyu-screen">
      <SwiyuBar onHome={onOpenList} />

      <div style={{ padding: '22px 22px 0', display: 'flex', flexDirection: 'column', gap: 16, flexGrow: 1, minHeight: 0 }}>
        <span className="swiyu-h">Meine Nachweise</span>

        <button type="button" className="swiyu-tile" onClick={onOpenList}>
          <span style={{ fontSize: 31, fontWeight: 700, letterSpacing: '-0.9px' }}>
            {WALLET_ITEMS.length} Nachweise
          </span>
          <span style={{ fontSize: 14.5, color: '#767676' }}>Alle anzeigen</span>
        </button>

        <div style={{ background: '#fff', border: '1px solid #e0e0e0' }}>
          {[
            ['Nachweis hinzufügen', 'QR-Code einer Stelle scannen'],
            ['So funktioniert swiyu', 'Hilfe und häufige Fragen'],
          ].map(([t, sub], i) => (
            <div
              key={t}
              style={{
                padding: '15px 17px', display: 'flex', alignItems: 'center', gap: 12,
                borderTop: i === 0 ? 'none' : '1px solid #e0e0e0',
              }}
            >
              <span style={{ display: 'flex', flexDirection: 'column', gap: 2, flexGrow: 1 }}>
                <span style={{ fontSize: 15.5, fontWeight: 500 }}>{t}</span>
                <span style={{ fontSize: 13, color: '#767676' }}>{sub}</span>
              </span>
              <span style={{ color: '#dc0018', display: 'flex' }}><IconChevron size={19} /></span>
            </div>
          ))}
        </div>

        <div style={{ marginTop: 'auto', paddingBottom: 18 }}>
          <button type="button" className="swiyu-btn">
            <IconQr size={21} /> QR-Code scannen
          </button>
        </div>
      </div>

      <SwiyuTabs onGo={onGo} />
    </div>
  );
}

function SwiyuList({ onOpen, onGo }) {
  return (
    <div className="phone__screen swiyu-screen">
      <SwiyuBar onHome={() => onGo('home')} />

      <div style={{ padding: '22px 22px 0', display: 'flex', flexDirection: 'column', gap: 14, flexGrow: 1, minHeight: 0, overflowY: 'auto' }}>
        <span className="swiyu-h">Alle Nachweise</span>
        <div style={{ display: 'flex', flexDirection: 'column', paddingBottom: 16 }}>
          {WALLET_ITEMS.map((c) => (
            <button
              key={c.id}
              type="button"
              className="swiyu-cred"
              onClick={() => onOpen(c.id)}
              style={{ cursor: 'pointer' }}
            >
              <span className="swiyu-cred__dot" style={{ background: c.bg }} aria-hidden="true" />
              <span style={{ display: 'flex', flexDirection: 'column', gap: 2, flexGrow: 1, minWidth: 0 }}>
                <span style={{ fontSize: 15.5, fontWeight: 500, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {c.name}
                </span>
                <span style={{ fontSize: 13, color: '#767676' }}>{c.holder}</span>
              </span>
              <span style={{ color: '#dc0018', display: 'flex' }}><IconChevron size={19} /></span>
            </button>
          ))}
        </div>
      </div>

      <SwiyuTabs onGo={onGo} />
    </div>
  );
}

function SwiyuDetail({ item, onBack }) {
  if (!item) return null;

  return (
    <div className="phone__screen swiyu-screen">
      <div className="swiyu-bar" style={{ paddingBottom: 14 }}>
        <button
          type="button"
          onClick={onBack}
          aria-label="Zurück"
          style={{ border: 'none', background: 'transparent', padding: 0, display: 'flex', alignItems: 'center', gap: 8, color: '#dc0018' }}
        >
          <span style={{ display: 'flex', transform: 'rotate(180deg)' }}><IconChevron size={20} /></span>
          <span style={{ fontSize: 15.5, fontWeight: 500 }}>Nachweise</span>
        </button>
        <button type="button" aria-label="Weitere Optionen" style={{ border: 'none', background: 'transparent', color: '#111', display: 'flex', padding: 0 }}>
          <IconDots size={20} />
        </button>
      </div>

      <div style={{ padding: '20px 22px 8px', display: 'flex', flexDirection: 'column', gap: 18, flexGrow: 1, minHeight: 0, overflowY: 'auto' }}>
        <div className="stack" style={{ gap: 9 }}>
          <span className="swiyu-h">{item.name}</span>
          <span style={{ fontSize: 15, color: '#767676' }}>{item.holder} · {item.issuer}</span>
          <span className="swiyu-valid">
            <IconCheck size={14} /> {item.status === 'live' ? 'Gültig' : 'Simuliert'}
          </span>
        </div>

        <div style={{ background: '#fff', border: '1px solid #e0e0e0', padding: '2px 17px' }}>
          {item.fields.map((f) => (
            <div key={f.label} className="swiyu-row">
              <span className="swiyu-row__k">{f.label}</span>
              <span className="swiyu-row__v">{f.value}</span>
            </div>
          ))}
        </div>

        <div className="stack" style={{ gap: 8 }}>
          <span style={{ fontSize: 12.5, color: '#767676', textTransform: 'uppercase', letterSpacing: '1px' }}>
            Ausgestellt von
          </span>
          <div style={{ background: '#fff', border: '1px solid #e0e0e0', padding: '15px 17px', display: 'flex', flexDirection: 'column', gap: 4 }}>
            <span style={{ fontSize: 15.5, fontWeight: 500 }}>{item.issuer}</span>
            <span style={{ fontSize: 13, color: '#767676' }}>{item.schema} · auf swiyu verifizierbar</span>
          </div>
        </div>
      </div>

      <div style={{ padding: '14px 22px 30px', display: 'flex', flexDirection: 'column', gap: 10 }}>
        <button type="button" className="swiyu-btn">Vorweisen</button>
        <button type="button" className="swiyu-btn swiyu-btn--ghost" onClick={onBack}>Zurück</button>
      </div>
    </div>
  );
}

export default function WalletPage() {
  const [screen, setScreen] = useState('home');
  const [selected, setSelected] = useState(WALLET_ITEMS[0]?.id);

  const item = getWalletItem(selected);
  const open = (id) => { setSelected(id); setScreen('detail'); };

  return (
    <>
      <div className="stack" style={{ gap: 9 }}>
        <span className="eyebrow eyebrow--teal">Wallet-Sicht</span>
        <h1 style={{ fontSize: 30 }}>So sehen die Nachweise für die Halterin aus</h1>
      </div>

      <div className="filter-row">
        {[
          ['home', 'Übersicht'],
          ['list', 'Nachweise'],
          ['detail', 'Detailsicht'],
        ].map(([k, label]) => (
          <button key={k} type="button" className="filter" aria-pressed={screen === k} onClick={() => setScreen(k)}>
            {label}
          </button>
        ))}
        <Link to={`/nachweise/${selected}`} style={{ marginLeft: 'auto', fontSize: 13.5, fontWeight: 500 }}>
          Zum Katalogeintrag von {item?.name} →
        </Link>
      </div>

      {screen === 'detail' && (
        <div className="wallet-picker" role="group" aria-label="Nachweis wählen">
          {WALLET_ITEMS.map((c) => (
            <button
              key={c.id}
              type="button"
              className="filter"
              aria-pressed={selected === c.id}
              onClick={() => setSelected(c.id)}
            >
              {c.name}
            </button>
          ))}
        </div>
      )}

      <div className="wallet-stage">
        <div className="wallet-col">
          <span className="wallet-col__head">
            <img src={logo.heidi} alt="" />
            <span style={{ fontSize: 14, fontWeight: 600 }}>Beispiel: Heidi Wallet</span>
            <span className="meta" style={{ fontSize: 12.5 }}>· Ubique</span>
          </span>
          <div className="phone">
            {screen === 'home' && <HomeScreen onOpenList={() => setScreen('list')} />}
            {screen === 'list' && <ListScreen onBack={() => setScreen('home')} onOpen={open} />}
            {screen === 'detail' && <DetailScreen item={item} onBack={() => setScreen('list')} />}
          </div>
        </div>

        <div className="wallet-col">
          <span className="wallet-col__head">
            <span className="swiyu-flag" style={{ width: 17, height: 17 }} aria-hidden="true" />
            <span style={{ fontSize: 14, fontWeight: 600 }}>swiyu Wallet</span>
            <span className="meta" style={{ fontSize: 12.5 }}>· Bund</span>
          </span>
          <div className="phone">
            {screen === 'home' && <SwiyuHome onOpenList={() => setScreen('list')} onGo={setScreen} />}
            {screen === 'list' && <SwiyuList onOpen={open} onGo={setScreen} />}
            {screen === 'detail' && <SwiyuDetail item={item} onBack={() => setScreen('list')} />}
          </div>
        </div>
      </div>

      <CheckDemo />

    </>
  );
}
