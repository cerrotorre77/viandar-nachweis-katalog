/**
 * Vertiefung zur Basis e-ID: die Altersprüfung.
 *
 * Gegenstück zur AHV-Nummer. Dort ein Pflichtfeld mit strenger Zweckbindung,
 * hier ein Feld, das fast nie im Original gebraucht wird, sondern nur als
 * abgeleitete Aussage über eine Altersgrenze.
 *
 * Quellen, alle am 29.10.2026 im Volltext auf Fedlex geprüft:
 *  - BGEID, Schlussabstimmungstext BBl 2025 20. Art. 1, 10, 15, 23, 24, 25
 *  - LMG SR 817.0 Art. 14 und 14a, Art. 64. LGV SR 817.02 Art. 42 und 43
 *  - AlkG SR 680 Art. 41 Abs. 1 Bst. i, über das Merkblatt der Zollverwaltung
 *  - TabPG SR 818.32 Art. 3, 23, 24, 45
 *  - JSFVG SR 446.2 und JSFVV SR 446.21, Fassung vom 01.01.2025
 *  - BGS SR 935.51 Art. 52 und 72. VGS SR 935.511 Art. 47 bis 49
 */

export const ALTER = {
  eyebrow: 'Abgeleitete Angabe statt Pflichtfeld',
  title: 'Die Altersprüfung mit der e-ID',
  lead:
    'Das Geburtsdatum ist nach Art. 15 Abs. 1 Bst. c BGEID Pflichtinhalt der e-ID. Gebraucht wird '
    + 'es an der Kasse und im Onlineshop aber fast nie. Verlangt ist dort eine Altersgrenze, also '
    + 'eine abgeleitete Aussage. Art. 10 Abs. 1 BGEID erlaubt genau das: die Inhaberin bestimmt, '
    + 'welche Bestandteile und welche davon abgeleiteten Informationen übermittelt werden.',

  /** Wie die Altersprüfung rechtlich konstruiert ist. */
  facts: [
    { k: 'Quelle', v: 'Das Geburtsdatum in der e-ID. Es stammt aus dem Ausweis, der im Ausstellungsprozess verwendet wurde' },
    { k: 'Was übermittelt wird', v: 'Nicht das Datum, sondern die abgeleitete Aussage über eine Grenze, etwa über 16 oder über 18' },
    { k: 'Grundlage', v: 'Art. 10 Abs. 1 BGEID. Die Inhaberin bestimmt Bestandteile und abgeleitete Informationen' },
    { k: 'Grenze für die Prüfstelle', v: 'Art. 23 Abs. 1 BGEID. Verlangt werden darf nur, was ein Gesetz vorsieht oder was für die Zuverlässigkeit der Transaktion unbedingt nötig ist' },
    { k: 'Teilaspekt genügt', v: 'Art. 23 Abs. 1 Bst. a nennt ausdrücklich die Überprüfung eines Teilaspekts der Identität' },
    { k: 'Sanktion bei Übermass', v: 'Art. 23 Abs. 2 BGEID. Das BIT trägt den Verstoss im Vertrauensregister sichtbar ein und kann die Prüfstelle ausschliessen' },
  ],

  /**
   * Nachschlagebox: wo die Altersgrenzen geregelt sind. Getrennt nach
   * Abgabeverbot ohne Methodenvorgabe, ausdrücklicher Kontrollpflicht und
   * der e-ID-Seite. Alle Erlasse auf Fedlex.
   */
  where: {
    title: 'Wo die Altersprüfung geregelt ist',
    groups: [
      {
        label: 'Abgabeverbot, ohne Vorgabe zur Methode',
        items: [
          { k: 'LMG, SR 817.0', v: 'Art. 14 Abs. 1. Keine alkoholischen Getränke an unter 16-Jährige', url: 'https://www.fedlex.admin.ch/eli/cc/2017/62/de' },
          { k: 'AlkG, SR 680', v: 'Art. 41 Abs. 1 Bst. i. Keine gebrannten Wasser an unter 18-Jährige', url: 'https://www.fedlex.admin.ch/eli/cc/1932/1021_1021_1021/de' },
          { k: 'TabPG, SR 818.32', v: 'Art. 23 Abs. 1. Keine Tabakprodukte und E-Zigaretten an Minderjährige', url: 'https://www.fedlex.admin.ch/eli/cc/2024/457/de' },
          { k: 'LGV, SR 817.02', v: 'Art. 42 Abs. 2. Hinweis auf das Mindestabgabealter am Verkaufspunkt', url: 'https://www.fedlex.admin.ch/eli/cc/2017/63/de' },
        ],
      },
      {
        label: 'Ausdrückliche Kontrollpflicht',
        items: [
          { k: 'JSFVG, SR 446.2', v: 'Art. 7, 8 und 20. Alterskontrolle und System zur Alterskontrolle. Noch nicht in Kraft', url: 'https://www.fedlex.admin.ch/eli/cc/2024/331/de' },
          { k: 'BGS, SR 935.51', v: 'Art. 52 Abs. 1 Bst. e und Art. 72. Spielverbot für Minderjährige, Zugangskontrolle', url: 'https://www.fedlex.admin.ch/eli/cc/2018/795/de' },
          { k: 'VGS, SR 935.511', v: 'Art. 47 bis 49. Spielerkonto nur nach Überprüfung der Identität', url: 'https://www.fedlex.admin.ch/eli/cc/2018/796/de' },
        ],
      },
      {
        label: 'Kontrolle im Nachhinein',
        items: [
          { k: 'LMG, SR 817.0', v: 'Art. 14a. Alkoholtestkäufe durch die kantonale Behörde', url: 'https://www.fedlex.admin.ch/eli/cc/2017/62/de' },
          { k: 'TabPG, SR 818.32', v: 'Art. 24. Testkäufe mit schriftlicher Zustimmung der Eltern', url: 'https://www.fedlex.admin.ch/eli/cc/2024/457/de' },
        ],
      },
      {
        label: 'Die e-ID-Seite',
        items: [
          { k: 'BGEID', v: 'Art. 10 Abs. 1. Abgeleitete Informationen statt des Geburtsdatums', url: 'https://www.fedlex.admin.ch/eli/fga/2025/20/de' },
          { k: 'BGEID', v: 'Art. 23. Was eine Prüfstelle verlangen darf, und was bei Übermass folgt', url: 'https://www.fedlex.admin.ch/eli/fga/2025/20/de' },
          { k: 'BGEID', v: 'Art. 24 und 25. Annahmepflicht der Behörden, Ausweis bleibt gleichwertig', url: 'https://www.fedlex.admin.ch/eli/fga/2025/20/de' },
        ],
      },
    ],
  },

  /** Die Artikel, auf die es ankommt, in einer Zeile je Artikel. */
  legal: [
    { k: 'Art. 14 Abs. 1 LMG', v: 'Abgabe alkoholischer Getränke an Jugendliche unter 16 Jahren verboten. Spirituosen bleiben dem Alkoholgesetz vorbehalten' },
    { k: 'Art. 41 Abs. 1 Bst. i AlkG', v: 'Kleinhandel mit gebrannten Wassern durch Abgabe an unter 18-Jährige verboten' },
    { k: 'Art. 23 Abs. 1 TabPG', v: 'Abgabe von Tabakprodukten und elektronischen Zigaretten an Minderjährige verboten. Nikotinprodukte zum oralen Gebrauch gelten nach Art. 3 Bst. d als Tabakprodukt' },
    { k: 'Art. 7 und 8 JSFVG', v: 'Alterskontrolle vor Ort, bei Abrufdiensten ein System zur Alterskontrolle vor der erstmaligen Nutzung. Beide Artikel sind noch nicht in Kraft' },
    { k: 'Art. 72 BGS', v: 'Minderjährige sind zu Spielbankenspielen und Online-Grossspielen nicht zugelassen. Automatisierte Lotterien brauchen eine Zugangskontrolle' },
    { k: 'Art. 10 Abs. 1 BGEID', v: 'Die Inhaberin bestimmt, welche Bestandteile und welche abgeleiteten Informationen die Prüfstelle erhält' },
    { k: 'Art. 23 Abs. 1 BGEID', v: 'Verlangt werden darf nur, was gesetzlich vorgesehen oder für die Zuverlässigkeit der Transaktion unbedingt erforderlich ist' },
  ],

  /**
   * Je Sektor die Altersgrenze, die Grundlage und die Frage, ob das Gesetz
   * eine Prüfmethode vorschreibt. Die Beispiele stehen für ihren Sektor.
   */
  sectors: [
    {
      sector: 'Detailhandel, Alkohol',
      company: 'Coop Verkaufsstelle',
      basis: 'Art. 14 LMG, Art. 41 AlkG',
      note: '16 für Bier und Wein, 18 für Spirituosen. Das Gesetz verbietet die Abgabe, schreibt aber keine Prüfmethode vor. Ein Ausweis ist nur im Zweifelsfall zu verlangen.',
    },
    {
      sector: 'Tabak, Snus, Vapes',
      company: 'Valora Kiosk',
      basis: 'Art. 23 TabPG',
      note: '18 Jahre, seit dem 1. Oktober 2024 schweizweit einheitlich. Nikotinbeutel und E-Zigaretten sind eingeschlossen. Auch hier keine Methodenvorgabe.',
    },
    {
      sector: 'Onlinehandel',
      company: 'Galaxus',
      basis: 'dieselben Erlasse',
      note: 'Verboten ist die Abgabe, nicht der Kauf. Bei Versand verschiebt sich die Prüfung auf die Übergabe, was Selbstdeklaration im Bestellprozess nicht abdeckt.',
    },
    {
      sector: 'Abruf- und Plattformdienste',
      company: 'Streamingdienst für Filme',
      basis: 'Art. 8 und 20 JSFVG',
      note: 'Hier steht die Methode im Gesetz, nämlich ein System zur Alterskontrolle vor der ersten Nutzung. Diese Artikel sind noch nicht in Kraft.',
    },
    {
      sector: 'Geldspiel',
      company: 'Swisslos',
      basis: 'Art. 72 BGS, Art. 49 VGS',
      note: '18 für Online-Grossspiele, mindestens 16 für andere Grossspiele je nach Gefährdungspotenzial. Online darf ein Spielerkonto erst nach Überprüfung der Identität eröffnet werden.',
    },
    {
      sector: 'Öffentliche Verwaltung',
      company: 'Behörde beim Vollzug von Bundesrecht',
      basis: 'Art. 24 BGEID',
      note: 'Wer beim Vollzug von Bundesrecht identifiziert, muss die e-ID akzeptieren. Nach Art. 25 bleibt der physische Ausweis bei persönlichem Erscheinen gleichwertig.',
    },
  ],

  closing:
    'Für den Katalog heisst das: Es gibt keine Pflicht, die e-ID für die Altersprüfung zu verwenden. '
    + 'Die Gesetze verlangen ein Ergebnis, nicht ein Mittel. Die e-ID ist dort stark, wo heute ein '
    + 'Ausweis kopiert oder ein Häkchen gesetzt wird, weil sie als einzige Variante die Grenze '
    + 'bestätigt, ohne das Geburtsdatum preiszugeben.',
};

