/**
 * DVS4U. Inhalte für die Erklärseite.
 *
 * Quellen:
 *  - Umsetzungsplan Digitale Verwaltung Schweiz, Massnahme «Behördenübergreifende
 *    digitale Identifikation etablieren», Leistung INM3081 (abgerufen 30.09.2026)
 *  - Schaubilder «Vertrauensinfrastruktur Bund» und «Behördenprozess mit
 *    digitalen Nachweisen (VC)»
 */

export const DVS4U_LINK =
  'https://www.digitale-verwaltung-schweiz.ch/umsetzungsplan/projekte/'
  + 'behoerdenuebergreifende-digitale-identifikation-etablieren#INM3081';

export const INTRO = {
  eyebrow: 'Leistung INM3081 · Umsetzungsplan DVS',
  title: 'DVS4U, digitale Nachweise für Kantone und Gemeinden',
  lead:
    'Der Bund baut die Vertrauensinfrastruktur und gibt die Wallet heraus. Was er nicht baut, '
    + 'ist die Software, mit der eine Gemeinde oder ein Kanton ihre eigenen Nachweise ausstellt '
    + 'und prüft. Genau diese Lücke füllt DVS4U.',
  goal:
    'Entwicklung einer an Schweizer Behörden angepassten Lösung für die Verwaltung digitaler '
    + 'Nachweise, um SSI-Wallets effizient zu nutzen.',
  description:
    'DVS4U ermöglicht Kantonen und Gemeinden das Erstellen, Verwalten und Prüfen von digitalen '
    + 'Nachweisen (VC).',
};

/** Steckbrief aus dem Umsetzungsplan. */
export const FACTS = [
  ['Leistung', 'INM3081. Teil der Massnahme «Behördenübergreifende digitale Identifikation etablieren»'],
  ['Reifegrad', 'Minimum Viable Product, aktive Entwicklungsphase'],
  ['Vorgeschichte', 'Baut auf den Erkenntnissen des Proof of Concept TG4U auf'],
  ['Leistungsverantwortung', 'Kanton Thurgau'],
  ['Endtermin', '30.09.2026'],
  ['Veröffentlichung', 'Nach Fertigstellung als Open Source für interessierte Akteure'],
];

export const SERVICES = [
  {
    title: 'Erstellen und Verwalten',
    text: 'Digitale Nachweise definieren, ausstellen und über ihren Lebenszyklus führen,'
      + ' inklusive Widerruf.',
  },
  {
    title: 'Prüfen',
    text: 'Vorgewiesene Verifiable Credentials entgegennehmen und gegen die Vertrauensinfrastruktur '
      + 'des Bundes prüfen.',
  },
  {
    title: 'Offen bereitstellen',
    text: 'Die Lösung wird als Open Source veröffentlicht, damit weitere Gemeinden und Kantone sie '
      + 'übernehmen statt neu zu bauen.',
  },
];

/**
 * Schaubild 1 und 2: dieselbe Anordnung, einmal mit der e-ID des Bundes,
 * einmal mit den Bausteinen, die DVS4U beisteuert.
 */
export const ECOSYSTEM = {
  centreLabel: 'Vertrauensinfrastruktur',
  centreNote: 'Bund',
  leftLabel: 'Ökosystem',
  leftNote: 'ausstellende Akteure',
  rightLabel: 'Ökosystem',
  rightNote: 'überprüfende Akteure',

  wallet: { title: 'Wallet-App', badge: 'swiyu', tone: 'crimson' },
  register: { title: 'Register', badge: 'swiyu', tone: 'plum' },

  stages: [
    {
      id: 'eid',
      title: 'Die e-ID des Bundes',
      text:
        'fedpol stellt die e-ID aus, sie liegt in der swiyu Wallet-App und wer sie prüfen will, '
        + 'nutzt die Check-App. Alles, was es dafür braucht, kommt vom Bund.',
      issuer: { title: 'e-ID Issuer', badge: 'fedpol', tone: 'red' },
      verifier: { title: 'Check-App', badge: 'swiyu', tone: 'teal' },
      carried: 'e-ID',
    },
    {
      id: 'vc',
      title: 'Alle anderen Nachweise im Ambitionsniveau 2',
      text:
        'Für eine Wohnsitzbestätigung oder einen Betreibungsregisterauszug gibt es keinen Issuer '
        + 'des Bundes und keine Check-App. An diese Stellen tritt DVS4U, dieselbe Infrastruktur, '
        + 'andere Software davor und dahinter.',
      issuer: { title: 'VC Issuer', badge: 'DVS4U', tone: 'navy' },
      verifier: { title: 'VC Verifier', badge: 'DVS4U', tone: 'navy' },
      carried: 'VC',
    },
  ],
};

