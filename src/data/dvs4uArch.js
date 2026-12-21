/**
 * DVS4U in der verwaltungsübergreifenden Gesamtarchitektur.
 *
 * Quelle: Architekturmodell der DVS Architektur-Arbeitsgruppe, Sicht
 * «DVS4u Struktur DVS» (TOGAF ADM, Phase B Business Architecture),
 * Repository swiss/dps-architecture-work-group, Stand 10.11.2026, Lizenz Apache 2.0.
 * Die Beschreibungen sind aus der Dokumentation der Elemente gekürzt.
 *
 * Die Abdeckung durch Heidi4Gov ist eine Einschätzung von VIANDAR Consulting am Beispiel Heidi4Gov (Entwurf).
 *   ja     Heidi4Gov deckt das Element ab
 *   teil   teilweise abgedeckt oder mit Bedingungen
 *   gap    Lücke unserer Lösung
 *   aussen Aufgabe des Kantons oder des Bundes, nicht Teil von Heidi4Gov
 */

export const ARCH_SOURCE = {
  view: 'DVS4u Struktur DVS',
  phase: 'TOGAF ADM, Phase B: Business Architecture',
  doc: 'Geschäftsarchitektur DVS4u im Kontext der Architektur Vision 2050 (eCH-0279), des Verwaltungshandelns (eCH-0287) und von eCH-0122.',
  url: 'https://swiss.github.io/dps-architecture-work-group/?view=id-ac9ac54c82ac4c66bc72222508e48205',
  repo: 'https://github.com/swiss/dps-architecture-work-group',
  stand: '10.11.2026',
};

export const COVER = {
  ja: { label: 'Abgedeckt', short: 'abgedeckt' },
  teil: { label: 'Teilweise', short: 'teilweise' },
  gap: { label: 'Lücke', short: 'Lücke' },
  aussen: { label: 'Aufgabe Kanton oder Bund', short: 'ausserhalb' },
};

export const ROLES = {
  betroffene: { label: 'Betroffene', text: 'Nutzende der Leistung' },
  behoerde: { label: 'Behörde', text: 'Erbringt die Behördenleistung' },
  partner: { label: 'Partner', text: 'Wirken im Kontext der Leistung mit' },
};

export const PLATFORMS = {
  egov: {
    label: 'eGov-Plattform',
    text: 'Einheitliche Erfahrung für die Betroffenen, wenn sie öffentliche Leistungen nutzen (eCH-0279, Kap. 5.5).',
  },
  verwaltung: {
    label: 'Digitale Verwaltungsplattform',
    text: 'Informationssysteme der Verwaltung für die Produktion von Leistungen und für Referenzdaten (eCH-0279, Kap. 5.5).',
  },
  partner: {
    label: 'Partner Plattform',
    text: 'Elektronische Schnittstellen für Partner, damit Daten und Dienste zwischen Staat und Partnern zusammenspielen (eCH-0279, Kap. 5.5).',
  },
};

