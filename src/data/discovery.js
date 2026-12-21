/*
 * Discovery Catalog. Inhalte der Seite /discovery-catalog.
 *
 * Grundlage ist die Whiteboard-Skizze vom 13.11.2026: I14Y, darunter die
 * Kataloge mit API, Spec und Web, darunter der Discovery-Dienst mit dem
 * Register der Issuer und Verifier, den Flows der Aussteller und den
 * Homepages der Prüfstellen, über eine API angebunden an die Wallet.
 *
 * EU-Stand: TS11 v1.0.1 vom 30.01.2026, Diskussionsthema O der ARF,
 * Durchführungsverordnung (EU) 2025/1569. Abgefragt am 13.11.2026.
 */

export const DISCOVERY_INTRO = {
  eyebrow: 'Discovery Catalog',
  title: 'Vom Schema in I14Y bis zum Nachweis in der Wallet',
  lead:
    'Ein Katalog allein hilft niemandem, solange ihn keine Wallet kennt. Der Discovery Catalog verbindet die '
    + 'Schemas in I14Y mit dem Register der Aussteller und Prüfstellen und macht beides über eine Schnittstelle '
    + 'in der Wallet sichtbar. So findet eine Person, welchen Nachweis sie wo bekommt und wo sie ihn einsetzen kann.',
  note: 'Zielbild und Vorschlag. Rollen und Integrationen sind nicht beschlossen.',
};

/* Die Bausteine der Skizze */
export const NODES = {
  i14y: { title: 'I14Y', sub: 'Schemas und Konzepte', tone: 'petrol' },
  catalog: { title: 'Catalog', sub: 'je Ambitionslevel ein Katalog', tone: 'teal' },
  register: { title: 'Register', sub: 'Issuer und Verifier', tone: 'ice' },
  discovery: { title: 'Discovery', sub: 'Nachweise als Kacheln', tone: 'teal' },
  flow: { title: 'Flow', sub: 'Ausstellung, z. B. ePortal', tone: 'ice' },
  verifier: { title: 'Verifier', sub: 'Homepage der Prüfstelle', tone: 'ice' },
  api: { title: 'API', sub: 'Discovery-Schnittstelle', tone: 'petrol' },
  wallet: { title: 'Wallet', sub: 'swiyu, AGOV, Heidi', tone: 'green' },
  check: { title: 'Heidi Check', sub: 'Prüfen gegen das Schema', tone: 'green' },
};

export const CATALOG_PORTS = ['API', 'Spec', 'Web'];

/* Der Ablauf, Schritt für Schritt durch die Skizze */
export const FLOW_STEPS = [
  {
    id: 'schema',
    title: 'Schema publizieren',
    nodes: ['i14y'],
    text:
      'Wer einen Nachweistyp standardisiert, legt sein Schema in I14Y ab, zum Beispiel '
      + 'urn:vct:ch.egovernment.residency-permit-simple. I14Y hält Struktur und Konzepte, aber keine Angaben '
      + 'dazu, wer den Nachweis ausstellt oder akzeptiert.',
  },
  {
    id: 'catalog',
    title: 'Im Katalog eintragen',
    nodes: ['catalog'],
    text:
      'Der Katalog übernimmt das Schema und ergänzt, was die Wallet braucht: Status, Version, Ambitionslevel, '
      + 'Rulebook und unterstützte Formate. Er bietet das maschinenlesbar über die API an, als Spezifikation für '
      + 'Entwickler und als Webseite für Menschen.',
  },
  {
    id: 'register',
    title: 'Mit dem Register verbinden',
    nodes: ['register', 'discovery'],
    text:
      'Discovery verknüpft jeden Katalogeintrag mit den Ausstellern und Prüfstellen aus dem Register. '
      + 'Vertrauen kommt nicht aus dem Katalog, sondern aus dem Vertrauensregister von swiyu.',
  },
  {
    id: 'wallet',
    title: 'In der Wallet entdecken',
    nodes: ['api', 'wallet'],
    text:
      'Die Wallet fragt die Discovery-API ab und zeigt Kacheln: Welche Nachweise gibt es, wer stellt sie aus, '
      + 'wo kann ich sie einsetzen. Die Wallet muss dafür keinen Katalog selbst pflegen.',
  },
  {
    id: 'flow',
    title: 'Nachweis beziehen',
    nodes: ['flow'],
    text:
      'Eine Kachel führt direkt in den Ausstellprozess, etwa ins ePortal einer Behörde. Am Ende liegt der '
      + 'Nachweis in der Wallet.',
  },
  {
    id: 'use',
    title: 'Nachweis einsetzen und prüfen',
    nodes: ['verifier', 'check'],
    text:
      'Eine weitere Kachel führt zur Homepage der Prüfstelle. Die Prüf-App, hier Heidi Check, holt das Schema '
      + 'aus dem Katalog und prüft, ob der vorgewiesene Nachweis dazu passt.',
  },
];

