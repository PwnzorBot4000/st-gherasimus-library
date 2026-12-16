# Catalog import reference

## Trace the app behavior

- [MainUI](../../../scripts/ui/main-ui.js) reads the first worksheet with the bundled SheetJS library using `sheet_to_json` and `header: 1`. The first row supplies column headers.
- [SpreadsheetMapper](../../../scripts/services/spreadsheet-mapper.js) normalizes known headers. It also uses expected positions and cell values to infer some unfamiliar headers. Inspect the normalized mapping before changing layout heuristics.
- [BooksApi](../../../scripts/api/books-api.js) converts rows into book records, assembles catalog codes, and writes the results to session storage. Export uses the standard header order, so compare actual fields as well as row counts.

## Cases to distinguish

- An archive can have a damaged worksheet or shared string table even if the browser parser returns rows. Check archive integrity before diagnosing missing headers.
- Blank or malformed headers can sometimes be inferred from neighboring columns. Check that imported records actually have titles and usable codes.
- The current conversion recognizes the single-letter location markers `Δ`, `Ε`, and `Α`. A spreadsheet may contain `ΝΑΙ` instead. Confirm which location a marker represents before adding a fallback.
- The exhibition layout may use the date column for references to entry numbers. Preserve the distinction between a date and an entry reference when designing the mapping.

Use a small synthetic workbook to capture the exact header, value, or layout that reproduces a defect. Keep real catalog rows, borrower records, and original workbooks outside public artifacts.
