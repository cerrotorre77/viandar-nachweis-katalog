/**
 * Demo-Datensatz des Prototyps.
 * Struktur der Sichten nach der Vorstudie «Swiss Ecosystem Discovery Catalog»
 * (DVS / accelerate.swiss, Juni 2026). Inhalte sind Demo-Daten, ausser wo
 * anders vermerkt.
 */

export const STATUS = {
  live: { label: 'Live', badge: 'badge--live', dot: 'var(--green)', plain: 'Wird ausgestellt' },
  pilot: { label: 'Pilot', badge: 'badge--pilot', dot: 'var(--teal)', plain: 'Im Pilotbetrieb' },
  planned: { label: 'Geplant', badge: 'badge--planned', dot: '#74ebc2', plain: 'In Planung' },
  open: { label: 'Offene Anfrage', badge: 'badge--open', dot: 'var(--amber)', plain: 'Noch kein Aussteller' },
};

/**
 * Die ausgebaute Referenzdemo zum Gesundheitsfall liegt als eigene Seite
 * neben dem Katalog, nicht im Katalog selber. Darum ein gewöhnlicher Verweis
 * auf die Adresse und kein Router-Link, der im Fragment landen würde.
 */
export const HEALTH_DEMO = {
  href: 'https://demo.heidi-universe.ch/health',
  label: 'Referenzdemo öffnen',
  note: 'demo.heidi-universe.ch/health',
};

/** Dasselbe für den Bildungsfall, die Originaldemo des SVEB. */
export const SVEB_DEMO = {
  href: 'https://demo.heidi-universe.ch/sveb',
  label: 'Referenzdemo öffnen',
  note: 'demo.heidi-universe.ch/sveb',
};

/**
 * Die Anbieter, die Bildungsnachweise ausstellen. Gemeldet vom SVEB,
 * Stand 03.11.2026. Kürzel aufgelöst, wo die Bezeichnung öffentlich belegt
 * ist, sonst in der gemeldeten Schreibweise belassen.
 */
const BILDUNGS_ANBIETER = [
  'Stiftung ECAP',
  'Hochschule Luzern',
  'Lernwerkstatt Olten',
  'SAH Zentralschweiz',
  'Flying Teachers',
  'Lernloft',
  'Lifelong Learning Center, Uni Bern',
  'CVPC',
  'CIP Tramelan',
  'CPI Genf',
  'ifage Genf',
  'Avenir Formation, Delémont',
  'ARPIH Yverdon',
  'SmartTalk',
];

/** Dieselbe Liste, je Nachweis mit dem passenden Zustand. */
const bildungsAnbieter = (state) => BILDUNGS_ANBIETER.map((name) => ({ name, state }));

