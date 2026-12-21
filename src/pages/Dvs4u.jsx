import { Link } from 'react-router-dom';
import { Breadcrumb } from '../components/Common.jsx';
import { IconCheck, IconChevron, IconBuilding, IconCard } from '../components/Icons.jsx';
import logo from '../assets.js';
import {
  DVS4U_LINK, INTRO, SERVICES, ECOSYSTEM, PROCESS, CONTEXT, ORIGIN, HEIDI4GOV, ONBOARDING, ONBOARDING_CONTACT,
} from '../data/dvs4u.js';

/** Farbige Kachel der Schaubilder. */
function Node({ node, wide }) {
  return (
    <div className={`dnode dnode--${node.tone}${wide ? ' dnode--wide' : ''}`}>
      <span className="dnode__badge">{node.badge}</span>
      <span className="dnode__title">{node.title}</span>
    </div>
  );
}

/** Der Nachweis, der zwischen den Kacheln wandert. */
function Carried({ label }) {
  return (
    <span className="dcarried" aria-hidden="true">
      <span className="dcarried__doc" />
      <span className="dcarried__label">{label}</span>
    </span>
  );
}

function Arrow({ vertical }) {
  return (
    <span className={`darrow${vertical ? ' darrow--v' : ''}`} aria-hidden="true">
      <IconChevron size={16} />
    </span>
  );
}

/** Schaubild 1 und 2: ausstellende Seite. Vertrauensinfrastruktur, prüfende Seite. */
function EcosystemDiagram({ stage }) {
  return (
    <div className="eco">
      <div className="eco__side">
        <span className="eco__side-label">{ECOSYSTEM.leftLabel}</span>
        <span className="eco__side-note">{ECOSYSTEM.leftNote}</span>
        <div className="eco__flow">
          <Node node={stage.issuer} />
          <Carried label={stage.carried} />
          <Arrow />
        </div>
      </div>

      <div className="eco__centre">
        <span className="eco__centre-label">{ECOSYSTEM.centreLabel}</span>
        <span className="eco__centre-note">{ECOSYSTEM.centreNote}</span>
        <div className="eco__circle">
          <span className="eco__person" aria-hidden="true">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#338a61" strokeWidth="1.8">
              <circle cx="12" cy="8" r="3.4" />
              <path d="M5.5 19c0-3.4 2.9-5.6 6.5-5.6s6.5 2.2 6.5 5.6" strokeLinecap="round" />
            </svg>
          </span>
          <Node node={ECOSYSTEM.wallet} wide />
          <Arrow vertical />
          <Node node={ECOSYSTEM.register} wide />
        </div>
      </div>

      <div className="eco__side eco__side--right">
        <span className="eco__side-label">{ECOSYSTEM.rightLabel}</span>
        <span className="eco__side-note">{ECOSYSTEM.rightNote}</span>
        <div className="eco__flow">
          <Arrow />
          <Carried label={stage.carried} />
          <Node node={stage.verifier} />
        </div>
      </div>
    </div>
  );
}

/** Schaubild 3: Fachprozess. DVS4U. Vertrauensinfrastruktur. */
function ProcessDiagram() {
  return (
    <div className="dproc">
      <div className="dproc__row">
        <span className="dproc__person" aria-hidden="true">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#338a61" strokeWidth="1.8">
            <circle cx="12" cy="8" r="3.4" />
            <path d="M5.5 19c0-3.4 2.9-5.6 6.5-5.6s6.5 2.2 6.5 5.6" strokeLinecap="round" />
          </svg>
        </span>

        <section className="dblock dblock--teal">
          <span className="dblock__head"><IconBuilding size={16} /> {PROCESS.fachprozess.title}</span>
          <div className="dblock__body">
            <div className="dblock__col">
              {PROCESS.fachprozess.channels.map((c) => (
                <span key={c} className="dchip">{c}</span>
              ))}
            </div>
            <span className="dchip dchip--fill">{PROCESS.fachprozess.core}</span>
          </div>
        </section>

        <Arrow />

        <section className="dblock dblock--navy">
          <span className="dblock__head"><IconCard size={16} /> {PROCESS.dvs4u.title}</span>
          <div className="dblock__body dblock__body--stack">
            <span className="dchip dchip--cockpit">{PROCESS.dvs4u.cockpit}</span>
            <div className="dblock__parts">
              {PROCESS.dvs4u.parts.map((p) => (
                <span key={p} className="dchip dchip--dark">{p}</span>
              ))}
            </div>
          </div>
        </section>

        <div className="dproc__vc">
          <Carried label="VC" />
          <Carried label="VC" />
        </div>

        <div className="dproc__trust">
          <span className="dproc__trust-label">
            {PROCESS.rightLabel}
            <span className="meta" style={{ display: 'block', fontSize: 11 }}>{PROCESS.rightNote}</span>
          </span>
          {PROCESS.trust.map((n) => <Node key={n.title} node={n} wide />)}
        </div>
      </div>

      <span className="dproc__foot">
        <span className="dproc__foot-label">{PROCESS.leftLabel}</span> · {PROCESS.leftNote}
      </span>
    </div>
  );
}

