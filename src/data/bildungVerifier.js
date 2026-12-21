/**
 * Vertiefung zu den Prüfstellen des Bildungsnachweises non-formal.
 *
 * Der geltende Bildungsnachweis hat null registrierte Verifier. Diese Datei
 * nimmt drei Stellen, bei denen eine Prüfung einen erkennbaren Nutzen hätte,
 * und hält je Stelle fest, worauf sie sich stützen könnte. Beim RAV ist das
 * Bundesrecht, bei den beiden privaten Plattformen eine vertragliche
 * Abmachung.
 *
 * Quellen, am 03.11.2026 im Volltext geprüft:
 * - AVIG SR 837.0. Art. 85b Regionale Arbeitsvermittlungszentren,
 *   Art. 17 Pflichten des Versicherten und Kontrollvorschriften,
 *   Art. 59 Grundsätze der arbeitsmarktlichen Massnahmen,
 *   Art. 60 Bildungsmassnahmen. Artikelnummern und Überschriften aus dem
 *   Inhaltsverzeichnis der amtlichen Sammlung, nicht der Wortlaut.
 * - BGEID vom 20.12.2024. Art. 1 Abs. 2 Datensparsamkeit,
 *   Art. 23 Sorgfaltspflicht der Verifikatorinnen.
 * - VUV Art. 8 Arbeiten mit besonderen Gefahren, EKAS-Richtlinie 6518
 *   Kapitel 7 und 8, nach der Suva-Seite zur Staplerausbildung.
 * - Job-Room. Benutzeranleitung für Stellensuchende des Kantons Basel-Stadt.
 * - Work-ID AG. Medienmitteilung vom 08.07.2025 des Kaufmännischen
 *   Verbands sowie work-id.ch.
 * - swiyu Technology Stack. SD-JWT VC mit ECDSA P-256, keine Nennung von
 *   BBS+ auf der Roadmap.
 */

