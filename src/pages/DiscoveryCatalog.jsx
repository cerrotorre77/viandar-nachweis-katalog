import { useState } from 'react';
import { Breadcrumb } from '../components/Common.jsx';
import { IconCheck, IconChevron, IconClose, IconSearch, IconShield } from '../components/Icons.jsx';
import { FakeQr } from '../components/FakeQr.jsx';
import logo from '../assets.js';
import { getCredential } from '../data/catalog.js';
import { sampleValue } from '../data/walletSim.js';
import {
  AL3_TILES, CATALOG_PORTS, CATALOGS, CH, DISCOVERY_INTRO, EU, FLOW_STEPS,
  HEIDI_STEPS, NODES, SAC_CHECK, SCHEMA_CASES, SOURCES,
} from '../data/discovery.js';

/* ------------------------------ Schaubild ------------------------------- */

function Node({ id, active, children }) {
  const n = NODES[id];
  const on = !active || active.includes(id);
  return (
    <div className={`dc-node dc-node--${n.tone}${on ? ' is-on' : ''}`} style={{ gridArea: id }}>
      <span className="dc-node__t">{n.title}</span>
      <span className="dc-node__s">{n.sub}</span>
      {children}
    </div>
  );
}

function ArchDiagram({ active }) {
  return (
    <div className="dc-arch" role="img" aria-label="Schaubild: I14Y, Catalog, Discovery mit Register, Flow und Verifier, API und Wallet">
      <div className="dc-need" style={{ gridArea: 'need' }}>
        <span className="dc-need__t">Bedarf angemeldet, standardisiert und durch Data Steward auf I14Y publiziert</span>
        <span className="dc-need__logos">
          <img src={logo.dvs} alt="Digitale Verwaltung Schweiz" />
          <img src={logo.didas} alt="DIDAS" />
        </span>
      </div>
      <span className="dc-link dc-link--v" style={{ gridArea: 'l0' }} aria-hidden="true" />
      <Node id="i14y" active={active} />
      <span className="dc-link dc-link--v" style={{ gridArea: 'l1' }} aria-hidden="true" />
      <Node id="catalog" active={active}>
        <span className="dc-stack" aria-hidden="true"><span>AL2</span><span>AL3</span></span>
        <span className="dc-ports">{CATALOG_PORTS.map((p) => <span key={p}>{p}</span>)}</span>
      </Node>
      <span className="dc-link dc-link--h" style={{ gridArea: 'l6' }} aria-hidden="true" />
      <Node id="check" active={active} />
      <span className="dc-link dc-link--v" style={{ gridArea: 'l2' }} aria-hidden="true" />
      <Node id="register" active={active} />
      <span className="dc-link dc-link--h" style={{ gridArea: 'l3' }} aria-hidden="true" />
      <Node id="discovery" active={active}>
        <span className="dc-tiles" aria-hidden="true"><span /><span /><span /><span /></span>
      </Node>
      <span className="dc-link dc-link--h" style={{ gridArea: 'l4' }} aria-hidden="true" />
      <Node id="flow" active={active}>
        <span className="dc-chain" aria-hidden="true"><span /><span /><span /></span>
      </Node>
      <span className="dc-link dc-link--v" style={{ gridArea: 'l7' }} aria-hidden="true" />
      <Node id="api" active={active} />
      <Node id="verifier" active={active} />
      <span className="dc-link dc-link--v" style={{ gridArea: 'l8' }} aria-hidden="true" />
      <Node id="wallet" active={active} />
    </div>
  );
}