export const credentials = [
  {
    id: 'wohnsitzbestaetigung',
    demo: { to: '/ar-wohnsitz', label: 'Wohnsitzbestätigung ausstellen und prüfen', cta: 'In Appenzell Ausserrhoden beziehen' },
    useCaseId: 'wohnungsmiete',
    name: 'Wohnsitzbestätigung',
    schema: 'urn:vct:ch.egovernment.residency-permit-simple',
    format: 'SD-JWT VC',
    status: 'live',
    statusLabel: 'Live',
    al: 'AL2',
    sector: 'Öffentliche Verwaltung',
    issuerShort: 'Einwohnerdienste der Gemeinde',
    issuer: 'Einwohnerdienste der Gemeinden · via I14Y publiziert',
    reuse: '4 Anwendungsfälle',
    summary: 'Bestätigt, wo Sie angemeldet sind, ausgestellt von Ihrer Gemeinde.',
    plain:
      'Der digital verifizierbare fälschungssichere Nachweis, wo Sie angemeldet sind. Ihre Gemeinde stellt ihn aus, Sie haben ihn in der Wallet und weisen ihn vor, statt eine Papierbescheinigung zu bestellen oder eine Ausweiskopie hochzuladen.',
    description:
      'Amtliche Bestätigung des angemeldeten Wohnsitzes einer Person, ausgestellt durch die Einwohnerdienste der Wohnsitzgemeinde. Ersetzt die papierene Wohnsitzbescheinigung und den Upload von Ausweiskopien, datensparsam vorweisbar über selektive Offenlegung einzelner Attribute.',
    privacyNote:
      'Sie geben nur frei, was gefragt ist. Für eine Mietbewerbung reichen meist Ort und Wohnsitzart. Geburtsdatum und Strasse bleiben in der Wallet.',
    attributes: [
      { key: 'givenName', label: 'Vorname', type: 'string', art: 'eCH-0044 · Personenidentifikation', required: true, sd: true },
      { key: 'familyName', label: 'Name', type: 'string', art: 'eCH-0044 · Personenidentifikation', required: true, sd: true },
      { key: 'dateOfBirth', label: 'Geburtsdatum', type: 'date', art: 'eCH-0044 · Personenidentifikation', required: true, sd: true },
      { key: 'residenceStreet', label: 'Strasse und Hausnummer', type: 'string', art: 'eCH-0010 · Postadresse', required: true, sd: true },
      { key: 'residencePostalCode', label: 'Postleitzahl', type: 'string', art: 'eCH-0010 · Postadresse', required: true, sd: true },
      { key: 'residenceTown', label: 'Ort', type: 'string', art: 'eCH-0010 · Postadresse', required: true, sd: true },
      { key: 'municipalityBfsNumber', label: 'BFS-Gemeindenummer', type: 'integer', art: 'eCH-0007 · Gemeinden', required: true, sd: true },
      { key: 'residenceType', label: 'Wohnsitzart (Haupt- / Nebenwohnsitz)', type: 'enum', art: 'eCH-0011 · Personendaten', required: true, sd: true },
      { key: 'moveInDate', label: 'Zuzugsdatum', type: 'date', art: 'eCH-0011 · Personendaten', required: false, sd: true },
      { key: 'issuanceDate', label: 'Ausstellungsdatum', type: 'date', art: 'eCH-0104 · Digitaler Wohnsitznachweis', required: true, sd: false },
    ],
    uses: [
      'Wohnung mieten. Bewerbung ohne Papierbelege',
      'Konto eröffnen bei Bank oder Versicherung',
      'Kita-Platz oder Schulanmeldung in der Gemeinde',
      'Fahrzeug immatrikulieren oder leasen',
    ],
    refs: [
      { k: 'Credential-Format', v: 'SD-JWT VC' },
      { k: 'Schema-Quelle', v: 'I14Y. Interoperabilitätsplattform' },
      { k: 'Schema-Version', v: 'v1.0.2 · publiziert 03/2026' },
      { k: 'Norm', v: 'eCH-0104 Digitaler Wohnsitznachweis V1.0.0 · In Arbeit' },
      { k: 'Semantische Basis', v: 'eCH-0007 · eCH-0010 · eCH-0011 · eCH-0044' },
      { k: 'Gültigkeit', v: '90 Tage ab Ausstellung' },
      { k: 'Widerruf', v: 'Statusliste (swiyu Status Registry)' },
    ],
    /** Angaben aus dem eCH-Standarddokument (Entwurf vom 22.05.2026). */
    norm: {
      id: 'eCH-0104',
      title: 'Digitaler Wohnsitznachweis',
      version: 'V1.0.0',
      state: 'In Arbeit · öffentliche Konsultation für 2026 angekündigt',
      group: 'Fachgruppe Meldewesen · Verein eCH',
      plain:
        'Damit die Wohnsitzbestätigung überall gleich aussieht, ist sie als eCH-Standard festgeschrieben: eCH-0104 legt fest, welche Angaben eine Gemeinde übermitteln muss, damit daraus ein digitaler Nachweis in der Wallet wird.',
      purpose:
        'Der Standard definiert die Attribute, welche für die Ausstellung einer einfachen digitalen Wohnsitzbestätigung auf der für die e-ID aufgebauten Vertrauensinfrastruktur zu übermitteln sind. Die Ausstellung erfolgt in der swiyu-App. Der Katalog der digitalen Nachweise wird auf der Plattform I14Y des BFS bereitgestellt.',
      scope: [
        { label: 'Normale Wohnsitzbestätigung', on: true },
        { label: 'Wohnsitzbestätigung mit Zuzug und Wegzug', on: true },
        { label: 'Komplexe Wohnsitznachweise, weiterhin in Papierform', on: false },
      ],
      elements: [
        { k: 'Ausstelldatum', v: 'Datum nach ISO 8601', req: true },
        { k: 'issuingAuthorityType', v: 'Bezeichnung der ausstellenden Behörde, Aufbau nach eID-Vorgabe', req: true },
        { k: 'issuingMunicipalityType', v: 'BFS-Gemeindenummer (eCH-0007), Gemeindename optional', req: true },
        { k: 'personInformationType', v: 'Amtlicher Name und Vornamen (eCH-0044), Geburtsdatum, Staatsangehörigkeit (eCH-0011), Heimatorte bei Schweizer Bürgerinnen und Bürgern', req: true },
        { k: 'dwellingAddressType', v: 'Wohnadresse nach eCH-0010, inklusive Gebäude- und Wohnungsidentifikator EGID / EWID', req: true },
        { k: 'moveDataType', v: 'Zuzugsdatum und Herkunftsort, Wegzugsdatum und Zielort', req: true },
      ],
      elementsNote:
        'Alle Angaben werden im Element simpleProofOfResidence übermittelt. Ist eine Person in der Gemeinde geboren, gilt das Geburtsdatum als Zuzugsdatum. Beim Wegzug ins Ausland entfällt der Zielort.',
      principles: [
        'Es sind immer alle bekannten identifizierenden Merkmale zu liefern.',
        'Es sind immer die per Stichtag gültigen Daten zu liefern.',
        'Es dürfen nur Daten elektronisch ausgetauscht werden, die verifiziert und aktuell gehalten sind.',
      ],
      baseStandards: [
        { id: 'eCH-0007', v: 'Datenstandard Gemeinden' },
        { id: 'eCH-0010', v: 'Datenstandard Postadresse' },
        { id: 'eCH-0011', v: 'Datenstandard Personendaten' },
        { id: 'eCH-0044', v: 'Austausch von Personenidentifikationen' },
      ],
      contributors: [
        'Verband Schweizerischer Einwohnerdienste VSED',
        'Digitale Verwaltung Schweiz DVS',
        'Bundeskanzlei',
        'Kanton Basel-Stadt',
        'innosolv AG',
        'Abraxas Informatik AG',
        'mabuco GmbH',
      ],
    },
    issuerRegions: [
      {
        name: 'Kanton Appenzell Ausserrhoden',
        state: 'live',
        note: 'Flächendeckend bereit, alle 20 Gemeinden stellen die Wohnsitzbestätigung aus.',
        municipalities: [
          'Herisau',
          'Hundwil',
          'Schönengrund',
          'Schwellbrunn',
          'Stein',
          'Urnäsch',
          'Waldstatt',
          'Bühler',
          'Gais',
          'Speicher',
          'Teufen',
          'Trogen',
          'Grub',
          'Heiden',
          'Lutzenberg',
          'Rehetobel',
          'Reute',
          'Wald',
          'Walzenhausen',
          'Wolfhalden',
        ],
      },
    ],
    issuers: [],
    issuersNote: 'Weitere Kantone und Gemeinden noch nicht angeschlossen.',
    issuerCount: '20 Gemeinden',
    verifiers: [
      { name: 'Immobilienverwaltungen', count: '9 registriert' },
      { name: 'Banken. KYC / Onboarding', count: '6 registriert' },
      { name: 'Krankenversicherer', count: '4 registriert' },
      { name: 'Telekom-Anbieter', count: '3 registriert' },
    ],
    demand: '~340 000',
    governance: [
      { k: 'Rechtsgrundlage', v: 'Kantonales Registerrecht · Registerharmonisierungsgesetz (RHG)' },
      { k: 'Vertrauensanker', v: 'swiyu Base & Trust Registry. Aussteller akkreditiert' },
      { k: 'Verifier-Aufsicht', v: 'Registrierungspflicht für Abfragezwecke (BJ, ab 2027)' },
      { k: 'Kuratierung', v: 'DVS Arbeitsgruppe iSVC · letzte Prüfung 04/2026' },
    ],
    lifecycle: [
      { label: 'Bedarf deklariert', date: '2024', done: true },
      { label: 'Schema publiziert', date: '03/2026', done: true },
      { label: 'Produktiv ausgestellt', date: '06/2026', done: true, current: true },
      { label: 'Flächendeckend (alle Kantone)', date: 'geplant', done: false },
    ],
    useCases: [
      { title: 'Wohnungsmiete digital abschliessen', meta: 'Sektor Wohnen · 4 Nachweise · 1 Lücke', state: 'ENTWURF', tone: 'badge--pilot', to: '/use-cases/wohnungsmiete' },
      { title: 'Kontoeröffnung / digitale Kundenaufnahme', meta: 'Sektor Finanzen · 3 Nachweise · vollständig', state: 'LIVE', tone: 'badge--live' },
      { title: 'Fahrzeugleasing. Antrag und Immatrikulation', meta: 'Sektor Mobilität · 5 Nachweise · 2 Lücken', state: 'BLOCKIERT', tone: 'badge--open' },
      { title: 'Anmeldung Kita-Platz der Wohnsitzgemeinde', meta: 'Sektor Öffentliche Verwaltung · 2 Nachweise · vollständig', state: 'LIVE', tone: 'badge--live' },
    ],
  },

  {
    id: 'wohnsitzbestaetigung-rc',
    useCaseId: 'wohnungsmiete',
    name: 'Wohnsitzbestätigung RC 1.0',
    schema: 'Schema folgt auf I14Y · nach eCH-0104 V1.0.0',
    format: 'SD-JWT VC',
    status: 'planned',
    statusLabel: 'Release Candidate 1.0 · Schema folgt auf I14Y',
    al: 'AL2',
    alNote: 'Ein staatlicher Nachweis der Gemeinden. Die Attribute legt eCH-0104 fest, das Schema wird auf I14Y publiziert.',
    sector: 'Öffentliche Verwaltung',
    issuerShort: 'Einwohnerdienste der Gemeinde',
    issuer: 'Einwohnerdienste der Gemeinden · Schema nach eCH-0104',
    reuse: '4 Anwendungsfälle',
    summary: 'Die nächste Version der Wohnsitzbestätigung, genau nach dem eCH-Standard 0104.',
    plain:
      'Diese Version der Wohnsitzbestätigung folgt Feld für Feld dem eCH-Standard 0104. Neu sind '
      + 'Staatsangehörigkeit und Heimatorte, die genaue Adresse mit Gebäude- und Wohnungsnummer sowie Zuzug '
      + 'und Wegzug. Die Felder heissen so, wie sie auf I14Y erscheinen werden. Sobald das Schema dort '
      + 'publiziert ist, kann jede Gemeinde den gleichen Nachweis ausstellen.',
    description:
      'Release Candidate 1.0 der Wohnsitzbestätigung auf Basis des Entwurfs eCH-0104 V1.0.0 vom 18.11.2026 '
      + '(Status in Arbeit, Fachgruppe Meldewesen) und des XML-Schemas eCH-0104-1-0.xsd vom 09.10.2026. Der '
      + 'Standard deckt die normale Wohnsitzbestätigung und die Wohnsitzbestätigung mit Zuzug und Wegzug ab. '
      + 'Die Attribute stehen in der Schreibweise snake_case, wie sie die Attributtabelle des Standards für I14Y '
      + 'vorsieht. Das Schema auf I14Y ist angekündigt.',
    privacyNote:
      'Sie geben nur frei, was gefragt ist. Für eine Mietbewerbung reichen meist Name und Adresse. '
      + 'Staatsangehörigkeit, Heimatorte, EGID und EWID bleiben in der Wallet. EGID und EWID sollen laut '
      + 'Standard nur übermittelt werden, wenn sie tatsächlich benötigt werden.',
    attributes: [
      { key: 'issuing_date', label: 'Ausstelldatum', type: 'date', art: 'eCH-0104 · issueDate', required: true, sd: false },
      { key: 'issuing_authority', label: 'Ausstellende Behörde', type: 'string', art: 'eCH-0104 · issuingAuthorityType, 1 bis 255 Zeichen', required: true, sd: false },
      { key: 'municipality_id', label: 'BFS-Gemeindenummer der ausstellenden Gemeinde', type: 'integer', art: 'eCH-0007 · municipalityIdType', required: true, sd: true },
      { key: 'municipality_name', label: 'Name der ausstellenden Gemeinde', type: 'string', art: 'eCH-0007 · municipalityNameType', required: false, sd: true },
      { key: 'official_name', label: 'Amtlicher Name', type: 'string', art: 'eCH-0044 · baseNameType', required: true, sd: true },
      { key: 'first_name', label: 'Amtliche Vornamen', type: 'string', art: 'eCH-0044 · baseNameType', required: true, sd: true },
      { key: 'date_of_birth', label: 'Geburtsdatum', type: 'date', art: 'eCH-0044 · datePartiallyKnownType', required: true, sd: true },
      { key: 'nationality', label: 'Staatsangehörigkeit', type: 'object', art: 'eCH-0011 · nationalityDataType', required: true, sd: true },
      { key: 'place_of_origin', label: 'Heimatorte', type: 'array', art: 'eCH-0011 · placeOfOriginType, zwingend bei Schweizer Bürgerinnen und Bürgern', required: false, sd: true },
      { key: 'street', label: 'Strasse', type: 'string', art: 'eCH-0010 · swissAddressInformationType', required: true, sd: true },
      { key: 'house_number', label: 'Hausnummer', type: 'string', art: 'eCH-0010 · swissAddressInformationType', required: false, sd: true },
      { key: 'locality', label: 'Gebiet', type: 'string', art: 'eCH-0010 · swissAddressInformationType', required: false, sd: true },
      { key: 'zip_code', label: 'Postleitzahl', type: 'integer', art: 'eCH-0010 · swissAddressInformationType', required: true, sd: true },
      { key: 'EGID', label: 'Eidg. Gebäudeidentifikator', type: 'integer', art: 'eCH-0011 · EGIDType', required: false, sd: true },
      { key: 'EWID', label: 'Eidg. Wohnungsidentifikator', type: 'integer', art: 'eCH-0011 · EWIDType', required: false, sd: true },
      { key: 'arrival_date', label: 'Zuzugsdatum', type: 'date', art: 'eCH-0104 · moveDataType, bei Geburt in der Gemeinde das Geburtsdatum', required: true, sd: true },
      { key: 'comesFrom', label: 'Herkunftsort', type: 'object', art: 'eCH-0007 · swissMunicipalityType, oder Land und Ort im Ausland', required: false, sd: true },
      { key: 'departure_date', label: 'Wegzugsdatum', type: 'date', art: 'eCH-0104 · moveDataType', required: false, sd: true },
      { key: 'goes_to', label: 'Zielort', type: 'object', art: 'eCH-0007 · swissMunicipalityType, entfällt beim Wegzug ins Ausland', required: false, sd: true },
    ],
    uses: [
      'Wohnung mieten. Bewerbung ohne Papierbelege',
      'Stipendium beantragen, Beispiel aus Anhang H von eCH-0104',
      'Kita-Platz oder Schulanmeldung in der Gemeinde',
      'Konto eröffnen bei Bank oder Versicherung',
    ],
    refs: [
      { k: 'Credential-Format', v: 'SD-JWT VC' },
      { k: 'Schema-Quelle', v: 'I14Y. Publikation angekündigt' },
      { k: 'Schema-Version', v: 'Release Candidate 1.0' },
      { k: 'Norm', v: 'eCH-0104 V1.0.0 · Entwurf vom 18.11.2026 · In Arbeit' },
      { k: 'XML-Schema', v: 'eCH-0104-1-0.xsd · Ausgabedatum 09.10.2026' },
      { k: 'Semantische Basis', v: 'eCH-0007 V6 · eCH-0010 V8 · eCH-0011 V9 · eCH-0044 V4' },
      { k: 'Vorversion im Katalog', v: 'Wohnsitzbestätigung, Schema v1.0.2 (live)' },
    ],
    rcNotes: [
      'Ort (town) ist laut Standard zwingend, hat in der Attributtabelle aber keinen Namen in snake_case. Im Release Candidate fehlt damit der Ortsname, nur die Postleitzahl ist da.',
      'Der Herkunftsort heisst in der Attributtabelle comesFrom und ist damit nicht in snake_case. Erwartet wäre comes_from.',
      'Staatsangehörigkeit und Heimatorte sind laut Standard abhängig voneinander. Bei Schweizer Bürgerinnen und Bürgern sind die Heimatorte zwingend, bei allen anderen entfallen sie.',
      'Wohnungsnummer, Zusatzzeilen, Land und Herkunftsort im Ausland haben in der Attributtabelle keinen Namen und sind im Release Candidate nicht enthalten.',
      'Die Wohnsitzart (Haupt- oder Nebenwohnsitz) der bisherigen Version kommt im Standard nicht vor.',
      'Kleinigkeiten im Entwurf: «locaity» statt «locality» in der Attributtabelle, die Zusatzzeile 1 ist in Kapitel 2.2.4 doppelt aufgeführt.',
    ],
    rcIsvc:
      'Grundsätzlicher Punkt: issuing_date gehört eigentlich in die Hülle des Nachweises, issuing_authority und '
      + 'municipality_id sind eine unsignierte Angabe der zuständigen Behörde. Beides sollte die AGr iSVC für alle '
      + 'Nachweise einheitlich regeln.',
    norm: {
      id: 'eCH-0104',
      title: 'Wohnsitzbestätigung',
      version: 'V1.0.0',
      state: 'In Arbeit · Entwurf vom 18.11.2026',
      group: 'Fachgruppe Meldewesen · Verein eCH',
      plain:
        'eCH-0104 legt fest, welche Angaben eine Gemeinde übermitteln muss, damit daraus eine digitale '
        + 'Wohnsitzbestätigung in der Wallet wird. Dieser Release Candidate setzt den Entwurf vom 18.11.2026 um.',
      purpose:
        'Der Standard definiert die Attribute, welche für die Ausstellung einer einfachen digitalen Wohnsitzbestätigung '
        + 'auf der für die e-ID aufgebauten Vertrauensinfrastruktur zu übermitteln sind. Die Ausstellung erfolgt in der '
        + 'swiyu-App gemäss den Swiss Profiles nach VEID. Der Katalog der digitalen Nachweise wird auf I14Y des BFS bereitgestellt.',
      scope: [
        { label: 'Normale Wohnsitzbestätigung', on: true },
        { label: 'Wohnsitzbestätigung mit Zuzug und Wegzug', on: true },
        { label: 'Komplexe Wohnsitznachweise, weiterhin in Papierform', on: false },
      ],
      elements: [
        { k: 'issueDate', v: 'Ausstelldatum nach ISO 8601', req: true },
        { k: 'issuingAuthorityType', v: 'Bezeichnung der ausstellenden Behörde, 1 bis 255 Zeichen', req: true },
        { k: 'issuingMunicipalityType', v: 'BFS-Gemeindenummer (eCH-0007), Gemeindename optional', req: true },
        { k: 'personInformationType', v: 'Amtlicher Name und Vornamen, Geburtsdatum (eCH-0044), Staatsangehörigkeit (eCH-0011), Heimatorte bei Schweizer Bürgerinnen und Bürgern', req: true },
        { k: 'dwellingAddressType', v: 'Wohnadresse nach eCH-0010, EGID und EWID nur wenn benötigt', req: true },
        { k: 'moveDataType', v: 'Zuzugsdatum und Herkunftsort, Wegzugsdatum und Zielort', req: true },
      ],
      elementsNote:
        'Alle Angaben werden im Element simpleProofOfResidence übermittelt. Ist eine Person in der Gemeinde geboren, '
        + 'gilt das Geburtsdatum als Zuzugsdatum. Beim Wegzug ins Ausland entfällt der Zielort.',
      principles: [
        'Es sind immer alle bekannten identifizierenden Merkmale zu liefern.',
        'Es sind immer die per Stichtag gültigen Daten zu liefern.',
        'Es dürfen nur Daten elektronisch ausgetauscht werden, die verifiziert und aktuell gehalten sind.',
      ],
      baseStandards: [
        { id: 'eCH-0007', v: 'Datenstandard Gemeinden' },
        { id: 'eCH-0010', v: 'Datenstandard Postadresse' },
        { id: 'eCH-0011', v: 'Datenstandard Personendaten' },
        { id: 'eCH-0044', v: 'Austausch von Personenidentifikationen' },
      ],
      contributors: [
        'Verband Schweizerischer Einwohnerdienste VSED',
        'Digitale Verwaltung Schweiz DVS',
        'Bundeskanzlei',
        'Kanton Basel-Stadt',
        'innosolv AG',
        'Abraxas Informatik AG',
        'mabuco GmbH',
      ],
    },
    issuers: [],
    issuersNote: 'Noch keine Gemeinde stellt diese Version aus. Sie folgt, sobald das Schema auf I14Y publiziert ist.',
    issuerCount: 'noch keine',
    verifiers: [],
    verifiersEmpty: 'Prüfstellen der bisherigen Wohnsitzbestätigung müssen ihre Anfrage auf die neuen Attributnamen umstellen.',
    governance: [
      { k: 'Rechtsgrundlage', v: 'Kantonales Registerrecht · Registerharmonisierungsgesetz (RHG)' },
      { k: 'Standard', v: 'eCH-0104, Fachgruppe Meldewesen' },
      { k: 'Schema', v: 'I14Y, Publikation angekündigt' },
      { k: 'Vertrauensanker', v: 'swiyu Base & Trust Registry' },
    ],
    lifecycle: [
      { label: 'XML-Schema eCH-0104-1-0', date: '09.10.2026', done: true },
      { label: 'Entwurf Standard V1.0.0', date: '18.11.2026', done: true },
      { label: 'Release Candidate 1.0 im Katalog', date: '11/2026', done: true, current: true },
      { label: 'Schema auf I14Y publiziert', date: 'angekündigt', done: false },
      { label: 'Genehmigung eCH-0104', date: 'offen', done: false },
    ],
  },

  {
    id: 'studicard',
    useCaseId: 'bildungsnachweise',
    name: 'Studicard',
    schema: 'ch.schema.studicard.v1 (Arbeitsbezeichnung)',
    format: 'SD-JWT VC',
    status: 'live',
    statusLabel: 'Live',
    al: 'AL3',
    sector: 'Bildung',
    issuerShort: 'swissuniversities',
    issuer: 'swissuniversities, technischer Issuer auf swiyu, für UZH, ETH Zürich, EPFL und ZHAW',
    reuse: '2 Anwendungsfälle',
    gap: { type: 'verifier', text: 'Verifier fehlen: Banken, Kinos, Bäder, ÖV' , callout: 'Die Studicard sucht Prüfstellen. Überall dort, wo heute eine Plastikkarte am Schalter gezeigt wird, könnte sie digital akzeptiert werden:' },
    summary: 'Der digitale Studierendenausweis von swissuniversities für die Hochschulen.',
    plain:
      'Die digitale Studierendenbescheinigung in der Wallet. Sie bescheinigt, dass eine Person an einer bestimmten Hochschule im laufenden Semester studiert. swissuniversities stellt sie als technischer Issuer auf der swiyu-Vertrauensinfrastruktur aus, die Hochschulen müssen dafür keine eigene Infrastruktur betreiben.',
    description:
      'Studierendenbescheinigung als Verifiable Credential. Ausgestellt über eine eigenständige Website: Studierende melden sich mit ihrer Switch edu-ID an, Hochschulzugehörigkeit und Semester kommen über die Affiliation-API, eine Anbindung an das Campus-Management-System der Hochschule ist nicht nötig.',
    privacyNote:
      'Für einen Studierendenrabatt genügen Hochschule und Ablaufdatum, die Matrikelnummer bleibt geheim.',
    attributes: [
      { key: 'givenName', label: 'Vorname', type: 'string', art: 'Switch edu-ID · Affiliation API', required: true, sd: true },
      { key: 'familyName', label: 'Nachname', type: 'string', art: 'Switch edu-ID · Affiliation API', required: true, sd: true },
      { key: 'matriculationNumber', label: 'Matrikel-Nr.', type: 'string', art: 'Switch edu-ID · Affiliation API', required: true, sd: true },
      { key: 'issuingInstitution', label: 'Ausstellende Hochschule', type: 'string', art: 'Switch edu-ID · Affiliation API', required: true, sd: true },
      { key: 'expiryDate', label: 'Ablaufdatum (Ende Semester)', type: 'date', art: 'Festlegung der Hochschulen, kein publizierter Standard', required: true, sd: true },
    ],
    uses: [
      'Studierendenrabatt im Kino oder Schwimmbad',
      'Studierendenkonto bei der Bank eröffnen',
      'Vergünstigte ÖV- und Kulturangebote',
      'Software- und Lizenzrabatte',
    ],
    refs: [
      { k: 'Credential-Format', v: 'SD-JWT VC' },
      { k: 'Identifikation', v: 'Switch edu-ID (Affiliation API)' },
      { k: 'Technischer Issuer', v: 'swissuniversities' },
      { k: 'Vertrauensinfrastruktur', v: 'swiyu' },
      { k: 'Gültigkeit', v: 'bis Ende des laufenden Semesters' },
      { k: 'Branding', v: 'pro Hochschule anpassbar (Farbe, Icon)' },
    ],
    issuers: [
      { name: 'swissuniversities, technischer Issuer', state: 'live' },
      { name: 'Universität Zürich', state: 'live' },
      { name: 'ETH Zürich', state: 'live' },
      { name: 'EPFL', state: 'live' },
      { name: 'ZHAW', state: 'live' },
    ],
    issuersNote: 'Alle Schweizer Hochschulen können teilnehmen.',
    issuerCount: '4 Hochschulen',
    verifiers: [],
    verifiersEmpty: 'Noch keine Prüfstelle registriert.',
    demand: '0',
    governance: [
      { k: 'Rechtsgrundlage', v: 'Hochschulrecht · Datenschutzgesetz' },
      { k: 'Vertrauensanker', v: 'swiyu Base & Trust Registry' },
      { k: 'Identifikation', v: 'Switch edu-ID der teilnehmenden Hochschule' },
      { k: 'Teilnahme', v: 'für Hochschulen kostenlos, eigener technischer Aussteller = eigener Registereintrag' },
      { k: 'Standardisierung', v: 'Die Hochschulen standardisieren den Nachweis selbst. Ambitionsniveau 3, ohne AGr iSVC' },
    ],
    lifecycle: [
      { label: 'Projektstart', date: '2025', done: true },
      { label: 'Schema und Ausstellung bereit', date: '09/2026', done: true, current: true },
      { label: 'Öffentlicher Start mit der Vertrauensinfrastruktur', date: '12/2026', done: false },
      { label: 'Prüfstellen im Betrieb', date: 'offen', done: false },
    ],
    useCases: [
      { title: 'Studierendenrabatt am Schalter vorweisen', meta: 'Sektor Bildung · 1 Nachweis · Prüfstellen fehlen', state: 'OFFEN', tone: 'badge--open' },
      { title: 'Studierendenkonto eröffnen', meta: 'Sektor Finanzen · 2 Nachweise · Prüfstellen fehlen', state: 'OFFEN', tone: 'badge--open' },
    ],
    eduid: {
      intro:
        'Ausgestellt wird über eine eigene Website, angemeldet wird man mit dem Hochschul-Login, das Studierende schon haben.',
      steps: [
        {
          title: 'Mit Switch edu-ID anmelden',
          text: 'Auf der Studi-VC-Website, dem Login, das Studierende von ihrer Hochschule kennen.',
        },
        {
          title: 'Zugehörigkeit wird geprüft',
          text: 'Über die Affiliation-API kommen Hochschule und Semester, ohne Anbindung ans Campus-Management-System.',
        },
        {
          title: 'In die Wallet ausstellen',
          text: 'QR-Code scannen, Studicard liegt in der Wallet, gültig bis zum Semesterende.',
        },
      ],
    },
    universities: [
      { short: 'UZH', long: 'Universität Zürich' },
      { short: 'ETH Zürich', long: 'Eidgenössische Technische Hochschule' },
      { short: 'EPFL', long: 'École polytechnique fédérale de Lausanne' },
      { short: 'ZHAW', long: 'Zürcher Hochschule für Angewandte Wissenschaften' },
    ],
    verifierTargets: [
      'Banken. Studierendenkonto',
      'Kinos',
      'Schwimmbäder und Sportanlagen',
      'ÖV und Verkehrsbetriebe',
      'Museen und Theater',
      'Mobilfunk und Versicherungen',
    ],
  },
  {
    id: 'microcredential',
    useCaseId: 'bildungsnachweise',
    name: 'Microcredential (Hochschulen)',
    schema: 'ch.swiyu.credential.swissuniversities.microcredential.v1',
    format: 'SD-JWT VC',
    status: 'planned',
    statusLabel: 'Empfehlung swissuniversities · 25.11.2026',
    al: 'AL3',
    alNote: 'Die Hochschulen standardisieren den Nachweis selbst, über swissuniversities. Ausstellen dürfen nur Hochschulen auf der swiyu Trust List.',
    sector: 'Bildung',
    issuerShort: 'Schweizer Hochschulen',
    issuer: 'Universitäre Hochschulen, ETH und EPFL, Fachhochschulen, Pädagogische Hochschulen und Höhere Fachschulen',
    reuse: '4 Anwendungsfälle',
    summary: 'Der Nachweis über eine kurze, abgeschlossene Lerneinheit einer Hochschule, mit ECTS und Lernergebnissen.',
    plain:
      'Ein Microcredential bestätigt, dass jemand eine kurze Lerneinheit an einer Hochschule abgeschlossen hat, '
      + 'etwa einen Kurs oder ein Modul. Es nennt den Titel, die Lernergebnisse, den Umfang in ECTS und wie geprüft '
      + 'wurde. Die Person legt es in die Wallet und kann es bei einer Bewerbung, einer Weiterbildung oder für die '
      + 'Anrechnung an einer anderen Hochschule vorweisen.',
    description:
      'Empfehlung von swissuniversities für Schweizer Hochschulen, Version vom 25.11.2026, erarbeitet von der ad hoc '
      + 'Arbeitsgruppe Standardisierung (ZHAW, BFH, ETH Zürich) im Vorprojekt Verifiable Credentials 2025 bis 2026, '
      + 'Projektleitung swissuniversities mit Switch. Die Definition folgt dem europäischen Ansatz für Micro-Credentials '
      + 'der EU-Kommission von 2021. Format SD-JWT VC im swiyu-Ökosystem, kompatibel mit der EUDI-Wallet. Wo möglich '
      + 'werden Attribute aus swissEduPerson übernommen, Ziel ist die Kompatibilität mit European Digital Credentials for Learning.',
    privacyNote:
      'Für eine Bewerbung reichen meist Titel, Hochschule, ECTS und Lernergebnisse. Geburtsort, Heimatort und '
      + 'Matrikelnummer bleiben in der Wallet. Die Empfehlung verlangt zudem pro Vorweisung neue Salts oder paarweise '
      + 'Kennungen, damit Prüfstellen die Person nicht über mehrere Vorweisungen verknüpfen können.',
    attributes: [
      { key: 'given_name', label: 'Vorname', type: 'string', art: 'swissEduPerson', required: true, sd: true },
      { key: 'family_name', label: 'Nachname', type: 'string', art: 'swissEduPerson', required: true, sd: true },
      { key: 'birth_date', label: 'Geburtsdatum', type: 'date', art: 'swissEduPerson', required: true, sd: true },
      { key: 'place_of_origin', label: 'Heimatort', type: 'string', art: 'Empfehlung swissuniversities, übersetzbar', required: false, sd: true },
      { key: 'place_of_birth', label: 'Geburtsort', type: 'string', art: 'Empfehlung swissuniversities, übersetzbar', required: false, sd: true },
      { key: 'swiss_edu_person_matriculation_number', label: 'Matrikelnummer', type: 'string', art: 'swissEduPerson · nur für Bachelor und Master', required: false, sd: true },
      { key: 'title_microcredential', label: 'Titel des Microcredentials', type: 'string', art: 'Empfehlung swissuniversities, übersetzbar', required: true, sd: true },
      { key: 'place_of_issuance', label: 'Ausstellungsort', type: 'string', art: 'Empfehlung swissuniversities, übersetzbar', required: true, sd: true },
      { key: 'awarding_institution', label: 'Verleihende Hochschule', type: 'string', art: 'Empfehlung swissuniversities, übersetzbar', required: true, sd: true },
      { key: 'awarding_institution_unit', label: 'Organisationseinheit', type: 'string', art: 'Empfehlung swissuniversities, übersetzbar', required: false, sd: true },
      { key: 'responsible_person', label: 'Verantwortliche Person', type: 'string', art: 'Empfehlung swissuniversities, übersetzbar', required: false, sd: true },
      { key: 'issuing_date', label: 'Ausstellungsdatum', type: 'date', art: 'Empfehlung swissuniversities', required: true, sd: true },
      { key: 'learning_outcomes', label: 'Lernergebnisse', type: 'array', art: 'Empfehlung swissuniversities · Richtwert bis fünf, übersetzbar', required: true, sd: true },
      { key: 'ects', label: 'ECTS-Punkte', type: 'integer', art: 'ECTS · 1 ECTS entspricht 25 bis 30 Stunden', required: true, sd: true },
      { key: 'eqf_level', label: 'Stufe', type: 'integer', art: 'Aufzählung 1 bis 4: Bachelor (EQF 6), Master (EQF 7), Doktorat (EQF 8), Weiterbildung (EQF 6 bis 8)', required: true, sd: true },
      { key: 'assessment_type', label: 'Art der Prüfung', type: 'string', art: 'Empfehlung swissuniversities, übersetzbar', required: true, sd: true },
      { key: 'participation_form', label: 'Form der Teilnahme', type: 'string', art: 'Empfehlung swissuniversities, übersetzbar', required: true, sd: true },
      { key: 'quality_assurance_type', label: 'Art der Qualitätssicherung', type: 'string', art: 'Empfehlung swissuniversities, übersetzbar', required: true, sd: true },
    ],
    uses: [
      'Bewerbung um eine Stelle',
      'Bewerbung um ein Studium oder eine Weiterbildung',
      'Anrechnung an einer anderen Hochschule',
      'Nachweis im Social-Media-Profil',
    ],
    refs: [
      { k: 'Credential-Format', v: 'SD-JWT VC' },
      { k: 'Typ (vct)', v: 'ch.swiyu.credential.swissuniversities.microcredential.v1' },
      { k: 'Anzeigename', v: '«Microcredential» und Titel' },
      { k: 'Sprachen', v: 'de-CH, fr-CH, it-CH, en über das Schema-Profil, Schlüssel bleiben in snake_case' },
      { k: 'Semantische Basis', v: 'swissEduPerson · ECTS · EQF und QF-EHEA' },
      { k: 'Kompatibilität', v: 'European Digital Credentials for Learning · EUDI-Wallet' },
      { k: 'Gültigkeit', v: 'akademisch 50 Jahre, technisch befristet mit regelmässiger Neuausstellung (empfohlen)' },
      { k: 'Prüfung', v: 'Signatur, Bindung, Ablauf und Widerruf automatisch in unter 2 Sekunden' },
    ],
    rcNotes: [
      'Das Attribut eqf_level enthält nicht die EQF-Stufe selbst, sondern einen Code von 1 bis 4 für Bachelor, Master, Doktorat und Weiterbildung. Bei der Weiterbildung bleibt damit offen, ob EQF 6, 7 oder 8 gemeint ist.',
      'Spanne der ECTS und die Anrechnung an Studiengänge sind laut Empfehlung noch offen.',
      'Die Governance regelt eine separate Arbeitsgruppe. Wer das Schema pflegt und wo es publiziert wird, ist noch nicht festgelegt.',
      'Vorname, Nachname und Geburtsdatum folgen swissEduPerson, nicht den Konzepten des BFS auf I14Y. Bei einer Publikation auf I14Y wäre die Zuordnung zu klären.',
      'Ausstellungsort und verleihende Hochschule sind freier, übersetzbarer Text. Eine Kennung der Hochschule, etwa die UID, ist nicht vorgesehen.',
    ],
    issuers: [],
    issuersNote: 'Ausstellen dürfen alle Hochschulen auf der swiyu Trust List. Ein Termin für den Start ist nicht bekannt.',
    issuerCount: 'noch keine',
    verifiers: [],
    verifiersEmpty: 'Prüfen sollen andere Hochschulen und Arbeitgeber. Über die Anerkennung entscheidet jede Prüfstelle nach eigenen Regeln.',
    governance: [
      { k: 'Herausgeber', v: 'swissuniversities, Delegation Lehre' },
      { k: 'Erarbeitet von', v: 'Ad hoc Arbeitsgruppe Standardisierung: ZHAW, BFH, ETH Zürich' },
      { k: 'Projektleitung', v: 'swissuniversities mit Switch' },
      { k: 'Vertrauensanker', v: 'swiyu Base & Trust Registry' },
      { k: 'Aufbewahrung', v: 'Grunddaten mindestens 50 Jahre bei der Hochschule' },
      { k: 'Standardisierung', v: 'Die Hochschulen standardisieren den Nachweis selbst. Ambitionsniveau 3, ohne AGr iSVC' },
    ],
    lifecycle: [
      { label: 'Vorprojekt Verifiable Credentials', date: '2025', done: true },
      { label: 'Empfehlung Use Case Microcredential', date: '25.11.2026', done: true, current: true },
      { label: 'Governance durch separate Arbeitsgruppe', date: 'offen', done: false },
      { label: 'Erste Hochschulen stellen aus', date: 'offen', done: false },
    ],
  },

  {
    id: 'ausbildungsnachweis',
    demo: { to: '/sveb', label: 'Bewerbung mit digitalem Zertifikat', cta: 'Demo öffnen' },
    externalDemo: SVEB_DEMO,
    useCaseId: 'bildungsnachweise',
    name: 'Bildungsnachweis',
    schema: 'urn:vct:ch.admin.bcs.educationproof',
    format: 'SD-JWT VC',
    status: 'live',
    statusLabel: 'Live',
    al: 'AL3',
    sector: 'Bildung',
    issuerShort: 'Weiterbildungsanbieter',
    issuer: 'Weiterbildungsanbieter · über die SVEB-Heidi-Instanz: Vollintegration, Issuer-Portal oder Issuer Light',
    reuse: '2 Anwendungsfälle',
    summary: 'Das Kurszertifikat als digitaler Nachweis, im Bildungspass gesammelt.',
    plain:
      'Nach einer Weiterbildung bekommen Sie das Zertifikat digital in die Wallet statt als PDF im Mail. Darin steht, wer den Kurs durchgeführt hat, worum es ging, wie lange er dauerte und ob die Lernergebnisse geprüft wurden.',
    description:
      'Digitaler Lernleistungsnachweis für die Weiterbildung, ausgestellt vom Kursanbieter. Der Inhalt folgt dem Standard «Bildungsnachweis», den eine Arbeitsgruppe der Weiterbildungsakteure erarbeitet und auf der Interoperabilitätsplattform I14Y publiziert hat, fünfsprachig und mit festen Datentypen je Merkmal.',
    privacyNote:
      'Die Spalte Grundlage nennt das Merkmal aus der Struktur ch_admin_education_proof auf I14Y. Sieben Merkmale '
      + 'hat die Arbeitsgruppe festgelegt, Familienname, Vorname und Geburtsdatum kommen technisch dazu, zusammen '
      + 'sind es zwölf Claims. Für eine Bewerbung reichen meist Kurstitel, Anbieter und Abschlussdatum. '
      + 'Geburtsdatum und Kursinhalt bleiben in der Wallet.',
    gap: {
      type: 'verifier',
      text: 'Verifier fehlen: Arbeitgebende, Stellenportale',
      callout: 'Der Bildungsnachweis wird ausgestellt, nur prüft ihn noch fast niemand. Überall dort, wo heute ein PDF-Scan eines Zertifikats verlangt wird, könnte er digital akzeptiert werden:',
    },
    verifierTargets: [
      'Arbeitgebende',
      'Stellenportale',
      'Branchenverbände',
      'Prüfungsorganisationen',
      'Bildungsanbieter (Zulassung)',
      'Behörden',
    ],
    attributes: [
      { key: 'family_name', label: 'Familienname', type: 'string', art: 'I14Y · technische Ergänzung', required: true, sd: true },
      { key: 'given_name', label: 'Vorname(n)', type: 'string', art: 'I14Y · technische Ergänzung', required: true, sd: true },
      { key: 'birth_date', label: 'Geburtsdatum', type: 'date', art: 'I14Y · technische Ergänzung', required: true, sd: true },
      { key: 'issuer', label: 'Anbietername (= Issuer)', type: 'string', art: 'I14Y · Anbietername', required: true, sd: true },
      { key: 'has_quality_label', label: 'Qualitätslabel vorhanden', type: 'boolean', art: 'I14Y · Qualitätslabel', required: true, sd: true },
      { key: 'quality_label', label: 'Qualitätslabel', type: 'string', art: 'I14Y · Qualitätslabel', required: false, sd: true },
      { key: 'course_title', label: 'Titel des Angebots (Kurstitel)', type: 'string', art: 'I14Y · Titel des Angebots', required: true, sd: true },
      { key: 'content', label: 'Inhalt', type: 'string', art: 'I14Y · Inhalt', required: true, sd: true },
      { key: 'date', label: 'Datum', type: 'date', art: 'I14Y · Datum', required: true, sd: true },
      { key: 'contact_learning_time_duration', label: 'Dauer Kontaktlernzeit', type: 'duration', art: 'I14Y · Dauer Kontaktlernzeit', required: true, sd: true },
      { key: 'has_learning_outcome_assessment', label: 'Überprüfung der Lernergebnisse stattgefunden', type: 'boolean', art: 'I14Y · Überprüfung der Lernergebnisse', required: true, sd: true },
      { key: 'learning_outcome_assessment_form', label: 'Form der Überprüfung der Lernergebnisse', type: 'string', art: 'I14Y · Überprüfung der Lernergebnisse', required: true, sd: true },
    ],
    uses: [
      'Qualifikation bei einer Bewerbung vorweisen',
      'Weiterbildungshistorie im Bildungspass sammeln',
      'Zulassung zu einer Prüfung oder einem Lehrgang belegen',
      'Nachweis gegenüber dem Arbeitgeber für die Weiterbildungspflicht',
    ],
    refs: [
      { k: 'Credential-Format', v: 'SD-JWT VC · daneben Open Badges v3' },
      { k: 'Schema-Quelle', v: 'I14Y. Struktur ch_admin_education_proof' },
      { k: 'Schema-Version', v: 'v1.0.0 · gültig ab 05.06.2026' },
      { k: 'Sprachen', v: 'Deutsch, Französisch, Italienisch, Englisch, Rumantsch' },
      { k: 'Demo-Schema', v: 'demo-ausbildungsnachweis-p39pn v4.4.0 (SVEB-Instanz)' },
      { k: 'Widerruf', v: 'Einzeln und als Massen-Revocation vorgesehen' },
    ],
    /** Inhaltlicher Standard, publiziert auf I14Y (RDF/SHACL, 05.06.2026). */
    norm: {
      id: 'urn:vct:ch.admin.bcs.educationproof',
      title: 'Bildungsnachweis',
      version: 'V1.0.0',
      state: 'gültig ab 5. Juni 2026',
      group: 'Arbeitsgruppe der Weiterbildungsakteure · publiziert auf I14Y',
      plain:
        'Damit ein Kurszertifikat überall gleich gelesen wird, hat eine Arbeitsgruppe der Weiterbildungsbranche festgelegt, welche Angaben mindestens darin stehen müssen. Der Standard liegt als Struktur auf I14Y, in fünf Sprachen.',
      purpose:
        'Der Standard definiert die Merkmale eines digitalen Lernleistungsnachweises: Anbieter, Qualitätslabel, Kurstitel, Inhalt, Datum, Kontaktlernzeit und die Überprüfung der Lernergebnisse. Publiziert ist er als Datenstruktur ch_admin_education_proof unter urn:vct:ch.admin.bcs.educationproof, mit Titeln und Beschreibungen in Deutsch, Französisch, Italienisch, Englisch und Rumantsch Grischun.',
      scope: [
        { label: 'Verifizierte Zertifikate mit Überprüfung der Lernergebnisse', on: true },
        { label: 'Verifizierte Teilnahmebestätigungen ohne Überprüfung', on: true },
        { label: 'Selbst erfasste, nicht bestätigte Zertifikate, ausserhalb des Standards', on: false },
      ],
      elements: [
        { k: 'Anbietername (= Issuer)', v: 'Organisation, die den Nachweis ausstellt bzw. verantwortet', req: true },
        { k: 'Qualitätslabel', v: 'Verfügt der Anbieter über ein Label? Wenn ja, welches', req: true },
        { k: 'Titel des Angebots', v: 'Kurs, Lehrgang oder Bildungsangebot', req: true },
        { k: 'Inhalt', v: 'Behandelte Inhalte, Themen oder Lernziele', req: true },
        { k: 'Datum', v: 'Durchführung, Ausstellung oder Abschluss', req: true },
        { k: 'Dauer Kontaktlernzeit', v: 'Unterrichtszeit mit Lehrperson oder Kursleitung, z. B. PT8H', req: true },
        { k: 'Überprüfung der Lernergebnisse', v: 'Hat eine stattgefunden? Wenn ja, in welcher Form. Prüfung, Test, Projektarbeit, praktische Aufgabe oder Teilnahmebestätigung', req: true },
      ],
      elementsNote:
        'Das sind die minimalen Elemente nach der Definition der Arbeitsgruppe. Technisch werden sie zusammen mit Familienname, Vorname und Geburtsdatum als zwölf Claims übermittelt.',
      principles: [
        'Ein Qualitätslabel wird nur mitgeliefert, wenn «Qualitätslabel vorhanden» wahr ist.',
        'Die Form der Überprüfung wird nur mitgeliefert, wenn eine Überprüfung stattgefunden hat.',
        'Die Kontaktlernzeit wird als Dauer übermittelt (xsd:duration, z. B. PT8H), alternativ als Dezimalzahl in Stunden.',
      ],
      baseStandards: [
        { id: 'SD-JWT VC', v: 'Format im e-ID-Ökosystem' },
        { id: 'Open Badges v3', v: 'internationaler Austausch von Bildungszertifikaten' },
        { id: 'I14Y', v: 'Struktur ch_admin_education_proof' },
        { id: 'SHACL / RDF', v: 'Publikationsform der Struktur' },
      ],
      contributors: [
        'SVEB. Schweizerischer Verband für Weiterbildung',
        'Weiterbildungsanbieter der Arbeitsgruppe',
      ],
    },
    issuers: bildungsAnbieter('pilot'),
    issuersNote:
      'Gemeldet vom SVEB, Stand 03.11.2026. Die Ausstellung läuft über die SVEB-Heidi-Instanz, auf drei Wegen: '
      + 'Vollintegration für Anbieter mit eigener Kursverwaltung, Issuer-Portal für Anbieter ohne eigene Software '
      + 'und Issuer Light als schlanker Zwischenweg.',
    issuerCount: '14 Anbieter',
    verifiers: [],
    verifiersEmpty: 'Noch keine Prüfstelle registriert.',
    demand: '~500 000',
    governance: [
      { k: 'Inhaltlicher Standard', v: 'Arbeitsgruppe der Weiterbildungsakteure · Struktur auf I14Y' },
      { k: 'Trägerschaft', v: 'SVEB. Schweizerischer Verband für Weiterbildung' },
      { k: 'Qualitätslabel', v: 'eduQua und weitere Labels als Attribut im Nachweis' },
      { k: 'Vertrauensanker', v: 'swiyu Base & Trust Registry' },
      { k: 'Offen', v: 'Trust-Framework für vertrauenswürdige Aussteller, öffentlicher Verification-Service' },
    ],
    lifecycle: [
      { label: 'Inhaltlicher Standard verabschiedet', date: '06/2026', done: true },
      { label: 'Ausstellung im Pilot', date: '2026', done: true, current: true },
      { label: 'Bildungspass-App produktiv', date: 'geplant', done: false },
      { label: 'Breite Akzeptanz durch Arbeitgebende', date: 'offen', done: false },
    ],
    useCases: [
      { title: 'Bildungsnachweise digital ausstellen und vorweisen', meta: 'Sektor Bildung · 5 Nachweise · Prüfstellen fehlen', state: 'PILOT', tone: 'badge--pilot', to: '/use-cases/bildungsnachweise' },
      { title: 'Bewerbung mit digitalem Zertifikat', meta: 'Live-Demo im Katalog', state: 'LIVE', tone: 'badge--live', to: '/sveb' },
    ],
    portal: {
      name: 'Live-Demo im Katalog',
      url: '#/sveb',
      note: 'Ausstellung und Bewerbungsprüfung gegen die Produktivumgebung',
    },
  },

  /**
   * Release Candidate, neu aufgebaut auf dem SVEB-Dokument «Standard für
   * non-formale Bildungsnachweise. Dokumentation und Verankerung» vom
   * 06.10.2026. Dessen Schematabelle führt zwölf Zeilen, davon übernehmen wir
   * elf. Das Geburtsdatum lassen wir weg, weil das Dokument es in der
   * Schematabelle als obligatorisch, in der Feldliste aber als fakultativ
   * führt und sich damit widerspricht.
   *
   * Gegenüber der früheren Fassung drei Umkehrungen, die der SVEB vorgibt:
   * Lernergebnisse werden Pflicht, die Lerninhalte dafür fakultativ, und
   * Niveau sowie Form der Teilnahme verlieren den Pflichtcharakter.
   */
  {
    id: 'bildungsnachweis-non-formal',
    useCaseId: 'bildungsnachweise',
    name: 'Bildungsnachweis non-formal',
    schema: 'urn:vct:ch.sveb.educationproof.nonformal (Entwurf)',
    format: 'SD-JWT VC, Release Candidate',
    status: 'pilot',
    statusLabel: 'Release Candidate',
    al: 'AL3',
    sector: 'Bildung',
    issuerShort: 'Bildungsanbieter',
    issuer: 'Bildungsanbieter. Dieselben, die heute den geltenden Bildungsnachweis ausstellen',
    reuse: '1 Anwendungsfall',
    summary: 'Der Weiterbildungsnachweis nach dem SVEB-Standardentwurf, mit Lernergebnissen als Pflichtangabe.',
    plain:
      'Nach einer Weiterbildung bekommen Sie das Zertifikat digital in die Wallet. Neu steht darin nicht nur, '
      + 'was im Kurs behandelt wurde, sondern was Sie danach können. Diese Lernergebnisse sind die zentrale '
      + 'Angabe, die Inhalte dürfen fehlen. Dazu kommen Anbieter, Titel, Datum, Lernzeit und ob die '
      + 'Lernergebnisse überprüft wurden.',
    description:
      'Entwurf eines Nachweises für nichtformale Bildung, aufgebaut auf dem SVEB-Dokument «Standard für '
      + 'non-formale Bildungsnachweise. Dokumentation und Verankerung» vom 06.10.2026. Dessen Schematabelle '
      + 'führt zwölf Zeilen mit technischem Namen, Datentyp und Kardinalität. Elf davon stehen hier, das '
      + 'Geburtsdatum fehlt bewusst. Dazu kommen die Felder aus dem Zertifikatsblock des Dokuments sowie '
      + 'Attribute für Anrechnung und Einordnung. Der SVEB legt sich auf das European Learning Model fest: '
      + 'wo ELM einen präzisen Begriff hat, wird dessen Semantik übernommen, eigene Schweizer Felder nur dort, '
      + 'wo ELM die fachliche Anforderung der Weiterbildung nicht abbildet.',
    /*
     * Spalte Grundlage: zuerst die Quelle aus einem offiziellen Katalog
     * (I14Y, ELM, e-ID), darunter was das SVEB-Dokument vom 06.10.2026 dazu
     * sagt, und wo beides auseinandergeht ein Hinweis für die Fachgruppe.
     * catalog: true markiert die Attribute, die aus einem offiziellen
     * Katalog stammen und nicht hier erfunden wurden.
     */
    attributes: [
      { key: 'family_name', label: 'Familienname', type: 'string', art: 'I14Y · Beta-ID v1.0.0 · Semantik eCH-0044', catalog: true, sveb: 'official_name, obligatorisch', diff: 'Der SVEB schreibt official_name. e-ID, Beta-ID und der geltende Bildungsnachweis führen alle family_name. Bei gemeinsamer Vorweisung mit der e-ID hiesse dasselbe Feld zweimal anders. Vorschlag: family_name übernehmen.', required: true, sd: true },
      { key: 'given_name', label: 'Vorname(n)', type: 'string', art: 'I14Y · Beta-ID v1.0.0 · Semantik eCH-0044', catalog: true, sveb: 'first_name, obligatorisch', diff: 'Der SVEB schreibt first_name, e-ID und Beta-ID führen given_name. Vorschlag: given_name übernehmen.', required: true, sd: true },
      { key: 'issuer', label: 'Anbietername, zugleich Aussteller', type: 'string', art: 'I14Y · ch_admin_education_proof, Anbietername', catalog: true, sveb: 'issuer, obligatorisch', required: true, sd: true },
      { key: 'awarding_body', label: 'Abschlussgebende Stelle', type: 'string', art: 'ELM · AwardingBody', sveb: 'Awarding body, fakultativ', diff: 'Die EU-Ratsempfehlung führt die abschlussgebende Stelle als Pflichtelement 4.', required: false, sd: true },
      { key: 'has_quality_label', label: 'Qualitätslabel vorhanden', type: 'boolean', art: 'I14Y · ch_admin_education_proof, Qualitätslabel', catalog: true, sveb: 'has_quality_label, obligatorisch', required: true, sd: true },
      { key: 'quality_label', label: 'Qualitätslabel', type: 'string', art: 'I14Y · ch_admin_education_proof, Qualitätslabel', catalog: true, sveb: 'quality_label, nur falls vorhanden wahr', required: false, sd: true },
      { key: 'course_title', label: 'Titel des Angebots', type: 'string', art: 'I14Y · Titel des Angebots · ELM title', catalog: true, sveb: 'course_title, obligatorisch', required: true, sd: true },
      { key: 'offer_type', label: 'Art des Angebots', type: 'enum', art: 'Neu · keine Entsprechung in I14Y oder ELM', sveb: 'Art des Angebots, vorgegebene Kategorien', diff: 'Die Kategorien sind im Dokument angekündigt, aber nicht ausformuliert. Vorschlag siehe Wertelisten.', required: true, sd: true },
      { key: 'learning_outcome', label: 'Lernergebnisse und Kompetenzen', type: 'string', art: 'ELM · learningOutcome', sveb: 'Learning_outcome, neu obligatorisch', diff: 'Im geltenden Standard auf I14Y nicht enthalten. Der SVEB macht daraus die zentrale Pflichtangabe.', required: true, sd: true },
      { key: 'content', label: 'Lerninhalte', type: 'string', art: 'I14Y · ch_admin_education_proof, Inhalt', catalog: true, sveb: 'Content, neu fakultativ', diff: 'Im geltenden Standard obligatorisch, beim SVEB fakultativ. Die Pflicht wandert zu den Lernergebnissen.', required: false, sd: true },
      { key: 'issuance_date', label: 'Datum', type: 'date', art: 'I14Y · ch_admin_education_proof, Datum', catalog: true, sveb: 'Issuance date, obligatorisch', required: true, sd: true },
      { key: 'volume_of_learning', label: 'Lernzeit, Dauer Kontaktlernzeit', type: 'duration', art: 'I14Y · Dauer Kontaktlernzeit · ELM volumeOfLearning', catalog: true, sveb: 'Volume of learning, obligatorisch', diff: 'Die EU-Ratsempfehlung verlangt den gesamten Lernaufwand als Pflichtelement 7. Der SVEB führt nur die Kontaktlernzeit, Selbststudium und Praktika bleiben fakultativ.', required: true, sd: true },
      { key: 'learning_achievement_assessment', label: 'Überprüfung der Lernergebnisse stattgefunden', type: 'boolean', art: 'I14Y · ch_admin_education_proof, Überprüfung', catalog: true, sveb: 'learning_achievement_assessment, obligatorisch', required: true, sd: true },
      { key: 'learning_achievement_assessment_type', label: 'Form der Überprüfung', type: 'string', art: 'I14Y · ch_admin_education_proof, Form der Überprüfung', catalog: true, sveb: 'assessment_type, nur falls Überprüfung wahr', required: false, sd: true },
      { key: 'credential_id', label: 'Nachweis-Identifikator', type: 'string', art: 'ELM · identifier', sveb: 'Zertifikat, ID', required: false, sd: true },
      { key: 'issuing_country', label: 'Land der Ausstellerin', type: 'string', art: 'ELM · Location der ausstellenden Stelle', sveb: 'Zertifikat, Land, fakultativ', diff: 'Die EU-Ratsempfehlung führt Land und Region als Pflichtelement 3.', required: false, sd: true },
      { key: 'qualification_award', label: 'Anerkennung und Abschluss', type: 'enum', art: 'ELM · Qualification', sveb: 'Anerkennung und Abschluss, fakultativ', diff: 'Werteliste im Dokument genannt, die Teilnahmebestätigung fehlt darin.', required: false, sd: true },
      { key: 'education_type', label: 'Bildungsart', type: 'enum', art: 'Art. 3 Bst. a WeBiG', sveb: 'nicht enthalten', diff: 'Der SVEB führt keine Bildungsart. Sie ordnet den Bildungsbereich ein und ist nicht dasselbe wie die Art des Angebots.', required: false, sd: true },
      { key: 'level_framework', label: 'Qualifikationsrahmen', type: 'enum', art: 'ELM · EQF-Zuordnung', sveb: 'Niveau, fakultativ', diff: 'Pflichtelement 8 der EU-Ratsempfehlung. Beim SVEB fakultativ und nicht in der Schematabelle.', required: false, sd: true },
      { key: 'level_value', label: 'Niveau im Rahmen', type: 'string', art: 'ELM · EQF-Zuordnung', sveb: 'Niveau EQF oder Sprachkurs, fakultativ', required: false, sd: true },
      { key: 'participation_mode', label: 'Form der Teilnahme', type: 'enum', art: 'Neu · Pflichtelement 10 der EU-Ratsempfehlung', sveb: 'Form of participation, fakultativ', diff: 'Pflichtelement 10 der EU-Ratsempfehlung. Beim SVEB fakultativ und nicht in der Schematabelle.', required: false, sd: true },
      { key: 'stackable_towards', label: 'Anrechenbar an', type: 'array', art: 'Art. 7 WeBiG · optionales Element 4 der EU-Ratsempfehlung', sveb: 'Bezug zu weiteren Angeboten, fakultativ', required: false, sd: true },
      { key: 'grade', label: 'Erreichte Bewertung', type: 'string', art: 'ELM · provenBy.grade', sveb: 'Bewertungen, fakultativ', required: false, sd: true },
      { key: 'qualification_verified', label: 'Qualifikation nachgewiesen, Ja-Nein-Feld je Abschluss', type: 'boolean', art: 'Abgeleitet · Muster age_over_18 der Beta-ID', sveb: 'nicht enthalten', required: false, sd: true },
    ],
    privacyNote:
      'Die Spalte Grundlage nennt zuerst die Quelle aus einem offiziellen Katalog, also I14Y, das European '
      + 'Learning Model oder die e-ID. Darunter steht, was das SVEB-Dokument vom 06.10.2026 dazu sagt, und wo '
      + 'beides auseinandergeht ein Hinweis für die Fachgruppe. Die Marke «Katalog» kennzeichnet Attribute, '
      + 'die aus einem offiziellen Katalog stammen und nicht hier erfunden wurden. '
      + 'Für eine Bewerbung reichen meist '
      + 'Titel, Anbieter, Datum und Lernergebnisse. Lerninhalte, Lernzeit und Niveau werden erst bei einer '
      + 'Anrechnung gebraucht. Das Ja-Nein-Feld je Qualifikation deckt den Fall ab, in dem eine Prüfstelle nur '
      + 'wissen muss, ob ein Abschluss vorliegt.',
    uses: [
      'Weiterbildung über die erworbenen Kompetenzen nachweisen',
      'Anrechnung an die formale Bildung nach Art. 7 WeBiG belegen',
      'Modulabschlüsse auf einen eidgenössischen Abschluss anrechnen lassen',
      'Einer Prüfstelle nur beweisen, dass ein Abschluss vorliegt, ohne den Rest des Zeugnisses',
      'Ohne Neuerhebung nach Open Badges v3 oder als European Digital Credential exportieren',
    ],
    refs: [
      { k: 'Credential-Format', v: 'SD-JWT VC · Export nach Open Badges v3 vorgesehen' },
      { k: 'Grundlage', v: 'SVEB. Standard für non-formale Bildungsnachweise, Dokumentation und Verankerung, 06.10.2026' },
      { k: 'Vorgängerfassung', v: 'Struktur ch_admin_education_proof v1.0.0 auf I14Y, gültig ab 05.06.2026' },
      { k: 'Semantik', v: 'European Learning Model. Der SVEB priorisiert ELM, Schweizer Felder nur als Erweiterung' },
      { k: 'Europäischer Bezug', v: 'Ratsempfehlung Micro-Credentials vom 16.06.2022, elf Pflichtelemente' },
      { k: 'Abgrenzung', v: 'Nichtformale Bildung nach Art. 3 Bst. a WeBiG' },
      { k: 'Stand', v: 'Release Candidate. Wertelisten vorgeschlagen, vct nicht registriert' },
    ],
    /**
     * Der inhaltliche Standard, wie ihn das SVEB-Dokument beschreibt, samt
     * den Wertelisten, die es als «vorgegebene Kategorien» verlangt, aber
     * noch nicht ausformuliert hat.
     */
    norm: {
      id: 'SVEB-Standard',
      title: 'Standard für non-formale Bildungsnachweise',
      version: 'Dokumentation und Verankerung',
      state: 'Entwurf vom 6. Oktober 2026',
      group: 'SVEB. Schweizerischer Verband für Weiterbildung',
      plain:
        'Der SVEB hat festgehalten, welche Angaben ein Weiterbildungsnachweis mindestens tragen muss. Die '
        + 'wichtigste Änderung gegenüber der bisherigen Fassung: nicht mehr die Kursinhalte sind die '
        + 'Pflichtangabe, sondern die Lernergebnisse, also was jemand nach dem Kurs kann.',
      purpose:
        'Das Dokument führt eine Schematabelle mit zwölf Zeilen, je mit technischem Namen, Datentyp nach XSD und '
        + 'Kardinalität. Davon sind neun obligatorisch und drei fakultativ. Ergänzend beschreibt es einen '
        + 'Feldvorschlag auf drei Ebenen, nämlich Anbieter, Angebot und Teilnehmende, dazu einen Zertifikatsblock '
        + 'mit Identifikator, Ausstellungsdatum, Gültigkeitsdauer, Status, Schema und Land.',
      scope: [
        { label: 'Zertifikate mit überprüften Lernergebnissen', on: true },
        { label: 'Teilnahmebestätigungen ohne Überprüfung', on: true },
        { label: 'Einheitliche Vorlage für beide, Grundsatzfrage noch offen', on: false },
      ],
      elements: [
        { k: 'official_name, first_name', v: 'Familienname und Vornamen, xsd:string', req: true },
        { k: 'issuer', v: 'Anbietername, zugleich Aussteller, xsd:string', req: true },
        { k: 'has_quality_label', v: 'Verfügt der Anbieter über ein Qualitätslabel, xsd:boolean', req: true },
        { k: 'quality_label', v: 'Art des Labels, nur falls vorhanden wahr, xsd:string', req: false },
        { k: 'course_title', v: 'Titel des Angebots, xsd:string', req: true },
        { k: 'Learning_outcome', v: 'Lernergebnisse und Kompetenzen, xsd:string', req: true },
        { k: 'Content', v: 'Lerninhalte, neu fakultativ, xsd:string', req: false },
        { k: 'Issuance date', v: 'Datum, xsd:date', req: true },
        { k: 'Volume of learning', v: 'Dauer Kontaktlernzeit, xsd:duration wie PT8H oder Dezimalstunden', req: true },
        { k: 'learning_achievement_assessment', v: 'Hat eine Überprüfung stattgefunden, xsd:boolean', req: true },
        { k: 'assessment_type', v: 'Form der Überprüfung, nur falls Überprüfung wahr, xsd:string', req: false },
        { k: 'dateOfBirth', v: 'Geburtsdatum. Hier weggelassen, das Dokument widerspricht sich', req: false },
      ],
      elementsNote:
        'Elf dieser zwölf Zeilen stehen im Nachweis. Das Geburtsdatum führt die Schematabelle als obligatorisch, '
        + 'die Feldliste auf Seite 3 als fakultativ. Solange das nicht geklärt ist, tragen wir es nicht.',
      /*
       * Die Wertelisten, die das Dokument als «vorgegebene Kategorien»
       * verlangt, aber nicht ausformuliert. Auf der Seite zum Durchklicken,
       * damit die Fachgruppe sieht, was ankäme.
       */
      dropdowns: [
        {
          key: 'offer_type',
          label: 'Art des Angebots',
          req: true,
          note: 'Kurs, Modul und Lehrgang nennt der SVEB auf alice.ch selber. Die übrigen sind ergänzt.',
          options: ['Kurs', 'Modul', 'Lehrgang', 'Seminar', 'Workshop', 'Webinar', 'Tagung oder Konferenz', 'Coaching oder Supervision', 'Selbstlernangebot'],
        },
        {
          key: 'qualification_award',
          label: 'Anerkennung und Abschluss',
          req: false,
          note: 'Liste aus dem Dokument. Die Teilnahmebestätigung ist ergänzt, weil die erste Grundsatzfrage des Dokuments genau diese Unterscheidung aufwirft.',
          options: ['Teilnahmebestätigung', 'Zertifikat', 'Diplom', 'NDS', 'CAS', 'DAS', 'MAS', 'MBA', 'EMBA'],
        },
        {
          key: 'participation_mode',
          label: 'Form der Teilnahme',
          req: false,
          note: 'Pflichtelement 10 der EU-Ratsempfehlung, beim SVEB fakultativ.',
          options: ['Präsenz', 'Online', 'Hybrid', 'Selbststudium mit Begleitung'],
        },
        {
          key: 'level_framework',
          label: 'Qualifikationsrahmen',
          req: false,
          note: 'Pflichtelement 8 der EU-Ratsempfehlung, beim SVEB fakultativ. Der Wert selber steht im Feld level_value.',
          options: ['NQR Berufsbildung', 'EQF', 'GER für Sprachen', 'Bezug zum formalen Bildungssystem Schweiz', 'keiner'],
        },
        {
          key: 'education_type',
          label: 'Bildungsart nach Art. 3 WeBiG',
          req: false,
          note: 'Nicht im SVEB-Dokument. Andere Achse als die Art des Angebots: ein Lehrgang und ein Webinar sind beide nichtformale Bildung.',
          options: ['nichtformale Bildung', 'formale Bildung', 'informelle Bildung'],
        },
      ],
      dropdownsNote:
        'Beispiele zum Durchklicken. Die Auswahl zeigt, welcher Wert im Nachweis stünde, sie verändert nichts.',
      principles: [
        { badge: 'ABGRENZUNG', text: 'Bildungsart und Art des Angebots sind zwei verschiedene Achsen und ersetzen einander nicht. Art. 3 WeBiG ordnet den Bildungsbereich ein, also formale, nichtformale oder informelle Bildung, und kennt dafür keine Angebotsformen. Die Dropdownliste beschreibt die Form des Angebots. Ein Lehrgang und ein Webinar sind beide nichtformale Bildung.' },
        'Das Qualitätslabel wird nur mitgeliefert, wenn has_quality_label wahr ist, die Form der Überprüfung nur, wenn eine stattgefunden hat.',
        'Die Lernzeit wird als Dauer übermittelt, etwa PT8H, alternativ als Dezimalzahl in Stunden. Die Aufteilung in Selbststudium, Projektarbeiten, Praktika, Studienreisen und Prüfungen bleibt fakultativ.',
      ],
      baseStandards: [
        { id: 'SD-JWT VC', v: 'Format im e-ID-Ökosystem' },
        { id: 'ELM', v: 'European Learning Model, vom SVEB priorisiert' },
        { id: 'Open Badges v3', v: 'internationaler Austausch, als Export vorgesehen' },
        { id: 'EU-Ratsempfehlung', v: 'Micro-Credentials vom 16.06.2022' },
        { id: 'I14Y', v: 'Vorgängerstruktur ch_admin_education_proof' },
      ],
      contributors: [
        'SVEB. Schweizerischer Verband für Weiterbildung',
        'Weiterbildungsanbieter der Arbeitsgruppe',
      ],
    },
    extraLinks: [
      { label: 'Ratsempfehlung Micro-Credentials, Anhang mit den Standardelementen', url: 'https://education.ec.europa.eu/sites/default/files/2022-01/annex%201%20to%20the%20proposal%20on%20micro-credentials.pdf' },
      { label: 'Europass. Mapping der Standardelemente auf das ELM', url: 'https://europass.europa.eu/system/files/2026-05/MC-Mapping.pdf' },
      { label: 'European Learning Model, Ontologie im ELM Browser', url: 'https://europa.eu/europass/elm-browser/documentation/rdf/ontology/documentation/elm.html' },
      { label: 'Open Badges Specification v3.0, 1EdTech', url: 'https://standards.1edtech.org/open-badges/specifications/standards/v3p0' },
      { label: 'SVEB. Transparente Kursausschreibungen', url: 'https://alice.ch/de/transparente-kursausschreibungen/' },
      { label: 'Weiterbildungsgesetz WeBiG, SR 419.1', url: 'https://www.fedlex.admin.ch/eli/cc/2016/8/de' },
      { label: 'Interoperabilitätsplattform I14Y', url: 'https://www.i14y.admin.ch' },
    ],
    issuers: bildungsAnbieter('planned'),
    issuersNote:
      'Dieselben Anbieter, die heute den geltenden Bildungsnachweis ausstellen. Für den Release Candidate hat noch '
      + 'keiner zugesagt, der Entwurf beschreibt den Inhalt und nicht den Betrieb. Technisch liefe die Ausstellung '
      + 'über dieselben drei Wege: Vollintegration, Issuer-Portal oder Issuer Light.',
    issuerCount: '14 Anbieter',
    verifiers: [
      { name: 'RAV. Eingabe über Job-Room', count: 'Art. 85b AVIG' },
      { name: 'Jobs.ch. Stellenportal', count: 'Zielbild' },
      { name: 'Work-ID. Skills-Ausweis', count: 'seit 07/2025' },
    ],
    verifiersEmpty:
      'Noch keine Prüfstelle registriert.',
    demand: 'nicht erhoben',
    governance: [
      { k: 'Inhaltlicher Standard', v: 'SVEB-Dokument vom 06.10.2026, aufsetzend auf ch_admin_education_proof' },
      { k: 'Trägerschaft', v: 'SVEB. Schweizerischer Verband für Weiterbildung' },
      { k: 'Semantische Linie', v: 'ELM zuerst, Schweizer Felder nur als Erweiterung' },
      { k: 'Rechtlicher Rahmen', v: 'Art. 3 Bst. a WeBiG für die Abgrenzung, Art. 7 WeBiG für die Anrechnung' },
      { k: 'Vertrauensanker', v: 'swiyu Basisregister und Vertrauensregister' },
      { k: 'Offen', v: 'Pflichtstatus des Geburtsdatums, Verabschiedung der Wertelisten, Registrierung des vct' },
      { k: 'Prüfstellen', v: 'RAV über Job-Room nach Art. 85b AVIG, Stellenportale und Work-ID. Keine ist registriert' },
    ],
    lifecycle: [
      { label: 'Geltender Standard auf I14Y publiziert', date: '06/2026', done: true },
      { label: 'Lückenanalyse gegen die Standardelemente', date: '11/2026', done: true },
      { label: 'SVEB-Standardentwurf vorgelegt', date: '10/2026', done: true, current: true },
      { label: 'Wertelisten und Geburtsdatum geklärt', date: 'offen', done: false },
      { label: 'Verabschiedung und Registrierung des vct', date: 'offen', done: false },
    ],
    useCases: [
      { title: 'Bildungsnachweise digital ausstellen und vorweisen', meta: 'Sektor Bildung · Entwurf neben dem geltenden Standard', state: 'PILOT', tone: 'badge--pilot', to: '/use-cases/bildungsnachweise' },
    ],
  },

  /**
   * Der erste Bildungsnachweis aus dem Bundesumfeld, der wirklich ausgestellt
   * wurde. Educa hat das Schema im Auftrag von Bund und Kantonen auf I14Y
   * publiziert. Der Proof of Concept lief mit Switch, der EPFL und den Kantonen
   * Neuenburg und Freiburg, die Ergebnisse wurden am 27.02.2026 im
   * e-ID-Partizipationsmeeting vorgestellt. Die Attributnamen sind
   * Arbeitsbezeichnungen, die Spalte Grundlage nennt die belegte Quelle.
   */
  {
    id: 'maturitaetszeugnis',
    useCaseId: 'bildungsnachweise',
    name: 'Maturitätszeugnis',
    schema: 'auf I14Y publiziert von Educa · Kennung nicht öffentlich',
    format: 'SD-JWT VC',
    status: 'pilot',
    statusLabel: 'Pilot',
    al: 'AL2',
    sector: 'Bildung',
    issuerShort: 'Kantone über ihre Gymnasien',
    issuer: 'Ausstellende Kantone über ihre Gymnasien. Belegt sind Neuenburg und Freiburg',
    reuse: '2 Anwendungsfälle',
    summary: 'Das Maturitätszeugnis digital, geprüft bei der Einschreibung an der Hochschule.',
    plain:
      'Statt das Maturitätszeugnis zu kopieren und hochzuladen, haben Sie es in der Wallet. Bei der Einschreibung an der Hochschule weisen Sie es vor, die Hochschule prüft es digital und stellt im selben Vorgang die Campus-Card aus.',
    description:
      'Digitales Maturitätszeugnis, ausgestellt durch die Gymnasien der Kantone. Educa hat das Schema im Auftrag von Bund und Kantonen auf der Interoperabilitätsplattform I14Y publiziert, mit dem Namen der ausstellenden Schule, Name und Vornamen sowie den Noten als Mindestangaben. Der Proof of Concept wurde mit Switch, der EPFL und den Kantonen Neuenburg und Freiburg umgesetzt.',
    privacyNote:
      'Die Hochschule muss wissen, dass eine Matura vorliegt und von wem sie stammt. Die einzelnen Noten braucht sie nur dort, wo ein Numerus clausus oder eine Auflage daran hängt. Selektive Offenlegung trennt diese beiden Fälle.',
    attributes: [
      { key: 'issuingSchool', label: 'Ausstellende Schule', type: 'string', art: 'Educa-Schema auf I14Y · Mindestangabe', required: true, sd: true },
      { key: 'familyName', label: 'Name', type: 'string', art: 'Educa-Schema auf I14Y · Mindestangabe', required: true, sd: true },
      { key: 'givenName', label: 'Vorname(n)', type: 'string', art: 'Educa-Schema auf I14Y · Mindestangabe', required: true, sd: true },
      { key: 'grades', label: 'Noten', type: 'object', art: 'Educa-Schema auf I14Y · Mindestangabe', required: true, sd: true },
      { key: 'dateOfBirth', label: 'Geburtsdatum', type: 'date', art: 'eCH-0044 · Personenidentifikation, nicht in den Mindestangaben', required: false, sd: true },
      { key: 'issuanceDate', label: 'Ausstellungsdatum', type: 'date', art: 'Technische Ergänzung · nicht in den Mindestangaben', required: true, sd: false },
    ],
    uses: [
      'Einschreibung an einer Hochschule',
      'Bezug der Campus-Card im selben Vorgang',
      'Zulassung zu einem Studiengang mit Auflagen',
      'Bewerbung um ein Stipendium',
    ],
    refs: [
      { k: 'Credential-Format', v: 'SD-JWT VC' },
      { k: 'Schema-Quelle', v: 'I14Y. Publiziert von Educa' },
      { k: 'Schema-Kennung', v: 'In den öffentlichen Quellen nicht genannt' },
      { k: 'Mindestangaben', v: 'Ausstellende Schule, Name und Vornamen, Noten' },
      { k: 'Projekt', v: 'DVS-Innovationsprojekt «Maturitätszeugnis als digitaler Nachweis»' },
      { k: 'Ergebnisse vorgestellt', v: '27.02.2026 · e-ID-Partizipationsmeeting' },
    ],
    issuers: [
      { name: 'Kanton Neuenburg', state: 'pilot' },
      { name: 'Kanton Freiburg', state: 'pilot' },
    ],
    issuersNote:
      'Belegt sind die beiden Kantone des Proof of Concept. Ausstellende Stelle sind die Gymnasien, die Kantone verantworten die Anerkennung.',
    issuerCount: '2 Kantone im Pilot',
    verifiers: [
      { name: 'Hochschulen', count: 'EPFL im Pilot' },
    ],
    governance: [
      { k: 'Schema', v: 'Educa, im Auftrag von Bund und Kantonen · publiziert auf I14Y' },
      { k: 'Trägerschaft', v: 'Digitale Verwaltung Schweiz · Innovationsprojekt' },
      { k: 'Beteiligte', v: 'Educa, Switch, EPFL, Kantone Neuenburg und Freiburg' },
      { k: 'Vertrauensanker', v: 'swiyu Base & Trust Registry' },
      { k: 'Offen', v: 'Ausweitung auf die übrigen Kantone, Anerkennung durch alle Hochschulen' },
    ],
    lifecycle: [
      { label: 'Proof of Concept gestartet', date: '2025', done: true },
      { label: 'Schema auf I14Y publiziert', date: '2026', done: true },
      { label: 'Ergebnisse vorgestellt', date: '02/2026', done: true, current: true },
      { label: 'Regelbetrieb in allen Kantonen', date: 'offen', done: false },
    ],
  },

  /**
   * Vorschlag. Das formale Gegenstück zum Bildungsnachweis non-formal und der
   * Nachweis, an dem sich die Durchlässigkeit nach Art. 7 WeBiG zeigen lässt.
   * Die Semantik liegt in eCH-0260, einem XML-Registerstandard. Ein Nachweis
   * braucht eine Auswahl daraus, nicht dessen Felder eins zu eins.
   */
  {
    id: 'faehigkeitszeugnis',
    useCaseId: 'bildungsnachweise',
    name: 'Fähigkeitszeugnis EFZ und EBA',
    schema: 'noch kein VCT · Semantik aus eCH-0260',
    format: 'SD-JWT VC (Vorschlag)',
    status: 'planned',
    statusLabel: 'Vorschlag',
    al: 'AL2',
    sector: 'Bildung',
    issuerShort: 'Kantonale Behörden',
    issuer: 'Die kantonale Behörde, die heute das Fähigkeitszeugnis ausstellt',
    reuse: '3 Anwendungsfälle',
    summary: 'Der Lehrabschluss digital, mit der Semantik, die eCH-0260 schon führt.',
    plain:
      'Das EFZ oder EBA als digitaler Nachweis statt als Papierdokument im Ordner. Bei einer Bewerbung weisen Sie vor, welchen Beruf Sie gelernt und in welchem Jahr Sie abgeschlossen haben, ohne das ganze Zeugnis zu kopieren.',
    description:
      'Vorschlag für einen digitalen Nachweis über den Abschluss der beruflichen Grundbildung, ausgestellt durch die kantonale Behörde. Die Potenzialanalyse der eCH-Fachgruppe Bildung vom März 2025 zählt EFZ und EBA zu den «grossen Diplomen» ihres ersten Handlungsfelds und gibt eCH dafür die Federführung. Die Begriffe sind in eCH-0260 bereits festgelegt, ein Nachweisschema gibt es noch nicht.',
    privacyNote:
      'Für eine Bewerbung genügen meist Beruf, Abschlussart und Jahr. Die Gesamtnote und das Qualifikationsverfahren bleiben in der Wallet.',
    attributes: [
      { key: 'familyName', label: 'Name', type: 'string', art: 'eCH-0044 · Personenidentifikation', required: true, sd: true },
      { key: 'givenName', label: 'Vorname(n)', type: 'string', art: 'eCH-0044 · Personenidentifikation', required: true, sd: true },
      { key: 'dateOfBirth', label: 'Geburtsdatum', type: 'date', art: 'eCH-0044 · Personenidentifikation', required: true, sd: true },
      { key: 'qualificationType', label: 'Abschlussart (EFZ / EBA)', type: 'enum', art: 'BBG Art. 37 und 38 · Berufsattest und Fähigkeitszeugnis', required: true, sd: true },
      { key: 'profession', label: 'Beruf', type: 'string', art: 'eCH-0260 · profession mit professionId', required: true, sd: true },
      { key: 'examYear', label: 'Prüfungsjahr', type: 'integer', art: 'eCH-0260 · examYear', required: true, sd: true },
      { key: 'examType', label: 'Qualifikationsverfahren', type: 'enum', art: 'eCH-0260 · examType, Code 1 Lehrabschluss', required: false, sd: true },
      { key: 'canton', label: 'Ausstellender Kanton', type: 'string', art: 'eCH-0260 · canton', required: true, sd: true },
      { key: 'issuingAuthority', label: 'Ausstellende Behörde', type: 'string', art: 'BBG Art. 38 · Ausstellung durch die kantonale Behörde', required: true, sd: false },
    ],
    uses: [
      'Bewerbung um eine Stelle im gelernten Beruf',
      'Zulassung zur Berufsprüfung oder höheren Fachprüfung',
      'Anrechnung an eine Weiterbildung nach Art. 7 WeBiG',
      'Nachweis gegenüber dem RAV bei der Stellensuche',
    ],
    refs: [
      { k: 'Credential-Format', v: 'SD-JWT VC (Vorschlag)' },
      { k: 'Semantische Basis', v: 'eCH-0260 Datenstandard Berufsbildung V2.0.0' },
      { k: 'Stand eCH-0260', v: 'Genehmigt · Ausgabe 28.03.2024, Beschluss 02.05.2024' },
      { k: 'Rechtsgrundlage', v: 'Berufsbildungsgesetz (BBG) Art. 37 und 38' },
      { k: 'Empfehlung', v: 'Potenzialanalyse Bildung, eCH-Fachgruppe Bildung, März 2025' },
      { k: 'Schema-Quelle', v: 'Offen. Weder eCH-Nachweisstandard noch VCT auf I14Y' },
    ],
    issuers: [],
    issuersEmpty: 'Noch kein Kanton stellt digital aus.',
    issuerCount: 'keiner registriert',
    verifiers: [],
    verifiersEmpty: 'Noch keine Prüfstelle registriert.',
    gap: {
      type: 'issuer',
      text: 'Aussteller fehlen: die Kantone stellen auf Papier aus',
      callout: 'Die Begriffe liegen in eCH-0260 bereit, ein Nachweisschema gibt es nicht. Solange niemand den Auftrag hat, es zu schreiben, bleibt der Lehrabschluss das einzige grosse Diplom ohne digitales Gegenstück:',
    },
    governance: [
      { k: 'Rechtsgrundlage', v: 'Berufsbildungsgesetz (BBG) · Berufsbildungsverordnung' },
      { k: 'Semantik', v: 'eCH-Fachgruppe Bildung · eCH-0260' },
      { k: 'Federführung Nachweis', v: 'Laut Potenzialanalyse eCH, Auftrag noch offen' },
      { k: 'Offen', v: 'VCT, Attributauswahl, Zuständigkeit der Kantone für die Ausstellung' },
    ],
    lifecycle: [
      { label: 'Semantik in eCH-0260 festgelegt', date: '03/2024', done: true },
      { label: 'Potenzialanalyse empfiehlt Standard', date: '03/2025', done: true, current: true },
      { label: 'Auftrag an eine eCH-Gruppe', date: 'offen', done: false },
      { label: 'Schema publiziert', date: 'offen', done: false },
      { label: 'Erster Kanton stellt aus', date: 'offen', done: false },
    ],
  },

  {
    id: 'e-id',
    name: 'e-ID',
    schema: 'Inhalt nach Art. 15 BGEID',
    format: 'SD-JWT VC, vorgesehen',
    status: 'planned',
    statusLabel: 'Gesetz verabschiedet',
    al: 'AL1',
    sector: 'Öffentliche Verwaltung',
    issuerShort: 'fedpol',
    issuer: 'fedpol. Bundesamt für Polizei',
    reuse: '11 Anwendungsfälle',
    summary: 'Der staatliche Identitätsnachweis, wie ihn das Gesetz festlegt.',
    plain:
      'Der Ausweis, auf dem alles andere aufbaut. Was darin steht, bestimmt nicht eine Arbeitsgruppe, '
      + 'sondern Artikel 15 des E-ID-Gesetzes: neun Angaben zur Person und fünf zum Ausweis selbst, '
      + 'alle zwingend. Dazu kommen wenige freiwillige Angaben, wenn sie im Quelldokument stehen.',
    description:
      'Inhalt nach Art. 15 BGEID vom 20.12.2024. fedpol bezieht die Daten nach Art. 26 BGEID aus fünf '
      + 'Registern: dem Informationssystem Ausweisschriften ISA, dem Zentralen Migrationsinformations'
      + 'system ZEMIS, dem elektronischen Personenstandsregister, dem zentralen Versichertenregister '
      + 'der Zentralen Ausgleichsstelle ZAS und Ordipro. Die abgerufenen Daten dürfen ausschliesslich '
      + 'für Ausstellung und Widerruf bearbeitet werden. Die Einzelheiten regelt die E-ID-Verordnung, '
      + 'die noch nicht in Kraft ist. Ein eigener Datensatz in I14Y besteht für diesen Nachweis noch '
      + 'nicht, registriert ist bisher die Beta-ID der Testphase.',
    walletPreview: {
      holder: 'Martina Muster',
      foot: 'fedpol · gültig bis 31.12.2029',
    },
    attributes: [
      { key: 'family_name', label: 'Amtlicher Name', type: 'string', art: 'Art. 15 Abs. 1 Bst. a', required: true, sd: true },
      { key: 'given_name', label: 'Vornamen', type: 'string', art: 'Art. 15 Abs. 1 Bst. b', required: true, sd: true },
      { key: 'birth_date', label: 'Geburtsdatum', type: 'date', art: 'Art. 15 Abs. 1 Bst. c', required: true, sd: true },
      { key: 'sex', label: 'Geschlecht', type: 'enum', art: 'Art. 15 Abs. 1 Bst. d', required: true, sd: true },
      { key: 'place_of_origin', label: 'Heimatort', type: 'string', art: 'Art. 15 Abs. 1 Bst. e', required: true, sd: true },
      { key: 'birth_place', label: 'Geburtsort', type: 'string', art: 'Art. 15 Abs. 1 Bst. f', required: true, sd: true },
      { key: 'nationality', label: 'Nationalität', type: 'enum', art: 'Art. 15 Abs. 1 Bst. g', required: true, sd: true },
      { key: 'portrait', label: 'Gesichtsbild', type: 'image', art: 'Art. 15 Abs. 1 Bst. h', required: true, sd: true },
      { key: 'personal_administrative_number', label: 'AHV-Nummer', type: 'string', art: 'Art. 15 Abs. 1 Bst. i', required: true, sd: true, zas: true },
      { key: 'document_number', label: 'Nummer der E-ID', type: 'string', art: 'Art. 15, administrative Daten', required: true, sd: true },
      { key: 'issuance_date', label: 'Ausstellungsdatum', type: 'date', art: 'Art. 15, administrative Daten', required: true, sd: true },
      { key: 'expiry_date', label: 'Ablaufdatum', type: 'date', art: 'Art. 15, administrative Daten', required: true, sd: true },
      { key: 'reference_id', label: 'Angaben zum verwendeten Ausweis', type: 'string', art: 'Art. 15, administrative Daten', required: true, sd: true },
      { key: 'issuance_process', label: 'Angaben zum Ausstellungsprozess', type: 'string', art: 'Art. 15, administrative Daten', required: true, sd: true },
      { key: 'legal_representation', label: 'Name der gesetzlichen Vertretung', type: 'string', art: 'Art. 15, freiwillig', required: false, sd: true },
      { key: 'further_names', label: 'Allianz-, Ordens-, Künstler- oder Partnerschaftsname', type: 'string', art: 'Art. 15, freiwillig', required: false, sd: true },
      { key: 'distinctive_marks', label: 'Besondere Kennzeichen', type: 'string', art: 'Art. 15, freiwillig', required: false, sd: true },
      { key: 'age_over_16', label: 'Über 16 Jahre alt', type: 'boolean', art: 'Art. 10 Abs. 1, abgeleitet', required: false, sd: true },
      { key: 'age_over_18', label: 'Über 18 Jahre alt', type: 'boolean', art: 'Art. 10 Abs. 1, abgeleitet', required: false, sd: true },
    ],
    privacyNote:
      'Pflicht heisst hier, was im Nachweis stehen muss, nicht was bei einer Abfrage offengelegt wird. '
      + 'Die AHV-Nummer ist Pflichtinhalt und darf trotzdem nur von Stellen abgefragt werden, die nach '
      + 'Art. 153c AHVG eine Grundlage dafür haben.',
    uses: [
      'Sich online ausweisen, ohne Ausweiskopie',
      'Grundlage für alle weiteren Nachweise im Katalog',
      'Identifikation bei Behörden, Banken und Versicherungen',
      'Altersnachweis, sofern die Umsetzung abgeleitete Angaben vorsieht',
    ],
    refs: [
      { k: 'Rechtsgrundlage', v: 'Art. 15 BGEID vom 20.12.2024' },
      { k: 'Datenquellen', v: 'Art. 26 BGEID. ISA, ZEMIS, Personenstandsregister, zentrales Versichertenregister der ZAS, Ordipro' },
      { k: 'AHV-Nummer', v: 'Aus dem Register UPI der Zentralen Ausgleichsstelle ZAS' },
      { k: 'Zweckbindung', v: 'Abgerufene Daten nur für Ausstellung und Widerruf' },
      { k: 'Verordnung', v: 'VEID. Vernehmlassung 20.06. bis 15.10.2025, noch nicht in Kraft' },
      { k: 'Schema', v: 'Noch kein eigener Datensatz in I14Y' },
    ],
    extraLinks: [
      { label: 'ZAS. AHV-Nummer als Identifikator', url: 'https://www.zas.admin.ch/de/ahv-nummer-identifikator' },
      { label: 'ZAS. Versichertenregister der AHV und IV', url: 'https://www.zas.admin.ch/de/versichertenregister-der-ahviv' },
      { label: 'ZAS. Systematische Verwendung der AHV-Nummer', url: 'https://www.zas.admin.ch/de/systematische-verwendung-der-ahv-nummer-sbn' },
      { label: 'ZAS. FAQ AHV-Nummer für Private', url: 'https://www.zas.admin.ch/de/faq-ahv-nummer-fuer-private' },
      { label: 'BGEID, Schlussabstimmungstext', url: 'https://www.parlament.ch/centers/eparl/curia/2023/20230073/Schlussabstimmungstext%201%20NS%20D.pdf' },
      { label: 'Informationen zum e-ID-Programm', url: 'https://www.eid.admin.ch' },
    ],
    issuers: [
      { name: 'fedpol. Bundesamt für Polizei', state: 'planned' },
    ],
    issuersNote:
      'Die e-ID stellt ausschliesslich der Bund aus. Heute läuft die Testphase mit der Beta-ID.',
    issuerCount: '1 Stelle',
    verifiers: [],
    verifiersEmpty:
      'Verifier werden nach dem BGEID registrierungspflichtig. Das Register führt das Bundesamt für Justiz.',
    demand: 'nicht erhoben',
    governance: [
      { k: 'Rechtsgrundlage', v: 'BGEID vom 20.12.2024, angenommen in der Volksabstimmung vom 28.09.2025' },
      { k: 'Inhalt', v: 'Art. 15. Neun Personendaten, fünf administrative Angaben, wenige freiwillige' },
      { k: 'Datenquellen', v: 'Art. 26. Fünf Register, darunter das zentrale Versichertenregister der ZAS' },
      { k: 'Grundsätze', v: 'Art. 1. Datenschutz durch Technik, Datensparsamkeit, dezentrale Speicherung' },
      { k: 'AHV-Nummer', v: 'Art. 153b bis 153g AHVG. Verwendung nur mit gesetzlicher Grundlage' },
    ],
    lifecycle: [
      { label: 'Gesetz verabschiedet', date: '12/2024', done: true },
      { label: 'Volksabstimmung angenommen', date: '09/2025', done: true },
      { label: 'Verordnung in Vernehmlassung', date: '10/2025', done: true, current: true },
      { label: 'Produktive Ausstellung', date: 'angekündigt', done: false },
    ],
    useCases: [
      { title: 'Wohnungsmiete digital abschliessen', meta: 'Sektor Wohnen · 5 Nachweise · 2 Lücken', state: 'ENTWURF', tone: 'badge--pilot', to: '/use-cases/wohnungsmiete' },
      { title: 'Betreibungsauskunft digital beziehen', meta: 'Sektor Finanzen · Ausstellung live', state: 'DEMO', tone: 'badge--live', to: '/use-cases/betreibungsauskunft' },
      { title: 'Von der Versicherung bis zur Apotheke', meta: 'Sektor Gesundheit · Demo', state: 'DEMO', tone: 'badge--live', to: '/use-cases/gesundheit' },
    ],
  },
  {
    id: 'beta-id',
    name: 'Beta-ID',
    schema: 'urn:vct:ch.admin.bcs.betaid',
    format: 'SD-JWT VC',
    i14yUrl: 'https://www.i14y.admin.ch/de/catalog/datasets/urn:vct:ch.admin.bcs.betaid/description',
    status: 'live',
    statusLabel: 'Public Beta',
    al: 'AL1',
    sector: 'Öffentliche Verwaltung',
    issuerShort: 'fedpol',
    issuer: 'fedpol. Bundesamt für Polizei',
    reuse: '11 Anwendungsfälle',
    summary: 'Der Pseudonachweis der Testphase, registriert in I14Y.',
    plain:
      'Der Platzhalter der öffentlichen Testphase, in I14Y als Datensatz registriert. '
      + 'Weil dort noch keine Identitätsprüfung stattfindet und alle Angaben selbst deklariert sind, '
      + 'ist die Beta-ID kein Identitätsnachweis. Sie führt aber dieselben Datenfelder wie die '
      + 'spätere e-ID, deshalb können Prüfstellen ihre Systeme schon heute anbinden und testen.',
    description:
      'Registriertes Dataset der Interoperabilitätsplattform I14Y, Herausgeberin ist fedpol, '
      + 'Version 1.0.0, publiziert am 18.02.2025 und zuletzt geändert am 23.01.2026. Ausgestellt '
      + 'wird die Beta-ID über den Beta Credential Service des e-ID-Umsetzungsprogramms. Der '
      + 'Datensatz ist als eingeschränkt klassiert und enthält besonders schützenswerte '
      + 'Personendaten. Die 23 Attribute sind nicht frei definiert, sondern verweisen je auf ein '
      + 'Konzept in I14Y, etwa personOfficialName für den Familiennamen, AHVN13 für die '
      + 'Versichertennummer und ISO 3166-1 Alpha 2 für Nationalität und herausgebenden Staat.',
    walletPreview: {
      holder: 'Martina Muster',
      foot: 'Beta Credential Service · gültig bis 31.12.2029',
    },
    attributes: [
      { key: 'family_name', label: 'Familienname', type: 'string', art: 'I14Y · Beta-ID v1.0.0', required: true, sd: true },
      { key: 'given_name', label: 'Vorname(n)', type: 'string', art: 'I14Y · Beta-ID v1.0.0', required: true, sd: true },
      { key: 'birth_date', label: 'Geburtsdatum', type: 'date', art: 'I14Y · Beta-ID v1.0.0', required: true, sd: true },
      { key: 'age_over_16', label: 'Älter als 16 Jahre', type: 'boolean', art: 'I14Y · Beta-ID v1.0.0', sd: true },
      { key: 'age_over_18', label: 'Älter als 18 Jahre', type: 'boolean', art: 'I14Y · Beta-ID v1.0.0', sd: true },
      { key: 'age_over_65', label: 'Älter als 65 Jahre', type: 'boolean', art: 'I14Y · Beta-ID v1.0.0', sd: true },
      { key: 'age_birth_year', label: 'Geburtsjahr', type: 'number', art: 'I14Y · Beta-ID v1.0.0', sd: true },
      { key: 'sex', label: 'Geschlecht', type: 'enum', art: 'I14Y · Beta-ID v1.0.0', required: true, sd: true },
      { key: 'place_of_origin', label: 'Heimatort', type: 'string', art: 'I14Y · Beta-ID v1.0.0', required: true, sd: true },
      { key: 'birth_place', label: 'Geburtsort', type: 'string', art: 'I14Y · Beta-ID v1.0.0', required: true, sd: true },
      { key: 'nationality', label: 'Nationalität', type: 'enum', art: 'I14Y · Beta-ID v1.0.0', required: true, sd: true },
      { key: 'portrait', label: 'Gesichtsbild', type: 'image', art: 'I14Y · Beta-ID v1.0.0', required: true, sd: true },
      { key: 'personal_administrative_number', label: 'AHV-Nummer', type: 'string', art: 'I14Y · Beta-ID v1.0.0', required: true, sd: true },
      { key: 'additional_person_info', label: 'Zusätzliche Angaben zur Person', type: 'string', art: 'I14Y · Beta-ID v1.0.0', sd: true },
      { key: 'document_number', label: 'Beta-ID-Nummer', type: 'string', art: 'I14Y · Beta-ID v1.0.0', required: true, sd: true },
      { key: 'issuance_date', label: 'Ausstellungsdatum', type: 'date', art: 'I14Y · Beta-ID v1.0.0', required: true, sd: true },
      { key: 'expiry_date', label: 'Gültig bis', type: 'date', art: 'I14Y · Beta-ID v1.0.0', required: true, sd: true },
      { key: 'reference_id_type', label: 'Ausweistyp', type: 'enum', art: 'I14Y · Beta-ID v1.0.0', required: true, sd: true },
      { key: 'referende_id_expiry_date', label: 'Ablaufdatum des Ausweises', type: 'date', art: 'I14Y · Beta-ID v1.0.0', required: true, sd: true },
      { key: 'verification_type', label: 'Identitätsprüfungsart', type: 'enum', art: 'I14Y · Beta-ID v1.0.0', required: true, sd: true },
      { key: 'verification_organization', label: 'Identitätsprüfung durch', type: 'string', art: 'I14Y · Beta-ID v1.0.0', required: true, sd: true },
      { key: 'issuing_authority', label: 'Ausgabestelle', type: 'string', art: 'I14Y · Beta-ID v1.0.0', required: true, sd: true },
      { key: 'issuing_country', label: 'Herausgebender Staat', type: 'enum', art: 'I14Y · Beta-ID v1.0.0', required: true, sd: true },
    ],
    privacyNote:
      'Die Spalte Pflicht folgt Art. 15 BGEID, denn I14Y setzt eine Kardinalität nur bei der '
      + 'AHV-Nummer. Pflicht heisst, was im Nachweis stehen muss, nicht was bei einer '
      + 'Abfrage offengelegt wird. Nicht im Gesetz stehen die drei Altersangaben und das '
      + 'Geburtsjahr. Sie sind aus dem Geburtsdatum abgeleitet, damit eine Prüfstelle die '
      + 'Volljährigkeit erfährt, ohne das Geburtsdatum zu sehen.',
    uses: [
      'Sich online ausweisen, ohne Ausweiskopie',
      'Alter belegen, ohne das Geburtsdatum zu zeigen',
      'Grundlage für alle weiteren Nachweise im Katalog',
      'Prüfstellen können ihre Anbindung heute schon testen',
    ],
    refs: [
      { k: 'Credential-Format', v: 'SD-JWT VC' },
      { k: 'Identifikator', v: 'urn:vct:ch.admin.bcs.betaid' },
      { k: 'Schema-Quelle', v: 'I14Y, Status Registriert' },
      { k: 'Version', v: '1.0.0' },
      { k: 'Publiziert', v: '18.02.2025, letzte Änderung 23.01.2026' },
      { k: 'Zugriffsrechte', v: 'Eingeschränkt' },
      { k: 'Vertraulichkeit', v: 'Enthält besonders schützenswerte Personendaten' },
      { k: 'Themen', v: 'Einwohner, Infrastruktur' },
      { k: 'Permalink', v: 'register.ld.admin.ch/i14y/dataset/urn:vct:ch.admin.bcs.betaid' },
      { k: 'Ausstellender Dienst', v: 'Beta Credential Service, bcs.admin.ch' },
    ],
    issuers: [
      { name: 'Beta Credential Service, Public Beta', state: 'pilot' },
      { name: 'fedpol, Herausgeberin des Schemas', state: 'live' },
    ],
    issuersNote:
      'Kontaktstelle laut I14Y: Bundesamt für Polizei fedpol, Guisanplatz 1A, 3003 Bern.',
    issuerCount: '1 Dienst',
    verifiers: [],
    verifiersEmpty:
      'In der Public Beta prüfen Verifier ohne Registrierungspflicht. Das Verifier-Register des '
      + 'Bundesamts für Justiz kommt mit dem produktiven Betrieb.',
    demand: 'nicht erhoben',
    governance: [
      { k: 'Gegenstand', v: 'Pseudonachweis der Testphase, nicht die e-ID nach BGEID' },
      { k: 'Herausgeberin', v: 'fedpol. Bundesamt für Polizei' },
      { k: 'Ausstellung', v: 'Beta Credential Service des e-ID-Umsetzungsprogramms' },
      { k: 'Semantik', v: 'Je Attribut ein Konzept in I14Y, etwa AHVN13 oder ISO 3166-1 Alpha 2' },
      { k: 'Registrierungsstatus', v: 'Registriert, Stand 23.01.2026' },
    ],
    lifecycle: [
      { label: 'Dataset in I14Y publiziert', date: '02/2025', done: true },
      { label: 'Public Beta mit Beta-ID', date: 'seit 2025', done: true, current: true },
      { label: 'Produktive e-ID', date: 'angekündigt', done: false },
    ],
    useCases: [
      { title: 'Wohnungsmiete digital abschliessen', meta: 'Sektor Wohnen · 5 Nachweise · 2 Lücken', state: 'ENTWURF', tone: 'badge--pilot', to: '/use-cases/wohnungsmiete' },
      { title: 'Betreibungsauskunft digital beziehen', meta: 'Sektor Finanzen · Ausstellung live', state: 'DEMO', tone: 'badge--live', to: '/use-cases/betreibungsauskunft' },
      { title: 'Von der Versicherung bis zur Apotheke', meta: 'Sektor Gesundheit · Demo', state: 'DEMO', tone: 'badge--live', to: '/use-cases/gesundheit' },
    ],
  },
  {
    id: 'betreibungsauszug',
    demo: { to: '/bra', label: 'Auskunft in die Wallet holen und prüfen', cta: 'Auskunft über BRA.CH beziehen' },
    useCaseId: 'betreibungsauskunft',
    name: 'Betreibungsregisterauszug',
    schema: 'betreibungsregisterauskunft-r63ik',
    format: 'SD-JWT VC',
    status: 'live',
    statusLabel: 'Live',
    al: 'AL2',
    sector: 'Finanzen',
    issuerShort: 'Kantonales Betreibungsamt über BRA.CH',
    issuer: 'Kantonale Betreibungsämter · bezogen über BRA.CH',
    reuse: '3 Anwendungsfälle',
    summary: 'Zeigt, ob Betreibungen offen sind. Vom Betreibungsamt, bezogen über BRA.CH.',
    plain:
      'Der Auszug sagt, ob gegen Sie Betreibungen laufen. Bestellt wird er über BRA.CH. Statt des PDF landet er als digitaler Nachweis in der Wallet, das PDF liegt als Beilage bei.',
    description:
      'Schweizweite Betreibungsregisterauskunft, bezogen über die zentrale Plattform BRA.CH. Der digitale Nachweis enthält Personalien, ausstellende Stelle und Datum, die Zahl der Einträge, Verlustscheine und Konkursverfahren sowie das bestellte PDF als Beilage.',
    privacyNote:
      'Für eine Wohnungsbewerbung genügen meist die Zahl der Einträge und das Ausstellungsdatum. Adresse, Geburtsdatum und die Beilage bleiben in der Wallet.',
    attributes: [
      { key: 'given_name', label: 'Vorname(n)', type: 'string', art: 'SchKG Art. 8a · Einsichtsrecht', required: true, sd: true },
      { key: 'family_name', label: 'Name', type: 'string', art: 'SchKG Art. 8a · Einsichtsrecht', required: true, sd: true },
      { key: 'birthdate', label: 'Geburtsdatum', type: 'date', art: 'SchKG Art. 8a · Einsichtsrecht', required: true, sd: true },
      { key: 'address', label: 'Adresse', type: 'string', art: 'SchKG Art. 8a · Einsichtsrecht', required: true, sd: true },
      { key: 'issuing_authority', label: 'Ausstellende Stelle', type: 'string', art: 'SchKG · zuständiges Betreibungsamt', required: true, sd: true },
      { key: 'issuing_date', label: 'Ausstellungsdatum', type: 'date', art: 'SchKG Art. 8a · Einsichtsrecht', required: true, sd: true },
      { key: 'extract_number', label: 'Auszugsnummer', type: 'number', art: 'BRA.CH · Auszugsnummer', required: true, sd: true },
      { key: 'third_reference', label: 'Referenz für Dritte', type: 'string', art: 'BRA.CH · Referenz für Dritte', required: false, sd: true },
      { key: 'debt_register_entries', label: 'Einträge im Betreibungsregister', type: 'number', art: 'SchKG Art. 8a · Einsichtsrecht', required: true, sd: true },
      { key: 'loss_certificates_count', label: 'Verlustscheine', type: 'number', art: 'SchKG Art. 149 · Verlustschein', required: true, sd: true },
      { key: 'bankruptcy_proceedings_count', label: 'Konkursverfahren', type: 'number', art: 'SchKG · Konkursrecht', required: true, sd: true },
      { key: 'comments', label: 'Bemerkungen', type: 'string', art: 'BRA.CH · Bemerkungsfeld', required: false, sd: true },
      { key: 'attachment', label: 'Beilage, das bestellte PDF', type: 'file', art: 'BRA.CH · amtliches PDF', required: false, sd: true },
    ],
    uses: [
      'Wohnung mieten. Bonität ohne Papierbeleg',
      'Konto eröffnen oder Kredit beantragen',
      'Leasing- oder Abonnementsvertrag abschliessen',
      'Bewerbung für eine Vertrauensstelle',
    ],
    refs: [
      { k: 'Credential-Format', v: 'SD-JWT VC' },
      { k: 'Auch genannt', v: '«Schweizweite Betreibungsregisterauskunft», so heisst das Dokument bei BRA.CH' },
      { k: 'Schema-Kennung', v: 'betreibungsregisterauskunft-r63ik · v2.2.0' },
      { k: 'Aussteller-Slug', v: 'brach' },
      { k: 'Bezugsstelle', v: 'BRA.CH, zentrale Plattform der Kantone' },
      { k: 'Beilage', v: 'Das amtliche PDF als FILE_DOWNLOAD-Attribut' },
      { k: 'Gültigkeit', v: 'Üblicherweise 90 Tage ab Ausstellung' },
    ],
    issuers: [
      { name: 'BRA.CH, für die kantonalen Betreibungsämter', state: 'live' },
    ],
    issuersNote: 'Die Ämter liefern die Auskunft, BRA.CH stellt den Nachweis aus.',
    issuerCount: '1 Plattform',
    verifiers: [
      { name: 'Immobilienverwaltungen', count: '9 registriert' },
      { name: 'Banken und Leasinggesellschaften', count: '6 registriert' },
      { name: 'Telekom-Anbieter', count: '3 registriert' },
    ],
    demand: '~120 000',
    governance: [
      { k: 'Rechtsgrundlage', v: 'Schuldbetreibungs- und Konkursgesetz (SchKG)' },
      { k: 'Vertrauensanker', v: 'swiyu Base & Trust Registry' },
      { k: 'Kuratierung', v: 'DVS Arbeitsgruppe iSVC. Ambitionsniveau 2' },
      { k: 'Gebühr', v: 'CHF 18.00 gemäss offiziellem Gebührentarif' },
    ],
    lifecycle: [
      { label: 'Bezug über BRA.CH etabliert', date: '2024', done: true },
      { label: 'Digitaler Nachweis in der Demo', date: '2026', done: true, current: true },
      { label: 'Produktive Ausstellung über BRA.CH', date: 'geplant', done: false },
    ],
    useCases: [
      { title: 'Betreibungsauskunft digital beziehen', meta: 'Sektor Finanzen · eigener Anwendungsfall', state: 'DEMO', tone: 'badge--live', to: '/use-cases/betreibungsauskunft' },
      { title: 'Wohnungsmiete digital abschliessen', meta: 'Sektor Wohnen · 4 Nachweise · 1 Lücke', state: 'ENTWURF', tone: 'badge--pilot', to: '/use-cases/wohnungsmiete' },
      { title: 'Auskunft in die Wallet holen', meta: 'Live-Demo im Katalog', state: 'LIVE', tone: 'badge--live', to: '/bra' },
    ],
    portal: {
      name: 'BRA.CH',
      url: 'https://www.bra.ch',
      note: 'Zentrale Bezugsstelle für Betreibungsregisterauszüge der Kantone',
    },
  },

  {
    id: 'strafregisterauszug',
    name: 'Strafregisterauszug',
    schema: 'ch.schema.strafregisterauszug.v1 (Arbeitsbezeichnung)',
    format: 'SD-JWT VC',
    status: 'live',
    statusLabel: 'Live',
    al: 'AL2',
    sector: 'Öffentliche Verwaltung',
    issuerShort: 'Bundesamt für Justiz',
    issuer: 'Bundesamt für Justiz (BJ). Strafregister VOSTRA',
    reuse: '3 Anwendungsfälle',
    summary: 'Der Privatauszug aus dem Strafregister, digital statt per Post.',
    plain:
      'Der Privatauszug aus dem Strafregister, ausgestellt vom Bundesamt für Justiz. Statt ihn zu bestellen und auf Papier einzureichen, haben Sie ihn in der Wallet und weisen ihn direkt vor, in vielen Fällen genügt die Angabe, dass keine Einträge bestehen.',
    description:
      'Privatauszug aus dem Strafregister-Informationssystem VOSTRA, ausgestellt durch das Bundesamt für Justiz. Ersetzt den postalisch bestellten Papierauszug. Über selektive Offenlegung kann allein das Prüfergebnis «keine Einträge» vorgewiesen werden, ohne Personendaten preiszugeben.',
    privacyNote:
      'Für die meisten Prüfungen genügt «keine Einträge» plus Stichdatum. Name und Geburtsdatum bleiben in der Wallet.',
    attributes: [
      { key: 'givenName', label: 'Vorname', type: 'string', art: 'StReG · Personendaten aus VOSTRA', required: true, sd: true },
      { key: 'familyName', label: 'Name', type: 'string', art: 'StReG · Personendaten aus VOSTRA', required: true, sd: true },
      { key: 'dateOfBirth', label: 'Geburtsdatum', type: 'date', art: 'StReG · Personendaten aus VOSTRA', required: true, sd: true },
      { key: 'extractType', label: 'Auszugsart (Privat- / Sonderprivatauszug)', type: 'enum', art: 'StReG · Privat- und Sonderprivatauszug', required: true, sd: true },
      { key: 'hasEntries', label: 'Einträge vorhanden', type: 'boolean', art: 'StReG · Inhalt des Auszugs', required: true, sd: true },
      { key: 'referenceDate', label: 'Stichdatum', type: 'date', art: 'StReG · Stichdatum des Auszugs', required: true, sd: true },
      { key: 'issuanceDate', label: 'Ausstellungsdatum', type: 'date', art: 'StReG · Ausstellung des Auszugs', required: true, sd: false },
    ],
    uses: [
      'Stellenantritt. Nachweis gegenüber Arbeitgebenden',
      'Sonderprivatauszug für Tätigkeiten mit Minderjährigen',
      'Bewilligungen und Konzessionen bei Behörden',
      'Mandate und Organfunktionen',
    ],
    refs: [
      { k: 'Credential-Format', v: 'SD-JWT VC' },
      { k: 'Schema-Quelle', v: 'I14Y. Interoperabilitätsplattform' },
      { k: 'Registerquelle', v: 'VOSTRA. Strafregister-Informationssystem' },
      { k: 'Rechtsgrundlage', v: 'Strafregistergesetz (StReG)' },
      { k: 'Gültigkeit', v: '3 Monate ab Stichdatum' },
      { k: 'Widerruf', v: 'Statusliste (swiyu Status Registry)' },
    ],
    issuers: [{ name: 'Bundesamt für Justiz (BJ)', state: 'live' }],
    issuersNote: 'Einziger Aussteller, der Bund führt das Strafregister zentral.',
    issuerCount: '1 registriert',
    verifiers: [
      { name: 'Arbeitgebende', count: '12 registriert' },
      { name: 'Kantonale Bewilligungsbehörden', count: '5 registriert' },
      { name: 'Vereine und Sportverbände', count: '4 registriert' },
    ],
    demand: '~210 000',
    governance: [
      { k: 'Rechtsgrundlage', v: 'Strafregistergesetz (StReG) · Verordnung über das Strafregister' },
      { k: 'Vertrauensanker', v: 'swiyu Base & Trust Registry. Bundesaussteller' },
      { k: 'Verifier-Aufsicht', v: 'Registrierungspflicht für Abfragezwecke (BJ, ab 2027)' },
      { k: 'Kuratierung', v: 'DVS Arbeitsgruppe iSVC' },
    ],
    lifecycle: [
      { label: 'Bedarf deklariert', date: '2024', done: true },
      { label: 'Schema publiziert', date: '02/2026', done: true },
      { label: 'Produktiv ausgestellt', date: '07/2026', done: true, current: true },
      { label: 'Sonderprivatauszug ergänzt', date: 'geplant', done: false },
    ],
    useCases: [
      { title: 'Stellenantritt digital belegen', meta: 'Sektor Wirtschaft · 2 Nachweise · vollständig', state: 'LIVE', tone: 'badge--live' },
      { title: 'Bewilligung bei der Gemeinde beantragen', meta: 'Sektor Öffentliche Verwaltung · 3 Nachweise · vollständig', state: 'LIVE', tone: 'badge--live' },
      { title: 'Vereinsamt mit Betreuungsaufgaben', meta: 'Sektor Bildung · 2 Nachweise · Entwurf', state: 'ENTWURF', tone: 'badge--pilot' },
    ],
  },
  /**
   * Aufgenommen als Diskussionsgegenstand, nicht als Empfehlung. Es geht um den
   * Ausweis, nicht um die elektronische Stimmabgabe. Fachlich besonders, weil
   * der Wert nicht in der Identität liegt, sondern in einer einmaligen
   * Berechtigung, und weil Unverkettbarkeit hier Bedingung ist und nicht
   * Komfort. eCH-0228 führt weit mehr Daten, als ein Nachweis tragen sollte.
   */
  {
    id: 'stimmrechtsausweis',
    name: 'Stimmrechtsausweis',
    schema: 'noch kein VCT · Semantik aus eCH-0228 und eCH-0045',
    format: 'SD-JWT VC (Diskussion)',
    status: 'open',
    statusLabel: 'Diskussion',
    al: 'AL2',
    sector: 'Öffentliche Verwaltung',
    issuerShort: 'Gemeinden',
    issuer: 'Die Gemeinde, die das Stimmregister führt',
    reuse: '1 Anwendungsfall',
    summary: 'Eine einmalige Berechtigung statt einer Identität. Der Fall, an dem Unverkettbarkeit zur Bedingung wird.',
    plain:
      'Der Stimmrechtsausweis belegt nur, dass Sie für einen bestimmten Urnengang stimmberechtigt sind. Wer ihn prüft, soll nicht erfahren, wer Sie sind, und soll zwei Vorgänge derselben Person nicht einander zuordnen können.',
    description:
      'Diskussionsgegenstand für einen digitalen Stimmrechtsausweis, ausgestellt durch die Gemeinde, die das Stimmregister führt. Die Semantik liegt in eCH-0228 für den Stimmrechtsausweis und in eCH-0045 für das Stimm- und Wahlregister. Der Eintrag zeigt den Unterschied zwischen einem Identitätsnachweis und einem Berechtigungsnachweis. Er betrifft den Ausweis und nicht die elektronische Stimmabgabe.',
    privacyNote:
      'eCH-0228 führt amtlichen Namen, Vornamen, Geschlecht, Geburtsdatum und Lieferadresse, weil eine Papierkarte zugestellt werden muss. Ein Nachweis braucht davon nichts. Offen bleibt die Unverkettbarkeit: swiyu setzt auf SD-JWT VC mit Hardware-Schlüsselbindung, BBS+ steht nicht auf der veröffentlichten Roadmap.',
    attributes: [
      { key: 'isEntitled', label: 'Stimmberechtigt', type: 'boolean', art: 'eCH-0045 · Stimm- und Wahlregister', required: true, sd: true },
      { key: 'ballotDate', label: 'Urnengang', type: 'date', art: 'eCH-0228 · Geschäft der Stimmkarte', required: true, sd: true },
      { key: 'level', label: 'Ebene (Bund, Kanton, Gemeinde)', type: 'enum', art: 'eCH-0155 · politische Rechte', required: true, sd: true },
      { key: 'municipality', label: 'Gemeinde', type: 'string', art: 'eCH-0045 · Gemeinde der Stimmberechtigung', required: true, sd: true },
      { key: 'votingDistrict', label: 'Stimm- und Wahlkreis', type: 'string', art: 'eCH-0228 · Stimmkreis, Pflichtangabe', required: true, sd: true },
      { key: 'cardSequenceNumber', label: 'Kartensequenznummer', type: 'string', art: 'eCH-0228 · Kartensequenznummer, Pflichtangabe', required: true, sd: true },
      { key: 'issuanceDate', label: 'Ausstellungsdatum', type: 'date', art: 'Technische Ergänzung', required: true, sd: false },
    ],
    uses: [
      'Stimmberechtigung an der Urne belegen',
      'Unterschrift für eine Initiative oder ein Referendum bescheinigen lassen',
      'Teilnahme an einer Gemeindeversammlung',
    ],
    refs: [
      { k: 'Credential-Format', v: 'SD-JWT VC (Diskussion)' },
      { k: 'Semantische Basis', v: 'eCH-0228 Schnittstellenstandard Stimmrechtsausweise' },
      { k: 'Registerquelle', v: 'eCH-0045 Datenstandard Stimm- und Wahlregister' },
      { k: 'Weitere Basis', v: 'eCH-0155 Datenstandard politische Rechte' },
      { k: 'Offene Kernfrage', v: 'Unverkettbarkeit. Zwei Vorgänge dürfen nicht verknüpfbar sein' },
      { k: 'Abgrenzung', v: 'Betrifft den Ausweis, nicht die elektronische Stimmabgabe' },
    ],
    issuers: [],
    issuersEmpty: 'Keine Gemeinde stellt digital aus.',
    issuerCount: 'keiner registriert',
    verifiers: [],
    verifiersEmpty: 'Keine Prüfstelle registriert.',
    gap: {
      type: 'issuer',
      text: 'Technische Voraussetzung fehlt: Unverkettbarkeit',
      callout: 'Selektive Offenlegung genügt hier nicht. Solange zwei Vorweisungen derselben Wallet einander zugeordnet werden können, ist der Nachweis für den Urnengang nicht geeignet:',
    },
    governance: [
      { k: 'Rechtsgrundlage', v: 'Bundesgesetz über die politischen Rechte · kantonales Recht' },
      { k: 'Semantik', v: 'eCH-Fachgruppe Politische Rechte · eCH-0228, eCH-0045, eCH-0155' },
      { k: 'Registerführung', v: 'Gemeinden, teils Kantone' },
      { k: 'Offen', v: 'Unverkettbarkeit, Zuständigkeit, Verhältnis zum Papierversand' },
    ],
    lifecycle: [
      { label: 'Semantik in eCH-0228 festgelegt', date: '2019', done: true },
      { label: 'Standard überarbeitet', date: '2025', done: true, current: true },
      { label: 'Technische Voraussetzung Unverkettbarkeit', date: 'offen', done: false },
      { label: 'Pilot in einer Gemeinde', date: 'offen', done: false },
    ],
  },

  {
    id: 'mitarbeitendenausweis',
    name: 'Mitarbeitendenausweis',
    schema: 'ch.schema.mitarbeitendenausweis.v1 (Arbeitsbezeichnung)',
    status: 'pilot',
    statusLabel: 'Pilot',
    al: 'AL3',
    sector: 'Wirtschaft',
    issuerShort: 'Arbeitgeber',
    issuer: 'Private Organisationen (selbst-ausgestellt)',
    reuse: '2 Anwendungsfälle',
    format: 'SD-JWT VC',
    summary: 'Firmenausweis in der Wallet, für Zutritt und Vergünstigungen.',
    plain:
      'Der Firmenausweis in der Wallet. Er weist aus, wer bei wem in welcher Funktion angestellt '
      + 'ist, und öffnet damit Türen, Kantinen und Partnerangebote. Die Arbeitgeberin stellt ihn '
      + 'selber aus, es braucht keine staatliche Stelle dafür.',
    description:
      'Selbst ausgestellter Nachweis einer privaten Organisation im Ambitionsniveau 3. Das Profil '
      + 'ist bewusst schlank gehalten. Ein Ausweis beantwortet an der Tür nur die Frage, ob jemand '
      + 'hier arbeitet, und wird laufend geführt statt auf Verlangen ausgestellt. Alles, was ein '
      + 'Dritter über das Arbeitsverhältnis wissen will, etwa Pensum, Dauer oder Aufgaben, gehört '
      + 'in die Anstellungsbestätigung und nicht in den Ausweis.',
    walletPreview: {
      holder: 'Martina Muster',
      foot: 'Muster AG · ausgestellt 18.09.2026',
    },
    attributes: [
      { key: 'given_name', label: 'Vorname(n)', type: 'string', art: 'Selbstdeklaration · Personaladministration', required: true, sd: true },
      { key: 'family_name', label: 'Nachname', type: 'string', art: 'Selbstdeklaration · Personaladministration', required: true, sd: true },
      { key: 'employer_name', label: 'Arbeitgeberin', type: 'string', art: 'Selbstdeklaration · Personaladministration', required: true, sd: true },
      { key: 'employee_number', label: 'Personalnummer', type: 'string', art: 'Selbstdeklaration · Personaladministration', required: true, sd: true },
      { key: 'job_title', label: 'Funktion', type: 'string', art: 'Selbstdeklaration · Personaladministration', required: true, sd: true },
      { key: 'issue_date', label: 'Ausstellungsdatum', type: 'date', art: 'Selbstdeklaration · Personaladministration', required: true, sd: true },
      { key: 'valid_until', label: 'Gültig bis', type: 'date', art: 'Selbstdeklaration · Personaladministration', required: true, sd: true },
      { key: 'photo', label: 'Porträtbild', type: 'image', art: 'Selbstdeklaration · Personaladministration', required: false, sd: true },
      { key: 'department', label: 'Abteilung oder Standort', type: 'string', art: 'Selbstdeklaration · Personaladministration', required: false, sd: true },
    ],
    privacyNote:
      'Am Eingang genügt die Bestätigung, dass die Person hier arbeitet und der Ausweis gültig ist. '
      + 'Funktion und Personalnummer bleiben dabei in der Wallet. Geburtsdatum, Pensum und Dauer der '
      + 'Anstellung stehen gar nicht erst im Ausweis.',
    uses: [
      'Zutritt zu Gebäuden und Räumen',
      'Bezahlen oder anmelden in der Kantine',
      'Partnerrabatte und Firmenangebote',
      'Anmeldung an internen Systemen',
    ],
    refs: [
      { k: 'Credential-Format', v: 'SD-JWT VC' },
      { k: 'Schema-Status', v: 'Entwurf im Prototyp, nicht publiziert' },
      { k: 'Ausstellung', v: 'selbst ausgestellt, ohne staatliche Stelle' },
      { k: 'Datenquelle', v: 'Personaladministration der Arbeitgeberin' },
      { k: 'Gültigkeit', v: 'befristet, Verlängerung bei laufender Anstellung' },
      { k: 'Widerruf', v: 'bei Austritt, über die Statusliste' },
      { k: 'Abgrenzung', v: 'Pensum, Dauer und Aufgaben stehen in der Anstellungsbestätigung' },
    ],
    issuers: [
      { name: 'Erste Firmen im Pilot', state: 'pilot' },
      { name: 'Weitere Arbeitgebende', state: 'open' },
    ],
    issuersNote: 'Jede Organisation kann ihren eigenen Ausweis ausstellen, ohne Abstimmung mit Dritten.',
    issuerCount: 'Pilot',
    verifiers: [
      { name: 'Zutrittssysteme', count: '2 registriert' },
      { name: 'Kantinen und Verpflegung', count: '0 registriert' },
      { name: 'Partnerangebote und Rabatte', count: '0 registriert' },
    ],
    demand: 'nicht erhoben',
    governance: [
      { k: 'Rechtsgrundlage', v: 'Keine. Privatrechtlicher Nachweis der Arbeitgeberin' },
      { k: 'Inhaltliche Normierung', v: 'Offen. Heute je Organisation eigen definiert' },
      { k: 'Vertrauensanker', v: 'Eintrag als Aussteller im Basis- und Vertrauensregister, kostenpflichtig' },
      { k: 'Widerruf', v: 'Pflicht der Ausstellerin beim Austritt' },
    ],
    lifecycle: [
      { label: 'Bedarf deklariert', date: '2025', done: true },
      { label: 'Erste Firmen stellen aus', date: '2026', done: true, current: true },
      { label: 'Prüfstellen gewinnen', date: 'offen', done: false },
      { label: 'Gemeinsames Schema', date: 'offen', done: false },
    ],
    useCases: [
      { title: 'Zutritt und Vergünstigungen im Betrieb', meta: 'Sektor Wirtschaft · Pilot', state: 'PILOT', tone: 'badge--pilot' },
      { title: 'Anmeldung an internen Systemen', meta: 'Sektor Wirtschaft · Pilot', state: 'PILOT', tone: 'badge--pilot' },
    ],
  },
  /**
   * Die Felder stammen aus den ASTRA-Weisungen zum Führerausweis im
   * Kreditkartenformat, die Feldnummern sind dort festgelegt. Politisch in
   * Bewegung: der Nationalrat hat eine Motion angenommen, wonach der physische
   * Ausweis nicht mehr mitgeführt werden muss, der Ständerat hat noch nicht
   * entschieden.
   */
  {
    id: 'fuehrerausweis',
    name: 'Führerausweis',
    schema: 'ch.schema.fuehrerausweis.v1 (Arbeitsbezeichnung)',
    format: 'SD-JWT VC (geplant)',
    status: 'planned',
    statusLabel: 'Geplant 2027',
    al: 'AL2',
    sector: 'Mobilität',
    issuerShort: 'ASTRA',
    issuer: 'ASTRA · kantonale Strassenverkehrsämter',
    reuse: '3 Anwendungsfälle',
    summary: 'Die Fahrberechtigung digital, geplant für 2027.',
    plain:
      'Der Führerausweis in der Wallet. Bei der Übergabe eines Mietwagens weisen Sie vor, dass Sie die passende Kategorie haben und dass der Ausweis gültig ist. Wohnadresse und Geburtsdatum bleiben in der Wallet.',
    description:
      'Digitale Fahrberechtigung, ausgestellt durch die kantonalen Strassenverkehrsämter unter der Aufsicht des ASTRA. Die Angaben entsprechen den Feldern des Führerausweises im Kreditkartenformat. Beide Räte haben im Juni 2026 eine Motion ohne Gegenstimme angenommen: Digitale Führer- und Fahrzeugausweise sollen als gleichwertige Nachweise gelten, und der physische Ausweis muss nicht mehr mitgeführt werden. Die angekündigte Einführung im Herbst 2026 ist verstrichen, laut ASTRA stehen Abläufe und Zeitpunkt noch nicht fest. Gelten soll der digitale Ausweis nur in der Schweiz und in Liechtenstein. Vorbild ist der elektronische Lernfahrausweis.',
    privacyNote:
      'Der bekannteste Fall für selektive Offenlegung. Eine Mietwagenstation braucht Kategorie und Gültigkeit, nicht Heimatort und Geburtsdatum. Bei einer Polizeikontrolle ist der Umfang ein anderer.',
    attributes: [
      { key: 'familyName', label: 'Name', type: 'string', art: 'VZV · Feld 1 des Führerausweises', required: true, sd: true },
      { key: 'givenName', label: 'Vorname(n)', type: 'string', art: 'VZV · Feld 2 des Führerausweises', required: true, sd: true },
      { key: 'dateOfBirth', label: 'Geburtsdatum', type: 'date', art: 'VZV · Feld 3 des Führerausweises', required: true, sd: true },
      { key: 'homeTown', label: 'Heimatort oder Staatsangehörigkeit', type: 'string', art: 'VZV · Feld 3 des Führerausweises', required: false, sd: true },
      { key: 'issuanceDate', label: 'Ausstellungsdatum', type: 'date', art: 'VZV · Feld 4a des Führerausweises', required: true, sd: true },
      { key: 'expiryDate', label: 'Ablaufdatum', type: 'date', art: 'VZV · Feld 4b, Strich bei unbefristeter Gültigkeit', required: false, sd: true },
      { key: 'issuingCanton', label: 'Ausstellender Kanton', type: 'string', art: 'VZV Art. 84 · Feld 4c, Kantonskürzel mit Zusatz CH', required: true, sd: true },
      { key: 'licenceNumber', label: 'Führerausweisnummer', type: 'string', art: 'VZV · Feld 5 des Führerausweises', required: true, sd: true },
      { key: 'categories', label: 'Kategorien', type: 'array', art: 'VZV · Feld 9 des Führerausweises', required: true, sd: true },
      { key: 'categoryDates', label: 'Daten je Kategorie', type: 'object', art: 'VZV · Felder 10 und 11 des Führerausweises', required: false, sd: true },
      { key: 'restrictions', label: 'Auflagen und Codes', type: 'array', art: 'VZV Anhang 4 · Feld 12, Codes und Auflagen', required: false, sd: true },
    ],
    uses: [
      'Mietwagen oder Carsharing übernehmen',
      'Polizeikontrolle ohne Papierausweis',
      'Fahrzeug leasen oder immatrikulieren',
      'Anstellung mit Fahrtätigkeit belegen',
    ],
    refs: [
      { k: 'Credential-Format', v: 'SD-JWT VC (geplant)' },
      { k: 'Rechtsgrundlage', v: 'Strassenverkehrsgesetz (SVG) · Verkehrszulassungsverordnung (VZV)' },
      { k: 'Felder', v: 'ASTRA-Weisungen zum Führerausweis im Kreditkartenformat' },
      { k: 'Internationale Basis', v: 'Wiener Übereinkommen Art. 41 und Anhang 6 · EU-Führerscheinrichtlinie Anhang 1' },
      { k: 'Politischer Stand', v: 'Motion der KVF-N von beiden Räten angenommen, 06/2026' },
      { k: 'Geltung', v: 'Geplant nur für die Schweiz und Liechtenstein' },
      { k: 'Schema-Quelle', v: 'Offen. Noch kein VCT auf I14Y' },
    ],
    issuers: [],
    issuersEmpty: 'Noch kein Strassenverkehrsamt stellt digital aus.',
    issuerCount: 'keiner registriert',
    verifiers: [],
    verifiersEmpty: 'Noch keine Prüfstelle registriert.',
    gap: {
      type: 'issuer',
      text: 'Aussteller fehlen: die Strassenverkehrsämter',
      callout: 'Das Parlament hat entschieden, die Umsetzung fehlt noch. Bis der Bundesrat die Rechtsgrundlage anpasst, bleibt der physische Ausweis Pflicht, und ein digitaler Nachweis wäre nur eine Ergänzung:',
    },
    governance: [
      { k: 'Rechtsgrundlage', v: 'SVG · VZV · ASTRA-Weisungen' },
      { k: 'Aufsicht', v: 'ASTRA. Bundesamt für Strassen' },
      { k: 'Ausstellung', v: 'Kantonale Strassenverkehrsämter' },
      { k: 'Offen', v: 'Rechtsanpassung durch den Bundesrat, Schema, Prüfumfang bei der Polizeikontrolle, Anerkennung im Ausland' },
    ],
    lifecycle: [
      { label: 'Motion von beiden Räten angenommen', date: '06/2026', done: true, current: true },
      { label: 'Rechtsanpassung durch den Bundesrat', date: 'offen', done: false },
      { label: 'Ausstellung durch die Kantone', date: 'offen, laut Medienberichten kaum vor Mitte 2027', done: false },
    ],
  },
  {
    id: 'elfa',
    name: 'eLFA. Elektronischer Lernfahrausweis',
    schema: 'Kennung nicht öffentlich · kein Eintrag in I14Y',
    format: 'Verifiable Credential in der swiyu Wallet',
    status: 'pilot',
    statusLabel: 'Pilot des ASTRA, landesweit',
    al: 'AL2',
    alNote: 'Ein staatlicher Nachweis. Den Inhalt legen heute die Weisungen des ASTRA zum Pilot fest, ein Schema auf I14Y besteht noch nicht.',
    sector: 'Mobilität',
    issuerShort: 'Strassenverkehrsämter',
    issuer: 'Kantonale Strassenverkehrsämter · Pilotprojekt des ASTRA mit der asa',
    reuse: '3 Anwendungsfälle',
    summary: 'Der Lernfahrausweis in der Wallet, heute schon im Einsatz.',
    plain:
      'Nach bestandener Theorieprüfung erhalten Lernende neben dem Papierausweis einen QR-Code und laden damit den '
      + 'eLFA in die swiyu Wallet. Auf der Lernfahrt genügt das Smartphone. Bei einer Kontrolle zeigt man einen '
      + 'QR-Code, Fahrschulen und Dritte prüfen mit der App LicenceCheck. Der eLFA ist der erste staatliche '
      + 'Nachweis, der auf der Vertrauensinfrastruktur der e-ID im Alltag läuft.',
    description:
      'Pilotprojekt des Bundes, erarbeitet vom ASTRA, dem BJ, dem BIT, der Vereinigung der Strassenverkehrsämter '
      + '(asa) und den Kantonen. Grundlage sind die Weisungen des ASTRA vom 30.08.2024 gestützt auf Art. 150 VZV. '
      + 'Start im April 2024 in Appenzell Ausserrhoden, seit September 2024 für alle Kategorien. Im September 2025 '
      + 'kamen Neuenburg, Bern, Tessin und Wallis dazu, die landesweite Einführung war bis Ende 2025 angekündigt. '
      + 'Der eLFA gilt in der Schweiz und in Liechtenstein und enthält mindestens dieselben Angaben wie der '
      + 'Papierausweis. Das ASTRA evaluiert den Pilot bis Ende März 2027 und entscheidet dann über die '
      + 'Überführung ins ordentliche Recht.',
    walletPreview: {
      holder: 'Martina Muster',
      foot: 'Strassenverkehrsamt · Kategorie B',
    },
    privacyNote:
      'LicenceCheck kennt zwei Stufen. Die Minimalprüfung zeigt Foto, Ablaufdatum, Kategorie und Zusatzangaben, '
      + 'die Maximalprüfung alle Daten. Die Inhaberin gibt jede Anfrage in der Wallet frei. Ist der Ausweis '
      + 'ungültig, erhält die Prüfstelle nur diesen Status. Zusatzangaben und Auflagen können Gesundheitsdaten '
      + 'enthalten und gehören deshalb nicht in eine Standardabfrage. Die Attributnamen sind Arbeitsbezeichnungen, '
      + 'die technischen Namen sind nicht publiziert.',
    attributes: [
      { key: 'familyName', label: 'Name', type: 'string', art: 'Weisungen eLFA · wie Papierausweis', required: true, sd: true },
      { key: 'givenName', label: 'Vorname', type: 'string', art: 'Weisungen eLFA · wie Papierausweis', required: true, sd: true },
      { key: 'portrait', label: 'Foto', type: 'image', art: 'Weisungen eLFA · wie Papierausweis', required: true, sd: true },
      { key: 'signature', label: 'Unterschrift', type: 'image', art: 'Weisungen eLFA · wie Papierausweis', required: true, sd: true },
      { key: 'dateOfBirth', label: 'Geburtsdatum', type: 'date', art: 'Weisungen eLFA · wie Papierausweis', required: true, sd: true },
      { key: 'homeTown', label: 'Heimatort', type: 'string', art: 'Weisungen eLFA · wie Papierausweis', required: true, sd: true },
      { key: 'issuanceDate', label: 'Ausstelldatum', type: 'date', art: 'Weisungen eLFA · wie Papierausweis', required: true, sd: true },
      { key: 'expiryDate', label: 'Ablaufdatum', type: 'date', art: 'Weisungen eLFA · bei A und A1 16 Monate', required: true, sd: true },
      { key: 'issuingAuthority', label: 'Ausstellende Behörde', type: 'string', art: 'Weisungen eLFA · wie Papierausweis', required: true, sd: true },
      { key: 'permitNumber', label: 'Nummer des Lernfahrausweises', type: 'string', art: 'Weisungen eLFA · wie Papierausweis', required: true, sd: true },
      { key: 'registerNumber', label: 'Register-Nummer', type: 'string', art: 'Weisungen eLFA · technisch bedingte Ergänzung', required: true, sd: true },
      { key: 'faberPin', label: 'FABER-PIN', type: 'string', art: 'Weisungen eLFA · wie Papierausweis', required: true, sd: true },
      { key: 'category', label: 'Kategorie', type: 'enum', art: 'Weisungen eLFA · VZV Art. 3', required: true, sd: true },
      { key: 'categoryDetails', label: 'Zusatzangaben zur Kategorie', type: 'string', art: 'Weisungen eLFA · wie Papierausweis', required: false, sd: true },
      { key: 'additionalA', label: 'Zusatzangaben A', type: 'string', art: 'Weisungen eLFA · in LicenceCheck als Einschränkungen', required: false, sd: true },
      { key: 'additionalB', label: 'Zusatzangaben B', type: 'string', art: 'Weisungen eLFA · in LicenceCheck als Auflagen', required: false, sd: true },
    ],
    uses: [
      'Lernfahrt ohne Papierausweis',
      'Polizeikontrolle per QR-Code',
      'Fahrschule prüft Kategorie und Gültigkeit',
      'Carsharing für Lernende, als Vorschlag im DIDAS-Fallregister',
    ],
    refs: [
      { k: 'Rechtsgrundlage', v: 'Art. 150 Abs. 2 Bst. a und Abs. 6 VZV' },
      { k: 'Weisungen', v: 'ASTRA, Pilotprojekt elektronische Lernfahrausweise, 30.08.2024, in Kraft seit 01.09.2024' },
      { k: 'Wallet', v: 'swiyu Wallet. Im ersten Pilot die pilotWallet des BIT' },
      { k: 'Prüf-App', v: 'LicenceCheck, betrieben vom ASTRA, entwickelt vom BIT' },
      { k: 'Geltung', v: 'Schweiz und Liechtenstein, nicht für Fahrten ins Ausland' },
      { k: 'Polizeikontrolle', v: 'QR-Code aus der Wallet, Abgleich mit IVZ-Personen' },
      { k: 'Verbreitung', v: 'Über 230 000 ausgestellt, laut Medienberichten vom November 2026' },
      { k: 'Schema-Quelle', v: 'Kein Eintrag in I14Y. Attributnamen nicht publiziert' },
    ],
    extraLinks: [
      { label: 'ASTRA. Weisungen Pilotprojekt eLFA', url: 'https://www.astra.admin.ch/dam/astra/de/dokumente/dokumente-strassenverkehr/weisungen/weisungen-pilotprojekt-elektronische-lernfahrausweise.pdf.download.pdf/Weisungen_Pilotprojekt_elektronische_Lernfahrausweise.pdf' },
      { label: 'ASTRA. eLFA bald in der ganzen Schweiz, 08.09.2025', url: 'https://www.astra.admin.ch/de/newnsb/ZpQNQL7bO8_jD7W4sMxjd' },
      { label: 'Bund. Pilotprojekte zur e-ID', url: 'https://www.eid.admin.ch/de/pilotprojekte' },
      { label: 'LicenceCheck. Datenschutz und Prüfstufen', url: 'https://www.eid.admin.ch/de/lcheck-privacyandterms' },
      { label: 'DIDAS. Fall Carsharing für Lernende', url: 'https://github.com/DIDAS-swiss/use-case-repository/issues/76' },
    ],
    issuers: [
      { name: 'Kantonale Strassenverkehrsämter', state: 'live' },
      { name: 'Appenzell Ausserrhoden, erster Kanton seit 04/2024', state: 'live' },
    ],
    issuerCount: 'alle Kantone',
    verifiers: [
      { name: 'Polizei', count: 'QR-Code, Abgleich IVZ' },
      { name: 'Fahrschulen und Dritte', count: 'App LicenceCheck' },
    ],
    demand: 'nicht erhoben',
    governance: [
      { k: 'Rechtsgrundlage', v: 'VZV Art. 150 · Weisungen des ASTRA' },
      { k: 'Federführung', v: 'ASTRA. Bundesamt für Strassen' },
      { k: 'Ausstellung', v: 'Kantonale Strassenverkehrsämter' },
      { k: 'Infrastruktur', v: 'swiyu, Betrieb BIT' },
      { k: 'Offen', v: 'Überführung ins ordentliche Recht, publiziertes Schema, Prüfung durch Private' },
    ],
    lifecycle: [
      { label: 'Start in Appenzell Ausserrhoden, Kategorie B', date: '04/2024', done: true },
      { label: 'Alle Kategorien', date: '09/2024', done: true },
      { label: 'Neuenburg, Bern, Tessin, Wallis', date: '09/2025', done: true },
      { label: 'Landesweite Ausstellung', date: 'angekündigt Ende 2025', done: true, current: true },
      { label: 'Evaluation, Entscheid ordentliches Recht', date: 'bis 03/2027', done: false },
    ],
  },
  {
    id: 'mdl',
    name: 'Mobile Driving Licence (mDL)',
    schema: 'ISO/IEC 18013-5 · doctype org.iso.18013.5.1.mDL',
    format: 'ISO mdoc (CBOR)',
    status: 'open',
    statusLabel: 'Internationaler Standard, kein Schweizer Aussteller',
    al: 'AL2',
    alNote: 'Ein staatlicher Nachweis, dessen Inhalt nicht die AGr iSVC festlegt, sondern der internationale Standard ISO/IEC 18013-5. Offen ist, ob die Schweiz ihn übernimmt.',
    sector: 'Mobilität',
    issuerShort: 'Fahrerlaubnisbehörden',
    issuer: 'Die Fahrerlaubnisbehörde des ausstellenden Staates',
    reuse: '3 Anwendungsfälle',
    summary: 'Der internationale Standard für den Führerausweis im Smartphone.',
    plain:
      'Der Führerausweis, wie ihn ISO weltweit festlegt. US-Bundesstaaten stellen ihn bereits aus, in der EU wird er '
      + 'mit der neuen Führerscheinrichtlinie zum Standard. Der Schweizer eLFA und der geplante digitale '
      + 'Führerausweis gelten dagegen nur in der Schweiz und in Liechtenstein. Wer im Ausland mit dem Smartphone '
      + 'fahren will, braucht einen Nachweis in diesem Format.',
    description:
      'ISO/IEC 18013-5:2021 legt Datenmodell, Kodierung und Vorweisen vor Ort fest, ISO/IEC TS 18013-7:2025 das '
      + 'Vorweisen online. Die Daten stehen im Namespace org.iso.18013.5.1 und sind als mdoc in CBOR kodiert, jedes '
      + 'Element einzeln signiert und damit einzeln vorweisbar. Die EU-Führerscheinrichtlinie (EU) 2025/2205 vom '
      + '22.10.2025 verlangt mobile Führerscheine in der EUDI Wallet. Sie gilt ab dem 26.11.2029, zum '
      + 'Standardformat wird der mobile Führerschein laut Kommission voraussichtlich Ende 2030. Ob die Schweiz ihren '
      + 'digitalen Führerausweis zusätzlich in diesem Format ausgibt, ist offen.',
    walletPreview: {
      holder: 'Martina Muster',
      foot: 'ISO/IEC 18013-5 · org.iso.18013.5.1.mDL',
    },
    privacyNote:
      'Pflicht heisst hier, was ISO/IEC 18013-5 als Pflichtelement festlegt. Alle Elemente sind einzeln '
      + 'vorweisbar. Altersangaben wie age_over_18 sind im Standard vorgesehen, damit eine Prüfstelle das '
      + 'Geburtsdatum nicht sehen muss. Die Auswahl der optionalen Elemente ist hier auf die verbreitetsten beschränkt.',
    attributes: [
      { key: 'family_name', label: 'Nachname', type: 'string', art: 'ISO/IEC 18013-5 · Pflichtelement', required: true, sd: true },
      { key: 'given_name', label: 'Vorname(n)', type: 'string', art: 'ISO/IEC 18013-5 · Pflichtelement', required: true, sd: true },
      { key: 'birth_date', label: 'Geburtsdatum', type: 'date', art: 'ISO/IEC 18013-5 · Pflichtelement', required: true, sd: true },
      { key: 'issue_date', label: 'Ausstellungsdatum', type: 'date', art: 'ISO/IEC 18013-5 · Pflichtelement', required: true, sd: true },
      { key: 'expiry_date', label: 'Ablaufdatum', type: 'date', art: 'ISO/IEC 18013-5 · Pflichtelement', required: true, sd: true },
      { key: 'issuing_country', label: 'Ausstellender Staat', type: 'enum', art: 'ISO/IEC 18013-5 · Pflichtelement, ISO 3166-1 alpha-2', required: true, sd: true },
      { key: 'issuing_authority', label: 'Ausstellende Behörde', type: 'string', art: 'ISO/IEC 18013-5 · Pflichtelement', required: true, sd: true },
      { key: 'document_number', label: 'Ausweisnummer', type: 'string', art: 'ISO/IEC 18013-5 · Pflichtelement', required: true, sd: true },
      { key: 'portrait', label: 'Gesichtsbild', type: 'image', art: 'ISO/IEC 18013-5 · Pflichtelement', required: true, sd: true },
      { key: 'driving_privileges', label: 'Fahrberechtigungen', type: 'array', art: 'ISO/IEC 18013-5 · Pflichtelement, Kategorien mit Daten und Codes', required: true, sd: true },
      { key: 'un_distinguishing_sign', label: 'Unterscheidungszeichen', type: 'string', art: 'ISO/IEC 18013-5 · Pflichtelement, Kennzeichen nach UNO-Übereinkommen', required: true, sd: true },
      { key: 'sex', label: 'Geschlecht', type: 'enum', art: 'ISO/IEC 18013-5 · optional, ISO/IEC 5218', required: false, sd: true },
      { key: 'birth_place', label: 'Geburtsort', type: 'string', art: 'ISO/IEC 18013-5 · optional', required: false, sd: true },
      { key: 'nationality', label: 'Staatsangehörigkeit', type: 'enum', art: 'ISO/IEC 18013-5 · optional', required: false, sd: true },
      { key: 'resident_address', label: 'Wohnadresse', type: 'string', art: 'ISO/IEC 18013-5 · optional', required: false, sd: true },
      { key: 'issuing_jurisdiction', label: 'Ausstellendes Gebiet', type: 'string', art: 'ISO/IEC 18013-5 · optional, ISO 3166-2', required: false, sd: true },
      { key: 'administrative_number', label: 'Verwaltungsnummer', type: 'string', art: 'ISO/IEC 18013-5 · optional', required: false, sd: true },
      { key: 'age_over_18', label: 'Älter als 18 Jahre', type: 'boolean', art: 'ISO/IEC 18013-5 · optional, Muster age_over_NN', required: false, sd: true },
      { key: 'age_birth_year', label: 'Geburtsjahr', type: 'number', art: 'ISO/IEC 18013-5 · optional', required: false, sd: true },
      { key: 'signature_usual_mark', label: 'Unterschrift', type: 'image', art: 'ISO/IEC 18013-5 · optional', required: false, sd: true },
    ],
    uses: [
      'Mietwagen im Ausland übernehmen',
      'Verkehrskontrolle ausserhalb der Schweiz',
      'Alter belegen ohne Geburtsdatum',
      'Anschluss des Schweizer Führerausweises an die EUDI Wallet',
    ],
    refs: [
      { k: 'Standard', v: 'ISO/IEC 18013-5:2021, Mobile driving licence (mDL) application' },
      { k: 'Online-Vorweisen', v: 'ISO/IEC TS 18013-7:2025, mDL add-on functions' },
      { k: 'Datenmodell', v: 'Namespace org.iso.18013.5.1 · doctype org.iso.18013.5.1.mDL' },
      { k: 'Format', v: 'mdoc, CBOR-kodiert, jedes Element einzeln signiert' },
      { k: 'EU', v: 'Richtlinie (EU) 2025/2205 vom 22.10.2025, anwendbar ab 26.11.2029' },
      { k: 'EUDI Wallet', v: 'Mobile Führerscheine werden in der EUDI Wallet ausgestellt' },
      { k: 'Schweiz', v: 'Kein Aussteller. eLFA und digitaler Führerausweis gelten nur in CH und FL' },
    ],
    extraLinks: [
      { label: 'ISO/IEC 18013-5:2021', url: 'https://www.iso.org/standard/69084.html' },
      { label: 'ISO/IEC TS 18013-7:2025', url: 'https://www.iso.org/standard/91154.html' },
      { label: 'EU-Kommission. Umsetzungsstrategie zu den Richtlinien 2025/2205 und 2025/2206', url: 'https://transport.ec.europa.eu/document/download/1b275ec6-5f1c-4a8f-9c52-7bd3cd03ae0b_en?filename=Implementation_strategy_of_Directives_2025-2205_and_2025-2206.pdf' },
      { label: 'EUDI Wallet. Handbuch zum mDL', url: 'https://ec.europa.eu/digital-building-blocks/sites/spaces/EUDIGITALIDENTITYWALLET/pages/929202846/The+Mobile+Driving+License+manual' },
    ],
    issuers: [],
    issuersEmpty: 'In der Schweiz stellt niemand einen mDL aus. Ausgestellt wird er in mehreren US-Bundesstaaten, in der EU folgt er mit der Führerscheinrichtlinie.',
    issuerCount: 'keiner in der Schweiz',
    verifiers: [],
    verifiersEmpty: 'Keine Prüfstelle in der Schweiz registriert.',
    gap: {
      type: 'issuer',
      text: 'Kein Schweizer Aussteller im internationalen Format',
      callout: 'Der Schweizer digitale Führerausweis gilt nur in der Schweiz und in Liechtenstein. Für die Anerkennung im Ausland fehlt ein Aussteller in diesem Format:',
    },
    governance: [
      { k: 'Standard', v: 'ISO/IEC JTC 1/SC 17' },
      { k: 'EU', v: 'Richtlinie (EU) 2025/2205, Durchführungsrechtsakt zum mobilen Führerschein angekündigt' },
      { k: 'Schweiz', v: 'Zuständig wäre das ASTRA. Kein Entscheid zum Format' },
      { k: 'Offen', v: 'Gegenseitige Anerkennung mit der EU, Format des Schweizer Ausweises, Prüfung in swiyu' },
    ],
    lifecycle: [
      { label: 'ISO/IEC 18013-5 publiziert', date: '09/2021', done: true },
      { label: 'ISO/IEC TS 18013-7 publiziert', date: '2025', done: true },
      { label: 'EU-Führerscheinrichtlinie in Kraft', date: '11/2025', done: true, current: true },
      { label: 'Anwendung der Richtlinie in der EU', date: '11/2029', done: false },
      { label: 'Mobiler Führerschein als Standardformat der EU', date: 'voraussichtlich Ende 2030', done: false },
    ],
  },
  {
    id: 'fahrzeugausweis',
    name: 'Fahrzeugausweis',
    schema: 'ch.schema.fahrzeugausweis.v1 (Arbeitsbezeichnung)',
    status: 'open',
    statusLabel: 'Offene Anfrage',
    al: 'AL2',
    sector: 'Mobilität',
    issuerShort: 'kein Aussteller deklariert',
    issuer: 'Kein Aussteller deklariert',
    reuse: '2 Anwendungsfälle blockiert',
    summary: 'Halterschaft und Zulassung, bisher stellt sie niemand digital aus.',
  },
  {
    id: 'anstellungsbestaetigung',
    name: 'Anstellungsbestätigung',
    schema: 'ch.schema.anstellungsbestaetigung.v1 (Arbeitsbezeichnung)',
    status: 'open',
    statusLabel: 'Bedarf gemeldet',
    al: 'AL3',
    sector: 'Wirtschaft',
    issuerShort: 'Arbeitgebende',
    issuer: 'Kein Aussteller deklariert · Arbeitgebende über die Lohnbuchhaltung',
    reuse: '3 Anwendungsfälle blockiert',
    format: 'SD-JWT VC',
    summary: 'Anstellung, Pensum und Eintrittsdatum, bestätigt von der Arbeitgeberin.',
    plain:
      'Ein kurzes, sachliches Dokument, mit dem die Arbeitgeberin ein bestehendes oder vergangenes '
      + 'Arbeitsverhältnis bestätigt. Anders als das Arbeitszeugnis bewertet es weder Leistung noch '
      + 'Verhalten, es hält nur Funktion und Dauer fest. Der Anspruch darauf steht in Artikel 330a '
      + 'des Obligationenrechts, und zwar jederzeit, also auch während der laufenden Anstellung als '
      + 'Zwischenbestätigung.',
    description:
      'Auch Beschäftigungsbestätigung genannt. Rechtsgrundlage ist Art. 330a OR, der den Anspruch '
      + 'auf eine Bestätigung über Art und Dauer des Arbeitsverhältnisses gibt, ohne Bewertung. Die '
      + 'Primärquelle ist die Lohnbuchhaltung der Arbeitgeberin. Dort liegen die Angaben ohnehin, '
      + 'und über den swissdec Lohnstandard ELM sind sie bereits standardisiert und zertifiziert. '
      + 'Der tragfähige Weg führt deshalb über die Anbieter von Lohnbuchhaltungen wie Abacus und '
      + 'Bexio. Ein Issuer in diesen Produkten erreicht auf einen Schlag sehr viele Arbeitgeber, '
      + 'dieselbe Mechanik wie bei den Bildungsanbietern im Bildungsnachweis.',
    walletPreview: {
      holder: 'Martina Muster',
      foot: 'Muster AG · ausgestellt 18.09.2026',
    },
    attributes: [
      { key: 'given_name', label: 'Vorname(n)', type: 'string', art: 'Lohnstandard-CH · Personendaten', required: true, sd: true },
      { key: 'family_name', label: 'Nachname', type: 'string', art: 'Lohnstandard-CH · Personendaten', required: true, sd: true },
      { key: 'birthdate', label: 'Geburtsdatum', type: 'date', art: 'Lohnstandard-CH · Personendaten', required: true, sd: true },
      { key: 'employer_name', label: 'Arbeitgeberin', type: 'string', art: 'Lohnstandard-CH · Arbeitgeberin', required: true, sd: true },
      { key: 'employer_address', label: 'Adresse der Arbeitgeberin', type: 'string', art: 'Lohnstandard-CH · Arbeitgeberin', required: true, sd: true },
      { key: 'job_title', label: 'Funktion', type: 'string', art: 'Art. 330a OR · Art des Arbeitsverhältnisses', required: true, sd: true },
      { key: 'workload_percent', label: 'Pensum in Prozent', type: 'number', art: 'Lohnstandard-CH · Beschäftigungsgrad', required: true, sd: true },
      { key: 'employment_start', label: 'Eintrittsdatum', type: 'date', art: 'Art. 330a OR · Dauer des Arbeitsverhältnisses', required: true, sd: true },
      { key: 'employment_end', label: 'Austrittsdatum', type: 'date', art: 'Art. 330a OR · Dauer des Arbeitsverhältnisses', required: false, sd: true },
      { key: 'place_of_issue', label: 'Ausstellungsort', type: 'string', art: 'Entwurf im Prototyp, nicht publiziert', required: true, sd: true },
      { key: 'issue_date', label: 'Ausstellungsdatum', type: 'date', art: 'Entwurf im Prototyp, nicht publiziert', required: true, sd: true },
      { key: 'signatory', label: 'Unterzeichnende Stelle', type: 'string', art: 'Entwurf im Prototyp · ersetzt die Unterschrift', required: true, sd: true },
      { key: 'duties', label: 'Aufgabenbeschrieb', type: 'string', art: 'Art. 330a OR · Art des Arbeitsverhältnisses', required: false, sd: true },
      { key: 'purpose', label: 'Grund der Ausstellung', type: 'string', art: 'Entwurf im Prototyp, nicht publiziert', required: false, sd: true },
    ],
    privacyNote:
      'Für eine Wohnungsbewerbung genügen Funktion, Pensum und Eintrittsdatum. Geburtsdatum, '
      + 'Adresse der Arbeitgeberin und Aufgabenbeschrieb bleiben in der Wallet. Pflicht meint hier, '
      + 'was im Nachweis stehen muss, nicht was bei jeder Abfrage offengelegt wird.',
    uses: [
      'Wohnungssuche. Nachweis über ein geregeltes Einkommen für die Verwaltung',
      'Visumsantrag und Aufenthaltsbewilligung',
      'Anmeldung und Abklärungen beim RAV',
      'Kreditantrag und Hypothek. Nachweis gegenüber der Bank',
      'Zwischenbestätigung während der laufenden Anstellung',
    ],
    refs: [
      { k: 'Credential-Format', v: 'SD-JWT VC' },
      { k: 'Schema-Status', v: 'Entwurf im Prototyp, nicht publiziert' },
      { k: 'Rechtsgrundlage', v: 'Art. 330a OR' },
      { k: 'Datenquelle', v: 'Lohnbuchhaltung · Lohnstandard-CH (ELM)' },
      { k: 'Varianten', v: 'laufende Anstellung, beendete Anstellung' },
      { k: 'Abgrenzung', v: 'kein Arbeitszeugnis, keine Bewertung' },
    ],
    issuers: [
      { name: 'Arbeitgebende mit Lohnbuchhaltung Abacus', state: 'open' },
      { name: 'Arbeitgebende mit Lohnbuchhaltung Bexio', state: 'open' },
      { name: 'Weitere swissdec-zertifizierte Anbieter', state: 'open' },
    ],
    issuersNote:
      'Noch stellt niemand aus. Die Angaben liegen in der Lohnbuchhaltung, der Weg dorthin führt '
      + 'über deren Anbieter.',
    issuerCount: 'keine registriert',
    verifiers: [],
    verifiersEmpty:
      'Noch keine Verifier registriert. Bedarf gemeldet von Immobilienverwaltungen, Banken und '
      + 'Behörden.',
    demand: 'nicht erhoben',
    governance: [
      { k: 'Rechtsgrundlage', v: 'Art. 330a OR. Anspruch auf eine Bestätigung über Art und Dauer des Arbeitsverhältnisses' },
      { k: 'Unterschrift', v: 'Die Signatur der Ausstellerin tritt an die Stelle der handschriftlichen Unterschrift' },
      { k: 'Inhaltliche Normierung', v: 'Offen. Kandidat für die Prioritätsliste der AG iSVC' },
      { k: 'Vertrauensanker', v: 'Eintrag als Aussteller im Basis- und Vertrauensregister, kostenpflichtig' },
    ],
    lifecycle: [
      { label: 'Bedarf deklariert', date: '2026', done: true, current: true },
      { label: 'Auf der Prioritätsliste der DVS', date: 'offen', done: false },
      { label: 'Multistakeholder-Gruppe', date: 'offen', done: false },
      { label: 'Dataset in I14Y', date: 'offen', done: false },
      { label: 'Pilot und Vernehmlassung', date: 'offen', done: false },
      { label: 'Standard', date: 'offen', done: false },
    ],
    useCases: [
      { title: 'Wohnungsmiete digital abschliessen', meta: 'Sektor Wohnen · 5 Nachweise · 2 Lücken', state: 'ENTWURF', tone: 'badge--pilot', to: '/use-cases/wohnungsmiete' },
      { title: 'Kreditantrag und Hypothek', meta: 'Sektor Finanzen · Bedarf gemeldet', state: 'BLOCKIERT', tone: 'badge--open' },
      { title: 'Aufenthaltsbewilligung und Visum', meta: 'Sektor Öffentliche Verwaltung · Bedarf gemeldet', state: 'BLOCKIERT', tone: 'badge--open' },
    ],
  },
  {
    id: 'einkommensbestaetigung',
    name: 'Einkommens- und Kontobestätigung',
    schema: 'ch.schema.einkommensbestaetigung.v1 (Arbeitsbezeichnung)',
    status: 'open',
    statusLabel: 'Bedarf gemeldet',
    al: 'AL3',
    sector: 'Finanzen',
    issuerShort: 'Banken',
    issuer: 'Kein Aussteller deklariert · Banken als mögliche Ausstellerinnen',
    reuse: '1 Anwendungsfall blockiert',
    summary: 'Regelmässige Zahlungseingänge und Saldo, bestätigt von der Bank.',
    plain:
      'Die Bank bestätigt, was über das Konto läuft: regelmässige Zahlungseingänge, deren Höhe und '
      + 'den Zeitraum. Auf Papier gibt es das heute schon als Bankbestätigung für Visumsanträge und '
      + 'Wohnungsbewerbungen.',
    description:
      'Eine Bank sieht Zahlungseingänge, nicht das Arbeitsverhältnis. Pensum, Befristung und '
      + 'Kündigungsfrist stehen auf keinem Kontoauszug, deshalb ist die Anstellungsbestätigung ein '
      + 'eigener Nachweis mit eigener Ausstellerin. Das Bankkundengeheimnis spricht nicht gegen die '
      + 'Ausstellung, weil die haltende Person den Nachweis selber vorweist. Offen ist die '
      + 'Wirtschaftlichkeit, denn der Nutzen entsteht bei der prüfenden Stelle und die Kosten bei '
      + 'der ausstellenden.',
  },
  {
    id: 'versicherungsnachweis',
    name: 'Versicherungsnachweis Motorfahrzeug',
    schema: 'ch.schema.versicherungsnachweis.v1 (Arbeitsbezeichnung)',
    status: 'open',
    statusLabel: 'Offene Anfrage',
    al: 'AL3',
    sector: 'Mobilität',
    issuerShort: 'kein Aussteller deklariert',
    issuer: 'Kein Aussteller deklariert · SVV in Abklärung',
    reuse: '2 Anwendungsfälle blockiert',
    summary: 'Deckungsbestätigung für Immatrikulation und Schadenabwicklung.',
  },

  /**
   * Umsetzungsvorschlag, kein bestehender Nachweis. Das Attributset stammt aus
   * den öffentlich einsehbaren Registerangaben von MedReg, PsyReg, GesReg und
   * NAREG sowie aus den kantonalen Merkblättern zur Bewilligungserteilung.
   * Recherchiert am 05.11.2026. Begriffe nach dem DIDAS-Glossar.
   */
  {
    id: 'berufsausuebungsbewilligung',
    name: 'Berufsausübungsbewilligung',
    schema: 'noch kein VCT · Attributset als Umsetzungsvorschlag',
    format: 'SD-JWT VC (Umsetzungsvorschlag)',
    status: 'open',
    statusLabel: 'Umsetzungsvorschlag',
    al: 'AL2',
    sector: 'Gesundheit',
    issuerShort: 'Kantonale Gesundheitsbehörden',
    issuer: 'Die kantonale Stelle, die die Bewilligung erteilt. Eingetragen in MedReg, PsyReg, GesReg oder NAREG',
    reuse: '4 Anwendungsfälle',
    summary: 'Die Bewilligung, einen Gesundheitsberuf in eigener fachlicher Verantwortung auszuüben.',
    plain:
      'Wer in der Schweiz einen Gesundheitsberuf in eigener fachlicher Verantwortung ausübt, braucht eine kantonale Bewilligung. Heute weist man sie mit einem Papierentscheid nach oder die Gegenseite schlägt im Register nach. Als Nachweis in der Wallet zeigen Sie in einem Schritt, dass die Bewilligung besteht und gültig ist.',
    description:
      'Umsetzungsvorschlag für einen digitalen Nachweis der kantonalen Berufsausübungsbewilligung. Bewilligungspflichtig sind die universitären Medizinalberufe nach MedBG, die Psychotherapie nach PsyG und die Gesundheitsberufe nach GesBG, dazu die Berufe der interkantonalen Vereinbarung. Die Bewilligung erteilt der Kanton, eingetragen wird sie in MedReg, PsyReg, GesReg oder NAREG. GesReg und NAREG führt das Schweizerische Rote Kreuz im Auftrag von BAG und GDK. Das Attributset unten ist ein Vorschlag und kein publiziertes Schema.',
    privacyNote:
      'Für die meisten Prüfungen genügt die Aussage «hat eine gültige Bewilligung als Pflegefachperson im Kanton Thurgau». Name, GLN und Abrechnungsnummer sind dafür nicht nötig. Das ist dasselbe Muster wie age_over_18 bei der Beta-ID, nur auf eine Berufsberechtigung angewendet.',
    attributes: [
      { key: 'familyName', label: 'Name', type: 'string', art: 'MedReg, GesReg · öffentlich einsehbare Registerangabe', required: true, sd: true },
      { key: 'givenName', label: 'Vorname(n)', type: 'string', art: 'MedReg, GesReg · öffentlich einsehbare Registerangabe', required: true, sd: true },
      { key: 'gln', label: 'GLN der Person', type: 'string', art: 'MedReg, GesReg · GLN, öffentlich einsehbar', required: true, sd: true },
      { key: 'profession', label: 'Beruf', type: 'string', art: 'MedReg, GesReg · Beruf und Diplom', required: true, sd: true },
      { key: 'register', label: 'Register (MedReg, PsyReg, GesReg, NAREG)', type: 'enum', art: 'GesBG · Registerzugehörigkeit, NAREG nach interkantonaler Vereinbarung', required: true, sd: true },
      { key: 'authorisationType', label: 'Bewilligungsart', type: 'enum', art: 'MedBG Art. 36 · Berufsausübung in eigener fachlicher Verantwortung', required: true, sd: true },
      { key: 'authorisationCanton', label: 'Bewilligungskanton', type: 'string', art: 'Kantonales Gesundheitsgesetz · erteilende Stelle', required: true, sd: true },
      { key: 'authorisationDate', label: 'Erteilungsdatum', type: 'date', art: 'MedReg, GesReg · Zeitpunkt der Erteilung, öffentlich einsehbar', required: true, sd: true },
      { key: 'isValid', label: 'Bewilligung gültig', type: 'boolean', art: 'Kantonales Gesundheitsgesetz · Entzug, Erlöschen nach fünf Jahren ohne Ausübung', required: true, sd: true },
      { key: 'conditions', label: 'Auflagen', type: 'array', art: 'MedBG Art. 36 und kantonales Recht · Bewilligung mit Auflagen', required: false, sd: true },
      { key: 'billingNumber', label: 'ZSR- oder K-Nummer', type: 'string', art: 'KVG · Abrechnung zulasten der obligatorischen Krankenpflegeversicherung', required: false, sd: true },
    ],
    uses: [
      'Anstellung in Spital, Heim oder Praxis belegen',
      'Vertretung oder Aufnahme in ein Behandlungsteam',
      'Abrechnung zulasten der Krankenversicherung',
      'Zugang zu Rezept- und Fachsystemen, etwa beim digitalen Rezept',
    ],
    refs: [
      { k: 'Credential-Format', v: 'SD-JWT VC (Umsetzungsvorschlag)' },
      { k: 'Rechtsgrundlage', v: 'MedBG · PsyG · GesBG · kantonale Gesundheitsgesetze' },
      { k: 'Voraussetzungen', v: 'Art. 36 Abs. 1 MedBG · Art. 24 PsyG · Art. 12 GesBG' },
      { k: 'Berufspflichten', v: 'Art. 40 MedBG · Art. 27 PsyG · Art. 16 GesBG' },
      { k: 'Register', v: 'MedReg und PsyReg (BAG) · GesReg (BAG) · NAREG (GDK), beide geführt vom SRK' },
      { k: 'Öffentliche Angaben', v: 'Name, Geburtsjahr, GLN, UID, Beruf, Diplom, Bewilligungs- und Adressdaten' },
      { k: 'Schema-Quelle', v: 'Offen. Noch kein VCT auf I14Y und kein eCH-Standard' },
      { k: 'Begriffe', v: 'DIDAS-Glossar, Stand 14.09.2026. Der Aussteller registriert vor der Ausstellung einen did:webvh in der Base Registry' },
    ],
    issuers: [],
    issuersEmpty: 'Kein Kanton stellt die Bewilligung digital aus.',
    issuerCount: 'keiner registriert',
    verifiers: [],
    verifiersEmpty: 'Noch keine Prüfstelle registriert.',
    gap: {
      type: 'issuer',
      text: 'Aussteller fehlen: die kantonalen Gesundheitsbehörden',
      callout: 'Die Daten liegen in den Bundesregistern und sind dort teilweise öffentlich. Was fehlt, ist die Stelle, die daraus einen Nachweis in die Hand der Fachperson gibt, statt die Gegenseite im Register nachschlagen zu lassen:',
    },
    verifierTargets: [
      'Spitäler und Heime',
      'Arztpraxen und Gruppenpraxen',
      'Krankenversicherer',
      'Spitex-Organisationen',
      'Kantonale Aufsichtsstellen',
      'Rezept- und Fachsysteme',
    ],
    governance: [
      { k: 'Rechtsgrundlage', v: 'MedBG, PsyG, GesBG, kantonale Gesundheitsgesetze' },
      { k: 'Bewilligung', v: 'Kantonale Gesundheitsbehörde' },
      { k: 'Registerführung', v: 'BAG und GDK, Betrieb durch das Schweizerische Rote Kreuz' },
      { k: 'Vertrauensanker', v: 'swiyu Base & Trust Registry, 26 kantonale Aussteller' },
      { k: 'Offen', v: 'VCT, Attributauswahl, Vereinheitlichung über 26 Kantone, Widerruf bei Entzug' },
    ],
    lifecycle: [
      { label: 'Register bestehen und sind teils öffentlich', date: 'heute', done: true, current: true },
      { label: 'Attributset abgestimmt', date: 'offen', done: false },
      { label: 'Schema publiziert', date: 'offen', done: false },
      { label: 'Erster Kanton stellt aus', date: 'offen', done: false },
    ],
  },

  /**
   * Umsetzungsvorschlag, kein bestehender Nachweis. Das Attributset stammt von
   * einer echten Swissmedic-Betriebsbewilligung für Einfuhr und Grosshandel,
   * deren Felder öffentlich einsehbar sind. Recherchiert am 05.11.2026.
   * Der Nachweis gehört einer Firma und nicht einer Person. Das ist die offene
   * Frage, nicht die Datensparsamkeit.
   */
  {
    id: 'betriebsbewilligung',
    name: 'Betriebsbewilligung',
    schema: 'noch kein VCT · Attributset als Umsetzungsvorschlag',
    format: 'SD-JWT VC (Umsetzungsvorschlag)',
    status: 'open',
    statusLabel: 'Umsetzungsvorschlag',
    al: 'AL2',
    sector: 'Wirtschaft',
    issuerShort: 'Swissmedic, Kantone, Aufsichtsbehörden',
    issuer: 'Die bewilligende Behörde. Für Arzneimittel Swissmedic, sonst kantonale Stellen',
    reuse: '3 Anwendungsfälle',
    summary: 'Die Bewilligung, einen Betrieb zu führen. Der erste Nachweis im Katalog, der einer Firma gehört.',
    plain:
      'Wer Arzneimittel einführt, ein Restaurant führt oder eine Kita betreibt, braucht eine Betriebsbewilligung. Heute liegt sie als PDF im Ordner und wird als Scan verschickt. Als Nachweis liesse sie sich direkt vorweisen, mit Gültigkeit und Auflagen in einem Zug prüfbar.',
    description:
      'Umsetzungsvorschlag für einen digitalen Nachweis einer behördlichen Betriebsbewilligung. Das Attributset unten folgt einer bestehenden Swissmedic-Betriebsbewilligung für Einfuhr und Grosshandel nach HMG und AMBV, weil deren Felder öffentlich belegt sind. Derselbe Aufbau trägt kantonale Betriebsbewilligungen für Apotheken, Drogerien, Gastgewerbe, Heime und Kinderbetreuung. Das Attributset ist ein Vorschlag und kein publiziertes Schema.',
    privacyNote:
      'Hier geht es nicht um Datensparsamkeit, sondern um die Frage, wer den Nachweis hält. Eine Betriebsbewilligung gehört einer Firma. Das DIDAS-Glossar nennt organisationale Wallets als Modell, macht dazu aber keine Aussage für swiyu, und die swiyu-Wallet ist heute die Wallet einer Person. Solange das nicht geklärt ist, bleibt offen, in wessen Hand dieser Nachweis liegt.',
    attributes: [
      { key: 'authorisationNumber', label: 'Bewilligungsnummer', type: 'string', art: 'Swissmedic-Betriebsbewilligung · Bewilligungsnummer', required: true, sd: true },
      { key: 'companyName', label: 'Firma', type: 'string', art: 'Swissmedic-Betriebsbewilligung · Inhaberin der Bewilligung', required: true, sd: true },
      { key: 'uid', label: 'UID der Firma', type: 'string', art: 'UID-Register · Unternehmens-Identifikationsnummer', required: true, sd: true },
      { key: 'siteNumber', label: 'Betriebsnummer des Standorts', type: 'string', art: 'Swissmedic-Betriebsbewilligung · Betriebsstandort', required: true, sd: true },
      { key: 'siteAddress', label: 'Adresse des Betriebsstandorts', type: 'string', art: 'Swissmedic-Betriebsbewilligung · Adresse', required: true, sd: true },
      { key: 'activities', label: 'Bewilligte Tätigkeiten', type: 'array', art: 'AMBV · Herstellung, Einfuhr, Grosshandel', required: true, sd: true },
      { key: 'scope', label: 'Geltungsbereich', type: 'array', art: 'AMBV · Human-, Tierarzneimittel, Prüfpräparate', required: true, sd: true },
      { key: 'responsiblePerson', label: 'Fachtechnisch verantwortliche Person', type: 'string', art: 'AMBV · fachtechnisch verantwortliche Person', required: true, sd: true },
      { key: 'validFrom', label: 'Gültig ab', type: 'date', art: 'Swissmedic-Betriebsbewilligung · unbeschränkt gültig ab', required: true, sd: true },
      { key: 'isValid', label: 'Bewilligung gültig', type: 'boolean', art: 'HMG · Widerruf durch die Behörde', required: true, sd: true },
      { key: 'conditions', label: 'Auflagen und Einschränkungen', type: 'array', art: 'Swissmedic-Betriebsbewilligung · Anhang zur Bewilligung', required: false, sd: true },
      { key: 'authority', label: 'Bewilligungsbehörde', type: 'string', art: 'HMG Art. 5 und 18 · Swissmedic, sonst kantonale Stelle', required: true, sd: false },
    ],
    uses: [
      'Lieferantenprüfung vor einer Bestellung',
      'Ausschreibung und Vergabe durch die öffentliche Hand',
      'Kontrolle durch die Aufsichtsbehörde',
      'Eröffnung einer Geschäftsbeziehung bei Bank oder Versicherung',
    ],
    refs: [
      { k: 'Credential-Format', v: 'SD-JWT VC (Umsetzungsvorschlag)' },
      { k: 'Beispielquelle', v: 'Swissmedic-Betriebsbewilligung für Einfuhr und Grosshandel' },
      { k: 'Rechtsgrundlage', v: 'Heilmittelgesetz (HMG, SR 812.21) · Arzneimittel-Bewilligungsverordnung (AMBV, SR 812.212.1)' },
      { k: 'Weitere Bereiche', v: 'Apotheken und Drogerien, Gastgewerbe, Heime, Kinderbetreuung, Bewachungsgewerbe' },
      { k: 'Identifikator', v: 'UID der Firma, dazu die Betriebsnummer je Standort' },
      { k: 'Offene Kernfrage', v: 'Wer hält den Nachweis. Organisationale Wallets sind für swiyu nicht geklärt' },
      { k: 'Zweite Bauform', v: 'Trust Statement statt Credential. Laut DIDAS-Glossar ein signiertes Artefakt unter einem Trust-Protokoll, das die Inhaberin ausdrücklich nicht selber hält' },
      { k: 'Begriffe', v: 'DIDAS-Glossar, Stand 14.09.2026. Prüfstelle hier im Sinn der Relying Party, die über die Annahme entscheidet' },
      { k: 'Schema-Quelle', v: 'Offen. Noch kein VCT auf I14Y und kein eCH-Standard' },
    ],
    issuers: [],
    issuersEmpty: 'Keine Behörde stellt Betriebsbewilligungen digital aus.',
    issuerCount: 'keiner registriert',
    verifiers: [],
    verifiersEmpty: 'Noch keine Prüfstelle registriert.',
    gap: {
      type: 'issuer',
      text: 'Voraussetzung fehlt: eine Wallet für Organisationen',
      callout: 'Anders als bei allen übrigen Nachweisen im Katalog ist die Inhaberin eine Firma. Das Ökosystem kennt Organisationen heute als Aussteller und als Prüfstelle, nicht als Inhaberin:',
    },
    verifierTargets: [
      'Beschaffungsstellen',
      'Grossisten und Lieferanten',
      'Aufsichtsbehörden',
      'Banken und Versicherungen',
      'Plattformen und Marktplätze',
    ],
    governance: [
      { k: 'Rechtsgrundlage', v: 'HMG und AMBV für Arzneimittel, sonst kantonales Recht' },
      { k: 'Bewilligung', v: 'Swissmedic oder die zuständige kantonale Stelle' },
      { k: 'Identifikator', v: 'UID der Firma aus dem UID-Register' },
      { k: 'Vertrauensanker', v: 'swiyu Base & Trust Registry' },
      { k: 'Entscheid vorgelagert', v: 'Credential in einer organisationalen Wallet oder Trust Statement im Vertrauensregister' },
      { k: 'Offen', v: 'Organisationale Wallet, VCT, Zuständigkeit über Bund und Kantone hinweg' },
    ],
    lifecycle: [
      { label: 'Bewilligungen bestehen, als PDF', date: 'heute', done: true, current: true },
      { label: 'Organisationale Wallet geklärt', date: 'offen', done: false },
      { label: 'Attributset abgestimmt', date: 'offen', done: false },
      { label: 'Schema publiziert', date: 'offen', done: false },
      { label: 'Erste Behörde stellt aus', date: 'offen', done: false },
    ],
  },

  {
    id: 'versichertenkarte',
    demo: { to: '/health', label: 'Versicherung, Arzt und Apotheke', cta: 'Demo öffnen' },
    externalDemo: HEALTH_DEMO,
    useCaseId: 'gesundheit',
    name: 'Versichertenkarte',
    schema: 'ehic-fgk79 v1.2.0',
    format: 'SD-JWT VC',
    status: 'pilot',
    statusLabel: 'Demo',
    al: 'AL3',
    sector: 'Gesundheit',
    issuerShort: 'Krankenversicherer',
    issuer: 'Krankenversicherer · Demo-Aussteller SampleSana',
    reuse: '3 Anwendungsfälle',
    summary: 'Die Karte Ihrer Krankenkasse, digital in der Wallet statt im Portemonnaie.',
    plain:
      'Was heute die Plastikkarte der Krankenkasse leistet, steckt hier in der Wallet: Versichertennummer, Kasse und Gültigkeit. Die Arztpraxis oder die Apotheke fragt sie ab, Sie geben sie frei.',
    description:
      'Digitale Versichertenkarte im EHIC-Format, ausgestellt vom Krankenversicherer beim Vertragsabschluss. Dient der Identifikation gegenüber Leistungserbringern und ersetzt das Einlesen der physischen Karte.',
    privacyNote:
      'Für die Anmeldung beim Online-Arzt reichen Name, Geburtsdatum und Versichertennummer. Franchise und Modell bleiben in der Wallet.',
    attributes: [
      { key: 'given_name', label: 'Vorname', type: 'string', art: 'EHIC · Vorname', required: true, sd: true },
      { key: 'family_name', label: 'Name', type: 'string', art: 'EHIC · Name', required: true, sd: true },
      { key: 'birthdate', label: 'Geburtsdatum', type: 'date', art: 'EHIC · Geburtsdatum', required: true, sd: true },
      { key: 'card_id', label: 'Kartennummer', type: 'string', art: 'VVK Art. 3 Abs. 2 · Kennnummer der Karte', required: true, sd: true },
      { key: 'personal_id', label: 'Versichertennummer (AHV)', type: 'string', art: 'VVK Art. 5 · AHV-Nummer', required: true, sd: true },
      { key: 'institution_id', label: 'Versicherer', type: 'string', art: 'EHIC · Kennnummer des Trägers', required: true, sd: true },
      { key: 'issuing_state', label: 'Ausstellender Staat', type: 'string', art: 'EHIC · ausstellender Staat', required: true, sd: true },
      { key: 'expiry_date', label: 'Gültig bis', type: 'date', art: 'EHIC · Ablaufdatum', required: true, sd: true },
    ],
    uses: [
      'Beim Online-Arzt oder in der Praxis identifizieren',
      'Rezeptpflichtige Medikamente in der Apotheke beziehen',
      'Deckung vor einer Behandlung nachweisen',
    ],
    refs: [
      { k: 'Credential-Format', v: 'SD-JWT VC' },
      { k: 'Schema-Kennung', v: 'ehic-fgk79 · v1.2.0' },
      { k: 'Aussteller-Slug', v: 'samplesana (Demo)' },
      { k: 'Vorbild', v: 'Europäische Krankenversicherungskarte EHIC' },
      { k: 'Prüfung', v: 'Proof-Scheme «Versichertenkarte prüfen»' },
      { k: 'Umgebung', v: 'Produktivumgebung, Mandant heidi-demo' },
    ],
    issuers: [
      { name: 'SampleSana (Demo-Krankenkasse)', state: 'pilot' },
    ],
    issuersNote: 'Produktive Krankenversicherer noch keine',
    issuerCount: '1 Demo-Aussteller',
    verifiers: [
      { name: 'Online Doktor AG (Demo)', count: 'Demo' },
      { name: 'Online Apotheke (Demo)', count: 'Demo' },
    ],
    demand: '~2 Mio.',
    governance: [
      { k: 'Rechtsgrundlage', v: 'KVG · Verordnung über die Versichertenkarte (VVK)' },
      { k: 'Vertrauensanker', v: 'swiyu Base & Trust Registry' },
      { k: 'Kuratierung', v: 'Privatwirtschaftlich. Ambitionsniveau 3' },
      { k: 'Stand', v: 'Referenzdemo, kein produktiver Aussteller' },
    ],
    lifecycle: [
      { label: 'Schema in der Demo', date: '2026', done: true },
      { label: 'Demo-Ausstellung live', date: '2026', done: true, current: true },
      { label: 'Produktiver Versicherer', date: 'offen', done: false },
    ],
    useCases: [
      { title: 'Von der Versicherung bis zur Apotheke', meta: 'Sektor Gesundheit · 4 Nachweise · 1 Lücke', state: 'DEMO', tone: 'badge--pilot', to: '/use-cases/gesundheit' },
    ],
  },

  {
    id: 'e-rezept',
    demo: { to: '/health', label: 'Versicherung, Arzt und Apotheke', cta: 'Demo öffnen' },
    externalDemo: HEALTH_DEMO,
    useCaseId: 'gesundheit',
    name: 'Digitales Rezept',
    schema: 'e-prescription-drdzl v3.5.0',
    format: 'SD-JWT VC',
    status: 'pilot',
    statusLabel: 'Demo',
    al: 'AL3',
    sector: 'Gesundheit',
    issuerShort: 'Arztpraxis',
    issuer: 'Arztpraxis oder Telemedizin · Demo-Aussteller Online Doktor AG',
    reuse: '2 Anwendungsfälle',
    summary: 'Das Rezept aus der Sprechstunde, direkt in der Wallet statt auf Papier.',
    plain:
      'Nach der Konsultation landet das Rezept als Nachweis in Ihrer Wallet. In der Apotheke weisen Sie es vor, zusammen mit der Versichertenkarte, kein Papier, keine Weiterleitung zwischen Praxis und Apotheke.',
    description:
      'Verschreibung eines rezeptpflichtigen Medikaments als Verifiable Credential, ausgestellt von der behandelnden Praxis. Enthält Medikament, Dosierung, Abgabemenge, Behandlungszeitraum und die verschreibende Person mit GLN.',
    privacyNote:
      'Die Apotheke sieht Medikament, Dosierung und die verschreibende Praxis, nicht die Diagnose dahinter.',
    attributes: [
      { key: 'patient_first_name', label: 'Vorname', type: 'string', art: 'Demo-Schema · Patient', required: true, sd: true },
      { key: 'patient_last_name', label: 'Name', type: 'string', art: 'Demo-Schema · Patient', required: true, sd: true },
      { key: 'patient_date_of_birth', label: 'Geburtsdatum', type: 'date', art: 'Demo-Schema · Patient', required: true, sd: true },
      { key: 'medication_product_name', label: 'Medikament', type: 'string', art: 'Demo-Schema · Medikament', required: true, sd: true },
      { key: 'medication_product_id', label: 'Produktnummer (GTIN)', type: 'string', art: 'GS1 · GTIN', required: true, sd: true },
      { key: 'medication_dose', label: 'Dosierung', type: 'string', art: 'Demo-Schema · Dosierung', required: true, sd: true },
      { key: 'medication_package_count', label: 'Abgabemenge', type: 'string', art: 'Demo-Schema · Abgabemenge', required: true, sd: true },
      { key: 'medication_treatment_end_date', label: 'Behandlung bis', type: 'date', art: 'Demo-Schema · Behandlungsdauer', required: true, sd: true },
      { key: 'medication_substitution_allowed', label: 'Substitution erlaubt', type: 'boolean', art: 'Demo-Schema · Substitution', required: true, sd: true },
      { key: 'prescriber_gln', label: 'GLN der verschreibenden Person', type: 'string', art: 'Refdata · GLN', required: true, sd: true },
      { key: 'prescribing_org_name', label: 'Praxis', type: 'string', art: 'Demo-Schema · Praxis', required: true, sd: true },
      { key: 'prescription_id', label: 'Rezeptnummer', type: 'string', art: 'Demo-Schema · Rezeptnummer', required: true, sd: false },
    ],
    uses: [
      'Medikament in der Apotheke vor Ort beziehen',
      'Bestellung in der Versandapotheke auslösen',
      'Dauermedikation gegenüber der Praxis belegen',
    ],
    refs: [
      { k: 'Credential-Format', v: 'SD-JWT VC' },
      { k: 'Schema-Kennung', v: 'e-prescription-drdzl · v3.5.0' },
      { k: 'Aussteller-Slug', v: 'online-doktor (Demo)' },
      { k: 'Indikationscode', v: 'ICD-10 im Attribut hinterlegt' },
      { k: 'Prüfung', v: 'Proof-Scheme «Rezept & Versichertenkarte»' },
      { k: 'Umgebung', v: 'Produktivumgebung, Mandant heidi-demo' },
    ],
    issuers: [
      { name: 'Online Doktor AG (Demo-Praxis)', state: 'pilot' },
    ],
    issuersNote: 'Produktive Praxen noch keine',
    issuerCount: '1 Demo-Aussteller',
    verifiers: [
      { name: 'Online Apotheke (Demo)', count: 'Demo' },
    ],
    demand: '~90 Mio.',
    governance: [
      { k: 'Rechtsgrundlage', v: 'Heilmittelgesetz · Arzneimittelverordnung' },
      { k: 'Vertrauensanker', v: 'swiyu Base & Trust Registry' },
      { k: 'Offen', v: 'Entwertung eingelöster Rezepte ist nicht geregelt' },
      { k: 'Stand', v: 'Referenzdemo, kein produktiver Aussteller' },
    ],
    lifecycle: [
      { label: 'Schema in der Demo', date: '2026', done: true },
      { label: 'Demo-Ausstellung live', date: '2026', done: true, current: true },
      { label: 'Einlösestatus geregelt', date: 'offen', done: false },
      { label: 'Produktive Praxis', date: 'offen', done: false },
    ],
    useCases: [
      { title: 'Von der Versicherung bis zur Apotheke', meta: 'Sektor Gesundheit · 4 Nachweise · 1 Lücke', state: 'DEMO', tone: 'badge--pilot', to: '/use-cases/gesundheit' },
    ],
  },
];