/* Zwei Kataloge, zwei Verantwortungen */
export const CATALOGS = [
  {
    id: 'al2',
    level: 'Ambitionslevel 2',
    title: 'Katalog der staatlichen Nachweise',
    owner: 'verantwortet von der DVS',
    ownerNote: 'Digitale Verwaltung Schweiz, Umsetzung durch die AGr iSVC',
    logos: ['dvs', 'bund'],
    scope: 'Staatliche Nachweise, deren Inhalt nicht im Gesetz festgelegt ist: Wohnsitzbestätigung, Betreibungsregisterauszug, Strafregisterauszug, Führerausweis.',
    wallets: [
      { name: 'swiyu Wallet', text: 'Discovery als eigener Bereich neben «Meine Nachweise». Kacheln führen in die Ausstellprozesse der Behörden.' },
      { name: 'AGOV App', text: 'Nach dem Login zeigt die App, welche Nachweise die angemeldete Person bei Behörden beziehen kann.' },
    ],
  },
  {
    id: 'al3',
    level: 'Ambitionslevel 3',
    title: 'Katalog des Ökosystems',
    owner: 'verantwortet von DIDAS',
    ownerNote: 'bereitgestellt durch Heidi',
    logos: ['didas', 'heidi'],
    scope: 'Nachweise von Unternehmen, Verbänden und Bildungsanbietern: Mitgliederausweis, Bildungsnachweis, Zertifikat, Mitarbeitendenausweis.',
    wallets: [
      { name: 'Heidi Wallet', text: 'Discovery, Speichern und Prüfen der Nachweise gegen das Schema aus dem Katalog, dazu Unterschriften auf PDF.' },
    ],
  },
];

/* Prüfung des SAC Ausweises in der Demo (Beispieldaten) */
export const SAC_CHECK = {
  verifier: 'Berghütte SAC',
  verifierSub: 'Mitgliederrabatt prüfen',
  attrs: [
    ['Vorname', 'Andrea'],
    ['Nachname', 'Muster'],
    ['Mitgliedernummer', '2611 0453'],
    ['Sektion', 'Bernina'],
    ['Gültig bis', '31.12.2026'],
  ],
  checks: [
    'Signatur des Ausstellers gültig',
    'Aussteller SAC im Vertrauensregister',
    'Schema aus dem Katalog erfüllt',
    'Nicht widerrufen',
  ],
};

