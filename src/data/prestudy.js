/**
 * Swiss Ecosystem Discovery Catalog. Inhalte der Vorstudie.
 *
 * Quelle: «Pre-Study: Swiss Ecosystem Discovery Catalog», Juni 2026, 
 * Vorstudie zur Entwicklung eines Use-Case- und Credential-Katalogs für das
 * Schweizer Ökosystem verifizierbarer Daten (vormals «VC Catalog»).
 *
 * Die Texte sind sinngemäss ins Deutsche gefasst. Jedes Element trägt einen
 * Verweis auf die Stelle im Prototyp, an der es sichtbar wird.
 */

export const HEAD = {
  eyebrow: 'Vorstudie · Juni 2026',
  title: 'Swiss Ecosystem Discovery Catalog',
  lead:
    'Kein zusätzliches Register, sondern die zentrale Drehscheibe für das Schweizer Ökosystem '
    + 'verifizierbarer digitaler Nachweise. Sie fungiert als Koordinations-, Discovery- und '
    + 'Transparenzplattform. Damit macht sie Anwendungsfälle, Angebot und Nachfrage, die '
    + 'beteiligten Akteure, Governance-Bedingungen sowie Wiederverwendungsmöglichkeiten über '
    + 'alle Ambitionsniveaus hinweg sichtbar.',
};

export const PREMISE = {
  title: 'Warum es diese Schicht braucht',
  text:
    'Mit der für das erste Halbjahr 2027 geplanten Inbetriebnahme von swiyu sind die '
    + 'technischen Grundlagen da. Was fehlt, ist Transparenz: welche Nachweise bereits '
    + 'ausgestellt werden und welche zusätzlich nachgefragt wären, wer sie ausstellt oder '
    + 'prüft, welche Governance-Bedingungen gelten, wo Wiederverwendung möglich ist und wo '
    + 'koordiniertes Handeln nötig wird. Ohne diese Schicht bleibt die Entwicklung '
    + 'fragmentiert, schwer navigierbar und schwer skalierbar.',
  boundary:
    'Der Katalog erzeugt und verwaltet selbst keine autoritativen Daten, keine Schemas und '
    + 'keine Vertrauensentscheide. Er föderiert die massgebenden Quellen und setzt sie in den '
    + 'Zusammenhang eines Anwendungsfalls. Schema-Erstellung und Schema-Lebenszyklus bleiben '
    + 'bei I14Y, den eCH-Prozessen und den anerkannten sektoriellen Stellen.',
};

/** Die fünf Kernfunktionen des MVP, mit ihrem Ort im Prototyp. */
export const MVP = [
  {
    n: '1',
    title: 'Bedarf und Angebot signalisieren',
    text: 'Offener Bedarf wird als strukturiertes Angebot an mögliche Aussteller formuliert.',
    to: '/gap-board',
    linkLabel: 'Was fehlt',
  },
  {
    n: '2',
    title: 'Vom Bedarf zur Standardisierung',
    text: 'Anwendungsfälle und Schemas reifen unterschiedlich, beide Wege werden sichtbar und '
      + 'dort verbunden, wo sie voneinander abhängen.',
    to: '/standardisierung',
    linkLabel: 'Wie ein Schema entsteht',
  },
  {
    n: '3',
    title: 'Strukturierte Use-Case-Einträge',
    text: 'Anwendungsfälle mit Ablauf, beteiligten Nachweisen, Akteuren und Governance-Kontext '
      + 'statt loser Beschreibungen.',
    to: '/use-cases/wohnungsmiete',
    linkLabel: 'Anwendungsfälle',
  },
  {
    n: '4',
    title: 'Bestehende und fehlende Nachweise',
    text: 'Was heute ausgestellt wird, was im Aufbau ist und was schlicht fehlt, in derselben '
      + 'Übersicht.',
    to: '/nachweise',
    linkLabel: 'Nachweise im Katalog',
  },
  {
    n: '5',
    title: 'Auffinden von Ausstellern und Prüfstellen',
    text: 'Je Nachweis: wer ihn ausstellt, wer ihn akzeptiert und unter welchen Bedingungen.',
    to: '/gap-board',
    linkLabel: 'Was fehlt',
  },
];