/** Schaubild 3: der Behördenprozess mit digitalen Nachweisen. */
export const PROCESS = {
  title: 'Behördenprozess',
  subtitle: 'Mit digitalen Nachweisen (VC)',
  leftLabel: 'IT-Infrastruktur',
  leftNote: 'Behörde',
  rightLabel: 'Vertrauensinfrastruktur',
  rightNote: 'Bund',

  fachprozess: {
    title: 'Fachprozess',
    channels: [
      'Schalter (Physical Interaction)',
      'Professional GUI',
      'Web Portal',
      'Public API',
    ],
    core: 'Business Application',
  },

  dvs4u: {
    title: 'DVS4U',
    cockpit: 'DVS4U Cockpit',
    parts: ['API', 'VC Issuer', 'VC Verifier', 'Webcomponents'],
  },

  trust: [
    { title: 'Wallet-App', badge: 'swiyu', tone: 'crimson' },
    { title: 'Register', badge: 'swiyu', tone: 'plum' },
  ],

  note:
    'Der Fachprozess bleibt, wo er ist, am Schalter, im Portal, in der Fachanwendung. DVS4U wird '
    + 'über API und Webcomponents integriert und übernimmt Ausstellung und Prüfung von Verifiable '
    + 'Credentials. Das Cockpit ist die Oberfläche für die Sachbearbeitung.',
};

export const CONTEXT = [
  {
    title: 'Was der Bund liefert',
    text: 'Die Vertrauensinfrastruktur swiyu, die Wallet-App, das Basisregister und die e-ID. '
      + 'Das ist die gemeinsame Grundlage, auf der alle aufsetzen.',
  },
  {
    title: 'Was fehlt ohne DVS4U',
    text: 'Jede Organisation im Ambitionslevel 2 (Gemeinden, Kantone, Bundesämter und '
      + 'öffentlich rechtliche Körperschaften) müsste Issuer und Verifier selbst beschaffen '
      + 'oder entwickeln.',
  },
  {
    title: 'Wie es im Katalog zusammenkommt',
    text: 'Die Nachweise im Ambitionsniveau 2 entstehen genau auf diesem Weg: Inhalt von der '
      + 'Arbeitsgruppe iSVC standardisiert, Ausstellung über eine Lösung wie DVS4U.',
  },
];

/**
 * Herkunft: TG4U, DVS4U und Heidi4Gov.
 * Quellen: Projektseite INM3081 der DVS, Repository TG4U auf GitHub (Apache 2.0),
 * Medienmitteilung Kanton Thurgau vom 24.09.2025, Präsentation «Heidi4Gov Kantone» (Ubique).
 */