export const featuredIds = ['e-id', 'wohnsitzbestaetigung', 'studicard', 'betreibungsauszug'];

export const sectors = ['Öffentliche Verwaltung', 'Bildung', 'Gesundheit', 'Mobilität', 'Finanzen', 'Wirtschaft'];

export const stats = {
  credentials: 35,
  live: 14,
  issuerGaps: 9,
  verifierGaps: 5,
  useCases: 14,
  sectors: 6,
  blockedUseCases: 9,
  queriesPerYear: '~830K',
};

export const useCase = {
  id: 'wohnungsmiete',
  title: 'Wohnungsmiete digital abschliessen',
  sector: 'Wohnen',
  state: 'Entwurf. Phase 2',
  proposedBy: 'Branchenverband Immobilienwirtschaft',
  gapNote: 'Bedarf offen',
  summaryPlain:
    'Eine Wohnung mieten, ohne Ausweiskopien und Papierbelege hochzuladen: Identität, Wohnsitz und Bonität kommen als digitale Nachweise aus der Wallet.',
  description:
    'Von der Bewerbung bis zum unterzeichneten Mietvertrag ohne Ausweiskopien und Papierbelege. Identität, Wohnsitz und Bonität werden als digitale Nachweise vorgewiesen. Die Verwaltung prüft, ohne Kopien zu speichern. Der Mietende gibt nur die nötigen Attribute frei.',
  flow: [
    { role: 'Holder', title: 'Bewerbung einreichen', text: 'Inserat der Verwaltung, Bewerbung über das Portal', tag: 'Einstieg' },
    { role: 'Holder · vorweisen', title: 'Identität nachweisen', text: 'e-ID aus der Wallet, ohne Ausweiskopie', cred: 'e-ID', kind: 'reuse' },
    { role: 'Holder · vorweisen', title: 'Wohnsitz belegen', text: 'Aktueller Wohnsitz und Wohnsitzart, selektiv offengelegt', cred: 'Wohnsitzbestätigung', kind: 'reuse' },
    { role: 'Holder · vorweisen', title: 'Bonität belegen', text: 'Betreibungsregisterauszug, maximal 90 Tage alt', cred: 'Betreibungsregisterauszug', kind: 'reuse' },
    { role: 'Lücke · kein Aussteller', title: 'Anstellung belegen', text: 'Heute Arbeitsvertrag als PDF. Bruch im Prozess', cred: 'Anstellungsbestätigung', kind: 'gap' },
    { role: 'Lücke · kein Aussteller', title: 'Einkommen belegen', text: 'Heute Lohnabrechnung als PDF. Die Bank könnte die Eingänge bestätigen', cred: 'Einkommensbestätigung', kind: 'gap' },
    { role: 'Verifier · Abschluss', title: 'Mietvertrag ausstellen', text: 'Zusage und Vertrag, keine Kopien gespeichert', tag: 'Ergebnis' },
  ],
  credentials: [
    { name: 'e-ID', to: '/nachweise/e-id', issuer: 'fedpol', schema: 'Inhalt nach Art. 15 BGEID', disclosed: 'Vorname, Name, Geburtsdatum', state: 'Wiederverwendet', tone: 'badge--live' },
    { name: 'Wohnsitzbestätigung', to: '/nachweise/wohnsitzbestaetigung', issuer: 'Einwohnerdienste der Gemeinde', schema: 'urn:vct:ch.egovernment.residency-permit-simple', disclosed: 'PLZ, Ort, Wohnsitzart, Zuzugsdatum', state: 'Wiederverwendet', tone: 'badge--live' },
    { name: 'Betreibungsregisterauszug', to: '/nachweise/betreibungsauszug', demo: '/bra', issuer: 'Kantonales Betreibungsamt · über BRA.CH', schema: 'betreibungsregisterauskunft-r63ik v2.2.0', disclosed: 'Einträge, Verlustscheine, Konkursverfahren, Ausstellungsdatum', state: 'Wiederverwendet', tone: 'badge--live' },
    { name: 'Mietinteressenten-Bestätigung', issuer: 'Immobilienverwaltung (selbst-ausgestellt)', schema: 'ch.schema.mietinteressent.v1 (Arbeitsbezeichnung)', disclosed: 'Objekt-Referenz, Prüfstatus', state: 'Neu erforderlich', tone: 'badge--planned' },
    { name: 'Anstellungsbestätigung', to: '/nachweise/anstellungsbestaetigung', issuer: 'Arbeitgebende über die Lohnbuchhaltung', schema: 'ch.schema.anstellungsbestaetigung.v1 (Arbeitsbezeichnung)', disclosed: 'Arbeitgeberin, Pensum, Eintrittsdatum, befristet oder unbefristet', state: 'Zu entwickeln', tone: 'badge--open' },
    { name: 'Einkommens- und Kontobestätigung', to: '/nachweise/einkommensbestaetigung', issuer: 'Bank', schema: 'ch.schema.einkommensbestaetigung.v1 (Arbeitsbezeichnung)', disclosed: 'Zahlungseingänge, Durchschnitt, Zeitraum', state: 'Zu entwickeln', tone: 'badge--open' },
  ],
  actors: [
    {
      role: 'Aussteller',
      items: [
        { name: 'fedpol', note: 'e-ID' },
        { name: 'Einwohnerdienste Gemeinde', note: 'Wohnsitzbestätigung' },
        { name: 'Kantonales Betreibungsamt', note: 'Betreibungsregisterauszug' },
        { name: 'Arbeitgebende', note: 'Anstellungsbestätigung, noch offen. Technisch über die Lohnbuchhaltung, etwa Abacus oder Bexio' },
        { name: 'Banken', note: 'Einkommens- und Kontobestätigung, noch offen' },
      ],
    },
    {
      role: 'Holder',
      items: [
        { name: 'Mietinteressentin', note: 'Hält alle Nachweise in der Wallet, gibt pro Abfrage einzeln frei' },
        { name: 'Mitbewohnende', note: 'Gleicher Ablauf, eigener Nachweissatz' },
      ],
    },
    {
      role: 'Verifier',
      items: [
        { name: 'Immobilienverwaltung', note: 'Prüft Identität, Wohnsitz, Bonität, speichert keine Kopien' },
        { name: 'Eigentümerschaft', note: 'Erhält nur das Prüfergebnis' },
      ],
    },
    {
      role: 'Governance',
      items: [
        { name: 'BJ. Verifier-Register', note: 'Abfragezwecke registrierungspflichtig' },
        { name: 'DVS AG iSVC', note: 'Inhaltliche Standardisierung, Kuratierung' },
        { name: 'eCH / I14Y', note: 'Schema-Publikation und Versionierung' },
      ],
    },
  ],
};

