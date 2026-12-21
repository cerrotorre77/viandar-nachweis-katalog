import { credentials } from './catalog.js';

/**
 * Simuliert den Wallet-Inhalt: jeder Nachweis aus dem Katalog liegt als Karte
 * in der Wallet, mit plausiblen Werten derselben Musterperson.
 *
 * Die Attribute stammen aus dem Katalog, die Werte kommen aus der Tabelle
 * unten. Wo ein Nachweis im Katalog noch keine Attribute führt (weil ihn
 * heute niemand ausstellt), steht hier ein kurzer Ersatzsatz, als Simulation
 * gekennzeichnet, nicht als Schema.
 */

export const WALLET_HOLDER = 'Martina Muster';

/** Werte je Attributschlüssel. Gleiche Bedeutung, gleicher Wert. */
const VALUES = {
  // Person
  givenname: 'Martina', given_name: 'Martina', patient_first_name: 'Martina',
  familyname: 'Muster', family_name: 'Muster', patient_last_name: 'Muster',
  dateofbirth: '12.01.2002', birthdate: '12.01.2002', birth_date: '12.01.2002',
  patient_date_of_birth: '12.01.2002',

  // Beta-ID, Attribute gemäss I14Y-Dataset urn:vct:ch.admin.bcs.betaid
  age_over_16: 'ja', age_over_18: 'ja', age_over_65: 'nein', age_birth_year: '2002',
  sex: 'weiblich', place_of_origin: 'Appenzell AI', birth_place: 'Herisau AR',
  nationality: 'CH', portrait: 'Gesichtsbild hinterlegt',
  personal_administrative_number: '756.1234.5678.90', additional_person_info: 'keine',
  document_number: 'BID-2026-884211', issuance_date: '18.09.2026',
  reference_id_type: 'Schweizer Pass', referende_id_expiry_date: '04.03.2033',
  verification_type: 'Online-Identifikation', verification_organization: 'fedpol',
  issuing_authority: 'Beta Credential Service', issuing_country: 'CH',
  reference_id: 'Schweizer Pass, gültig bis 04.03.2033',
  issuance_process: 'Online-Identifikation durch fedpol, 18.09.2026',
  legal_representation: 'entfällt', further_names: 'keine', distinctive_marks: 'keine',

  // Wohnsitz
  residencestreet: 'Waldgasse 22', residencepostalcode: '9050', residencetown: 'Appenzell',
  municipalitybfsnumber: '3101', residencetype: 'Hauptwohnsitz',
  movein: '01.08.2024', moveindate: '01.08.2024',
  address: 'Waldgasse 22, 9050 Appenzell',

  // Bildung
  matriculationnumber: '12-345-678', issuinginstitution: 'ETH Zürich',
  expirydate: '31.01.2027',
  issuer: 'Klubschule Migros Wetzikon',
  has_quality_label: 'ja', quality_label: 'eduQua',
  course_title: 'Italienisch Niveau B1',
  content: 'Italienisch auf Niveau B1 gemäss GER',
  contact_learning_time_duration: '30 × 50 Minuten',
  has_learning_outcome_assessment: 'ja',
  learning_outcome_assessment_form: 'Mündliche Prüfung',

  // Anstellung
  employer_name: 'Muster AG',
  employer_address: 'Hardturmstrasse 253, 8005 Zürich',
  job_title: 'Business Development',
  workload_percent: '80',
  employment_start: '01.02.2025',
  employment_end: 'laufendes Arbeitsverhältnis',
  place_of_issue: 'Zürich',
  employee_number: 'UB-4821',
  valid_until: '31.12.2027',
  department: 'Vertrieb und Partner, Standort Zürich',
  photo: 'Porträtbild hinterlegt',
  issue_date: '18.09.2026',
  signatory: 'Personaldienst, Muster AG',
  duties: 'Beratung von Kundinnen und Kunden, Angebote und Partnerbetreuung',
  purpose: 'Auf Wunsch der Mitarbeiterin für Behördenzwecke ausgestellt',

  // Betreibung
  issuing_authority: 'Betreibungsamt Appenzell', issuing_date: '11.07.2025',
  extract_number: '12345678', third_reference: 'ABC-98765',
  debt_register_entries: '0', loss_certificates_count: '0',
  bankruptcy_proceedings_count: '0',
  comments: 'Kosten dieses Auszugs: CHF 18.00',
  attachment: 'Betreibungsregisterauszug.pdf',

  // Strafregister
  extracttype: 'Privatauszug', hasentries: 'nein', referencedate: '01.09.2026',

  // Gesundheit
  card_id: '80756011234567890123', personal_id: '756.1234.5678.90',
  institution_id: 'SampleSana', issuing_state: 'CH', expiry_date: '31.12.2029',
  medication_product_name: 'Amoxicillin 500 mg', medication_product_id: '7680123456789',
  medication_dose: '1 Tablette, 3× täglich', medication_package_count: '1 Packung',
  medication_treatment_end_date: '14.10.2026', medication_substitution_allowed: 'ja',
  prescriber_gln: '7601000000001', prescribing_org_name: 'Online Doktor AG',
  prescription_id: 'RX-2026-004821',

  // Allgemein
  issuancedate: '18.09.2026', date: '18.09.2026',
};