/** Die Lücke: beschlossene Kontrollpflichten, die noch nicht gelten. */
export const ALTER_GAP = {
  eyebrow: 'Beschlossen, aber nicht in Kraft',
  title: 'Die Lücke bei der Alterskontrolle',
  lead:
    'Das Jugendschutzgesetz für Film und Videospiele ist der einzige Erlass, der eine Prüfmethode '
    + 'vorschreibt. Genau diese Artikel wurden am 1. Januar 2025 nicht in Kraft gesetzt. In der '
    + 'konsolidierten Fassung auf Fedlex stehen sie als leere Artikelnummern.',

  rows: [
    { k: 'In Kraft seit 1.1.2025', v: 'Art. 1 bis 5, 9 bis 13, 15 bis 19, 29, 32, 37 bis 39 und 41 JSFVG' },
    { k: 'Noch nicht in Kraft', v: 'Art. 6 bis 8, Art. 20 und die Strafbestimmungen Art. 34 bis 36' },
    { k: 'Was damit fehlt', v: 'Die Alterskontrolle vor Ort, das System zur Alterskontrolle bei Abruf- und Plattformdiensten und die Busse bis 40 000 Franken' },
    { k: 'Wer es auslöst', v: 'Der Bundesrat bestimmt das Inkrafttreten nach Art. 41 Abs. 2 und regelt die Anforderungen an die Systeme nach Art. 8 Abs. 4 und Art. 20 Abs. 4' },
  ],

  findings: [
    'Solange diese Artikel ruhen, gibt es in der Schweiz keinen Erlass, der ein Altersverifikationssystem technisch umschreibt.',
    'Für Alkohol, Tabak und Snus bleibt es bei der Pflicht zum Ergebnis. Wie geprüft wird, entscheidet die abgebende Stelle.',
    'Ein digitaler Altersnachweis ist damit überall zulässig und nirgends vorgeschrieben.',
  ],
};