/**
 * Bildungsnachweise SVEB. Inhalte aus «Bildungsnachweise für den SVEB»
 * (Heidi by Ubique, 17.09.2026) und der Referenzdemo.
 */
export const bildungsnachweisUseCase = {
  id: 'bildungsnachweise',
  externalDemo: SVEB_DEMO,
  title: 'Bildungsnachweise digital ausstellen und vorweisen',
  sector: 'Bildung',
  state: 'Pilot. Bausteine 1 und 2',
  proposedBy: 'SVEB. Schweizerischer Verband für Weiterbildung',
  gapNote: 'Bedarf offen',
  summaryPlain:
    'Kursanbieter stellen ihre Zertifikate digital aus, Teilnehmende sammeln sie im Bildungspass und weisen sie bei einer Bewerbung direkt vor, statt PDF-Scans anzuhängen.',
  description:
    'Der SVEB baut den Bildungspass in zwei Bausteinen. Baustein 1 ist die Bildungspass-App: eine selbstdeklarierte Bildungspass-ID, ein Journal über alle absolvierten Aus- und Weiterbildungen, die Ablage von Zertifikaten als Foto, PDF, signiertem PDF und digitalem Nachweis inklusive Open Badge, Share-Funktionen wie «Add to LinkedIn» sowie der Export des Dossiers als signiertes PDF. Baustein 2 sind die Ausstellungslösungen für Kursanbieter, die sich ergänzen und schrittweise einführen lassen: Vollintegration für Anbieter mit bestehender Software, ein Issuer-Portal für Anbieter ohne eigene Lösung und Issuer Light als schlanker Zwischenweg. Dahinter steht eine Heidi-Instanz mit Cockpit, VC Issuer, VC Verifier, Web Components, API und Schema Template Library. In der Ausbaustufe 2 kommt die Integration von weiterbildung.swiss dazu. Weiterbildungen suchen und sich direkt in der App anmelden.',
  flow: [
    { role: 'Holder', title: 'Kurs abschliessen', text: 'Teilnehmerin schliesst die Weiterbildung beim Kursanbieter ab', tag: 'Einstieg' },
    { role: 'Issuer · ausstellen', title: 'Zertifikat digital ausstellen', text: 'Aus der Kursverwaltung heraus oder über das Issuer-Portal. QR-Code auf dem Papierzertifikat', cred: 'Ausbildungsnachweis', kind: 'reuse' },
    { role: 'Holder · ablegen', title: 'Im Bildungspass ablegen', text: 'Nachweis landet in der Wallet, das Journal zeigt alle Abschlüsse', cred: 'Bildungspass', kind: 'reuse' },
    { role: 'Holder · teilen', title: 'Dossier teilen', text: 'Add to LinkedIn oder Export als signiertes PDF mit Anhängen', tag: 'Optional' },
    { role: 'Verifier · prüfen', title: 'Bewerbung: Nachweis vorweisen', text: 'Stellenportal verlangt die Qualifikation, die Wallet gibt nur das Nötige frei', cred: 'Ausbildungsnachweis', kind: 'reuse' },
    { role: 'Lücke · kaum Prüfstellen', title: 'Breite Akzeptanz', text: 'Arbeitgebende und Portale müssen als Verifier dazukommen', kind: 'gap' },
  ],
  credentials: [
    { name: 'Ausbildungsnachweis (Kurszertifikat)', to: '/sveb', issuer: 'Kursanbieter über die SVEB-Heidi-Instanz', schema: 'demo-ausbildungsnachweis-p39pn v4.4.0', disclosed: 'Kurstitel, Anbieter, Qualitätslabel, Abschlussdatum, Prüfung', state: 'Live', tone: 'badge--live' },
    { name: 'Bildungspass', issuer: 'SVEB (selbstdeklariert)', schema: 'bildungspass-e7z7q v2.1.0', disclosed: 'Vorname, Nachname, Geburtsdatum, Foto', state: 'Live', tone: 'badge--live' },
    { name: 'Bildungsnachweis non-formal (Release Candidate)', to: '/nachweise/bildungsnachweis-non-formal', issuer: 'Entwurf, noch kein Aussteller', schema: 'urn:vct:ch.sveb.educationproof.nonformal', disclosed: 'Zusätzlich Niveau, Lernaufwand, Form der Teilnahme', state: 'Entwurf', tone: 'badge--pilot' },
    { name: 'Open Badges aus Drittsystemen', issuer: 'Bildungsanbieter', schema: 'offen', disclosed: 'Badge-Metadaten', state: 'Neu erforderlich', tone: 'badge--planned' },
    { name: 'Akzeptanz durch Arbeitgebende', issuer: 'kaum Verifier registriert', schema: ', ', disclosed: 'Prüfergebnis', state: 'Zu entwickeln', tone: 'badge--open', to: '/gap-board' },
  ],
  /** Aus «Anforderungen einer technischen Lösung für den Digitalen Bildungspass» (SVEB). */
  vision: [
    'Alle Teilnehmenden einer Weiterbildung in der Schweiz erhalten nach jeder Teilnahme einen digitalen Lernleistungsnachweis oder ein digitales Zertifikat.',
    'Der digitale Nachweis enthält die wesentlichen Informationen zur Beurteilung der Lernleistung.',
    'Mit dem digitalen Bildungspass lassen sich die Nachweise sicher aufbewahren, verwalten und teilen.',
    'Der Bildungspass bietet Zusatzfunktionen wie die Suche nach Weiterbildungen.',
  ],
  requirements: [
    {
      title: 'Anforderungen an die Wallet-App',
      items: [
        { k: 'Nutzung', v: 'Benutzerfreundlich auch für leseungewohnte Personen: WCAG-Anforderungen wie Kontrast und Screenreader, grosse Schrift und einfacher Modus, mehrsprachig in de, fr, it und allenfalls en.' },
        { k: 'Inhaltlicher Standard', v: 'Eine Filterfunktion soll dafür sorgen, dass nur Zertifikate geladen werden, die dem inhaltlichen Standard entsprechen.' },
        { k: 'Technische Standards', v: 'Möglichst viele Standards für den internationalen Austausch bedienen, insbesondere Verifiable Credentials (SD-JWT VC) und Open Badges v3. Anschlussfähig an andere Wallets, insbesondere die E-ID. QR-Codes auch offline prüfbar.' },
        { k: 'Zertifikate hinzufügen', v: 'Mehrere Wege: QR-Code scannen, Download-Link, Badge als JSON oder Bilddatei, allenfalls automatische Zustellung durch die Bildungsplattform.' },
        { k: 'Vertrauenswürdige Aussteller', v: 'Ein Trust-Framework oder eine Registry muss erkennen lassen, wer vertrauenswürdig ausstellt, offen ist ein öffentlicher Verification-Service.' },
        { k: 'Zertifikatstypen', v: 'Unterscheidung zwischen verifizierten Zertifikaten mit Überprüfung der Lernergebnisse, verifizierten Teilnahmebestätigungen ohne Überprüfung und selbst erfassten, nicht bestätigten Zertifikaten.' },
        { k: 'Vorzeigen und Teilen', v: 'Alle oder einzelne Zertifikate teilen, über Bewerbungsplattformen, Social Media oder Messenger. Daraus ein druckbares PDF erzeugen, alles mit Consent-Flows.' },
        { k: 'Sicherheit', v: 'Dezentral nach dem SSI-Prinzip, lokale Verschlüsselung auf dem Gerät, Wiederherstellung bei Verlust oder Defekt, geklärte Ablage der Private Keys und Key-Rotation.' },
        { k: 'Weiterbildungen suchen', v: 'Integration der Datenbank weiterbildung.swiss, wünschenswert mit Vorschlägen abhängig von bereits erworbenen Kompetenzen.' },
        { k: 'Nacherfassung', v: 'Auch früher absolvierte Weiterbildungen sollen sichtbar sein, mit Verifizierung durch den Anbieter. Doppelungen erkennt das System.' },
        { k: 'Registrierung', v: 'Möglichst einfach, mit E-ID-Anbindung und einem Weg über die Handynummer für Personen ohne E-Mail.' },
      ],
    },
    {
      title: 'Anforderungen an die Ausstellungslösung',
      items: [
        { k: 'Anbieter mit Software', v: 'Für Anbieter mit LMS oder Kursverwaltung möglichst vollautomatisiert und ohne Zusatzaufwand, die Softwarehäuser bauen die standardkonforme Ausstellung ein.' },
        { k: 'Anbieter ohne Software', v: 'Wer mit Excel-Listen arbeitet, braucht einen eigenen Weg, der ohne Weitergabe von Kundendaten auskommt, ideal wäre ein lokales Programm.' },
        { k: 'Vollständigkeit', v: 'Die Lösung muss Felder für alle Elemente des inhaltlichen Standards enthalten.' },
        { k: 'Technische Standards', v: 'SD-JWT VC und Open Badges v3, anschlussfähig an andere Wallet-Lösungen, insbesondere die E-ID.' },
        { k: 'Eigendarstellung', v: 'Name und Logo des Anbieters sollen auf dem Badge und in der App sichtbar sein, gerade beim Teilen in sozialen Netzwerken.' },
        { k: 'Papier bleibt möglich', v: 'Es braucht weiterhin Papierzertifikat oder PDF mit Link oder QR-Code zur Verknüpfung mit dem Bildungspass.' },
        { k: 'Rückzug', v: 'Zertifikate müssen zurückgezogen werden können, einzeln und als Massen-Revocation.' },
        { k: 'Doppelungen', v: 'Die Lösung erkennt, wenn ein Zertifikat bereits erzeugt wurde.' },
        { k: 'Finanzierung', v: 'Zur Finanzierung die Zahl der Zertifikate je Anbieter erfassen oder eine Flatrate anbieten, über Wallet, Verifikationssystem oder Selbstdeklaration.' },
      ],
    },
  ],
  actors: [
    {
      role: 'Aussteller',
      items: [
        { name: 'Kursanbieter', note: 'EB Zürich, Klubschule Migros, Digicomp, HSLU, Lernwerkstatt' },
        { name: 'SVEB', note: 'Betreibt die Heidi-Instanz mit Cockpit, Issuer, Verifier und Schema-Bibliothek' },
      ],
    },
    {
      role: 'Holder',
      items: [
        { name: 'Teilnehmende', note: 'Sammeln Zertifikate im Bildungspass, Journal über alle Abschlüsse' },
        { name: 'Ausbildende', note: 'Weisen Qualifikationen gegenüber Betrieben nach' },
      ],
    },
    {
      role: 'Verifier',
      items: [
        { name: 'Arbeitgebende', note: 'Prüfen Qualifikationen im Bewerbungsprozess' },
        { name: 'Stellenportale', note: 'Binden die Prüfung in den Bewerbungsschritt ein' },
        { name: 'Branchenverbände', note: 'Prüfen Voraussetzungen für Zulassungen' },
      ],
    },
    {
      role: 'Governance',
      items: [
        { name: 'SVEB', note: 'Trägerschaft, Schema Template Library' },
        { name: 'eduQua', note: 'Qualitätslabel als Attribut im Nachweis' },
        { name: 'weiterbildung.swiss', note: 'Kursdaten, Ausbaustufe 2' },
      ],
    },
  ],
};