/** Elemente, nach Ebenen der Sicht. Reihenfolge von oben nach unten wie im Modell. */
export const LAYERS = [
  {
    id: 'fach',
    title: 'DVS4U Fachprozess',
    roles: ['betroffene', 'behoerde'],
    platforms: ['egov'],
    items: [
      {
        id: 'nachweis-soll', name: 'Nachweis (SOLL)', type: 'Darstellung',
        doc: 'Nachweise, die aus Registern und der Vertrauensinfrastruktur zuverlässig verwaltet werden, zum Beispiel ID, Ausländerausweis, Pass, e-ID. Als VC sind sie 1:1 Replikate der Geschäftsobjekte aus den Registern (Hypothese 2: weniger Geschäftsobjekte zusammengefasst als auf Papier).',
        cover: 'gap',
        note: 'Heidi4Gov stellt aus, was das Portal oder die Fachapplikation über die API liefert. Ein Standardanschluss an amtliche Register, zum Beispiel an das Einwohnerregister nach eCH-0020, fehlt. Heute ist das Projektarbeit pro Kanton.',
      },
      {
        id: 'kundenschalter', name: 'Kundenschalter', type: 'Geschäftsdienst',
        doc: 'Schalter und Portale, über die Betroffene eine Leistung anfragen. Er greift auf den Nachweis und den Kundenfall zu und löst die Leistung aus.',
        cover: 'ja',
        note: 'Die Heidi Web Components bauen QR-Code und Ablauf direkt ins Portal des Kantons ein. Das Portal selbst bleibt beim Kanton.',
      },
      {
        id: 'kundenfall', name: 'Kundenfall', type: 'Geschäftsobjekt',
        doc: 'Das Anliegen der Person am Schalter.',
        cover: 'aussen',
        note: 'Wird in Portal und Fachapplikation des Kantons geführt.',
      },
    ],
  },
  {
    id: 'leistung',
    title: 'DVS4U Leistungserbringung',
    roles: ['behoerde'],
    platforms: ['verwaltung'],
    doc: 'Input: Anfragen aus Schalter und Portalen. Verarbeitung: Behördenleistung für Betroffene anbieten. Output: Update Register, Events an andere Behördenleistungen.',
    items: [
      {
        id: 'geschaeftsfall', name: 'Geschäftsfall', type: 'Geschäftsobjekt',
        doc: 'Dokumentiert die Veränderung durch das Geschäft, mit Referenzen und Kopien der Informationen zur Nachvollziehbarkeit.',
        cover: 'teil',
        note: 'Das Heidi Cockpit protokolliert Ausstellung und Prüfung. Eine Rückmeldung in die Geschäftsverwaltung oder Fachapplikation des Kantons ist nicht Standard.',
      },
      {
        id: 'leistung', name: 'Leistung', type: 'Geschäftsdienst',
        doc: 'Ergebnis staatlichen Handelns, das eine Behörde für Leistungsbezüger erbringt (eCH-0122, eCH-0177). Fliesst in die amtlichen Register.',
        cover: 'aussen',
        note: 'Die Behördenleistung erbringt der Kanton. Heidi4Gov liefert den digitalen Nachweis dazu.',
      },
      {
        id: 'abwickeln', name: 'Geschäftsfall abwickeln', type: 'Fähigkeit',
        doc: 'Der Leistungsbezüger löst den Geschäftsfall aus, wirkt mit und sendet und empfängt Informationen.',
        cover: 'aussen',
        note: 'Teil der Fachapplikation des Kantons.',
      },
    ],
  },
  {
    id: 'nachweis',
    title: 'DVS4U Nachweisverwaltung',
    subtitle: 'Datensicht',
    roles: ['behoerde', 'partner'],
    platforms: ['partner', 'verwaltung'],
    items: [
      {
        id: 'vc-manager', name: 'VC-Manager', type: 'Geschäftsdienst',
        doc: 'Verifiable Credential Manager. Verwendet die VC-Schemas aus I14Y.',
        cover: 'ja',
        note: 'Das Heidi Cockpit übernimmt diese Rolle: Schemas, Ausstellung, Widerruf, Benutzer und Rollen.',
      },
      {
        id: 'issuer', name: 'Generic Issuer', type: 'Geschäftsdienst',
        doc: 'swiyu liefert den Generic Issuer für Projekte, für Web und Mobile.',
        cover: 'ja',
        note: 'Der Heidi Issuer ist mit swiyu interoperabel und in der Schweiz gehostet. Der Kanton kann auch den originalen swiyu Generic Issuer wählen.',
      },
      {
        id: 'verifier', name: 'Generic Verifier', type: 'Geschäftsdienst',
        doc: 'swiyu liefert den Generic Verifier für Projekte, für Web und Mobile.',
        cover: 'ja',
        note: 'Der Heidi Verifier ist mit swiyu interoperabel. Der Kanton kann auch den originalen swiyu Generic Verifier wählen.',
      },
      {
        id: 'information', name: 'Information', type: 'Fähigkeit',
        doc: 'Die Daten, aus denen Nachweise entstehen. Bereitgestellt durch die Digitale Verwaltungsplattform.',
        cover: 'gap',
        note: 'Es gibt keinen vorgefertigten Datenzugang zur Verwaltungsplattform des Kantons. Jede Datenquelle wird im Projekt angebunden.',
      },
    ],
  },
  {
    id: 'vertrauen',
    title: 'Vertrauensinfrastruktur',
    roles: ['partner'],
    platforms: [],
    items: [
      {
        id: 'wallet', name: 'User-Wallet', type: 'Geschäftsdienst',
        doc: 'Digitale Anwendung, mit der Personen ihre Schlüssel und Verifiable Credentials dezentral ablegen, verwalten und nutzen (eCH-0219-2).',
        cover: 'ja',
        note: 'swiyu Wallet im Ambitionslevel 2. Die Heidi Wallet mit SDK im Ambitionslevel 3.',
      },
      {
        id: 'base', name: 'Basis-Register', type: 'Geschäftsdienst',
        doc: 'Base Registry. Verzeichnis der DIDs und ihrer Schlüssel.',
        cover: 'teil',
        note: 'Der Dienstleister erledigt Eintrag und DID für den Kanton. Produktiv geht das erst, wenn der Bund die Produktion öffnet.',
      },
      {
        id: 'trust', name: 'Vertrauens-Register', type: 'Geschäftsdienst',
        doc: 'Trust Registry. Bestätigt, dass ein Identifikator zu einer realen Organisation gehört.',
        cover: 'teil',
        note: 'Profilprüfung durch den Kanton, Besitznachweis durch den Dienstleister. Produktion beim Bund noch nicht verfügbar.',
      },
    ],
  },
  {
    id: 'register',
    title: 'Amtliche Register',
    roles: ['behoerde'],
    platforms: ['verwaltung'],
    items: [
      {
        id: 'geschaeftsobjekt', name: 'Geschäftsobjekt', type: 'Geschäftsobjekt',
        doc: 'Status wird vom Register geführt und durch Geschäfte verändert und dokumentiert (eCH-0287).',
        cover: 'aussen',
        note: 'Bleibt im Register des Kantons.',
      },
      {
        id: 'register', name: 'Register', type: 'Geschäftsdienst',
        doc: 'Information zur Zeit über ein Objekt, also sein Lebenszyklus.',
        cover: 'gap',
        note: 'Ändert sich das Objekt im Register, etwa bei einem Umzug, muss der Nachweis widerrufen werden. Widerruf über die Statusliste ist implementiert, ein automatischer Refresh des Nachweises aus Registerereignissen ist nicht vorgesehen.',
      },
      {
        id: 'kern', name: 'Kernfähigkeiten Voraussetzung', type: 'Fähigkeit',
        doc: 'Kernaufgaben mit Voraussetzungscharakter, häufig das Führen von Registern für Einwohner, Unternehmen und Behörden (eCH-0122).',
        cover: 'aussen',
        note: 'Aufgabe der registerführenden Stelle.',
      },
    ],
  },
  {
    id: 'i14y',
    title: 'I14Y',
    roles: ['partner'],
    platforms: [],
    items: [
      {
        id: 'schemas', name: 'VC Schemas Content Standards', type: 'Geschäftsobjekt',
        doc: 'Die Schemas der Nachweise, publiziert in I14Y. Verbunden mit dem VC-Manager und dem VC-Katalog.',
        cover: 'ja',
        note: 'Heidi4Gov nutzt standardisierte Schemas, wo es sie gibt, und pflegt sie mit CI/CD. Der Abgleich mit I14Y läuft automatisch.',
      },
      {
        id: 'katalog', name: 'VC-Katalog', type: 'Geschäftsobjekt',
        doc: 'Katalog der Leistungen und Nachweise.',
        cover: 'gap',
        note: 'Einen VC-Katalog in I14Y gibt es noch nicht. Unser Discovery Catalog zeigt, wie er aussehen kann, ist aber ein Prototyp.',
      },
    ],
  },
];

