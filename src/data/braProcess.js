/**
 * Prozessablauf «Betreibungsregisterauszug: vom Portal zum VC und PDF».
 *
 * Übernommen aus der Darstellung CredentialHub · BRA Schweiz: drei Bahnen
 * (Kundenprozess, BRA-CH-Core-Orchestrierung, externe Systeme) über sieben
 * Etappen, darunter die Lieferprodukte.
 */

export const BRA_PROCESS = {
  title: 'Betreibungsregisterauszug: vom Portal zum VC und PDF',
  subtitle: 'Kundenprozess, BRA-CH-Core-Orchestrierung, Registerabfrage und digitale Lieferprodukte',
  source: 'CredentialHub · BRA Schweiz',

  lanes: [
    {
      id: 'kunde',
      label: 'Kunde',
      note: 'Privatperson oder Unternehmen',
      tone: 'ice',
      steps: [
        { tag: 'WEB', title: 'Einstieg & Produkt wählen', text: 'Kantonsportal / EasyGov oder Mobile App öffnen' },
        { tag: 'LOGIN', title: 'Identifizieren & authentifizieren', text: 'AGOV 300 / e-ID und eIAM verwenden' },
        { tag: 'FORM', title: 'Antrag erfassen & Daten prüfen', text: 'Person, Adresse und Unterlagen bestätigen' },
        { tag: 'PAY', title: 'Gebühren bezahlen', text: 'Vorkasse auslösen und Status verfolgen' },
        { tag: 'REG', title: 'Registerauszug anfordern', text: 'Betreibungsamt nach Betreibungskreis anfragen' },
        { tag: 'ISSUE', title: 'VC und PDF erzeugen', text: 'Auszug prüfen und digitalen Nachweis bilden' },
        { tag: 'WALLET', title: 'Nachweis erhalten', text: 'VC und PDF sicher in swiyu, Heidi Wallet oder eGov App ablegen' },
      ],
    },
    {
      id: 'core',
      label: 'Credential Hub + BRA CH Core',
      note: 'Portal, Orchestrierung, Validierung und Zustellung',
      tone: 'green',
      steps: [
        {
          tag: 'Portal', title: 'Portal & Start', component: 'Portal',
          bullets: ['BRA-Prozess starten', 'Mandant / Betreibungskreis', 'Antragstyp festlegen'],
        },
        {
          tag: 'Service', title: 'Token-Mapping & eIAM', component: 'Identity',
          bullets: ['OIDC/OAuth prüfen', 'Claims übernehmen', 'Identität referenzieren'],
        },
        {
          tag: 'Form', title: 'Datenvalidierung & Upload', component: 'Validation',
          bullets: ['Formular validieren', 'Pflichtfelder prüfen', 'Dokumente hochladen'],
        },
        {
          tag: 'Service', title: 'Vorkasse & Verrechnung', component: 'Payment',
          bullets: ['Auftrag erzeugen', 'Status verarbeiten', 'Quittung speichern'],
        },
        {
          tag: 'Connector', title: 'Service-Orchestrator & Bestellung', component: 'Orchestrator',
          bullets: ['Amt bestimmen', 'Auskunftsauftrag senden', 'Audit protokollieren'],
        },
        {
          tag: 'Event', title: 'Auszugsbereitstellung & Issuance', component: 'Issuance',
          bullets: ['PDF übernehmen / OCR', 'VC-Schema validieren', 'DVS4U Issuer ansteuern'],
        },
        {
          tag: 'Delivery', title: 'Zustellplattform & Abschluss', component: 'Delivery',
          bullets: ['Wallet / App zustellen', 'Notification senden', 'Aufbewahrung / Audit'],
        },
      ],
    },
    {
      id: 'extern',
      label: 'Externe Systeme',
      note: 'AGOV/e-ID, Register, Betreibungsamt, DVS4U',
      tone: 'grey',
      steps: [
        { tag: 'PORTAL', title: 'Kantonsportal / EasyGov' },
        { tag: 'AGOV', title: 'AGOV IDP / eIAM', text: 'e-ID Trust Infrastructure' },
        { tag: 'DATA', title: 'UID / EHRA / NAD', text: 'Postadress-Services' },
        { tag: 'PAY', title: 'Verrechnungsservice', text: 'Zahlung / Referenz' },
        { tag: 'BRA', title: 'Betreibungsämter', text: 'Registerauskunft' },
        { tag: 'DVS4U', title: 'DVS4U Issuer', text: 'VC- und PDF-Erstellung' },
        { tag: 'WALLET', title: 'swiyu / Heidi Wallet / eGov App', text: 'Wallet- & Notifications-Service' },
      ],
    },
  ],

  deliverables: [
    'Antrags- / Bestellreferenz',
    'Zahlungsquittung',
    'Registerantwort / Audit',
    'Betreibungsregisterauszug VC',
    'Betreibungsregisterauszug PDF',
  ],
};

export const PROCESSES = { bra: BRA_PROCESS };

/**
 * Datenmapping «e-ID / Portal + BRA → VC Schema → PDF».
 *
 * Inhaltlich gemäss den Definitionen aus dem 3. Workshop der AG iSVC zum
 * Betreibungsregisterauszug. Das ist die Zielstruktur, die Demo unter /bra
 * läuft noch auf den Attributnamen des Schemas
 * betreibungsregisterauskunft-r63ik v2.2.0.
 */