/**
 * Gesundheit. Ablauf der Referenzdemo demo.heidi-universe.ch/health
 * (Mandant «heidi-demo»), im Katalog als Anwendungsfall beschrieben.
 */
export const gesundheitUseCase = {
  id: 'gesundheit',
  externalDemo: HEALTH_DEMO,
  title: 'Von der Versicherung bis zur Apotheke',
  sector: 'Gesundheit',
  state: 'Demo, drei Stationen live',
  proposedBy: 'Heidi by Ubique · Referenzdemo',
  gapNote: 'Bedarf offen',
  summaryPlain:
    'Versicherung abschliessen, beim Online-Arzt ein Rezept erhalten und es in der Apotheke einlösen. Jede Station gibt einen Nachweis weiter, den die nächste prüft.',
  description:
    'Der Anwendungsfall zeigt eine Kette statt eines einzelnen Vorgangs. Die Krankenkasse prüft beim Vertragsabschluss die e-ID und stellt die Versichertenkarte als Verifiable Credential aus. Der Online-Arzt verlangt diese Karte zur Identifikation und stellt nach der Videosprechstunde ein digitales Rezept aus. Die Online-Apotheke prüft für ein rezeptpflichtiges Medikament beide Nachweise in einem Schritt, ein Proof-Scheme mit zwei Credential-Schemes. Weil jeder Nachweis in der Wallet der Patientin liegt, braucht keine der drei Stellen einen Datenaustausch mit den anderen. Das Rezept wandert über die Halterin, nicht über eine Schnittstelle.',
  flow: [
    { role: 'Holder · vorweisen', title: 'Versicherung abschliessen', text: 'Offerte wählen, Personalien per e-ID statt von Hand', cred: 'e-ID', kind: 'reuse', tag: 'Einstieg' },
    { role: 'Issuer · ausstellen', title: 'Versichertenkarte erhalten', text: 'Die Kasse stellt die Karte direkt in die Wallet aus', cred: 'Versichertenkarte', kind: 'reuse' },
    { role: 'Verifier · prüfen', title: 'Beim Online-Arzt anmelden', text: 'Die Praxis identifiziert über die Versichertenkarte', cred: 'Versichertenkarte', kind: 'reuse' },
    { role: 'Issuer · ausstellen', title: 'e-Rezept erhalten', text: 'Nach der Sprechstunde als Nachweis in die Wallet', cred: 'Digitales Rezept', kind: 'reuse' },
    { role: 'Verifier · prüfen', title: 'Apotheke: beides vorweisen', text: 'Rezept und Karte in einer Abfrage, dann Bestellung', cred: 'Rezept + Karte', kind: 'reuse' },
    { role: 'Lücke · keine Regelung', title: 'Einlösung nachführen', text: 'Ein eingelöstes Rezept muss entwertet werden, heute ungelöst', kind: 'gap', tag: 'Offen' },
  ],
  credentials: [
    { name: 'e-ID / Heidi-ID', issuer: 'fedpol (produktiv) · Heidi-Demo-ID in der Demo', schema: 'heidi-id-gw2ws v1.1.0', disclosed: 'Vorname, Name, Geburtsdatum, Porträt, Über 18', state: 'Wiederverwendet', tone: 'badge--live' },
    { name: 'Versichertenkarte', to: '/nachweise/versichertenkarte', issuer: 'Krankenversicherer (Demo: SampleSana)', schema: 'ehic-fgk79 v1.2.0', disclosed: 'Kartennummer, Versichertennummer, Institution, Gültigkeit', state: 'Demo live', tone: 'badge--pilot' },
    { name: 'Digitales Rezept', to: '/nachweise/e-rezept', issuer: 'Arztpraxis (Demo: Online Doktor AG)', schema: 'e-prescription-drdzl v3.5.0', disclosed: 'Medikament, Dosierung, Abgabemenge, verschreibende Praxis', state: 'Demo live', tone: 'badge--pilot' },
    { name: 'Abgabebestätigung der Apotheke', issuer: 'kein Aussteller deklariert', schema: ', ', disclosed: 'Einlösestatus des Rezepts', state: 'Zu entwickeln', tone: 'badge--open', to: '/gap-board' },
  ],
  actors: [
    {
      role: 'Aussteller',
      items: [
        { name: 'Krankenversicherer', note: 'Versichertenkarte beim Vertragsabschluss' },
        { name: 'Arztpraxis / Telemedizin', note: 'Digitales Rezept nach der Konsultation' },
        { name: 'fedpol', note: 'e-ID für die Identifikation' },
      ],
    },
    {
      role: 'Holder',
      items: [
        { name: 'Versicherte Person', note: 'Hält Karte und Rezept in der Wallet und gibt beides einzeln frei' },
        { name: 'Angehörige', note: 'Abholung für Dritte, heute nicht abgebildet' },
      ],
    },
    {
      role: 'Verifier',
      items: [
        { name: 'Arztpraxis', note: 'Prüft die Versichertenkarte zur Identifikation' },
        { name: 'Apotheke und Versandapotheke', note: 'Prüft Rezept und Karte in einer Abfrage' },
        { name: 'Leistungserbringer', note: 'Prüfen die Deckung vor der Behandlung' },
      ],
    },
    {
      role: 'Governance',
      items: [
        { name: 'BAG / Swissmedic', note: 'Regeln für rezeptpflichtige Abgaben' },
        { name: 'DVS AGr iSVC', note: 'Inhaltsstandardisierung, sobald der Nachweis staatlich wird' },
        { name: 'eHealth Suisse', note: 'Anschluss an das elektronische Patientendossier' },
      ],
    },
  ],
};