/* Heidi Wallet: Bildschirme der echten App und vorgeschlagene Erweiterungen */
export const HEIDI_STEPS = [
  { id: 'start', kind: 'shot', title: 'Startbildschirm', text: 'Die Heidi Wallet mit Nachweisen, Unterschriften und Demo.' },
  { id: 'discover', kind: 'sim', title: 'Nachweise entdecken', text: 'Vorschlag: Die Wallet zeigt Nachweise aus dem Katalog des Ambitionslevels 3, die die Person noch nicht hat.' },
  { id: 'store', kind: 'sim', title: 'Nachweis speichern', text: 'Vorschlag: Vor dem Speichern prüft die Wallet den angebotenen Nachweis gegen sein Schema.' },
  { id: 'nachweise', kind: 'shot', title: 'Gespeicherte Nachweise', text: 'Alle Nachweise der Person, staatliche und private.' },
  { id: 'check-qr', kind: 'sim', duo: true, title: 'Heidi Check zeigt QR-Code', text: 'Vorschlag: Die Berghütte will den SAC Mitgliederausweis sehen. Heidi Check zeigt einen QR-Code, die Heidi Wallet scannt ihn.' },
  { id: 'check-request', kind: 'sim', duo: true, title: 'Angaben freigeben', text: 'Vorschlag: Die Wallet zeigt, wer welche Angaben anfragt. Die Person gibt sie frei oder bricht ab.' },
  { id: 'check-result', kind: 'sim', duo: true, title: 'SAC Ausweis geprüft', text: 'Vorschlag: Heidi Check prüft Signatur, Aussteller und Schema aus dem Katalog und zeigt das Ergebnis.' },
  { id: 'signaturen', kind: 'shot', title: 'Unterschriften', text: 'Ein PDF hochladen und unterschreiben.' },
  { id: 'sign-request', kind: 'shotmod', title: 'PDF signieren', text: 'Swisscom fragt für die Unterschrift Angaben aus der HeidiID+ an.' },
  { id: 'sign-done', kind: 'shot', title: 'Unterschrieben', text: 'Das signierte PDF lässt sich speichern und weitergeben.' },
  { id: 'upload', kind: 'sim', title: 'PDF hochladen', text: 'Vorschlag: Die Empfängerin lädt das signierte PDF in den Swisscom Document Validator.' },
  { id: 'validate', kind: 'sim', title: 'Signatur prüfen', text: 'Vorschlag: Die Empfängerin prüft das PDF mit dem Swisscom Document Validator.' },
];

/* Kacheln aus dem Katalog des Ambitionslevels 3, für die Simulation */
export const AL3_TILES = [
  { id: 'sac', name: 'SAC Mitgliederausweis', issuer: 'Schweizer Alpen-Club SAC', mark: 'SAC', bg: '#b3263a', fg: '#ffffff' },
  { id: 'tcs', name: 'TCS Mitgliederausweis', issuer: 'Touring Club Schweiz', mark: 'TCS', bg: '#f2c400', fg: '#1a1a1a' },
  { id: 'rega', name: 'Rega Ausweis', issuer: 'Schweizerische Rettungsflugwacht Rega', mark: 'Rega', bg: '#d6001c', fg: '#ffffff' },
  { id: 'cumulus', name: 'Cumulus Karte', issuer: 'Migros', mark: 'Cumulus', bg: '#ff6b00', fg: '#ffffff' },
  { id: 'supercard', name: 'Coop Supercard', issuer: 'Coop', mark: 'Supercard', bg: '#e2001a', fg: '#ffffff' },
];

/* Prüfung eines Nachweises gegen das Schema aus dem Katalog */
export const SCHEMA_CASES = [
  { id: 'ok', label: 'Passt zum Schema' },
  { id: 'missing', label: 'Pflichtattribut fehlt' },
  { id: 'unknown', label: 'Typ nicht im Katalog' },
  { id: 'retired', label: 'Version zurückgezogen' },
];

/* Die EU: TS11 und die beiden Kataloge der Kommission */
export const EU = {
  title: 'So macht es die EU',
  lead:
    'Die eIDAS-Verordnung verlangt zwei Kataloge, die die Europäische Kommission betreibt. Die technische '
    + 'Spezifikation dazu ist TS11, Fassung 1.0.1 vom 30.01.2026.',
  points: [
    { k: 'Rechtsgrundlage', v: 'Art. 45e eIDAS, Durchführungsverordnung (EU) 2025/1569, Art. 7 für den Attributkatalog und Art. 8 für den Katalog der Attestierungsschemata' },
    { k: 'Zwei Kataloge', v: 'Ein Katalog der Attribute aus authentischen Quellen und ein Katalog der Attestierungsschemata mit Verweis auf das menschenlesbare Rulebook' },
    { k: 'Betrieb', v: 'Die Kommission. Rulebooks liegen öffentlich auf GitHub, Schemas sind über die API abrufbar' },
    { k: 'Eintrag je Schema', v: 'ID, Version nach SemVer, Rulebook-URI, Sicherheitsniveau, Bindungsart, Formate wie dc+sd-jwt und mso_mdoc, persistente Schema-URI, Vertrauensmodell' },
    { k: 'Schnittstelle', v: 'REST nach OpenAPI 3.1, Antworten JWS-signiert. GET /schemas zum Suchen, PUT und DELETE nur für berechtigte Registrierende' },
    { k: 'Wer registriert', v: 'Aussteller qualifizierter und öffentlicher Attestierungen sollen registrieren, für übrige ist es freiwillig und empfohlen' },
    { k: 'Vertrauen', v: 'Über Vertrauenslisten nach ETSI TS 119 612, Listen vertrauenswürdiger Entitäten nach ETSI TS 119 602 oder OpenID Federation' },
    { k: 'Wallet', v: 'Wallets sollen den Katalog nicht zur Laufzeit abfragen müssen. Er dient als Informationsquelle, Wallets und Prüfstellen können Schemas über die persistenten URIs validieren' },
    { k: 'Ausblick', v: 'ETSI entwickelt daraus die Norm EN 319 482-3, geplant für den 31.10.2027' },
  ],
};

