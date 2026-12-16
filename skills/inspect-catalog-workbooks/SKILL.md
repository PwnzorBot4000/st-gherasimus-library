---
name: inspect-catalog-workbooks
description: 'Inspect St. Gherasimus Library Excel workbooks and diagnose catalog import, worksheet layout, header mapping, or round-trip problems.'
---

# Inspect catalog workbooks

1. Choose an explicit workbook path. See the repository's `.agents.local.md` if present for the maintainer's sample directory. Use synthetic data when sharing a reproducer.
2. From the repository root, run `python3 skills/inspect-catalog-workbooks/scripts/inspect_workbook.py <workbook.xlsx>`. The script checks the archive and reports worksheet positions, dimensions, and populated rows without printing cells or sheet names. It exits unsuccessfully if a file is unreadable or its first sheet is empty.
3. For catalog behavior, follow [the import reference](references/catalog-import.md). Compare the spreadsheet's source structure with the app's parsed rows, mapped fields, and exported output as needed.
