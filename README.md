# Ram & Medha – Wedding Invitation

Single-page wedding invitation for Ram & Medha.
Celebrations: **Saturday 30 & Sunday 31 January 2027**.

The published page is **one self-contained HTML file** (images embedded, only Google Fonts loaded from outside).
For editing, it is split into small source files under `src/`; `build.py` stitches them back into that one file.

Published artifact: https://claude.ai/artifact/1yDPEydFw8YEujmLbSmwWS
Full project background: [docs/HANDOFF.txt](docs/HANDOFF.txt) (brief, client feedback, design, content, known gaps).

## Build

Needs Python 3 (standard library only).

```sh
python3 build.py                     # -> dist/index.html (the single-file page)
python3 build.py --out ram-medha.html
python3 build.py --check some.html   # exit 1 if the build differs from some.html
```

Open `dist/index.html` in a browser, or serve it: `python3 -m http.server -d dist 8000`.
`dist/` is not committed; rebuild it whenever you change `src/`.

## Hosting (GitHub Pages)

Repo: https://github.com/bogdevil13/wedding-card
Live site: https://bogdevil13.github.io/wedding-card/

`.github/workflows/pages.yml` runs `python3 build.py` and publishes `dist/`:

- Push to `main` = build + deploy to the live site.
- Pull requests = build only (fails the check if the build breaks); no preview URL.
- Re-run manually from the Actions tab ("Run workflow").
- Custom domain later: repo Settings → Pages → Custom domain, then point DNS at GitHub Pages.

`netlify.toml` is kept for a possible move to Netlify (adds per-branch preview URLs).

Changes from a phone: Claude Code on the web / Claude mobile app, connected to the GitHub repo. Rules for those sessions are in `CLAUDE.md`.

## Source layout

```
src/
  index.html              page shell: <head>, and the include order for everything below
  pages/                  top-level screens (future #routes)
    home.html             hero: names, invitation lines, date, countdown   (id="home")
    welcome.html          "Welcome to our story" blessing section
    itinerary.html        mount point for one page per function           (id="pages")
  partials/
    svg-sprites.html      shared SVG symbols: monogram (#mono), divider (#dvd), petal (#pt)
    gate.html             opening palace doors + logo image (assets/images/logo.jpg)
    nav.html              fixed back-to-top (↑) button + auto-advance ring + music toggle + <audio> (assets/music/sample1.mp3)
  styles/
    tokens.css            colours + image variables (--i1..--i4)
    base.css              reset, body type, utility classes (.dv .sc .lb .it .gn)
    gate.css  nav.css  autoplay.css  hero-welcome.css  reveal.css  itinerary.css
    ambience.css          falling petals + sparkles
    animations.css        @keyframes and prefers-reduced-motion
  scripts/
    core.js               $() helper and gate element
    content.js            ALL EDITABLE CONTENT: countdown target, days, functions
    gate.js  navigation.js  autoplay.js  countdown.js  reveal.js  itinerary.js  ambience.js  music.js
  assets/images/
    lotus-arch.jpg        gate doors + Day 1 cards        (--i1)
    jasmine-diyas.jpg     hero background                 (--i2)
    ganesh-ghats.jpg      welcome background              (--i3)
    maroon-chiffon.jpg    Day 2 cards                     (--i4)
    sangeet-bg.jpg        dark gold-bokeh background of the #sangeet page (fades to ivory at its top/bottom edges)
    phere-bg.jpg          background of the #phere page (frame at 1 s of the supplied phere.mp4)
    logo.jpg              Ram & Medha logo on the gate (blended into the doors with multiply)
    haldi-bg.jpg          background of the #haldi page (yellow floral theme); its Hindi welcome lines use Tiro Devanagari Hindi
    ganesh.png mandap.png engagement.png baraat.png
                          gold line-art backdrops, one per page (faint, behind the card text); set via --m per page id at the end of itinerary.css
```

### Include rules