/** Begriffe, Treiber und offene Punkte, die das Modell selbst als Lücke führt. */
export const CONCEPTS = [
  { name: 'Nachweis', rel: 'wird zu', to: 'Digitaler Nachweis (VC)', note: 'Beziehung im Modell noch offen (tbd).' },
  { name: 'Nachweis (SOLL)', rel: 'ist eine Spezialisierung von', to: 'Nachweis', note: 'Laut Modell eine Glossarfrage.' },
];

export const DRIVER = {
  name: 'Planbare Kosten der Digitalisierung',
  syn: 'Investitionsschutz',
  rel: 'Der Nachweis (SOLL) beeinflusst ihn über den Parallelbetrieb von Papier und digital.',
  cover: 'ja',
  note: 'Heidi4Gov ist ein Betriebsmodell mit festen Leistungen für Einführung und Betrieb. Der Kanton muss Issuer, Verifier und Betrieb nicht selbst aufbauen.',
};

export const MODEL_GAPS = [
  {
    name: 'Glossar',
    doc: 'In Termdat und anderen Dokumenten zu DVS4U wurde kein Glossar gefunden. Vorschlag des Modells: Glossar im Modell festlegen und mit Termdat abgleichen.',
    chance: 'Die Begriffe in unserem Katalog (Nachweis, digitaler Nachweis, Aussteller, Prüfer) können als Beitrag dienen.',
  },
  {
    name: 'Nachweise sind ein Replikat zu einem bestimmten Zeitpunkt aus einem Register',
    doc: 'Ein Nachweis zeigt den Stand des Registers zum Zeitpunkt der Ausstellung.',
    chance: 'Darum braucht es den Widerruf, wenn sich das Register ändert. Siehe Lücke beim Register.',
  },
  {
    name: 'High Level Use Cases (Hypothesen)',
    doc: 'Erst-Ausstellung. Ersatz-Ausstellung bei Verlust des Geräts. Ausstellung nach Ablauf der Gültigkeit. Entzug vor Ablauf (Revocation).',
    chance: 'Siehe Abdeckung der Anwendungsfälle oben.',
  },
];

