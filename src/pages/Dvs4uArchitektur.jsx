import { useState } from 'react';
import { Breadcrumb } from '../components/Common.jsx';
import { IconChevron } from '../components/Icons.jsx';
import logo from '../assets.js';
import {
  ARCH_SOURCE, COVER, ROLES, PLATFORMS, LAYERS, CONCEPTS, DRIVER, MODEL_GAPS, USE_CASES, VISION, FLOWS,
} from '../data/dvs4uArch.js';

function CoverDot({ c }) {
  return <span className={`ar-dot ar-dot--${c}`} title={COVER[c].label} aria-hidden="true" />;
}

function CoverTag({ c }) {
  return <span className={`ar-tag ar-tag--${c}`}>{COVER[c].label}</span>;
}

function Layer({ layer, show, sel, setSel }) {
  const active = layer.items.find((it) => it.id === sel);
  return (
    <div className={`ar-layer ar-layer--${layer.id}`}>
      <div className="ar-layer__head">
        <div className="stack" style={{ gap: 2 }}>
          <span className="ar-layer__t">{layer.title}</span>
          {layer.subtitle && <span className="meta" style={{ fontSize: 12 }}>{layer.subtitle}</span>}
        </div>
        <div className="ar-layer__meta">
          {layer.roles.map((r) => <span key={r} className={`ar-role ar-role--${r}`}>{ROLES[r].label}</span>)}
          {layer.platforms.map((p) => <span key={p} className="ar-plat">{PLATFORMS[p].label}</span>)}
        </div>
      </div>
      {layer.doc && <p className="meta ar-layer__doc">{layer.doc}</p>}
      <div className="ar-items">
        {layer.items.map((it) => (
          <button
            key={it.id}
            type="button"
            className={`ar-item${sel === it.id ? ' is-on' : ''}${show ? ` ar-item--${it.cover}` : ''}`}
            aria-expanded={sel === it.id}
            onClick={() => setSel(sel === it.id ? null : it.id)}
          >
            {show && <CoverDot c={it.cover} />}
            <span className="stack" style={{ gap: 1, alignItems: 'flex-start', minWidth: 0 }}>
              <span className="ar-item__n">{it.name}</span>
              <span className="ar-item__k">{it.type}</span>
            </span>
          </button>
        ))}
      </div>
      {active && (
        <div className="ar-detail">
          <div className="stack" style={{ gap: 4 }}>
            <span className="eyebrow">Im Modell</span>
            <p style={{ fontSize: 13.5, lineHeight: 1.55 }}>{active.doc}</p>
          </div>
          <div className="stack" style={{ gap: 6 }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span className="eyebrow eyebrow--teal">Heidi4Gov</span>
              <CoverTag c={active.cover} />
            </span>
            <p style={{ fontSize: 13.5, lineHeight: 1.55 }}>{active.note}</p>
          </div>
        </div>
      )}
    </div>
  );
}

function Diagram() {
  const [show, setShow] = useState(true);
  const [sel, setSel] = useState(null);
  return (
    <section className="card" style={{ gap: 16 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap', alignItems: 'flex-end' }}>
        <div className="stack" style={{ gap: 6, flex: '1 1 380px', minWidth: 0 }}>
          <span className="eyebrow">Schaubild</span>
          <h2 style={{ fontSize: 22 }}>{ARCH_SOURCE.view}</h2>
          <p className="meta" style={{ fontSize: 14, lineHeight: 1.55 }}>
            Sechs Ebenen von oben nach unten, wie im Modell. Links stehen die Beteiligten, rechts die Plattformen. Ein Klick auf ein Element zeigt die Beschreibung aus dem Modell und die Einschätzung für Heidi4Gov.
          </p>
        </div>
        <label className="ar-switch">
          <input type="checkbox" checked={show} onChange={(e) => setShow(e.target.checked)} />
          <span>Abdeckung am Beispiel Heidi4Gov</span>
        </label>
      </div>

      {show && (
        <div className="ar-legend">
          {Object.keys(COVER).map((c) => (
            <span key={c} className="ar-legend__i"><CoverDot c={c} /> {COVER[c].label}</span>
          ))}
        </div>
      )}

      <div className="ar-concepts">
        {CONCEPTS.map((c) => (
          <div key={c.name + c.to} className="ar-concept">
            <span className="ar-chip">{c.name}</span>
            <span className="ar-concept__rel">{c.rel}</span>
            <span className="ar-chip">{c.to}</span>
            <span className="meta" style={{ fontSize: 12 }}>{c.note}</span>
          </div>
        ))}
        <div className="ar-concept ar-concept--driver">
          {show && <CoverDot c={DRIVER.cover} />}
          <span className="ar-chip ar-chip--driver">Treiber: {DRIVER.name}</span>
          <span className="meta" style={{ fontSize: 12 }}>{DRIVER.rel}</span>
        </div>
      </div>

      <div className="ar-grid">
        <div className="ar-stack">
          {LAYERS.map((l) => <Layer key={l.id} layer={l} show={show} sel={sel} setSel={setSel} />)}
        </div>
        <aside className="ar-aside">
          <div className="ar-box">
            <span className="eyebrow">Beteiligte</span>
            {Object.entries(ROLES).map(([k, r]) => (
              <div key={k} className="ar-box__row">
                <span className={`ar-role ar-role--${k}`}>{r.label}</span>
                <span className="meta" style={{ fontSize: 12.5 }}>{r.text}</span>
              </div>
            ))}
          </div>
          <div className="ar-box">
            <span className="eyebrow">Plattformen</span>
            {Object.values(PLATFORMS).map((p) => (
              <div key={p.label} className="stack" style={{ gap: 2 }}>
                <span className="ar-plat" style={{ alignSelf: 'flex-start' }}>{p.label}</span>
                <span className="meta" style={{ fontSize: 12.5, lineHeight: 1.5 }}>{p.text}</span>
              </div>
            ))}
          </div>
          <div className="ar-box ar-box--vision">
            <span className="eyebrow">Architektur Vision 2050</span>
            <ol className="ar-vision">
              {VISION.map((v) => (
                <li key={v.name}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 6, fontWeight: 600, fontSize: 13.5 }}>
                    {show && v.cover && <CoverDot c={v.cover} />}
                    {v.name}
                  </span>
                  <span className="meta" style={{ fontSize: 12 }}>{v.text}</span>
                  {v.maps && <span style={{ fontSize: 12, color: 'var(--teal-ink)' }}>DVS4U: {v.maps}</span>}
                </li>
              ))}
            </ol>
          </div>
        </aside>
      </div>

      <div className="stack" style={{ gap: 8 }}>
        <span className="eyebrow">Wichtigste Beziehungen</span>
        <ol className="ar-flows">{FLOWS.map((f) => <li key={f}>{f}</li>)}</ol>
      </div>
    </section>
  );
}

function Gaps() {
  const all = LAYERS.flatMap((l) => l.items.map((it) => ({ ...it, layer: l.title })));
  const gaps = all.filter((x) => x.cover === 'gap');
  const part = all.filter((x) => x.cover === 'teil');
  const count = (c) => all.filter((x) => x.cover === c).length;
  return (
    <section className="card" style={{ gap: 18 }}>
      <div className="stack" style={{ gap: 6 }}>
        <span className="eyebrow eyebrow--teal">Abgleich am Beispiel Heidi4Gov</span>
        <h2 style={{ fontSize: 22 }}>Lücken eines Betriebsangebots</h2>
        <p className="meta" style={{ fontSize: 14, lineHeight: 1.55, maxWidth: '80ch' }}>
          Einschätzung von VIANDAR Consulting am Beispiel des Betriebsangebots Heidi4Gov von Ubique, Entwurf. Von {all.length} Elementen der Sicht deckt Heidi4Gov {count('ja')} ab, {count('teil')} teilweise. {count('gap')} sind Lücken. {count('aussen')} bleiben Aufgabe des Kantons oder des Bundes.
        </p>
      </div>

      <div className="ar-bar" aria-hidden="true">
        {['ja', 'teil', 'gap', 'aussen'].map((c) => (
          <span key={c} className={`ar-bar__s ar-bar__s--${c}`} style={{ flex: count(c) }} />
        ))}
      </div>

      <div className="grid grid-2">
        {[['Lücken', gaps, 'gap'], ['Teilweise abgedeckt', part, 'teil']].map(([t, list, c]) => (
          <div key={t} className="stack" style={{ gap: 10 }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}><CoverDot c={c} /> <strong style={{ fontSize: 16 }}>{t}</strong></span>
            {list.map((x) => (
              <div key={x.id} className={`ar-gap ar-gap--${c}`}>
                <span className="meta" style={{ fontSize: 11.5, letterSpacing: 0.4, textTransform: 'uppercase' }}>{x.layer}</span>
                <span style={{ fontWeight: 600, fontSize: 15 }}>{x.name}</span>
                <span className="meta" style={{ fontSize: 13.5, lineHeight: 1.55 }}>{x.note}</span>
              </div>
            ))}
          </div>
        ))}
      </div>

      <div className="stack" style={{ gap: 10 }}>
        <span className="eyebrow">Anwendungsfälle aus dem Modell</span>
        <div className="ar-uc">
          {USE_CASES.map((u) => (
            <div key={u.name} className="ar-uc__row">
              <CoverDot c={u.cover} />
              <span style={{ fontWeight: 600, fontSize: 14 }}>{u.name}</span>
              <span className="meta" style={{ fontSize: 13.5, lineHeight: 1.5 }}>{u.note}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="stack" style={{ gap: 10 }}>
        <span className="eyebrow">Offene Punkte, die das Modell selbst als Lücke führt</span>
        <div className="grid grid-3">
          {MODEL_GAPS.map((g) => (
            <div key={g.name} className="card card--sm" style={{ gap: 6 }}>
              <span style={{ fontWeight: 600, fontSize: 14.5 }}>{g.name}</span>
              <span className="meta" style={{ fontSize: 13, lineHeight: 1.5 }}>{g.doc}</span>
              <span style={{ fontSize: 13, lineHeight: 1.5, color: 'var(--teal-ink)' }}>{g.chance}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Dvs4uArchitektur() {
  return (
    <>
      <Breadcrumb items={[{ label: 'Standardisierung', to: '/standardisierung' }, { label: 'DVS4U', to: '/dvs4u' }, { label: 'Architektur' }]} />

      <section className="hero">
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 36, flexWrap: 'wrap', alignItems: 'flex-start' }}>
          <div className="stack hero__text" style={{ gap: 14 }}>
            <span className="eyebrow eyebrow--light">Summary</span>
            <h1>DVS4U in der Gesamtarchitektur</h1>
            <p>{ARCH_SOURCE.doc} Diese Seite zeigt die Sicht übersichtlich und gleicht sie mit einem Betriebsangebot ab, am Beispiel Heidi4Gov von Ubique.</p>
          </div>
          <div className="stack" style={{ gap: 9, alignItems: 'flex-end', flexShrink: 0 }}>
            <img src={logo.dvs} alt="Digitale Verwaltung Schweiz" style={{ height: 46, background: '#fff', borderRadius: 12, padding: '7px 11px' }} />
          </div>
        </div>
      </section>

      <Diagram />

      <Gaps />

      <section className="card card--sm" style={{ gap: 6 }}>
        <span className="eyebrow">Quelle</span>
        <p className="meta" style={{ fontSize: 13.5, lineHeight: 1.55 }}>
          Architekturmodell der DVS Architektur-Arbeitsgruppe, Sicht «{ARCH_SOURCE.view}», {ARCH_SOURCE.phase}. Stand des Repositorys {ARCH_SOURCE.stand}, Lizenz Apache 2.0. Beschreibungen gekürzt.
        </p>
        <span style={{ display: 'flex', gap: 16, flexWrap: 'wrap', fontSize: 14 }}>
          <a href={ARCH_SOURCE.url} target="_blank" rel="noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>Sicht im Architekturmodell <IconChevron size={14} /></a>
          <a href={ARCH_SOURCE.repo} target="_blank" rel="noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>Repository auf GitHub <IconChevron size={14} /></a>
        </span>
      </section>
    </>
  );
}