export const ORIGIN = {
  title: 'Von TG4U zu DVS4U',
  lead:
    'DVS4U ist die Referenzarchitektur und die Codebasis aus dem Projekt TG4U. Der Kanton Thurgau '
    + 'hat TG4U als Proof of Concept mit Ubique entwickelt. Mit Unterstützung der Digitalen Verwaltung '
    + 'Schweiz entstanden daraus ein Minimum Viable Product und ein Blueprint, damit Kantone und '
    + 'Gemeinden nicht neu bauen müssen.',
  steps: [
    {
      label: 'TG4U',
      title: 'Proof of Concept im Kanton Thurgau',
      text: 'Wohnsitzbestätigung als digitaler Nachweis, ausgestellt und geprüft über swiyu. '
        + '2025 mit dem ersten Preis am 24. eGovernment Wettbewerb in Berlin ausgezeichnet.',
    },
    {
      label: 'DVS4U',
      title: 'Referenzarchitektur und Codebasis',
      text: 'Leistung INM3081 im Umsetzungsplan der DVS. Platform API, Issuer, Verifier, '
        + 'Signierdienst und Cockpit als Container, dazu ein Helm Chart. Veröffentlicht als Open Source '
        + 'unter Apache 2.0.',
    },
    {
      label: 'Betrieb',
      title: 'Betriebene Lösung als Dienstleistung',
      text: 'Der Code allein ist noch kein Dienst. Betriebsanbieter, zum Beispiel Heidi4Gov von Ubique, '
        + 'stellen DVS4U betrieben, gesichert und unterstützt bereit.',
    },
  ],
  links: [
    {
      label: 'Projektseite INM3081 «DVS4U» bei der DVS',
      source: 'Digitale Verwaltung Schweiz',
      url: 'https://www.digitale-verwaltung-schweiz.ch/umsetzungsplan/projekte/behoerdenuebergreifende-digitale-identifikation-etablieren',
    },
    {
      label: 'Umsetzungsplan DVS 2026 (PDF)',
      source: 'Digitale Verwaltung Schweiz',
      url: 'https://www.digitale-verwaltung-schweiz.ch/application/files/8317/6163/7496/Umsetzungsplan_2026_27._Oktober_2025_Webversion.pdf',
    },
    {
      label: 'Factsheet Grundlagen: e-ID und Vertrauensinfrastruktur (PDF)',
      source: 'Digitale Verwaltung Schweiz',
      url: 'https://www.digitale-verwaltung-schweiz.ch/application/files/1117/7306/1612/e-ID_Factsheet-1-Grundlagen.pdf',
    },
    {
      label: 'Quellcode TG4U auf GitHub',
      source: 'Amt für Informatik Kanton Thurgau',
      url: 'https://github.com/Amt-fur-Informatik-Kanton-Thurgau/TG4U',
    },
    {
      label: 'Thurgauer bei eGovernment Wettbewerb ausgezeichnet',
      source: 'Kanton Thurgau',
      url: 'https://www.tg.ch/news.html/485/news/76015',
    },
  ],
};

export const HEIDI4GOV = {
  eyebrow: 'Betrieb als Dienstleistung',
  title: 'Wer die Lücke zum Betrieb schliesst',
  lead:
    'Das Repository von TG4U hält selbst fest, dass es so nicht produktiv betrieben werden soll. Es '
    + 'fehlen Anmeldung über einen Identity Proxy, Berechtigungen und ein Signierdienst mit HSM. '
    + 'Jeder Kanton, jede Gemeinde und jedes Amt müsste das selbst aufbauen und betreiben. '
    + 'Betriebsangebote schliessen diese Lücke. Ein Beispiel ist Heidi4Gov von Ubique, das allen Akteuren '
    + 'im Ambitionslevel 2 eine fertige Lösung anbietet. Die folgenden Angaben beschreiben dieses Angebot.',
  audience: ['Kantone', 'Gemeinden', 'Bundesämter', 'Öffentlich rechtliche Körperschaften'],
  hosting:
    'Heidi4Gov: gehostet in der Schweiz, vom physischen Server bis zur Lösung bei Ubique.',
  parts: [
    { title: 'Heidi Cockpit', text: 'Oberfläche für Schemas, Ausstellung, Prüfung, Benutzer und Rollen.' },
    { title: 'Web Components', text: 'Bausteine für QR-Code und Ablauf, direkt im eigenen Portal einsetzbar.' },
    { title: 'Issuer und Verifier Services', text: 'Ausstellen und Prüfen über APIs, angebunden an swiyu.' },
    { title: 'Heidi Wallet App und SDK', text: 'Eigene Wallet und SDK, konform mit eIDAS 2.0.' },
  ],
  initial: [
    'Setup des Mandanten und Onboarding ins Vertrauensregister',
    'Standardisierte Schemas, zum Beispiel Wohnsitzbestätigung, inklusive CI/CD für Schemas',
    'Einrichtung von Administration und Rollen, Schulung der Administratorinnen und Administratoren',
    'Einrichtung der APIs für das Portal und Dokumentation für Lieferanten',
  ],
  operation: [
    'Second und Third Level Support für den Kanton, der seine Kunden, Lieferanten und Gemeinden selbst betreut',
    'Support durch Ubique während der Bürozeiten',
    'Proaktives Monitoring der Systemkomponenten rund um die Uhr',
    'Supportschnittstelle zum swiyu Programm durch Ubique',
    'Zweimal jährlich Infoveranstaltung zu Neuerungen und Aufnahme von Verbesserungen ins Produkt',
  ],
  link: { label: 'heidi-universe.ch', url: 'https://heidi-universe.ch' },
  note: 'Angaben des Anbieters. VIANDAR Consulting berät unabhängig von einzelnen Anbietern.',
};

