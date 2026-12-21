/**
 * Vertiefung zur Basis e-ID: die AHV-Nummer und die Lücke zwischen Rechtslage
 * und I14Y-Eintrag.
 *
 * Quellen:
 *  - BGEID vom 20.12.2024, Schlussabstimmungstext. Art. 1, Art. 15, Art. 26
 *  - AHVG, Art. 153b bis 153g. AHVV Art. 134ter
 *  - Zentrale Ausgleichsstelle ZAS: AHV-Nummer als Identifikator, UPI-Register,
 *    systematische Verwendung (SBN), FAQ AHV-Nummer für Private
 *  - I14Y, Dataset urn:vct:ch.admin.bcs.betaid, Beschreibung und Struktur,
 *    Stand 23.01.2026
 */

export const AHV = {
  eyebrow: 'Pflichtfeld mit eigener Rechtsgrundlage',
  title: 'Die AHV-Nummer in der e-ID',
  lead:
    'Von den Feldern der e-ID ist die AHV-Nummer das einzige, das nicht aus einem Ausweis '
    + 'stammt, sondern aus einem eigenen Register mit eigenem Gesetz. Sie ist nach Art. 15 BGEID '
    + 'Pflichtinhalt der e-ID, und sie darf trotzdem nicht von jeder Stelle verlangt werden, die '
    + 'eine e-ID prüft.',

  /** Aufbau und Verwaltung der Nummer. */
  facts: [
    { k: 'Aufbau', v: '13 Ziffern. Die Länderkennung 756, neun Zufallsziffern, eine Prüfziffer nach EAN-13' },
    { k: 'Aussagekraft', v: 'Nichtsprechend. Aus der Nummer allein lässt sich nichts über die Person ablesen' },
    { k: 'Vergabe', v: 'Automatisch bei Geburt, bei Erteilung einer Aufenthaltsbewilligung oder bei Anmeldung im Ausland' },
    { k: 'Führung', v: 'Zentrale Ausgleichsstelle ZAS im Register UPI, Unique Person Identification' },
    { k: 'Wiederverwendung', v: 'Deaktivierte oder annullierte Nummern werden nie an eine andere Person vergeben' },
    { k: 'Weg in die e-ID', v: 'fedpol bezieht sie nach Art. 26 BGEID aus dem zentralen Versichertenregister der ZAS' },
  ],

  /**
   * Nachschlagebox: wo die AHVN13 geregelt ist. Oben die Stelle, die das
   * Register führt, unten die Erlasse, die ihre Verwendung erlauben oder
   * beschränken. Alle Erlasse auf Fedlex, Stand geprüft am 02.10.2026.
   */
  where: {
    title: 'Wo ist die AHVN13 geregelt',
    groups: [
      {
        label: 'Register und Aufsicht',
        items: [
          { k: 'ZAS', v: 'AHV-Nummer als Identifikator', url: 'https://www.zas.admin.ch/de/ahv-nummer-identifikator' },
          { k: 'ZAS', v: 'Versichertenregister der AHV und IV', url: 'https://www.zas.admin.ch/de/versichertenregister-der-ahviv' },
          { k: 'ZAS', v: 'Systematische Verwendung, SBN', url: 'https://www.zas.admin.ch/de/systematische-verwendung-der-ahv-nummer-sbn' },
          { k: 'ZAS', v: 'FAQ AHV-Nummer für Private', url: 'https://www.zas.admin.ch/de/faq-ahv-nummer-fuer-private' },
        ],
      },
      {
        label: 'Grundlagen der Nummer',
        items: [
          { k: 'AHVG, SR 831.10', v: 'Art. 153b bis 153g. Wer sie verwenden darf, Sicherheit, Meldepflicht, Bekanntgabe', url: 'https://www.fedlex.admin.ch/eli/cc/63/837_843_843/de' },
          { k: 'AHVV, SR 831.101', v: 'Art. 134ter. Meldung jeder Anwendung an die ZAS', url: 'https://www.fedlex.admin.ch/eli/cc/63/1185_1183_1185/de' },
          { k: 'DSG, SR 235.1', v: 'Allgemeiner Rahmen für die Bearbeitung von Personendaten', url: 'https://www.fedlex.admin.ch/eli/cc/2022/491/de' },
        ],
      },
      {
        label: 'Erlasse, die ihre Verwendung erlauben',
        items: [
          { k: 'BGEID', v: 'Art. 15 Abs. 1 Bst. i. Die Nummer ist Pflichtinhalt der e-ID', url: 'https://www.parlament.ch/centers/eparl/curia/2023/20230073/Schlussabstimmungstext%201%20NS%20D.pdf' },
          { k: 'KVG, SR 832.10', v: 'Art. 83. Krankenversicherer und Leistungserbringer', url: 'https://www.fedlex.admin.ch/eli/cc/1995/1328_1328_1328/de' },
          { k: 'UVG, SR 832.20', v: 'Art. 60a. Unfallversicherer', url: 'https://www.fedlex.admin.ch/eli/cc/1982/1676_1676_1676/de' },
          { k: 'BVG, SR 831.40', v: 'Art. 48. Vorsorgeeinrichtungen', url: 'https://www.fedlex.admin.ch/eli/cc/1983/797_797_797/de' },
          { k: 'RTVG, SR 784.40', v: 'Art. 69g. Erhebungsstelle der Haushaltabgabe', url: 'https://www.fedlex.admin.ch/eli/cc/2007/150/de' },
        ],
      },
    ],
  },

  /** Was die Nummer schützt, Artikel für Artikel. */
  legal: [
    { k: 'Art. 153b AHVG', v: 'Die AHV-Nummer ist ein Personenidentifikator. Systematisch verwendet wird sie, sobald sie mit Personendaten verknüpft und strukturiert abgelegt wird' },
    { k: 'Art. 153c AHVG', v: 'Verwenden dürfen sie Behörden von Bund, Kantonen und Gemeinden im Rahmen ihrer gesetzlichen Aufgaben. Alle anderen nur, wenn ein Gesetz es ausdrücklich vorsieht' },
    { k: 'Art. 153d AHVG', v: 'Technische und organisatorische Massnahmen, inklusive ISDS-Konzept' },
    { k: 'Art. 153e AHVG', v: 'Regelmässige Risikoanalysen' },
    { k: 'Art. 153f AHVG', v: 'Mitwirkungspflicht gegenüber der ZAS. Jede systematische Verwendung ist zu melden, die ZAS kontrolliert und ordnet Korrekturen an' },
    { k: 'Art. 153g AHVG', v: 'Bekanntgabe nur nach Interessenabwägung' },
    { k: 'Art. 134ter AHVV', v: 'Meldeformular und Verantwortliche Person je Anwendung' },
  ],

  /**
   * Je Sektor eine Stelle, die die Nummer verwenden darf, mit der Grundlage.
   * Die Beispiele stehen für ihren Sektor, nicht für eine Empfehlung.
   */
  sectors: [
    {
      sector: 'Gesundheit',
      company: 'CSS Versicherung',
      basis: 'Art. 83 KVG',
      note: 'Krankenversicherer und Leistungserbringer führen die Nummer für die obligatorische Krankenpflegeversicherung.',
    },
    {
      sector: 'Unfall und Arbeit',
      company: 'Suva',
      basis: 'Art. 60a UVG',
      note: 'Unfallversicherer identifizieren versicherte Personen über die Nummer.',
    },
    {
      sector: 'Vorsorge',
      company: 'PUBLICA',
      basis: 'Art. 48 BVG',
      note: 'Vorsorgeeinrichtungen führen Guthaben über die gesamte Erwerbsbiografie und brauchen dafür einen stabilen Identifikator.',
    },
    {
      sector: 'Medien und Abgaben',
      company: 'Serafe AG',
      basis: 'Art. 69g RTVG',
      note: 'Die Erhebungsstelle der Haushaltabgabe ist eine private Aktiengesellschaft, die im Gesetz ausdrücklich genannt ist. Ihre Daten stammen aus den Einwohnerregistern.',
    },
    {
      sector: 'Bildung',
      company: 'ETH Zürich',
      basis: 'Erhebungen des Bundes',
      note: 'Schulen und Hochschulen verwenden die Nummer für die Bildungsstatistik, damit Bildungswege ohne Namen verfolgbar bleiben.',
    },
    {
      sector: 'Öffentliche Verwaltung',
      company: 'Einwohnerdienste einer Gemeinde',
      basis: 'Art. 153c AHVG',
      note: 'Behörden brauchen keine zusätzliche Grundlage, solange sie im Rahmen ihrer gesetzlichen Aufgaben handeln.',
    },
  ],

  closing:
    'Für den Katalog heisst das: Die AHV-Nummer steht zwar in der e-ID, aber eine Prüfstelle darf '
    + 'sie nur anfragen, wenn sie dafür eine Grundlage hat. Selektive Offenlegung ist hier keine '
    + 'Komfortfunktion, sondern die technische Entsprechung zu Art. 153c AHVG.',
};