/** Die vier Teile des konzeptionellen Modells plus die Rollen. */
export const PARTS = [
  {
    id: 'P1',
    title: 'Entscheidungskontext',
    sub: 'Vertrauensdomänen und Anwendungsfälle',
    text: 'Rechtsgrundlage, Governance-Regeln, Haftung und Vertrauensanker und die konkreten '
      + 'Interaktionen, in denen verifizierbare Daten ausgetauscht werden.',
    catalog: 'Der Katalog macht Anwendungsfälle und ihren Vertrauenskontext auffindbar.',
    to: '/use-cases/betreibungsauskunft',
    linkLabel: 'Anwendungsfälle',
  },
  {
    id: 'P2',
    title: 'Vertrauensauflösung',
    sub: 'Wie eine Prüfstelle zum Ja kommt',
    text: 'Anerkennung der Ausstellerin, Registerverweise, Statusmechanismen und '
      + 'Richtlinien-Einschränkungen, in der Schweiz über Base Registry und Trust Registry.',
    catalog: 'Der Katalog macht Vertrauensrahmen, Registerverweise und Anerkennungslogik sichtbar.',
    to: '/nachweise/betreibungsauszug',
    linkLabel: 'Governance und Vertrauen',
  },
  {
    id: 'P3',
    title: 'Semantische Schicht',
    sub: 'Claims und Credential-Schemas',
    text: 'Was ein Nachweis bedeutet: die einzelnen Aussagen und die Struktur, die sie trägt,'
      + ' abgestimmt über eCH, I14Y und sektorielle Datenmodelle.',
    catalog: 'Der Katalog macht Schemas vergleichbar, wiederverwendbar und Lücken erkennbar.',
    to: '/standardisierung',
    linkLabel: 'Standardisierung',
  },
  {
    id: 'P4',
    title: 'Operative Muster',
    sub: 'Ausstellen, halten, vorweisen, widerrufen',
    text: 'Wie Nachweise in der Praxis verwendet werden und welchen Lebenszyklus sie haben,'
      + ' vom Antrag bis zum Widerruf.',
    catalog: 'Der Katalog macht Nachweisflüsse, Abhängigkeiten und Wiederverwendung sichtbar.',
    to: '/use-cases/wohnungsmiete',
    linkLabel: 'Anwendungsfälle',
  },
  {
    id: 'Rollen',
    title: 'Rollen',
    sub: 'Aussteller, Halter, Prüfstelle, Governance',
    text: 'Eine Organisation kann mehrere Rollen tragen: im einen Fall Ausstellerin, im anderen '
      + 'Prüfstelle, oder Nachfragerin und Ausstellerin zugleich.',
    catalog: 'Der Katalog macht Rollen, Abhängigkeiten und Koordinationsbedarf sichtbar.',
    to: '/use-cases/wohnungsmiete',
    linkLabel: 'Rollen im Anwendungsfall',
  },
];

/** Die sechs Nutzerarchetypen. */
export const ARCHETYPES = [
  {
    title: 'Halterin des Nachweises',
    text: 'Will wissen, welche Nachweise es gibt, was drinsteht, wer sie ausstellt und '
      + 'akzeptiert.',
    to: '/discovery-catalog',
    linkLabel: 'Discovery Catalog',
  },
  {
    title: 'Policy Navigator',
    text: 'Sucht Rechtsgrundlage, Governance-Kontext und die Stellen, an denen politische '
      + 'Klärung nötig ist.',
    to: '/nachweise/wohnsitzbestaetigung',
    linkLabel: 'Governance je Nachweis',
  },
  {
    title: 'Schema Builder',
    text: 'Entdeckt, vergleicht und referenziert Schemas, erstellt werden sie in I14Y, nicht '
      + 'im Katalog.',
    to: '/nachweise/betreibungsauszug',
    linkLabel: 'Attribute und Mapping',
  },
  {
    title: 'Bedarf und Angebot',
    text: 'Macht sichtbar, was das Ökosystem braucht und wer unter welchen Bedingungen '
      + 'ausstellen könnte.',
    to: '/gap-board',
    linkLabel: 'Was fehlt',
  },
  {
    title: 'Implementierende',
    text: 'Brauchen die technischen und operativen Angaben, um eine Integration zu bauen und zu '
      + 'betreiben.',
    to: '/dvs4u/architektur',
    linkLabel: 'Architektur',
  },
  {
    title: 'Kuratorin',
    text: 'Pflegt den Katalog selbst: prüft Einträge, moderiert, führt Lebenszyklusstufen weiter '
      + 'und hält ihn kohärent.',
    to: '/standardisierung',
    linkLabel: 'Prozess und Statusmodell',
  },
];

