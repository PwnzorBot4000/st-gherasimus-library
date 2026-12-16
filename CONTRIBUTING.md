# Contributing

## Local workflow

Run the app with the [static server command](README.md#run-locally). The repository has no package install or build step. Prefer small changes on a branch with a pull request describing the user-facing behavior and how you checked it.

Use the app's normal browser entry point to verify changes. For catalog changes, import a synthetic workbook, check the affected fields in the results and book details, and export it again if mapping or export changed. For terminal or search changes, try the relevant presets, switch between them, and reload to check settings that should persist.

Run `git diff --check` and syntax-check changed JavaScript as ES modules. For example:

```sh
node --input-type=module --check < scripts/api/books-api.js
```

## GitHub

Use GitHub pull requests for code review and Issues for public discussion. The maintainer tracks planned work on a private GitHub Project. Find both links in [README.md](README.md#github). Keep local account instructions in the ignored `.agents.local.md` file.

If you use multiple GitHub accounts, check the authenticated login at the start of each GitHub operation or batch:

```sh
env -u GH_TOKEN -u GITHUB_TOKEN gh api --hostname github.com user --jq .login
```

Continue with the intended account and use the same environment for subsequent `gh` commands. Use explicit repository and project owner arguments where available.

## Documentation and sample data

Keep operator instructions and technical documentation in [docs/](docs/) so they can be reviewed with the code. Use the [workbook skill](skills/inspect-catalog-workbooks/SKILL.md) to inspect local workbooks and use synthetic workbooks for shareable examples. Confirm that any artwork or reference material is suitable for publication before adding it.