export const VERIFIER = {
  eyebrow: 'Wer den Nachweis prüfen würde',
  title: 'Drei Prüfstellen für denselben Nachweis',
  lead:
    'Ausgestellt wird der Bildungsnachweis bereits, geprüft wird er von fast niemandem. Diese drei Stellen '
    + 'verlangen heute dieselbe Angabe auf Papier, und bei allen dreien liesse sich dasselbe Feld digital '
    + 'prüfen. Verschieden ist nur, worauf sich die Prüfung stützt.',
  facts: [
    { k: 'Wo die Eingabe stattfindet', v: 'In Job-Room. Stellensuchende melden sich dort mit AGOV an, erfassen monatlich ihre Arbeitsbemühungen und laden Dokumente für das RAV und die Arbeitslosenkasse hoch. Zeugnisse landen als Datei im Upload.' },
    { k: 'Was daraus folgt', v: 'Job-Room ist die Oberfläche, an der eine Prüfung ansetzen müsste, nicht der Beratungstermin. Die Anmeldung läuft bereits über AGOV, es fehlt der Schritt vom Upload zum Vorzeigen aus der Wallet.' },
    { k: 'Was heute geprüft wird', v: 'Wenig. Die Personalberaterin nimmt das hochgeladene PDF entgegen und glaubt, was darin steht. Eine Rückfrage bei der ausstellenden Stelle findet in der Regel nicht statt.' },
    { k: 'Wo es beim RAV weh tut', v: 'Vor der Finanzierung einer arbeitsmarktlichen Massnahme muss geklärt sein, ob eine gleichwertige Qualifikation schon vorliegt. Sonst zahlt die Arbeitslosenversicherung denselben Staplerkurs zweimal.' },
    { k: 'Was ein Stellenportal braucht', v: 'Nicht den Lebenslauf, sondern die Antwort auf eine einzige Frage pro Inserat. Hat die Person die verlangte Qualifikation oder nicht.' },
    { k: 'Was Work-ID verspricht', v: 'Einen Skills-Ausweis, der anonym bleibt und bei dem die Nutzenden bestimmen, wer was sieht. Genau das ist der Anwendungsfall für selektive Offenlegung.' },
    { k: 'Was heute fehlt', v: 'Keine der drei Stellen ist als Verifier registriert, und für private Prüfstellen gibt es noch kein Trust-Framework, das vertrauenswürdige Aussteller erkennen lässt.' },
    { k: 'Registrierungspflicht', v: 'Nach dem BGEID werden Verifikatorinnen registrierungspflichtig. Das Register führt das Bundesamt für Justiz.' },
  ],
  legal: [
    { k: 'Art. 85b AVIG', v: 'Die Kantone führen regionale Arbeitsvermittlungszentren. Das RAV ist damit eine kantonale Stelle mit Bundesauftrag und keine freie Plattform.' },
    { k: 'Art. 17 AVIG', v: 'Pflichten des Versicherten und Kontrollvorschriften. Darunter fällt der Nachweis, dass eine zugewiesene Massnahme tatsächlich absolviert wurde.' },
    { k: 'Art. 59 AVIG', v: 'Grundsätze der arbeitsmarktlichen Massnahmen. Sie werden nur bewilligt, wenn sie die Vermittlungsfähigkeit verbessern.' },
    { k: 'Art. 60 AVIG', v: 'Bildungsmassnahmen. Die Zulassung hängt an Voraussetzungen, die das RAV prüfen muss, bevor die Versicherung zahlt.' },
    { k: 'Art. 23 BGEID', v: 'Sorgfaltspflicht der Verifikatorinnen. Verlangt werden darf nur, was für den Zweck nötig ist, notfalls nur ein Teilaspekt.' },
    { k: 'Art. 1 Abs. 2 BGEID', v: 'Datensparsamkeit als Grundsatz des Gesetzes. Das ist die gesetzliche Stütze dafür, ein Ja-Nein-Feld statt des ganzen Zeugnisses zu verlangen.' },
    { k: 'Privatrechtlich', v: 'Jobs.ch und Work-ID stützen sich auf die Einwilligung der Nutzenden und ihre Nutzungsbedingungen, nicht auf eine gesetzliche Grundlage.' },
  ],
  sectors: [
    {
      sector: 'Kantonale Stelle mit Bundesauftrag',
      company: 'RAV',
      basis: 'Art. 85b AVIG',
      note: 'Die Eingabe läuft über Job-Room, dort werden heute Zeugnisse als Datei hochgeladen. Geprüft würde bei der Vermittlung, bei der Zulassung zu einer Bildungsmassnahme und beim Abschluss einer zugewiesenen Massnahme. Gebraucht werden Titel, abschlussgebende Stelle, Datum und die bestandene Überprüfung, für die Anrechnung zusätzlich Niveau und Lernaufwand.',
    },
    {
      sector: 'Stellenportal',
      company: 'Jobs.ch',
      basis: 'Zielbild, nicht angefragt',
      note: 'Würde je Inserat eine einzige Frage stellen. Besitzt die bewerbende Person die verlangte Qualifikation. Dafür reicht ein Ja-Nein-Feld, der Rest des Nachweises bleibt in der Wallet.',
    },
    {
      sector: 'Skills-Plattform',
      company: 'Work-ID',
      basis: 'Work-ID AG, seit 08.07.2025',
      note: 'Digitaler Skills-Ausweis mit anonymer Darstellung, getragen unter anderem vom Kaufmännischen Verband, der auch bei der Bedarfsanalyse des SVEB-Bildungspasses mitgewirkt hat. Nennt selbst keine Verifiable Credentials, bräuchte also eine OID4VP-Anbindung.',
    },
  ],
  closing:
    'Die drei Stellen unterscheiden sich weniger im Datenbedarf als in der Grundlage. Das RAV kann sich auf das '
    + 'AVIG stützen und untersteht als Behörde der Registrierungspflicht nach dem BGEID. Jobs.ch und Work-ID '
    + 'hängen an der Einwilligung der Nutzenden. Verschieden ist auch der Ort. Beim RAV ist es Job-Room, bei '
    + 'den beiden anderen die eigene Plattform. Für den Nachweis selbst heisst das: ein Schema, drei '
    + 'Vorzeigeprofile.',
  where: {
    title: 'Wo die Prüfstellen ihre Grundlage haben',
    groups: [
      {
        label: 'Arbeitslosenversicherung',
        items: [
          { k: 'AVIG, SR 837.0', v: 'Art. 85b RAV, Art. 17 Kontrollvorschriften, Art. 59 und 60 Massnahmen', url: 'https://www.fedlex.admin.ch/eli/cc/1982/2184_2184_2184/de' },
          { k: 'Job-Room', v: 'Die Oberfläche, über die Stellensuchende Dokumente und Arbeitsbemühungen erfassen', url: 'https://www.job-room.ch' },
        ],
      },
      {
        label: 'Prüfen und Datensparsamkeit',
        items: [
          { k: 'BGEID', v: 'Art. 1 Abs. 2 Datensparsamkeit, Art. 23 Sorgfaltspflicht der Verifikatorinnen', url: 'https://www.parlament.ch/centers/eparl/curia/2023/20230073/Schlussabstimmungstext%201%20NS%20D.pdf' },
          { k: 'swiyu Technology Stack', v: 'SD-JWT VC, OID4VP, Token Status List', url: 'https://swiyu-admin-ch.github.io/technology-stack/' },
        ],
      },
      {
        label: 'Staplerausweis als Beispiel',
        items: [
          { k: 'Suva, Ausbildung Stapler', v: 'Ausbildungspflicht, Kategorien R und S, Ausbildungsnachweis', url: 'https://www.suva.ch/de-ch/praevention/lebenswichtige-regeln-und-bestimmungen/asa-richtlinie/ausbildung-stapler' },
          { k: 'VUV, SR 832.30', v: 'Art. 8 Arbeiten mit besonderen Gefahren, Art. 6 Information und Anleitung', url: 'https://www.fedlex.admin.ch/eli/cc/1983/1968_1968_1968/de' },
        ],
      },
      {
        label: 'Die Plattformen',
        items: [
          { k: 'Work-ID', v: 'Die ID für die Schweizer Arbeitswelt', url: 'https://work-id.ch/' },
          { k: 'Gründung der Work-ID AG', v: 'Medienmitteilung vom 08.07.2025, 4 Mio. Franken', url: 'https://www.secsuisse.ch/fileadmin/documents/Medienarbeit/MM_PDF/MM_2025/Work-ID/20250708_MM_Gruendung_Work-ID.pdf' },
        ],
      },
    ],
  },
};