- A line containing only an include directive is replaced by that file:
  `<!-- @include pages/home.html -->`, `/* @include styles/base.css */`, `// @include scripts/music.js`.
  Paths are relative to the file holding the directive; included files may include others.
- Output order = include order in `src/index.html`. CSS cascade and JS execution follow it.
  All scripts share one `<script>` block, so `core.js` and `content.js` must come first.
- Local files referenced by `url(...)` in CSS, or `src=` / `poster=` in HTML, are embedded as base64.
  Paths are relative to the referencing file. Missing files fail the build.

## Editing content

- **Dates, days, functions:** `src/scripts/content.js`
  - `VENUE` – shared venue `{ n: name, c: city, u: directions link }`, shown on every page.
  - `TARGET` – countdown target (`2027-01-30T10:00:00+05:30`).
  - `DAYS` – two days `{ t: title, d: date shown on each page (30/01/2027), w: weekday, m: mood line, e: [events] }`. Each event: `id` (optional, fixes the #route), `n` name, `s` subtitle (empty = none), `tm` time, `h` medallion colour, `l` four welcome lines.
  - `DV` – Devanagari medallion words (event order).
- **Hero / welcome copy:** `src/pages/home.html`, `src/pages/welcome.html`.
- **Images:** replace a file in `src/assets/images/` (keep it ~760px wide, compressed JPEG), or point a variable in `tokens.css` at a new file.
- **Adding photos:** drop them in `src/assets/images/` and use `<img src="../assets/images/x.jpg">` from a page; the build embeds them. Large media (videos) bloat the single file; the build flags assets over 2 MB.
- Keep the `<meta name="claude:search">` description in `src/index.html` accurate.

## Pages and #hash routes

Every `.pg` element is one full-screen page with an `id`; the document scroll-snaps page by page (`base.css`).
Pages: `#home`, `#welcome`, then one per function, id = slug of its name, or the event's optional `id` field (`#ganesh-pooja`, `#haldi`, `#mandap-mamera`, `#sangeet`, `#sabha-engagement`, `#baraat`, `#phere`, `#reception`).
`navigation.js` keeps the URL hash in sync with the page in view, scrolls on `hashchange`, and skips the gate for any valid hash. No hash (`index.html`) = closed gate with scrolling locked; a tap, scroll/swipe forward or ↓/Space/Enter opens it and goes to `#home`, and Back returns to the gate. On every other page a tap (outside buttons) or a scroll moves forward one page; after the last page, a tap or scrolling/swiping down (or ↓/PageDown/Space) loops back to `/` (the closed gate, which opens itself again after 3 s).

Auto timers (`autoplay.js`): the closed gate opens itself after 7 s. On every page, the ring next to the music toggle fills one red quadrant every 3 s; at 12 s the page auto-advances exactly like a tap (the last page loops back to `/`). Any page change restarts the 12 s countdown. Clicking the ring pauses/resumes it (stays paused across pages until clicked again; shows a pause icon).

## Design

Palette: ivory `#fbf3e4`, ink `#5a3a32`, gold `#b08d4f`, rose `#e2a0a4` / petal `#f4bfc0`, maroon `#7a1f33` (accent), sage `#7d8f62`. Light only.
Fonts: Pinyon Script, Cormorant Garamond, Cinzel, Tiro Devanagari Hindi (Google Fonts, loaded from outside). Event headings use Ananda Namaste, embedded from `src/assets/fonts/ananda-namaste.ttf` (@font-face in `itinerary.css`), falling back to Pinyon Script.

## Status / next steps

v2 not yet reviewed by the client or visually verified in a browser. From `docs/HANDOFF.txt` §8 and §10:

1. Screenshot test on mobile (~360px) and desktop; fix logo overlap, hero fit, card heights.
2. Collect client feedback on logo, palette and itinerary cards.
3. Add real venues and any extra functions.
4. Add photo/video gallery and per-function illustrations.
5. Add subtle parallax, mandap reveal, diya/bell micro-animations.
6. Music: replace `src/assets/music/sample1.mp3` with the final licensed track.
