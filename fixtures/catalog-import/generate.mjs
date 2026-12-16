import { writeFileSync } from 'node:fs';
import * as xlsx from '../../scripts/external/xlsx.mjs';

const headers = [
  'Α/Α', 'ΑΡΙΘΜΟΣ ΕΙΣΑΓΩΓΗΣ', 'ΗΜΕΡΟΜΗΝΙΑ', 'ΤΙΤΛΟΣ', 'ΣΥΓΓΡΑΦΕΑΣ',
  'ΕΚΔΟΤΗΣ', 'ΧΡΟΝΟΛΟΓΙΑ', 'ΑΝΤΙΤΥΠΑ', 'ΚΩΔΙΚΟΣ', 'Κατ1', 'Κατ2', 'Κατ3',
  'Κατ4', 'ΔΑΝΕΙΣΤΙΚΗ', 'ΕΚΘΕΣΗ', 'ΑΝΑΓΝΩΣΤΗΡΙΟ', 'ΠΕΡΙΓΡΑΦΗ',
];
const blank = undefined;

function workbookBytes(sheets) {
  const workbook = xlsx.utils.book_new();
  for (const [name, rows] of sheets) {
    const sheet = xlsx.utils.aoa_to_sheet(rows);
    if (rows[0]?.length === 0 && sheet['!ref']) {
      // Include the deliberately blank first row in the range SheetJS reads.
      const range = xlsx.utils.decode_range(sheet['!ref']);
      range.s.r = 0;
      sheet['!ref'] = xlsx.utils.encode_range(range);
    }
    xlsx.utils.book_append_sheet(workbook, sheet, name);
  }
  return xlsx.write(workbook, { bookType: 'xlsx', type: 'buffer', bookSST: true, compression: false });
}

function save(name, bytes) {
  writeFileSync(new URL(name + '.xlsx', import.meta.url), bytes);
}

function writeWorkbook(name, sheets) {
  save(name, workbookBytes(sheets));
}

function excelDate(year, month, day) {
  const serial = (Date.UTC(year, month - 1, day) - Date.UTC(1899, 11, 30)) / 86400000;
  return { t: 'n', v: serial, z: 'dd/mm/yyyy' };
}

const standardRows = [
  headers,
  [1, 9001, excelDate(2024, 2, 12), 'Το ρολόι της χάρτινης πόλης', 'Άννα Δοκιμή', 'Εκδόσεις Δείγμα Α',
    2020, 2, '4Γδ12', 4, 'Γ', 'δ', 12, 'Δ', blank, blank, 'Συνθετική περιγραφή για δοκιμή αναζήτησης.'],
  [2, 9002, '13/2/2024', 'Η λίμνη με τα μολύβια', 'Πέτρος Δοκιμή', 'Εκδόσεις Δείγμα Β',
    2021, 1, '11Βα7', 11, 'Β', 'α', 7, blank, 'Ε'],
  [3, 9003, excelDate(2024, 2, 14), 'Το λεωφορείο των αστεριών', 'Πέτρος Δοκιμή', 'Εκδόσεις Δείγμα Α',
    2022, 3, '7Ζκ31', 7, 'Ζ', 'κ', 31, blank, blank, 'Α'],
];
const standardWorkbook = workbookBytes([['Κατάλογος', standardRows]]);
save('standard-catalog', standardWorkbook);

writeWorkbook('shifted-row-columns', [['Μετατοπισμένα πεδία', [
  headers,
  standardRows[1],
  // C–F moved right into D–G. The original year was blank.
  [2, 9701, blank, excelDate(2024, 3, 7), 'Το σκοινί με τα φαναράκια', 'Μαρία Δοκιμή',
    'Εκδόσεις Δείγμα Γ', 2, '6Θα31', 6, 'Θ', 'α', 31, 'Δ'],
  // D–G moved left into C–F. The original date was blank.
  [3, 9702, 'Η αυλή χωρίς σκάλες', 'Πέτρος Δοκιμή', 'Εκδόσεις Δείγμα Δ', 2022, blank,
    1, '6Θα32', 6, 'Θ', 'α', 32, 'Δ'],
  standardRows[2].map((value, index) => index === 0 ? 4 : value),
]]]);

const unlabeledCodeHeaders = [...headers];
unlabeledCodeHeaders[12] = blank;
const malformedTitleHeaders = [...unlabeledCodeHeaders];
malformedTitleHeaders[3] = '01,---+';

