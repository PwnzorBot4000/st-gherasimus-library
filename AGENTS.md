# Repository guidance

St. Gherasimus Library is a static browser app. Start at `index.html` and `scripts/main.js`. The UI lives in `scripts/ui/`, catalog and settings behavior in `scripts/api/`, spreadsheet mapping in `scripts/services/`, and styling in `styles/`. Keep changes compatible with the static server workflow in [README.md](README.md).

- Read `.agents.local.md` if present before operating on GitHub or looking for the maintainer's local reference materials. Use [CONTRIBUTING.md](CONTRIBUTING.md) for the shared verification and GitHub workflow.
- For workbook samples, import mapping, or spreadsheet diagnostics, read [inspect-catalog-workbooks](skills/inspect-catalog-workbooks/SKILL.md). Use synthetic records in repository fixtures and public examples.
- Books currently live in browser session storage. Terminal settings persist in local storage. Changes to result columns and search should respect the terminal preset and the planned per-location overrides.
