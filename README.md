# Ram & Medha – Wedding Invitation

Single-file, self-contained HTML wedding invitation for Ram & Medha.
Celebrations: **Saturday 30 & Sunday 31 January 2027**.

- `index.html` – the site (v2, light ivory/gold theme). Reference images are embedded as base64 JPEGs in CSS variables; the only external resource is the Google Fonts stylesheet.
- `docs/HANDOFF.txt` – full project handoff: client brief, feedback on v1, design system, content, known limitations and next steps.

Published artifact: https://claude.ai/artifact/1yDPEydFw8YEujmLbSmwWS

## Run locally

Open `index.html` in a browser, or serve the folder:

```sh
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Editing content

All dates, days and functions live in one place inside the `<script>` block, between
`// ===== EDIT HERE` and `// ====`:

- `TARGET` – countdown target (`2027-01-30T10:00:00+05:30`).
- `DAYS` – two days `{ t: title, m: mood line, e: [events] }`.
  Each event: `n` name, `s` subtitle, `tm` time, `v` venue (optional), `h` medallion accent colour, `l` four welcome lines.
- `DV` – Devanagari medallion words (in event order).
- `WD` – calendar tile labels.

Hero and welcome copy is plain HTML in the body. Keep the `<meta name="claude:search">` tag accurate after edits.

## Design

Palette: ivory `#fbf3e4`, ink `#5a3a32`, gold `#b08d4f`, rose `#e2a0a4` / petal `#f4bfc0`, maroon `#7a1f33` (accent), sage `#7d8f62`. Light only.
Fonts: Pinyon Script, Cormorant Garamond, Cinzel, Tiro Devanagari Hindi.

## Status / next steps

v2 has not been reviewed by the client or visually verified in a browser. See section 8 and 10 of `docs/HANDOFF.txt`:

1. Screenshot test on mobile (~360px) and desktop; fix logo overlap, hero fit, card heights.
2. Collect client feedback on logo, palette and itinerary cards.
3. Add real venues and any extra functions.
4. Add photo/video gallery slot and per-function illustrations.
5. Add subtle parallax, mandap reveal, diya/bell micro-animations.
6. Swap synth music for a licensed instrumental track if supplied.