export const LEGAL_GAP = {
  eyebrow: 'Rechtslage gegen Metadaten',
  title: 'Die Lücke zum I14Y-Eintrag',
  lead:
    'Art. 15 BGEID zählt neun Personendaten und fünf administrative Angaben als Inhalt der e-ID '
    + 'auf, dazu einige wenige optionale. Der Datensatz in I14Y bildet diese Verbindlichkeit nicht '
    + 'ab. Wer die Pflichtfelder sucht, findet sie im Gesetz, nicht in den Metadaten.',

  rows: [
    {
      topic: 'Pflicht und Kardinalität',
      law: '14 Angaben sind nach Art. 15 BGEID zwingend, darunter die AHV-Nummer',
      i14y: 'Nur ein einziges Attribut trägt eine Kardinalität von 1 bis 1, nämlich die AHV-Nummer',
    },
    {
      topic: 'Gegenstand',
      law: 'Das Gesetz regelt die e-ID',
      i14y: 'Registriert ist die Beta-ID der Testphase. Für die produktive e-ID gibt es noch keinen eigenen Datensatz',
    },
    {
      topic: 'Datentypen',
      law: 'Die Verordnung regelt die Einzelheiten, sie ist noch nicht in Kraft',
      i14y: 'Bei «Älter als 18 Jahre» und «Älter als 65 Jahre» fehlen Datentyp und Konzeptverweis, bei «Geschlecht» der Datentyp',
    },
    {
      topic: 'Herkunft der Daten',
      law: 'Art. 26 BGEID nennt ISA, ZEMIS, das Personenstandsregister, das zentrale Versichertenregister und Ordipro',
      i14y: 'Der Datensatz nennt keine Quellregister je Attribut',
    },
    {
      topic: 'Zweckbindung',
      law: 'Abgerufene Daten dürfen ausschliesslich für Ausstellung und Widerruf bearbeitet werden',
      i14y: 'Keine maschinenlesbare Entsprechung im Datensatz',
    },
  ],

  findings: [
    'Ihr Eindruck trifft zu. Nach Gesetz sind 18 der 23 Felder Pflicht, nicht eines.',
    'Vier Felder stehen in keinem Gesetz: die drei Altersangaben und das Geburtsjahr. Sie sind aus dem Geburtsdatum abgeleitet und dienen der Datensparsamkeit nach Art. 1 BGEID.',
    'Im Schema steckt ein Tippfehler. Das Attribut heisst «referende_id_expiry_date» statt «reference_id_expiry_date».',
    'Der Datensatz ist als «Eingeschränkt» klassiert, obwohl die Struktur öffentlich einsehbar ist.',
  ],

  closing:
    'Genau diese Lücke ist der Grund für einen Katalog. I14Y hält die Struktur, das Gesetz hält die '
    + 'Verbindlichkeit, und erst zusammen ergeben sie ein vollständiges Bild eines Nachweises.',
};
