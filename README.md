# Aarkey CSV Toolkit

A privacy-first CSV cleanup tool by **Aarkey Designs**. Import, preview, clean and export CSV files directly in your browser.

## Features
- Import and preview CSV files locally.
- Remove completely empty rows.
- Detect duplicate values in a selected column (detection only; no rows are deleted).
- Normalize phone-number formatting while preserving a leading +.
- Export cleaned data as CSV.

## Privacy
Files are processed locally in your browser. There is no backend upload. Your CSV data is not sent to a server.

## Run locally
Open `index.html` in a modern browser. No build step or runtime dependencies are required.
Install Node.js 20+ and run tests with `npm test`.

## Project structure
- `assets/styles.css`
- `src/app.js`
- `src/csv.js`
- `tests/csv.test.js`
- `.github/workflows/tests.yml`
- `index.html`
- `package.json`
- `CONTRIBUTING.md`
- `SECURITY.md`
- `CHANGELOG.md`

## License
MIT. See [LICENSE](LICENSE).

Aarkey Designs — Design. Develop. Deliver.