/**
 * Betreibungsauskunft. Ablauf gemäss der Darstellung CredentialHub · BRA
 * Schweiz und der Demo unter /bra.
 */
export const betreibungUseCase = {
  id: 'betreibungsauskunft',
  processId: 'bra',
  title: 'Betreibungsauskunft digital beziehen',
  sector: 'Finanzen',
  state: 'Demo. Ausstellung und Prüfung live',
  proposedBy: 'BRA.CH · Betreibungsämter über den CredentialHub',
  gapNote: 'Bedarf offen',
  summaryPlain:
    'Den Betreibungsregisterauszug im Portal bestellen und als digitalen Nachweis plus PDF in die '
    + 'Wallet bekommen, statt ihn als Papier oder PDF weiterzureichen.',
  description:
    'Der Auszug wird heute über ein Kantonsportal oder EasyGov bestellt, bezahlt und als PDF '
    + 'geliefert. Im digitalen Ablauf kommt derselbe Auszug zusätzlich als Verifiable Credential in '
    + 'die Wallet, mit dem PDF als Beilage. Wer ihn verlangt. Immobilienverwaltung, Arbeitgeberin, '
    + 'Bank, prüft die Signatur des Betreibungsamts, statt einem weitergeleiteten PDF zu vertrauen '
    + 'und sieht nur die Attribute, welche die haltende Person freigibt. Meist genügen die Zahl der '
    + 'Einträge und das Ausstellungsdatum.',
  flow: [
    { role: 'Holder', title: 'Produkt wählen', text: 'Kantonsportal oder EasyGov, Betreibungskreis bestimmen', tag: 'Einstieg' },
    { role: 'Holder · vorweisen', title: 'Identifizieren', text: 'AGOV 300 oder e-ID statt Ausweiskopie', cred: 'e-ID', kind: 'reuse' },
    { role: 'Holder', title: 'Antrag und Gebühr', text: 'Daten bestätigen, Vorkasse auslösen, Quittung erhalten', tag: 'Bestellung' },
    { role: 'Aussteller', title: 'Registerauskunft einholen', text: 'Der Orchestrator bestimmt das Amt und holt die Auskunft', tag: 'Registerabfrage', kind: 'new' },
    { role: 'Aussteller', title: 'VC und PDF erzeugen', text: 'Auszug prüfen, Schema validieren, Nachweis ausstellen', cred: 'Betreibungsregisterauszug', kind: 'new' },
  ],
  credentials: [
    { name: 'e-ID', to: '/nachweise/e-id', issuer: 'fedpol', schema: 'Inhalt nach Art. 15 BGEID', disclosed: 'Vorname, Name, Geburtsdatum', state: 'Wiederverwendet', tone: 'badge--live' },
    { name: 'Betreibungsregisterauszug', to: '/nachweise/betreibungsauszug', demo: '/bra', issuer: 'Kantonales Betreibungsamt · über BRA.CH', schema: 'betreibungsregisterauskunft-r63ik v2.2.0', disclosed: 'Einträge, Verlustscheine, Konkursverfahren, Ausstellungsdatum', state: 'Demo live', tone: 'badge--live' },
    { name: 'Zahlungsquittung', issuer: 'Verrechnungsservice des Portals', schema: ', ', disclosed: 'Bestellreferenz, Betrag, Datum', state: 'Heute nur als Beleg', tone: 'badge--planned' },
  ],
  actors: [
    {
      role: 'Aussteller',
      items: [
        { name: 'Kantonale Betreibungsämter', note: 'Liefern die Registerauskunft je Betreibungskreis' },
        { name: 'BRA.CH · CredentialHub', note: 'Orchestriert Bestellung, Zahlung und Ausstellung' },
        { name: 'DVS4U Issuer', note: 'Erzeugt VC und PDF' },
      ],
    },
    {
      role: 'Holder',
      items: [
        { name: 'Privatperson', note: 'Bestellt den Auszug über sich selbst und hält ihn in der Wallet' },
        { name: 'Unternehmen', note: 'Gleicher Ablauf über EasyGov' },
      ],
    },
    {
      role: 'Verifier',
      items: [
        { name: 'Immobilienverwaltung', note: 'Prüft die Bonität bei der Wohnungsbewerbung' },
        { name: 'Arbeitgebende und Banken', note: 'Verlangen den Auszug bei Anstellung oder Kredit' },
      ],
    },
    {
      role: 'Governance',
      items: [
        { name: 'AG iSVC', note: 'Definiert die Attribute. 3. Workshop Betreibungsregisterauszug' },
        { name: 'BJ. Verifier-Register', note: 'Abfragezwecke registrierungspflichtig' },
        { name: 'eCH / I14Y', note: 'Schema-Publikation und Versionierung' },
      ],
    },
  ],
};

