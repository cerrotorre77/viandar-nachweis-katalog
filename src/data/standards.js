/*
 * Standard und Verantwortung je Attribut.
 *
 * Die Spalte rechts von der Grundlage sagt, wo ein Attribut standardisiert
 * ist und wer dafür einsteht. Die Reihenfolge der Quellen:
 *
 *   1. Ein öffentliches Konzept in I14Y. Verantwortlich ist die Herausgeberin
 *      des Konzepts, also die Stelle, die es in I14Y publiziert.
 *   2. Ein eCH-Standard. Verantwortlich ist die eCH-Fachgruppe.
 *   3. Ein Gesetz oder ein Branchenstandard. Verantwortlich ist das zuständige
 *      Bundesamt oder die Organisation, die den Standard herausgibt.
 *   4. Nichts davon. Dann steht «Verantwortung offen».
 *
 * Abgefragt am 12.11.2026 über die öffentliche Schnittstelle von I14Y, den
 * Datendienst von Fedlex und die Standardseiten von eCH.
 */

export const STD_STAND = '12.11.2026';

export const STD_NOTE =
  'Standard und Verantwortung: Wo ein Konzept in I14Y besteht, ist es verlinkt, und als verantwortlich '
  + 'gilt seine Herausgeberin. Sonst steht der eCH-Standard mit seiner Fachgruppe oder das Gesetz mit dem '
  + `zuständigen Amt. Abgefragt am ${STD_STAND}.`;

/* ------------------------------ Bausteine ------------------------------ */

const I14Y = (uuid) => `https://www.i14y.admin.ch/de/catalog/concepts/${uuid}/description`;
const I14Y_SET = (id) => `https://www.i14y.admin.ch/de/catalog/datasets/${id}/description`;
const FEDLEX = (eli, art) => `https://www.fedlex.admin.ch/eli/cc/${eli}/de${art ? `#art_${art}` : ''}`;

const BFS = { owner: 'BFS', ownerLong: 'Bundesamt für Statistik' };
const ZAS = { owner: 'ZAS', ownerLong: 'Zentrale Ausgleichsstelle' };
const FEDPOL = { owner: 'fedpol', ownerLong: 'Bundesamt für Polizei' };
const DVS = { owner: 'DVS', ownerLong: 'Digitale Verwaltung Schweiz' };
const BJ = { owner: 'BJ', ownerLong: 'Bundesamt für Justiz' };
const BAG = { owner: 'BAG', ownerLong: 'Bundesamt für Gesundheit' };
const SBFI = { owner: 'SBFI', ownerLong: 'Staatssekretariat für Bildung, Forschung und Innovation' };
const ASTRA = { owner: 'ASTRA', ownerLong: 'Bundesamt für Strassen' };
const SWISSMEDIC = { owner: 'Swissmedic', ownerLong: 'Schweizerisches Heilmittelinstitut' };
const EUKOM = { owner: 'EU', ownerLong: 'Europäische Kommission, Europass' };
const EHIC_OWNER = { owner: 'EU', ownerLong: 'Verwaltungskommission für die Koordinierung der Systeme der sozialen Sicherheit' };

/* Merkmalskatalog des BFS und eCH-Standards als Verweise */
const MERKMAL = (nr) => ({
  label: `Merkmalskatalog BFS Nr. ${nr}`,
  url: 'https://www.bfs.admin.ch/bfs/de/home/register/personenregister/registerharmonisierung/nomenklaturen.assetdetail.24565576.html',
});
const ECH_URL = {
  '0007': 'https://www.ech.ch/de/ech/ech-0007/6.0',
  '0010': 'https://www.ech.ch/de/ech/ech-0010/8.1.0',
  '0011': 'https://www.ech.ch/de/ech/ech-0011/9.0.0',
  '0044': 'https://www.ech.ch/de/ech/ech-0044/4.1',
  '0045': 'https://www.ech.ch/de/ech/ech-0045/4.3.1',
  '0104': 'https://www.ech.ch/de/ech/ech-0104/1.0.0',
  '0135': 'https://www.ech.ch/de/ech/ech-0135/1.1.0',
  '0155': 'https://www.ech.ch/de/ech/ech-0155/4.3.0',
  '0228': 'https://www.ech.ch/de/ech/ech-0228/1.3.0',
  '0260': 'https://www.ech.ch/de/ech/ech-0260/2.0.0',
};
const ECH_VER = {
  '0007': '6.0', '0010': '8.1.0', '0011': '9.0.0', '0044': '4.1', '0045': '4.3.1', '0104': '1.0.0',
  '0135': '1.1.0', '0155': '4.3.0', '0228': '1.3.0', '0260': '2.0.0',
};
const ECH_FG = {
  '0007': 'Meldewesen', '0010': 'Meldewesen', '0011': 'Meldewesen', '0044': 'Meldewesen',
  '0104': 'Meldewesen', '0135': 'Meldewesen', '0045': 'Politische Rechte', '0155': 'Politische Rechte',
  '0228': 'Politische Rechte', '0260': 'Bildung',
};
const R_ECH = (nr) => ({ label: `eCH-${nr} V${ECH_VER[nr]}`, url: ECH_URL[nr] });

