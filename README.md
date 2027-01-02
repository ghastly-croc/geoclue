# GeoClue — GeoGuessr Tactical Clue Narrower (v2 Verified)

An interactive GeoGuessr study guide and live in-game clue narrower covering **116** official Google Street View countries and territories (including **14** 2024–2026 road coverage additions/returns). Cross-checked against real-world data from `geomastr.com`, `signlore.org`, `buffl.co`, and `geometas.com`.

## What's New in v2

- **Verified Real-World Dataset (116 countries & territories)** — Fixed inaccurate v1 mappings (e.g. `KH`, `ZA`, `IN`, `NL`/`BE`/`LU`, `DK`, `NO`/Baltics, `ES`/`PT`, `BW`/`KE`/`UG`/`RW`, `NA`, `MY`/`ID`, `LB`, `OM`, `QA`, `BD`, `NP`, `LI`, `GT`, `DO`/`PA`/`PR`) and added 2024–2026 Street View launches (`OM`, `LI`, `NA`, `VN` returned, `NP` roads, `CR`, `CY`, `BA`, `PY`, `ST`, `LB` roads, `KZ`, `GE`, `XK`).
- **Realistic Technical Spec-Sheet SVGs** — Upgraded from flat cartoons to bevel-shaded technical illustrations on crisp blueprint inspection stages:
  - **41 Bollards** with side-by-side `FRONT` / `BACK` reflector views
  - **19 Utility Poles** with insulators, crossbars, catenary wires & shading
  - **26 License Plates** with accurate ratios, strips & non-EU distinctions (`in-hsrp`, `plain-white`, `om-3panel`, `qa-maroon`, `ng-green`, `dk-red-rim`, `be-red`, `si-green`, `ru-box`, `ua-flag`, `mercosur`, etc.)
  - **8 Road Line Patterns** (including `all-yellow` & `red-edge`) & **8 Mounted Chevron Boards** (including `black-white` & `yellow-blue`)
- **11-Point Country Breakdown** — Every country drawer and extension sheet now breaks down: Instant Tells, **Vector Flag Identifier (w/ lookalike tips)**, Identifier Script, Stop/Street/Phone/Currency, Bollards, Utility Poles, License Plates, Road Markings, Signage & Chevrons, Google Car & Camera, and Landscape & Region Guessing.
- **116 Bundled Vector Flags (`flags/*.svg`)** — Crisp 4:3 SVG flags from `flag-icons` (MIT) so flags render sharply on Windows, Linux, macOS, and offline inside the extension (never ugly 2-letter emoji fallbacks!), with a dedicated **Flags Gallery** tab and **Flag** Flash Drill mode.
- **Negative-Term Search Filtering** — Searching `ß`, `ї`, etc. excludes countries whose notes say `"no ß"` or `"no ї"`.

## Features

- **Visual Live Solver** — Tap clickable SVG clues, toggle **`NEW 2024–26`**, switch Strict/Ranked, or jump straight to side-by-side **Mix-Up Comparisons** (14 packs).
- **Exact-Match Hero Card & Recovery Hints** — Automatically displays crisp vector flag, technical SVG specs, and region-guessing tips when narrowed to 1 country, or suggests which single clue to drop on zero matches.
- **Meta Flash Drill** — Keyboard-friendly quiz (`1`–`4` answer, `Enter`/`Space` next) covering Domains, Bollards, Plates, Poles, **Flags**, and Instant Tells.
- **Shared Single Source of Truth** — Zero-dependency static site (`index.html` + `data.js` + `flags/` + precompiled minified `styles.css`) synced directly with the Chrome extension.

## Chrome Side Panel Extension (v2.1.0)

A dedicated Manifest V3 **Chrome Side Panel** extension lives in [`extension/`](./extension) (downloadable as [`geoclue-extension.zip`](./geoclue-extension.zip) or directly from [geoclue.pages.dev/geoclue-extension.zip](https://geoclue.pages.dev/geoclue-extension.zip)).

### How to Install in Chrome
1. Download and unzip `geoclue-extension.zip`.
2. Open `chrome://extensions` in Google Chrome.
3. Enable **Developer mode** (top right).
4. Click **Load unpacked** and select the unzipped folder containing `manifest.json`.
5. Click the **GeoClue** toolbar icon (or press `Alt+Shift+G`) to keep it open beside GeoGuessr!

### Extension Features
- **Smart Auto-Detect input bar** — Type or paste URLs (`www.example.ro`, `shop.co.uk`), stop words (`BERHENTI`, `PARE`, `ALTO`), Unicode scripts including Georgian (`ქართული`), Thai, Khmer, Cyrillic, Arabic, Hangul, Devanagari, and car metas (`low cam`, `snorkel`, `LHT`).
- **Visual SVG clue picker** sized for Chrome's narrow side panel + `NEW` 2024–26 filter + `↻ Reset` between rounds (`Alt+R`).
- **Personal Notes & Round Scratchpad** saved locally in `chrome.storage.local` — attach custom clues directly onto any country's 10-point card.
- **Fair-play & privacy friendly** — only requests `sidePanel` and `storage` permissions; never reads or modifies GeoGuessr pages.

## Deployment

Automatically published via **Cloudflare Pages** connected to this GitHub repository (`main` branch). No build step required.
