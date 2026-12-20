# Working on this repo

Single-page wedding invitation for Ram & Medha. See README.md for layout, include rules and content locations.

- Edit files under `src/` only. `dist/` is build output and is not committed.
- After every change run `python3 build.py`; it must succeed before committing.
- Content (dates, functions, welcome lines) lives in `src/scripts/content.js`; page copy in `src/pages/`.
- Include order in `src/index.html` is the output order; keep `core.js` and `content.js` first.
- Keep the output one self-contained HTML file: local assets only, referenced by relative path so the build embeds them.
- Keep the `<meta name="claude:search">` description in `src/index.html` accurate.
- One branch per change, with a short descriptive commit message, merged via pull request. The GitHub Actions workflow builds every PR; merging to `main` deploys the live site (https://bogdevil13.github.io/wedding-card/).
- Update README.md when the structure, routes or content locations change.