/* Die Schweiz: wie es umgesetzt werden könnte */
export const CH = {
  title: 'So könnte es die Schweiz umsetzen',
  lead: 'Ein Vorschlag, der die Skizze mit dem EU-Modell verbindet, ohne die Rollen der Vorstudie zu verschieben.',
  steps: [
    { t: 'Ein Datenmodell für beide Kataloge', d: 'Die Einträge folgen dem SchemaMeta-Modell von TS11. Damit lesen Wallets den Katalog der DVS und den von DIDAS mit demselben Code, und ein späterer Abgleich mit der EU bleibt einfach.' },
    { t: 'I14Y bleibt die Ablage der Schemas', d: 'Die persistente Schema-URI im Katalog zeigt auf I14Y, zum Beispiel urn:vct:ch.<organisation>.<name>. Der Katalog verwaltet keine Schemas, er beschreibt sie.' },
    { t: 'Vertrauen aus swiyu', d: 'Im Feld für das Vertrauensmodell steht das Vertrauensregister von swiyu. Ob ein Aussteller vertrauenswürdig ist, entscheidet nicht der Katalog.' },
    { t: 'Eine Discovery-API für alle Wallets', d: 'swiyu Wallet, AGOV App und Heidi Wallet nutzen dieselbe Schnittstelle. Jede Wallet entscheidet selbst, welche Ambitionslevels sie anzeigt.' },
    { t: 'Kacheln mit Verweis auf Flow und Prüfstelle', d: 'Ergänzend zur EU erhält jeder Eintrag Verweise auf den Ausstellprozess und auf Prüfstellen. Das ist der Teil, den TS11 offen lässt und der für Nutzerinnen den Unterschied macht.' },
    { t: 'Pilot mit Ambitionslevel 3', d: 'Heidi stellt den Katalog von DIDAS bereit und bindet ihn in die Heidi Wallet ein. Die Erfahrungen fliessen in den Katalog der DVS und in die Integration in swiyu und AGOV.' },
  ],
};

export const SOURCES = [
  { label: 'EU. TS11 v1.0.1, Kataloge für Attribute und Attestierungen', url: 'https://github.com/eu-digital-identity-wallet/eudi-doc-standards-and-technical-specifications/blob/main/docs/technical-specifications/ts11-interfaces-and-formats-for-catalogue-of-attributes-and-catalogue-of-schemes.md' },
  { label: 'EU. Issue 21, EC TS11 v1.0.1 (2026-01)', url: 'https://github.com/eu-digital-identity-wallet/eudi-doc-standards-and-technical-specifications/issues/21' },
  { label: 'EU. ARF, Diskussionsthema O, Kataloge für Attestierungen', url: 'https://eudi.dev/2.4.0/discussion-topics/o-catalogues-for-attestations/' },
  { label: 'Swisscom. Document Validator', url: 'https://trustservices.swisscom.com/en/products/validator/document-validator' },
  { label: 'Bund. swiyu Wallet und Nachweise', url: 'https://swiyu.admin.ch/de' },
  { label: 'Bund. AGOV access', url: 'https://www.agov.admin.ch/en/qustions-and-answers' },
];