/** Ersatzwerte nach Typ, falls ein Schlüssel oben fehlt. */
const BY_TYPE = {
  date: '18.09.2026',
  number: '0',
  integer: '0',
  boolean: 'ja',
  enum: ', ',
  file: 'Beilage.pdf',
  duration: ', ',
};

/**
 * Nachweise, die der Katalog noch ohne Attribute führt: für die Wallet-Sicht
 * ein kurzer, erfundener Satz Felder. Kein Schema, nur Anschauung.
 */
const SIMULATED_FIELDS = {
  fuehrerausweis: [
    ['Vorname', 'Martina'], ['Name', 'Muster'], ['Geburtsdatum', '12.01.2002'],
    ['Kategorien', 'B, B1, F, G, M'], ['Ausweisnummer', 'CH-2024-884211'], ['Gültig bis', '11.01.2036'],
  ],
  fahrzeugausweis: [
    ['Halterin', 'Martina Muster'], ['Kontrollschild', 'AI 12345'],
    ['Marke und Typ', 'Škoda Octavia Combi'], ['Stammnummer', '123.456.789'],
    ['Erstzulassung', '04.03.2023'],
  ],
  einkommensbestaetigung: [
    ['Kontoinhaberin', 'Martina Muster'], ['Bank', 'Musterbank AG'],
    ['Zeitraum', '10.2025 bis 09.2026'], ['Regelmässige Zahlungseingänge', '12 von 12 Monaten'],
    ['Absender', 'Muster AG'], ['Bestätigt am', '18.09.2026'],
  ],
  versicherungsnachweis: [
    ['Halterin', 'Martina Muster'], ['Versicherer', 'SampleSana Versicherung'],
    ['Policennummer', 'MF-778-2291'], ['Deckung', 'Haftpflicht und Teilkasko'],
    ['Gültig bis', '31.12.2027'],
  ],
};

/** Farbe der Karte je Nachweis, nur zur Unterscheidung im Stapel. */
const COLORS = {
  'e-id': { bg: '#d8232a', fg: '#fff' },
  'beta-id': { bg: '#9f9f9f', fg: '#fff' },
  wohnsitzbestaetigung: { bg: '#656565', fg: '#fff' },
  studicard: { bg: '#626262', fg: '#fff' },
  ausbildungsnachweis: { bg: '#757575', fg: '#fff' },
  betreibungsauszug: { bg: '#505050', fg: '#fff' },
  strafregisterauszug: { bg: '#7b7b7b', fg: '#fff' },
  mitarbeitendenausweis: { bg: '#ffd400', fg: '#1a1a1a' },
  fuehrerausweis: { bg: '#575757', fg: '#fff' },
  fahrzeugausweis: { bg: '#ffffff', fg: '#1a1a1a' },
  anstellungsbestaetigung: { bg: '#f0f2f4', fg: '#1a1a1a' },
  einkommensbestaetigung: { bg: '#595959', fg: '#fff' },
  versicherungsnachweis: { bg: '#b1316b', fg: '#fff' },
  versichertenkarte: { bg: '#ffffff', fg: '#1a1a1a' },
  'e-rezept': { bg: '#f0f0f0', fg: '#1a1a1a' },
};

function valueFor(attr) {
  const key = attr.key.toLowerCase();
  if (VALUES[key] !== undefined) return VALUES[key];
  return BY_TYPE[attr.type] ?? ', ';
}

/**
 * Baut die Wallet-Karten aus dem Katalog. Reihenfolge: zuerst die Nachweise,
 * die heute ausgestellt werden, danach Pilot, Planung und offene Lücken.
 */
const ORDER = { live: 0, pilot: 1, planned: 2, open: 3 };

export const WALLET_ITEMS = credentials
  .map((c) => {
    const fromSchema = (c.attributes || []).map((a) => ({
      label: a.label,
      value: valueFor(a),
      sd: a.sd !== false,
    }));
    const simulated = (SIMULATED_FIELDS[c.id] || []).map(([label, value]) => ({
      label, value, sd: true,
    }));
    const fields = fromSchema.length > 0 ? fromSchema : simulated;

    return {
      id: c.id,
      name: c.name,
      holder: WALLET_HOLDER,
      issuer: c.issuerShort || c.issuer,
      status: c.status,
      statusLabel: c.statusLabel,
      sector: c.sector,
      schema: c.schema,
      /** Felder aus dem Katalogschema, sonst als Simulation gekennzeichnet. */
      fromSchema: fromSchema.length > 0,
      fields,
      ...(COLORS[c.id] || { bg: '#656565', fg: '#fff' }),
    };
  })
  .sort((a, b) => (ORDER[a.status] ?? 9) - (ORDER[b.status] ?? 9));

/** Wert der Musterperson zu einem Attributschlüssel, für Simulationen. */
export function sampleValue(key) {
  return VALUES[String(key).toLowerCase()];
}

export function getWalletItem(id) {
  return WALLET_ITEMS.find((i) => i.id === id);
}