/** Die vier Anwendungsfälle aus dem Modell und wie weit Heidi4Gov sie heute abdeckt. */
export const USE_CASES = [
  { name: 'Erst-Ausstellung', cover: 'ja', note: 'Kernablauf von Heidi4Gov.' },
  { name: 'Ersatz-Ausstellung nach Verlust des Geräts', cover: 'teil', note: 'Technisch möglich. Ein Standardablauf mit erneuter Identifikation und Widerruf der alten Kopie ist noch festzulegen.' },
  { name: 'Ausstellung nach Ablauf der Gültigkeit', cover: 'ja', note: 'Gültigkeit wird im Schema gesetzt, neue Ausstellung wie bei der Erst-Ausstellung.' },
  { name: 'Entzug vor Ablauf (Revocation)', cover: 'teil', note: 'Widerruf über das Cockpit geht. Der automatische Auslöser aus dem Register fehlt.' },
];

/** Einordnung in die Architektur Vision 2050 (eCH-0279), rechts im Modell. */
export const VISION = [
  { name: 'Stakeholder', text: 'Betroffene, Behörde, Partner' },
  { name: 'Behördenleistungen', text: 'Kernfähigkeiten mit Vollzugscharakter', maps: 'Leistungserbringung' },
  { name: 'Befähiger', text: 'Kernfähigkeiten Voraussetzung, Führung, Support', maps: 'Amtliche Register, Nachweisverwaltung, Vertrauensinfrastruktur, I14Y' },
  { name: 'Plattformen', text: 'eGov, Digitale Verwaltung, Partner', maps: 'Fachprozess, Leistungserbringung, Nachweisverwaltung' },
  { name: 'Infrastrukturen', text: 'Speicher, Datenkommunikation, Rechner', maps: 'Hosting', cover: 'ja', note: 'Heidi4Gov läuft in der Schweiz, vom physischen Server bis zur Lösung bei Ubique.' },
];

/** Die wichtigsten Beziehungen der Sicht, in Worten. */
export const FLOWS = [
  'Betroffene wenden sich an den Kundenschalter. Er greift auf Nachweis (SOLL) und Kundenfall zu.',
  'Der Kundenschalter löst die Leistung aus. Die Leistung schreibt in die amtlichen Register.',
  'Der Nachweis (SOLL) realisiert das Geschäftsobjekt aus dem Register.',
  'Der VC-Manager nutzt die VC-Schemas aus I14Y. Die Schemas speisen den VC-Katalog.',
  'Die Partner Plattform bedient die Nachweisverwaltung. Die Digitale Verwaltungsplattform liefert Information, Register und Geschäftsabwicklung.',
];