/** Herkunft TG4U, DVS4U, Heidi4Gov und Dokumente der DVS. */
function OriginSection() {
  return (
    <section className="card" style={{ gap: 18 }}>
      <div className="stack" style={{ gap: 6 }}>
        <span className="eyebrow">Herkunft</span>
        <h2 style={{ fontSize: 22 }}>{ORIGIN.title}</h2>
        <p className="meta" style={{ fontSize: 14.5, lineHeight: 1.6, maxWidth: '80ch' }}>{ORIGIN.lead}</p>
      </div>
      <ol className="d4-path">
        {ORIGIN.steps.map((s) => (
          <li key={s.label} className={`d4-path__step d4-path__step--${s.label.toLowerCase()}`}>
            <span className="d4-path__label">{s.label}</span>
            <span style={{ fontWeight: 600, fontSize: 15 }}>{s.title}</span>
            <span className="meta" style={{ fontSize: 13.5, lineHeight: 1.55 }}>{s.text}</span>
          </li>
        ))}
      </ol>
      <div className="stack" style={{ gap: 8 }}>
        <span className="eyebrow">Dokumente</span>
        <ul className="d4-links">
          {ORIGIN.links.map((l) => (
            <li key={l.url}>
              <a href={l.url} target="_blank" rel="noreferrer">{l.label} <IconChevron size={14} /></a>
              <span className="meta" style={{ fontSize: 12.5 }}>{l.source}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Heidi4Gov: betriebene Lösung für das Ambitionslevel 2, ohne Preise. */
function Heidi4GovSection() {
  const h = HEIDI4GOV;
  return (
    <section className="card d4-heidi" style={{ gap: 18 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 16, flexWrap: 'wrap', alignItems: 'flex-start' }}>
        <div className="stack" style={{ gap: 6, maxWidth: '80ch' }}>
          <span className="eyebrow eyebrow--teal">{h.eyebrow}</span>
          <h2 style={{ fontSize: 22 }}>{h.title}</h2>
          <p className="meta" style={{ fontSize: 14.5, lineHeight: 1.6 }}>{h.lead}</p>
        </div>
        <img src={logo.heidi} alt="Heidi" style={{ height: 40 }} />
      </div>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        {h.audience.map((a) => <span key={a} className="d4-chip"><IconBuilding size={13} /> {a}</span>)}
      </div>
      <div className="d4-host">
        <IconCheck size={18} />
        <span>{h.hosting}</span>
      </div>
      <div className="grid grid-4 d4-parts">
        {h.parts.map((p) => (
          <div key={p.title} className="card card--sm" style={{ gap: 6 }}>
            <span style={{ fontWeight: 600, fontSize: 15 }}>{p.title}</span>
            <span className="meta" style={{ fontSize: 13, lineHeight: 1.5 }}>{p.text}</span>
          </div>
        ))}
      </div>
      <div className="grid grid-2">
        {[['Einführung', h.initial], ['Betrieb', h.operation]].map(([t, list]) => (
          <div key={t} className="stack" style={{ gap: 8 }}>
            <span className="eyebrow">{t}</span>
            <ul className="d4-list">
              {list.map((x) => <li key={x}><IconCheck size={14} /> <span>{x}</span></li>)}
            </ul>
          </div>
        ))}
      </div>
      <span style={{ display: 'flex', gap: 14, flexWrap: 'wrap', alignItems: 'center' }}>
        <a href={h.link.url} target="_blank" rel="noreferrer" style={{ fontSize: 14, display: 'inline-flex', alignItems: 'center', gap: 4 }}>
          Mehr zu Heidi4Gov auf {h.link.label} <IconChevron size={14} />
        </a>
        <span className="meta" style={{ fontSize: 12.5 }}>{h.note}</span>
      </span>
    </section>
  );
}

/** Onboarding Schritt für Schritt, mit eigenem Druck als PDF (A4). */
const MAIL_BODY = [
  'Guten Tag',
  '',
  'Wir möchten in swiyu starten.',
  '',
  'Behörde:',
  'UID-Nummer:',
  'Ansprechperson (Name, Funktion, E-Mail, Telefon):',
  'Anwendungsfall:',
  'Gewünschter Start Sandbox:',
  '',
  'Freundliche Grüsse',
].join('\n');
const MAILTO = `mailto:${ONBOARDING_CONTACT}?subject=${encodeURIComponent('Onboarding swiyu')}&body=${encodeURIComponent(MAIL_BODY)}`;

function exportOnboarding() {
  const root = document.documentElement;
  const title = document.title;
  // Das Factsheet druckt A3. Für diese Anleitung gilt während des Drucks A4.
  const page = document.createElement('style');
  page.textContent = '@page { size: A4; margin: 14mm 14mm 16mm; }';
  document.head.appendChild(page);
  const done = () => {
    page.remove();
    root.classList.remove('print-onb');
    document.title = title;
    window.removeEventListener('afterprint', done);
  };
  root.classList.add('print-onb');
  document.title = 'Onboarding swiyu, VIANDAR Consulting';
  window.addEventListener('afterprint', done);
  window.print();
}

function OnboardingSection() {
  const o = ONBOARDING;
  let n = 0;
  return (
    <section className="card onb" id="onboarding" style={{ gap: 18 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 16, flexWrap: 'wrap', alignItems: 'flex-start' }}>
        <div className="stack" style={{ gap: 6, flex: '1 1 420px', minWidth: 0 }}>
          <span className="eyebrow eyebrow--teal">Schritt für Schritt</span>
          <h2 style={{ fontSize: 22 }}>{o.title}</h2>
          <p className="meta" style={{ fontSize: 14.5, lineHeight: 1.6 }}>{o.lead}</p>
        </div>
        <div className="onb__actions no-print">
          <button type="button" className="btn" onClick={exportOnboarding}>Als PDF exportieren</button>
        </div>
        <img src={logo.viandar} alt="VIANDAR Consulting" className="onb__printlogo" />
      </div>
      <div className="onb__status">{o.status}</div>
      <div className="onb__legend">
        <span className="onb__role onb__role--kanton">{o.roles.kanton}</span>
        <span className="meta" style={{ fontSize: 13 }}>macht der Kanton selbst</span>
        <span className="onb__role onb__role--heidi">{o.roles.heidi}</span>
        <span className="meta" style={{ fontSize: 13 }}>übernimmt der technische Dienstleister, zum Beispiel Heidi4Gov von Ubique</span>
      </div>
      {o.phases.map((ph) => (
        <div key={ph.id} className="onb__phase">
          <div className="onb__phasehead">
            <h3 style={{ fontSize: 17 }}>{ph.title}</h3>
            {ph.note && <span className="meta" style={{ fontSize: 13 }}>{ph.note}</span>}
          </div>
          <ol className="onb__steps">
            {ph.steps.map((st) => {
              n += 1;
              return (
                <li key={st.title} className={`onb__step onb__step--${st.who}`}>
                  <span className="onb__n">{n}</span>
                  <div className="stack" style={{ gap: 4, minWidth: 0 }}>
                    <span className={`onb__role onb__role--${st.who}`}>{o.roles[st.who]}</span>
                    <span className="onb__t">{st.title}</span>
                    <span className="meta onb__x">{st.text}</span>
                    {st.mail && (
                      <a href={MAILTO} className="onb__link">{ONBOARDING_CONTACT}</a>
                    )}
                    {st.links?.map((l) => (
                      <a key={l.url} href={l.url} target="_blank" rel="noreferrer" className="onb__link">
                        {l.label} <IconChevron size={13} />
                        <span className="onb__url">{l.url}</span>
                      </a>
                    ))}
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      ))}
      <div className="onb__contact">
        <strong>Kontakt:</strong> Melden Sie sich beim gewählten Dienstleister, bei Heidi4Gov zum Beispiel unter <a href={MAILTO}>{ONBOARDING_CONTACT}</a>. VIANDAR Consulting unterstützt Sie bei der Auswahl und Vorbereitung: <a href="mailto:reto@viandar-consulting.ch">reto@viandar-consulting.ch</a>.
      </div>
      <div className="onb__sources">
        <span className="eyebrow">Quellen</span>
        <ul>
          {o.sources.map((l) => (
            <li key={l.url}><a href={l.url} target="_blank" rel="noreferrer">{l.label}</a> <span className="onb__url onb__url--always">{l.url}</span></li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default function Dvs4u() {
  return (
    <>
      <Breadcrumb items={[{ label: 'Standardisierung', to: '/standardisierung' }, { label: 'DVS4U' }]} />

      <section className="hero">
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 36, flexWrap: 'wrap', alignItems: 'flex-start' }}>
          <div className="stack hero__text" style={{ gap: 14 }}>
            <span className="eyebrow eyebrow--light">{INTRO.eyebrow}</span>
            <h1>{INTRO.title}</h1>
            <p>{INTRO.lead}</p>
          </div>
          <div className="stack" style={{ gap: 9, alignItems: 'flex-end', flexShrink: 0 }}>
            <img src={logo.dvs} alt="Digitale Verwaltung Schweiz" style={{ height: 46, background: '#fff', borderRadius: 12, padding: '7px 11px' }} />
            <Link to="/dvs4u/architektur" className="btn btn--light">Summary Architektur</Link>
          </div>
        </div>
      </section>

      <OriginSection />

      <Heidi4GovSection />

      <OnboardingSection />

      <section className="grid grid-3">
        {CONTEXT.map((c) => (
          <div key={c.title} className="card card--sm" style={{ gap: 7 }}>
            <span style={{ fontSize: 15.5, fontWeight: 600 }}>{c.title}</span>
            <p className="meta" style={{ fontSize: 13.5, lineHeight: 1.55 }}>{c.text}</p>
          </div>
        ))}
      </section>

      <section className="grid grid-3">
        {SERVICES.map((s) => (
          <div key={s.title} className="card card--sm" style={{ gap: 8 }}>
            <span style={{ color: 'var(--teal-ink)', display: 'flex' }}><IconCheck size={18} /></span>
            <span style={{ fontSize: 16, fontWeight: 600 }}>{s.title}</span>
            <p className="meta" style={{ fontSize: 13.5, lineHeight: 1.55 }}>{s.text}</p>
          </div>
        ))}
      </section>

      <section className="stack" style={{ gap: 14 }}>
        <div className="stack" style={{ gap: 5 }}>
          <h2 style={{ fontSize: 22 }}>Wie sich DVS4U ins swiyu Ökosystem einbettet</h2>
        </div>

        {ECOSYSTEM.stages.map((stage) => (
          <div key={stage.id} className="card" style={{ gap: 16 }}>
            <div className="stack" style={{ gap: 4 }}>
              <span className="eyebrow">{stage.id === 'eid' ? 'Heute. Bundesbausteine' : 'Mit DVS4U'}</span>
              <h3 style={{ fontSize: 18 }}>{stage.title}</h3>
              <p className="meta" style={{ fontSize: 14, lineHeight: 1.6, maxWidth: '76ch' }}>{stage.text}</p>
            </div>
            <EcosystemDiagram stage={stage} />
          </div>
        ))}
      </section>

      <section className="card" style={{ gap: 16 }}>
        <div className="stack" style={{ gap: 4 }}>
          <span className="eyebrow">Schaubild</span>
          <h2 style={{ fontSize: 20 }}>{PROCESS.title}</h2>
          <span className="meta">{PROCESS.subtitle}</span>
        </div>
        <ProcessDiagram />
        <p className="meta" style={{ fontSize: 13.5, lineHeight: 1.6, maxWidth: '82ch' }}>{PROCESS.note}</p>
      </section>


      <section className="card card--dark" style={{ gap: 14 }}>
        <span className="eyebrow eyebrow--light">Weiterlesen</span>
        <h2 style={{ fontSize: 21 }}>Die Leistung im Umsetzungsplan</h2>
        <p style={{ maxWidth: '76ch' }}>
          DVS4U ist Teil der Massnahme «Behördenübergreifende digitale Identifikation etablieren»
          der Digitalen Verwaltung Schweiz. Dort stehen Status, Termine und Verantwortlichkeiten
          laufend nachgeführt.
        </p>
        <div style={{ display: 'flex', gap: 11, flexWrap: 'wrap' }}>
          <a className="btn btn--teal" href={DVS4U_LINK} target="_blank" rel="noreferrer">
            Zum Umsetzungsplan <IconChevron size={17} />
          </a>
          <Link to="/standardisierung" className="btn btn--ghost" style={{ background: 'transparent', color: '#fff', borderColor: 'rgba(255,255,255,0.4)' }}>
            Wie ein Schema entsteht
          </Link>
        </div>
      </section>

    </>
  );
}