/* Ein eCH-Standard als Quelle selbst, mit der Fachgruppe als Verantwortung */
const ECH = (nr, element, extra = {}) => ({
  source: `eCH-${nr} V${ECH_VER[nr]}${element ? ` · ${element}` : ''}`,
  url: ECH_URL[nr],
  owner: 'eCH',
  ownerLong: `Fachgruppe ${ECH_FG[nr] || ''}`.trim(),
  status: nr === '0104' ? 'in Arbeit' : 'genehmigt',
  warn: nr === '0104',
  ...extra,
});

/* Gesetze, aufgelöst über den Datendienst von Fedlex */
const LAW = {
  SchKG: { label: 'SchKG', eli: '11/529_488_529' },
  StReG: { label: 'StReG', eli: '2022/600' },
  VZV: { label: 'VZV', eli: '1976/2423_2423_2423' },
  OR: { label: 'OR', eli: '27/317_321_377' },
  BBG: { label: 'BBG', eli: '2003/674' },
  MedBG: { label: 'MedBG', eli: '2007/537' },
  GesBG: { label: 'GesBG', eli: '2020/16' },
  HMG: { label: 'HMG', eli: '2001/422' },
  AMBV: { label: 'AMBV', eli: '2018/786' },
  KVG: { label: 'KVG', eli: '1995/1328_1328_1328' },
  VVK: { label: 'VVK', eli: '2007/101' },
  WeBiG: { label: 'WeBiG', eli: '2016/132' },
  UIDG: { label: 'UIDG', eli: '2010/705' },
  AHVG: { label: 'AHVG', eli: '63/837_843_843' },
};
const R_LAW = (k, art, text) => ({
  label: `${text || LAW[k].label}${art ? ` Art. ${art.replace(/_/g, '')}` : ''}`,
  url: FEDLEX(LAW[k].eli, art),
});
const GESETZ = (k, art, owner, extra = {}) => ({
  source: `${LAW[k].label}${art ? ` Art. ${art.replace(/_/g, '')}` : ''}`,
  url: FEDLEX(LAW[k].eli, art),
  ...owner,
  ...extra,
});

/* Konzepte in I14Y, wie sie die öffentliche Schnittstelle liefert */
const K = {
  officialName: { concept: 'personOfficialName', version: '1.0.0', url: I14Y('5fd27bff-8bd7-49d9-a4e3-c68e4f791cef'), ...BFS, status: 'Standard', refs: [MERKMAL(211), R_ECH('0044')] },
  firstName: { concept: 'personFirstName', version: '1.0.0', url: I14Y('aecd306b-91c0-4854-a508-00dc570cb64b'), ...BFS, status: 'Standard', refs: [MERKMAL(221), R_ECH('0044')] },
  dateOfBirth: { concept: 'dateOfBirth', version: '1.0.0', url: I14Y('cba34e18-bbed-4119-ae1a-3cf49d3a22ac'), ...BFS, status: 'Standard', refs: [MERKMAL(31), R_ECH('0044')] },
  sex: { concept: 'sex', version: '1.0.0', url: I14Y('86365acd-3ad1-40a3-a76a-447653a4da6f'), ...BFS, status: 'Standard', refs: [MERKMAL(33), R_ECH('0044'), { label: 'fedpol: PID_SEX_ISOIEC_5218', url: I14Y('08dd4c81-5af5-4690-8f93-942a7c02bddb') }], note: 'fedpol führt daneben ein eigenes Konzept nach ISO/IEC 5218.' },
  sexRetired: { concept: 'DV_SEXE', version: '2.0.0', url: I14Y('08dae1d6-4aab-d80c-96cc-4400b6cdae38'), ...BFS, status: 'zurückgezogen', warn: true, refs: [{ label: 'BFS: sex 1.0.0', url: I14Y('86365acd-3ad1-40a3-a76a-447653a4da6f') }, { label: 'fedpol: PID_SEX_ISOIEC_5218', url: I14Y('08dd4c81-5af5-4690-8f93-942a7c02bddb') }], note: 'Das Konzept ist zurückgezogen. Gültig ist heute sex 1.0.0 des BFS, daneben führt fedpol eines nach ISO/IEC 5218.' },
  placeOfOrigin: { concept: 'placeOfOriginName', version: '1.0.0', url: I14Y('61397a31-cfae-4e8a-bc8b-44227ea4f6cc'), ...BFS, status: 'Standard', refs: [R_ECH('0011'), R_ECH('0135')] },
  country: { concept: 'ST_ISO_3166_ALPHA_2_2024', version: '1.0.0', url: I14Y('08dc79aa-981b-7d9b-a00c-63519522b3c3'), ...BFS, status: 'erfasst', refs: [{ label: 'ISO 3166-1 alpha-2', url: 'https://www.iso.org/iso-3166-country-codes.html' }] },
  ahv: { concept: 'AHVN13', version: '1.0.0', url: I14Y('08dbcbbc-6826-fad6-973d-c76ab6ff6579'), ...ZAS, status: 'bevorzugter Standard', refs: [R_LAW('AHVG', '50_c'), { label: 'fedpol: Notation für VC', url: I14Y('822dd3d2-2413-4cf5-8985-53e339eb7725') }], note: 'Die Schreibweise mit Punkten für Verifiable Credentials regelt ein eigenes Konzept von fedpol.' },
  ageOver16: { concept: 'PID_AGE_OVER_16', version: '1.0.0', url: I14Y('08dd4ce2-e77f-9b1f-9373-c73daf9e6a3b'), ...FEDPOL, status: 'qualifiziert', warn: true, note: 'Die Beschreibung in I14Y lautet «15. Lebensjahr vollendet». Das wäre ab 15 Jahren, nicht ab 16.' },
  street: { concept: 'STRNAME', version: '1.0.0', url: I14Y('08d9993d-6898-4ef8-a1dc-51cdf305804c'), ...BFS, status: 'Standard', refs: [{ label: 'GWR-Merkmalskatalog', url: 'https://www.gwr.admin.ch/catalog/de/4.3/STRNAME/final' }] },
  zip: { concept: 'DPLZ4', version: '1.0.0', url: I14Y('08d9993f-6433-2c81-889c-9808d7d59a15'), ...BFS, status: 'Standard', refs: [{ label: 'Amtliches Ortschaftenverzeichnis', url: 'https://www.swisstopo.admin.ch/de/amtliches-ortschaftenverzeichnis' }] },
  town: { concept: 'DPLZNAME', version: '1.0.0', url: I14Y('08d99949-1d50-9ad2-b9d2-d0fb35d25b71'), ...BFS, status: 'Standard', refs: [{ label: 'Amtliches Ortschaftenverzeichnis', url: 'https://www.swisstopo.admin.ch/de/amtliches-ortschaftenverzeichnis' }] },
  municipality: { concept: 'GGDEID', version: '1.0.0', url: I14Y('08dacca8-bfc1-79ef-b856-5d40afba9b92'), ...BFS, status: 'Standard', refs: [R_ECH('0007')] },
  typeOfResidence: { concept: 'typeOfResidence', version: '1.0.0', url: I14Y('8286884c-c415-474b-b848-d777186d01cb'), ...BFS, status: 'Standard', refs: [MERKMAL(52), R_ECH('0011')] },
  arrivalDate: { concept: 'residenceArrivalDate', version: '1.0.0', url: I14Y('394d39ea-7922-43d2-9a06-3a23c85dd174'), ...BFS, status: 'Standard', refs: [R_ECH('0011')] },
  dvsIssuanceDate: { concept: 'issuanceDate', version: '1.0.0', url: I14Y('2c8ecd25-db10-4c33-933d-f629e2d91127'), ...DVS, status: 'unvollständig', refs: [R_ECH('0104')] },
  uid: { concept: 'uid', version: '1.0.0', url: I14Y('08d94abe-c8c8-91c1-8277-572449676426'), ...BFS, status: 'Standard', refs: [R_LAW('UIDG')] },
};

