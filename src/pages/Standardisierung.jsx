import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useViewMode } from '../components/ViewMode.jsx';
import logo from '../assets.js';
import { Breadcrumb } from '../components/Common.jsx';
import { IconCheck, IconChevron } from '../components/Icons.jsx';
import {
  AMBITION_LEVELS,
  CONTEXT,
  I14Y_STATES,
  ISVC_RECS,
  PHASES,
  ROLES,
  VC_HELPS,
} from '../data/standardisierung.js';

const TONE = {
  'teal-light': 'var(--teal-light)',
  teal: 'var(--teal)',
  green: 'var(--green)',
};

function StateTrack({ active }) {
  return (
    <div className="state-track">
      {I14Y_STATES.map((s, i) => {
        const on = active ? I14Y_STATES.findIndex((x) => x.id === active) >= i : true;
        return (
          <div key={s.id} className={`state-track__step${on ? ' is-on' : ''}`}>
            <span className="state-track__dot" />
            <span className="state-track__label">{s.label}</span>
            <span className="state-track__note">{s.note}</span>
          </div>
        );
      })}
    </div>
  );
}

function Phase({ p, expert }) {
  const state = p.state ? I14Y_STATES.find((s) => s.id === p.state) : null;
  return (
    <article className="phase">
      <div className="phase__rail">
        <span className="phase__num">{p.n}</span>
      </div>
      <div className="card phase__body">
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 14, alignItems: 'flex-start', flexWrap: 'wrap' }}>
          <h3 style={{ fontSize: 18, fontWeight: 600, letterSpacing: '-0.2px' }}>{p.title}</h3>
          <span className="badge badge--neutral">{p.lead}</span>
        </div>

        <p style={{ fontSize: 14.5, lineHeight: 1.6, color: 'var(--ink-2)' }}>
          {expert ? p.detail : p.plain}
        </p>

        {expert && (
          <div className="chip-row">
            {p.actors.map((a) => (
              <span key={a} className="chip" style={{ fontSize: 12 }}>{a}</span>
            ))}
          </div>
        )}

        <div className="phase__result">
          <span style={{ color: 'var(--teal-ink)', flexShrink: 0, display: 'flex' }}><IconCheck size={16} /></span>
          <span style={{ fontSize: 13, color: 'var(--ink-2)' }}>{p.result}</span>
          {state && (
            <span className="badge badge--live" style={{ marginLeft: 'auto' }}>I14Y · {state.label}</span>
          )}
        </div>
      </div>
    </article>
  );
}

