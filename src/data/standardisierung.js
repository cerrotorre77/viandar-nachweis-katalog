/**
 * Inhaltsstandardisierung von Verifiable Credentials im Ambitionsniveau 2.
 *
 * Quellen (vom Auftraggeber beigelegt):
 *  - «BFS & I14Y Involvement in e-ID Program», swiyu / BJ, Mai 2025
 *    (Standardisation Process and Stakeholders, I14Y as center piece, OCA)
 *  - eCH-0104 «Wohnsitzbestätigung», V1.0.0, Entwurf vom 22.05.2026,
 *    Fachgruppe Meldewesen, Verein eCH
 *  - Vorstudie «Swiss Ecosystem Discovery Catalog», DVS / accelerate.swiss, Juni 2026
 */

export const AMBITION_LEVELS = [
  {
    id: 'AL1',
    title: 'Basis: die e-ID',
    text: 'Die staatliche e-ID. Inhalt und Zweck sind im E-ID-Gesetz geregelt, fedpol ist der einzige Aussteller. Hier braucht es keine Inhaltsstandardisierung.',
    tone: 'teal-light',
    logo: 'bund',
    logoAlt: 'Schweizerische Eidgenossenschaft',
    org: 'Bund, fedpol stellt aus',
  },
  {
    id: 'AL2',
    title: 'Weitere staatliche Nachweise',
    text: 'Alles, was Bund, Kantone und Gemeinden sonst noch ausstellen. Wohnsitzbestätigung, Strafregisterauszug, Betreibungsregisterauszug. Der Inhalt ist nicht gesetzlich fixiert, also standardisiert ihn die Arbeitsgruppe iSVC der DVS.',
    tone: 'teal',
    current: true,
    logo: 'dvs',
    logoAlt: 'Digitale Verwaltung Schweiz',
    org: 'Digitale Verwaltung Schweiz. Arbeitsgruppe iSVC',
    check: {
      title: 'Potenzial für die swiyu Check-App',
      text: 'Ein durch die AGr iSVC standardisierter Nachweis gilt für die ganze Schweiz und kann damit auch in die '
        + 'swiyu Check-App aufgenommen werden. Über die Aufnahme entscheiden abschliessend das Bundesamt für Justiz (BJ) '
        + 'und die Digitale Verwaltung Schweiz (DVS).',
      other: 'Andere Nachweise prüft der Leistungserbringer mit einem eigenen Verifier.',
    },
  },
  {
    id: 'AL3',
    title: 'Private Nachweise',
    text: 'Nachweise ausserhalb des Bundes: private Aussteller, aber auch Hochschulen, die ihre Nachweise selbst standardisieren, etwa die Studicard. DIDAS arbeitet nach denselben Grundsätzen und Abläufen wie die AGr iSVC und ist Local Data Steward in I14Y.',
    tone: 'green',
    logo: 'didas',
    logoAlt: 'DIDAS',
    org: 'DIDAS. Local Data Steward in I14Y',
  },
];

export const CONTEXT = {
  lead: 'Das e-ID-Programm definiert das technische Format eines Verifiable Credential, nicht aber, welche Attribute darin stehen und was sie bedeuten. Damit nicht Bund, Kantone und Gemeinden je eigene Merkmalskataloge bauen, hat die Digitale Verwaltung Schweiz die Arbeitsgruppe iSVC (AGr iSVC) für die Inhaltsstandardisierung eingesetzt.',
  points: [
    'Die AGr iSVC führt den Standardisierungsprozess und hält eine Prioritätsliste der VCs.',
    'I14Y, die Interoperabilitätsplattform des BFS, ist die Plattform für Erstellung und Publikation der VC-Standards, öffentlich zugänglich, mit strukturierter Datensemantik und einem Statusmodell.',
    'Das Zielartefakt ist ein VC-Katalog des öffentlichen Sektors: die Sammlung aller Nachweise, die im e-ID-Ökosystem unterwegs sind.',
    'Wo es eine formale Norm braucht, erstellt eine eCH-Fachgruppe den eCH-Standard mit Referenz auf die I14Y-Struktur.',
  ],
  done: ['Strafregisterauszug', 'Betreibungsregisterauszug', 'Wohnsitzbestätigung', 'Beta-ID (Demo-e-ID)'],
};