function ArchSection() {
  const [step, setStep] = useState(-1);
  const s = step >= 0 ? FLOW_STEPS[step] : null;
  return (
    <section className="card stack" style={{ gap: 18 }}>
      <div className="stack" style={{ gap: 6 }}>
        <span className="eyebrow eyebrow--teal">Schaubild</span>
        <h2 style={{ fontSize: 22 }}>So hängen Katalog, Discovery und Wallet zusammen</h2>
      </div>
      <div className="dc-arch-wrap">
        <ArchDiagram active={s ? s.nodes : null} />
        <div className="stack" style={{ gap: 12 }}>
          <div className="dc-steps" role="tablist" aria-label="Ablauf">
            {FLOW_STEPS.map((f, i) => (
              <button key={f.id} type="button" role="tab" aria-selected={step === i} className={`dc-step${step === i ? ' is-active' : ''}`} onClick={() => setStep(i)}>
                <span className="dc-step__n">{i + 1}</span>
                <span>{f.title}</span>
              </button>
            ))}
          </div>
          <div className="dc-explain" aria-live="polite">
            {s ? (
              <>
                <span style={{ fontWeight: 600, fontSize: 16 }}>{step + 1}. {s.title}</span>
                <p className="meta" style={{ fontSize: 14, lineHeight: 1.6 }}>{s.text}</p>
              </>
            ) : (
              <p className="meta" style={{ fontSize: 14, lineHeight: 1.6 }}>Wählen Sie einen Schritt oder starten Sie den Ablauf.</p>
            )}
            <div style={{ display: 'flex', gap: 8, marginTop: 4 }}>
              <button type="button" className="btn btn--ghost" disabled={step <= 0} onClick={() => setStep((x) => Math.max(0, x - 1))}>Zurück</button>
              <button type="button" className="btn" onClick={() => setStep((x) => (x + 1) % FLOW_STEPS.length)}>
                {step < 0 ? 'Ablauf starten' : step === FLOW_STEPS.length - 1 ? 'Von vorn' : 'Weiter'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* --------------------------- Zwei Kataloge ------------------------------ */

function CatalogCards() {
  return (
    <section className="grid grid-2">
      {CATALOGS.map((c) => (
        <div key={c.id} className={`card stack dc-cat dc-cat--${c.id}`} style={{ gap: 12 }}>
          <div style={{ display: 'flex', flexWrap: 'wrap-reverse', justifyContent: 'space-between', gap: 12, alignItems: 'flex-start' }}>
            <div className="stack" style={{ gap: 4, flex: '1 1 220px', minWidth: 0 }}>
              <span className="eyebrow eyebrow--teal">{c.level}</span>
              <span style={{ fontSize: 19, fontWeight: 600 }}>{c.title}</span>
              <span style={{ fontSize: 14 }}><strong>{c.owner}</strong>, {c.ownerNote}</span>
            </div>
            <div style={{ display: 'flex', gap: 8, flexShrink: 0 }}>
              {c.logos.map((l) => <img key={l} src={logo[l]} alt="" className="dc-logo" />)}
            </div>
          </div>
          <p className="meta" style={{ fontSize: 13.5, lineHeight: 1.55 }}>{c.scope}</p>
          <span className="dc-label">Discovery integriert in</span>
          <div className="stack" style={{ gap: 8 }}>
            {c.wallets.map((w) => (
              <div key={w.name} className="dc-wallet">
                <span style={{ fontWeight: 600, fontSize: 14.5 }}>{w.name}</span>
                <span className="meta" style={{ fontSize: 13, lineHeight: 1.5 }}>{w.text}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}

/* ----------------------------- Heidi Wallet ----------------------------- */

function SimHead({ title, sub }) {
  return (
    <div className="hw-head">
      <span className="hw-head__t">{title}</span>
      {sub && <span className="hw-head__s">{sub}</span>}
    </div>
  );
}

/* Ein Kartensymbol in den Farben der Organisation, ohne Logo */
function CardMark({ t, size = 54 }) {
  return (
    <span className="hw-card" style={{ background: t.bg, color: t.fg, width: size, height: size * 0.63 }} aria-hidden="true">
      <span className="hw-card__chip" />
      <span className="hw-card__mark">{t.mark}</span>
    </span>
  );
}

function SimDiscover({ pick }) {
  return (
    <div className="hw-screen">
      <SimHead title="Entdecken" sub="Katalog Ambitionslevel 3 · DIDAS" />
      <div className="hw-search"><IconSearch size={16} /> Nachweis suchen</div>
      <div className="stack" style={{ gap: 10 }}>
        {AL3_TILES.map((t) => (
          <div key={t.id} className="hw-tile hw-tile--card">
            <CardMark t={t} />
            <span className="stack" style={{ gap: 2, minWidth: 0 }}>
              <span className="hw-tile__n">{t.name}</span>
              <span className="hw-tile__i">{t.issuer}</span>
            </span>
            <button type="button" className="hw-tile__btn" onClick={() => pick(t)}>Beziehen</button>
          </div>
        ))}
      </div>
      <span className="hw-sim">Vorschlag, nicht Teil der heutigen App</span>
    </div>
  );
}

function SimStore({ go, tile }) {
  const checks = [
    'Typ im Katalog gefunden',
    'Version 1.0.0 aktiv',
    'Aussteller im Vertrauensregister',
    'Alle Pflichtattribute vorhanden',
  ];
  return (
    <div className="hw-screen">
      <SimHead title="Nachweis speichern" />
      <div className="hw-offer" style={{ alignItems: 'center', textAlign: 'center', gap: 8 }}>
        <CardMark t={tile} size={150} />
        <span className="hw-tile__n" style={{ fontSize: 17 }}>{tile.name}</span>
        <span className="hw-tile__i">{tile.issuer}</span>
      </div>
      <span className="hw-label">Geprüft gegen das Schema aus dem Katalog</span>
      <ul className="hw-checks">{checks.map((c) => <li key={c}><IconCheck size={13} /> {c}</li>)}</ul>
      <div style={{ display: 'flex', gap: 8, marginTop: 'auto' }}>
        <button type="button" className="hw-btn hw-btn--ghost" onClick={go}>Ablehnen</button>
        <button type="button" className="hw-btn" onClick={go}>Speichern</button>
      </div>
      <span className="hw-sim">Vorschlag, nicht Teil der heutigen App</span>
    </div>
  );
}

/* Prüfung des SAC Ausweises: Heidi Wallet links, Heidi Check rechts */
const SAC = AL3_TILES.find((t) => t.id === 'sac');

function AppTag({ name }) {
  return (
    <span className="hw-apptag">
      <img src={logo.heidi} alt="" />
      {name}
    </span>
  );
}

function WalletScan({ go }) {
  return (
    <div className="hw-screen">
      <AppTag name="Heidi Wallet" />
      <SimHead title="Scannen" sub="QR-Code von Heidi Check" />
      <div className="hw-viewfinder" aria-hidden="true">
        <span className="hw-viewfinder__qr"><FakeQr seed={11} size={120} /></span>
      </div>
      <button type="button" className="hw-slide" onClick={go}>
        <span className="hw-slide__knob"><IconChevron size={16} /></span>
        QR-Code scannen
      </button>
    </div>
  );
}

function CheckShowQr() {
  return (
    <div className="hw-screen">
      <AppTag name="Heidi Check" />
      <SimHead title="Prüfen" sub={SAC_CHECK.verifier} />
      <div className="hw-offer" style={{ alignItems: 'center', gap: 10 }}>
        <span className="hw-tile__n">SAC Mitgliederausweis</span>
        <FakeQr seed={11} size={150} />
        <span className="hw-tile__i" style={{ textAlign: 'center' }}>Mit der Heidi Wallet scannen</span>
      </div>
    </div>
  );
}

function WalletRequest({ allow, cancel }) {
  return (
    <div className="hw-screen">
      <AppTag name="Heidi Wallet" />
      <span className="hw-q">Möchten Sie diese Angaben teilen?</span>
      <span className="hw-label">Angefragt von</span>
      <div className="hw-from">
        <span className="hw-requester__icon"><IconShield size={16} /></span>
        <span className="stack" style={{ gap: 1 }}>
          <span className="hw-requester__n" style={{ fontSize: 15 }}>{SAC_CHECK.verifier}</span>
          <span className="hw-requester__s" style={{ fontSize: 12 }}>{SAC_CHECK.verifierSub}</span>
        </span>
      </div>
      <span className="hw-label">Benötigte Informationen</span>
      <div className="hw-need">
        <span style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <CardMark t={SAC} size={46} />
          <span className="hw-tile__n" style={{ fontSize: 14 }}>{SAC.name}</span>
        </span>
        <ul>{SAC_CHECK.attrs.map(([k]) => <li key={k}>{k}</li>)}</ul>
      </div>
      <button type="button" className="hw-slide" onClick={allow} style={{ marginTop: 'auto' }}>
        <span className="hw-slide__knob"><IconChevron size={16} /></span>
        Teilen
      </button>
      <button type="button" className="hw-cancel" onClick={cancel}>Abbrechen</button>
    </div>
  );
}

function CheckWaiting() {
  return (
    <div className="hw-screen">
      <AppTag name="Heidi Check" />
      <SimHead title="Prüfen" sub={SAC_CHECK.verifier} />
      <div className="hw-offer" style={{ alignItems: 'center', gap: 12, padding: '28px 16px' }}>
        <span className="hw-spinner" aria-hidden="true" />
        <span className="hw-tile__n" style={{ fontSize: 14 }}>Warten auf die Freigabe</span>
        <span className="hw-tile__i" style={{ textAlign: 'center' }}>Die Person entscheidet in ihrer Wallet.</span>
      </div>
    </div>
  );
}

function WalletShared() {
  return (
    <div className="hw-screen">
      <AppTag name="Heidi Wallet" />
      <div className="hw-done">
        <span className="hw-done__icon"><IconCheck size={30} /></span>
        <span className="hw-tile__n" style={{ fontSize: 18 }}>Geteilt</span>
        <span className="hw-tile__i" style={{ textAlign: 'center' }}>Die Angaben aus dem {SAC.name} gingen an {SAC_CHECK.verifier}.</span>
      </div>
    </div>
  );
}

function CheckResult() {
  return (
    <div className="hw-screen">
      <AppTag name="Heidi Check" />
      <SimHead title="Ergebnis" sub={SAC_CHECK.verifier} />
      <div className="hw-result">
        <span style={{ display: 'flex', alignItems: 'center', gap: 6, fontWeight: 700, fontSize: 16 }}><IconCheck size={17} /> Gültig</span>
        <span style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--ink)' }}>
          <CardMark t={SAC} size={40} /> {SAC.name}
        </span>
      </div>
      <dl className="hw-attrs">
        {SAC_CHECK.attrs.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
      </dl>
      <ul className="hw-checks">{SAC_CHECK.checks.map((c) => <li key={c}><IconCheck size={13} /> {c}</li>)}</ul>
    </div>
  );
}

function SimUpload({ go }) {
  const [up, setUp] = useState(false);
  return (
    <div className="hw-screen">
      <SimHead title="Signatur prüfen" sub="Swisscom Document Validator" />
      <button type="button" className="hw-drop" onClick={() => setUp(true)}>
        <span className="hw-drop__icon" aria-hidden="true">PDF</span>
        <span style={{ fontWeight: 600 }}>PDF hier ablegen</span>
        <span className="hw-tile__i">oder tippen, um eine Datei zu wählen</span>
      </button>
      {up && (
        <div className="hw-file">
          <span className="hw-drop__icon hw-drop__icon--sm" aria-hidden="true">PDF</span>
          <span className="stack" style={{ gap: 4, flex: 1, minWidth: 0 }}>
            <span className="hw-tile__n" style={{ fontSize: 14 }}>261006_Standard.pdf</span>
            <span className="hw-progress"><span /></span>
            <span className="hw-tile__i">248 KB, hochgeladen</span>
          </span>
        </div>
      )}
      <button type="button" className="hw-btn" style={{ flex: 'none', marginTop: 'auto' }} disabled={!up} onClick={go}>Signatur prüfen</button>
      <span className="hw-sim">Vorschlag, Ablauf beispielhaft</span>
    </div>
  );
}

function SimValidate() {
  return (
    <div className="hw-screen">
      <SimHead title="Signatur prüfen" sub="Swisscom Document Validator" />
      <div className="hw-offer" style={{ gap: 3 }}>
        <span className="hw-tile__n" style={{ fontSize: 16 }}>261006_Standard.pdf</span>
        <span className="hw-tile__i">signiert mit der Heidi Wallet</span>
      </div>
      <span className="hw-label">Ablauf</span>
      <ol className="hw-steps">
        <li>Der Hash des PDF wird auf dem Gerät berechnet.</li>
        <li>Nur Hash und Signaturdaten gehen an Swisscom, das PDF bleibt beim Empfänger.</li>
        <li>Der Validator meldet Status des Zertifikats, Signaturstufe und Unterzeichner.</li>
      </ol>
      <div className="hw-result">
        <span style={{ display: 'flex', alignItems: 'center', gap: 6, fontWeight: 700, fontSize: 16 }}><IconCheck size={17} /> Gültig</span>
        <span style={{ color: 'var(--ink)', lineHeight: 1.5 }}>
          Signiert am 13.11.2026 16:45 mit einer qualifizierten elektronischen Signatur von Swisscom gemäss ZertES von
          Andrea Muster.
        </span>
        <span style={{ color: 'var(--ink)', lineHeight: 1.5 }}>Diese Signatur ist der Handunterschrift gleichgestellt.</span>
      </div>
    </div>
  );
}

function HeidiDemo() {
  const [i, setI] = useState(0);
  const [tile, setTile] = useState(AL3_TILES[0]);
  const step = HEIDI_STEPS[i];
  const go = (id) => setI(HEIDI_STEPS.findIndex((x) => x.id === id));
  let screen;
  if (step.kind === 'shot' || step.kind === 'shotmod') {
    screen = (
      <div className="hw-frame">
        <img src={logo[`heidi_${step.id.replace('-', '_')}`]} alt={`Heidi Wallet: ${step.title}`} className="hw-shot" />
        {step.id === 'sign-request' && (
          <div className="hw-requester" aria-label="Angefragt von Swisscom">
            <span className="hw-requester__icon"><IconShield size={18} /></span>
            <span className="stack" style={{ gap: 1 }}>
              <span className="hw-requester__n">Swisscom</span>
              <span className="hw-requester__s">Signaturdienst</span>
            </span>
          </div>
        )}
      </div>
    );
  } else if (step.id === 'discover') screen = <SimDiscover pick={(t) => { setTile(t); go('store'); }} />;
  else if (step.id === 'store') screen = <SimStore tile={tile} go={() => go('nachweise')} />;
  else if (step.id === 'upload') screen = <SimUpload key={i} go={() => go('validate')} />;
  else if (step.id === 'check-qr') screen = [<WalletScan key="w" go={() => go('check-request')} />, <CheckShowQr key="c" />];
  else if (step.id === 'check-request') screen = [<WalletRequest key="w" allow={() => go('check-result')} cancel={() => go('check-qr')} />, <CheckWaiting key="c" />];
  else if (step.id === 'check-result') screen = [<WalletShared key="w" />, <CheckResult key="c" />];
  else screen = <SimValidate />;

  return (
    <section className="card stack" style={{ gap: 18 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 16, flexWrap: 'wrap', alignItems: 'flex-start' }}>
        <div className="stack" style={{ gap: 6 }}>
          <span className="eyebrow eyebrow--teal">Demo Ambitionslevel 3</span>
          <h2 style={{ fontSize: 22 }}>Heidi Wallet: entdecken, speichern, prüfen, unterschreiben</h2>
        </div>
        <img src={logo.heidi} alt="Heidi" style={{ height: 38 }} />
      </div>
      <div className="hw-stage">
        <div className="hw-steplist" role="tablist" aria-label="Schritte der Demo">
          {HEIDI_STEPS.map((s, n) => (
            <button key={s.id} type="button" role="tab" aria-selected={n === i} className={`hw-stepbtn${n === i ? ' is-active' : ''}`} onClick={() => setI(n)}>
              <span className="hw-stepbtn__n">{n + 1}</span>
              <span className="stack" style={{ gap: 2, textAlign: 'left' }}>
                <span style={{ fontWeight: 600, fontSize: 14 }}>{s.title}</span>
                <span className={`hw-kind hw-kind--${s.kind}`}>{{ shot: 'Heidi Wallet', shotmod: 'Heidi Wallet', sim: 'Vorschlag' }[s.kind]}</span>
              </span>
            </button>
          ))}
        </div>
        <div className="stack" style={{ gap: 12, alignItems: 'center' }}>
          {step.duo ? (
            <div className="hw-duo">
              <div className="stack hw-duo__col"><span className="hw-duo__l">Heidi Wallet</span><div className="phone hw-phone hw-phone--sm">{screen[0]}</div></div>
              <div className="stack hw-duo__col"><span className="hw-duo__l">Heidi Check</span><div className="phone hw-phone hw-phone--sm">{screen[1]}</div></div>
            </div>
          ) : (
            <div className="phone hw-phone">{screen}</div>
          )}
          <p className="meta" style={{ fontSize: 13.5, lineHeight: 1.55, maxWidth: step.duo ? 560 : 360, textAlign: 'center' }}>{step.text}</p>
          <div style={{ display: 'flex', gap: 8 }}>
            <button type="button" className="btn btn--ghost" disabled={i === 0} onClick={() => setI(i - 1)}>Zurück</button>
            <button type="button" className="btn" disabled={i === HEIDI_STEPS.length - 1} onClick={() => setI(i + 1)}>Weiter</button>
          </div>
        </div>
      </div>
      <p className="meta" style={{ fontSize: 12 }}>
        Personendaten in den Bildschirmfotos sind unkenntlich gemacht.
      </p>
    </section>
  );
}

/* --------------------- Prüfung gegen das Schema ------------------------- */

function SchemaCheck() {
  const [c, setC] = useState('ok');
  const cred = getCredential('wohnsitzbestaetigung');
  const vct = c === 'unknown' ? 'urn:vct:ch.example.residency-proof' : cred.schema;
  const attrs = cred.attributes.filter((a) => !(c === 'missing' && a.key === 'moveInDate'));
  const checks = [
    { t: 'Typ im Katalog gefunden', ok: c !== 'unknown', bad: `${vct} ist im Katalog nicht eingetragen.` },
    { t: 'Version im Katalog aktiv', ok: c !== 'retired' && c !== 'unknown', bad: c === 'retired' ? 'Version 0.9.0 ist zurückgezogen, gültig ist 1.0.0.' : 'Ohne Katalogeintrag keine Aussage.' },
    { t: 'Aussteller im Vertrauensregister', ok: true },
    { t: 'Alle Pflichtattribute vorhanden', ok: c !== 'missing' && c !== 'unknown', bad: c === 'missing' ? 'moveInDate fehlt.' : 'Ohne Schema nicht prüfbar.' },
    { t: 'Datentypen passen zum Schema', ok: c !== 'unknown', bad: 'Ohne Schema nicht prüfbar.' },
  ];
  const ok = checks.every((x) => x.ok);
  return (
    <section className="card stack" style={{ gap: 16 }}>
      <div className="stack" style={{ gap: 6 }}>
        <span className="eyebrow eyebrow--teal">Prüfen gegen das Schema</span>
        <h2 style={{ fontSize: 22 }}>Wie Wallet und Prüf-App den Katalog nutzen</h2>
        <p className="meta" style={{ fontSize: 14, lineHeight: 1.6, maxWidth: 820 }}>
          Die Signatur sagt, dass ein Nachweis echt ist. Ob er inhaltlich dem Standard entspricht, sagt erst das Schema aus
          dem Katalog. Beispiel Wohnsitzbestätigung, wählen Sie einen Fall.
        </p>
      </div>
      <div className="filter-row" style={{ margin: 0 }}>
        {SCHEMA_CASES.map((x) => (
          <button key={x.id} type="button" className="filter" aria-pressed={c === x.id} onClick={() => setC(x.id)}>{x.label}</button>
        ))}
      </div>
      <div className="grid grid-2" style={{ alignItems: 'start' }}>
        <div className="dc-code">
          <span className="dc-label" style={{ color: '#c0c0c0' }}>Vorgewiesener Nachweis</span>
          <pre>{[
            `vct: ${vct}${c === 'retired' ? '  (Version 0.9.0)' : ''}`,
            `iss: did:webvh:…:einwohnerdienste-appenzell`,
            ...attrs.map((a) => `${a.key}: ${sampleValue(a.key) ?? '…'}`),
          ].join('\n')}</pre>
        </div>
        <div className="stack" style={{ gap: 10 }}>
          <div className={`dc-verdict ${ok ? 'is-ok' : 'is-bad'}`}>
            {ok ? <IconCheck size={18} /> : <IconClose size={18} />}
            <span>{ok ? 'Entspricht dem Schema' : 'Entspricht nicht dem Schema'}</span>
          </div>
          <ul className="dc-checks">
            {checks.map((x) => (
              <li key={x.t} className={x.ok ? 'is-ok' : 'is-bad'}>
                <span style={{ display: 'flex', alignItems: 'center', gap: 7 }}>{x.ok ? <IconCheck size={13} /> : <IconClose size={13} />} {x.t}</span>
                {!x.ok && <span className="dc-checks__why">{x.bad}</span>}
              </li>
            ))}
          </ul>
          <p className="meta" style={{ fontSize: 12.5, lineHeight: 1.5 }}>
            Die Pflichtattribute stammen aus dem Katalogeintrag {cred.name}. Echtheit und Vertrauen prüft weiterhin swiyu,
            der Katalog ergänzt nur die inhaltliche Prüfung.
          </p>
        </div>
      </div>
    </section>
  );
}

/* --------------------------- EU und Schweiz ----------------------------- */

function EuCh() {
  return (
    <section className="grid grid-2" style={{ alignItems: 'start' }}>
      <div className="card stack" style={{ gap: 12 }}>
        <span className="eyebrow eyebrow--teal">EU</span>
        <h2 style={{ fontSize: 21 }}>{EU.title}</h2>
        <p className="meta" style={{ fontSize: 14, lineHeight: 1.6 }}>{EU.lead}</p>
        <dl className="dc-dl">
          {EU.points.map((p) => (
            <div key={p.k}><dt>{p.k}</dt><dd>{p.v}</dd></div>
          ))}
        </dl>
      </div>
      <div className="card stack" style={{ gap: 12 }}>
        <span className="eyebrow eyebrow--teal">Schweiz</span>
        <h2 style={{ fontSize: 21 }}>{CH.title}</h2>
        <p className="meta" style={{ fontSize: 14, lineHeight: 1.6 }}>{CH.lead}</p>
        <ol className="dc-ch">
          {CH.steps.map((s) => (
            <li key={s.t}><span style={{ fontWeight: 600 }}>{s.t}</span><span className="meta" style={{ fontSize: 13.5, lineHeight: 1.55 }}>{s.d}</span></li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* -------------------------------- Seite --------------------------------- */

export default function DiscoveryCatalog() {
  return (
    <>
      <Breadcrumb items={[{ label: 'Vorstudie', to: '/ecosystem-catalog' }, { label: 'Discovery Catalog' }]} />

      <section className="hero">
        <div className="stack hero__text" style={{ gap: 14 }}>
          <span className="eyebrow eyebrow--light">{DISCOVERY_INTRO.eyebrow}</span>
          <h1>{DISCOVERY_INTRO.title}</h1>
          <p>{DISCOVERY_INTRO.lead}</p>
          <span className="dc-hero-note"><IconShield size={15} /> {DISCOVERY_INTRO.note}</span>
        </div>
      </section>

      <ArchSection />
      <CatalogCards />
      <HeidiDemo />
      <SchemaCheck />
      <EuCh />

      <section className="card stack" style={{ gap: 10 }}>
        <span className="dc-label">Quellen</span>
        <ul className="dc-sources">
          {SOURCES.map((s) => (
            <li key={s.url}><a href={s.url} target="_blank" rel="noreferrer">{s.label} <IconChevron size={13} /></a></li>
          ))}
        </ul>
      </section>
    </>
  );
}