export const useCases = {
  wohnungsmiete: useCase,
  bildungsnachweise: bildungsnachweisUseCase,
  gesundheit: gesundheitUseCase,
  betreibungsauskunft: betreibungUseCase,
};

export function getUseCase(id) {
  return useCases[id];
}

export const issuerGaps = [
  {
    owner: 'ASTRA / Strassenverkehrsämter',
    name: 'Fahrzeugausweis',
    credential: 'fahrzeugausweis',
    schema: 'ch.schema.fahrzeugausweis.v1 (Arbeitsbezeichnung)',
    score: 94,
    text: 'Fahrzeughalterschaft und Zulassung, fällt bei der Immatrikulation ohnehin an.',
    meta: '2 Anwendungsfälle · ~50 000 p.a.',
  },
  {
    owner: 'SVV / Motorfahrzeugversicherer',
    name: 'Versicherungsnachweis',
    credential: 'versicherungsnachweis',
    schema: 'ch.schema.versicherungsnachweis.v1 (Arbeitsbezeichnung)',
    score: 88,
    text: 'Deckungsbestätigung für Immatrikulation und Schadenabwicklung, heute per Formular.',
    meta: '2 Anwendungsfälle · ~120 000 p.a.',
  },
  {
    owner: 'Arbeitgebende · Lohnbuchhaltung Abacus, Bexio',
    name: 'Anstellungsbestätigung',
    credential: 'anstellungsbestaetigung',
    schema: 'ch.schema.anstellungsbestaetigung.v1 (Arbeitsbezeichnung)',
    score: 62,
    text: 'Arbeitgeberin, Pensum und Eintrittsdatum. Die Angaben liegen in der Lohnbuchhaltung und '
      + 'sind über swissdec bereits standardisiert.',
    meta: '3 blockierte Anwendungsfälle',
    to: '/use-cases/wohnungsmiete',
  },
  {
    owner: 'Banken',
    name: 'Einkommens- und Kontobestätigung',
    credential: 'einkommensbestaetigung',
    schema: 'ch.schema.einkommensbestaetigung.v1 (Arbeitsbezeichnung)',
    score: 54,
    text: 'Regelmässige Zahlungseingänge und Saldo. Die Bank kann nur bestätigen, was über das Konto '
      + 'läuft, das Arbeitsverhältnis sieht sie nicht.',
    meta: '1 blockierter Anwendungsfall',
    to: '/use-cases/wohnungsmiete',
  },
  {
    owner: 'Kantonale Gesundheitsbehörden',
    name: 'Berufsausübungsbewilligung',
    credential: 'berufsausuebungsbewilligung',
    schema: 'noch kein VCT · Attributset als Umsetzungsvorschlag',
    score: 78,
    text: 'Die Bewilligung, einen Gesundheitsberuf in eigener fachlicher Verantwortung auszuüben. '
      + 'Die Daten liegen in MedReg, PsyReg, GesReg und NAREG und sind dort teilweise öffentlich.',
    meta: '4 Anwendungsfälle · Attributset vorgeschlagen',
  },
  {
    owner: 'Swissmedic · Kantone · Aufsichtsbehörden',
    name: 'Betriebsbewilligung',
    credential: 'betriebsbewilligung',
    schema: 'noch kein VCT · Attributset als Umsetzungsvorschlag',
    score: 46,
    text: 'Die Bewilligung, einen Betrieb zu führen. Blockiert durch eine Grundsatzfrage: der Nachweis '
      + 'gehört einer Firma, und organisationale Wallets sind für swiyu nicht geklärt.',
    meta: '3 Anwendungsfälle · Voraussetzung offen',
  },
];