writeWorkbook('consolidated-catalog', [
  ['Κύριος κατάλογος', [
    malformedTitleHeaders,
    [blank, 9101, excelDate(2024, 3, 3), 'Ο κήπος από χρωματιστό χαρτί', 'Άννα Δοκιμή', 'Εκδόσεις Δείγμα Γ',
      blank, 2, { t: 's', v: '4Γδ21', f: 'J2&K2&L2&M2' }, 4, 'Γ', 'δ', 21, 'Δ'],
    [blank, 9102, '4/3/2024', 'Οι μυστικές γέφυρες της βροχής', 'Μαρία Δοκιμή', 'Εκδόσεις Δείγμα Γ',
      'χ.χ.', 12, blank, 4, 'Γ', 'δ', 22, 'Δ'],
    [],
    [blank, 9103, blank, 'Ο φάρος με τα κουμπιά', blank, 'Εκδόσεις Δείγμα Δ',
      2023, 1, '4 Γ δ 23', 4, 'Γ', 'δ', 23],
    [blank, 9104, excelDate(2024, 3, 5), blank, blank, 'Εκδόσεις Δείγμα Δ',
      blank, 1, blank, 4, 'Γ', 'δ', 24],
  ]],
  ['Βοηθητικές λίστες', [
    ['ΕΚΔΟΤΗΣ', blank, blank, 'ΣΥΓΓΡΑΦΕΑΣ'],
    ['Εκδόσεις Δείγμα Γ', blank, blank, 'Άννα Δοκιμή'],
  ]],
  ['Προς καταχώριση', [
    unlabeledCodeHeaders,
    [blank, blank, blank, 'Οι σκάλες από βαμβάκι', 'Μαρία Δοκιμή', 'Εκδόσεις Δείγμα Γ', 2023, 2],
  ]],
]);

writeWorkbook('exhibition-catalog', [
  ['Έκθεση', [
    unlabeledCodeHeaders,
    [blank, { t: 'n', v: 9201, f: '9200+1' }, excelDate(2024, 5, 11),
      'Το θέατρο των σκιών από χαρτί', 'Μαρία Δοκιμή', 'Εκδόσεις Δείγμα Ε',
      2020, 1, '5-Δ-θ-31', blank, blank, blank, blank, 'ΝΑΙ'],
    [blank, { t: 'n', v: 9202, f: 'B2+1' }, 'ΑΡ. ΕΙΣ. 9001',
      'Η πυξίδα με τις κορδέλες', 'Πέτρος Δοκιμή', 'Εκδόσεις Δείγμα Ζ',
      'χ.χ.', 14, '5 Δ θ 32', blank, blank, blank, blank, ' ΝΑΙ '],
    [blank, 9203, 'ΑΡ ΕΙΣ 9102', 'Το εργαστήριο της χαρτογράφησης', blank, 'Εκδόσεις Δείγμα Ε',
      blank, blank, blank, blank, blank, blank, blank, 'ΣΗΜΕΙΩΣΗ'],
    [blank, 9204, 'χωρίς ημερομηνία', 'Τα σύννεφα του εργαστηρίου', 'Άννα Δοκιμή', blank,
      2022, 'άγνωστο', 'κωδικός υπό έλεγχο', blank, blank, blank, blank, blank, blank, blank,
      'Συνθετική σημείωση χωρίς ένδειξη τοποθεσίας.'],
    [blank, blank, blank, 'Το συρτάρι με τα βότσαλα', 'Μαρία Δοκιμή'],
    [],
    [blank, 9205, blank, blank, blank, 'Εκδόσεις Δείγμα Ε'],
  ]],
  ['Κενό', []],
  ['Τίτλοι', [['ΤΙΤΛΟΣ'], ['Το χάρτινο σιντριβάνι']]],
  ['Συγγραφείς', [['ΣΥΓΓΡΑΦΕΑΣ'], ['Στέφανος Δοκιμή']]],
  ['Εκδότες', [['ΕΚΔΟΤΗΣ'], ['Εκδόσεις Δείγμα Ζ']]],
]);

writeWorkbook('sparse-lending-catalog', [['Δανειστική', [
  headers.filter((_, index) => index !== 12),
  [blank, 9301, excelDate(2022, 9, 15), 'Η γέφυρα από σπάγκο', 'Άννα Δοκιμή', 'Εκδόσεις Δείγμα Α',
    2019, 2, '2Κλ8', 2, 'Κ', 'λ', 'Δ'],
  [blank, 9302, excelDate(2022, 9, 16), blank, blank, 'Εκδόσεις Δείγμα Α',
    blank, blank, blank, blank, blank, blank, 'Δ'],
  [blank, 9303, excelDate(2022, 9, 17)],
]]]);

writeWorkbook('additional-catalog-rows', [['Προσθήκες', [
  ['ΑΡΙΘΜΟΣ ΕΙΣΑΓΩΓΗΣ', 'ΤΙΤΛΟΣ', 'ΣΥΓΓΡΑΦΕΑΣ', 'ΕΚΔΟΤΗΣ', 'ΚΩΔΙΚΟΣ'],
  [9401, 'Το πηγάδι με τις ζωγραφιές', 'Μαρία Δοκιμή', 'Εκδόσεις Δείγμα Β', '6Θα1'],
  [9001, 'Το ρολόι της χάρτινης πόλης', 'Άννα Δοκιμή', 'Εκδόσεις Δείγμα Α', '4Γδ12'],
  [9401, 'Το πηγάδι στη χάρτινη αυλή', 'Μαρία Δοκιμή', 'Εκδόσεις Δείγμα Β', '6Θα2'],
  [blank, 'Ο περίπατος των γαλάζιων ρολογιών', 'Πέτρος Δοκιμή'],
]]]);