/** Statusmodell eines Datasets in I14Y. */
export const I14Y_STATES = [
  { id: 'initial', label: 'Initial', note: 'Struktur angelegt, noch nicht publiziert' },
  { id: 'kandidat', label: 'Kandidat', note: 'Erste Zusammenstellung öffentlich diskutierbar' },
  { id: 'registriert', label: 'Registriert', note: 'Inhaltlich bereinigt, referenzierbar' },
  { id: 'qualifiziert', label: 'Qualifiziert', note: 'In PoC und Pilot erprobt' },
  { id: 'standard', label: 'Standard', note: 'Verbindliche Fassung, eCH-Dokument publiziert' },
];

/** Die acht Etappen von der Bedarfsmeldung zum Standard und zur Aufnahme in die swiyu Check-App. */
export const PHASES = [
  {
    n: 1,
    title: 'Bedarf feststellen und priorisieren',
    lead: 'DVS',
    plain: 'Eine Behörde benötigt einen Nachweis, den es noch nicht gibt. Die DVS nimmt den Bedarf auf und entscheidet, welcher Nachweis als Nächstes drankommt.',
    detail: 'Die DVS stellt den Bedarf fest und priorisiert den einzelnen VC. Sie führt dazu die Prioritätsliste VCs, die AGr iSVC pflegt sie.',
    actors: ['DVS'],
    result: 'Nachweis steht auf der Prioritätsliste',
  },
  {
    n: 2,
    title: 'Diskussionsgrundlage vorbereiten',
    lead: 'AGr iSVC',
    plain: 'Die zuständige Behörde oder eCH Arbeitsgruppe erstellt einen Entwurf eines Attributkatalogs des Nachweises unter Berücksichtigung der geltenden Rahmenbedingungen.',
    detail: 'Die AGr iSVC bereitet ein VC-Schema als Diskussionsgrundlage vor: ein visuelles Artefakt des Ziel-VC und der Einstieg über die Tool-Übersicht DVS4U.',
    actors: ['AGr iSVC'],
    result: 'Entwurfsschema und visuelles Artefakt',
  },
  {
    n: 3,
    title: 'Multistakeholder-Gruppe zusammenstellen',
    lead: 'AGr iSVC',
    plain: 'Alle, die den Nachweis ausstellen, prüfen oder regeln, sitzen an einem Tisch und legen fest, was drinstehen muss.',
    detail: 'Die AGr iSVC koordiniert je VC eine eigene Multistakeholder-Gruppe. Fachstellen, Kantone und Gemeinden, die zuständige eCH-Fachgruppe. Sie erarbeitet die initiale inhaltliche Zusammenstellung des VC. Fehlen Datenkonzepte in I14Y, pflegt sie das BFS nach.',
    actors: ['AGr iSVC', 'Multistakeholder-Gruppe', 'FG eCH', 'BFS'],
    result: 'Inhaltliche Zusammenstellung, Datenkonzepte in I14Y',
  },
  {
    n: 4,
    title: 'Dataset in I14Y anlegen',
    lead: 'AGr iSVC',
    plain: 'Der Entwurf wird öffentlich als Datensatz auf I14Y und es wird eine Konsultation gestartet.',
    detail: 'Die AGr iSVC erstellt die Dataset-Struktur in I14Y mit Status «Kandidat». Die Diskussion läuft öffentlich über GitHub.',
    actors: ['AGr iSVC', 'I14Y'],
    result: 'Publikation «Kandidat»',
    state: 'kandidat',
  },
  {
    n: 5,
    title: 'Bereinigen und registrieren',
    lead: 'Multistakeholder-Gruppe',
    plain: 'Rückmeldungen werden eingearbeitet, die Struktur steht und die eCH-Fachgruppe schaut sie formal an.',
    detail: 'Die Multistakeholder-Gruppe diskutiert den Eingang der inhaltlichen Zusammenstellung, die AGr iSVC bereinigt die Dataset-Struktur auf Status «Registriert». Parallel reviewt die Fachgruppe eCH den Schema-Draft.',
    actors: ['Multistakeholder-Gruppe', 'AGr iSVC', 'FG eCH'],
    result: 'Publikation «Registriert»',
    state: 'registriert',
  },
  {
    n: 6,
    title: 'Erproben und öffentlich konsultieren',
    lead: 'FG eCH',
    plain: 'Der Nachweis wird in Pilotbetrieben erprobt, während die Norm in die öffentliche Vernehmlassung geht.',
    detail: 'Die Fachgruppe eCH überführt das Schema in ein eCH-Dokument mit Referenz auf I14Y und führt die öffentliche Konsultation durch. Die Rückmeldungen werden aufbereitet. Gleichzeitig nutzt die Multistakeholder-Gruppe den VC in PoC, Pilotierung und Prüfung, die AGr iSVC bestätigt die Struktur auf Status «Qualifiziert». Die DVS informiert Partner, Kantone und Stakeholder.',
    actors: ['FG eCH', 'Multistakeholder-Gruppe', 'AGr iSVC', 'DVS'],
    result: 'Publikation «Qualifiziert», eCH-Konsultation abgeschlossen',
    state: 'qualifiziert',
  },
  {
    n: 7,
    title: 'Finalisieren und publizieren',
    lead: 'AGr iSVC',
    plain: 'Letzte Korrekturen, dann ist das Schema verbindlich und die Norm dazu veröffentlicht.',
    detail: 'Die Multistakeholder-Gruppe finalisiert die Zusammenstellung, die AGr iSVC bestätigt die Dataset-Struktur auf Status «Standard». Die Fachgruppe eCH aktualisiert das Dokument auf die angepasste Struktur und publiziert es. Die DVS informiert erneut Partner, Kantone und Stakeholder.',
    actors: ['Multistakeholder-Gruppe', 'AGr iSVC', 'FG eCH', 'DVS'],
    result: 'Publikation «Standard» und eCH-Dokument',
    state: 'standard',
  },
  {
    n: 8,
    title: 'Schweizweite Gültigkeit und Aufnahme in die swiyu Check-App',
    lead: 'DVS Architekturen und Standards',
    plain: 'Ein standardisierter Nachweis soll in der ganzen Schweiz gelten und kann damit auch in die swiyu Check-App aufgenommen werden. Andere Nachweise prüft der Leistungserbringer mit einem eigenen Verifier.',
    detail: 'Der Bereich Architekturen und Standards der DVS entscheidet in Zusammenarbeit mit eCH und der Bundeskanzlei, ob der durch die AGr iSVC standardisierte Nachweis für die ganze Schweiz gilt. Damit hat er Potenzial für die Aufnahme in die swiyu Check-App. Über die Aufnahme in die App entscheiden abschliessend das Bundesamt für Justiz und die DVS. Nachweise ohne diese Aufnahme prüft der Leistungserbringer mit einem eigenen Verifier.',
    actors: ['DVS Architekturen und Standards', 'eCH', 'Bundeskanzlei', 'BJ'],
    result: 'Schweizweite Gültigkeit, Aufnahme in die swiyu Check-App',
  },
];