/** Empfehlungen an die AGr iSVC: Grundsatzfragen für alle Nachweise. */
function IsvcRecs() {
  const r = ISVC_RECS;
  return (
    <section className="card isvc" id="isvc" style={{ gap: 18 }}>
      <div className="stack" style={{ gap: 6 }}>
        <span className="eyebrow eyebrow--teal">{r.eyebrow}</span>
        <h2 style={{ fontSize: 22 }}>{r.title}</h2>
        <p className="meta" style={{ maxWidth: '82ch', fontSize: 14.5, lineHeight: 1.6 }}>{r.lead}</p>
        <span className="isvc__status">{r.status}</span>
      </div>
      {r.items.map((it, i) => (
        <div key={it.id} className="isvc__item" id={`isvc-${it.id}`}>
          <div style={{ display: 'flex', gap: 12, alignItems: 'baseline' }}>
            <span className="isvc__n">{i + 1}</span>
            <h3 style={{ fontSize: 18 }}>{it.title}</h3>
          </div>
          <p style={{ fontSize: 14, lineHeight: 1.6, maxWidth: '82ch' }}>{it.problem}</p>
          {it.roles && (
            <div className="grid grid-2">
              {it.roles.map((x) => (
                <div key={x.k} className="isvc__box">
                  <span className="isvc__k">{x.k}</span>
                  <span className="meta" style={{ fontSize: 13.5, lineHeight: 1.55 }}>{x.v}</span>
                </div>
              ))}
            </div>
          )}
          {it.options && (
            <div className="stack" style={{ gap: 8 }}>
              <span className="eyebrow">Lösungswege</span>
              <div className="grid grid-2">
                {it.options.map((o) => (
                  <div key={o.title} className="isvc__box">
                    <span style={{ fontWeight: 600, fontSize: 14.5 }}>{o.title}</span>
                    <span className="meta" style={{ fontSize: 13.5, lineHeight: 1.55 }}>{o.text}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
          {it.envelope && (
            <div className="grid grid-2" style={{ alignItems: 'start' }}>
              <div className="stack" style={{ gap: 8 }}>
                <span className="eyebrow">Felder der Hülle in SD-JWT VC</span>
                <dl className="isvc__dl">
                  {it.envelope.map((e) => <div key={e.k}><dt className="mono">{e.k}</dt><dd>{e.v}</dd></div>)}
                </dl>
              </div>
              <div className="stack" style={{ gap: 8 }}>
                <span className="eyebrow">Ausstelldatum, heute mehrfach definiert</span>
                <dl className="isvc__dl">
                  {it.duplicates.map((e) => (
                    <div key={e.where}>
                      <dt>{e.where}</dt>
                      <dd>{e.name && <span className="mono">{e.name} </span>}<span className="meta" style={{ fontSize: 12 }}>{e.note}</span></dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          )}
          {it.example && (
            <div className="stack isvc__ex" style={{ gap: 12 }}>
              <span style={{ fontWeight: 600, fontSize: 15.5 }}>{it.example.title}</span>
              <p className="meta" style={{ fontSize: 13.5, lineHeight: 1.6, maxWidth: '82ch' }}>{it.example.lead}</p>
              <div className="grid grid-3">
                {it.example.variants.map((v) => (
                  <div key={v.n} className={`isvc__box${v.tag ? ' isvc__box--on' : ''}`}>
                    <span style={{ display: 'flex', justifyContent: 'space-between', gap: 8, alignItems: 'center' }}>
                      <span className="isvc__n" style={{ width: 24, height: 24, fontSize: 12 }}>{v.n}</span>
                      {v.tag && <span className="isvc__status" style={{ background: 'var(--green-bg)', color: 'var(--green-ink)' }}>{v.tag}</span>}
                    </span>
                    <span style={{ fontWeight: 600, fontSize: 14.5 }}>{v.title}</span>
                    <dl className="isvc__mini">
                      <div><dt>Im Register</dt><dd>{v.register}</dd></div>
                      <div><dt>Wallet zeigt</dt><dd>{v.wallet}</dd></div>
                      <div><dt>Vorteil</dt><dd>{v.pro}</dd></div>
                      <div><dt>Nachteil</dt><dd>{v.con}</dd></div>
                    </dl>
                  </div>
                ))}
              </div>
              <div className="isvc__box">
                <span style={{ fontWeight: 600, fontSize: 14.5 }}>{it.example.howto.title}</span>
                <ol style={{ margin: 0, paddingLeft: 20, listStyle: 'decimal', display: 'flex', flexDirection: 'column', gap: 5, fontSize: 13.5, lineHeight: 1.55 }}>
                  {it.example.howto.steps.map((x) => <li key={x}>{x}</li>)}
                </ol>
                <span className="meta" style={{ fontSize: 12.5 }}>{it.example.howto.limits}</span>
              </div>
              <p className="meta" style={{ fontSize: 13.5, lineHeight: 1.55 }}>{it.example.idea}</p>
            </div>
          )}
          <div className="isvc__rec">
            <span className="eyebrow eyebrow--teal">Empfehlung</span>
            <span style={{ fontSize: 14, lineHeight: 1.6 }}>{it.recommendation}</span>
          </div>
          {it.parallel && <p className="meta" style={{ fontSize: 13, lineHeight: 1.55 }}>{it.parallel}</p>}
        </div>
      ))}
      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center', paddingTop: 12, borderTop: '1px solid var(--border)' }}>
        <span className="meta" style={{ fontSize: 13.5, flex: '1 1 320px' }}>{r.example.text}</span>
        <Link to={r.example.to} className="btn btn--ghost">{r.example.label} <IconChevron size={15} /></Link>
      </div>
    </section>
  );
}

/** Exportiert die ganze Seite als PDF im Format A3, so wie sie im Browser aussieht. */
function exportStandardisierung() {
  const root = document.documentElement;
  const title = document.title;
  // A3 hoch ohne Seitenrand: 297 mm sind rund 1120 px. Damit greift das Layout
  // für breite Bildschirme, und der Hintergrund läuft bis an den Rand wie im Web.
  const page = document.createElement('style');
  page.textContent = '@page { size: A3 portrait; margin: 0; }';
  document.head.appendChild(page);
  const done = () => {
    page.remove();
    root.classList.remove('print-std');
    document.title = title;
    window.removeEventListener('afterprint', done);
  };
  root.classList.add('print-std');
  document.title = 'Standardisierung digitaler Nachweise';
  window.addEventListener('afterprint', done);
  window.print();
}

export default function Standardisierung() {
  const { search } = useLocation();
  useEffect(() => {
    const ziel = new URLSearchParams(search).get('abschnitt');
    if (!ziel) return undefined;
    const t = setTimeout(() => document.getElementById(ziel)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 120);
    return () => clearTimeout(t);
  }, [search]);
  const { expert } = useViewMode();

  return (
    <>
      <Breadcrumb items={[{ label: 'Nachweise', to: '/nachweise' }, { label: 'Ambitionsniveau 2' }, { label: 'Wie ein Schema entsteht' }]} />

      <section className="hero">
        <div className="stack hero__text" style={{ gap: 14 }}>
          <span className="eyebrow eyebrow--light">Arbeitsgruppe iSVC · Ambitionsniveau 2</span>
          <h1>Wie aus einem Bedarf ein Standard-Schema wird</h1>
          <p>
            Für staatliche Nachweise im Ambitionsniveau 2 legt niemand per Gesetz fest, welche Attribute
            drinstehen. Diese Inhaltsstandardisierung übernimmt die Arbeitsgruppe iSVC der Digitalen
            Verwaltung Schweiz, in acht Etappen von der Prioritätsliste bis zum publizierten Standard und zur Aufnahme in die swiyu Check-App.
          </p>
          <button type="button" className="btn btn--light no-print" style={{ alignSelf: 'flex-start' }} onClick={exportStandardisierung}>
            Als PDF exportieren (A3)
          </button>
        </div>
      </section>

      <section className="grid grid-3">
        {AMBITION_LEVELS.map((a) => (
          <div
            key={a.id}
            className={`card card--sm${a.current ? ' card--accent' : ''}`}
            style={{ gap: 9 }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
              <span style={{ width: 10, height: 10, borderRadius: '50%', background: TONE[a.tone] }} />
              <span className="mono" style={{ fontSize: 11.5 }}>{a.id}</span>
              {a.current && <span className="badge badge--pilot" style={{ marginLeft: 'auto' }}>Diese Seite</span>}
            </div>
            <span style={{ fontSize: 16, fontWeight: 600 }}>{a.title}</span>
            <p className="meta" style={{ fontSize: 13.5, lineHeight: 1.55, flexGrow: 1 }}>{a.text}</p>
            {a.check && (
              <div className="al-check">
                <span style={{ fontWeight: 600, fontSize: 13.5 }}>{a.check.title}</span>
                <span style={{ fontSize: 13, lineHeight: 1.55 }}>{a.check.text}</span>
                <span className="meta" style={{ fontSize: 12.5, lineHeight: 1.5 }}>{a.check.other}</span>
              </div>
            )}
            {a.logo && (
              <div className="al-org">
                <img src={logo[a.logo]} alt={a.logoAlt} />
                <span className="meta" style={{ fontSize: 11.5, lineHeight: 1.45 }}>{a.org}</span>
              </div>
            )}
          </div>
        ))}
      </section>

      <section className="card">
        <h2 style={{ fontSize: 20 }}>Warum es die Arbeitsgruppe braucht</h2>
        <p style={{ fontSize: 14.5, lineHeight: 1.65, color: 'var(--ink-2)', maxWidth: '78ch' }}>
          {CONTEXT.lead}
        </p>
        <div className="grid grid-2" style={{ gap: '13px 26px' }}>
          {CONTEXT.points.map((t) => (
            <div key={t} style={{ display: 'flex', gap: 11, alignItems: 'flex-start' }}>
              <span style={{ color: 'var(--teal-ink)', flexShrink: 0, marginTop: 2, display: 'flex' }}>
                <IconCheck size={17} />
              </span>
              <span style={{ fontSize: 14, lineHeight: 1.55 }}>{t}</span>
            </div>
          ))}
        </div>
        <div className="stack" style={{ gap: 8, paddingTop: 13, borderTop: '1px solid var(--border)' }}>
          <span className="eyebrow">Bereits abgeglichen</span>
          <div className="chip-row">
            {CONTEXT.done.map((d) => (
              <span key={d} className="chip" style={{ fontSize: 13 }}>{d}</span>
            ))}
          </div>
        </div>
      </section>

      <section className="stack" style={{ gap: 14 }}>
        <div className="stack" style={{ gap: 5 }}>
          <h2 style={{ fontSize: 22 }}>Der Weg zum Standard</h2>
          <p className="meta">
            Acht Etappen, vier Publikationsstufen in I14Y. Der eCH-Standard entsteht parallel und
            referenziert die Struktur auf I14Y.
          </p>
        </div>
        <div className="stack" style={{ gap: 0 }}>
          {PHASES.map((p) => (
            <Phase key={p.n} p={p} expert={expert} />
          ))}
        </div>
      </section>

      <section className="card">
        <h2 style={{ fontSize: 18 }}>Statusmodell in I14Y</h2>
        <StateTrack />
      </section>

      <section className="card">
        <h2 style={{ fontSize: 18 }}>Wer was beiträgt</h2>
        <div className="grid grid-3" style={{ gap: '18px 26px' }}>
          {ROLES.map((r) => (
            <div key={r.name} className="stack" style={{ gap: 4 }}>
              <span style={{ fontSize: 15, fontWeight: 600 }}>{r.name}</span>
              <span className="eyebrow" style={{ fontSize: 9.5 }}>{r.long}</span>
              <p className="meta" style={{ fontSize: 13, lineHeight: 1.55 }}>{r.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="card card--dark" style={{ gap: 14 }}>
        <span className="eyebrow eyebrow--light">Beispiel aus dem Katalog</span>
        <h2 style={{ fontSize: 22 }}>Die Wohnsitzbestätigung hat diesen Weg hinter sich</h2>
        <p style={{ maxWidth: '76ch' }}>
          Für sie ist der eCH-Standard eCH-0104 «Digitaler Wohnsitznachweis» in Arbeit: Die Fachgruppe
          Meldewesen erarbeitet ihn, er
          definiert die Attribute für die Ausstellung auf der Vertrauensinfrastruktur der e-ID und
          verweist für die einzelnen Merkmale auf die bestehenden Datenstandards eCH-0007, eCH-0010,
          eCH-0011 und eCH-0044. Die öffentliche Konsultation ist für 2026 angekündigt.
        </p>
        <Link to="/nachweise/wohnsitzbestaetigung" className="btn btn--teal" style={{ alignSelf: 'flex-start' }}>
          Zur Wohnsitzbestätigung <IconChevron size={17} />
        </Link>
      </section>

      <IsvcRecs />

      <section className="card" style={{ gap: 16 }}>
        <div className="stack" style={{ gap: 5 }}>
          <span className="eyebrow">{VC_HELPS.eyebrow}</span>
          <h2 style={{ fontSize: 22 }}>{VC_HELPS.title}</h2>
          <p className="meta" style={{ maxWidth: '82ch' }}>{VC_HELPS.lead}</p>
        </div>
        <div className="grid grid-3" style={{ gap: '18px 26px' }}>
          {VC_HELPS.items.map((h, i) => (
            <div key={h.title} className="stack" style={{ gap: 4 }}>
              <span className="eyebrow" style={{ fontSize: 9.5 }}>{i + 1}</span>
              <span style={{ fontSize: 15, fontWeight: 600 }}>{h.title}</span>
              <p className="meta" style={{ fontSize: 13, lineHeight: 1.55 }}>{h.text}</p>
            </div>
          ))}
        </div>
        <p
          className="meta"
          style={{ fontSize: 13, paddingTop: 13, borderTop: '1px solid var(--border)', maxWidth: '82ch' }}
        >
          {VC_HELPS.closing}
        </p>
      </section>
    </>
  );
}