export const BRA_MAPPING = {
  title: 'e-ID / Portal + BRA → VC Schema → PDF-Betreibungsregisterauszug',
  source: 'Inhaltlich gemäss Definitionen aus dem 3. Workshop AG iSVC Betreibungsregisterauszug',
  hint:
    'Die Ausstellerin wird über das VC-Standardfeld «iss» als Dachmarke geführt und nicht als '
    + 'fachliches Attribut.',
  legend: '* = Pflichtfeld',
  columns: {
    source: 'Quellen & Eingabefelder',
    vc: 'VC Schema (Betreibungsregisterauszug)',
    pdf: 'PDF-Dokument',
  },
  rows: [
    { n: 1, origin: 'System', field: 'request_timestamp', attr: 'issuingDate', attrLabel: 'Erstellungsdatum des VCs', type: 'dateTime', card: '1..1', pdfLabel: 'Ausgestellt am', required: true, pdfValue: '11.07.2025' },
    { n: 2, origin: 'BRA', field: 'extract_number', attr: 'number', attrLabel: 'Auszugs-Nummer', type: 'string', card: '1..1', pdfLabel: 'Auszugs-Nummer', required: true, pdfValue: '12345678' },
    { n: 3, origin: 'e-ID', field: 'given_name(s)', attr: 'givenNames', attrLabel: 'Vorname(n)', type: 'string', card: '1..1', pdfLabel: 'Vorname(n)', required: true, pdfValue: 'Felix Bernhard' },
    { n: 4, origin: 'e-ID', field: 'family_name', attr: 'lastName', attrLabel: 'Nachname', type: 'string', card: '1..1', pdfLabel: 'Nachname', required: true, pdfValue: 'Muster' },
    { n: 5, origin: 'e-ID', field: 'birthdate', attr: 'dateOfBirth', attrLabel: 'Geburtsdatum', type: 'date', card: '1..1', pdfLabel: 'Geburtsdatum', required: true, pdfValue: '05.11.1993' },
    { n: 6, origin: 'Portal', field: 'address', attr: 'address', attrLabel: 'Adresse', type: 'string', card: '1..1', pdfLabel: 'Adresse', required: true, pdfValue: 'Waldgasse 22, 3003 Bern' },
    { n: 7, origin: 'BRA', field: 'number_of_enforcements', attr: 'numberOfEnforcements', attrLabel: 'Anzahl Betreibungen', type: 'number', card: '1..1', pdfLabel: 'Anzahl Betreibungen', required: true, pdfValue: '0' },
    { n: 8, origin: 'BRA', field: 'total_amount_of_enforcements', attr: 'totalAmountOfEnforcements', attrLabel: 'Summe aller Betreibungen (CHF)', type: 'number', card: '1..1', pdfLabel: 'Summe aller Betreibungen (CHF)', required: true, pdfValue: '0 CHF' },
    { n: 9, origin: 'BRA', field: 'number_of_loss_certificates', attr: 'numberOfLossCertificates', attrLabel: 'Anzahl Pfändungs-Verlustscheine', type: 'number', card: '1..1', pdfLabel: 'Anzahl Pfändungs-Verlustscheine', required: true, pdfValue: '0' },
    { n: 10, origin: 'BRA', field: 'total_amount_of_loss_certificates', attr: 'totalAmountOfLossCertificates', attrLabel: 'Summe aller Pfändungs-Verlustscheine (CHF)', type: 'number', card: '1..1', pdfLabel: 'Summe aller Pfändungs-Verlustscheine (CHF)', required: true, pdfValue: '0 CHF' },
    { n: 11, origin: 'BRA', field: 'number_of_bankruptcy_proceedings', attr: 'numberOfBankruptcyProceedings', attrLabel: 'Anzahl Konkursverfahren', type: 'number', card: '1..1', pdfLabel: 'Anzahl Konkursverfahren', required: true, pdfValue: '0' },
    { n: 12, origin: 'System', field: 'generated_pdf', attr: 'attachment', attrLabel: 'Auszug als PDF', type: 'data-url', card: '1..1', pdfLabel: 'Anhang', required: true, pdfValue: 'Betreibungsregisterauszug.pdf' },
    { n: 13, origin: 'BRA', field: 'office_remarks', attr: 'remarks', attrLabel: 'Bemerkungen', type: 'string', card: '0..1', pdfLabel: 'Bemerkungen', required: false, pdfValue: 'Bis zum 1.1.2030 können die schweizweiten Daten der Person unvollständig sein.' },
  ],

  /** Das erzeugte PDF, wie es die Referenzdemo zeigt. */
  sample: {
    brand: 'BRA-CH',
    brandNote: 'Schweizweite Betreibungsregisterauskunft',
    title: 'Betreibungsregisterauszug',
    scope: 'Auszug über die letzten 5 Jahre',
    head: [['Ausgestellt am', '11.07.2025'], ['Auszugs-Nummer', '12345678']],
    person: [
      ['Vorname(n)', 'Felix Bernhard'],
      ['Nachname', 'Muster'],
      ['Adresse', 'Waldgasse 22, 3003 Bern'],
      ['Geburtsdatum', '05.11.1993'],
    ],
    figures: [
      ['Anzahl Betreibungen', '0'],
      ['Summe aller Betreibungen (CHF)', '0 CHF'],
      ['Anzahl Pfändungs-Verlustscheine', '0'],
      ['Summe aller Pfändungs-Verlustscheine (CHF)', '0 CHF'],
      ['Anzahl Konkursverfahren', '0'],
    ],
    remarks: 'Bis zum 1.1.2030 können die schweizweiten Daten der Person unvollständig sein.',
    attachment: 'Betreibungsregisterauszug.pdf',
  },

  /** Abweichung zur laufenden Demo, damit niemand die Namen verwechselt. */
  demoNote:
    'Zielstruktur der Arbeitsgruppe. Die Demo unter /bra stellt heute das Schema '
    + 'betreibungsregisterauskunft-r63ik v2.2.0 aus, dessen Attribute anders heissen '
    + '(given_name, family_name, debt_register_entries …).',
};