export const ROLES = [
  {
    name: 'DVS',
    long: 'Digitale Verwaltung Schweiz',
    text: 'Stellt den Bedarf fest, priorisiert die Nachweise und informiert Partner, Kantone und Stakeholder. Der Bereich Architekturen und Standards entscheidet über die schweizweite Gültigkeit eines Nachweises.',
  },
  {
    name: 'AGr iSVC',
    long: 'Arbeitsgruppe Inhaltsstandardisierung VC',
    text: 'Führt den Standardisierungsprozess, koordiniert die Multistakeholder-Gruppen und pflegt die Dataset-Strukturen in I14Y.',
  },
  {
    name: 'Multistakeholder-Gruppe',
    long: 'je Nachweis eine eigene',
    text: 'Erstellt, bereinigt und validiert die inhaltliche Zusammenstellung des einzelnen VC und erprobt ihn im Pilot.',
  },
  {
    name: 'Fachgruppe eCH',
    long: 'z. B. Meldewesen',
    text: 'Erstellt und begleitet den eCH-Standard zur formalen Definition, inklusive öffentlicher Konsultation und Publikation.',
  },
  {
    name: 'BFS',
    long: 'Bundesamt für Statistik · I14Y',
    text: 'Betreibt I14Y, pflegt die Datenkonzepte und führt Local Data Stewards, die Plattform ist das Herzstück der Standardisierung im e-ID-Programm.',
  },
  {
    name: 'Bundeskanzlei',
    long: 'BK',
    text: 'Entscheidet mit der DVS und eCH, ob ein standardisierter Nachweis für die ganze Schweiz gilt.',
  },
  {
    name: 'BJ',
    long: 'Bundesamt für Justiz',
    text: 'Entscheidet zusammen mit der DVS abschliessend über die Aufnahme eines Nachweises in die swiyu Check-App.',
  },
  {
    name: 'Aussteller',
    long: 'Issuer',
    text: 'Erstellt zum Schema ein OCA-Overlay: Icon, Farbe, primäre Attribute, Reihenfolge und Übersetzungen für die Darstellung in jeder Wallet.',
  },
];