/* Konzepte, auf die eine I14Y-Struktur verweist, die aber nicht öffentlich sind */
const VERDECKT = (concept, extra = {}) => ({
  concept, version: '1.0.0', hidden: true, note: 'In I14Y nicht öffentlich.', ...extra,
});
/* Kein Standard, keine verantwortliche Stelle */
const OFFEN = (note) => ({ concept: null, note });

/* Weitere Quellen ausserhalb von I14Y und eCH */
const SRC = {
  bra: (element) => ({ source: `BRA.CH${element ? ` · ${element}` : ''}`, url: 'https://www.bra.ch', owner: 'BRA.CH', ownerLong: 'Plattform der Betreibungsämter' }),
  edu: (element) => ({ source: `Switch edu-ID · ${element}`, url: 'https://help.switch.ch/eduid/docs/unis/idm/update-affiliations', owner: 'Switch', ownerLong: 'Stiftung Switch' }),
  swissdec: (element) => ({ source: `Lohnstandard-CH · ${element}`, url: 'https://swissdec.ch', owner: 'Swissdec', ownerLong: 'Verein Swissdec' }),
  astra: (feld) => ({ source: `ASTRA-Weisungen · ${feld}`, url: 'https://www.astra.admin.ch/dam/astra/de/dokumente/dokumente-strassenverkehr/weisungen/fuehrerausweis-kreditkartenformat.pdf.download.pdf/Weisungen%20betreffend%20die%20Ausstellung%20von%20Lernfahr-%20und%20F%C3%BChrerausweisen.pdf', ...ASTRA, refs: [R_LAW('VZV')] }),
  medreg: (element) => ({ source: `MedReg · ${element}`, url: 'https://www.bag.admin.ch/de/medizinalberuferegister-medreg', ...BAG, refs: [R_LAW('MedBG'), R_LAW('GesBG')] }),
  gln: { source: 'GLN · Global Location Number', url: 'https://fhir.ch/ig/ch-core/NamingSystem-gln.html', owner: 'GS1', ownerLong: 'GS1, in der Schweiz vergeben über Refdata' },
  gtin: { source: 'GTIN · Global Trade Item Number', url: 'https://gs1.org/docs/idkeys/GS1_GTIN_Executive_Summary.pdf', owner: 'GS1' },
  zsr: { source: 'ZSR-Nummer · Zahlstellenregister', url: 'https://fhir.ch/ig/ch-core/NamingSystem-zsr.xml.html', owner: 'SASIS AG', refs: [R_LAW('KVG')] },
  ehic: (element) => ({ source: `EHIC · ${element}`, url: 'https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX%3A32010D0424%2809%29', ...EHIC_OWNER, refs: [{ label: 'Beschluss S2', url: 'https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX%3A32010D0424%2809%29' }] }),
  elm: (element, extra = {}) => ({ source: `ELM · ${element}`, url: 'https://europa.eu/europass/elm-browser/documentation/rdf/ontology/documentation/elm.html', ...EUKOM, ...extra }),
  euMicro: (element) => ({ source: `EU-Ratsempfehlung Microcredentials · ${element}`, url: 'https://education.ec.europa.eu/sites/default/files/2022-01/annex%201%20to%20the%20proposal%20on%20micro-credentials.pdf', owner: 'EU', ownerLong: 'Rat der Europäischen Union' }),
  swissmedic: (element) => ({ source: `Swissmedic-Betriebsbewilligung · ${element}`, url: FEDLEX(LAW.AMBV.eli), ...SWISSMEDIC, refs: [R_LAW('HMG'), R_LAW('AMBV')] }),
  elfa: (detail, refs = []) => ({ source: `Weisungen eLFA${detail ? ` · ${detail}` : ''}`, url: 'https://www.astra.admin.ch/dam/astra/de/dokumente/dokumente-strassenverkehr/weisungen/weisungen-pilotprojekt-elektronische-lernfahrausweise.pdf.download.pdf/Weisungen_Pilotprojekt_elektronische_Lernfahrausweise.pdf', ...ASTRA, status: 'Pilot', refs: [R_LAW('VZV', '150'), ...refs] }),
  iso: (element, refs = [], extra = {}) => ({ source: `ISO/IEC 18013-5 · ${element}`, url: 'https://www.iso.org/standard/69084.html', owner: 'ISO/IEC', ownerLong: 'JTC 1/SC 17', status: 'publiziert 2021', refs, ...extra }),
  educa: (feld, refs = []) => ({ source: `SchemaDMZ · ${feld}`, url: I14Y_SET('SchemaDMZ'), owner: 'Educa', ownerLong: 'Fachagentur von Bund und Kantonen', status: 'unvollständig', refs }),
  swissEdu: (attr) => ({ source: `swissEduPerson · ${attr}`, url: 'https://www.switch.ch/de/eduid', owner: 'Switch', ownerLong: 'Stiftung Switch, Attributspezifikation der Hochschulen' }),
  swissuni: (feld, refs = []) => ({ source: `Empfehlung Microcredential · ${feld}`, url: 'https://www.swissuniversities.ch/fileadmin/swissuniversities/Dokumente/Lehre/Themen/Digitalisierung/swissuniversities_Verifiable_Credentials_Use_Case_Microcredential_261125.pdf', owner: 'swissuniversities', ownerLong: 'Delegation Lehre, Version 25.11.2026', status: 'Empfehlung', refs }),
  sveb: (feld, refs = []) => ({ source: `ch_admin_education_proof · ${feld}`, owner: 'SVEB', ownerLong: 'Schweizerischer Verband für Weiterbildung', refs, note: 'Struktur in I14Y nicht öffentlich auffindbar.' }),
};

