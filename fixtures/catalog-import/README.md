# Synthetic catalog import fixtures

Upload these `.xlsx` files through the app or read them with the bundled SheetJS module. The catalog layouts and value patterns come from local sample workbooks. All records, names, entry numbers, and sheet names here are synthetic. The fixtures can be regenerated from the repository root with `node fixtures/catalog-import/generate.mjs`. The generator uses only the bundled spreadsheet library and synthetic data in its source.

## Layouts based on readable samples

| Workbook | Cases to exercise |
| --- | --- |
| [standard-catalog.xlsx](standard-catalog.xlsx) | Valid control with accented Greek text, Excel and text dates, full and split codes, and one each of the `Δ`, `Ε`, and `Α` markers. Use it to check search and export or to seed a catalog before a failed upload. |
| [consolidated-catalog.xlsx](consolidated-catalog.xlsx) | Malformed title header at **D1** and unlabeled fourth code part in **M**. Cached formula code in **I2**, split-code fallback at row **3**, blank row **4**, spaced code at row **5**, missing title at row **6**. Also has a lookup tab and a second catalog-shaped tab. |
| [exhibition-catalog.xlsx](exhibition-catalog.xlsx) | Cached entry numbers at **B2–B3**. Excel date, two entry-reference forms, free text, and blanks in **C**. Spaced, delimited, and free-text codes. Blank split-code columns, padded and unpadded `ΝΑΙ` plus an unrecognized note in the lending column, and an empty exhibition flag. Also has an empty tab and title, author, and publisher lookup tabs. |
| [sparse-lending-catalog.xlsx](sparse-lending-catalog.xlsx) | Fourth code column absent entirely. Row **2** has a full code and partial split code, row **3** has an ID and date but no title, and row **4** stops after the date. |

## Import validation and unresolved behavior

The original local archive damage is represented by two intentionally damaged workbooks below. The additions and non-catalog layouts are synthetic scenarios for pending work. Their exact original layouts could not be verified from the damaged copies.

| Workbook | Cases to exercise |
| --- | --- |
| [additional-catalog-rows.xlsx](additional-catalog-rows.xlsx) | New record at row **2**, already imported record `9001` at row **3** when used after the standard catalog, conflicting duplicate at row **4**, and a missing ID at row **5**. Use for append and merge decisions. |
| [layout-and-location-variants.xlsx](layout-and-location-variants.xlsx) | Proposed variants for plural publisher, category, and sale columns. Includes conflicting location flags, case and whitespace differences, negative and unknown markers, zero and multi-digit copies, text year range, a numeric or mixed-script code, leading zeros in split parts, and placeholder code parts. |
| [shifted-row-columns.xlsx](shifted-row-columns.xlsx) | Recalled row-level issue, unconfirmed in the readable workbooks. Row **3** has date through publisher shifted one cell right, putting a date in the title column. Row **4** has title through year shifted left, putting the author in the title column. Entry ID, copies, and code stay in place. Rows **2** and **5** are aligned controls. |
| [empty-first-sheet.xlsx](empty-first-sheet.xlsx) | Empty first sheet followed by a valid catalog. |
| [non-catalog-first-sheet.xlsx](non-catalog-first-sheet.xlsx) | A synthetic borrower-log tab before a valid catalog. Its test member ID is invented. |
| [blank-header-row.xlsx](blank-header-row.xlsx) | Physically blank row **1** inside the worksheet range. Valid headers start on row **2**. |
| [header-only.xlsx](header-only.xlsx) | Valid headers and no records. |
| [missing-title-header.xlsx](missing-title-header.xlsx) | Records present, with the title column missing and an extra notes column. |
| [duplicate-and-extra-columns.xlsx](duplicate-and-extra-columns.xlsx) | Two title headers and data in **E2** beyond the last header. |
| [non-text-header.xlsx](non-text-header.xlsx) | Numeric value at **B1** in place of a text header. |
| [damaged-shared-strings.xlsx](damaged-shared-strings.xlsx) | Bad ZIP checksum for the shared strings member. |
| [damaged-worksheet.xlsx](damaged-worksheet.xlsx) | Bad ZIP checksum for the first worksheet member. |

For validation work, start with the standard catalog and then upload a fixture for the failure being tested. Check whether the upload reports the problem and whether the existing catalog is still present. These examples describe inputs. Decisions about how to classify ambiguous markers, interpret entry references, or merge additions are left to the import workflow.