/**
 * Die Gegenrichtung zur üblichen Frage. Nicht was ein Nachweis an Standards
 * braucht, sondern wo die Technik der Standardisierung Arbeit abnimmt.
 * Recherchiert am 04.11.2026, Quellen im Begleitdokument.
 */
export const VC_HELPS = {
  eyebrow: 'Gegenrichtung',
  title: 'Wie verifiable Credentials der Standardisierung selber helfen',
  lead:
    'Die Frage wird meist umgekehrt gestellt, also was ein Nachweis an Standards braucht. '
    + 'Die andere Richtung ist interessanter, weil die Technik der Standardisierung an sechs Stellen Arbeit abnimmt.',
  items: [
    {
      title: 'Ein Nachweis erzwingt eine Auswahl',
      text:
        'eCH-0011 hält sehr viele Felder, weil ein Register alles führen muss. Ein Nachweis muss sich auf wenige '
        + 'festlegen, weil jedes Feld eine Offenlegung ist. Diese Auswahl ist genau die Diskussion, die ein '
        + 'Registerstandard nie führen musste.',
    },
    {
      title: 'Selektive Offenlegung spart Standards',
      text:
        'In der Papierwelt braucht jeder Zweck seine eigene Bescheinigung. Mit einem Nachweis und einer '
        + 'standardisierten Abfrage genügt ein Schema für alle. Darum reicht eine einzige einfache '
        + 'Wohnsitzbestätigung dort, wo das Papier ein halbes Dutzend Formulare brauchte.',
    },
    {
      title: 'Der VCT ist ein Versionierungsanker',
      text:
        'Eine Kennung wie urn:vct:ch.egovernment.residency-permit-simple ist maschinenlesbar, auflösbar und '
        + 'versionierbar. Ein PDF ist es nicht. Ein Verifier kann prüfen, gegen welche Fassung er prüft, und ein '
        + 'Aussteller kann migrieren, ohne dass alle gleichzeitig umstellen.',
    },
    {
      title: 'Abgeleitete Aussagen ersetzen Felder',
      text:
        'age_over_18 in der Beta-ID zeigt das Muster. Statt das Geburtsdatum zu standardisieren und dann zu '
        + 'offenbaren, prägt der Aussteller eine fertige Ja-Nein-Aussage. Dasselbe funktioniert bei «hat den '
        + 'Staplerausweis». Jede solche Aussage ist ein Feld, das nicht ausgehandelt werden muss.',
    },
    {
      title: 'Das Vertrauensregister nimmt die Berechtigung aus dem Inhalt',
      text:
        'Wer ausstellen darf, steht nicht im Schema, sondern im Register. Damit fällt der Teil weg, den die '
        + 'Potenzialanalyse Bildung bei den Microcredentials offen lässt, nämlich Ausstellerkreis und '
        + 'Akkreditierung. Die Frage bleibt politisch, nur muss sie nicht in jedem Schema neu entschieden werden.',
    },
    {
      title: 'Piloten erzeugen den Standard rückwärts',
      text:
        'Educa hat das Schema des Maturitätszeugnisses aus einem Proof of Concept auf I14Y gebracht, nicht aus '
        + 'einem Normierungsverfahren. Das ist der schnellste Weg, den es gibt. Der Preis ist eine Fassung ohne '
        + 'Konsultation, die sich festsetzt, sobald die erste Hochschule dagegen prüft.',
    },
  ],
  closing:
    'Zwei Dinge löst die Technik nicht. Die Semantik bleibt offen, also was ein Lernaufwand ist und wie ein '
    + 'Niveau zu lesen ist. Und die Unverkettbarkeit bleibt offen, weil swiyu auf SD-JWT VC mit '
    + 'Hardware-Schlüsselbindung setzt und BBS+ nicht auf der veröffentlichten Roadmap steht.',
};

/**
 * Empfehlungen an die AGr iSVC. Grundsatzfragen, die für alle Nachweise gleich
 * geregelt werden sollten, statt in jedem Schema neu. Entwurf von VIANDAR Consulting,
 * aus der Umsetzung der Wohnsitzbestätigung RC 1.0 nach eCH-0104 (11/2026).
 */