/* --------------------------- je Nachweis ------------------------------- */

const PERSON = { officialName: K.officialName, firstName: K.firstName, dateOfBirth: K.dateOfBirth };

export const STANDARDS = {
  wohnsitzbestaetigung: {
    givenName: K.firstName,
    familyName: K.officialName,
    dateOfBirth: K.dateOfBirth,
    residenceStreet: K.street,
    residencePostalCode: K.zip,
    residenceTown: K.town,
    municipalityBfsNumber: K.municipality,
    residenceType: K.typeOfResidence,
    moveInDate: K.arrivalDate,
    issuanceDate: K.dvsIssuanceDate,
  },

  'wohnsitzbestaetigung-rc': {
    issuing_date: ECH('0104', 'issueDate'),
    issuing_authority: ECH('0104', 'issuingAuthorityType'),
    municipality_id: K.municipality,
    municipality_name: ECH('0007', 'municipalityNameType'),
    official_name: K.officialName,
    first_name: K.firstName,
    date_of_birth: K.dateOfBirth,
    nationality: ECH('0011', 'nationalityDataType'),
    place_of_origin: K.placeOfOrigin,
    street: K.street,
    house_number: ECH('0010', 'houseNumber'),
    locality: ECH('0010', 'locality'),
    zip_code: K.zip,
    EGID: ECH('0011', 'EGIDType'),
    EWID: ECH('0011', 'EWIDType'),
    arrival_date: K.arrivalDate,
    comesFrom: ECH('0007', 'swissMunicipalityType'),
    departure_date: ECH('0011', 'departureDate'),
    goes_to: ECH('0007', 'swissMunicipalityType'),
  },

  studicard: {
    givenName: SRC.edu('Affiliation'),
    familyName: SRC.edu('Affiliation'),
    matriculationNumber: SRC.edu('Affiliation'),
    issuingInstitution: SRC.edu('Affiliation'),
    expiryDate: { concept: null, owner: 'Hochschulen', ownerLong: 'über swissuniversities', note: 'Kein publizierter Standard.' },
  },

  microcredential: {
    given_name: SRC.swissEdu('givenName'),
    family_name: SRC.swissEdu('surname'),
    birth_date: SRC.swissEdu('swissEduPersonDateOfBirth'),
    place_of_origin: { ...K.placeOfOrigin, note: 'Entsprechung beim BFS. Die Empfehlung verweist nicht darauf.' },
    place_of_birth: OFFEN('Freier Text, kein Konzept zugeordnet.'),
    swiss_edu_person_matriculation_number: SRC.swissEdu('swissEduPersonMatriculationNumber'),
    title_microcredential: SRC.swissuni('title_microcredential', [{ label: 'EU-Ratsempfehlung, Pflichtelement 2', url: 'https://education.ec.europa.eu/sites/default/files/2022-01/annex%201%20to%20the%20proposal%20on%20micro-credentials.pdf' }]),
    place_of_issuance: SRC.swissuni('place_of_issuance', [{ label: 'EU-Ratsempfehlung, Pflichtelement 3', url: 'https://education.ec.europa.eu/sites/default/files/2022-01/annex%201%20to%20the%20proposal%20on%20micro-credentials.pdf' }]),
    awarding_institution: SRC.swissuni('awarding_institution', [{ label: 'EU-Ratsempfehlung, Pflichtelement 4', url: 'https://education.ec.europa.eu/sites/default/files/2022-01/annex%201%20to%20the%20proposal%20on%20micro-credentials.pdf' }]),
    awarding_institution_unit: SRC.swissuni('awarding_institution_unit'),
    responsible_person: SRC.swissuni('responsible_person'),
    issuing_date: SRC.swissuni('issuing_date', [{ label: 'EU-Ratsempfehlung, Pflichtelement 5', url: 'https://education.ec.europa.eu/sites/default/files/2022-01/annex%201%20to%20the%20proposal%20on%20micro-credentials.pdf' }]),
    learning_outcomes: SRC.swissuni('learning_outcomes', [{ label: 'EU-Ratsempfehlung, Pflichtelement 6', url: 'https://education.ec.europa.eu/sites/default/files/2022-01/annex%201%20to%20the%20proposal%20on%20micro-credentials.pdf' }]),
    ects: SRC.swissuni('ects', [{ label: 'ECTS Users Guide', url: 'https://education.ec.europa.eu/education-levels/higher-education/inclusive-and-connected-higher-education/european-credit-transfer-and-accumulation-system' }, { label: 'EU-Ratsempfehlung, Pflichtelement 7', url: 'https://education.ec.europa.eu/sites/default/files/2022-01/annex%201%20to%20the%20proposal%20on%20micro-credentials.pdf' }]),
    eqf_level: { ...SRC.swissuni('eqf_level', [{ label: 'EQF', url: 'https://europass.europa.eu/de/europaeischer-qualifikationsrahmen-eqr' }, { label: 'EU-Ratsempfehlung, Pflichtelement 8', url: 'https://education.ec.europa.eu/sites/default/files/2022-01/annex%201%20to%20the%20proposal%20on%20micro-credentials.pdf' }]), warn: true, note: 'Werte 1 bis 4 stehen für Studienstufen, nicht für EQF-Stufen.' },
    assessment_type: SRC.swissuni('assessment_type', [{ label: 'EU-Ratsempfehlung, Pflichtelement 9', url: 'https://education.ec.europa.eu/sites/default/files/2022-01/annex%201%20to%20the%20proposal%20on%20micro-credentials.pdf' }]),
    participation_form: SRC.swissuni('participation_form', [{ label: 'EU-Ratsempfehlung, Pflichtelement 10', url: 'https://education.ec.europa.eu/sites/default/files/2022-01/annex%201%20to%20the%20proposal%20on%20micro-credentials.pdf' }]),
    quality_assurance_type: SRC.swissuni('quality_assurance_type', [{ label: 'EU-Ratsempfehlung, Pflichtelement 11', url: 'https://education.ec.europa.eu/sites/default/files/2022-01/annex%201%20to%20the%20proposal%20on%20micro-credentials.pdf' }]),
  },

  ausbildungsnachweis: {
    family_name: PERSON.officialName,
    given_name: PERSON.firstName,
    birth_date: PERSON.dateOfBirth,
    issuer: SRC.sveb('Anbietername'),
    has_quality_label: SRC.sveb('Qualitätslabel'),
    quality_label: SRC.sveb('Qualitätslabel'),
    course_title: SRC.sveb('Titel des Angebots'),
    content: SRC.sveb('Inhalt'),
    date: SRC.sveb('Datum'),
    contact_learning_time_duration: SRC.sveb('Dauer Kontaktlernzeit'),
    has_learning_outcome_assessment: SRC.sveb('Überprüfung der Lernergebnisse'),
    learning_outcome_assessment_form: SRC.sveb('Form der Überprüfung'),
  },

  'bildungsnachweis-non-formal': {
    family_name: PERSON.officialName,
    given_name: PERSON.firstName,
    issuer: SRC.sveb('Anbietername'),
    awarding_body: SRC.elm('awardingBody'),
    has_quality_label: SRC.sveb('Qualitätslabel'),
    quality_label: SRC.sveb('Qualitätslabel'),
    course_title: SRC.sveb('Titel des Angebots', [{ label: 'ELM title', url: 'https://europa.eu/europass/elm-browser/documentation/rdf/ontology/documentation/elm.html' }]),
    offer_type: OFFEN('Neu. Keine Entsprechung in I14Y oder ELM.'),
    learning_outcome: SRC.elm('learningOutcome'),
    content: SRC.sveb('Inhalt'),
    issuance_date: SRC.sveb('Datum'),
    volume_of_learning: SRC.sveb('Dauer Kontaktlernzeit', [{ label: 'ELM volumeOfLearning', url: 'https://europa.eu/europass/elm-browser/documentation/rdf/ontology/documentation/elm.html' }]),
    learning_achievement_assessment: SRC.sveb('Überprüfung'),
    learning_achievement_assessment_type: SRC.sveb('Form der Überprüfung'),
    credential_id: SRC.elm('identifier'),
    issuing_country: SRC.elm('location', { refs: [{ label: 'BFS: ST_ISO_3166_ALPHA_2_2024', url: K.country.url }] }),
    qualification_award: SRC.elm('Qualification'),
    education_type: GESETZ('WeBiG', '3', SBFI),
    level_framework: SRC.elm('EQF-Zuordnung'),
    level_value: SRC.elm('EQF-Zuordnung'),
    participation_mode: SRC.euMicro('Pflichtelement 10'),
    stackable_towards: GESETZ('WeBiG', '7', SBFI, { refs: [{ label: 'EU-Ratsempfehlung, optionales Element 4', url: 'https://education.ec.europa.eu/sites/default/files/2022-01/annex%201%20to%20the%20proposal%20on%20micro-credentials.pdf' }] }),
    grade: SRC.elm('provenBy.grade'),
    qualification_verified: OFFEN('Abgeleitete Angabe. Kein Konzept erfasst.'),
  },

  maturitaetszeugnis: {
    issuingSchool: SRC.educa('schoolName', [R_ECH('0260')]),
    familyName: SRC.educa('officialName', [R_ECH('0011')]),
    givenName: SRC.educa('firstName', [R_ECH('0011')]),
    grades: SRC.educa('grade'),
    dateOfBirth: K.dateOfBirth,
    issuanceDate: OFFEN('Technische Ergänzung. Kein Konzept erfasst.'),
  },

  faehigkeitszeugnis: {
    familyName: K.officialName,
    givenName: K.firstName,
    dateOfBirth: K.dateOfBirth,
    qualificationType: GESETZ('BBG', '37', SBFI, { refs: [R_LAW('BBG', '38')] }),
    profession: ECH('0260', 'profession'),
    examYear: ECH('0260', 'examYear'),
    examType: ECH('0260', 'examType'),
    canton: ECH('0260', 'canton'),
    issuingAuthority: GESETZ('BBG', '38', SBFI),
  },

  'e-id': {
    family_name: K.officialName,
    given_name: K.firstName,
    birth_date: K.dateOfBirth,
    sex: K.sex,
    place_of_origin: K.placeOfOrigin,
    birth_place: VERDECKT('PID_PLACE_OF_BIRTH'),
    nationality: K.country,
    portrait: VERDECKT('PID_FACIAL_IMAGE'),
    personal_administrative_number: K.ahv,
    document_number: VERDECKT('EID_NUMBER'),
    issuance_date: VERDECKT('EID_ISSUANCE_DATE'),
    expiry_date: VERDECKT('EID_EXPIRY_DATE'),
    reference_id: VERDECKT('EID_REFERENCE_ID_TYPE, EID_REFERENCE_ID_EXPIRY_DATE', { version: null, note: 'Zwei Konzepte, in I14Y nicht öffentlich.' }),
    issuance_process: VERDECKT('EID_VERIFICATION_TYPE, GENERAL_TEXT_MEDIUM', { version: null, note: 'Zwei Konzepte, in I14Y nicht öffentlich.' }),
    legal_representation: OFFEN('Steht in Art. 15 BGEID. Kein Konzept erfasst.'),
    further_names: OFFEN('Steht in Art. 15 BGEID. Kein Konzept erfasst.'),
    distinctive_marks: OFFEN('Steht in Art. 15 BGEID. Kein Konzept erfasst.'),
    age_over_16: K.ageOver16,
    age_over_18: OFFEN('Kein Konzept erfasst. Für age_over_16 besteht eines von fedpol.'),
  },

  'beta-id': {
    family_name: K.officialName,
    given_name: K.firstName,
    birth_date: K.dateOfBirth,
    age_over_16: K.ageOver16,
    age_over_18: OFFEN('Im Datensatz ohne Konzeptverweis.'),
    age_over_65: OFFEN('Im Datensatz ohne Konzeptverweis.'),
    age_birth_year: VERDECKT('Geburtsjahr', { version: null }),
    sex: K.sexRetired,
    place_of_origin: VERDECKT('PID_PLACE_OF_ORIGIN', { refs: [{ label: 'BFS: placeOfOriginName', url: K.placeOfOrigin.url }] }),
    birth_place: VERDECKT('PID_PLACE_OF_BIRTH'),
    nationality: K.country,
    portrait: VERDECKT('PID_FACIAL_IMAGE'),
    personal_administrative_number: K.ahv,
    additional_person_info: VERDECKT('PID_ADDITIONAL_PERSON_INFORMATION'),
    document_number: VERDECKT('EID_NUMBER'),
    issuance_date: VERDECKT('EID_ISSUANCE_DATE'),
    expiry_date: VERDECKT('EID_EXPIRY_DATE'),
    reference_id_type: VERDECKT('EID_REFERENCE_ID_TYPE'),
    referende_id_expiry_date: VERDECKT('EID_REFERENCE_ID_EXPIRY_DATE'),
    verification_type: VERDECKT('EID_VERIFICATION_TYPE'),
    verification_organization: VERDECKT('GENERAL_TEXT_MEDIUM'),
    issuing_authority: VERDECKT('GENERAL_TEXT_MEDIUM'),
    issuing_country: K.country,
  },

  betreibungsauszug: {
    given_name: K.firstName,
    family_name: K.officialName,
    birthdate: K.dateOfBirth,
    address: ECH('0010', 'Postadresse'),
    issuing_date: GESETZ('SchKG', '8_a', BJ),
    debt_register_entries: GESETZ('SchKG', '8_a', BJ),
    issuing_authority: GESETZ('SchKG', null, BJ),
    extract_number: SRC.bra('Auszugsnummer'),
    third_reference: SRC.bra('Referenz für Dritte'),
    loss_certificates_count: GESETZ('SchKG', '149', BJ),
    bankruptcy_proceedings_count: GESETZ('SchKG', null, BJ),
    comments: SRC.bra('Bemerkungsfeld'),
    attachment: SRC.bra('amtliches PDF'),
  },

  strafregisterauszug: {
    givenName: K.firstName,
    familyName: K.officialName,
    dateOfBirth: K.dateOfBirth,
    extractType: GESETZ('StReG', null, BJ),
    hasEntries: GESETZ('StReG', null, BJ),
    referenceDate: GESETZ('StReG', null, BJ),
    issuanceDate: GESETZ('StReG', null, BJ),
  },

  stimmrechtsausweis: {
    isEntitled: ECH('0045', 'Stimm- und Wahlregister'),
    ballotDate: ECH('0228', 'Geschäft'),
    level: ECH('0155', 'Ebene'),
    municipality: ECH('0045', 'Gemeinde'),
    votingDistrict: ECH('0228', 'Stimmkreis'),
    cardSequenceNumber: ECH('0228', 'Kartensequenznummer'),
    issuanceDate: OFFEN('Technische Ergänzung. Kein Standard.'),
  },

  mitarbeitendenausweis: Object.fromEntries(
    ['given_name', 'family_name', 'employer_name', 'employee_number', 'job_title', 'issue_date', 'valid_until', 'photo', 'department']
      .map((k) => [k, OFFEN('Selbstdeklaration der Arbeitgeberin. Kein Standard.')]),
  ),

  fuehrerausweis: {
    familyName: SRC.astra('Feld 1'),
    givenName: SRC.astra('Feld 2'),
    dateOfBirth: SRC.astra('Feld 3'),
    homeTown: SRC.astra('Feld 3'),
    issuanceDate: SRC.astra('Feld 4a'),
    expiryDate: SRC.astra('Feld 4b'),
    issuingCanton: SRC.astra('Feld 4c'),
    licenceNumber: SRC.astra('Feld 5'),
    categories: SRC.astra('Feld 9'),
    categoryDates: SRC.astra('Felder 10 und 11'),
    restrictions: SRC.astra('Feld 12'),
  },

  elfa: {
    familyName: SRC.elfa('Name'),
    givenName: SRC.elfa('Vorname'),
    portrait: SRC.elfa('Foto'),
    signature: SRC.elfa('Unterschrift'),
    dateOfBirth: SRC.elfa('Geburtsdatum'),
    homeTown: SRC.elfa('Heimatort'),
    issuanceDate: SRC.elfa('Ausstelldatum'),
    expiryDate: SRC.elfa('Ablaufdatum'),
    issuingAuthority: SRC.elfa('ausstellende Behörde'),
    permitNumber: SRC.elfa('Nummer des Lernfahrausweises'),
    registerNumber: SRC.elfa('Register-Nummer'),
    faberPin: SRC.elfa('FABER-PIN'),
    category: SRC.elfa('Kategorie', [R_LAW('VZV', '3')]),
    categoryDetails: SRC.elfa('Zusatzangaben zur Kategorie'),
    additionalA: SRC.elfa('Zusatzangaben A'),
    additionalB: SRC.elfa('Zusatzangaben B'),
  },

  mdl: {
    family_name: SRC.iso('family_name'),
    given_name: SRC.iso('given_name'),
    birth_date: SRC.iso('birth_date'),
    issue_date: SRC.iso('issue_date'),
    expiry_date: SRC.iso('expiry_date'),
    issuing_country: SRC.iso('issuing_country', [{ label: 'ISO 3166-1 alpha-2', url: 'https://www.iso.org/iso-3166-country-codes.html' }]),
    issuing_authority: SRC.iso('issuing_authority'),
    document_number: SRC.iso('document_number'),
    portrait: SRC.iso('portrait'),
    driving_privileges: SRC.iso('driving_privileges'),
    un_distinguishing_sign: SRC.iso('un_distinguishing_sign'),
    sex: SRC.iso('sex', [{ label: 'ISO/IEC 5218', url: null }]),
    birth_place: SRC.iso('birth_place'),
    nationality: SRC.iso('nationality'),
    resident_address: SRC.iso('resident_address'),
    issuing_jurisdiction: SRC.iso('issuing_jurisdiction'),
    administrative_number: SRC.iso('administrative_number'),
    age_over_18: SRC.iso('age_over_NN'),
    age_birth_year: SRC.iso('age_birth_year'),
    signature_usual_mark: SRC.iso('signature_usual_mark'),
  },

  anstellungsbestaetigung: {
    given_name: SRC.swissdec('Personendaten'),
    family_name: SRC.swissdec('Personendaten'),
    birthdate: SRC.swissdec('Personendaten'),
    employer_name: SRC.swissdec('Arbeitgeberin'),
    employer_address: SRC.swissdec('Arbeitgeberin'),
    job_title: { ...GESETZ('OR', '330_a', {}), concept: null, note: 'Das Gesetz verlangt die Angabe, ein Datenstandard fehlt.' },
    duties: { ...GESETZ('OR', '330_a', {}), concept: null, note: 'Das Gesetz verlangt die Angabe, ein Datenstandard fehlt.' },
    workload_percent: SRC.swissdec('Beschäftigungsgrad'),
    employment_start: { ...GESETZ('OR', '330_a', {}), concept: null, note: 'Das Gesetz verlangt die Angabe, ein Datenstandard fehlt.' },
    employment_end: { ...GESETZ('OR', '330_a', {}), concept: null, note: 'Das Gesetz verlangt die Angabe, ein Datenstandard fehlt.' },
    place_of_issue: OFFEN('Entwurf im Prototyp. Kein Standard.'),
    issue_date: OFFEN('Entwurf im Prototyp. Kein Standard.'),
    purpose: OFFEN('Entwurf im Prototyp. Kein Standard.'),
    signatory: OFFEN('Entwurf im Prototyp. Kein Standard.'),
  },

  berufsausuebungsbewilligung: {
    familyName: SRC.medreg('Name'),
    givenName: SRC.medreg('Vorname'),
    gln: SRC.gln,
    profession: SRC.medreg('Beruf und Diplom'),
    register: GESETZ('GesBG', null, BAG, { refs: [{ label: 'NAREG, GDK', url: null }] }),
    authorisationType: GESETZ('MedBG', '36', BAG),
    authorisationCanton: { concept: null, owner: 'Kantone', ownerLong: 'kantonale Gesundheitsgesetze', note: 'Je Kanton eigen geregelt.' },
    authorisationDate: SRC.medreg('Zeitpunkt der Erteilung'),
    isValid: { concept: null, owner: 'Kantone', ownerLong: 'kantonale Gesundheitsgesetze', note: 'Je Kanton eigen geregelt.' },
    conditions: GESETZ('MedBG', '36', BAG, { note: 'Auflagen setzt der Kanton.' }),
    billingNumber: SRC.zsr,
  },

  betriebsbewilligung: {
    authorisationNumber: SRC.swissmedic('Bewilligungsnummer'),
    companyName: SRC.swissmedic('Inhaberin'),
    uid: K.uid,
    siteNumber: SRC.swissmedic('Betriebsstandort'),
    siteAddress: SRC.swissmedic('Adresse'),
    activities: GESETZ('AMBV', null, SWISSMEDIC),
    scope: GESETZ('AMBV', null, SWISSMEDIC),
    responsiblePerson: GESETZ('AMBV', null, SWISSMEDIC),
    validFrom: SRC.swissmedic('gültig ab'),
    isValid: GESETZ('HMG', null, SWISSMEDIC),
    conditions: SRC.swissmedic('Anhang'),
    authority: GESETZ('HMG', '5', SWISSMEDIC, { refs: [R_LAW('HMG', '18')] }),
  },

  versichertenkarte: {
    given_name: SRC.ehic('Vorname'),
    family_name: SRC.ehic('Name'),
    birthdate: SRC.ehic('Geburtsdatum'),
    card_id: GESETZ('VVK', '3', BAG),
    personal_id: GESETZ('VVK', '5', BAG, { refs: [{ label: 'ZAS: AHVN13', url: K.ahv.url }] }),
    institution_id: SRC.ehic('Kennnummer des Trägers'),
    issuing_state: SRC.ehic('ausstellender Staat'),
    expiry_date: SRC.ehic('Ablaufdatum'),
  },

  'e-rezept': {
    patient_first_name: OFFEN('Demo-Schema. Kein Standard.'),
    patient_last_name: OFFEN('Demo-Schema. Kein Standard.'),
    patient_date_of_birth: OFFEN('Demo-Schema. Kein Standard.'),
    medication_product_name: OFFEN('Demo-Schema. Kein Standard.'),
    medication_product_id: SRC.gtin,
    medication_dose: OFFEN('Demo-Schema. Kein Standard.'),
    medication_package_count: OFFEN('Demo-Schema. Kein Standard.'),
    medication_treatment_end_date: OFFEN('Demo-Schema. Kein Standard.'),
    medication_substitution_allowed: OFFEN('Demo-Schema. Kein Standard.'),
    prescriber_gln: SRC.gln,
    prescribing_org_name: OFFEN('Demo-Schema. Kein Standard.'),
    prescription_id: OFFEN('Demo-Schema. Kein Standard.'),
  },
};

/* Die erste Zeile der Zelle: das Konzept in I14Y oder die übrige Quelle. */
export function stdName(s) {
  if (s.concept) return `I14Y · ${s.concept}${s.version ? ` ${s.version}` : ''}`;
  return s.source || 'Kein Standard';
}

export function getStd(credentialId, key) {
  return STANDARDS[credentialId]?.[key] || null;
}