export const verifierGaps = [
  {
    name: 'Mitarbeitendenausweis',
    credential: 'mitarbeitendenausweis',
    text: 'Wird von ersten Firmen ausgestellt. Gesucht: Zutrittssysteme, Kantinen, Partnerrabatte.',
    meta: '2 Verifier registriert · 6 nötig',
  },
  {
    name: 'Ausbildungsnachweis (SVEB)',
    credential: 'ausbildungsnachweis',
    text: 'Kursanbieter stellen aus, der Bildungspass sammelt. Gesucht: Arbeitgebende, Stellenportale und Branchenverbände als Prüfstellen.',
    meta: '1 Verifier registriert · Pilot',
    to: '/use-cases/bildungsnachweise',
  },
  {
    name: 'Vereins- und Mitgliederausweis',
    text: 'Niederschwelliger Einstieg für Verbände. Gesucht: Anlagen, Events, Partnerangebote.',
    meta: '0 Verifier registriert',
  },
];

export function getCredential(id) {
  return credentials.find((c) => c.id === id);
}

/*
 * Diese Ausgabe des Katalogs kommt ohne Live-Demos. Verweise auf Demo-Seiten
 * und Demo-Umgebungen werden hier zentral entfernt, damit die Daten selbst
 * mit dem Original vergleichbar bleiben.
 */
const OHNE_DEMO = ['/demos', '/wallet', '/ar-wohnsitz', '/sveb', '/health', '/bra'];
const istDemo = (v) => typeof v === 'string' && (OHNE_DEMO.includes(v) || OHNE_DEMO.some((d) => v === `#${d}`) || v.includes('demo.heidi-universe.ch'));
const ohneDemos = (o) => {
  if (Array.isArray(o)) { o.forEach(ohneDemos); return; }
  if (!o || typeof o !== 'object') return;
  for (const k of Object.keys(o)) {
    if (k === 'demo' || k === 'externalDemo') delete o[k];
    else if ((k === 'to' || k === 'url' || k === 'href') && istDemo(o[k])) delete o[k];
    else ohneDemos(o[k]);
  }
};
[credentials, useCase, bildungsnachweisUseCase, gesundheitUseCase].forEach(ohneDemos);