writeWorkbook('layout-and-location-variants', [['Παραλλαγές', [
  ['Τίτλος', 'ΣΥΓΓΡΑΦΕΑΣ', 'ΕΚΔΟΤΕΣ', 'ΚΑΤΗΓΟΡΙΑ', 'ΠΩΛΗΣΗ', 'ΧΡΟΝΟΛΟΓΙΑ', 'ΑΝΤΙΤΥΠΑ',
    'ΚΩΔΙΚΟΣ', 'Κατ. 1', 'Κατ. 2', 'Κατ. 3', 'Κατ. 4', 'ΔΑΝΕΙΣΤΙΚΗ', 'ΕΚΘΕΣΗ', 'ΑΝΑΓΝΩΣΤΗΡΙΟ'],
  ['Η αυλή με τους χαρταετούς', 'Μαρία Δοκιμή', 'Εκδόσεις Δείγμα Α / Εκδόσεις Δείγμα Β',
    'Ιστορία', 'ΔΕΝ ΠΩΛΕΙΤΑΙ', '2001–2003', 0, '3Βα2', 7, 'Γ', 'β', 11, 'Δ', 'Ε', 'Α'],
  ['Οι βελόνες του κύματος', 'Πέτρος Δοκιμή', 'Εκδόσεις Δείγμα Ε',
    'Γλώσσα', '1/2 ΔΕΝ ΠΩΛΕΙΤΑΙ', 2020, '12', blank, '03', 'Β', 'α', '002', 'ΟΧΙ', 'ΝΑΙ', 'Ναι'],
  ['Τα παράθυρα από χαρτόνι', 'Άννα Δοκιμή', blank, blank, blank, blank, '?', 1234,
    blank, 'ΧΧ', 'χχ', blank, ' ΝΑΙ ', ' ΟΧΙ ', '?'],
  ['Οι χάρτες της αποθήκης', 'Άννα Δοκιμή', blank, blank, blank, blank, 1,
    '3Ba2', 3, 'Β', blank, 2],
]]]);

writeWorkbook('empty-first-sheet', [['Κενό', []], ['Κατάλογος', standardRows]]);
writeWorkbook('non-catalog-first-sheet', [
  ['Μητρώο δοκιμής', [['ΚΩΔΙΚΟΣ ΜΕΛΟΥΣ', 'ΗΜΕΡΟΜΗΝΙΑ ΔΑΝΕΙΣΜΟΥ', 'ΕΠΙΣΤΡΟΦΗ'],
    ['MEMBER-TEST-001', excelDate(2024, 1, 1), 'Εκκρεμεί']]],
  ['Κατάλογος', standardRows],
]);
writeWorkbook('missing-title-header', [['Χωρίς τίτλο', [
  ['ΑΡΙΘΜΟΣ ΕΙΣΑΓΩΓΗΣ', 'ΣΥΓΓΡΑΦΕΑΣ', 'ΚΩΔΙΚΟΣ', 'ΣΗΜΕΙΩΣΕΙΣ'],
  [9501, 'Άννα Δοκιμή', '3Βα2', 'Δεδομένα χωρίς στήλη τίτλου'],
]]]);
writeWorkbook('header-only', [['Μόνο επικεφαλίδες', [headers]]]);
writeWorkbook('blank-header-row', [['Κενή επικεφαλίδα', [[], ...standardRows]]]);
writeWorkbook('duplicate-and-extra-columns', [['Επικεφαλίδες', [
  ['ΑΡΙΘΜΟΣ ΕΙΣΑΓΩΓΗΣ', 'ΤΙΤΛΟΣ', 'ΤΙΤΛΟΣ', 'ΕΚΔΟΤΗΣ'],
  [9601, 'Τίτλος από τη μία στήλη', 'Άλλος τίτλος από τη δεύτερη στήλη',
    'Εκδόσεις Δείγμα Η', 'Δεδομένα πέρα από την τελευταία επικεφαλίδα'],
]]]);
writeWorkbook('non-text-header', [['Αριθμητική επικεφαλίδα', [
  ['ΑΡΙΘΜΟΣ ΕΙΣΑΓΩΓΗΣ', 42, 'ΣΥΓΓΡΑΦΕΑΣ'],
  [9602, 'Ο τίτλος κάτω από έναν αριθμό', 'Άννα Δοκιμή'],
]]]);

function corruptMember(workbook, marker) {
  // The writer stores ZIP members without compression. Modify a payload byte
  // without updating its checksum, leaving the rest of the workbook readable.
  const bytes = Buffer.from(workbook);
  const position = bytes.indexOf(marker);
  if (position === -1 || bytes.indexOf(marker, position + 1) !== -1) {
    throw new Error('Expected one ZIP payload marker: ' + marker);
  }
  bytes[position] ^= 1;
  return bytes;
}

save('damaged-shared-strings', corruptMember(standardWorkbook, 'Το ρολόι της χάρτινης πόλης'));
save('damaged-worksheet', corruptMember(standardWorkbook, '<dimension ref="A1:Q4"'));