export const ISVC_RECS = {
  eyebrow: 'Empfehlungen an die AGr iSVC',
  title: 'Was einmal für alle Nachweise geregelt werden sollte',
  lead:
    'Bei der Umsetzung der Wohnsitzbestätigung nach eCH-0104 sind zwei Fragen aufgetaucht, die kein '
    + 'einzelnes Schema lösen kann. Ohne gemeinsame Regel definiert jeder Standard sie anders, und Prüfstellen '
    + 'müssen jede Variante einzeln kennen.',
  status: 'Entwurf von VIANDAR Consulting, zur Diskussion in der AGr iSVC',
  items: [
    {
      id: 'authority',
      title: 'Issuer und Authority unterscheiden',
      problem:
        'In swiyu signiert heute nur der Issuer mit seiner DID. Das passt, solange Behörde und Issuer dieselbe '
        + 'Stelle sind. Oft sind sie es nicht. Bei der Wohnsitzbestätigung steht die Gemeinde inhaltlich für die '
        + 'Angaben ein, ausgestellt wird aber über einen gemeinsamen Issuer des Kantons oder einen Dienstleister. '
        + 'Die Gemeinde erscheint dann nur als Attribut im Inhalt, etwa als issuing_authority oder municipality_id. '
        + 'Das ist eine Behauptung des Issuers, keine Bestätigung der Gemeinde.',
      roles: [
        { k: 'Authority', v: 'Zuständige Behörde, führt das Register und steht für den Inhalt ein. Beispiel: Einwohnerdienste der Gemeinde Herisau.' },
        { k: 'Issuer', v: 'Stelle, die den Nachweis technisch ausstellt und in die Wallet liefert. Beispiel: Issuer des Kantons oder ein Dienstleister.' },
      ],
      options: [
        {
          title: 'Doppelte Signatur',
          text: 'Die Authority signiert den Inhalt, der Issuer sichert nur die Transporthülle ab. Am stärksten, aber '
            + 'jede Behörde braucht eigene Schlüssel, und SD-JWT VC sieht eine verschachtelte Signatur nicht von Haus aus vor.',
        },
        {
          title: 'Delegation im Vertrauensregister',
          text: 'Das Register hält fest, dass ein Issuer im Auftrag einer bestimmten Behörde ausstellen darf. Die Wallet '
            + 'zeigt die Behörde, die Prüfstelle prüft die Delegation. Leichter umzusetzen, die Authority signiert aber nicht selbst.',
        },
      ],
      example: {
        title: 'Beispiel: Appenzell Ausserrhoden und die Gemeinde Herisau',
        lead:
          'Im Vertrauensregister muss nur stehen, wer den Nachweis signiert. Das Register ist flach. Jede '
          + 'Organisation steht mit ihrer UID für sich, eine Beziehung «Gemeinde gehört zu Kanton» oder «stellt im '
          + 'Auftrag aus» gibt es heute nicht. Ein Unterzertifikat des Kantons für die Gemeinde würde keine Wallet auswerten.',
        variants: [
          {
            n: 1,
            title: 'Die Gemeinde stellt selbst aus',
            register: 'Gemeinde Herisau mit eigener UID',
            wallet: 'Gemeinde Herisau',
            pro: 'Die zuständige Behörde signiert selbst. Der Kanton muss nicht im Register stehen.',
            con: 'Ein Onboarding pro Gemeinde, also 20 in Appenzell Ausserrhoden.',
            tag: 'Empfohlen',
          },
          {
            n: 2,
            title: 'Der Kanton stellt für alle Gemeinden aus',
            register: 'Kanton Appenzell Ausserrhoden',
            wallet: 'Kanton Appenzell Ausserrhoden',
            pro: 'Ein einziges Onboarding.',
            con: 'Die Gemeinde steht nur als unsignierte Angabe im Inhalt. Es braucht eine Grundlage, dass der Kanton für die Einwohnerkontrolle der Gemeinden bestätigt.',
          },
          {
            n: 3,
            title: 'Der Kanton mit einer DID pro Gemeinde',
            register: 'Kanton Appenzell Ausserrhoden mit 20 DIDs',
            wallet: 'Voraussichtlich Kanton Appenzell Ausserrhoden bei allen 20 DIDs',
            pro: 'Ein Geschäftspartner, ein API-Zugang. Schlüssel, Widerruf und Statuslisten lassen sich pro Gemeinde trennen.',
            con: 'Ob eine DID einen eigenen Namen wie «Gemeinde Herisau» tragen kann, ist offen und mit dem Bund zu klären.',
          },
        ],
        howto: {
          title: 'So ginge Variante 3 technisch',
          steps: [
            'Der Kanton registriert sich einmal als Geschäftspartner und bestätigt die Profilprüfung für die erste DID.',
            'Im API Self-Service-Portal werden einmal die drei Schnittstellen abonniert: Identifier, Status und Trust. Das Abo gilt für den Geschäftspartner, nicht pro DID.',
            'Pro Gemeinde wird über die API ein neuer DID-Eintrag reserviert, mit der DID Toolbox eine DID erzeugt und ins Basisregister geladen.',
            'Pro Gemeinde wird die neue DID über die API ins Vertrauensregister aufgenommen. Dazu braucht es je einen Besitznachweis der ersten DID des Kantons und der neuen DID. Eine manuelle Prüfung durch den Bund ist dafür nicht beschrieben.',
            'Pro Gemeinde wird eine eigene Statusliste für den Widerruf angelegt.',
          ],
          limits: 'Grenzen pro Geschäftspartner: höchstens 100 DIDs und 200 Statuslisten.',
        },
        idea:
          'Eine Delegationsaussage im Vertrauensregister würde die Lücke schliessen, etwa «Diese DID gehört zur Gemeinde '
          + 'Herisau im Kanton Appenzell Ausserrhoden». Das wäre eine Anforderung an das Bundesamt für Justiz.',
      },
      recommendation:
        'Die iSVC legt fest, wie die zuständige Behörde im Nachweis belegt wird, und für welche Nachweise eine '
        + 'eigene Signatur der Authority nötig ist. Fachliche Schemas führen die Authority dann nicht mehr als freies Attribut.',
      parallel:
        'Die EU kennt dieselbe Trennung. eIDAS 2 unterscheidet die authentische Quelle vom Anbieter der Bescheinigung. '
        + 'Öffentliche Bescheinigungen stellt die zuständige Stelle aus oder eine Stelle in ihrem Auftrag.',
    },
    {
      id: 'envelope',
      title: 'Angaben der Hülle einheitlich regeln',
      problem:
        'SD-JWT VC hat in der Hülle feste Felder für Aussteller, Ausstellzeit, Gültigkeit, Widerruf und Nachweistyp. '
        + 'Die fachlichen Schemas definieren dieselben Angaben trotzdem nochmals im Inhalt, jedes mit eigenem Namen. '
        + 'Damit ist offen, welches Datum massgebend ist.',
      envelope: [
        { k: 'iss', v: 'Aussteller' },
        { k: 'iat', v: 'Zeitpunkt der Ausstellung' },
        { k: 'exp', v: 'Ende der Gültigkeit' },
        { k: 'status', v: 'Verweis auf die Widerrufsliste' },
        { k: 'vct', v: 'Nachweistyp und Schema' },
      ],
      duplicates: [
        { where: 'Wohnsitzbestätigung v1.0.2', name: 'issuanceDate', note: 'Konzept der DVS auf I14Y' },
        { where: 'eCH-0104, XML-Schema', name: 'issueDate', note: 'Ausgabedatum 09.10.2026' },
        { where: 'eCH-0104, Attributtabelle', name: 'issuing_date', note: 'Name für I14Y' },
        { where: 'e-ID', name: '', note: 'Eigene Felder für Ausstell- und Ablaufdatum und ausstellende Behörde nach EU-Vorbild' },
        { where: 'jede SD-JWT VC Hülle', name: 'iat', note: 'technischer Zeitpunkt der Signatur' },
      ],
      recommendation:
        'Ausstelldatum, Gültigkeit, Widerruf und Aussteller stehen für alle Nachweise einheitlich in der Hülle. '
        + 'Fachliche Schemas wiederholen sie nicht. Braucht ein Nachweis ein Datum mit fachlicher Bedeutung, etwa '
        + 'den Stichtag der Registerdaten, wird es eigens benannt und vom Zeitpunkt der Signatur abgegrenzt.',
    },
  ],
  example: {
    text: 'Betroffen sind in der Wohnsitzbestätigung RC 1.0 die Attribute issuing_date, issuing_authority und municipality_id.',
    to: '/nachweise/wohnsitzbestaetigung-rc',
    label: 'Zur Wohnsitzbestätigung RC 1.0',
  },
};
