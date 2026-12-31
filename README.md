# GeoClue — GeoGuessr Tactical Clue Narrower

An interactive GeoGuessr study guide and live in-game clue narrower covering **94** official Google Street View countries and territories, synthesized from community conventions on GeoHints and GeoTips.

## Features

- **Visual Live Solver** — Tap clickable inline SVG clues (driving side, sun/hemisphere, road lines, stop sign words, curve chevrons, license plates, bollards, utility poles, scripts, car/camera meta, and `.tld` domain) to narrow down countries in real time.
- **Exact-Match Hero Card & Recovery Hints** — Automatically displays full hardware + region-guessing + identifier script tips when narrowed to 1 country, or suggests which single clue to drop on zero matches.
- **Slide-Over Country Drawer with Identifier Scripts** — Shows exact distinctive characters (`ł`, `ő`, `ș`, `І Ї Є Ґ`, `தமிழ்`, `止まれ`, etc.), real-world sample text, and neighbor contrast notes for every country.
- **Visual Galleries** — Bollards (28 SVG styles), Utility Poles (11 styles), Roads & Signs, License Plates, Car & Camera Meta (with Sun/Hemisphere compass diagram), Scripts & TLDs, and a continent-filterable Atlas.
- **Meta Flash Drill** — Keyboard-friendly quiz (`1`–`4` to answer, `Enter`/`Space` for next) with streak counter.
- **Zero-dependency static site** — Self-contained `index.html` + precompiled `styles.css` (17 KB minified) with automatic Light / Dark theme toggle.

## Chrome Side Panel Extension

A dedicated Manifest V3 **Chrome Side Panel** extension lives in [`extension/`](./extension) (downloadable as [`geoclue-extension.zip`](./geoclue-extension.zip) or directly from [geoclue.pages.dev/geoclue-extension.zip](https://geoclue.pages.dev/geoclue-extension.zip)).

### How to Install in Chrome
1. Download and unzip `geoclue-extension.zip`.
2. Open `chrome://extensions` in Google Chrome.
3. Enable **Developer mode** (top right).
4. Click **Load unpacked** and select the unzipped folder containing `manifest.json`.
5. Click the **GeoClue** toolbar icon (or press `Alt+Shift+G`) to keep it open beside GeoGuessr!

### Extension Features
- **Smart Auto-Detect input bar** — Type or paste URLs (`www.example.ro`, `shop.co.uk`), stop words (`BERHENTI`, `ALTO`), scripts (`Київ`, `止まれ`, `தமிழ்`), street words (`utca`), or car metas (`LHT snorkel`) to automatically toggle clue chips.
- **Visual SVG clue picker** sized for Chrome's narrow side panel + `↻ Reset` between rounds (`Alt+R`).
- **Personal Notes & Round Scratchpad** saved locally in `chrome.storage.local` — add custom clues directly onto any country's card.
- **Compact Visuals Cheat Sheet & Flash Drill** with keyboard shortcuts (`1`–`4`, `Enter`/`Space`).
- **Fair-play & privacy friendly** — only requests `sidePanel` and `storage` permissions; never reads or modifies GeoGuessr pages.

## Deployment

Automatically published via **Cloudflare Pages** connected to this GitHub repository (`main` branch). No build step required.