/**
 * Onboarding in swiyu, Schritt für Schritt: was der Kanton tut und was Heidi4Gov
 * als technischer Organisator übernimmt. Stand 16.11.2026.
 * Quellen: swiyu.admin.ch (Loslegen, Registrierung in der Vertrauensinfrastruktur),
 * swiyu Sandbox auf eid.admin.ch, Cookbook «Onboarding the swiyu Base & Trust Registry».
 */
export const ONBOARDING_CONTACT = 'contact@heidi-universe.ch';

export const ONBOARDING = {
  title: 'Onboarding in swiyu mit einem technischen Dienstleister',
  lead:
    'Diese Anleitung zeigt, welche Schritte der Kanton selbst macht und welche ein technischer Dienstleister als '
    + 'Organisator übernimmt. Antragsformulare zum Herunterladen gibt es weder für die Sandbox noch für die '
    + 'Produktion. Die Registrierung läuft online im swiyu Service Portal.',
  status: 'Stand 16.11.2026. Die Sandbox ist offen und gratis. Die Produktion ist laut Bund noch nicht verfügbar.',
  roles: {
    kanton: 'Kanton',
    heidi: 'Dienstleister',
  },
  phases: [
    {
      id: 'start',
      title: 'Vorbereitung',
      steps: [
        {
          who: 'kanton',
          title: 'Anwendungsfall und Ansprechperson festlegen',
          text: 'Welcher Nachweis soll ausgestellt oder geprüft werden, zum Beispiel die Wohnsitzbestätigung. '
            + 'Verantwortliche Stelle, Ansprechperson und UID-Nummer der Behörde bereitlegen.',
        },
        {
          who: 'kanton',
          title: 'Dienstleister wählen und melden',
          text: 'Meldung an den gewählten Dienstleister, zum Beispiel Heidi4Gov unter contact@heidi-universe.ch, mit Behörde, UID-Nummer, Ansprechperson '
            + '(Name, Funktion, E-Mail, Telefon), Anwendungsfall und gewünschtem Start.',
          mail: true,
        },
        {
          who: 'heidi',
          title: 'Kick-off und Mandant einrichten',
          text: 'Der Dienstleister bespricht Ablauf, Rollen und Zugänge mit dem Kanton, richtet den Mandanten im '
            + 'Cockpit des Dienstleisters ein und bereitet das Schema vor, wo möglich ein standardisiertes.',
        },
      ],
    },
    {
      id: 'sandbox',
      title: 'Sandbox: testen',
      note: 'Heute verfügbar. Einträge in den Testregistern sind gratis.',
      steps: [
        {
          who: 'kanton',
          title: 'Organisation im Service Portal der Sandbox erfassen',
          text: 'Die Behörde meldet sich im swiyu Service Portal der Sandbox mit einem eigenen Konto an und '
            + 'erfasst ihre Organisation. Wie der Dienstleister für die technischen Schritte Zugriff erhält, wird im '
            + 'Kick-off vereinbart.',
          links: [{ label: 'swiyu Service Portal Sandbox', url: 'https://portal.trust-infra.swiyu-int.admin.ch/' }],
        },
        {
          who: 'heidi',
          title: 'APIs abonnieren und DID im Basisregister eintragen',
          text: 'Der Dienstleister abonniert für den Kanton die Schnittstellen im API Self-Service-Portal, erzeugt die '
            + 'DID mit der DID Toolbox und lädt sie ins Basisregister.',
          links: [
            { label: 'Cookbook Onboarding Base & Trust Registry', url: 'https://swiyu-admin-ch.github.io/cookbooks/onboarding-base-and-trust-registry/' },
          ],
        },
        {
          who: 'kanton',
          title: 'Profilprüfung für das Vertrauensregister bestätigen',
          text: 'Der Kanton startet die Profilprüfung im Service Portal, kontrolliert die Angaben der Organisation '
            + 'und lässt sie durch die zeichnungsberechtigten Personen bestätigen. Erst mit diesem Eintrag '
            + 'zeigt die swiyu Wallet den Kanton als geprüfte Organisation an.',
        },
        {
          who: 'heidi',
          title: 'Besitznachweis einreichen und Dienste verbinden',
          text: 'Der Dienstleister signiert den Besitznachweis (Proof of Possession) für die DID, verbindet Issuer und '
            + 'Verifier mit swiyu und hinterlegt das Schema.',
        },
        {
          who: 'heidi',
          title: 'Testnachweise ausstellen und prüfen',
          text: 'Mit der swiyu Sandbox Wallet werden Testnachweise ausgestellt und geprüft. Der Dienstleister schult die '
            + 'Administratorinnen und Administratoren des Kantons im Cockpit des Dienstleisters.',
          links: [{ label: 'swiyu Sandbox', url: 'https://www.eid.admin.ch/en/sandbox-e' }],
        },
        {
          who: 'kanton',
          title: 'Fachliche Abnahme',
          text: 'Der Kanton testet den Ablauf mit seinen Fachstellen und gibt ihn für die Produktion frei.',
        },
      ],
    },
    {
      id: 'prod',
      title: 'Produktion: live gehen',
      note: 'Noch nicht verfügbar. Die Schritte gelten, sobald der Bund die Produktion öffnet.',
      steps: [
        {
          who: 'kanton',
          title: 'Zugang als öffentlich-rechtliche Körperschaft beantragen',
          text: 'Behörden von Bund, Kantonen und Gemeinden sind von den Gebühren befreit. Das Gesuch geht über '
            + 'ein Mailformular an das Bundesamt für Justiz. Der Bund stellt das Formular später bereit.',
          links: [{ label: 'Registrierung in der Vertrauensinfrastruktur', url: 'https://swiyu.admin.ch/de/hilfe-registrierung-vertrauensinfrastruktur' }],
        },
        {
          who: 'kanton',
          title: 'Organisation produktiv registrieren',
          text: 'Wie in der Sandbox, jetzt im produktiven Service Portal: Organisation erfassen und die '
            + 'Profilprüfung durch die zeichnungsberechtigten Personen bestätigen.',
        },
        {
          who: 'heidi',
          title: 'Produktive DIDs und Dienste aufsetzen',
          text: 'Der Dienstleister erzeugt die produktiven DIDs mit Schlüsseln im HSM, trägt sie ein, reicht den '
            + 'Besitznachweis ein und schaltet Issuer und Verifier in der Schweiz gehostet produktiv.',
        },
        {
          who: 'heidi',
          title: 'Portal anbinden',
          text: 'Der Dienstleister richtet die APIs für das Portal des Kantons ein und stellt die Dokumentation für '
            + 'dessen Lieferanten bereit.',
        },
        {
          who: 'kanton',
          title: 'Live gehen und betreiben',
          text: 'Der Kanton schaltet den Nachweis für die Bevölkerung frei und betreut seine Kunden, Lieferanten '
            + 'und Gemeinden selbst. Der Dienstleister leistet Second und Third Level Support und überwacht die Systeme '
            + 'rund um die Uhr.',
        },
      ],
    },
  ],
  sources: [
    { label: 'swiyu: Loslegen', url: 'https://swiyu.admin.ch/de/loslegen' },
    { label: 'swiyu: Registrierung in der Vertrauensinfrastruktur', url: 'https://swiyu.admin.ch/de/hilfe-registrierung-vertrauensinfrastruktur' },
    { label: 'swiyu Sandbox', url: 'https://www.eid.admin.ch/en/sandbox-e' },
    { label: 'Cookbook Onboarding Base & Trust Registry', url: 'https://swiyu-admin-ch.github.io/cookbooks/onboarding-base-and-trust-registry/' },
  ],
};