export const ZKP = {
  eyebrow: 'Nur die Prüfung beweisen',
  title: 'Der Staplerausweis ohne den Rest des Lebenslaufs',
  lead:
    'Wer Stapler fährt, braucht nach Art. 8 VUV eine Ausbildung, und die Ausbildungsstätte stellt dafür einen '
    + 'Ausbildungsnachweis der Kategorie R aus. Ein Stellenportal will davon nur eines wissen: liegt er vor. '
    + 'swiyu kann das heute schon, aber nicht mit einem echten Zero-Knowledge-Beweis, sondern mit selektiver '
    + 'Offenlegung. Der Unterschied ist für die Praxis entscheidend.',
  rows: [
    {
      topic: 'Nur ein einzelnes Merkmal zeigen',
      today: 'Geht. Die Wallet gibt einzelne Claims frei, der Rest bleibt als gesalzener Hash unlesbar.',
      zkp: 'Geht ebenfalls.',
    },
    {
      topic: 'Eine Schwelle beweisen, ohne den Wert zu nennen',
      today: 'Nur wenn die ausstellende Stelle den Wert vorab als Ja-Nein-Feld prägt. SD-JWT VC kann einen Claim zeigen oder verbergen, aber nicht rechnen.',
      zkp: 'Geht direkt aus dem Wert. Mehr als 40 Lernstunden lässt sich beweisen, ohne die Zahl offenzulegen.',
    },
    {
      topic: 'Zwei Vorzeigungen nicht miteinander verknüpfbar',
      today: 'Geht nicht. Die Signatur der Ausstellerin bleibt über alle Vorzeigungen dieselbe, zwei Prüfstellen erkennen denselben Nachweis wieder.',
      zkp: 'Geht. Jede Vorzeigung erzeugt einen frischen Beweis, der sich nicht auf den vorherigen zurückführen lässt.',
    },
    {
      topic: 'Prüfbar ohne Rückfrage bei der ausstellenden Stelle',
      today: 'Geht. Signatur und Token Status List reichen aus.',
      zkp: 'Geht ebenfalls.',
    },
    {
      topic: 'Im swiyu-Stack vorgesehen',
      today: 'SD-JWT VC mit ECDSA P-256, produktiv geplant für 2026.',
      zkp: 'BBS+ oder vergleichbare Verfahren stehen nicht auf der publizierten Roadmap.',
    },
  ],
  findings: [
    'Für den Staplerfall genügt die selektive Offenlegung. Die Ausstellerin prägt je Qualifikation ein Ja-Nein-Feld, und die Prüfstelle sieht nur dieses eine Feld, ohne Name, Geburtsdatum, Kursinhalt und Anbieter.',
    'Das Muster gibt es in der e-ID bereits. Dort heissen die beiden Felder age_over_16 und age_over_18, und sie entstehen nach Art. 10 Abs. 1 BGEID als abgeleitete Angaben aus dem Geburtsdatum.',
    'Der Preis ist ein Feld je Frage. Wer zehn Qualifikationen einzeln beweisbar machen will, prägt zehn Felder und muss sie vorher kennen.',
    'Offen bleibt die Verknüpfbarkeit. Work-ID verspricht Anonymität, und genau diese hält SD-JWT VC nicht ein, sobald derselbe Nachweis mehrfach vorgezeigt wird.',
    'Ein Ausweg ohne neue Kryptografie sind Einmal-Nachweise aus einer Batch-Ausstellung. Das kostet Ausstellungsvolumen und ist heute nicht publiziert.',
  ],
  closing:
    'Zero Knowledge ist im Alltag selten das, was gebraucht wird. Gebraucht wird, dass die Prüfstelle genau eine '
    + 'Antwort bekommt und sonst nichts. Das leistet ein vorgeprägtes Ja-Nein-Feld schon heute. Was ein echter '
    + 'Beweis zusätzlich brächte, ist die Unverknüpfbarkeit, und die wird erst dann wichtig, wenn derselbe '
    + 'Nachweis bei vielen Stellen landet.',
};