/** Fünf Befunde aus der Ablaufarbeit (Leasing und Schadenabwicklung). */
export const FINDINGS = [
  {
    title: 'Der Engpass ist die Koordination, nicht die Technik',
    text: 'swiyu kann Nachweise ausstellen, halten und prüfen. Unbekannt ist, welche Nachweise '
      + 'gebraucht werden und welche Stelle sie ausstellen könnte.',
  },
  {
    title: 'Aussteller brauchen Zahlen, keine Absichtserklärungen',
    text: 'Eine Gemeinde stellt einen Nachweis erst aus, wenn sie weiss, wer ihn verlangt, wie '
      + 'oft und mit welchem Aufwand.',
  },
  {
    title: 'Wiederverwendung sieht man nur, wenn sie dasteht',
    text: 'Wer eine Wohnung mietet, hat die e-ID und die Wohnsitzbestätigung meist schon in der '
      + 'Wallet. Der Anwendungsfall muss sagen, welche Nachweise er wiederverwendet und welche '
      + 'er bewusst nicht verlangt.',
  },
  {
    title: 'Die Angaben liegen an drei Orten',
    text: 'Schema in I14Y, Aussteller im Vertrauensregister, der Rest in der Dokumentation. Der '
      + 'Katalog führt die Verweise in einer Sicht zusammen.',
  },
  {
    title: 'Eine Lücke muss man benennen können',
    text: 'Eine Verwaltung merkt im Alltag, dass ein Nachweis fehlt. Sie soll das in einem Satz '
      + 'melden können und nicht zuerst ein Schema schreiben müssen.',
  },
];



/** Governance-Rollen des Katalogs selbst. */
export const GOV_ROLES = [
  ['Community Participant', 'Stimmt für Bedarf, kommentiert, schlägt Anwendungsfälle vor.'],
  ['Ecosystem Contributor', 'Aus einer verifizierten Organisation: deklariert Schema-Bedarf, reicht Einträge ein, stimmt über Befürwortungen ab.'],
  ['Domain Steward', 'Verantwortet einen Fach-, Politik- oder Sektorbereich und kuratiert dessen Anwendungsfälle, Bedarf und Akteure.'],
  ['Data Steward', 'Verantwortet semantische Qualität und Abstimmung von Claims, Attributen und Schemas, meist über I14Y, eCH oder BFS.'],
  ['Catalog Curator', 'Validiert Einträge, entscheidet redaktionelle Streitfälle, hält den Katalog über die Domänen hinweg kohärent.'],
  ['Standards Authority', 'Erteilt die formelle Genehmigung, wo sie nötig ist, eCH, I14Y-nahe Gremien, DVS oder ein sektorielles Organ.'],
];

/** Empfohlener Fahrplan. */
export const PHASES = [
  {
    n: '1',
    title: 'Entscheidungs- und Beschaffungsreife',
    duration: '3 Monate',
    text: 'Definierter MVP-Umfang, Architekturentwurf, Kurations- und Governance-Modell, '
      + 'Betriebsmodell, prioritäre Anwendungsfälle und eine entscheidungsreife '
      + 'Beschaffungsgrundlage.',
  },
  {
    n: '1.5',
    title: 'Beschaffung',
    duration: '3. 4 Monate',
    text: 'Ausschreibung nach BöB/IVöB, Bewertung, Zuschlag, bestätigtes Betriebsmodell und '
      + 'geklärte Integrationsannahmen mit I14Y und den swiyu-Betreibern.',
  },
  {
    n: '2',
    title: 'MVP-Umsetzung und Pilotbetrieb',
    duration: '9 Monate',
    text: 'Ein betriebenes Webportal mit Entdeckungs- und Signalfunktionen, eine Föderation zu '
      + 'I14Y und zur Trust Registry, benannte Rollenträger, belegt an mindestens drei '
      + 'AL2-Anwendungsfällen und zwei AL3-Bedarfssignalen.',
  },
  {
    n: '3',
    title: 'Version 1',
    duration: '7. 9 Monate',
    text: 'Die erste stabile, onboarding-fähige Ausgabe mit erweiterter Abdeckung, verfeinerter '
      + 'Governance und betrieblicher Skalierbarkeit.',
  },
];

export const ANCHORING = {
  title: 'Wer das tragen könnte',
  text:
    'Produkt, Governance und Betriebsmodell gehören zusammen entwickelt. Die Vorstudie sieht '
    + 'die DVS gut aufgestellt, um die Finanzierung im öffentlichen Interesse und die '
    + 'AL2-Aktivierung zu verankern. Der technische Betrieb wäre bei einer stabilen Stelle wie '
    + 'dem BIT oder einem anderen geeigneten öffentlichen Betreiber zu prüfen. Privatwirtschaft '
    + 'und PPP tragen die AL3-Aktivierung und sektorübergreifende Anwendungsfälle.',
  synergy:
    'Der Katalog soll im Zusammenspiel mit DVS4U und einem möglichen künftigen Credential Hub '
    + 'vorankommen, die Fähigkeiten ergänzen sich.',
  to: '/dvs4u',
  linkLabel: 'DVS4U ansehen',
};

export const PROTOTYPE_NOTE =
  'Dieser Prototyp ist keine Umsetzung des Katalogs, sondern eine Anschauung: Er zeigt an '
  + 'echten Schweizer Nachweisen, wie sich die beschriebenen Funktionen anfühlen würden, mit '
  + 'laufenden Demos gegen die Produktivumgebung, aber ohne Föderation, ohne Kuration und ohne '
  + 'Governance-Prozess.';
