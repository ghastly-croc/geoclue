// GeoClue Verified v2 Dataset & Technical SVG Library
// Fact-checked against geomastr.com, signlore.org, buffl.co, geometas.com & 2024-2026 Street View updates

// =========================================================================
// GEOCLUE TECHNICAL VECTOR ILLUSTRATION LIBRARY (v2 — Realistic Spec Sheets)
// Accurate proportions, bevel lighting, real front/back views, authentic colors
// =========================================================================

// Shared SVG helper for subtle shading defs (deterministic per-render ID prefix)
let _svgUid = 0;
const nextUid = () => `gc${++_svgUid}`;

// -------------------------------------------------------------------------
// BOLLARDS — Accurate silhouettes with Front / Back comparison when useful
// -------------------------------------------------------------------------
function _bollardPost(body, label = '') {
  return `<g>${body}${label ? `<text x="20" y="96" font-size="10" font-family="ui-monospace,monospace" font-weight="700" text-anchor="middle" fill="currentColor" opacity="0.65">${label}</text>` : ''}</g>`;
}

function bollardSVG(id, size = 'md') {
  const u = nextUid();
  // Two-view width for detailed gallery ('md'/'lg'), single clean front view for compact pickers ('xs'/'sm')
  const dual = size === 'md' || size === 'lg';
  const [w, h] = size === 'xs' ? [22, 34] : size === 'sm' ? [34, 52] : dual ? [108, 108] : [54, 86];
  const vb = dual ? '0 0 100 104' : '0 0 40 94';

  const defs = `<defs>
    <linearGradient id="${u}w" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#e2e8f0"/><stop offset="28%" stop-color="#ffffff"/><stop offset="78%" stop-color="#f1f5f9"/><stop offset="100%" stop-color="#cbd5e1"/>
    </linearGradient>
    <linearGradient id="${u}k" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#0f172a"/><stop offset="32%" stop-color="#334155"/><stop offset="100%" stop-color="#0f172a"/>
    </linearGradient>
    <linearGradient id="${u}y" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#eab308"/><stop offset="30%" stop-color="#fde047"/><stop offset="100%" stop-color="#ca8a04"/>
    </linearGradient>
    <linearGradient id="${u}g" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#64748b" stop-opacity="0.28"/><stop offset="100%" stop-color="#475569" stop-opacity="0.06"/>
    </linearGradient>
  </defs>`;

  const ground = dual
    ? `<rect x="4" y="81" width="92" height="5" rx="2" fill="url(#${u}g)"/><ellipse cx="26" cy="82" rx="12" ry="2.2" fill="#000" opacity="0.2"/><ellipse cx="74" cy="82" rx="12" ry="2.2" fill="#000" opacity="0.2"/>`
    : `<ellipse cx="20" cy="86" rx="12" ry="2.5" fill="#000" opacity="0.22"/>`;

  const pair = (front, back, fl = 'FRONT', bl = 'BACK') => dual
    ? `${defs}${ground}<g transform="translate(6,-1)">${_bollardPost(front, fl)}</g><g transform="translate(54,-1)">${_bollardPost(back, bl)}</g>`
    : `${defs}${ground}<g transform="translate(0,3)">${front}</g>`;

  const wedge = (stroke = '#94a3b8') => `<path d="M11 82 L11 16 L29 10 L29 82 Z" fill="url(#${u}w)" stroke="${stroke}" stroke-width="0.9"/>`;
  const wedgeRev = (stroke = '#94a3b8') => `<path d="M11 82 L11 10 L29 16 L29 82 Z" fill="url(#${u}w)" stroke="${stroke}" stroke-width="0.9"/>`;
  const cyl = (stroke = '#94a3b8') => `<rect x="12" y="12" width="16" height="70" rx="5" fill="url(#${u}w)" stroke="${stroke}" stroke-width="0.9"/>`;
  const flatPost = (stroke = '#94a3b8') => `<rect x="14" y="10" width="12" height="72" rx="1.5" fill="url(#${u}w)" stroke="${stroke}" stroke-width="0.9"/>`;

  let body = '';
  switch (id) {
    case 'at-black-red': // Austria: sloped black cap + nipple + dark red/blackish reflector
      body = pair(
        `${wedge()}<path d="M11 16 L29 10 L29 31 L11 35 Z" fill="url(#${u}k)"/><path d="M18 11 L22 9 L22 13 L18 14 Z" fill="#1e293b"/><rect x="16.5" y="19" width="7" height="12" rx="1" fill="#7f1d1d" stroke="#450a0a" stroke-width="0.6"/>`,
        `${wedgeRev()}<path d="M11 10 L29 16 L29 35 L11 31 Z" fill="url(#${u}k)"/><path d="M18 9 L22 11 L22 14 L18 13 Z" fill="#1e293b"/><rect x="16.5" y="19" width="7" height="12" rx="1" fill="#475569" stroke="#1e293b" stroke-width="0.6"/>`
      ); break;
    case 'si-me-black-red': // Slovenia/Montenegro: black cap + BRIGHT red front, white back
      body = pair(
        `${wedge()}<path d="M11 16 L29 10 L29 31 L11 35 Z" fill="url(#${u}k)"/><rect x="16.5" y="19" width="7" height="12" rx="1" fill="#ef4444" stroke="#991b1b" stroke-width="0.6"/>`,
        `${wedgeRev()}<path d="M11 10 L29 16 L29 35 L11 31 Z" fill="url(#${u}k)"/><rect x="16.5" y="19" width="7" height="12" rx="1" fill="#ffffff" stroke="#64748b" stroke-width="0.6"/>`
      ); break;
    case 'de-black-white': // Germany: black slant band + vertical white rect (2 bolts) front, 2 white dots back
      body = pair(
        `${wedge()}<path d="M11 22 L29 15 L29 34 L11 40 Z" fill="url(#${u}k)"/><rect x="16.5" y="21" width="7" height="14" rx="0.8" fill="#f8fafc" stroke="#94a3b8" stroke-width="0.5"/><circle cx="20" cy="23.5" r="0.9" fill="#475569"/><circle cx="20" cy="32.5" r="0.9" fill="#475569"/>`,
        `${wedgeRev()}<path d="M11 15 L29 22 L29 40 L11 34 Z" fill="url(#${u}k)"/><circle cx="20" cy="23" r="3" fill="#f8fafc" stroke="#94a3b8" stroke-width="0.5"/><circle cx="20" cy="32" r="3" fill="#f8fafc" stroke="#94a3b8" stroke-width="0.5"/>`
      ); break;
    case 'lu-three-bolts': // Luxembourg: Germany look, 3 bolts + lower indent
      body = pair(
        `${wedge()}<path d="M11 22 L29 15 L29 34 L11 40 Z" fill="url(#${u}k)"/><rect x="16.5" y="21" width="7" height="14" rx="0.8" fill="#cbd5e1" stroke="#64748b" stroke-width="0.5"/><circle cx="20" cy="23" r="0.8" fill="#1e293b"/><circle cx="20" cy="28" r="0.8" fill="#1e293b"/><circle cx="20" cy="33" r="0.8" fill="#1e293b"/><rect x="16" y="56" width="8" height="14" rx="1" fill="#e2e8f0" stroke="#94a3b8" stroke-width="0.6"/>`,
        `${wedgeRev()}<path d="M11 15 L29 22 L29 40 L11 34 Z" fill="url(#${u}k)"/><circle cx="20" cy="23" r="2.8" fill="#e2e8f0"/><circle cx="20" cy="32" r="2.8" fill="#e2e8f0"/>`
      ); break;
    case 'fr-dome-band': // France: rounded conical dome post + wrap-around red/grey band
      body = pair(
        `<path d="M11 82 L11 23 C11 11 29 11 29 23 L29 82 Z" fill="url(#${u}w)" stroke="#94a3b8" stroke-width="0.9"/><path d="M11 26 C16 28 24 28 29 26 L29 36 C24 38 16 38 11 36 Z" fill="#dc2626"/><path d="M11 28 C16 30 24 30 29 28 L29 34 C24 36 16 36 11 34 Z" fill="#ef4444" opacity="0.85"/>`,
        `<path d="M11 82 L11 23 C11 11 29 11 29 23 L29 82 Z" fill="url(#${u}w)" stroke="#94a3b8" stroke-width="0.9"/><path d="M11 26 C16 28 24 28 29 26 L29 36 C24 38 16 38 11 36 Z" fill="#94a3b8"/><path d="M11 28 C16 30 24 30 29 28 L29 34 C24 36 16 36 11 34 Z" fill="#e2e8f0"/>`,
        'RED', 'GREY'
      ); break;
    case 'pl-red-wrap': // Poland: white post + diagonal red wrap band, red front / white back
      body = pair(
        `<path d="M12 82 L12 16 C12 11 28 11 28 16 L28 82 Z" fill="url(#${u}w)" stroke="#94a3b8" stroke-width="0.9"/><path d="M12 31 L28 25 L28 38 L12 44 Z" fill="#dc2626"/><rect x="17" y="29" width="6" height="9" rx="0.8" fill="#fca5a5" stroke="#991b1b" stroke-width="0.5"/>`,
        `<path d="M12 82 L12 16 C12 11 28 11 28 16 L28 82 Z" fill="url(#${u}w)" stroke="#94a3b8" stroke-width="0.9"/><path d="M12 25 L28 31 L28 44 L12 38 Z" fill="#dc2626"/><rect x="17" y="30" width="6" height="9" rx="0.8" fill="#ffffff" stroke="#991b1b" stroke-width="0.5"/>`
      ); break;
    case 'cz-sk-orange': // Czechia/Slovakia: 2 horizontal fluorescent orange bands front, white back
      body = pair(
        `${wedge()}<path d="M11 18 L29 14 L29 38 L11 40 Z" fill="url(#${u}k)"/><rect x="12.5" y="21" width="15" height="5" rx="0.5" fill="#f97316"/><rect x="12.5" y="30" width="15" height="5" rx="0.5" fill="#f97316"/>`,
        `${wedgeRev()}<path d="M11 14 L29 18 L29 40 L11 38 Z" fill="url(#${u}k)"/><rect x="16" y="22" width="8" height="12" rx="0.8" fill="#ffffff" stroke="#64748b" stroke-width="0.5"/>`
      ); break;
    case 'hu-hr-bg-red': // Hungary/Croatia/Bulgaria/NM: black section w/ red rect front, white rect back
      body = pair(
        `${wedge()}<rect x="11" y="22" width="18" height="16" fill="url(#${u}k)"/><rect x="16" y="25" width="8" height="10" rx="0.8" fill="#ef4444" stroke="#7f1d1d" stroke-width="0.6"/>`,
        `${wedgeRev()}<rect x="11" y="22" width="18" height="16" fill="url(#${u}k)"/><rect x="16" y="25" width="8" height="10" rx="0.8" fill="#ffffff" stroke="#64748b" stroke-width="0.6"/>`
      ); break;
    case 'rs-offcenter': // Serbia: flat post w/ OFF-CENTER red rectangle!
      body = pair(
        `${flatPost()}<rect x="14" y="20" width="12" height="15" fill="url(#${u}k)"/><rect x="19" y="23" width="6" height="9" rx="0.6" fill="#ef4444"/>`,
        `${flatPost()}<rect x="14" y="20" width="12" height="15" fill="url(#${u}k)"/><rect x="15" y="23" width="6" height="9" rx="0.6" fill="#f8fafc"/>`
      ); break;
    case 'it-al-taper': // Italy & Albania: triangular black cap to top + tall red rect front, white back
      body = pair(
        `<path d="M11 82 L13 12 L27 12 L29 82 Z" fill="url(#${u}w)" stroke="#94a3b8" stroke-width="0.9"/><path d="M13 12 L27 12 L28 32 L12 36 Z" fill="url(#${u}k)"/><rect x="17" y="16" width="6" height="15" rx="0.6" fill="#ef4444"/>`,
        `<path d="M11 82 L13 12 L27 12 L29 82 Z" fill="url(#${u}w)" stroke="#94a3b8" stroke-width="0.9"/><path d="M13 12 L27 12 L28 36 L12 32 Z" fill="url(#${u}k)"/><rect x="17" y="16" width="6" height="15" rx="0.6" fill="#f8fafc"/>`
      ); break;
    case 'be-yellow-rect': // Belgium: white bollard w/ yellow rectangular reflector front, white back
      body = pair(
        `${flatPost()}<rect x="16" y="17" width="8" height="13" rx="0.8" fill="#facc15" stroke="#a16207" stroke-width="0.7"/>`,
        `${flatPost()}<rect x="16" y="17" width="8" height="13" rx="0.8" fill="#ffffff" stroke="#64748b" stroke-width="0.7"/>`
      ); break;
    case 'nl-red-rect': // Netherlands: simple white post w/ red vertical rect front, white back
      body = pair(
        `${flatPost()}<rect x="16.5" y="15" width="7" height="14" rx="0.8" fill="#dc2626" stroke="#7f1d1d" stroke-width="0.6"/>`,
        `${flatPost()}<rect x="16.5" y="15" width="7" height="14" rx="0.8" fill="#ffffff" stroke="#94a3b8" stroke-width="0.6"/>`
      ); break;
    case 'dk-orange-band': // Denmark: white post w/ yellow reflector + dark orange top stripe (NO black!)
      body = pair(
        `<path d="M11 82 L11 22 C11 16 29 14 29 20 L29 82 Z" fill="url(#${u}w)" stroke="#94a3b8" stroke-width="0.9"/><path d="M11 21 L29 17 L29 23 L11 27 Z" fill="#ea580c"/><rect x="15.5" y="29" width="9" height="12" rx="1" fill="#fde047" stroke="#ca8a04" stroke-width="0.7"/>`,
        `<path d="M11 82 L11 20 C11 14 29 16 29 22 L29 82 Z" fill="url(#${u}w)" stroke="#94a3b8" stroke-width="0.9"/><path d="M11 17 L29 21 L29 27 L11 23 Z" fill="#ea580c"/>`
      ); break;
    case 'is-yellow': // Iceland: unmistakable bright yellow molded post w/ white reflector
      body = pair(
        `<path d="M13 82 L13 13 C13 9 27 9 27 13 L27 82 Z" fill="url(#${u}y)" stroke="#a16207" stroke-width="0.9"/><rect x="16.5" y="17" width="7" height="10" rx="0.8" fill="#ffffff" stroke="#64748b" stroke-width="0.6"/>`,
        `<path d="M13 82 L13 13 C13 9 27 9 27 13 L27 82 Z" fill="url(#${u}y)" stroke="#a16207" stroke-width="0.9"/><circle cx="20" cy="22" r="2.8" fill="#ffffff" stroke="#64748b" stroke-width="0.6"/>`
      ); break;
    case 'no-parallelogram': // Norway: thin curved post + black parallelogram + vertical white/yellow
      body = pair(
        `<path d="M14 82 L13 14 L27 14 L26 82 Z" fill="url(#${u}w)" stroke="#94a3b8" stroke-width="0.9"/><path d="M13 24 L27 18 L27 33 L13 39 Z" fill="url(#${u}k)"/><rect x="17" y="24" width="6" height="9" rx="0.6" fill="#f8fafc"/>`,
        `<path d="M14 82 L13 14 L27 14 L26 82 Z" fill="url(#${u}w)" stroke="#94a3b8" stroke-width="0.9"/><path d="M13 18 L27 24 L27 39 L13 33 Z" fill="url(#${u}k)"/><circle cx="20" cy="25" r="2.2" fill="#f8fafc"/><circle cx="20" cy="32" r="2.2" fill="#f8fafc"/>`
      ); break;
    case 'fi-cyl': // Finland: cylindrical B&W post, diagonal black band, white rect front, 2 dots back
      body = pair(
        `${cyl()}<path d="M12 23 L28 17 L28 34 L12 40 Z" fill="url(#${u}k)"/><rect x="16.5" y="23" width="7" height="10" rx="0.6" fill="#f8fafc"/>`,
        `${cyl()}<path d="M12 17 L28 23 L28 40 L12 34 Z" fill="url(#${u}k)"/><circle cx="20" cy="24" r="2.2" fill="#f8fafc"/><circle cx="20" cy="31" r="2.2" fill="#f8fafc"/>`
      ); break;
    case 'se-wedge': // Sweden: wedge B&W post, grey reflector (orange at junctions)
      body = pair(
        `${wedge()}<rect x="11" y="20" width="18" height="16" fill="url(#${u}k)"/><rect x="16" y="23" width="8" height="10" rx="0.6" fill="#cbd5e1"/>`,
        `${wedgeRev()}<rect x="11" y="20" width="18" height="16" fill="url(#${u}k)"/><rect x="16" y="23" width="8" height="10" rx="0.6" fill="#f97316"/>`,
        'STD', 'JCT'
      ); break;
    case 'ee-baton': // Estonia: cylindrical baton-like post, orange/white rect front, 2 dots back
      body = pair(
        `<rect x="13" y="13" width="14" height="69" rx="7" fill="url(#${u}w)" stroke="#94a3b8" stroke-width="0.9"/><rect x="13" y="22" width="14" height="14" fill="url(#${u}k)"/><rect x="17" y="25" width="6" height="8" rx="0.6" fill="#f97316"/>`,
        `<rect x="13" y="13" width="14" height="69" rx="7" fill="url(#${u}w)" stroke="#94a3b8" stroke-width="0.9"/><rect x="13" y="22" width="14" height="14" fill="url(#${u}k)"/><circle cx="20" cy="26" r="2" fill="#f8fafc"/><circle cx="20" cy="32" r="2" fill="#f8fafc"/>`
      ); break;
    case 'lv-thin': // Latvia: thin slightly curved post, angled black strip, number below
      body = pair(
        `<path d="M15 82 Q13 48 15 12 L25 12 Q27 48 25 82 Z" fill="url(#${u}w)" stroke="#94a3b8" stroke-width="0.9"/><path d="M14.5 22 L25.5 18 L25.5 31 L14.5 35 Z" fill="url(#${u}k)"/><rect x="17.5" y="22" width="5" height="8" fill="#f8fafc"/><text x="20" y="47" font-size="9" font-family="monospace" font-weight="700" text-anchor="middle" fill="#334155">14</text>`,
        `<path d="M15 82 Q13 48 15 12 L25 12 Q27 48 25 82 Z" fill="url(#${u}w)" stroke="#94a3b8" stroke-width="0.9"/><path d="M14.5 18 L25.5 22 L25.5 35 L14.5 31 Z" fill="url(#${u}k)"/><circle cx="20" cy="23" r="1.9" fill="#f8fafc"/><circle cx="20" cy="29" r="1.9" fill="#f8fafc"/>`
      ); break;
    case 'lt-orange': // Lithuania: wedge w/ bright orange rect front, white rect back
      body = pair(
        `${wedge()}<rect x="11" y="20" width="18" height="15" fill="url(#${u}k)"/><rect x="16" y="23" width="8" height="9" rx="0.7" fill="#f97316"/>`,
        `${wedgeRev()}<rect x="11" y="20" width="18" height="15" fill="url(#${u}k)"/><rect x="16" y="23" width="8" height="9" rx="0.7" fill="#ffffff" stroke="#64748b" stroke-width="0.5"/>`
      ); break;
    case 'es-orange-dots': // Spain: hollow wedge, yellow-orange rect front, 2 white dots back
      body = pair(
        `${wedge()}<rect x="11" y="19" width="18" height="14" fill="url(#${u}k)"/><rect x="15.5" y="22" width="9" height="8" rx="0.8" fill="#f59e0b"/>`,
        `${wedgeRev()}<rect x="11" y="19" width="18" height="14" fill="url(#${u}k)"/><circle cx="16.5" cy="26" r="2.3" fill="#ffffff"/><circle cx="23.5" cy="26" r="2.3" fill="#ffffff"/>`
      ); break;
    case 'pt-thin-top': // Portugal: wedge w/ thin white top strip + dark orange/white reflector
      body = pair(
        `${wedge()}<rect x="11" y="15" width="18" height="18" fill="url(#${u}k)"/><rect x="15.5" y="19" width="9" height="10" rx="0.6" fill="#ea580c"/>`,
        `${wedgeRev()}<rect x="11" y="15" width="18" height="18" fill="url(#${u}k)"/><rect x="15.5" y="19" width="9" height="10" rx="0.6" fill="#ffffff"/>`
      ); break;
    case 'gr-square-red': // Greece: wedge w/ almost-square red reflector front, white back
      body = pair(
        `${wedge()}<rect x="11" y="19" width="18" height="15" fill="url(#${u}k)"/><rect x="16" y="22" width="8" height="9" rx="0.6" fill="#ef4444"/>`,
        `${wedgeRev()}<rect x="11" y="19" width="18" height="15" fill="url(#${u}k)"/><rect x="16" y="22" width="8" height="9" rx="0.6" fill="#ffffff"/>`
      ); break;
    case 'tr-flat-fat-red': // Turkey: plain flat white thin post w/ FAT red rectangle (no black cap!)
      body = pair(
        `<rect x="12" y="14" width="16" height="68" rx="1.5" fill="url(#${u}w)" stroke="#94a3b8" stroke-width="0.9"/><rect x="15" y="19" width="10" height="18" rx="0.8" fill="#dc2626"/>`,
        `<rect x="12" y="14" width="16" height="68" rx="1.5" fill="url(#${u}w)" stroke="#94a3b8" stroke-width="0.9"/><rect x="15" y="19" width="10" height="18" rx="0.8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="0.6"/>`
      ); break;
    case 'uk-bw-red': // UK: rounded B&W post w/ large red front, white back
      body = pair(
        `<rect x="12" y="16" width="16" height="66" rx="4" fill="url(#${u}k)"/><rect x="12" y="39" width="16" height="22" fill="url(#${u}w)"/><rect x="15" y="22" width="10" height="13" rx="1" fill="#ef4444"/>`,
        `<rect x="12" y="16" width="16" height="66" rx="4" fill="url(#${u}k)"/><rect x="12" y="39" width="16" height="22" fill="url(#${u}w)"/><rect x="15" y="22" width="10" height="13" rx="1" fill="#f8fafc"/>`
      ); break;
    case 'ie-green': // Ireland: chunky green post w/ yellow/white reflector band
      body = pair(
        `<rect x="10" y="22" width="20" height="60" rx="3" fill="#166534" stroke="#14532d" stroke-width="0.9"/><rect x="10" y="30" width="20" height="10" fill="#facc15"/><rect x="10" y="42" width="20" height="6" fill="#f8fafc"/>`,
        `<rect x="10" y="22" width="20" height="60" rx="3" fill="#166534" stroke="#14532d" stroke-width="0.9"/><rect x="10" y="30" width="20" height="10" fill="#f8fafc"/>`
      ); break;
    case 'ru-black-red': // Russia: stick/black-top + narrow red vertical reflector
      body = pair(
        `<rect x="14" y="14" width="12" height="68" rx="1.2" fill="url(#${u}w)" stroke="#94a3b8" stroke-width="0.9"/><rect x="14" y="14" width="12" height="18" fill="url(#${u}k)"/><rect x="17.5" y="34" width="5" height="14" rx="0.5" fill="#dc2626"/>`,
        `<rect x="14" y="14" width="12" height="68" rx="1.2" fill="url(#${u}w)" stroke="#94a3b8" stroke-width="0.9"/><rect x="14" y="14" width="12" height="18" fill="url(#${u}k)"/><rect x="17.5" y="34" width="5" height="14" rx="0.5" fill="#e2e8f0" stroke="#94a3b8" stroke-width="0.6"/>`
      ); break;
    case 'ua-wide-red': // Ukraine: wider weathered red rect
      body = pair(
        `<rect x="13" y="14" width="14" height="68" rx="1.2" fill="#e2e8f0" stroke="#64748b" stroke-width="0.9"/><rect x="13" y="20" width="14" height="18" fill="#1e293b"/><rect x="15" y="23" width="10" height="12" fill="#dc2626"/><path d="M16 24l4 8M18 33l5-9" stroke="#fca5a5" stroke-width="0.7" opacity="0.65"/>`,
        `<rect x="13" y="14" width="14" height="68" rx="1.2" fill="#e2e8f0" stroke="#64748b" stroke-width="0.9"/><rect x="13" y="20" width="14" height="18" fill="#1e293b"/><rect x="15" y="23" width="10" height="12" fill="#f8fafc"/>`
      ); break;
    case 'ro-km-post': // Romania: rounded concrete KM milestone (Red=DN, Blue=DJ, Yellow=DC)
      body = pair(
        `<path d="M9 82 L9 30 C9 15 31 15 31 30 L31 82 Z" fill="#cbd5e1" stroke="#64748b" stroke-width="1"/><path d="M9 30 C9 15 31 15 31 30 L31 36 L9 36 Z" fill="#dc2626"/><rect x="12" y="42" width="16" height="12" rx="1" fill="#dc2626"/><text x="20" y="52" font-size="10" font-weight="800" text-anchor="middle" fill="#fff">DN6</text>`,
        `<path d="M9 82 L9 30 C9 15 31 15 31 30 L31 82 Z" fill="#cbd5e1" stroke="#64748b" stroke-width="1"/><path d="M9 30 C9 15 31 15 31 30 L31 36 L9 36 Z" fill="#2563eb"/><rect x="12" y="42" width="16" height="12" rx="1" fill="#2563eb"/><text x="20" y="52" font-size="10" font-weight="800" text-anchor="middle" fill="#fff">DJ</text>`,
        'DN', 'DJ'
      ); break;
    case 'au-flat-red': // Australia: thin flexible white post w/ red front / grey back
      body = pair(
        `<rect x="15" y="10" width="10" height="72" rx="0.8" fill="url(#${u}w)" stroke="#94a3b8" stroke-width="0.9"/><rect x="17" y="18" width="6" height="14" rx="0.6" fill="#dc2626"/>`,
        `<rect x="15" y="10" width="10" height="72" rx="0.8" fill="url(#${u}w)" stroke="#94a3b8" stroke-width="0.9"/><rect x="17" y="18" width="6" height="14" rx="0.6" fill="#94a3b8"/>`
      ); break;
    case 'nz-red-wrap': // NZ: white post w/ red strip wrapping upper part (more around back)
      body = pair(
        `<rect x="13" y="12" width="14" height="70" rx="2" fill="url(#${u}w)" stroke="#94a3b8" stroke-width="0.9"/><rect x="13" y="21" width="14" height="10" fill="#dc2626"/><rect x="15" y="23" width="10" height="6" fill="#fca5a5" opacity="0.5"/>`,
        `<rect x="13" y="12" width="14" height="70" rx="2" fill="url(#${u}w)" stroke="#94a3b8" stroke-width="0.9"/><rect x="13" y="21" width="14" height="10" fill="#dc2626"/><rect x="16" y="23" width="8" height="6" fill="#ffffff"/>`
      ); break;
    case 'jp-round-yellow': // Japan: white pole w/ round orange-yellow reflector head
      body = pair(
        `<rect x="16" y="24" width="8" height="58" fill="#cbd5e1" stroke="#64748b" stroke-width="0.9"/><circle cx="20" cy="20" r="9.5" fill="#475569"/><circle cx="20" cy="20" r="7.5" fill="#facc15" stroke="#ca8a04" stroke-width="0.8"/><circle cx="20" cy="20" r="4" fill="#fef08a"/>`,
        `<rect x="16" y="24" width="8" height="58" fill="#cbd5e1" stroke="#64748b" stroke-width="0.9"/><circle cx="20" cy="20" r="9.5" fill="#475569"/><circle cx="20" cy="20" r="7.5" fill="#f8fafc" stroke="#94a3b8" stroke-width="0.8"/>`,
        'FRONT', 'BACK'
      ); break;
    case 'kr-yellow-dot': // South Korea: cylinder w/ black stripe + yellow dot
      body = pair(
        `<rect x="13" y="12" width="14" height="70" rx="5" fill="url(#${u}w)" stroke="#94a3b8" stroke-width="0.9"/><rect x="13" y="22" width="14" height="12" fill="url(#${u}k)"/><circle cx="20" cy="28" r="3.4" fill="#facc15" stroke="#ca8a04" stroke-width="0.6"/>`,
        `<rect x="13" y="12" width="14" height="70" rx="5" fill="url(#${u}w)" stroke="#94a3b8" stroke-width="0.9"/><rect x="13" y="22" width="14" height="12" fill="url(#${u}k)"/><circle cx="20" cy="28" r="3.4" fill="#f8fafc"/>`
      ); break;
    case 'tw-slim-disc': // Taiwan: slim metal pole + orange circular reflector disc
      body = pair(
        `<rect x="17" y="24" width="6" height="58" fill="#94a3b8" stroke="#475569" stroke-width="0.8"/><circle cx="20" cy="18" r="9" fill="#ea580c" stroke="#ffffff" stroke-width="2"/><circle cx="20" cy="18" r="4" fill="#fdba74"/>`,
        `<rect x="17" y="24" width="6" height="58" fill="#94a3b8" stroke="#475569" stroke-width="0.8"/><circle cx="20" cy="18" r="9" fill="#e2e8f0" stroke="#64748b" stroke-width="1.2"/>`
      ); break;
    case 'th-bw-square': // Thailand: square alternating black & white bollard
      body = pair(
        `<rect x="12" y="14" width="16" height="68" rx="1" fill="url(#${u}w)" stroke="#64748b" stroke-width="0.9"/><rect x="12" y="14" width="16" height="13" fill="url(#${u}k)"/><rect x="12" y="39" width="16" height="14" fill="url(#${u}k)"/><rect x="12" y="66" width="16" height="16" fill="url(#${u}k)"/>`,
        `<rect x="12" y="14" width="16" height="68" rx="1" fill="url(#${u}w)" stroke="#64748b" stroke-width="0.9"/><rect x="12" y="26" width="16" height="13" fill="url(#${u}k)"/><rect x="12" y="52" width="16" height="14" fill="url(#${u}k)"/>`
      ); break;
    case 'kh-red-white': // Cambodia: red & white striped or 2-tone square bollard
      body = pair(
        `<rect x="12" y="16" width="16" height="66" rx="1" fill="url(#${u}w)" stroke="#64748b" stroke-width="0.9"/><rect x="12" y="16" width="16" height="18" fill="#dc2626"/><rect x="12" y="48" width="16" height="18" fill="#dc2626"/>`,
        `<rect x="12" y="16" width="16" height="66" rx="1" fill="url(#${u}w)" stroke="#64748b" stroke-width="0.9"/><rect x="12" y="16" width="16" height="34" fill="#dc2626"/>`,
        'STRIPE', '2-TONE'
      ); break;
    case 'my-red-bw': // Malaysia: white w/ red rect OR B&W bollard
      body = pair(
        `<rect x="12" y="18" width="16" height="64" rx="1" fill="url(#${u}w)" stroke="#64748b" stroke-width="0.9"/><rect x="15" y="24" width="10" height="14" fill="#dc2626"/>`,
        `<rect x="12" y="18" width="16" height="64" rx="1" fill="url(#${u}w)" stroke="#64748b" stroke-width="0.9"/><rect x="12" y="18" width="16" height="22" fill="url(#${u}k)"/>`,
        'W+RED', 'B+W'
      ); break;
    case 'bd-chimney': // Bangladesh: chimney-like red & white alternating bands
      body = pair(
        `<rect x="11" y="16" width="18" height="66" rx="1.5" fill="url(#${u}w)" stroke="#64748b" stroke-width="0.9"/>${[16,38,60].map(y=>`<rect x="11" y="${y}" width="18" height="11" fill="#dc2626"/>`).join('')}`,
        `<rect x="11" y="34" width="18" height="48" rx="1.5" fill="url(#${u}w)" stroke="#64748b" stroke-width="0.9"/>${[34,58].map(y=>`<rect x="11" y="${y}" width="18" height="12" fill="#dc2626"/>`).join('')}`,
        'TALL', 'SHORT'
      ); break;
    case 'lk-stone-km': // Sri Lanka: chunky rounded white KM stone w/ black base
      body = pair(
        `<path d="M9 82 L9 32 C9 18 31 18 31 32 L31 82 Z" fill="url(#${u}w)" stroke="#64748b" stroke-width="1"/><rect x="9" y="58" width="22" height="24" fill="url(#${u}k)"/><text x="20" y="45" font-size="10" font-weight="800" text-anchor="middle" fill="#0f172a">KM</text>`,
        `<path d="M9 82 L9 32 C9 18 31 18 31 32 L31 82 Z" fill="url(#${u}w)" stroke="#64748b" stroke-width="1"/><rect x="9" y="58" width="22" height="24" fill="url(#${u}k)"/>`
      ); break;
    case 'ec-two-rings': // Ecuador: white post w/ two bright red stripes/reflectors
      body = pair(
        `<rect x="12" y="16" width="16" height="66" rx="3" fill="url(#${u}w)" stroke="#64748b" stroke-width="0.9"/><rect x="12" y="23" width="16" height="6" fill="#dc2626"/><rect x="12" y="35" width="16" height="6" fill="#dc2626"/>`,
        `<rect x="13" y="16" width="14" height="66" rx="1" fill="url(#${u}w)" stroke="#64748b" stroke-width="0.9"/><rect x="13" y="20" width="14" height="24" fill="#1e293b"/><rect x="16" y="23" width="8" height="7" fill="#ef4444"/><rect x="16" y="34" width="8" height="7" fill="#ef4444"/>`,
        'ROUND', 'FLAT'
      ); break;
    case 'mx-cigarette': // Mexico / Peru: white cigarette-like bollard w/ black base & yellow back
      body = pair(
        `<rect x="15" y="12" width="10" height="70" rx="5" fill="url(#${u}w)" stroke="#94a3b8" stroke-width="0.9"/><rect x="15" y="64" width="10" height="18" fill="url(#${u}k)"/>`,
        `<rect x="15" y="12" width="10" height="70" rx="5" fill="url(#${u}w)" stroke="#94a3b8" stroke-width="0.9"/><rect x="15" y="20" width="10" height="14" fill="#facc15"/><rect x="15" y="64" width="10" height="18" fill="url(#${u}k)"/>`
      ); break;
    default:
      body = pair(cyl(), cyl());
  }
  return `<svg width="${w}" height="${h}" viewBox="${vb}" aria-hidden="true">${body}</svg>`;
}

// -------------------------------------------------------------------------
// UTILITY POLES — Architectural silhouettes with insulators, wires & shading
// -------------------------------------------------------------------------
function poleSVG(id, size = 'md') {
  const u = nextUid();
  const [w, h] = size === 'sm' ? [40, 56] : [76, 108];
  const defs = `<defs>
    <linearGradient id="${u}c" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#94a3b8"/><stop offset="35%" stop-color="#e2e8f0"/><stop offset="100%" stop-color="#64748b"/></linearGradient>
    <linearGradient id="${u}w" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#5c3a21"/><stop offset="35%" stop-color="#92603c"/><stop offset="100%" stop-color="#452714"/></linearGradient>
  </defs>`;
  const lines = `<path d="M0 16 Q38 22 76 16" fill="none" stroke="#475569" stroke-width="1" opacity="0.5"/><path d="M0 24 Q38 30 76 24" fill="none" stroke="#475569" stroke-width="1" opacity="0.45"/>`;
  const gnd = `<rect x="4" y="96" width="68" height="6" rx="2" fill="#64748b" opacity="0.22"/>`;
  const ins = (x, y, col = '#f8fafc') => `<g><rect x="${x-2}" y="${y-4}" width="4" height="5" rx="1" fill="${col}" stroke="#334155" stroke-width="0.6"/></g>`;
  let body = '';
  switch (id) {
    case 'pl-holes': // Poland: thin concrete holes stopping ABOVE ground
      body = `<rect x="31" y="10" width="14" height="87" fill="url(#${u}c)" stroke="#475569" stroke-width="0.9"/><rect x="16" y="15" width="44" height="4" rx="1" fill="#475569"/>${ins(18,15)}${ins(38,15)}${ins(58,15)}${[26,37,48,59].map(y=>`<rect x="35" y="${y}" width="6" height="7" rx="1" fill="#1e293b" opacity="0.8"/>`).join('')}`;
      break;
    case 'hu-holes': // Hungary: narrow holes all the way down to ground
      body = `<rect x="32" y="10" width="12" height="87" fill="url(#${u}c)" stroke="#475569" stroke-width="0.9"/><rect x="18" y="15" width="40" height="4" rx="1" fill="#475569"/>${ins(20,15)}${ins(38,15)}${ins(56,15)}${[24,35,46,57,68,79,88].map(y=>`<rect x="36.2" y="${y}" width="3.6" height="7" rx="0.8" fill="#1e293b" opacity="0.8"/>`).join('')}`;
      break;
    case 'ro-holes-yellow': // Romania: wide tall holes to ground + yellow warning plaque + white base
      body = `<rect x="30" y="10" width="16" height="87" fill="url(#${u}c)" stroke="#475569" stroke-width="0.9"/><rect x="30" y="76" width="16" height="21" fill="#f8fafc" stroke="#94a3b8" stroke-width="0.6"/>${[20,33,46,60].map(y=>`<rect x="34" y="${y}" width="8" height="9" rx="1" fill="#1e293b" opacity="0.85"/>`).join('')}<rect x="30" y="45" width="16" height="17" fill="#facc15" stroke="#a16207" stroke-width="0.8"/><text x="38" y="56" font-size="8" font-weight="900" text-anchor="middle" fill="#0f172a">⚡</text><rect x="18" y="15" width="40" height="3.5" fill="#475569"/>${ins(20,15)}${ins(38,15)}${ins(56,15)}`;
      break;
    case 'fr-ladder-blue': // France: ladder concrete w/ curved diamond top + blue square sticker
      body = `<path d="M35 12 L28 97 M41 12 L48 97" stroke="url(#${u}c)" stroke-width="4.5" stroke-linecap="round"/>${[24,36,48,60,72,84].map(y=>`<line x1="${34-((y-12)*0.07)}" y1="${y}" x2="${42+((y-12)*0.07)}" y2="${y}" stroke="#64748b" stroke-width="2.6"/>`).join('')}<polygon points="38,7 50,15 38,22 26,15" fill="none" stroke="#475569" stroke-width="2"/>${ins(26,15)}${ins(38,7)}${ins(50,15)}<rect x="31" y="56" width="14" height="10" rx="1" fill="#2563eb" stroke="#f8fafc" stroke-width="0.8"/>`;
      break;
    case 'tw-stripes': // Taiwan: diagonal black/yellow stripes ALL THE WAY TO GROUND + blue plate
      body = `<rect x="30" y="10" width="16" height="87" fill="url(#${u}c)" stroke="#475569" stroke-width="0.9"/><rect x="16" y="16" width="44" height="4" fill="#475569"/>${ins(18,16)}${ins(38,16)}${ins(58,16)}${[44,54,64,74,84,92].map(y=>`<path d="M30 ${y} L46 ${y-6} L46 ${y-1} L30 ${y+5} Z" fill="#0f172a"/><path d="M30 ${y+5} L46 ${y-1} L46 ${y+4} L30 ${y+10} Z" fill="#facc15"/>`).join('')}<rect x="32" y="32" width="12" height="7" fill="#2563eb" stroke="#fff" stroke-width="0.6"/>`;
      break;
    case 'kr-stripes': // South Korea: wide diagonal stripes STOPPING ABOVE ground + top spike
      body = `<line x1="38" y1="3" x2="38" y2="12" stroke="#334155" stroke-width="2"/><rect x="30" y="11" width="16" height="86" fill="url(#${u}c)" stroke="#475569" stroke-width="0.9"/><rect x="18" y="17" width="40" height="4" fill="#475569"/>${ins(20,17)}${ins(38,17)}${ins(56,17)}${[48,58,68].map(y=>`<path d="M30 ${y} L46 ${y-6} L46 ${y-1} L30 ${y+5} Z" fill="#0f172a"/><path d="M30 ${y+5} L46 ${y-1} L46 ${y+4} L30 ${y+10} Z" fill="#facc15"/>`).join('')}<rect x="30" y="79" width="16" height="18" fill="url(#${u}c)" stroke="#475569" stroke-width="0.8"/>`;
      break;
    case 'jp-round-pad': // Japan: round smooth concrete + climbing bolts + short yellow reflector pad
      body = `<rect x="31" y="10" width="14" height="87" rx="3" fill="url(#${u}c)" stroke="#475569" stroke-width="0.9"/>${[22,30,38,46].map(y=>`<line x1="27" y1="${y}" x2="31" y2="${y}" stroke="#334155" stroke-width="1.6"/><line x1="45" y1="${y+4}" x2="49" y2="${y+4}" stroke="#334155" stroke-width="1.6"/>`).join('')}<rect x="31" y="60" width="14" height="18" fill="#facc15" stroke="#a16207" stroke-width="0.7"/>${[33,38,43].map(x=>`<line x1="${x}" y1="60" x2="${x}" y2="78" stroke="#0f172a" stroke-width="1.5"/>`).join('')}<rect x="16" y="16" width="44" height="4" fill="#475569"/>${ins(18,16)}${ins(58,16)}`;
      break;
    case 'br-ladder': // Brazil: long deep steps below, small holes above
      body = `<rect x="31" y="10" width="14" height="87" fill="url(#${u}c)" stroke="#475569" stroke-width="0.9"/><rect x="16" y="14" width="44" height="4" fill="#475569"/>${ins(18,14)}${ins(38,14)}${ins(58,14)}${[22,29,36,43].map(y=>`<circle cx="38" cy="${y}" r="1.6" fill="#1e293b"/>`).join('')}${[53,66,79].map(y=>`<rect x="34" y="${y}" width="8" height="9" rx="0.8" fill="#1e293b" opacity="0.8"/>`).join('')}`;
      break;
    case 'ec-steps': // Ecuador: ladder pole with MANY small steps
      body = `<rect x="31" y="10" width="14" height="87" fill="url(#${u}c)" stroke="#475569" stroke-width="0.9"/><rect x="16" y="14" width="44" height="4" fill="#475569"/>${ins(18,14)}${ins(38,14)}${ins(58,14)}${[20,27,34,41,48,55,62,69,76,83].map(y=>`<rect x="33.5" y="${y}" width="9" height="4" rx="0.6" fill="#334155"/>`).join('')}`;
      break;
    case 'cl-groove': // Chile: square concrete w/ long vertical groove & few holes top
      body = `<rect x="31" y="10" width="14" height="87" fill="url(#${u}c)" stroke="#475569" stroke-width="0.9"/><rect x="16" y="15" width="44" height="4" fill="#475569"/>${ins(18,15)}${ins(38,15)}${ins(58,15)}<rect x="35.5" y="28" width="5" height="58" rx="1" fill="#334155" opacity="0.7"/><circle cx="38" cy="23" r="1.6" fill="#1e293b"/>`;
      break;
    case 'ar-arms': // Argentina/Uruguay: round concrete w/ 3 alternating arms OR trident
      body = `<rect x="32" y="10" width="12" height="87" rx="3" fill="url(#${u}c)" stroke="#475569" stroke-width="0.9"/><rect x="38" y="18" width="18" height="4" fill="#64748b"/>${ins(54,18)}<rect x="20" y="28" width="18" height="4" fill="#64748b"/>${ins(22,28)}<rect x="38" y="38" width="18" height="4" fill="#64748b"/>${ins(54,38)}`;
      break;
    case 'th-pinholes': // Thailand / Laos: square concrete w/ tiny pinholes all the way down
      body = `<rect x="32" y="10" width="12" height="87" fill="url(#${u}c)" stroke="#475569" stroke-width="0.9"/><rect x="12" y="16" width="52" height="5" fill="#475569"/>${ins(16,16)}${ins(38,16)}${ins(60,16)}${[26,33,40,47,54,61,68,75,82,89].map(y=>`<circle cx="38" cy="${y}" r="1.4" fill="#1e293b"/>`).join('')}`;
      break;
    case 'gt-paint': // Guatemala: pink/green painted bottom pole
      body = `<rect x="32" y="10" width="12" height="87" fill="url(#${u}c)" stroke="#475569" stroke-width="0.9"/><rect x="32" y="54" width="12" height="43" fill="#16a34a"/><rect x="32" y="76" width="12" height="21" fill="#ec4899"/><rect x="18" y="16" width="40" height="4" fill="#475569"/>${ins(20,16)}${ins(56,16)}`;
      break;
    case 'id-redwhite': // Indonesia: black steel pole w/ red-white flag band
      body = `<rect x="33" y="10" width="10" height="87" fill="#1e293b" stroke="#0f172a" stroke-width="0.9"/><rect x="33" y="64" width="10" height="10" fill="#dc2626"/><rect x="33" y="74" width="10" height="10" fill="#f8fafc"/><rect x="18" y="16" width="40" height="4" fill="#334155"/>${ins(20,16)}${ins(56,16)}`;
      break;
    case 'au-stobie': // Australia (SA): Stobie pole — twin steel H-beams sandwiching concrete!
      body = `<rect x="30" y="10" width="3.5" height="87" fill="#475569"/><rect x="42.5" y="10" width="3.5" height="87" fill="#475569"/><rect x="33.5" y="10" width="9" height="87" fill="#cbd5e1"/><rect x="14" y="16" width="48" height="4.5" fill="#334155"/>${ins(18,16,'#92400e')}${ins(38,16,'#92400e')}${ins(58,16,'#92400e')}${[28,44,60,76].map(y=>`<circle cx="38" cy="${y}" r="1.4" fill="#334155"/>`).join('')}`;
      break;
    case 'in-trident': // India/Nepal: square concrete w/ trident top
      body = `<rect x="32" y="16" width="12" height="81" fill="url(#${u}c)" stroke="#475569" stroke-width="0.9"/><path d="M22 24 L22 14 L54 14 L54 24" fill="none" stroke="#475569" stroke-width="3.5"/><line x1="38" y1="9" x2="38" y2="16" stroke="#475569" stroke-width="3.5"/>${ins(22,14)}${ins(38,9)}${ins(54,14)}`;
      break;
    case 'za-bird': // South Africa: wooden "bird pole" w/ row of thin white insulators
      body = `<rect x="33" y="12" width="10" height="85" fill="url(#${u}w)" stroke="#3e2412" stroke-width="0.9"/><rect x="14" y="18" width="48" height="4" fill="#5c3a21"/>${[16,23,30,46,53,60].map(x=>ins(x,18,'#f8fafc')).join('')}<path d="M24 28 L33 22 M52 28 L43 22" stroke="#475569" stroke-width="1.5"/>`;
      break;
    case 'bw-signpole': // Sri Lanka / Peru: black & white striped pole
      body = `<rect x="32" y="10" width="12" height="87" fill="#f8fafc" stroke="#475569" stroke-width="0.9"/>${[14,32,50,68,86].map(y=>`<rect x="32" y="${y}" width="12" height="9" fill="#0f172a"/>`).join('')}<rect x="20" y="12" width="36" height="4" fill="#475569"/>`;
      break;
    case 'wood-cross': // Classic wooden pole w/ braced crossbar (US, CA, UK, IE, Nordics, MY)
      body = `<rect x="32" y="10" width="12" height="87" fill="url(#${u}w)" stroke="#3e2412" stroke-width="0.9"/><rect x="12" y="16" width="52" height="4.5" fill="#5c3a21"/><path d="M22 28 L32 20 M54 28 L44 20" stroke="#475569" stroke-width="1.6"/>${ins(15,16,'#0284c7')}${ins(25,16,'#0284c7')}${ins(51,16,'#0284c7')}${ins(61,16,'#0284c7')}`;
      break;
    default:
      body = `<rect x="32" y="10" width="12" height="87" fill="url(#${u}c)" stroke="#475569" stroke-width="0.9"/>`;
  }
  return `<svg width="${w}" height="${h}" viewBox="0 0 76 106" aria-hidden="true">${defs}${lines}${gnd}${body}</svg>`;
}

// -------------------------------------------------------------------------
// LICENSE PLATES — Authentic ratios, bands, borders, front+rear pairs
// -------------------------------------------------------------------------
function plateSVG(id, size = 'md') {
  const [w, h] = size === 'xs' ? [52, 16] : size === 'sm' ? [74, 22] : [138, 38];
  const wrap = (inner, vb = '0 0 140 38') => `<svg width="${w}" height="${h}" viewBox="${vb}" aria-hidden="true">${inner}</svg>`;
  const euStars = `<circle cx="9.5" cy="11" r="4.3" fill="none" stroke="#facc15" stroke-width="1.2" stroke-dasharray="1 1.6"/>`;
  const basePlate = (bg, border, code, textCol, extra = '') =>
    `<rect x="1.5" y="4" width="137" height="30" rx="4" fill="${bg}" stroke="${border}" stroke-width="2"/>${extra}<text x="76" y="25" font-size="16" font-family="ui-monospace,SFMono-Regular,monospace" font-weight="800" letter-spacing="1.2" text-anchor="middle" fill="${textCol}">${code}</text>`;

  switch (id) {
    case 'eu-blue': return wrap(basePlate('#f8fafc', '#1e293b', 'AB 123C', '#0f172a', `<path d="M1.5 8 a4 4 0 0 1 4 -4 h13 v30 h-13 a4 4 0 0 1 -4 -4 z" fill="#1d4ed8"/>${euStars}<text x="10" y="29" font-size="8" font-weight="800" text-anchor="middle" fill="#fff">EU</text>`));
    case 'blue-no-stars': return wrap(basePlate('#f8fafc', '#1e293b', 'A12-B-3', '#0f172a', `<path d="M1.5 8 a4 4 0 0 1 4 -4 h13 v30 h-13 a4 4 0 0 1 -4 -4 z" fill="#1d4ed8"/><text x="10" y="29" font-size="7" font-weight="800" text-anchor="middle" fill="#fff">NO</text>`));
    case 'double-blue': return wrap(basePlate('#f8fafc', '#1e293b', 'AA 123', '#0f172a', `<path d="M1.5 8 a4 4 0 0 1 4 -4 h13 v30 h-13 a4 4 0 0 1 -4 -4 z" fill="#1d4ed8"/>${euStars}<path d="M121.5 4 h13 a4 4 0 0 1 4 4 v22 a4 4 0 0 1 -4 4 h-13 z" fill="#1d4ed8"/>`));
    case 'ua-flag': return wrap(basePlate('#f8fafc', '#1e293b', 'AA 1234', '#0f172a', `<path d="M1.5 8 a4 4 0 0 1 4 -4 h13 v15 h-17 z" fill="#2563eb"/><path d="M1.5 19 h17 v15 h-13 a4 4 0 0 1 -4 -4 z" fill="#facc15"/><text x="10" y="30" font-size="7" font-weight="800" text-anchor="middle" fill="#0f172a">UA</text>`));
    case 'ru-box': return wrap(`<rect x="1.5" y="4" width="137" height="30" rx="4" fill="#f8fafc" stroke="#1e293b" stroke-width="2"/><line x1="106" y1="4" x2="106" y2="34" stroke="#1e293b" stroke-width="1.6"/><text x="54" y="25" font-size="15" font-family="monospace" font-weight="800" text-anchor="middle" fill="#0f172a">A123BC</text><text x="122" y="19" font-size="11" font-family="monospace" font-weight="800" text-anchor="middle" fill="#0f172a">77</text><rect x="123" y="22" width="10" height="2" fill="#f8fafc"/><rect x="123" y="24" width="10" height="2" fill="#2563eb"/><rect x="123" y="26" width="10" height="2" fill="#dc2626"/><text x="114" y="28" font-size="7" font-weight="800" fill="#0f172a">RU</text>`);
    case 'pt-yellow-right': return wrap(basePlate('#f8fafc', '#1e293b', '12·AB', '#0f172a', `<path d="M1.5 8 a4 4 0 0 1 4 -4 h13 v30 h-13 a4 4 0 0 1 -4 -4 z" fill="#1d4ed8"/>${euStars}<path d="M120 4 h14.5 a4 4 0 0 1 4 4 v22 a4 4 0 0 1 -4 4 h-14.5 z" fill="#facc15"/><text x="129" y="18" font-size="8" font-weight="800" text-anchor="middle" fill="#0f172a">20</text><text x="129" y="28" font-size="8" font-weight="800" text-anchor="middle" fill="#0f172a">09</text>`));
    case 'be-red': return wrap(basePlate('#f8fafc', '#b91c1c', '1-ABC-2', '#b91c1c', `<path d="M1.5 8 a4 4 0 0 1 4 -4 h13 v30 h-13 a4 4 0 0 1 -4 -4 z" fill="#1d4ed8"/>${euStars}<text x="10" y="29" font-size="8" font-weight="800" text-anchor="middle" fill="#fff">B</text>`));
    case 'si-green': return wrap(basePlate('#f8fafc', '#15803d', 'LJ AB-1', '#0f172a', `<path d="M1.5 8 a4 4 0 0 1 4 -4 h13 v30 h-13 a4 4 0 0 1 -4 -4 z" fill="#1d4ed8"/>${euStars}<text x="10" y="29" font-size="7" font-weight="800" text-anchor="middle" fill="#fff">SLO</text>`));
    case 'dk-red-rim': return wrap(basePlate('#f8fafc', '#dc2626', 'AB 12 34', '#0f172a', `<path d="M1.5 8 a4 4 0 0 1 4 -4 h13 v30 h-13 a4 4 0 0 1 -4 -4 z" fill="#1d4ed8"/>${euStars}<text x="10" y="29" font-size="7" font-weight="800" text-anchor="middle" fill="#fff">DK</text>`));
    case 'yellow-both': return wrap(basePlate('#facc15', '#854d0e', '1-AB-23', '#0f172a', `<path d="M1.5 8 a4 4 0 0 1 4 -4 h13 v30 h-13 a4 4 0 0 1 -4 -4 z" fill="#1d4ed8"/>${euStars}`));
    case 'yellow-plain': return wrap(basePlate('#facc15', '#713f12', 'ABC 123', '#0f172a'));
    case 'wf-yr': return wrap(`<rect x="1.5" y="4" width="65" height="30" rx="3" fill="#f8fafc" stroke="#1e293b" stroke-width="2"/><text x="34" y="25" font-size="14" font-family="monospace" font-weight="800" text-anchor="middle" fill="#0f172a">FRNT</text><rect x="73.5" y="4" width="65" height="30" rx="3" fill="#facc15" stroke="#854d0e" stroke-width="2"/><text x="106" y="25" font-size="14" font-family="monospace" font-weight="800" text-anchor="middle" fill="#0f172a">REAR</text>`);
    case 'black-2grp': return wrap(basePlate('#0f172a', '#475569', 'WAB 1234', '#f8fafc'));
    case 'black-3grp': return wrap(basePlate('#0f172a', '#475569', 'B 1234 XY', '#f8fafc'));
    case 'red-strip': return wrap(basePlate('#f8fafc', '#1e293b', '01 234', '#0f172a', `<path d="M1.5 8 a4 4 0 0 1 4 -4 h15 v30 h-15 a4 4 0 0 1 -4 -4 z" fill="#dc2626"/>`));
    case 'red-bg': return wrap(basePlate('#dc2626', '#7f1d1d', 'BP 1 48', '#f8fafc'));
    case 'qa-maroon': return wrap(basePlate('#f8fafc', '#1e293b', '123456', '#0f172a', `<path d="M1.5 8 a4 4 0 0 1 4 -4 h18 l4 4 l-4 4 l4 4 l-4 4 l4 4 l-4 4 l4 4 h-22 a4 4 0 0 1 -4 -4 z" fill="#881337"/>`));
    case 'om-3panel': return wrap(`<rect x="1.5" y="4" width="137" height="30" rx="4" fill="#facc15" stroke="#713f12" stroke-width="2"/><line x1="60" y1="4" x2="60" y2="34" stroke="#713f12" stroke-width="1.6"/><line x1="100" y1="4" x2="100" y2="34" stroke="#713f12" stroke-width="1.6"/><text x="30" y="25" font-size="14" font-family="monospace" font-weight="800" text-anchor="middle" fill="#0f172a">1234</text><text x="80" y="25" font-size="13" font-weight="800" text-anchor="middle" fill="#0f172a">AB</text><text x="119" y="23" font-size="10" font-weight="800" text-anchor="middle" fill="#0f172a">عُمان</text>`);
    case 'mercosur': return wrap(`<rect x="1.5" y="4" width="137" height="30" rx="4" fill="#f8fafc" stroke="#1e293b" stroke-width="2"/><path d="M1.5 8 a4 4 0 0 1 4 -4 h129 a4 4 0 0 1 4 4 v6 h-137 z" fill="#1d4ed8"/><text x="70" y="12" font-size="6.5" font-weight="800" letter-spacing="1.5" text-anchor="middle" fill="#ffffff">MERCOSUR</text><text x="70" y="28" font-size="15" font-family="monospace" font-weight="800" text-anchor="middle" fill="#0f172a">AB 123 CD</text>`);
    case 'ng-green': return wrap(`<rect x="1.5" y="4" width="137" height="30" rx="4" fill="#f8fafc" stroke="#15803d" stroke-width="2"/><ellipse cx="70" cy="19" rx="34" ry="10" fill="#22c55e" opacity="0.28"/><rect x="1.5" y="28" width="137" height="6" rx="2" fill="#15803d"/><text x="70" y="23" font-size="15" font-family="monospace" font-weight="800" text-anchor="middle" fill="#1e3a8a">ABJ-123</text>`);
    case 'is-blue': return wrap(basePlate('#f8fafc', '#1e293b', 'FU · K75', '#1d4ed8', `<path d="M1.5 8 a4 4 0 0 1 4 -4 h13 v30 h-13 a4 4 0 0 1 -4 -4 z" fill="#1e3a8a"/><rect x="5" y="10" width="10" height="7" fill="#0284c7"/><line x1="10" y1="10" x2="10" y2="17" stroke="#dc2626" stroke-width="1.5"/><line x1="5" y1="13.5" x2="15" y2="13.5" stroke="#dc2626" stroke-width="1.5"/><rect x="64" y="13" width="12" height="12" rx="1.5" fill="#facc15"/>`));
    case 'ch-small': return wrap(`<rect x="18" y="4" width="104" height="30" rx="4" fill="#f8fafc" stroke="#1e293b" stroke-width="2"/><rect x="24" y="10" width="12" height="16" rx="1" fill="#dc2626"/><path d="M30 13v10M25 18h10" stroke="#fff" stroke-width="2.2"/><text x="78" y="25" font-size="15" font-family="monospace" font-weight="800" text-anchor="middle" fill="#0f172a">BE·378</text>`);
    case 'us-short': return wrap(`<rect x="34" y="2" width="72" height="34" rx="4" fill="#f8fafc" stroke="#1e293b" stroke-width="2"/><rect x="34" y="2" width="72" height="8" rx="3" fill="#2563eb"/><text x="70" y="26" font-size="14" font-family="monospace" font-weight="800" text-anchor="middle" fill="#0f172a">ABC·123</text>`);
    case 'no-green': return wrap(basePlate('#22c55e', '#14532d', 'EV 1234', '#0f172a', `<path d="M1.5 8 a4 4 0 0 1 4 -4 h13 v30 h-13 a4 4 0 0 1 -4 -4 z" fill="#1d4ed8"/>`));
    case 'in-hsrp': return wrap(basePlate('#f8fafc', '#1e293b', 'MH12 AB', '#0f172a', `<path d="M1.5 8 a4 4 0 0 1 4 -4 h13 v30 h-13 a4 4 0 0 1 -4 -4 z" fill="#0284c7"/><circle cx="10" cy="13" r="3.6" fill="none" stroke="#f8fafc" stroke-width="0.9"/><circle cx="10" cy="13" r="1.1" fill="#f8fafc"/><text x="10" y="29" font-size="7" font-weight="800" text-anchor="middle" fill="#fff">IND</text>`));
    case 'plain-white': return wrap(basePlate('#f8fafc', '#1e293b', 'AB 1234', '#0f172a'));
    default: return wrap(basePlate('#f8fafc', '#334155', 'ABC 123', '#0f172a'));
  }
}

// -------------------------------------------------------------------------
// ROAD LINES — Perspective dark asphalt with realistic markings & verges
// -------------------------------------------------------------------------
function roadLineSVG(id, size = 'md') {
  const u = nextUid();
  const [w, h] = size === 'xs' ? [48, 26] : size === 'sm' ? [82, 42] : [132, 64];
  const defs = `<defs>
    <linearGradient id="${u}a" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#1e293b"/><stop offset="100%" stop-color="#334155"/></linearGradient>
  </defs>`;
  const verge = `<rect x="0" y="0" width="120" height="60" rx="7" fill="#57534e" opacity="0.55"/><polygon points="22,0 98,0 116,60 4,60" fill="url(#${u}a)"/>`;
  let stripes = '';
  switch (id) {
    case 'all-white':
      stripes = `<line x1="27" y1="0" x2="12" y2="60" stroke="#f8fafc" stroke-width="3.4"/><line x1="93" y1="0" x2="108" y2="60" stroke="#f8fafc" stroke-width="3.4"/><line x1="60" y1="0" x2="60" y2="60" stroke="#f8fafc" stroke-width="3.4" stroke-dasharray="10 8"/>`; break;
    case 'dashed-right':
      stripes = `<line x1="27" y1="0" x2="12" y2="60" stroke="#f8fafc" stroke-width="3.2" stroke-dasharray="14 9"/><line x1="93" y1="0" x2="108" y2="60" stroke="#f8fafc" stroke-width="3.6" stroke-dasharray="14 9"/><line x1="60" y1="0" x2="60" y2="60" stroke="#f8fafc" stroke-width="3" stroke-dasharray="9 9"/>`; break;
    case 'yellow-center':
      stripes = `<line x1="27" y1="0" x2="12" y2="60" stroke="#f8fafc" stroke-width="3.4"/><line x1="93" y1="0" x2="108" y2="60" stroke="#f8fafc" stroke-width="3.4"/><line x1="60" y1="0" x2="60" y2="60" stroke="#facc15" stroke-width="4" stroke-dasharray="11 7"/>`; break;
    case 'double-yellow':
      stripes = `<line x1="27" y1="0" x2="12" y2="60" stroke="#f8fafc" stroke-width="3.4"/><line x1="93" y1="0" x2="108" y2="60" stroke="#f8fafc" stroke-width="3.4"/><line x1="56" y1="0" x2="54.5" y2="60" stroke="#facc15" stroke-width="3"/><line x1="64" y1="0" x2="65.5" y2="60" stroke="#facc15" stroke-width="3"/>`; break;
    case 'yellow-edge':
      stripes = `<line x1="27" y1="0" x2="12" y2="60" stroke="#facc15" stroke-width="3.8"/><line x1="93" y1="0" x2="108" y2="60" stroke="#facc15" stroke-width="3.8"/><line x1="60" y1="0" x2="60" y2="60" stroke="#f8fafc" stroke-width="3.4" stroke-dasharray="10 8"/>`; break;
    case 'all-yellow':
      stripes = `<line x1="27" y1="0" x2="12" y2="60" stroke="#facc15" stroke-width="3.8"/><line x1="93" y1="0" x2="108" y2="60" stroke="#facc15" stroke-width="3.8"/><line x1="60" y1="0" x2="60" y2="60" stroke="#facc15" stroke-width="3.8" stroke-dasharray="10 8"/>`; break;
    case 'red-edge':
      stripes = `<line x1="27" y1="0" x2="12" y2="60" stroke="#ef4444" stroke-width="3.8"/><line x1="93" y1="0" x2="108" y2="60" stroke="#ef4444" stroke-width="3.8"/><line x1="60" y1="0" x2="60" y2="60" stroke="#f8fafc" stroke-width="3.4" stroke-dasharray="10 8"/>`; break;
    default: // concrete slabs
      return `<svg width="${w}" height="${h}" viewBox="0 0 120 60" aria-hidden="true"><rect x="0" y="0" width="120" height="60" rx="7" fill="#94a3b8"/><polygon points="20,0 100,0 116,60 4,60" fill="#cbd5e1"/><line x1="60" y1="0" x2="60" y2="60" stroke="#64748b" stroke-width="1.2"/><line x1="15" y1="20" x2="105" y2="20" stroke="#64748b" stroke-width="1"/><line x1="9" y1="42" x2="111" y2="42" stroke="#64748b" stroke-width="1"/></svg>`;
  }
  return `<svg width="${w}" height="${h}" viewBox="0 0 120 60" aria-hidden="true">${defs}${verge}${stripes}</svg>`;
}

// -------------------------------------------------------------------------
// CHEVRONS — Authentic mounted highway curve boards
// -------------------------------------------------------------------------
function chevronSVG(bg, fg, size = 'md') {
  const [w, h] = size === 'sm' ? [74, 28] : [116, 44];
  return `<svg width="${w}" height="${h}" viewBox="0 0 120 46" aria-hidden="true">
    <rect x="24" y="34" width="6" height="12" fill="#64748b"/><rect x="90" y="34" width="6" height="12" fill="#64748b"/>
    <rect x="4" y="4" width="112" height="32" rx="3" fill="${bg}" stroke="#1e293b" stroke-width="1.8"/>
    <path d="M18 6 L36 20 L18 34 H32 L50 20 L32 6 Z" fill="${fg}"/>
    <path d="M49 6 L67 20 L49 34 H63 L81 20 L63 6 Z" fill="${fg}"/>
    <path d="M80 6 L98 20 L80 34 H94 L112 20 L94 6 Z" fill="${fg}"/>
  </svg>`;
}

// =========================================================================
// VERIFIED CATALOGS (cross-checked vs geomastr, signlore, buffl, geometas)
// =========================================================================
const BOLLARD_TYPES = [
  { id:'at-black-red', name:'AT Sloped Dark Red', note:'Austria: black sloped cap w/ nipple & dark red/blackish reflector.', countries:['AT'] },
  { id:'si-me-black-red', name:'SI/ME Bright Red', note:'Slovenia & Montenegro: black sloped cap, bright red front / white back.', countries:['SI','ME'] },
  { id:'de-black-white', name:'DE White Rect (2-bolt)', note:'Germany Leitpfosten: slant black band, white rect (2 bolts) front, 2 dots back.', countries:['DE','LI'] },
  { id:'lu-three-bolts', name:'LU 3-Bolt Wedge', note:'Luxembourg: German look w/ 3 bolts on grey reflector & lower indent.', countries:['LU'] },
  { id:'fr-dome-band', name:'FR Dome + Band', note:'France: rounded conical white post w/ wrap-around red or grey band.', countries:['FR'] },
  { id:'pl-red-wrap', name:'PL Red Wrap Band', note:'Poland: diagonal red strip wraps all around (red front / white back).', countries:['PL'] },
  { id:'cz-sk-orange', name:'CZ/SK Double Orange', note:'Czechia & Slovakia: 2 fluorescent orange bands front, white back.', countries:['CZ','SK'] },
  { id:'hu-hr-bg-red', name:'HU/HR/BG Red Rect', note:'Hungary, Croatia, Bulgaria, N. Macedonia: black band w/ red front, white back.', countries:['HU','HR','BG','MK','BA'] },
  { id:'rs-offcenter', name:'RS Off-Center Red', note:'Serbia: flat post with red rectangle shifted off-center.', countries:['RS'] },
  { id:'it-al-taper', name:'IT/AL Tapered Black', note:'Italy & Albania: black top runs to apex w/ tall vertical red rect.', countries:['IT','AL','SM'] },
  { id:'be-yellow-rect', name:'BE Yellow Rect', note:'Belgium: plain white flat post w/ yellow rect front, white back.', countries:['BE'] },
  { id:'nl-red-rect', name:'NL Plain Red Rect', note:'Netherlands: simple white post w/ red vertical rect (no black cap).', countries:['NL'] },
  { id:'dk-orange-band', name:'DK Orange Stripe', note:'Denmark: white post w/ yellow rect & dark orange diagonal band.', countries:['DK'] },
  { id:'is-yellow', name:'IS Bright Yellow', note:'Iceland: unmistakable molded yellow post w/ white reflector.', countries:['IS'] },
  { id:'no-parallelogram', name:'NO Black Slant', note:'Norway: thin curved post w/ black parallelogram & white reflector.', countries:['NO'] },
  { id:'fi-cyl', name:'FI Cylindrical B&W', note:'Finland: round cylinder, diagonal black band, white rect front / 2 dots back.', countries:['FI'] },
  { id:'se-wedge', name:'SE Wedge B&W', note:'Sweden: black band w/ grey rect (orange near intersections).', countries:['SE'] },
  { id:'ee-baton', name:'EE Baton Cylinder', note:'Estonia: smooth round baton post, orange/white rect front, 2 dots back.', countries:['EE'] },
  { id:'lv-thin', name:'LV Thin Curved', note:'Latvia: thin curved post, angled black strip, often numbered below.', countries:['LV'] },
  { id:'lt-orange', name:'LT Orange Wedge', note:'Lithuania: wedge post, orange rect front / white rect back.', countries:['LT'] },
  { id:'es-orange-dots', name:'ES Orange + 2 Dots', note:'Spain & Andorra: hollow wedge, yellow-orange front / 2 white dots back.', countries:['ES','AD'] },
  { id:'pt-thin-top', name:'PT Thin White Top', note:'Portugal: wedge w/ narrow white rim above black band, dark orange/white.', countries:['PT'] },
  { id:'gr-square-red', name:'GR/CY Square Red', note:'Greece & Cyprus: wedge w/ near-square red front / white back.', countries:['GR','CY'] },
  { id:'tr-flat-fat-red', name:'TR Flat Wide Red', note:'Turkey: flat plain white post w/ thick red rectangle (no black cap).', countries:['TR'] },
  { id:'uk-bw-red', name:'UK Rounded B&W', note:'UK: rounded black/white bands w/ tall red front / white back.', countries:['GB','IM','JE'] },
  { id:'ie-green', name:'IE Chunky Green', note:'Ireland: rare green rural post w/ yellow/white band.', countries:['IE'] },
  { id:'ru-black-red', name:'RU Black Cap Red', note:'Russia: stick / black top w/ narrow red vertical reflector.', countries:['RU','KZ'] },
  { id:'ua-wide-red', name:'UA Wide Weathered', note:'Ukraine: wider red rectangle, frequently weathered or chipped.', countries:['UA'] },
  { id:'ro-km-post', name:'RO Concrete KM', note:'Romania: concrete milestone — Red=DN, Blue=DJ, Yellow=DC road.', countries:['RO'] },
  { id:'au-flat-red', name:'AU Flat Flexible', note:'Australia: flat flexible white post w/ red front / grey back.', countries:['AU','CX'] },
  { id:'nz-red-wrap', name:'NZ Upper Red Wrap', note:'New Zealand: red band wrapping upper part of post (back & side).', countries:['NZ'] },
  { id:'jp-round-yellow', name:'JP Round Yellow', note:'Japan: white post w/ round yellow reflector head (white back).', countries:['JP'] },
  { id:'kr-yellow-dot', name:'KR Yellow Dot', note:'South Korea: white cylinder w/ black band & yellow circular dot.', countries:['KR'] },
  { id:'tw-slim-disc', name:'TW Slim Orange Disc', note:'Taiwan: thin metal stem w/ bright orange circular disc.', countries:['TW'] },
  { id:'th-bw-square', name:'TH Square B&W', note:'Thailand & Laos: square alternating black-and-white bollards.', countries:['TH','LA'] },
  { id:'kh-red-white', name:'KH Red & White', note:'Cambodia: red & white striped or 2-section square concrete post.', countries:['KH'] },
  { id:'my-red-bw', name:'MY Red / B&W', note:'Malaysia: white w/ red rect OR black-and-white square post.', countries:['MY'] },
  { id:'bd-chimney', name:'BD Chimney R/W', note:'Bangladesh: thick chimney-like alternating red & white stripes.', countries:['BD'] },
  { id:'lk-stone-km', name:'LK Black-Base KM', note:'Sri Lanka: rounded white concrete KM stone w/ black base.', countries:['LK'] },
  { id:'ec-two-rings', name:'EC Two Red Rings', note:'Ecuador: white post w/ two red stripes (round or flat).', countries:['EC'] },
  { id:'mx-cigarette', name:'MX/PE Cigarette', note:'Mexico & Peru: slim cigarette-shaped white post, black base.', countries:['MX','PE'] },
];

const POLE_TYPES = [
  { id:'pl-holes', name:'PL Holes Above Ground', note:'Poland: thin concrete holes stopping ABOVE ground level.' },
  { id:'hu-holes', name:'HU Narrow Holes Down', note:'Hungary: narrow holes continuing RIGHT DOWN to ground.' },
  { id:'ro-holes-yellow', name:'RO Wide Holes + Yellow', note:'Romania: wide/tall holes to ground + yellow plaque + white base.' },
  { id:'fr-ladder-blue', name:'FR Ladder + Blue Tag', note:'France: short-step ladder concrete, diamond top, or blue plaque.' },
  { id:'tw-stripes', name:'TW Stripes to Ground', note:'Taiwan: diagonal yellow/black stripes reaching ALL THE WAY DOWN.' },
  { id:'kr-stripes', name:'KR Raised Band + Spike', note:'South Korea: diagonal stripes stopping above ground + top spike.' },
  { id:'jp-round-pad', name:'JP Bolts + Yellow Pad', note:'Japan: round smooth concrete w/ climbing bolts & short yellow pad.' },
  { id:'br-ladder', name:'BR Ladder (Deep Steps)', note:'Brazil & Paraguay (white bottom): long deep steps below, holes above.' },
  { id:'ec-steps', name:'EC Many Small Steps', note:'Ecuador: concrete ladder pole packed w/ many small steps.' },
  { id:'cl-groove', name:'CL Grooved Concrete', note:'Chile: square concrete w/ long vertical groove & few holes top.' },
  { id:'ar-arms', name:'AR Alternating Arms', note:'Argentina: round concrete w/ 3 arms on alternating sides.' },
  { id:'th-pinholes', name:'TH/LA Square Pinholes', note:'Thailand & Laos: square concrete w/ tiny pinholes top-to-bottom.' },
  { id:'gt-paint', name:'GT Pink / Green Paint', note:'Guatemala: poles painted pink, green, or both (green in SE).' },
  { id:'id-redwhite', name:'ID Red/White Steel', note:'Indonesia: black steel pole painted w/ red & white flag band.' },
  { id:'au-stobie', name:'AU Stobie H-Beam', note:'South Australia signature: twin steel H-beams sandwiching concrete.' },
  { id:'in-trident', name:'IN/NP Trident Top', note:'India & Nepal: square concrete pole w/ trident top.' },
  { id:'za-bird', name:'ZA Bird Pole', note:'South Africa: wooden pole w/ rows of thin white insulators.' },
  { id:'bw-signpole', name:'LK/PE B&W Striped', note:'Sri Lanka & Peru signposts: alternating black & white bands.' },
  { id:'wood-cross', name:'Wood + Braced Crossbar', note:'US, CA, UK, IE, Nordics, AU, MY, BW, GH, CY, OM.' },
];

const PLATE_TYPES = [
  { id:'eu-blue', name:'EU Blue Left Strip', note:'Standard white EU plate w/ blue left band & stars.' },
  { id:'blue-no-stars', name:'Blue Strip (No Stars)', note:'NO, TR, RS, BA, MNE, NMK, RKS, GE, LB, SN.' },
  { id:'double-blue', name:'Double Blue (L+R)', note:'France, Italy & Albania (check sky rifts/width!).' },
  { id:'ua-flag', name:'UA Blue/Yellow Flag', note:'Ukraine: blue/yellow left band (no EU stars).' },
  { id:'ru-box', name:'RU Right Region Box', note:'Russia: NO left band; region code + RUS flag on RIGHT.' },
  { id:'pt-yellow-right', name:'PT Yellow Right Band', note:'Portugal (pre-2020): blue left + yellow right year strip.' },
  { id:'be-red', name:'BE Red Text & Rim', note:'Belgium: dark red characters & border (1-ABC-123).' },
  { id:'si-green', name:'SI Green Border', note:'Slovenia: EU plate w/ thin green border.' },
  { id:'dk-red-rim', name:'DK Red Border', note:'Denmark: white plate w/ red border (yellow = vans).' },
  { id:'yellow-both', name:'EU All Yellow', note:'Netherlands & Luxembourg (front AND rear).' },
  { id:'yellow-plain', name:'All Yellow (Non-EU)', note:'Colombia, Israel, Namibia, Laos, NY/NSW.' },
  { id:'wf-yr', name:'White F / Yellow R', note:'UK, HK, LK, KE, UG, RW, BW, GI, IM, JE.' },
  { id:'black-2grp', name:'Black (2 Groups)', note:'Malaysia, Singapore, Macau, Liechtenstein, Madagascar.' },
  { id:'black-3grp', name:'Black (3 Groups)', note:'Indonesia (older; white rolling out since 2022).' },
  { id:'red-strip', name:'Red Left Strip', note:'Kyrgyzstan (old) / Isle of Man (GBM triskelion).' },
  { id:'red-bg', name:'Solid Red Plate', note:'Bhutan (private) & Nepal (classic Devanagari).' },
  { id:'qa-maroon', name:'QA Maroon Serrated', note:'Qatar: serrated maroon left band.' },
  { id:'om-3panel', name:'OM 3-Panel Yellow', note:'Oman: yellow plate split into 3 black-divided boxes.' },
  { id:'mercosur', name:'Mercosur Blue Top', note:'Argentina, Brazil, Paraguay, Uruguay.' },
  { id:'ng-green', name:'NG Green Map Blur', note:'Nigeria: white plate w/ green map & bottom bar.' },
  { id:'is-blue', name:'IS Blue Text + Dot', note:'Iceland: blue chars, flag IS left, yellow inspection dot.' },
  { id:'ch-small', name:'CH Swiss Crest', note:'Switzerland: compact white plate, red Swiss cross.' },
  { id:'us-short', name:'Short US-Size (2:1)', note:'US, CA, MX, GT, CR, PA, JP, TW, PR, GU, MP.' },
  { id:'no-green', name:'NO Green 2-Seat Van', note:'Norway: green plate for 2-seat commercial vans.' },
  { id:'in-hsrp', name:'IN HSRP (IND Blue)', note:'India: white plate w/ sky-blue IND band & chakra (yellow = commercial).' },
  { id:'plain-white', name:'Plain White (No Band)', note:'Vietnam, Mongolia, South Korea (old), Bangladesh, Australia, NZ, South Africa.' },
];

const ROAD_LINE_TYPES = [
  { id:'all-white', short:'All white', name:'Outer white, center white', note:'Most of Europe, AU, MY (white only!), RU, PH, CL.' },
  { id:'dashed-right', short:'Dashed FR', name:'Long dashed outer white', note:'France signature long dashed edge lines.' },
  { id:'yellow-center', short:'Yellow ctr', name:'Outer white, center yellow', note:'CA, MX, GT, CR, BR, CO, PE, EC, PY, JP, KR, TW, TH, ID, KH, NZ, NO, FI, KE, RW, UG.' },
  { id:'double-yellow', short:'Dbl yellow', name:'Double yellow center', note:'USA standard + highways in CA/MX/BR/CL.' },
  { id:'yellow-edge', short:'Yellow edge', name:'Outer yellow, center white', note:'ZA, BW, LS, SZ, NA, IE, IL, JO, AE, OM, SG, LK, IN, ES, PT.' },
  { id:'all-yellow', short:'All yellow', name:'Outer yellow, center yellow', note:'Seen in sections of IN, AE, RO, TR, AU, NZ, CL, SZ.' },
  { id:'red-edge', short:'Red edge', name:'Outer red, center white', note:'Rare high-visibility marking in South Africa & Croatia.' },
  { id:'unmarked-concrete', short:'Concrete', name:'Unmarked / concrete slabs', note:'Philippines rural concrete roads, gravel, rural lanes.' },
];

const CHEVRON_TYPES = [
  { id:'black-yellow', bg:'#facc15', fg:'#0f172a', name:'Black on Yellow', note:'US, CA, AU, JP, KR, TW, TH, ID, MY, IN, LK, UK (some), CO, PE, EC.' },
  { id:'yellow-black', bg:'#0f172a', fg:'#facc15', name:'Yellow on Black', note:'FI, EE, LV, BR, GR, ES (some), SE (rare).' },
  { id:'white-red', bg:'#dc2626', fg:'#f8fafc', name:'White on Red', note:'RU, UA, CZ, SK, PL, HU, AT, RO, TR, AR (rare).' },
  { id:'red-white', bg:'#f8fafc', fg:'#dc2626', name:'Red on White', note:'DE, AT, TR, AR (unique in S. Am.!), RO, CZ, SK, PL, HR, SI.' },
  { id:'white-black', bg:'#0f172a', fg:'#f8fafc', name:'White on Black', note:'UK, IE, NL, CH, AU (borderless), ZA.' },
  { id:'black-white', bg:'#f8fafc', fg:'#0f172a', name:'Black on White', note:'NZ (black outline), ME, IT.' },
  { id:'white-blue', bg:'#1d4ed8', fg:'#f8fafc', name:'White on Blue', note:'FR, ES (very common), AD.' },
  { id:'yellow-blue', bg:'#1d4ed8', fg:'#facc15', name:'Yellow on Blue', note:'Sweden (signature Nordic!) & Luxembourg.' },
];

const SCRIPT_META = [
  { id:'latin', short:'Abc', name:'Latin (Plain)', sample:'Street Road', note:'EN/MS/ID/SW/AF regions.' },
  { id:'latin-diacritics', short:'š č ő', name:'Latin + Accents', sample:'ł ő ș õ ğ ß ø æ ð þ', note:'EU, TR, VN, NZ Māori — accents pinpoint country.' },
  { id:'cyrillic', short:'Д Ж', name:'Cyrillic', sample:'Ы Ё Э · І Ї Ґ · Ъ · Ө Ү · Ә Қ', note:'RU, UA, BG, RS, ME, MK, BA, MN, KG, KZ.' },
  { id:'greek', short:'Ω Σ', name:'Greek', sample:'Αθήνα Οδός Γ Δ Θ Ω', note:'Greece & Cyprus.' },
  { id:'georgian', short:'ქ ა', name:'Georgian', sample:'ქართული თბილისი', note:'Georgia ONLY — curvy Mkhedruli!' },
  { id:'arabic', short:'ع', name:'Arabic', sample:'شارع طريق عُمان', note:'TN, IL, JO, AE, OM, QA, LB.' },
  { id:'hebrew', short:'ע', name:'Hebrew', sample:'ירושלים תל אביב רחוב', note:'Israel ONLY.' },
  { id:'hangul', short:'한', name:'Hangul', sample:'서울특별시 정지', note:'South Korea ONLY (circles ㅇ).' },
  { id:'japanese', short:'あ', name:'Japanese', sample:'止まれ 県道 ひらがな', note:'Japan ONLY (Kana + Kanji).' },
  { id:'chinese', short:'中', name:'Chinese', sample:'台灣 香港 澳門 中国', note:'TW, HK, MO, SG, CN.' },
  { id:'thai', short:'ก', name:'Thai', sample:'กรุงเทพมหานคร หยุด', note:'Thailand (sharp loops).' },
  { id:'khmer', short:'ខ', name:'Khmer', sample:'ភ្នំពេញ កម្ពុជា', note:'Cambodia (curly tops & hooks).' },
  { id:'lao', short:'ລ', name:'Lao', sample:'ວຽງຈັນ ລາວ', note:'Laos (squat curvy Thai sibling).' },
  { id:'devanagari', short:'अ', name:'Devanagari', sample:'भारत नेपाल सड़क', note:'India & Nepal (top bar).' },
  { id:'bengali', short:'ব', name:'Bengali', sample:'বাংলাদেশ ঢাকা সড়ক', note:'Bangladesh & West Bengal (IN).' },
  { id:'sinhala', short:'සි', name:'Sinhala', sample:'ශ්‍රී ලංකා කොළඹ', note:'Sri Lanka (round snail curls).' },
  { id:'tamil', short:'த', name:'Tamil', sample:'தமிழ்நாடு இலங்கை', note:'S. India, Sri Lanka, Singapore.' },
  { id:'tibetan', short:'འ', name:'Tibetan', sample:'འབྲུག་ཡུལ་', note:'Bhutan (Dzongkha).' },
];

const CAR_OPTIONS = [
  { id:'roof-rack', label:'Roof rack' },
  { id:'tape', label:'Rack + tape' },
  { id:'snorkel', label:'Snorkel' },
  { id:'follow-car', label:'Follow car' },
  { id:'antenna-long', label:'Long antenna' },
  { id:'red-car', label:'Red car' },
  { id:'black-car', label:'Black car' },
  { id:'white-car', label:'White car' },
  { id:'blue-gen4', label:'Blue Gen 4' },
  { id:'pickup', label:'Pickup truck' },
  { id:'sky-rifts', label:'Sky rifts' },
  { id:'big-blur', label:'Gen 2.5 blur' },
  { id:'low-cam', label:'Low cam' },
  { id:'trekker', label:'Trekker' },
];

const STREET_WORDS = [
  { word:'Rue / Av.', country:'FR, BE, LU, MC, SN, CA (QC)' },
  { word:'Straße / -str.', country:'DE, AT (CH/LI use Strasse)' },
  { word:'Via / Corso', country:'IT, SM, CH (Ticino)' },
  { word:'Calle / Av.', country:'ES, MX, CO, AR, PE, CL, GT, CR, PA, DO, PR' },
  { word:'Rua / Av.', country:'PT, BR, MO, ST' },
  { word:'Utca / Út', country:'HU' },
  { word:'Strada / Bld.', country:'RO' },
  { word:'Ulica / Ul.', country:'PL, HR, SI, RS, BA, ME, SK' },
  { word:'Ulice / Nám.', country:'CZ' },
  { word:'Улица / ул.', country:'RU, UA, BG, RS, KZ, KG' },
  { word:'-vej / -gade', country:'DK' },
  { word:'-vegen / -gata', country:'NO' },
  { word:'-vägen / -gatan', country:'SE' },
  { word:'-tie / -katu', country:'FI' },
  { word:'-tee / -tänav', country:'EE' },
  { word:'-iela', country:'LV' },
  { word:'-gatvė / g.', country:'LT' },
  { word:'-straat / -laan', country:'NL, BE (Flanders), ZA, CW' },
  { word:'Jalan / Jln', country:'MY, ID, SG' },
  { word:'Đường / Phố', country:'VN' },
  { word:'Cadde / Sokak', country:'TR' },
  { word:'Οδός (Odos)', country:'GR, CY' },
  { word:'ქუჩა (Kucha)', country:'GE' },
];

const CAMERA_GENS = [
  { gen:'Gen 1', badge:'Legacy', color:'var(--muted-foreground)', desc:'Very blurry, pixelated early imagery (mostly replaced).' },
  { gen:'Gen 2', badge:'Halo blur', color:'var(--warning)', desc:'Round halo blur directly under car + sky bloom haze.' },
  { gen:'Gen 2.5', badge:'Smallcam/Blur', color:'var(--error)', desc:'Huge round bottom blur + softer stitch (India & Dhaka).' },
  { gen:'Gen 3 / 4', badge:'Sharp / HDR', color:'var(--success)', desc:'Gen 3 crisp standard; Gen 4 vivid HDR (blue car / pickups / low-cam).' },
];

const CAR_METAS = [
  { filter:'tape', name:'Rack + Black Tape', where:'Ghana', clue:'Black tape wrapped on the front-right roof rack bar = instant Ghana.' },
  { filter:'snorkel', name:'Kenya Snorkel', where:'Kenya', clue:'Bulky or sleek snorkel mount on front-right of hood.' },
  { filter:'follow-car', name:'Follow Car Behind', where:'NG · TN', clue:'Police/SUV escort. Wet green = Nigeria; dry white/black plates = Tunisia.' },
  { filter:'sky-rifts', name:'Sky Rifts / Tears', where:'SN · AL · ME', clue:'Black jagged stitching tears cutting across the sky.' },
  { filter:'low-cam', name:'Low Camera', where:'CH · JP · LK (G4)', clue:'Camera sits noticeably lower — cars look taller, roads wider.' },
  { filter:'roof-rack', name:'Bare Roof Rack', where:'GT · SN · MN · LA · KG · DO', clue:'GT pink/green poles; MN camping tarp; SN sky rifts; LA urban only.' },
  { filter:'big-blur', name:'Giant Bottom Blur', where:'IN · BD (Dhaka)', clue:'Huge blurry circle straight down under the car.' },
  { filter:'red-car', name:'Red Google Car', where:'UA (not Donetsk)', clue:'Red car rear + long antenna + Cyrillic І / Ї / Є / Ґ.' },
  { filter:'black-car', name:'Black Google Car', where:'AR · UY · RU · JO · PE', clue:'Long antenna in Eurasia = RU; smooth black rear in S. Am. = AR/UY.' },
  { filter:'trekker', name:'Trekker / Tripod', where:'CN · GL · MG · trails', clue:'Footpath, hiking backpack, boat, or visible tripod.' },
];

const CONFUSION_PACKS = [
  { id:'nordics', label:'Nordics', codes:['NO','SE','FI','DK','IS','FO'], desc:'NO yellow center & green van plates · SE yellow/blue chevrons · FI yellow-rim signs · DK orange-stripe bollard · IS yellow bollard.' },
  { id:'baltics', label:'Baltics', codes:['EE','LV','LT'], desc:'EE õ & baton bollard · LV ā/ē & thin curved bollard · LT ą/ė & orange wedge bollard.' },
  { id:'central-eu', label:'RO/HU/PL/CZ/SK', codes:['RO','HU','PL','CZ','SK'], desc:'RO wide holes + yellow tag · HU thin holes to ground · PL holes stop above ground + red wrap bollard · CZ/SK double orange bollard.' },
  { id:'balkans', label:'Balkans', codes:['HR','SI','RS','BA','ME','MK','AL'], desc:'SI green plate rim · RS off-center red bollard · BA blue BIH no stars · AL double blue + sky rifts.' },
  { id:'benelux', label:'BE/NL/LU/FR/DE', codes:['BE','NL','LU','FR','DE'], desc:'BE red plate text · NL yellow plates & no poles · LU yellow plates + 3-bolt bollard · DE 2-bolt bollard · FR dome bollard & dashed edges.' },
  { id:'uk-ie', label:'UK/IE/IM/JE', codes:['GB','IE','IM','JE'], desc:'IE dashed yellow edge & km/h · UK white/yellow plates & mph · IM red plate strip · JE J-digits plate.' },
  { id:'au-nz', label:'AU/NZ/CX', codes:['AU','NZ','CX'], desc:'AU flat flexible bollard & Stobie poles (SA) · NZ yellow center / wrap bollard / Māori macrons.' },
  { id:'east-asia', label:'JP/KR/TW', codes:['JP','KR','TW'], desc:'JP low cam + bolts & short yellow pad · KR Hangul + raised stripes + spike · TW Trad. Chinese + stripes to ground.' },
  { id:'sea', label:'MY/ID/TH/VN/KH/PH', codes:['MY','ID','TH','VN','KH','PH'], desc:'MY white lines only + 2-grp black plate · ID 3-grp plate + R/W steel pole · TH square pinhole · KH R/W bollard · VN red/white pole · PH RHT!' },
  { id:'south-asia', label:'IN/BD/LK/NP/BT', codes:['IN','BD','LK','NP','BT'], desc:'IN Gen 2.5 blur + trident · BD chimney R/W · LK black-base KM + Sinhala · NP red Devanagari plate + trident/triangle · BT red Dzongkha plate.' },
  { id:'mideast', label:'OM/AE/QA/JO/IL/LB', codes:['OM','AE','QA','JO','IL','LB'], desc:'OM 3-panel yellow plate · QA maroon serrated · IL yellow EU-style + Hebrew · LB yellow lattice poles · JO black car · AE white car.' },
  { id:'latam', label:'LatAm & New', codes:['BR','AR','UY','PY','CL','CO','EC','PE','BO'], desc:'BR ladder · PY ladder w/ white base · AR red/white chevron · CL all white & grooved pole · CO all yellow plate · EC many steps · PE B&W sign pole.' },
  { id:'southern-af', label:'ZA/NA/BW/LS/SZ', codes:['ZA','NA','BW','LS','SZ'], desc:'NA all-yellow plates + pickup · BW W/Y B-plates · ZA bird poles & red/white chevrons · LS treeless highlands · SZ hills.' },
  { id:'east-west-af', label:'Africa Cars', codes:['KE','UG','RW','GH','NG','SN','TN','ST'], desc:'KE snorkel · UG white hood · RW Gen 4 pickup · GH rack+tape · NG follow car+green blur · SN rack+rifts · TN follow+black plate.' },
];

// =========================================================================
// EUROPE (45 verified countries / territories — incl. 2024–2026 additions!)
// =========================================================================
const COUNTRIES_EU = [
  { code:'AL', flag:'🇦🇱', name:'Albania', continent:'Europe', capital:'Tirana', drive:'right', hemi:'north', domain:'.al', phone:'+355 · Mob 06', currency:'Lek (ALL)', coverage:'Official Road (2016)',
    gens:['3'], cars:['antenna-long','sky-rifts'], carNote:'No visible car except long/short antenna; frequent Gen 3 sky rifts.',
    bollards:['it-al-taper'], bollardNote:'Tapered white w/ black cap reaching apex, tall red rect front / white back (shared w/ Italy).',
    poles:['wood-cross'], poleNote:'Horizontal crossbar poles & concrete/wood mix; rooftops often have black solar water barrels.',
    plates:['double-blue'], plateNote:'Light-blue bands BOTH sides (eagle + AL left, white circle right). Orange plates = taxis. Older red-strip rare.',
    roadLines:['all-white','yellow-center'], roadNote:'All white (rare older yellow center near Lake Ohrid SH3/SH97).',
    chevrons:['white-red','black-yellow'], stop:'STOP', street:'Rruga', signNote:'European red/white signs; distinctive heavy bold font on directional signs.',
    scripts:['latin-diacritics'], scriptInfo:{ label:'Albanian (Latin)', chars:'Ë ë · Ç ç · Gj Nj Xh Zh', sample:'Rruga · Tiranë · Durrës · Kujdes', note:'Heavy ë, j, x, q, k — instant non-Slavic Balkan tell.' },
    landscape:'Mountainous Balkan karst, red soil, unfinished brick homes, olive/palm south. Coverage mostly Apr–Jun 2016 (lush green).',
    tells:'Double blue plates + Gen 3 sky rifts + rooftop water barrels + ë.' },

  { code:'AD', flag:'🇦🇩', name:'Andorra', continent:'Europe', capital:'Andorra la Vella', drive:'right', hemi:'north', domain:'.ad', phone:'+376', currency:'EUR (€)', coverage:'Official Road',
    gens:['2','3','4'], cars:['white-car'], carNote:'White/standard European car; older Gen 2 & crisp Gen 3/4.',
    bollards:['es-orange-dots'], bollardNote:'Hollow wedge w/ orange reflector front (similar to Spain).',
    poles:['pl-holes'], poleNote:'Occasional square concrete poles w/ ~5 holes near top.',
    plates:['ch-small'], plateNote:'Short white plate, coat of arms + AND left, blue Principat d’Andorra below. NO EU stars.',
    roadLines:['all-white'], roadNote:'Standard crisp all-white European markings.',
    chevrons:['white-blue'], stop:'STOP', street:'Carrer / Av.', signNote:'Catalan signage ("Sortida" = exit, "Carrer" = street). Yellow/orange accents on mountain roads.',
    scripts:['latin-diacritics'], scriptInfo:{ label:'Catalan', chars:'Ç ç · L·L · À È É Í Ò Ó Ú', sample:'Carrer · Sortida · Andorra la Vella', note:'Middle-dot "l·l" and "Sortida" distinguish Catalan.' },
    landscape:'Steep Pyrenees valleys, dark grey slate stone buildings with sloped roofs, duty-free malls.',
    tells:'Short coat-of-arms plates + Catalan ("Carrer"/"Sortida") + stone Pyrenees.' },

  { code:'AT', flag:'🇦🇹', name:'Austria', continent:'Europe', capital:'Vienna', drive:'right', hemi:'north', domain:'.at', phone:'+43', currency:'EUR (€)', coverage:'Official Road',
    gens:['3','4'], cars:['blue-gen4','white-car'], carNote:'Gen 3 white car / Gen 4 blue car; no antenna giveaway.',
    bollards:['at-black-red'], bollardNote:'Black sloped cap w/ tiny nipple + DARK RED/blackish reflector front, grey/black back!',
    poles:['wood-cross'], poleNote:'Mostly round wood; red/white tape on poles points to Vienna/Innsbruck.',
    plates:['eu-blue'], plateNote:'Red-white-red thin stripes along top & bottom edges, EU "A", state coat of arms between district code & digits.',
    roadLines:['all-white'], roadNote:'All white lines; dashed edge lines rare.',
    chevrons:['white-red','red-white'], stop:'STOP', street:'Straße / Gasse', signNote:'White directional signs (vs Germany’s yellow!). Unique arched/angled crosswalk signs.',
    scripts:['latin-diacritics'], scriptInfo:{ label:'German', chars:'Ä ä · Ö ö · Ü ü · ß', sample:'Straße · Gasse · Ausfahrt · Wien', note:'Uses sharp ß (Switzerland writes ss instead).' },
    landscape:'Alpine peaks west/central, flatter Danube valley east; tidy chalet eaves, dark timber balconies.',
    tells:'Sloped black-cap bollard w/ DARK red reflector + red-white-red plate stripes + white signs.' },

  { code:'BE', flag:'🇧🇪', name:'Belgium', continent:'Europe', capital:'Brussels', drive:'right', hemi:'north', domain:'.be', phone:'+32', currency:'EUR (€)', coverage:'Official Road',
    gens:['2','3','4'], cars:['white-car','blue-gen4'], carNote:'Gen 2/3 white car, Gen 4 blue car.',
    bollards:['be-yellow-rect'], bollardNote:'Flat white post w/ YELLOW rectangular reflector front, white back (NOT France!).',
    poles:['pl-holes'], poleNote:'Square concrete w/ tiny holes & metal bands (or oval holes). Overhead house cables common.',
    plates:['be-red'], plateNote:'Unmistakable DARK RED text & red border on white, EU "B", format 1-ABC-123.',
    roadLines:['all-white'], roadNote:'All white lines; brick-paved village streets & bike lanes.',
    chevrons:['white-black','white-red'], stop:'STOP', street:'Rue / Straat', signNote:'Bilingual FR/NL in Brussels; Dutch Flanders north, French Wallonia south. Blue town signs.',
    scripts:['latin','latin-diacritics'], scriptInfo:{ label:'Dutch / French / German', chars:'ij · É È Ê Ç', sample:'Rue / Straat · Verkeer / Circulation', note:'Mix of Dutch (-straat) and French (Rue).' },
    landscape:'Flat Flanders north, rolling Ardennes south; distinctive red/brown brick row houses w/ shutters.',
    tells:'RED text/border EU plates + white/yellow-rect bollard + brick homes.' },

  { code:'BA', flag:'🇧🇦', name:'Bosnia & Herzegovina', continent:'Europe', capital:'Sarajevo', drive:'right', hemi:'north', domain:'.ba', phone:'+387', currency:'BAM (KM)', coverage:'NEW · Road (Nov 2025)',
    gens:['4'], cars:['blue-gen4','white-car'], carNote:'Added Nov 2025 — crisp Gen 4 official road coverage!',
    bollards:['hu-hr-bg-red'], bollardNote:'Wedge white/black w/ red front / white back (similar to Croatia/Serbia).',
    poles:['wood-cross'], poleNote:'Tall 8-sided street lamps common; wood & concrete poles.',
    plates:['blue-no-stars'], plateNote:'White long plate, blue band left w/ BIH (NO EU stars!). Format X00-X-000 (only A E J K M O T).',
    roadLines:['all-white'], roadNote:'Standard European white lines.',
    chevrons:['white-red','black-yellow'], stop:'STOP', street:'Ulica / Улица', signNote:'Yellow or blue road signs; bilingual Latin + Cyrillic in Republika Srpska!',
    scripts:['latin-diacritics','cyrillic'], scriptInfo:{ label:'Bosnian / Serbian / Croatian', chars:'Č Ć Đ Š Ž · Љ Њ Ћ Ђ', sample:'Sarajevo · Ulica · Бања Лука', note:'Both scripts appear; BIH plate has no stars.' },
    landscape:'Dramatic forested Dinaric mountains, Ottoman minarets alongside Austro-Hungarian architecture.',
    tells:'Blue BIH plate (no stars) + Latin/Cyrillic + Nov 2025 Gen 4 + Dinaric valleys.' },

  { code:'BG', flag:'🇧🇬', name:'Bulgaria', continent:'Europe', capital:'Sofia', drive:'right', hemi:'north', domain:'.bg', phone:'+359', currency:'Lev (лв)', coverage:'Official Road',
    gens:['3','4'], cars:['antenna-long','blue-gen4'], carNote:'Gen 3 mostly winter imagery w/ antenna; Gen 4 updating.',
    bollards:['hu-hr-bg-red'], bollardNote:'Fairly rare; red rect front / white back on black section.',
    poles:['wood-cross'], poleNote:'Round concrete w/ 3 large UPWARD hooks alternating sides; steel lattice Eiffel-style poles.',
    plates:['eu-blue'], plateNote:'EU "BG" band, Cyrillic-compatible letters (CA/C = Sofia, A = Burgas).',
    roadLines:['all-white'], roadNote:'All white lines, frequent worn/cracked asphalt.',
    chevrons:['white-red','black-yellow'], stop:'STOP', street:'Ул. / Ul.', signNote:'Blue/green road signs; often bilingual Cyrillic + Latin.',
    scripts:['cyrillic','latin'], scriptInfo:{ label:'Bulgarian (Cyrillic)', chars:'Ъ ъ · Щ щ · Ж Д И Й', sample:'София · ул. · Пловдив · Изход', note:'Only EU member using Cyrillic; frequent obituary posters on walls.' },
    landscape:'Winter bare trees common in Gen 3; terracotta roofs, Balkan Mountains, Black Sea coast east.',
    tells:'EU "BG" plate + Cyrillic + alternating hook poles + winter Gen 3.' },

  { code:'HR', flag:'🇭🇷', name:'Croatia', continent:'Europe', capital:'Zagreb', drive:'right', hemi:'north', domain:'.hr', phone:'+385', currency:'EUR (€)', coverage:'Official Road',
    gens:['3','4'], cars:['antenna-long','blue-gen4'], carNote:'Gen 3 w/ antenna, Gen 4 blue car.',
    bollards:['hu-hr-bg-red'], bollardNote:'Sharp triangular wedge, black rect w/ red front / white back (higher reflector than HU).',
    poles:['wood-cross'], poleNote:'Round concrete or wood w/ alternating hooks.',
    plates:['eu-blue'], plateNote:'EU "HR", red-white-blue thin top/bottom lines, city code + checkerboard crest (ZG=Zagreb).',
    roadLines:['all-white','red-edge'], roadNote:'All white (rare red outer edge markings).',
    chevrons:['red-white','white-red'], stop:'STOP', street:'Ulica', signNote:'Yellow settlement entrance signs; blue highway & green main road signs.',
    scripts:['latin-diacritics'], scriptInfo:{ label:'Croatian (Latin)', chars:'Č č · Ć ć · Đ đ · Š š · Ž ž', sample:'Ulica · Zagreb · Cesta · Split', note:'Uses đ; Latin only on official signs (unlike RS/BA).' },
    landscape:'Rocky pale limestone Adriatic coast (Dalmatia/Istria) w/ red tile roofs vs green Pannonian plains inland.',
    tells:'Sharp-edge wedge bollard + checkerboard plate crest + pale Adriatic karst.' },

  { code:'CZ', flag:'🇨🇿', name:'Czechia', continent:'Europe', capital:'Prague', drive:'right', hemi:'north', domain:'.cz', phone:'+420', currency:'CZK (Kč)', coverage:'Official Road',
    gens:['3','4'], cars:['blue-gen4','white-car'], carNote:'Gen 3 white car & Gen 4 blue car.',
    bollards:['cz-sk-orange'], bollardNote:'Unmistakable DOUBLE fluorescent ORANGE stripes front / single white back (shared w/ SK).',
    poles:['pl-holes'], poleNote:'Wide round concrete poles often TIED IN PAIRS (shared w/ Slovakia) + upside-down triangle top.',
    plates:['eu-blue'], plateNote:'EU "CZ", format 1AB 2345 (digit + region letter first), inspection stickers center.',
    roadLines:['all-white'], roadNote:'All white lines.',
    chevrons:['white-red','red-white'], stop:'STOP', street:'Ulice / Nám.', signNote:'Blue directional signs; white street signs w/ blue border (red in Prague!).',
    scripts:['latin-diacritics'], scriptInfo:{ label:'Czech (Latin)', chars:'Ř ř · Ě ě · Ů ů · Č Š Ž Ý', sample:'Ulice · Náměstí · Brno · Plzeň', note:'ř, ě, and ring-u (ů) separate Czechia from Slovakia.' },
    landscape:'Rolling forested hills, yellow rapeseed fields, pastel village facades, tiled steep roofs.',
    tells:'Double ORANGE bollard + ř/ě/ů + paired concrete poles + blue street signs.' },

  { code:'DK', flag:'🇩🇰', name:'Denmark', continent:'Europe', capital:'Copenhagen', drive:'right', hemi:'north', domain:'.dk', phone:'+45', currency:'DKK (kr)', coverage:'Official Road',
    gens:['2','3','4'], cars:['blue-gen4','antenna-long'], carNote:'Gen 2/3 white/antenna, Gen 4 blue car.',
    bollards:['dk-orange-band'], bollardNote:'Unique white bollard w/ YELLOW reflector & DARK ORANGE diagonal stripe (NO black!).',
    poles:['wood-cross'], poleNote:'Almost NO small street poles (cables underground) — only giant highway pylons.',
    plates:['dk-red-rim','yellow-both'], plateNote:'White w/ RED border (optional EU DK). Yellow = commercial vans; half-yellow "parrot" plates.',
    roadLines:['all-white'], roadNote:'Famous SHORT dashed white edge lines on major roads!',
    chevrons:['white-black'], stop:'STOP', street:'-vej / -gade', signNote:'White directional signs w/ RED text! Rounded corners, low mounting.',
    scripts:['latin-diacritics'], scriptInfo:{ label:'Danish (Latin)', chars:'Æ æ · Ø ø · Å å', sample:'København · -vej · -gade · Indkørsel', note:'Shares æ/ø with Norway (Sweden uses ä/ö).' },
    landscape:'Extremely flat farmland, yellow/red brick houses, wind turbines, tidy clipped hedges.',
    tells:'Orange-stripe + yellow bollard + red-text white signs + red-rim plates + -vej.' },

  { code:'EE', flag:'🇪🇪', name:'Estonia', continent:'Europe', capital:'Tallinn', drive:'right', hemi:'north', domain:'.ee', phone:'+372', currency:'EUR (€)', coverage:'Official Road',
    gens:['3','4'], cars:['white-car','antenna-long'], carNote:'Gen 3 antenna / white car; Gen 4 blue car.',
    bollards:['ee-baton'], bollardNote:'Smooth cylindrical baton post, orange/white rect front, 2 circular dots back.',
    poles:['wood-cross'], poleNote:'Round wood w/ small black cap & slanted support; square concrete like Lithuania.',
    plates:['eu-blue'], plateNote:'EU "EST", format 123 ABC (digits FIRST then letters!).',
    roadLines:['all-white'], roadNote:'All white lines.',
    chevrons:['yellow-black'], stop:'STOP', street:'-tee / -tänav', signNote:'White/blue road signs; distinctive tall square yield/crosswalk poles.',
    scripts:['latin-diacritics'], scriptInfo:{ label:'Estonian (Latin)', chars:'Õ õ · Ä ä · Ö ö · Ü ü', sample:'Tallinn · -tee · -tänav · Põltsamaa', note:'Unique tilde-o (õ) in Baltics; Finnish-like double vowels.' },
    landscape:'Flat pine/birch forests, bogs, Soviet concrete blocks mixed w/ neat wooden cabins.',
    tells:'Baton bollard + unique õ + "-tee" suffix + 123 ABC plate.' },

  { code:'FO', flag:'🇫🇴', name:'Faroe Islands', continent:'Europe', capital:'Tórshavn', drive:'right', hemi:'north', domain:'.fo', phone:'+298', currency:'DKK', coverage:'Official Road',
    gens:['3'], cars:['white-car'], carNote:'White/blue car w/ visible roof rack on select routes.',
    bollards:['is-yellow'], bollardNote:'Small wooden sticks painted YELLOW (sometimes red tip).',
    poles:['wood-cross'], poleNote:'Almost no poles (cables underground); rare village wood poles.',
    plates:['blue-no-stars'], plateNote:'Blue characters & rim, blue band w/ Faroese flag & FO (no EU stars).',
    roadLines:['all-white'], roadNote:'Single-lane passing bays & crisp white lines.',
    chevrons:['black-yellow'], stop:'STOP', street:'-gøta / -vegur', signNote:'Blue directional signs; Faroese language.',
    scripts:['latin-diacritics'], scriptInfo:{ label:'Faroese (Latin)', chars:'Ð ð · Ø ø · Á Í Ó Ú Ý Æ', sample:'Tórshavn · -gøta · -vegur', note:'Uses ð (eth) like Iceland, but ø (like DK/NO) instead of ö.' },
    landscape:'Dramatic emerald treeless sea cliffs, waterfalls, sheep, colorful corrugated houses w/ grass roofs.',
    tells:'Grass-roof houses + treeless emerald cliffs + FO blue-text plate + ð & ø.' },

  { code:'FI', flag:'🇫🇮', name:'Finland', continent:'Europe', capital:'Helsinki', drive:'right', hemi:'north', domain:'.fi', phone:'+358 · 04/050', currency:'EUR (€)', coverage:'Official Road',
    gens:['2','3','4'], cars:['antenna-long','blue-gen4'], carNote:'Very thin rear antenna in Gen 3; Gen 4 blue car.',
    bollards:['fi-cyl'], bollardNote:'Cylindrical B&W post, diagonal black band, white rect front / 2 dots back.',
    poles:['wood-cross'], poleNote:'Wood w/ black cap; lamp fixed AT THE VERY TOP w/ 2 bolts (Sweden hangs lower).',
    plates:['eu-blue'], plateNote:'Slightly shorter EU plate, "FIN", format ABC-123 w/ hyphen.',
    roadLines:['all-white','yellow-center'], roadNote:'Older Gen 2/3 has yellow center (phased out since 2020 -> all white).',
    chevrons:['yellow-black'], stop:'STOP', street:'-tie / -katu', signNote:'Yellow warning signs w/ red border & THIN YELLOW OUTER RIM (vs Sweden). ABC fuel stations!',
    scripts:['latin-diacritics'], scriptInfo:{ label:'Finnish / Swedish', chars:'Ä ä · Ö ö · aa ii uu yy kk tt', sample:'Helsinki · -tie · -katu · Tampere', note:'Stacked double vowels & -tie/-järvi/-mäki endings.' },
    landscape:'Endless flat pine/spruce & lakes, birch trees, red wooden homes, snow poles.',
    tells:'Yellow outer rim on signs + cylindrical bollard + "-tie" + ABC gas + double vowels.' },

  { code:'FR', flag:'🇫🇷', name:'France', continent:'Europe', capital:'Paris', drive:'right', hemi:'north', domain:'.fr', phone:'+33 · 01–05', currency:'EUR (€)', coverage:'Official Road',
    gens:['2','3','4'], cars:['white-car','blue-gen4'], carNote:'Gen 2/3 white car, Gen 4 blue car.',
    bollards:['fr-dome-band'], bollardNote:'Conical rounded dome white post w/ RED or GREY wrap-around band (snow cap in mountains).',
    poles:['fr-ladder-blue'], poleNote:'Short-step concrete ladder poles, diamond curved top, OR wooden w/ SMALL BLUE PLAQUE.',
    plates:['double-blue','eu-blue'], plateNote:'Double blue bands (EU/F left + region/département # right), AB-123-CD. Rare old yellow.',
    roadLines:['dashed-right','all-white'], roadNote:'Signature LONG dashed white outer edge line!',
    chevrons:['white-blue'], stop:'STOP', street:'Rue / Avenue', signNote:'White/blue/green direction arrows; red-bordered town entrance signs. D-roads repeat per department!',
    scripts:['latin-diacritics'], scriptInfo:{ label:'French', chars:'É È Ê Ë · Ç · À Ù · Œ', sample:'Rue · Avenue · Sortie · École', note:'"Rue", "Mairie", "Boulangerie", "Pharmacie".' },
    landscape:'Stone/stucco shuttered villages, plane-tree boulevards. 5 phone zones: 01 Paris, 02 NW, 03 NE, 04 SE, 05 SW.',
    tells:'Conical red/grey-band bollard + long dashed edge + blue pole plaque + double-blue plate.' },

  { code:'DE', flag:'🇩🇪', name:'Germany', continent:'Europe', capital:'Berlin', drive:'right', hemi:'north', domain:'.de', phone:'+49', currency:'EUR (€)', coverage:'Official Road (2023+ G4)',
    gens:['4','trekker'], cars:['blue-gen4'], carNote:'2023+ full-country Gen 4 blue car (older Gen 2 removed). Some blurred houses remain.',
    bollards:['de-black-white'], bollardNote:'Leitpfosten: slant black band, white rect w/ 2 BOLTS front (LU has 3), 2 white dots back.',
    poles:['wood-cross'], poleNote:'Varied; wooden poles often have white vertical sticker. Round concrete = former East.',
    plates:['eu-blue'], plateNote:'EU "D", city/district code (B, M, HH, F, K) + round seal + letters/digits.',
    roadLines:['all-white','all-yellow'], roadNote:'All white lines (yellow only in construction zones).',
    chevrons:['red-white'], stop:'STOP', street:'Straße', signNote:'YELLOW directional signs w/ black text & black border; blue Autobahn signs.',
    scripts:['latin-diacritics'], scriptInfo:{ label:'German', chars:'Ä ä · Ö ö · Ü ü · ß', sample:'Straße · Autobahn · Ausfahrt · München', note:'Capitalized nouns + eszett ß + -straße.' },
    landscape:'Steep red-tiled gabled roofs, half-timbered villages, windmills north, Alps south.',
    tells:'2-bolt German bollard + YELLOW black-border signs + Gen 4 + district plate codes.' },

  { code:'GI', flag:'🇬🇮', name:'Gibraltar', continent:'Europe', capital:'Gibraltar', drive:'right', hemi:'north', domain:'.gi', phone:'+350', currency:'GIP / GBP', coverage:'Official Road',
    gens:['2','3'], cars:['white-car'], carNote:'Small territory covered by Gen 2/3 car.',
    bollards:['none'], bollardNote:'Urban micro-territory; classic UK-style posts.',
    poles:['none'], poleNote:'Mostly underground urban power lines; British-style street lamps.',
    plates:['wf-yr'], plateNote:'White front / yellow rear w/ blue GBZ band, starts with G.',
    roadLines:['all-white','yellow-edge'], roadNote:'UK-style zig-zags & double yellow edges, yet DRIVES RIGHT!',
    chevrons:['black-yellow'], stop:'STOP', street:'Street / Road', signNote:'British-style English signage, right-hand traffic.',
    scripts:['latin'], scriptInfo:{ label:'English', chars:'Latin · British spelling', sample:'Main Street · Europa Point · Gib', note:'British street signs & red postboxes, but RHT!' },
    landscape:'Towering limestone Rock of Gibraltar, Mediterranean sea & dense apartments.',
    tells:'Rock of Gibraltar + RHT w/ UK-style W/Y GBZ plates.' },

  { code:'GR', flag:'🇬🇷', name:'Greece', continent:'Europe', capital:'Athens', drive:'right', hemi:'north', domain:'.gr', phone:'+30', currency:'EUR (€)', coverage:'Official Road',
    gens:['3','4'], cars:['white-car','antenna-long'], carNote:'Gen 3 antenna/white car; Gen 4 updating.',
    bollards:['gr-square-red'], bollardNote:'Wedge w/ near-square red front / white back.',
    poles:['wood-cross'], poleNote:'Tall dark brown wood poles w/ 5 insulators vertically stacked & round-shade lamps.',
    plates:['eu-blue'], plateNote:'EU "GR", ABC-1234 using only Latin-looking Greek letters + round seal.',
    roadLines:['all-white'], roadNote:'All white lines (frequent double white center lines).',
    chevrons:['yellow-black','black-yellow'], stop:'STOP', street:'Οδός (Odos)', signNote:'Blue directional signs (green motorways), Greek + English bilingual.',
    scripts:['greek','latin'], scriptInfo:{ label:'Greek', chars:'Γ Δ Θ Λ Ξ Π Σ Φ Ψ Ω', sample:'Αθήνα · Οδός · Θεσσαλονίκη', note:'Greek alphabet + orthodox roadside shrines (kandylakia).' },
    landscape:'Dry rocky Mediterranean hills, olive trees, flat-roofed stucco & terracotta tiles, yellow taxis.',
    tells:'Greek alphabet + 5-insulator dark wood poles + roadside mini shrines.' },

  { code:'HU', flag:'🇭🇺', name:'Hungary', continent:'Europe', capital:'Budapest', drive:'right', hemi:'north', domain:'.hu', phone:'+36 · 06', currency:'Forint (Ft)', coverage:'Official Road',
    gens:['3','4'], cars:['white-car','antenna-long'], carNote:'Gen 3 heavily winter/autumn; Gen 4 green/summer.',
    bollards:['hu-hr-bg-red'], bollardNote:'Black band w/ red front / white back (more white above black than MK).',
    poles:['hu-holes'], poleNote:'Concrete poles w/ NARROW holes running ALL THE WAY DOWN to ground!',
    plates:['eu-blue'], plateNote:'EU "H". Since 2022 AA AB-123 w/ crest; older ABC-123 still common. Yellow = taxis.',
    roadLines:['all-white'], roadNote:'All white lines.',
    chevrons:['white-red'], stop:'STOP', street:'Utca / Út', signNote:'Green/blue road signs; Budapest street signs show Roman numeral district (VII).',
    scripts:['latin-diacritics'], scriptInfo:{ label:'Hungarian', chars:'Ő ő · Ű ű · Á É Í Ó Ú', sample:'Utca · Győr · Székesfehérvár', note:'Unique DOUBLE acute accents (ő and ű) — dead giveaway.' },
    landscape:'Very flat Great Plain south/east, rolling Danube Bend/Bükk north. Winter Gen 3 grey vibe.',
    tells:'"Utca" + ő/ű double accents + thin holes to ground + Budapest Roman numerals.' },

  { code:'IS', flag:'🇮🇸', name:'Iceland', continent:'Europe', capital:'Reykjavik', drive:'right', hemi:'north', domain:'.is', phone:'+354', currency:'ISK (kr)', coverage:'Official Road',
    gens:['3','4'], cars:['pickup','white-car'], carNote:'Gen 4 pickup truck (white in July, red in August)!',
    bollards:['is-yellow'], bollardNote:'Unmistakable bright YELLOW molded post w/ white reflector.',
    poles:['wood-cross'], poleNote:'Sparse H-shaped wooden frames across open land.',
    plates:['is-blue'], plateNote:'Blue characters, flag + IS left, neon YELLOW inspection sticker center!',
    roadLines:['all-white'], roadNote:'All white (single-lane bridges common).',
    chevrons:['black-yellow'], stop:'STOP', street:'-gata / -vegur', signNote:'Yellow directional signs; Ring Road #1 circles island (2/3-digit increase clockwise from south).',
    scripts:['latin-diacritics'], scriptInfo:{ label:'Icelandic', chars:'Ð ð · Þ þ · Æ æ · Ö ö', sample:'Reykjavík · -vegur · -gata · Þór', note:'Eth (ð) & thorn (þ) + ö (Faroe uses ø instead).' },
    landscape:'Volcanic black lava, moss fields, waterfalls, glaciers, corrugated colorful roofs, no tall forests.',
    tells:'YELLOW bollards + blue-text IS plate + Ð/Þ/Æ + volcanic treeless landscape.' },

  { code:'IE', flag:'🇮🇪', name:'Ireland', continent:'Europe', capital:'Dublin', drive:'left', hemi:'north', domain:'.ie', phone:'+353 · Mob 08', currency:'EUR (€)', coverage:'Official Road',
    gens:['2','3','4'], cars:['white-car','blue-gen4'], carNote:'Gen 2/3 white, Gen 4 blue car.',
    bollards:['ie-green'], bollardNote:'Chunky green/white post (rare, helps vs UK).',
    poles:['wood-cross'], poleNote:'Wood w/ metal climbing steps & yellow warning sticker (diff design from UK).',
    plates:['eu-blue'], plateNote:'White FRONT & REAR, EU "IRL", format 231-D-1234 w/ Irish county name on top.',
    roadLines:['yellow-edge','all-white'], roadNote:'Signature DASHED yellow outer edge lines!',
    chevrons:['white-black','black-yellow'], stop:'STOP', street:'Street / Sráid', signNote:'YELLOW DIAMOND warning signs (ONLY country in Europe!), green/white signs, metric km/h.',
    scripts:['latin-diacritics'], scriptInfo:{ label:'English / Irish Gaelic', chars:'Á É Í Ó Ú · bh fh mh', sample:'Sráid · Baile Átha Cliath · Go mall', note:'Italic Irish Gaelic printed above English on directional signs.' },
    landscape:'Lush emerald pastures, stone walls, boxy white rural houses w/ centered doors.',
    tells:'LHT + dashed YELLOW edges + yellow DIAMOND warning signs + white/white IRL plates.' },

  { code:'IM', flag:'🇮🇲', name:'Isle of Man', continent:'Europe', capital:'Douglas', drive:'left', hemi:'north', domain:'.im', phone:'+44', currency:'IMP / GBP', coverage:'Official Road',
    gens:['2','3'], cars:['white-car'], carNote:'Gen 2/3 car.',
    bollards:['uk-bw-red'], bollardNote:'UK-style rounded B&W bollard w/ red front.',
    poles:['wood-cross'], poleNote:'UK-style wooden telegraph poles in rural areas.',
    plates:['red-strip','wf-yr'], plateNote:'White front / yellow rear, "MN" in number, often RED left strip w/ triskelion & GBM!',
    roadLines:['all-white','yellow-edge'], roadNote:'UK-style road markings & studs.',
    chevrons:['white-black'], stop:'STOP', street:'Road / Street', signNote:'UK-style signage & mph.',
    scripts:['latin'], scriptInfo:{ label:'English / Manx', chars:'Latin · "MN" plates', sample:'Douglas · Ramsey · Peel', note:'Look for Manx triskelion (3 legs) flag & red GBM plate band.' },
    landscape:'Rolling green coastal hills, stone cottages, narrow hedged lanes in Irish Sea.',
    tells:'LHT + RED left-strip GBM plate w/ W/Y + triskelion 3-legs flag.' },

  { code:'IT', flag:'🇮🇹', name:'Italy', continent:'Europe', capital:'Rome', drive:'right', hemi:'north', domain:'.it', phone:'+39', currency:'EUR (€)', coverage:'Official Road',
    gens:['2','3','4'], cars:['white-car','blue-gen4'], carNote:'Gen 2/3 white, Gen 4 blue car.',
    bollards:['it-al-taper'], bollardNote:'Tapered white w/ black apex cap & tall vertical red front / white back (shared w/ AL).',
    poles:['wood-cross'], poleNote:'Round concrete w/ concrete trident (unusual in Med!); wood w/ small white sticker.',
    plates:['double-blue'], plateNote:'Double blue bands (EU/I left, yellow-circle year right) + SHORT front plate!',
    roadLines:['all-white'], roadNote:'All white lines.',
    chevrons:['black-white','white-black'], stop:'STOP', street:'Via / Corso', signNote:'Blue interurban signs, green Autostrade, black-and-white zebra crosswalk stripes.',
    scripts:['latin'], scriptInfo:{ label:'Italian', chars:'À È É Ì Ò Ù', sample:'Via · Piazza · Uscita · Senso Unico', note:'Vowel-heavy words; "Via", "Uscita", "Autostrada".' },
    landscape:'Cypress trees, terracotta tiles, shuttered ochre/peach walls, narrow stone alleys, rolling vineyards.',
    tells:'Short double-blue front plate + tapered black-top bollard + blue signs + "Via".' },

  { code:'JE', flag:'🇯🇪', name:'Jersey', continent:'Europe', capital:'St Helier', drive:'left', hemi:'north', domain:'.je', phone:'+44', currency:'JEP / GBP', coverage:'Official Road',
    gens:['2','3'], cars:['white-car'], carNote:'Gen 2/3 coverage.',
    bollards:['uk-bw-red'], bollardNote:'UK-style posts.',
    poles:['wood-cross'], poleNote:'Wooden rural utility poles & granite-wall lamp brackets.',
    plates:['wf-yr'], plateNote:'White front / yellow rear, "J" + digits only (no spaces), GBJ red shield. Hire cars = silver H.',
    roadLines:['all-white','yellow-edge'], roadNote:'Narrow lanes w/ white/yellow paint ("FILTER IN TURN"!).',
    chevrons:['white-black'], stop:'STOP', street:'Rue / Road', signNote:'Mix of English & French street names ("Rue") in Channel Islands.',
    scripts:['latin'], scriptInfo:{ label:'English / French', chars:'Latin · "Rue" + mph', sample:'St Helier · La Rue · Filter in Turn', note:'French street names w/ British LHT & yellow rear plates!' },
    landscape:'Granite walls, narrow green hedged lanes, sandy bays between UK & France.',
    tells:'LHT + French "Rue" names + "J" digits GBJ W/Y plates + yellow hire-car H.' },

  { code:'XK', flag:'🇽🇰', name:'Kosovo', continent:'Europe', capital:'Pristina', drive:'right', hemi:'north', domain:'.xk', phone:'+383', currency:'EUR (€)', coverage:'NEW · Road (Jul 2026)',
    gens:['4'], cars:['blue-gen4','white-car'], carNote:'Added Jul 2026 — crisp Gen 4 road coverage.',
    bollards:['hu-hr-bg-red'], bollardNote:'European-style white/red delineators.',
    poles:['wood-cross'], poleNote:'Light round concrete poles w/ crossbar.',
    plates:['blue-no-stars'], plateNote:'Blue band w/ GOLD "RKS" (no stars), 2-digit district + emblem + 3 digits - 2 letters.',
    roadLines:['all-white'], roadNote:'All white European markings.',
    chevrons:['white-red'], stop:'STOP', street:'Rruga / Ulica', signNote:'Bilingual Albanian + Serbian signage (Albanian first).',
    scripts:['latin-diacritics','cyrillic'], scriptInfo:{ label:'Albanian / Serbian', chars:'Ë ë · Ç ç · RKS', sample:'Prishtinë · Rruga · Приштина', note:'Bilingual AL/SR + gold RKS plates (no stars).' },
    landscape:'Mountainous Balkan basin surrounded by high peaks, red brick/concrete towns, mosques.',
    tells:'Blue plate w/ GOLD "RKS" + Jul 2026 Gen 4 + AL/SR bilingual signs.' },

  { code:'LV', flag:'🇱🇻', name:'Latvia', continent:'Europe', capital:'Riga', drive:'right', hemi:'north', domain:'.lv', phone:'+371', currency:'EUR (€)', coverage:'Official Road',
    gens:['3','4'], cars:['antenna-long','blue-gen4'], carNote:'Gen 3 antenna, Gen 4 blue car.',
    bollards:['lv-thin'], bollardNote:'Thin slightly curved white post, angled black band, white/orange rect, often numbered below!',
    poles:['wood-cross'], poleNote:'Wooden poles w/ alternating hooks (left, right, left) or wooden A-frames.',
    plates:['eu-blue'], plateNote:'EU "LV", 2 letters - hyphen - up to 4 digits, rounded corners.',
    roadLines:['all-white'], roadNote:'All white lines; frequent packed gravel rural roads.',
    chevrons:['yellow-black','white-red'], stop:'STOP', street:'-iela', signNote:'Blue directional signs; white wooden bus stops.',
    scripts:['latin-diacritics'], scriptInfo:{ label:'Latvian (Latin)', chars:'Ā ā · Ē ē · Ī ī · Ū ū · Ģ Ķ Ļ Ņ', sample:'Rīga · -iela · Jūrmala · Liepāja', note:'Long flat macron bars (ā ē ī ū) + comma-below letters.' },
    landscape:'Flat pine & birch forest, wide gravel roads, coastal dunes, Riga Art Nouveau.',
    tells:'Thin curved numbered bollard + macrons (ā ē ī ū) + "-iela" + alternating hook poles.' },

  { code:'LI', flag:'🇱🇮', name:'Liechtenstein', continent:'Europe', capital:'Vaduz', drive:'right', hemi:'north', domain:'.li', phone:'+423', currency:'CHF', coverage:'NEW · Road (Oct 2024)',
    gens:['4'], cars:['blue-gen4','white-car'], carNote:'Added Oct 2024 — Gen 4 official road coverage!',
    bollards:['de-black-white'], bollardNote:'Cylindrical B&W w/ white/grey reflector (like Switzerland).',
    poles:['wood-cross'], poleNote:'Wood/metal Alpine poles similar to Switzerland.',
    plates:['black-2grp'], plateNote:'Unmistakable BLACK plate w/ WHITE text, "FL" + crowned blue/red shield + up to 5 digits!',
    roadLines:['all-white'], roadNote:'Crisp Swiss-style all white markings.',
    chevrons:['white-black'], stop:'STOP', street:'Strasse', signNote:'Swiss-style signage, German language (no ß).',
    scripts:['latin-diacritics'], scriptInfo:{ label:'German (no ß)', chars:'Ä ä · Ö ö · Ü ü · FL', sample:'Vaduz · Schaan · Strasse', note:'Swiss-German spelling (ss instead of ß) + FL plates.' },
    landscape:'Tiny dramatic Rhine valley squeezed between steep Alps (between CH & AT).',
    tells:'BLACK "FL" plates in the Alps + Swiss-style signs + Oct 2024 Gen 4.' },

  { code:'LT', flag:'🇱🇹', name:'Lithuania', continent:'Europe', capital:'Vilnius', drive:'right', hemi:'north', domain:'.lt', phone:'+370', currency:'EUR (€)', coverage:'Official Road',
    gens:['3','4'], cars:['antenna-long','blue-gen4'], carNote:'Gen 3 antenna, Gen 4 blue car.',
    bollards:['lt-orange'], bollardNote:'Wedge-shaped w/ bright ORANGE rect front / white rect back.',
    poles:['wood-cross'], poleNote:'Square concrete w/ slanted support & short insulator bars.',
    plates:['eu-blue'], plateNote:'EU "LT", 3 letters + 3 digits (Vytis emblem next to band since Oct 2023).',
    roadLines:['all-white','yellow-edge'], roadNote:'All white (occasional yellow outer lines).',
    chevrons:['white-red','yellow-black'], stop:'STOP', street:'-gatvė / g.', signNote:'Blue road signs; red/yellow striped railway crossing barriers.',
    scripts:['latin-diacritics'], scriptInfo:{ label:'Lithuanian (Latin)', chars:'Ą ą · Ę ę · Ė ė · Į į · Ų ų · Ū', sample:'Vilnius · -gatvė · Kaunas · Klaipėda', note:'Ogonek tails (ą ę į ų) + dotted ė — instant LT in Baltics.' },
    landscape:'Gentle rolling farmland, birch/pine, wooden rural homes, white stork nests on poles.',
    tells:'Orange-rect wedge bollard + ogoneks (ą ę į ų ė) + "-gatvė".' },

  { code:'LU', flag:'🇱🇺', name:'Luxembourg', continent:'Europe', capital:'Luxembourg', drive:'right', hemi:'north', domain:'.lu', phone:'+352', currency:'EUR (€)', coverage:'Official Road',
    gens:['2','3','4'], cars:['white-car','blue-gen4'], carNote:'Gen 2/3 white, Gen 4 blue car.',
    bollards:['lu-three-bolts'], bollardNote:'German-style wedge w/ 3 BOLTS (DE has 2!) on grey reflector + lower indent.',
    poles:['wood-cross'], poleNote:'Upside-down trident / wide T-top hanging insulators.',
    plates:['yellow-both'], plateNote:'ALL YELLOW front & rear EU "L" (short 2 letters + 4 digits, NO dashes vs NL!).',
    roadLines:['all-white'], roadNote:'All white lines.',
    chevrons:['yellow-blue','white-blue'], stop:'STOP', street:'Rue / -strooss', signNote:'Trilingual FR / DE / Luxembourgish; yellow-on-blue chevrons!',
    scripts:['latin-diacritics'], scriptInfo:{ label:'FR / DE / Luxembourgish', chars:'Ë ë · É È · Ä Ö Ü', sample:'Rue · -strooss · Lëtzebuerg', note:'Heavy "ë" + French/German mix.' },
    landscape:'Rolling green forested valleys & cliffs (hilly unlike flat Netherlands).',
    tells:'YELLOW "L" plates (no dashes) + hilly + 3-bolt bollard + yellow-blue chevrons.' },

  { code:'MT', flag:'🇲🇹', name:'Malta', continent:'Europe', capital:'Valletta', drive:'left', hemi:'north', domain:'.mt', phone:'+356', currency:'EUR (€)', coverage:'Official Road',
    gens:['3'], cars:['white-car'], carNote:'Gen 3 coverage.',
    bollards:['none'], bollardNote:'Rare urban delineators.',
    poles:['none'], poleNote:'Tan-colored metal streetlamps & facade-mounted cables (no wood telegraph poles).',
    plates:['eu-blue'], plateNote:'EU "M", 3 letters + 3 digits in FE-Schrift w/ silver hologram.',
    roadLines:['all-white'], roadNote:'All white lines.',
    chevrons:['black-yellow'], stop:'STOP', street:'Triq', signNote:'British-derived LHT signage, English + Maltese.',
    scripts:['latin-diacritics'], scriptInfo:{ label:'Maltese / English', chars:'Ċ ċ · Ġ ġ · Ħ ħ · Ż ż', sample:'Triq · Valletta · Sliema', note:'Arabic-rooted language in Latin w/ barred ħ & dotted ċ ġ ż.' },
    landscape:'Honey-yellow limestone blocks, colorful projecting wooden balconies (gallariji), tan lamp posts, dry stone walls.',
    tells:'LHT + honey limestone walls + "Triq" + barred ħ.' },

  { code:'MC', flag:'🇲🇨', name:'Monaco', continent:'Europe', capital:'Monaco', drive:'right', hemi:'north', domain:'.mc', phone:'+377', currency:'EUR (€)', coverage:'Official Road',
    gens:['2','3'], cars:['white-car'], carNote:'Small dense city-state coverage.',
    bollards:['fr-dome-band'], bollardNote:'French-style posts rare in dense city.',
    poles:['none'], poleNote:'All underground urban wiring; ornate dark-green/grey city lampposts.',
    plates:['ch-small'], plateNote:'Tiny short white plate, blue text, red/white lozenge crest left (only 4 chars!).',
    roadLines:['all-white'], roadNote:'French-style crisp white urban markings.',
    chevrons:['white-blue'], stop:'STOP', street:'Rue / Bd.', signNote:'Red/white street signs & curbs matching flag.',
    scripts:['latin-diacritics'], scriptInfo:{ label:'French / Monégasque', chars:'É È Ê · Ç', sample:'Monte-Carlo · Boulevard · Principauté', note:'Super luxury yachts, tunnels, red-white curbs.' },
    landscape:'Steep hillside skyscrapers hugging turquoise harbor, F1 track corners, palm promenades.',
    tells:'Tiny blue-text MC plates + harbor cliff skyscrapers + F1 curbs.' },

  { code:'ME', flag:'🇲🇪', name:'Montenegro', continent:'Europe', capital:'Podgorica', drive:'right', hemi:'north', domain:'.me', phone:'+382', currency:'EUR (€)', coverage:'Official Road',
    gens:['3'], cars:['sky-rifts','antenna-long'], carNote:'Gen 3 SKY RIFTS + antenna (like Albania/Senegal).',
    bollards:['si-me-black-red'], bollardNote:'Black sloped cap w/ bright red front / white back (like Slovenia).',
    poles:['wood-cross'], poleNote:'Plain concrete/wood w/ lamp (no Albania triangle top).',
    plates:['blue-no-stars'], plateNote:'Blue band w/ MNE (no stars), city code + red round gold-eagle disc!',
    roadLines:['all-white','yellow-edge'], roadNote:'All white (occasional yellow outer lines).',
    chevrons:['black-white','white-red'], stop:'STOP', street:'Ulica', signNote:'Bilingual Latin + Cyrillic; red-on-yellow/black-on-white chevrons.',
    scripts:['latin-diacritics','cyrillic'], scriptInfo:{ label:'Montenegrin (Lat./Cyr.)', chars:'Č Ć Đ Š Ž · Љ Њ Ћ Ђ', sample:'Podgorica · Crna Gora · Црна Гора', note:'Uses both scripts + sky rifts.' },
    landscape:'Dramatic rugged grey limestone peaks, Kotor fjord bay, haystacks on green meadows.',
    tells:'Sky rifts + red gold-eagle MNE plate + rugged Balkan limestone peaks.' },

  { code:'NL', flag:'🇳🇱', name:'Netherlands', continent:'Europe', capital:'Amsterdam', drive:'right', hemi:'north', domain:'.nl', phone:'+31', currency:'EUR (€)', coverage:'Official Road',
    gens:['2','3','4'], cars:['white-car','blue-gen4'], carNote:'Gen 2/3 white, Gen 4 blue car.',
    bollards:['nl-red-rect'], bollardNote:'Simple flat white post w/ RED vertical rectangle front, white back (NOT France!).',
    poles:['wood-cross'], poleNote:'Virtually NO street-level utility poles (cables underground)!',
    plates:['yellow-both'], plateNote:'ALL YELLOW front & rear EU "NL", 3 groups w/ hyphens (1-ABC-23).',
    roadLines:['all-white'], roadNote:'All white w/ dotted side lines on country roads + RED asphalt bike lanes!',
    chevrons:['white-black'], stop:'STOP', street:'-straat / -laan', signNote:'Blue directional signs; sleek thin black-and-white chevrons.',
    scripts:['latin'], scriptInfo:{ label:'Dutch', chars:'ij · aa ee oo uu', sample:'-straat · -laan · Uitrit · Fietsers', note:'"ij" digraph, "Fiets" (bike), "Uitrit" (exit).' },
    landscape:'Pancake flat, drainage canals, red brick gable homes w/ tall windows, endless bike lanes.',
    tells:'YELLOW hyphenated NL plates + pancake flat + red bike lanes + NO poles.' },

  { code:'MK', flag:'🇲🇰', name:'North Macedonia', continent:'Europe', capital:'Skopje', drive:'right', hemi:'north', domain:'.mk', phone:'+389', currency:'Denar (MKD)', coverage:'Official Road',
    gens:['3'], cars:['antenna-long'], carNote:'Gen 3 antenna/no visible car.',
    bollards:['hu-hr-bg-red'], bollardNote:'Thin rounded or wedge w/ red front / white back (less white above black than HU).',
    poles:['wood-cross'], poleNote:'Concrete ladder, low crossbar, small round Greece-like lamps.',
    plates:['blue-no-stars'], plateNote:'Blue band NMK (pre-2019 MK, no stars), red square badge repeating city code in Cyrillic.',
    roadLines:['all-white','yellow-edge'], roadNote:'All white (some yellow outer lines).',
    chevrons:['white-red','black-yellow'], stop:'STOP', street:'Ул. / Ul.', signNote:'Yellow & blue directional signs; Cyrillic + Latin.',
    scripts:['cyrillic','latin'], scriptInfo:{ label:'Macedonian (Cyrillic)', chars:'Ѓ ѓ · Ќ ќ · Ѕ ѕ · Џ џ · Ј ј', sample:'Скопје · ул. · Охрид', note:'Unique ѓ and ќ letters + red box on NMK plates.' },
    landscape:'Sunny dry hills, terracotta roofs, Lake Ohrid, minarets + Orthodox churches.',
    tells:'Cyrillic ѓ/ќ + red badge on NMK plates + dry sunny Balkan valleys.' },

  { code:'NO', flag:'🇳🇴', name:'Norway', continent:'Europe', capital:'Oslo', drive:'right', hemi:'north', domain:'.no', phone:'+47', currency:'NOK (kr)', coverage:'Official Road',
    gens:['2','3','4'], cars:['blue-gen4'], carNote:'Gen 4 blue car; Gen 2/3 minimal.',
    bollards:['no-parallelogram'], bollardNote:'Thin curved rectangular post w/ black parallelogram & white reflector + orange snow poles.',
    poles:['wood-cross'], poleNote:'Wood w/ black metal cap (Nordic); often 2–3 poles together carrying transformer.',
    plates:['blue-no-stars','no-green'], plateNote:'Blue band w/ Norwegian flag & "N" (NO EU stars!). GREEN plate = 2-seat vans!',
    roadLines:['yellow-center'], roadNote:'YELLOW center line + LONG dashed white outer lines!',
    chevrons:['yellow-black'], stop:'STOP', street:'-vegen / -gata', signNote:'Yellow direction signs (no red outer rim); road numbers increase south → north!',
    scripts:['latin-diacritics'], scriptInfo:{ label:'Norwegian', chars:'Æ æ · Ø ø · Å å', sample:'Oslo · -vegen · -gata · Sentrum', note:'æ/ø shared w/ Denmark (Sweden uses ä/ö); Sami far north.' },
    landscape:'Dramatic steep fjords, mountains, snow tunnels, bright red/yellow/white wooden houses.',
    tells:'YELLOW center + LONG dashed edges + GREEN van plates + æ/ø + fjords.' },

  { code:'PL', flag:'🇵🇱', name:'Poland', continent:'Europe', capital:'Warsaw', drive:'right', hemi:'north', domain:'.pl', phone:'+48', currency:'Złoty (zł)', coverage:'Official Road',
    gens:['3','4'], cars:['white-car','blue-gen4'], carNote:'Gen 3 white, Gen 4 blue car.',
    bollards:['pl-red-wrap'], bollardNote:'White post w/ RED diagonal stripe wrapping ALL AROUND (red front / white back).',
    poles:['pl-holes'], poleNote:'Thin concrete poles w/ see-through holes that STOP ABOVE the ground!',
    plates:['eu-blue'], plateNote:'EU "PL", 2–3 letter county prefix + space + serial. Light green = EVs.',
    roadLines:['all-white'], roadNote:'All white lines (frequent double white center).',
    chevrons:['white-red','red-white'], stop:'STOP', street:'Ulica / ul.', signNote:'Green main road signs, blue motorways; distinctive rounded pedestrian signs.',
    scripts:['latin-diacritics'], scriptInfo:{ label:'Polish', chars:'Ł ł · Ą ą · Ę ę · Ś Ć Ź Ż Ń Ó', sample:'Ulica · Łódź · Gdańsk · Sklep', note:'Slashed Ł/ł + sz/cz/rz clusters = instant Poland!' },
    landscape:'Flat green/yellow farmland, roadside wayside shrines, red-roof stucco homes, birch/pine.',
    tells:'Red wrap bollard + holes stopping ABOVE ground + slashed Ł/ł.' },

  { code:'PT', flag:'🇵🇹', name:'Portugal', continent:'Europe', capital:'Lisbon', drive:'right', hemi:'north', domain:'.pt', phone:'+351', currency:'EUR (€)', coverage:'Official Road',
    gens:['2','3','4'], cars:['white-car','blue-gen4'], carNote:'Gen 2/3 white, Gen 4 blue car.',
    bollards:['pt-thin-top'], bollardNote:'Wedge w/ thin white top above black band, dark orange/white reflector (Madeira: stone!).',
    poles:['fr-ladder-blue'], poleNote:'Concrete ladder poles w/ VERY TALL steps (1 small hole/step — FR/ES steps are short!).',
    plates:['pt-yellow-right'], plateNote:'Pre-2020: blue left EU/P + YELLOW RIGHT strip (year/month). 2020+: AB·12·CD no yellow.',
    roadLines:['all-white','yellow-edge'], roadNote:'All white (some yellow edges).',
    chevrons:['white-blue','black-yellow'], stop:'STOP', street:'Rua / Av.', signNote:'White/blue directional signs; distinctive blue-white "azulejo" tiles on buildings.',
    scripts:['latin-diacritics'], scriptInfo:{ label:'Portuguese', chars:'Ã ã · Õ õ · Ç ç · Á Â É Ê Ó', sample:'Rua · São · Praça · Saída', note:'Tilde vowels (ã õ) + ç in Europe = Portugal!' },
    landscape:'Cork oaks, dry southern hills, cobblestone sidewalks, terracotta roofs, azulejo ceramic facades.',
    tells:'YELLOW right plate band + tall-step ladder poles + ã/õ/ç + "Rua".' },

  { code:'RO', flag:'🇷🇴', name:'Romania', continent:'Europe', capital:'Bucharest', drive:'right', hemi:'north', domain:'.ro', phone:'+40 · Mob 07', currency:'Leu (RON)', coverage:'Official Road',
    gens:['2','3','4'], cars:['antenna-long'], carNote:'Gen 3 long antenna (sometimes w/ tape — Eastern EU meta).',
    bollards:['ro-km-post'], bollardNote:'Concrete KM milestones: RED=DN National, BLUE=DJ County, YELLOW=DC Local.',
    poles:['ro-holes-yellow'], poleNote:'Wide/tall holes going RIGHT DOWN to ground + YELLOW voltage sticker + white base!',
    plates:['eu-blue'], plateNote:'EU "RO", 2-letter county code (B=Bucharest, CJ=Cluj, CT=Constanța, BV=Brașov).',
    roadLines:['all-white','all-yellow'], roadNote:'All white (yellow in snowy mountain curves).',
    chevrons:['red-white','white-red'], stop:'STOP', street:'Strada / Str.', signNote:'Blue road signs; 1st city big, 2nd city closer! Bucharest sectors on street signs.',
    scripts:['latin-diacritics'], scriptInfo:{ label:'Romanian', chars:'Ă ă · Â â · Î î · Ș ș · Ț ț', sample:'Strada · București · România · Piața', note:'Comma-below ș/ț + breve ă (vs Hungary ő/ű).' },
    landscape:'Carpathian peaks, big hay piles, Dacia cars, ornate metal village gates, white-base trees.',
    tells:'Wide-hole poles + YELLOW sticker + colored DN/DJ/DC KM stones + ș/ț/ă.' },

  { code:'RU', flag:'🇷🇺', name:'Russia', continent:'Europe', capital:'Moscow', drive:'right', hemi:'north', domain:'.ru', phone:'+7', currency:'Ruble (₽)', coverage:'Official Road',
    gens:['3'], cars:['black-car','antenna-long'], carNote:'BLACK car w/ long antenna (rare white car: Chelyabinsk, Primorsky, Amur).',
    bollards:['ru-black-red'], bollardNote:'White w/ black cap & narrow red vertical reflector (or German-style / thin stick).',
    poles:['wood-cross'], poleNote:'Square Soviet concrete or wood lifted on concrete stub; white painted bottom.',
    plates:['ru-box'], plateNote:'NO left blue band! Separate RIGHT box w/ 2–3 digit region code + RUS flag.',
    roadLines:['all-white','yellow-center','yellow-edge'], roadNote:'Mostly all white; worn asphalt & black/white curbs.',
    chevrons:['white-red'], stop:'STOP', street:'Улица / ул.', signNote:'BLUE settlement entrance signs (Ukraine = white!), lime-green crosswalk borders!',
    scripts:['cyrillic'], scriptInfo:{ label:'Russian (Cyrillic)', chars:'Ы ы · Ё ё · Э э · Ъ ъ', sample:'Улица · Москва · Санкт-Петербург', note:'Uses Ы/Ё/Э/Ъ; lacks Ukrainian І, Ї, Є, Ґ.' },
    landscape:'Flat taiga/birch/pine, Siberian larch (yellow in autumn), log cabins w/ ornate window frames, Hokkaido butterbur on Sakhalin!',
    tells:'BLACK car + long antenna + NO left plate strip (right box) + BLUE town signs + lime crosswalks.' },

  { code:'SM', flag:'🇸🇲', name:'San Marino', continent:'Europe', capital:'San Marino', drive:'right', hemi:'north', domain:'.sm', phone:'+378', currency:'EUR (€)', coverage:'Official Road',
    gens:['2','3','4'], cars:['white-car'], carNote:'Italy-like coverage.',
    bollards:['it-al-taper'], bollardNote:'Italian-style bollards.',
    poles:['wood-cross'], poleNote:'Round concrete poles like Italy.',
    plates:['ch-small'], plateNote:'White w/ blue characters & rim + San Marino crest left (NO EU blue bands!).',
    roadLines:['all-white'], roadNote:'All white Italian-style markings.',
    chevrons:['black-white'], stop:'STOP', street:'Via / Strada', signNote:'Blue/white Italian-style signage w/ SM markings.',
    scripts:['latin'], scriptInfo:{ label:'Italian', chars:'Latin · "RSM" / blue text', sample:'Repubblica di San Marino · Via', note:'Blue-text plates without side bands separate SM from Italy.' },
    landscape:'Steep limestone hilltop republic surrounded by Emilia-Romagna, Italy.',
    tells:'Blue-text white plate (no EU bands) + steep castle cliff views.' },

  { code:'RS', flag:'🇷🇸', name:'Serbia', continent:'Europe', capital:'Belgrade', drive:'right', hemi:'north', domain:'.rs', phone:'+381', currency:'Dinar (RSD)', coverage:'Official Road',
    gens:['3','4'], cars:['antenna-long'], carNote:'Gen 3 antenna / Gen 4 updating.',
    bollards:['rs-offcenter'], bollardNote:'Flat bollard w/ RED rectangle shifted OFF-CENTER (instant Serbia!).',
    poles:['wood-cross'], poleNote:'Mixed concrete/wood/steel lattice; occasional upside-down triangle top.',
    plates:['blue-no-stars'], plateNote:'Blue band "SRB" (no stars), city code + red Serbian cross shield.',
    roadLines:['all-white'], roadNote:'All white lines.',
    chevrons:['white-red','black-yellow'], stop:'STOP', street:'Ulica / Улица', signNote:'Yellow & blue direction signs; bilingual Cyrillic + Latin.',
    scripts:['cyrillic','latin-diacritics'], scriptInfo:{ label:'Serbian (Cyr./Lat.)', chars:'Љ Њ Ћ Ђ Џ Ј · Č Ć Đ Š Ž', sample:'Београд · Улица · Novi Sad', note:'Both scripts used; lacks Bulgarian ъ.' },
    landscape:'Flat Vojvodina farmland north, forested hills south.',
    tells:'OFF-CENTER red bollard + SRB blue plate (no stars) + Cyrillic/Latin mix.' },

  { code:'SK', flag:'🇸🇰', name:'Slovakia', continent:'Europe', capital:'Bratislava', drive:'right', hemi:'north', domain:'.sk', phone:'+421', currency:'EUR (€)', coverage:'Official Road',
    gens:['3','4'], cars:['blue-gen4','white-car'], carNote:'Gen 3 white, Gen 4 blue car.',
    bollards:['cz-sk-orange'], bollardNote:'Double fluorescent ORANGE stripes front / white back (shared w/ CZ).',
    poles:['pl-holes'], poleNote:'Paired round concrete poles; wood on white concrete stubs common.',
    plates:['eu-blue'], plateNote:'EU "SK", district code + crest (2023+ random letters).',
    roadLines:['all-white'], roadNote:'All white lines.',
    chevrons:['white-red','red-white'], stop:'STOP', street:'Ulica', signNote:'Red/blue-bordered white street signs; blue highway signs.',
    scripts:['latin-diacritics'], scriptInfo:{ label:'Slovak', chars:'Ô ô · Ĺ ĺ · Ľ ľ · Ŕ ŕ · Ä ä', sample:'Ulica · Košice · Žilina · Prešov', note:'Circumflex ô and soft ľ/ĺ separate Slovakia from Czechia.' },
    landscape:'High Tatras mountains, rolling forested valleys, pastel stucco villages.',
    tells:'Double ORANGE bollard + ô/ľ/ĺ + Tatras mountains.' },

  { code:'SI', flag:'🇸🇮', name:'Slovenia', continent:'Europe', capital:'Ljubljana', drive:'right', hemi:'north', domain:'.si', phone:'+386', currency:'EUR (€)', coverage:'Official Road',
    gens:['3','4'], cars:['antenna-long','blue-gen4'], carNote:'Gen 3 antenna, Gen 4 blue car.',
    bollards:['si-me-black-red'], bollardNote:'Sloped black cap w/ BRIGHT RED front / white back (vs Austria’s dark red!).',
    poles:['wood-cross'], poleNote:'Varied wood/concrete/metal.',
    plates:['si-green'], plateNote:'Unmistakable thin GREEN border around EU "SLO" plate + town crest!',
    roadLines:['all-white'], roadNote:'All white lines.',
    chevrons:['white-red','black-yellow'], stop:'STOP', street:'Cesta / Ulica', signNote:'YELLOW town entrance signs; green motorways.',
    scripts:['latin-diacritics'], scriptInfo:{ label:'Slovenian', chars:'Č č · Š š · Ž ž', sample:'Cesta · Ulica · Ljubljana · Maribor', note:'No ć or đ (unlike HR/RS); "Cesta" & -sko endings.' },
    landscape:'Lush Julian Alps, wooden double hayracks (kozolec), crisp Austrian-meets-Balkan villages.',
    tells:'GREEN-bordered SLO plate + bright-red black-cap bollard + kozolec hayracks.' },

  { code:'ES', flag:'🇪🇸', name:'Spain', continent:'Europe', capital:'Madrid', drive:'right', hemi:'north', domain:'.es', phone:'+34', currency:'EUR (€)', coverage:'Official Road',
    gens:['2','3','4'], cars:['white-car','blue-gen4'], carNote:'Gen 2/3 white, Gen 4 blue car.',
    bollards:['es-orange-dots'], bollardNote:'Hollow wedge w/ yellow-ORANGE reflector front & 2 WHITE DOTS back!',
    poles:['fr-ladder-blue'], poleNote:'Short-step concrete ladder poles w/ curved French top; steel lattice common.',
    plates:['eu-blue'], plateNote:'EU "E", 4 digits + 3 consonants (1234 BCD), NO regional code.',
    roadLines:['all-white','yellow-edge'], roadNote:'All white (some yellow outer lines).',
    chevrons:['white-blue','yellow-black'], stop:'STOP', street:'Calle / Av.', signNote:'White-on-BLUE chevrons VERY common; blue autovía signs.',
    scripts:['latin-diacritics'], scriptInfo:{ label:'Spanish', chars:'Ñ ñ · Á É Í Ó Ú · ¿ ¡', sample:'Calle · Plaza · Salida · España', note:'Catalan NE ("Carrer"), Basque N, Galician NW.' },
    landscape:'Wide dry ochre plateaus (Meseta), olive groves, whitewashed Andalusian towns, terracotta tiles.',
    tells:'Orange + 2-dot hollow bollard + white-on-blue chevrons + ñ + ochre plateaus.' },

  { code:'SE', flag:'🇸🇪', name:'Sweden', continent:'Europe', capital:'Stockholm', drive:'right', hemi:'north', domain:'.se', phone:'+46 · Mob 07', currency:'SEK (kr)', coverage:'Official Road',
    gens:['2','3','4'], cars:['white-car','blue-gen4'], carNote:'Gen 2/3 white, Gen 4 blue car.',
    bollards:['se-wedge'], bollardNote:'B&W wedge/round w/ grey reflector (orange at junctions).',
    poles:['wood-cross'], poleNote:'Wood w/ black metal cap; lamps hang LOWER than Finland.',
    plates:['eu-blue'], plateNote:'EU "S", 3 letters + 3 digits/letter (Helvetica-like font).',
    roadLines:['all-white'], roadNote:'All white w/ SHORT dashed white edge lines (vs NO long dashes!).',
    chevrons:['yellow-blue','yellow-black'], stop:'STOP', street:'-vägen / -gatan', signNote:'Signature YELLOW-ON-BLUE chevrons! Yellow signs w/ red border reaching edge (no yellow outer rim).',
    scripts:['latin-diacritics'], scriptInfo:{ label:'Swedish', chars:'Å å · Ä ä · Ö ö', sample:'Stockholm · -vägen · -gatan · Utfart', note:'ä/ö (NO/DK use æ/ø); å distinguishes SE from Finland.' },
    landscape:'Pine/birch forests, Falu RED wooden homes w/ white trim, snow poles.',
    tells:'YELLOW-ON-BLUE chevrons + SHORT dashed white edges + "-vägen" + å/ä/ö.' },

  { code:'CH', flag:'🇨🇭', name:'Switzerland', continent:'Europe', capital:'Bern', drive:'right', hemi:'north', domain:'.ch', phone:'+41', currency:'CHF', coverage:'Official Road',
    gens:['2','3','4'], cars:['low-cam','white-car'], carNote:'Signature LOW CAMERA — sits noticeably closer to road!',
    bollards:['de-black-white'], bollardNote:'B&W wedge or rounded cylinder w/ white/grey reflector.',
    poles:['wood-cross'], poleNote:'Varied wood, round concrete & steel.',
    plates:['ch-small'], plateNote:'Compact white plate w/ RED Swiss & cantonal shields (NO EU blue strip!).',
    roadLines:['all-white'], roadNote:'Crisp all white lines (yellow bike lanes & crosswalks!).',
    chevrons:['white-black'], stop:'STOP', street:'Strasse / Rue / Via', signNote:'Yellow diamond priority signs, blue main roads, green motorways, yellow hiking signs.',
    scripts:['latin-diacritics'], scriptInfo:{ label:'DE / FR / IT / RM', chars:'Ä Ö Ü · É È Ç (no ß!)', sample:'Strasse · Rue · Via · Zürich', note:'Never uses sharp ß — writes "Strasse" instead of "Straße".' },
    landscape:'Dramatic Alps, immaculate chalets, lakes, yellow postal buses, tidy terraced vineyards.',
    tells:'LOW CAM + tiny Swiss-cross plate (no EU strip) + yellow crosswalks + no ß.' },

  { code:'TR', flag:'🇹🇷', name:'Turkey', continent:'Asia', capital:'Ankara', drive:'right', hemi:'north', domain:'.tr', phone:'+90', currency:'Lira (₺)', coverage:'Official Road',
    gens:['3','4'], cars:['white-car','blue-gen4'], carNote:'Gen 3 white/antenna, Gen 4 blue car.',
    bollards:['tr-flat-fat-red'], bollardNote:'Flat plain white thin rectangular post w/ FAT red rectangle (no black cap!).',
    poles:['wood-cross'], poleNote:'Metal ladder/mesh poles everywhere + concrete w/ short stacked bars.',
    plates:['blue-no-stars'], plateNote:'Blue band "TR" (no EU stars); starts w/ 2-digit province code (06 Ankara, 34 Istanbul, 35 İzmir).',
    roadLines:['all-white','yellow-center','all-yellow'], roadNote:'All white or yellow lines on divided/mountain roads.',
    chevrons:['red-white','white-red'], stop:'DUR', street:'Cadde / Sokak', signNote:'"DUR" stop sign! Blue town signs; white/blue highway arrows.',
    scripts:['latin-diacritics'], scriptInfo:{ label:'Turkish', chars:'Ğ ğ · Ş ş · ı (dotless) · İ · Ç Ö Ü', sample:'İstanbul · Cadde · Sokak · DUR', note:'Dotless ı vs dotted İ + ğ + ş = instant Turkey.' },
    landscape:'Dry Anatolian hills, minarets, apartment blocks w/ solar water heaters on roofs, wide paved shoulders.',
    tells:'"DUR" stop + flat FAT-red bollard + ğ/ş/ı + metal ladder poles + solar heaters.' },

  { code:'UA', flag:'🇺🇦', name:'Ukraine', continent:'Europe', capital:'Kyiv', drive:'right', hemi:'north', domain:'.ua', phone:'+380 · 0 prefix', currency:'Hryvnia (₴)', coverage:'Official Road',
    gens:['3'], cars:['red-car','antenna-long'], carNote:'RED Google car w/ long antenna! (Black car only in Donetsk region).',
    bollards:['ua-wide-red'], bollardNote:'Wider red rectangle on black band, often weathered/chipped.',
    poles:['wood-cross'], poleNote:'Soviet square concrete w/ slanted support & WHITE painted bottom (red band = Kryvyi Rih).',
    plates:['ua-flag'], plateNote:'Blue/yellow flag left band "UA" (NO EU stars); 2-letter region code (AA=Kyiv, BC=Lviv).',
    roadLines:['all-white'], roadNote:'All white lines; potholes common.',
    chevrons:['white-red'], stop:'STOP', street:'Вулиця / вул.', signNote:'WHITE settlement entrance signs (Russia = blue!), 3-stripe crosswalk sign.',
    scripts:['cyrillic'], scriptInfo:{ label:'Ukrainian (Cyrillic)', chars:'І і · Ї ї · Є є · Ґ ґ', sample:'Київ · Вулиця · Львів · Україна', note:'Unique І, Ї, Є, Ґ separate Ukraine from Russia instantly!' },
    landscape:'Flat sunflower/wheat steppes, roadside tree lines painted white at bottom.',
    tells:'RED car + Cyrillic І/Ї/Є/Ґ + blue/yellow UA plate + WHITE town signs.' },

  { code:'GB', flag:'🇬🇧', name:'United Kingdom', continent:'Europe', capital:'London', drive:'left', hemi:'north', domain:'.uk', phone:'+44 · 020 LDN', currency:'GBP (£)', coverage:'Official Road',
    gens:['2','3','4'], cars:['white-car','blue-gen4'], carNote:'Gen 2/3 white, Gen 4 blue car.',
    bollards:['uk-bw-red'], bollardNote:'Rounded B&W alternating bands w/ large red front / white back.',
    poles:['wood-cross'], poleNote:'Wood w/ thin bolted metal steps & yellow lightning warning sticker.',
    plates:['wf-yr'], plateNote:'WHITE FRONT / YELLOW REAR (Charles Wright font, AB12 CDE). Optional UK/GB left strip.',
    roadLines:['all-white','yellow-edge'], roadNote:'White center w/ cat’s-eye studs, ZIG-ZAG lines by crossings, double yellow parking curbs.',
    chevrons:['white-black','black-yellow'], stop:'STOP', street:'Road / Street', signNote:'Green A-roads, blue M-motorways, white local. Imperial MPH units! Belisha amber beacons.',
    scripts:['latin'], scriptInfo:{ label:'English (+ Welsh)', chars:'Welsh: Ll · Dd · Araf / Ysgol', sample:'High St · Give Way · Araf / Slow', note:'Bilingual Welsh in Wales; .co.uk for businesses.' },
    landscape:'Brick terraced rows, lush green hedgerows, red postboxes, rolling Highlands north.',
    tells:'LHT + W/Y plates + zig-zag crossings + MPH + Belisha beacons.' },
];

// =========================================================================
// ASIA & OCEANIA (36 verified countries/territories — incl. 2024–2026 additions!)
// =========================================================================
const COUNTRIES_ASIA_OC = [
  { code:'BD', flag:'🇧🇩', name:'Bangladesh', continent:'Asia', capital:'Dhaka', drive:'left', hemi:'north', domain:'.bd', phone:'+880', currency:'Taka (৳)', coverage:'Official Road',
    gens:['3','4'], cars:['white-car','black-car','big-blur'], carNote:'White/black/red cars; India Gen 2.5 blur camera overlaps near Dhaka.',
    bollards:['bd-chimney'], bollardNote:'Chimney-like alternating RED & WHITE concrete stripes (tall or short).',
    poles:['wood-cross'], poleNote:'Slim concrete poles carrying tall stacks of wires; wood/metal too.',
    plates:['wf-yr','black-2grp'], plateNote:'Standard 2-line BLACK on WHITE w/ Bengali numerals (older white-on-black still seen!).',
    roadLines:['all-white'], roadNote:'All white lines (often faded).',
    chevrons:['yellow-black','black-yellow'], stop:'STOP', street:'Road / সড়ক', signNote:'Black/white striped signposts; Bengali script dominates.',
    scripts:['bengali'], scriptInfo:{ label:'Bengali', chars:'বাংলা · ক খ গ ঘ অ আ ই', sample:'ঢাকা · সড়ক · বাংলাদেশ', note:'Triangular hanging top bar — distinct from Devanagari.' },
    landscape:'Flat lush wet river delta, green CNG tuk-tuks, vibrantly painted lorries, Sundarbans boat coverage.',
    tells:'Bengali script + chimney RED/WHITE bollards + green CNG tuk-tuks + flat delta.' },

  { code:'BT', flag:'🇧🇹', name:'Bhutan', continent:'Asia', capital:'Thimphu', drive:'left', hemi:'north', domain:'.bt', phone:'+975', currency:'Ngultrum', coverage:'Official Road',
    gens:['3'], cars:['white-car'], carNote:'Gen 3 coverage across mountain highways.',
    bollards:['none'], bollardNote:'White & yellow stone distance slabs showing nearest town (both sides).',
    poles:['wood-cross'], poleNote:'Thin silver metal poles w/ black base on hillsides; wood in villages.',
    plates:['red-bg'], plateNote:'SOLID RED plate w/ white Dzongkha & BP-1-A4821 (taxis yellow, gov red/orange).',
    roadLines:['all-white','unmarked-concrete'], roadNote:'White lines or narrow mountain asphalt.',
    chevrons:['black-yellow'], stop:'STOP', street:'Lam', signNote:'Yellow/white distance stones w/ road code & 20 dzongkhags.',
    scripts:['tibetan','latin'], scriptInfo:{ label:'Dzongkha (Tibetan)', chars:'ཀ ཁ ག ང ཅ ཆ ཇ ཉ', sample:'རྫོང་ཁ · ཐིམ་ཕུ།', note:'Bold vertical top strokes & hanging sub-consonants.' },
    landscape:'Steep forested Himalayas, ornate painted timber architecture, prayer flags.',
    tells:'SOLID RED license plates + Tibetan/Dzongkha script + Himalayan valleys.' },

  { code:'KH', flag:'🇰🇭', name:'Cambodia', continent:'Asia', capital:'Phnom Penh', drive:'right', hemi:'north', domain:'.kh', phone:'+855', currency:'Riel / USD', coverage:'Official Road',
    gens:['3'], cars:['white-car'], carNote:'Gen 3 white car.',
    bollards:['kh-red-white'], bollardNote:'Square RED & WHITE striped or 2-tone bollard (NOT Romania!).',
    poles:['th-pinholes','br-ladder'], poleNote:'ROUND concrete poles w/ tiny holes OR concrete ladder (Thailand = SQUARE poles!).',
    plates:['us-short'], plateNote:'White plate w/ blue text + province name left (Khmer top, red Latin bottom).',
    roadLines:['yellow-center'], roadNote:'Yellow center line + white edges (RHT!).',
    chevrons:['black-yellow','yellow-black'], stop:'STOP', street:'St. / ផ្លូវ', signNote:'1-digit highways radiate clockwise from Phnom Penh (1–8). Red Angkor/Ganzberg beer ads!',
    scripts:['khmer'], scriptInfo:{ label:'Khmer (Cambodian)', chars:'ក ខ គ ឃ ង · ភ្នំពេញ', sample:'ផ្លូវ · កម្ពុជា · ក្រុងភ្នំពេញ', note:'Small RIGHT-pointing wavy hooks on top of letters (vs Thai loops).' },
    landscape:'Wooden houses on stilts (flooding), flat rice plains, palm trees, red dirt.',
    tells:'RHT in SEA + curvy Khmer + RED/WHITE bollards + round pinhole poles + Angkor ads.' },

  { code:'CN', flag:'🇨🇳', name:'China (Trekker)', continent:'Asia', capital:'Beijing', drive:'right', hemi:'north', domain:'.cn', phone:'+86', currency:'Yuan (¥)', coverage:'Trekker Only',
    gens:['3','trekker'], cars:['trekker'], carNote:'Tripod trekker ONLY at museums, temples, parks (Beijing/Shanghai/Chengdu).',
    bollards:['none'], bollardNote:'No official road car coverage.',
    poles:['none'], poleNote:'N/A (indoor/site trekker).',
    plates:['blue-no-stars'], plateNote:'Solid blue plates w/ white text (first kanji = province).',
    roadLines:['yellow-center'], roadNote:'Yellow center / white edges.',
    chevrons:['black-yellow'], stop:'停', street:'路 (Lù)', signNote:'Red/blue signs in Simplified Chinese.',
    scripts:['chinese'], scriptInfo:{ label:'Simplified Chinese', chars:'国 语 东 车 门 馆 广', sample:'北京 · 上海 · 路 · 停', note:'Fewer strokes than Traditional Chinese (TW/HK/MO).' },
    landscape:'Cultural landmarks, courtyards, parks — visible photographer/tripod directly below.',
    tells:'Tripod trekker + Simplified Chinese + historic temples/sites.' },

  { code:'CY', flag:'🇨🇾', name:'Cyprus', continent:'Asia', capital:'Nicosia', drive:'left', hemi:'north', domain:'.cy', phone:'+357', currency:'EUR (€)', coverage:'NEW · Road (Nov 2025)',
    gens:['4'], cars:['blue-gen4','white-car'], carNote:'Added Nov 2025 — crisp Gen 4 road coverage!',
    bollards:['gr-square-red'], bollardNote:'Triangular slanted-top bollard w/ red front / white back.',
    poles:['wood-cross'], poleNote:'Tall dark brown wood poles w/ 3 insulators in a row on crossbar (unique to Cyprus!).',
    plates:['eu-blue','wf-yr'], plateNote:'2013+: white front & rear w/ EU "CY" band. Older: white front / yellow rear!',
    roadLines:['all-white','yellow-edge'], roadNote:'UK-style LHT markings + white/yellow edge lines.',
    chevrons:['black-yellow'], stop:'STOP', street:'Οδός / St.', signNote:'Greek + English bilingual road signs (blue/green).',
    scripts:['greek','latin'], scriptInfo:{ label:'Greek / English (+ TR north)', chars:'Γ Δ Θ Λ Ξ Π Σ Φ Ψ Ω', sample:'Λευκωσία · Λεμεσός · Οδός', note:'Greek + British LHT = instant Cyprus (Greece drives RIGHT!).' },
    landscape:'Sunny dry Mediterranean limestone hills, olive/cypress trees, flat white stucco homes.',
    tells:'LHT + GREEK script + Nov 2025 Gen 4 + EU CY / old W/Y plates!' },

  { code:'GE', flag:'🇬🇪', name:'Georgia', continent:'Asia', capital:'Tbilisi', drive:'right', hemi:'north', domain:'.ge', phone:'+995', currency:'Lari (₾)', coverage:'NEW · Road (Jun 2026)',
    gens:['4'], cars:['blue-gen4','white-car'], carNote:'Added Jun 2026 — official Gen 4 road coverage!',
    bollards:['ru-black-red'], bollardNote:'Post-Soviet concrete/plastic delineators.',
    poles:['wood-cross'], poleNote:'Plain concrete & wooden poles mixed.',
    plates:['blue-no-stars'], plateNote:'EU-size white plate w/ blue left band: Georgian flag + "GE" (AA-123-AA).',
    roadLines:['all-white','yellow-center'], roadNote:'White/yellow highway lines.',
    chevrons:['white-red','black-yellow'], stop:'STOP', street:'ქუჩა (Kucha)', signNote:'Georgian + English blue/green signs.',
    scripts:['georgian','latin'], scriptInfo:{ label:'Georgian (Mkhedruli)', chars:'ა ბ გ დ ე ვ ზ თ ი კ ქ', sample:'თბილისი · ბათუმი · ქუჩა', note:'100% UNIQUE rounded Georgian alphabet — zero ambiguity!' },
    landscape:'Dramatic Caucasus peaks, lush Black Sea west, dry vineyards east, stone watchtowers.',
    tells:'UNIQUE Georgian script (ქართული) + GE flag blue plate + Jun 2026 Gen 4.' },

  { code:'HK', flag:'🇭🇰', name:'Hong Kong', continent:'Asia', capital:'Hong Kong', drive:'left', hemi:'north', domain:'.hk', phone:'+852', currency:'HKD ($)', coverage:'Official Road',
    gens:['2','3','4'], cars:['white-car'], carNote:'Gen 2/3/4 city coverage.',
    bollards:['none'], bollardNote:'Dense urban guardrails & curbs.',
    poles:['none'], poleNote:'City wires underground; plain wood poles only in remote hills.',
    plates:['wf-yr'], plateNote:'UK-style WHITE front / YELLOW rear, British font, NO side band.',
    roadLines:['yellow-edge','all-white'], roadNote:'UK-style road markings, white/yellow curbs, cat’s-eye studs.',
    chevrons:['black-yellow'], stop:'STOP', street:'Street / 街', signNote:'Bilingual Trad. Chinese + English; white rectangular street signs.',
    scripts:['chinese','latin'], scriptInfo:{ label:'Trad. Chinese / English', chars:'國 語 東 車 門 廣 街 道', sample:'香港 · 彌敦道 · 灣仔', note:'Dense Traditional characters + British-style English.' },
    landscape:'Towering dense skyscrapers, bamboo scaffolding, double-decker buses, silver-roof taxis (red urban, green NT, blue Lantau).',
    tells:'LHT + W/Y plates + silver-roof R/G/B taxis + Trad. Chinese/English.' },

  { code:'IN', flag:'🇮🇳', name:'India', continent:'Asia', capital:'New Delhi', drive:'left', hemi:'north', domain:'.in', phone:'+91', currency:'Rupee (₹)', coverage:'Official Road (2022+)',
    gens:['2.5','4'], cars:['big-blur'], carNote:'Signature Gen 2.5 ("shitcam") GIANT circular bottom blur! Expanding Gen 4.',
    bollards:['none'], bollardNote:'Painted yellow/black/white stone milestones (NH/SH colors) — NOT Sri Lanka black-base!',
    poles:['in-trident','pl-holes'], poleNote:'Square concrete TRIDENT top; Gujarat = hollow holes; AP/TS = split two-section pole!',
    plates:['in-hsrp','yellow-plain'], plateNote:'Private: BLACK on WHITE w/ blue IND hologram (HSRP). Yellow = taxis/commercial! State code first (MH, DL, KA, TN…).',
    roadLines:['all-white','yellow-edge','all-yellow'], roadNote:'White, yellow edge, or yellow/black painted curbs & speed bumps.',
    chevrons:['black-yellow','yellow-black'], stop:'STOP', street:'Marg / Road', signNote:'Green NH signs, white/black road signs, English + regional script.',
    scripts:['devanagari','tamil','bengali','latin'], scriptInfo:{ label:'Indic Regional Scripts', chars:'हिन्दी · ગુજરાતી · తెలుగు · ಕನ್ನಡ · தமிழ் · മലയാളം', sample:'भारत · नई दिल्ली · मार्ग · रोड', note:'Top bar = Devanagari (N); no top bar = Gujarati (W); Bengali (E); curly loops = South!' },
    landscape:'Autos/tuk-tuks, flat concrete roofs, dusty highways, huge regional diversity (Himalayas north, tropical Kerala south, Thar desert west).',
    tells:'Gen 2.5 GIANT blur + square TRIDENT poles + regional Indic scripts + HSRP IND plates.' },

  { code:'ID', flag:'🇮🇩', name:'Indonesia', continent:'Asia', capital:'Jakarta', drive:'left', hemi:'south', domain:'.id', phone:'+62', currency:'Rupiah (Rp)', coverage:'Official Road',
    gens:['3','4'], cars:['white-car','black-car'], carNote:'Unique "scraped paint" car; Gen 4 black/grey front.',
    bollards:['th-bw-square'], bollardNote:'Black/white square delineators or painted concrete blocks.',
    poles:['id-redwhite','wood-cross'], poleNote:'Black STEEL poles painted RED & WHITE (flag colors)!',
    plates:['black-3grp'], plateNote:'3 GROUPS (B 1234 XY — vs MY 2 groups!). White rolling out since 2022; black still very common.',
    roadLines:['all-white','yellow-center'], roadNote:'White or yellow center lines (white only = Malaysia!).',
    chevrons:['yellow-black','black-yellow'], stop:'STOP', street:'Jalan / Jl.', signNote:'Yellow diamond warnings; Kab./Kec. names on mosque/gov boards pinpoint island!',
    scripts:['latin'], scriptInfo:{ label:'Indonesian (Latin)', chars:'Jalan / Jl. · Kabupaten · Warung', sample:'Jl. Merdeka · Toko · Apotek · Kec.', note:'Dutch-influenced Bahasa (vs English-influenced Malay).' },
    landscape:'Red clay tiled roofs, satellite dishes, palms, rice terraces, volcanic cones.',
    tells:'3-GROUP plates (B 1234 XY) + red/white steel poles + Kab./Kec. + red tile roofs.' },

  { code:'IL', flag:'🇮🇱', name:'Israel', continent:'Asia', capital:'Jerusalem', drive:'right', hemi:'north', domain:'.il', phone:'+972', currency:'Shekel (₪)', coverage:'Official Road + Trekker',
    gens:['3','trekker'], cars:['black-car','antenna-long','trekker'], carNote:'Black rear + long antenna; Israel National Trail trekker.',
    bollards:['none'], bollardNote:'Black/white striped highway streetlight bases.',
    poles:['bw-signpole'], poleNote:'Steel lattice poles & black/white striped bases behind guardrails.',
    plates:['yellow-both'], plateNote:'ALL YELLOW front & rear, blue strip w/ flag + IL (digits only: 123-45-678).',
    roadLines:['yellow-edge'], roadNote:'White center + YELLOW outer edge lines!',
    chevrons:['black-yellow'], stop:'STOP', street:'רחוב', signNote:'Trilingual Hebrew + Arabic + English! Blue/green highway signs.',
    scripts:['hebrew','arabic','latin'], scriptInfo:{ label:'Hebrew / Arabic / EN', chars:'א ב ג ד ה ו ז ח ט י', sample:'ירושלים · תל אביב · רחוב', note:'Square right-to-left Hebrew — ONLY country on Street View!' },
    landscape:'Green Mediterranean hills north, arid Negev desert south, pale stone apartments.',
    tells:'HEBREW script + ALL YELLOW digits-only IL plates + yellow edges.' },

  { code:'JP', flag:'🇯🇵', name:'Japan', continent:'Asia', capital:'Tokyo', drive:'left', hemi:'north', domain:'.jp', phone:'+81', currency:'Yen (¥)', coverage:'Official Road',
    gens:['2','3','4'], cars:['low-cam','white-car'], carNote:'Signature LOW CAMERA! Smooth/wide perspective.',
    bollards:['jp-round-yellow'], bollardNote:'White post w/ round yellow reflector head (white back) + Hokkaido downward snow arrows!',
    poles:['jp-round-pad'], poleNote:'Round smooth concrete w/ climbing bolts + short vertical/striped yellow pad above ground.',
    plates:['us-short'], plateNote:'Short 2-line white w/ GREEN text (yellow = kei cars!).',
    roadLines:['all-white','yellow-center'], roadNote:'White or solid yellow (no passing).',
    chevrons:['black-yellow'], stop:'止まれ', street:'県道 / 国道', signNote:'Inverted red triangle "止まれ" stop sign! National = blue triangle, Prefectural = hexagon.',
    scripts:['japanese'], scriptInfo:{ label:'Japanese (Kana + Kanji)', chars:'あ い う え お · カ タ カ ナ · 止', sample:'止まれ · 県道 · 東京都 · 出口', note:'Curvy Kana mixed w/ Kanji — instant Japan.' },
    landscape:'Dense overhead wires, spotless streets, vending machines, Hokkaido giant butterbur ("cabbage") leaves.',
    tells:'LOW CAM + Kana + 止まれ triangle stop + bolt concrete poles w/ yellow pad.' },

  { code:'JO', flag:'🇯🇴', name:'Jordan', continent:'Asia', capital:'Amman', drive:'right', hemi:'north', domain:'.jo', phone:'+962', currency:'Dinar (JOD)', coverage:'Official Road',
    gens:['3'], cars:['black-car'], carNote:'BLACK-reared Google car (vs UAE white rear!).',
    bollards:['none'], bollardNote:'Occasional black/white striped poles.',
    poles:['ar-arms'], poleNote:'Round concrete w/ 3 Y-shaped arms or thin 2-leg metal frames.',
    plates:['us-short'], plateNote:'Black on white, الأردن / JORDAN left, digits-only 12-34567.',
    roadLines:['yellow-edge'], roadNote:'White center + YELLOW outer lines.',
    chevrons:['black-yellow'], stop:'STOP', street:'شارع', signNote:'Arabic + English green/blue/brown signs.',
    scripts:['arabic','latin'], scriptInfo:{ label:'Arabic / English', chars:'ا ب ت ث ج ح خ · شارع', sample:'عمّان · شارع · الأردن', note:'Separate from UAE/OM/QA via black Google car & stone hills.' },
    landscape:'Desert mountains, pale limestone flat-roofed buildings, yellow-roof taxis w/ green/silver body.',
    tells:'BLACK-rear car + Arabic + yellow edges + pale limestone desert hills.' },

  { code:'KZ', flag:'🇰🇿', name:'Kazakhstan', continent:'Asia', capital:'Astana', drive:'right', hemi:'north', domain:'.kz', phone:'+7', currency:'Tenge (₸)', coverage:'NEW · Road (Mar 2024)',
    gens:['4'], cars:['pickup','white-car'], carNote:'Added Mar 2024 — Gen 4 white pickup truck bed/antenna!',
    bollards:['ru-black-red'], bollardNote:'Post-Soviet white/red plastic delineators.',
    poles:['wood-cross'], poleNote:'Soviet concrete poles; city-specific painted bottoms (red/white/black West KZ; blue/white/black Atyrau).',
    plates:['ru-box'], plateNote:'White w/ small light-blue flag + KZ left, RIGHT box 2-digit region code!',
    roadLines:['all-white'], roadNote:'Wide flat steppe highways w/ white lines.',
    chevrons:['white-red'], stop:'STOP', street:'Көшесі / ул.', signNote:'Blue/white Soviet-style signs w/ Kazakh + Russian.',
    scripts:['cyrillic'], scriptInfo:{ label:'Kazakh (Cyrillic)', chars:'Ә ә · Ғ ғ · Қ қ · Ң ң · Ө ө · Ұ Ү', sample:'Астана · Көшесі · Қазақстан', note:'Unique Kazakh letters Қ, Ң, Ғ, Ұ, Ә!' },
    landscape:'Vast flat Central Asian steppe, dramatic Tien Shan mountains near Almaty, turquoise/gold motifs.',
    tells:'White PICKUP truck + Kazakh Cyrillic (Қ/Ә/Ғ/Ұ) + KZ flag plate.' },

  { code:'KG', flag:'🇰🇬', name:'Kyrgyzstan', continent:'Asia', capital:'Bishkek', drive:'right', hemi:'north', domain:'.kg', phone:'+996', currency:'Som (KGS)', coverage:'Official Road',
    gens:['3'], cars:['roof-rack'], carNote:'Silver ROOF RACK w/ black strips & mirrors visible.',
    bollards:['none'], bollardNote:'Rare roadside markers.',
    poles:['wood-cross'], poleNote:'Soviet square concrete w/ white painted bottoms.',
    plates:['red-strip'], plateNote:'Black on white, LEFT box w/ region (01) + tiny KG flag (older = RED strip!).',
    roadLines:['all-white'], roadNote:'All white lines (worn rural roads).',
    chevrons:['white-red'], stop:'STOP', street:'ул. / көчөсү', signNote:'Blue Soviet-style signs in Cyrillic.',
    scripts:['cyrillic'], scriptInfo:{ label:'Kyrgyz (Cyrillic)', chars:'Ө ө · Ү ү · Ң ң', sample:'Бишкек · көчөсү · Кыргызстан', note:'Cyrillic w/ ө, ү, ң + roof rack + Tien Shan peaks.' },
    landscape:'Snow-capped Tien Shan mountain walls, alpine pastures, Soviet blocks.',
    tells:'Silver ROOF RACK + snow-capped Tien Shan + RED/KG plate strip.' },

  { code:'LA', flag:'🇱🇦', name:'Laos', continent:'Asia', capital:'Vientiane', drive:'right', hemi:'north', domain:'.la', phone:'+856 · Mob 02', currency:'Kip', coverage:'Official Road (5 cities)',
    gens:['3'], cars:['roof-rack'], carNote:'Visible ROOF RACK everywhere EXCEPT capital Vientiane!',
    bollards:['th-bw-square'], bollardNote:'Square alternating black & white (like Thailand).',
    poles:['th-pinholes'], poleNote:'Square concrete w/ pinholes top-to-bottom & lopsided top.',
    plates:['yellow-plain'], plateNote:'Private: YELLOW plate w/ Lao script only! (Blue = gov, white = company).',
    roadLines:['all-white'], roadNote:'All white lines (RHT!).',
    chevrons:['black-yellow'], stop:'STOP', street:'ຖະໜົນ', signNote:'Blue street signs & blue-backed signs; only 5 covered cities (Vientiane, Vang Vieng, Luang Prabang, Savannakhet, Pakse).',
    scripts:['lao'], scriptInfo:{ label:'Lao', chars:'ກ ຂ ຄ ງ ຈ · ຖະໜົນ', sample:'ວຽງຈັນ · ລາວ', note:'Squatter, curvier sibling of Thai w/ smooth loops.' },
    landscape:'Urban/mountainous Southeast Asia; lush karst hills around Vang Vieng.',
    tells:'RHT + Lao script + ROOF RACK (no rack in Vientiane) + YELLOW private plates.' },

  { code:'LB', flag:'🇱🇧', name:'Lebanon', continent:'Asia', capital:'Beirut', drive:'right', hemi:'north', domain:'.lb', phone:'+961', currency:'LBP', coverage:'NEW · Road (Apr 2024)',
    gens:['3','4','trekker'], cars:['blue-gen4','trekker'], carNote:'Expanded Apr 2024 w/ official road coverage + older historic trekkers!',
    bollards:['none'], bollardNote:'Rare urban markers.',
    poles:['wood-cross'], poleNote:'Bright YELLOW painted metal lattice poles & pylons (super rare worldwide!).',
    plates:['blue-no-stars'], plateNote:'White w/ BLUE left band (لبنان + white cedar, NO stars!). Taxis = RED plates.',
    roadLines:['all-white','unmarked-concrete'], roadNote:'Urban white markings.',
    chevrons:['black-yellow'], stop:'STOP', street:'Rue / شارع', signNote:'Trilingual Arabic + French + English!',
    scripts:['arabic','latin'], scriptInfo:{ label:'Arabic / French / EN', chars:'ا ب ت ث · Rue / شارع', sample:'بيروت · Rue · Jeita', note:'Arabic paired heavily with FRENCH in the Middle East!' },
    landscape:'Mediterranean coast, cedar mountains, limestone ruins, dense Beirut balconies.',
    tells:'BRIGHT YELLOW lattice poles + Arabic/French + blue cedar LB plate.' },

  { code:'MO', flag:'🇲🇴', name:'Macau', continent:'Asia', capital:'Macau', drive:'left', hemi:'north', domain:'.mo', phone:'+853', currency:'Pataca', coverage:'Official Road',
    gens:['2'], cars:['white-car'], carNote:'Gen 2 urban coverage.',
    bollards:['none'], bollardNote:'Urban guardrails.',
    poles:['none'], poleNote:'Grey lamp posts w/ BLACK painted bottom (HK isn’t painted!).',
    plates:['black-2grp'], plateNote:'BLACK plate w/ white embossed characters (MA–MZ / AA-xx-xx), NO frame.',
    roadLines:['all-white','yellow-edge'], roadNote:'White / yellow urban markings.',
    chevrons:['black-yellow'], stop:'STOP', street:'Rua / 街', signNote:'Blue-and-white Portuguese ceramic street plaques!',
    scripts:['chinese','latin'], scriptInfo:{ label:'Trad. Chinese / Portuguese', chars:'澳門 · Rua / Praça / Av.', sample:'澳門 · Rua de São Paulo', note:'Portuguese blue tiles + Traditional Chinese.' },
    landscape:'Compact dense city, casinos, Mediterranean pastel colonial facades.',
    tells:'Trad. Chinese + PORTUGUESE tiles + BLACK plates + Gen 2 + black-base lamps.' },

  { code:'MY', flag:'🇲🇾', name:'Malaysia', continent:'Asia', capital:'Kuala Lumpur', drive:'left', hemi:'north', domain:'.my', phone:'+60', currency:'Ringgit (RM)', coverage:'Official Road',
    gens:['3','4'], cars:['white-car'], carNote:'Gen 3 white car; Gen 4 crisp.',
    bollards:['my-red-bw'], bollardNote:'Black/white OR white/red concrete bollards.',
    poles:['wood-cross'], poleNote:'Look for STICKER: BLACK sticker = mainland peninsula; WHITE sticker = Sarawak (Borneo)!',
    plates:['black-2grp'], plateNote:'BLACK plate w/ 2 white groups (WAB 1234 — vs Indonesia 3 groups!).',
    roadLines:['all-white'], roadNote:'WHITE ONLY — Malaysia NEVER uses yellow longitudinal road lines! (Only perpendicular yellow rumble strips).',
    chevrons:['black-yellow','yellow-black'], stop:'BERHENTI', street:'Jalan / Jln', signNote:'"BERHENTI" stop sign! Black-and-white striped signposts.',
    scripts:['latin'], scriptInfo:{ label:'Malay (Latin)', chars:'No accents · Jalan / Kedai', sample:'BERHENTI · Kuala Lumpur · Lebuh', note:'English-influenced Malay + B&W signposts.' },
    landscape:'Endless palm oil plantations, Yellow Meranti rainforest in Borneo, modern highways.',
    tells:'"BERHENTI" + WHITE lines ONLY + 2-group BLACK plates + pole stickers (black/white).' },

  { code:'MN', flag:'🇲🇳', name:'Mongolia', continent:'Asia', capital:'Ulaanbaatar', drive:'right', hemi:'north', domain:'.mn', phone:'+976', currency:'Tugrik (₮)', coverage:'Official Road',
    gens:['3'], cars:['roof-rack'], carNote:'Iconic roof rack loaded w/ CAMPING GEAR, spare tire, strapped blue/grey tarp!',
    bollards:['none'], bollardNote:'Virtually none outside cities.',
    poles:['wood-cross'], poleNote:'Wood poles strapped to concrete/stone base blocks on open steppe!',
    plates:['plain-white'], plateNote:'White w/ red Soyombo emblem directly on plate (NO band), 4 digits + MNG + 3 Cyrillic letters.',
    roadLines:['unmarked-concrete','all-white'], roadNote:'Frequent dirt tracks & sparse steppe asphalt.',
    chevrons:['white-red'], stop:'STOP', street:'гудамж', signNote:'Blue Cyrillic road signs.',
    scripts:['cyrillic'], scriptInfo:{ label:'Mongolian (Cyrillic)', chars:'Ө ө · Ү ү', sample:'Улаанбаатар · гудамж · Монгол', note:'Cyrillic w/ barred Ө and straight Ү.' },
    landscape:'Endless treeless grasslands/Gobi desert, white round gers (yurts), horses.',
    tells:'CAMPING TARP roof rack + gers/yurts + steppe + Ö/Ü Cyrillic.' },

  { code:'NP', flag:'🇳🇵', name:'Nepal', continent:'Asia', capital:'Kathmandu', drive:'left', hemi:'north', domain:'.np', phone:'+977', currency:'Rupee (NPR)', coverage:'NEW · Road (Aug 2025)',
    gens:['4','trekker'], cars:['blue-gen4','trekker'], carNote:'Official ROAD coverage added Aug 2025 + classic Everest/Namche trekkers!',
    bollards:['none'], bollardNote:'Stone markers & painted curbs.',
    poles:['in-trident'], poleNote:'Square concrete w/ TRIDENT + TRIANGLE underneath (unique to Nepal!) in plains; thin metal in mountains.',
    plates:['red-bg'], plateNote:'RED plate w/ white hand-painted Devanagari! (Newer white NEP embossed rare).',
    roadLines:['all-white','yellow-edge'], roadNote:'Mixed white/yellow edge lines & mountain switchbacks.',
    chevrons:['black-yellow'], stop:'STOP', street:'Marg', signNote:'Devanagari + English; prayer flags everywhere in hills.',
    scripts:['devanagari','latin'], scriptInfo:{ label:'Nepali (Devanagari)', chars:'क ख ग घ · नेपाल', sample:'नेपाल · काठमाडौं · नमस्ते', note:'Devanagari horizontal top bar + red plates.' },
    landscape:'Himalayan peaks, terraced green hills, brick temples, suspension bridges, yaks.',
    tells:'LHT + RED Devanagari plates + trident+triangle pole + Aug 2025 roads/trekker.' },

  { code:'OM', flag:'🇴🇲', name:'Oman', continent:'Asia', capital:'Muscat', drive:'right', hemi:'north', domain:'.om', phone:'+968', currency:'Rial (OMR)', coverage:'NEW · Road (Oct 2024)',
    gens:['4'], cars:['white-car','blue-gen4'], carNote:'Added Oct 2024 — huge extensive Gen 4 coverage (incl. Musandam & Salalah)!',
    bollards:['none'], bollardNote:'Low reflectors & concrete barriers.',
    poles:['wood-cross'], poleNote:'UNIQUE wooden pole w/ metal triangle/bar sitting ABOVE top of wood!',
    plates:['om-3panel'], plateNote:'Unmistakable YELLOW plate divided into 3 BLACK-LINE PANELS (digits | letters | عُمان)! Red = taxi/comm.',
    roadLines:['yellow-edge'], roadNote:'White center + YELLOW outer lines (like UAE/JO).',
    chevrons:['black-yellow'], stop:'STOP', street:'Street / شارع', signNote:'Blue/brown Arabic + English road signs.',
    scripts:['arabic','latin'], scriptInfo:{ label:'Arabic / English', chars:'عُمان · مسقط', sample:'سلطنة عُمان · شارع · صلالة', note:'3-panel yellow plates separate Oman from UAE/QA instantly.' },
    landscape:'White flat-roofed villas, jagged dark desert mountains, surprisingly green monsoon Dhofar south!',
    tells:'3-PANEL YELLOW plates + metal triangle above wood poles + Oct 2024 Gen 4.' },

  { code:'PH', flag:'🇵🇭', name:'Philippines', continent:'Asia', capital:'Manila', drive:'right', hemi:'north', domain:'.ph', phone:'+63', currency:'Peso (₱)', coverage:'Official Road',
    gens:['3','4'], cars:['white-car'], carNote:'Gen 3 white car; Gen 4 updating.',
    bollards:['none'], bollardNote:'Concrete barriers & painted curbs.',
    poles:['wood-cross'], poleNote:'Wood w/ crossbar or 8-sided metal w/ tall side insulator; labels show town code.',
    plates:['us-short'], plateNote:'White w/ black (3L+4D) or older green-and-white Rizal plate.',
    roadLines:['unmarked-concrete','all-white','yellow-center'], roadNote:'Famous rectangular CONCRETE SLAB roads!',
    chevrons:['black-yellow'], stop:'STOP', street:'St. / Ave.', signNote:'Metal frames on sign backs; English + Filipino ("Brgy.", "Purok").',
    scripts:['latin'], scriptInfo:{ label:'English / Filipino', chars:'St. · Brgy. · Purok · Kalsada', sample:'Barangay · Manila · Sari-Sari', note:'English dominates + "Barangay" & colorful jeepneys.' },
    landscape:'Tropical palm mountains, jeepneys, tricycle sidecars, basketball courts everywhere.',
    tells:'RHT in SEA! Concrete slab roads + framed sign backs + jeepneys + "Brgy.".' },

  { code:'QA', flag:'🇶🇦', name:'Qatar', continent:'Asia', capital:'Doha', drive:'right', hemi:'north', domain:'.qa', phone:'+974', currency:'Riyal (QAR)', coverage:'Official Road',
    gens:['4'], cars:['white-car','blue-gen4'], carNote:'Gen 4 crisp official coverage (2022+).',
    bollards:['none'], bollardNote:'Clean desert curbs & highway markers.',
    poles:['wood-cross'], poleNote:'Round T-shape poles w/ middle insulator raised slightly higher & 2 slanted braces.',
    plates:['qa-maroon'], plateNote:'White w/ SERRATED MAROON left band (QATAR vertically) & digits only!',
    roadLines:['yellow-center'], roadNote:'Yellow center / white outer lines.',
    chevrons:['black-yellow'], stop:'STOP', street:'St. / شارع', signNote:'Blue/green modern Arabic + English signs.',
    scripts:['arabic','latin'], scriptInfo:{ label:'Arabic / English', chars:'قطر · الدوحة', sample:'الدوحة · شارع · قطر', note:'Maroon serrated plates match the Qatari flag!' },
    landscape:'Ultra-modern Doha skyscrapers, pristine flat sandy desert highways, white villas.',
    tells:'MAROON serrated QA plate + yellow center + flat modern desert + Doha.' },

  { code:'SG', flag:'🇸🇬', name:'Singapore', continent:'Asia', capital:'Singapore', drive:'left', hemi:'north', domain:'.sg', phone:'+65', currency:'SGD ($)', coverage:'Official Road',
    gens:['2','3','4'], cars:['white-car'], carNote:'Gen 2/3/4.',
    bollards:['none'], bollardNote:'Spotless painted curbs & bollards.',
    poles:['none'], poleNote:'Virtually NO overhead wires (<1% above ground!).',
    plates:['black-2grp'], plateNote:'Mostly BLACK w/ white text (S__ 1234 X); W/Y also allowed.',
    roadLines:['yellow-edge','all-white'], roadNote:'Crisp white & yellow outer markings, black/white curbs.',
    chevrons:['black-yellow'], stop:'STOP', street:'Road / Jalan', signNote:'GREEN rectangular street name signs; patterned traffic-light elbows.',
    scripts:['latin','chinese','tamil'], scriptInfo:{ label:'EN / Chinese / Malay / Tamil', chars:'中文 · தமிழ் · Jalan', sample:'Orchard Rd · MRT · HDB', note:'Clean English dominates w/ tropical lush city greenery.' },
    landscape:'Immaculate high-rise garden city, HDB apartments, double-decker buses, overhead pedestrian bridges.',
    tells:'LHT + spotless green city + BLACK plates + GREEN street signs + NO wires.' },

  { code:'KR', flag:'🇰🇷', name:'South Korea', continent:'Asia', capital:'Seoul', drive:'right', hemi:'north', domain:'.kr', phone:'+82', currency:'Won (₩)', coverage:'Official Road',
    gens:['3'], cars:['black-car','white-car'], carNote:'Black or white car (no antenna).',
    bollards:['kr-yellow-dot'], bollardNote:'White cylinder w/ black band & YELLOW circular dot.',
    poles:['kr-stripes'], poleNote:'Yellow/black diagonal stripes near bottom (STOPPING ABOVE ground!) + top spike!',
    plates:['plain-white','blue-no-stars'], plateNote:'White w/ Hangul syllable (2020+: narrow blue KOR strip left, no stars). Yellow = taxis.',
    roadLines:['yellow-center'], roadNote:'Yellow center + white outer lines.',
    chevrons:['black-yellow'], stop:'정지', street:'로 / 길', signNote:'Green signs w/ Hangul + romanization; blue oval national highway shields.',
    scripts:['hangul'], scriptInfo:{ label:'Korean (Hangul)', chars:'ㄱ ㄴ ㄷ ㄹ ㅁ ㅂ ㅅ ㅇ', sample:'서울특별시 · 정지 · 대로 · 로', note:'Geometric blocks built w/ circles (ㅇ) — instant Korea!' },
    landscape:'Dense modern apartments, rugged green peaks, mountain temples, tidy paved streets.',
    tells:'HANGUL (circles ㅇ) + raised pole stripes w/ top spike + yellow-dot bollard.' },

  { code:'LK', flag:'🇱🇰', name:'Sri Lanka', continent:'Asia', capital:'Colombo', drive:'left', hemi:'north', domain:'.lk', phone:'+94 · Mob 07', currency:'LKR', coverage:'Official Road',
    gens:['3','4'], cars:['low-cam','white-car'], carNote:'Gen 3: blue/white/red stripes (French flag blur!). Gen 4: LOW-CAM w/ wide blur.',
    bollards:['lk-stone-km'], bollardNote:'Rounded white concrete KM stones w/ BLACK BASE.',
    poles:['bw-signpole'], poleNote:'Concrete poles w/ big holes in LOWER half OR pinholes near top + B&W signposts!',
    plates:['wf-yr'], plateNote:'WHITE front / YELLOW rear! 2-letter province code (WP, CP, SP, NP, EP, UP, NW, SG, NC).',
    roadLines:['all-white','yellow-edge'], roadNote:'White lines (yellow outer lines common).',
    chevrons:['black-yellow'], stop:'STOP', street:'Mawatha / Rd', signNote:'Trilingual Sinhala + Tamil + English; black/white striped signposts.',
    scripts:['sinhala','tamil'], scriptInfo:{ label:'Sinhala / Tamil / EN', chars:'අ ආ ඉ ඊ · ශ්‍රී · தமிழ்', sample:'කොළඹ · මාවත · ශ්‍රී ලංකා', note:'Round snail-like Sinhala curls stacked above Tamil.' },
    landscape:'Tropical palms, red soil, tea hills central, colorful tuk-tuks.',
    tells:'SINHALA curls + W/Y plates + black-base KM stones + French-flag car (G3) / low-cam (G4).' },

  { code:'TW', flag:'🇹🇼', name:'Taiwan', continent:'Asia', capital:'Taipei', drive:'right', hemi:'north', domain:'.tw', phone:'+886', currency:'TWD (NT$)', coverage:'Official Road',
    gens:['2','3','4'], cars:['white-car'], carNote:'Gen 2/3/4 white car.',
    bollards:['tw-slim-disc'], bollardNote:'Slim metal stem w/ bright ORANGE circular reflector disc.',
    poles:['tw-stripes'], poleNote:'Slanted yellow/black stripes reaching ALL THE WAY DOWN TO THE GROUND + small blue plate!',
    plates:['us-short'], plateNote:'US-size white plate w/ dot (ABC·1234), NO place name.',
    roadLines:['yellow-center'], roadNote:'Yellow center + white edges (RHT!).',
    chevrons:['black-yellow'], stop:'停', street:'路 / 街', signNote:'Curved red/white road mirrors; blue scooter boxes.',
    scripts:['chinese'], scriptInfo:{ label:'Traditional Chinese', chars:'台 灣 國 語 體 門 路', sample:'台北市 · 中正路 · 停', note:'Dense Traditional Chinese (no Kana like JP!).' },
    landscape:'Scooters everywhere, towering green mountains east, dense concrete cities west.',
    tells:'Pole stripes TO THE GROUND + Trad. Chinese + orange-disc slim bollard + RHT.' },

  { code:'TH', flag:'🇹🇭', name:'Thailand', continent:'Asia', capital:'Bangkok', drive:'left', hemi:'north', domain:'.th', phone:'+66', currency:'Baht (฿)', coverage:'Official Road',
    gens:['3','4'], cars:['white-car','blue-gen4'], carNote:'Gen 3/4 standard.',
    bollards:['th-bw-square'], bollardNote:'Square alternating BLACK & WHITE bollards.',
    poles:['th-pinholes'], poleNote:'SQUARE concrete poles w/ pinholes top-to-bottom (KH = round!).',
    plates:['us-short'], plateNote:'White 2-line (yellow = commercial); province below Thai chars.',
    roadLines:['yellow-center'], roadNote:'Yellow center + white edges (LHT!).',
    chevrons:['black-yellow','yellow-black'], stop:'หยุด', street:'ถนน (Thanon)', signNote:'White signposts w/ black painted base; white Garuda KM stones (1 NW, 2 NE, 3 Central, 4 S).',
    scripts:['thai'], scriptInfo:{ label:'Thai', chars:'ก ข ค ง จ ฉ ช · ถนน', sample:'กรุงเทพมหานคร · หยุด · ซอย', note:'Tall narrow letters w/ small circular loops (vs curvy Khmer).' },
    landscape:'Lush palms, red dirt NE, ornate golden temples, concrete urban shophouses.',
    tells:'THAI script + LHT + square pinhole poles + square B&W bollards + Garuda stones.' },

  { code:'AE', flag:'🇦🇪', name:'UAE', continent:'Asia', capital:'Abu Dhabi', drive:'right', hemi:'north', domain:'.ae', phone:'+971', currency:'AED', coverage:'Official Road',
    gens:['3','4'], cars:['white-car'], carNote:'White-backed car (vs Jordan black rear!).',
    bollards:['none'], bollardNote:'Desert sand curbs & highway barriers.',
    poles:['wood-cross'], poleNote:'Dark brown wooden poles w/ level metal bar & 3 insulators in sand.',
    plates:['us-short'], plateNote:'White w/ black text (Dubai: letter + دبي/DUBAI + digits; Abu Dhabi: red code box).',
    roadLines:['yellow-edge','all-yellow'], roadNote:'White center + YELLOW outer lines (or all yellow).',
    chevrons:['black-yellow'], stop:'STOP', street:'Street / شارع', signNote:'Blue/green modern Arabic + English signs; black/yellow curbs.',
    scripts:['arabic','latin'], scriptInfo:{ label:'Arabic / English', chars:'دبي · أبوظبي · شارع', sample:'دبي · أبوظبي · الإمارات', note:'Check Dubai/Abu Dhabi plate box vs Oman 3-panel yellow!' },
    landscape:'Flat golden desert sand, Burj Khalifa & futuristic skyline, white flat-roofed villas.',
    tells:'White-backed car + Arabic/EN + yellow edges + Abu Dhabi red-box / Dubai plates.' },

  { code:'VN', flag:'🇻🇳', name:'Vietnam', continent:'Asia', capital:'Hanoi', drive:'right', hemi:'north', domain:'.vn', phone:'+84', currency:'Dong (₫)', coverage:'RETURNED · Road (Jun 2025)',
    gens:['3','4'], cars:['blue-gen4','white-car'], carNote:'Official coverage RETURNED June 2025! Older coverage used moped/helmet.',
    bollards:['kh-red-white'], bollardNote:'French-inspired white concrete posts w/ RED top cap.',
    poles:['pl-holes'], poleNote:'Concrete poles w/ see-through holes (lower half or top); dense tangled wires & double poles!',
    plates:['plain-white'], plateNote:'White w/ black rim (30A-123.45). Commercial yellow, government blue.',
    roadLines:['yellow-center','all-white'], roadNote:'Yellow center or white markings (RHT!).',
    chevrons:['black-yellow'], stop:'STOP', street:'Đường / Phố', signNote:'Red-and-white striped signposts in cities; address boards show city/province!',
    scripts:['latin-diacritics'], scriptInfo:{ label:'Vietnamese (Latin)', chars:'Ă Â Đ Ê Ô Ơ Ư · ả ã ạ ễ ệ ộ ợ', sample:'Đường · Phố · Hà Nội · TP.HCM', note:'UNMISTAKABLE stacked double diacritics (ệ, ộ, ử, ẫ)!' },
    landscape:'Motorbikes everywhere, narrow tall tube houses, rice paddies, red soil, lush green karst.',
    tells:'Stacked double diacritics (ộ/ệ/ử) + Đ + red-top bollards + red/white signposts.' },

  // OCEANIA
  { code:'AU', flag:'🇦🇺', name:'Australia', continent:'Oceania', capital:'Canberra', drive:'left', hemi:'south', domain:'.au', phone:'+61', currency:'AUD ($)', coverage:'Official Road',
    gens:['2','3','4'], cars:['white-car','antenna-long'], carNote:'Gen 1–3 antenna, Gen 4 crisp.',
    bollards:['au-flat-red'], bollardNote:'Flexible FLAT white post w/ red front / grey back!',
    poles:['au-stobie','wood-cross'], poleNote:'South Australia = STOBIE (twin steel H-beams + concrete)! NT = rusty metal w/ holes! WA/VIC = trident.',
    plates:['us-short','yellow-plain'], plateNote:'Varies by state: NSW = YELLOW, QLD = maroon text, VIC = blue text + triangle.',
    roadLines:['all-white','yellow-edge','all-yellow'], roadNote:'Mostly all white lines.',
    chevrons:['black-yellow','white-black'], stop:'STOP', street:'Rd / St / Hwy', signNote:'Yellow diamond wildlife signs; Hungry Jack’s = instant Australia!',
    scripts:['latin'], scriptInfo:{ label:'English', chars:'Latin · Give Way · Km', sample:'Sydney · Melbourne · Hungry Jack’s', note:'Yellow "Give Way", "No Standing", state route shields.' },
    landscape:'Red outback soil, eucalyptus trees, vast empty scrub, tin-roof bungalows.',
    tells:'LHT + flat white/red bollard + STOBIE poles (SA) + NSW yellow plates + eucalyptus.' },

  { code:'NZ', flag:'🇳🇿', name:'New Zealand', continent:'Oceania', capital:'Wellington', drive:'left', hemi:'south', domain:'.nz', phone:'+64 · Mob 02', currency:'NZD ($)', coverage:'Official Road',
    gens:['2','3','4'], cars:['white-car','blue-gen4'], carNote:'Gen 2/3 white, Gen 4 blue car.',
    bollards:['nz-red-wrap'], bollardNote:'White post w/ RED band wrapping upper back & side.',
    poles:['cl-groove','wood-cross'], poleNote:'Grooved concrete pole w/ silver "possum band"! Wood poles common rural.',
    plates:['us-short'], plateNote:'White embossed black (ABC123 no space), shorter/taller than EU.',
    roadLines:['yellow-center','yellow-edge','all-white','all-yellow'], roadNote:'Yellow center (or dashed yellow edge) + white outer.',
    chevrons:['black-white','black-yellow'], stop:'STOP', street:'Rd / St / SH', signNote:'Green highway signs w/ RED SH shield; black-on-white chevrons w/ outline.',
    scripts:['latin-diacritics'], scriptInfo:{ label:'English / Māori', chars:'Ā ā · Ē ē · Ī ī · Ō ō · Ū ū', sample:'Auckland · Whanganui · Māori · SH1', note:'Māori macrons & "Wh-", "Ng-", "Te" place names!' },
    landscape:'Emerald rolling sheep hills, tree ferns, dramatic snowy Alps south, corrugated roofs.',
    tells:'LHT + red-wrap bollard + possum-band grooved pole + red SH shields + Māori.' },

  { code:'CX', flag:'🇨🇽', name:'Christmas Island', continent:'Oceania', capital:'Flying Fish Cove', drive:'left', hemi:'south', domain:'.cx', phone:'+61', currency:'AUD ($)', coverage:'Official Road',
    gens:['3'], cars:['pickup'], carNote:'Back tray/rack of white pickup visible (boat + trekker too).',
    bollards:['au-flat-red'], bollardNote:'Australian-style bollards.',
    poles:['wood-cross'], poleNote:'Grey offset crossbar poles.',
    plates:['yellow-plain'], plateNote:'CI + diamond + 4 digits (yellow/white).',
    roadLines:['all-white'], roadNote:'Faded white lines.',
    chevrons:['black-yellow'], stop:'STOP', street:'Rd', signNote:'Yellow street name signs!',
    scripts:['latin'], scriptInfo:{ label:'English', chars:'Latin · "CI" plates', sample:'Flying Fish Cove · Settlement', note:'Australian territory south of Java.' },
    landscape:'Dense tropical rainforest island, satellite dishes, coastal cliffs.',
    tells:'Pickup tray + YELLOW street signs + dense rainforest + LHT.' },

  { code:'GU', flag:'🇬🇺', name:'Guam', continent:'Oceania', capital:'Hagåtña', drive:'right', hemi:'north', domain:'.gu', phone:'+1-671', currency:'USD ($)', coverage:'Official Road',
    gens:['3'], cars:['antenna-long'], carNote:'Long antenna on FRONT-RIGHT of car!',
    bollards:['none'], bollardNote:'Utility boxes by stop signs.',
    poles:['wood-cross'], poleNote:'Thick 8-sided concrete poles (90%+ concrete/steel — separates from CNMI wood!).',
    plates:['us-short'], plateNote:'US-size white: "GUAM U.S.A." / "TANO Y CHAMORRO", grey latte stone.',
    roadLines:['yellow-center'], roadNote:'Yellow center (often studded!).',
    chevrons:['black-yellow'], stop:'STOP', street:'Route / St.', signNote:'US-style signs; painted concrete bus stops.',
    scripts:['latin'], scriptInfo:{ label:'English / Chamorro', chars:'Å å · Ñ ñ (rare)', sample:'Hagåtña · Route 1 · Guam', note:'US English signage + thick concrete poles.' },
    landscape:'Flat tropical island, concrete typhoon-resistant bunkers & bungalows.',
    tells:'Front-right antenna + thick 8-sided CONCRETE poles + US signs + RHT.' },

  { code:'MP', flag:'🇲🇵', name:'N. Mariana Islands', continent:'Oceania', capital:'Saipan', drive:'right', hemi:'north', domain:'.mp', phone:'+1-670', currency:'USD ($)', coverage:'Official Road (Saipan)',
    gens:['3'], cars:['antenna-long'], carNote:'Front-right antenna (similar to Guam).',
    bollards:['none'], bollardNote:'Mile markers w/ FRACTIONS instead of decimals!',
    poles:['wood-cross'], poleNote:'Mostly WOODEN poles w/ white painted base (Guam = concrete!).',
    plates:['us-short'], plateNote:'US-size white: "HAFA ADAI" / "C.N.M.I.-U.S.A." blue serif.',
    roadLines:['yellow-center'], roadNote:'Rare yellow center lines.',
    chevrons:['black-yellow'], stop:'STOP', street:'Route / St.', signNote:'US-style signs; blue street signs.',
    scripts:['latin'], scriptInfo:{ label:'English / Chamorro', chars:'Latin · "Hafa Adai"', sample:'Saipan · Garapan · MP 96950', note:'Fraction mile markers + wooden poles = Saipan!' },
    landscape:'Lush mountainous tropical island (only Saipan covered).',
    tells:'Front-right antenna + WOODEN white-base poles + fraction mile markers.' },
];

// =========================================================================
// AFRICA, NORTH AMERICA & SOUTH AMERICA (33 verified countries/territories)
// =========================================================================
const COUNTRIES_AM_AF = [
  // AFRICA (14)
  { code:'BW', flag:'🇧🇼', name:'Botswana', continent:'Africa', capital:'Gaborone', drive:'left', hemi:'south', domain:'.bw', phone:'+267', currency:'Pula (BWP)', coverage:'Official Road',
    gens:['3'], cars:['white-car'], carNote:'White rear of vehicle often visible.',
    bollards:['none'], bollardNote:'Rare triangular ditch markers.',
    poles:['wood-cross'], poleNote:'Plain wooden poles w/ simple crossbar in dry bush (like ZA).',
    plates:['wf-yr'], plateNote:'WHITE front / YELLOW rear, ALWAYS starts with "B" + 3 digits + 3 letters!',
    roadLines:['yellow-edge'], roadNote:'White center + YELLOW outer lines (occasional triple white center).',
    chevrons:['white-red','black-yellow'], stop:'STOP', street:'Road / Ave', signNote:'A1/A2/A3 highways; striped signposts.',
    scripts:['latin'], scriptInfo:{ label:'English / Setswana', chars:'Latin · Ga- / Ma- / Mo-', sample:'Gaborone · Francistown · Dikgomo', note:'English road signage; Setswana place prefixes.' },
    landscape:'Very flat arid savanna & Kalahari scrubland, red-brown sand shoulders.',
    tells:'LHT + W/Y "B" plates + flat dry savanna + yellow edges.' },

  { code:'SZ', flag:'🇸🇿', name:'Eswatini', continent:'Africa', capital:'Mbabane', drive:'left', hemi:'south', domain:'.sz', phone:'+268', currency:'Lilangeni', coverage:'Official Road',
    gens:['3'], cars:['white-car'], carNote:'Standard Gen 3 car.',
    bollards:['none'], bollardNote:'Rare delineators.',
    poles:['wood-cross'], poleNote:'Dark brown wood poles w/ insulators fixed directly to BOTH sides!',
    plates:['us-short'], plateNote:'Scenic hills plate w/ "SD" prefix (resembles South Africa).',
    roadLines:['yellow-edge','all-yellow'], roadNote:'Yellow outer edges + white/yellow center.',
    chevrons:['black-yellow','white-red'], stop:'STOP', street:'Road / MR', signNote:'MR (Main Road) highway shields.',
    scripts:['latin'], scriptInfo:{ label:'English / siSwati', chars:'Latin · M- / e- / ka-', sample:'Mbabane · Manzini · eSwatini', note:'Place names frequently start with M-, e-, or ka-.' },
    landscape:'Green rolling hills, red earth, clear sunny skies, sugar plantations.',
    tells:'LHT + "MR" shields + side-insulator dark wood poles + green hills.' },

  { code:'GH', flag:'🇬🇭', name:'Ghana', continent:'Africa', capital:'Accra', drive:'right', hemi:'north', domain:'.gh', phone:'+233', currency:'Cedi (₵)', coverage:'Official Road',
    gens:['3'], cars:['roof-rack','tape'], carNote:'INFAMOUS BLACK TAPE wrapped on front-right roof rack bar! (Rare tapeless).',
    bollards:['none'], bollardNote:'Small concrete KM markers occasionally.',
    poles:['wood-cross'], poleNote:'Wood w/ metal crossbar on 2 braces & 3 insulators (RHT vs Kenya LHT!).',
    plates:['us-short','yellow-plain'], plateNote:'Private: BLACK on WHITE w/ small GH flag top-right (commercial YELLOW).',
    roadLines:['all-white'], roadNote:'All white lines (often city only).',
    chevrons:['black-yellow'], stop:'STOP', street:'Road / St.', signNote:'English signage, "Chop Bar" shops, P.O. Box ads.',
    scripts:['latin'], scriptInfo:{ label:'English', chars:'Latin · P.O. Box · Chop Bar', sample:'Accra · Kumasi · Tamale', note:'English dominates; Akan/Twi shop names.' },
    landscape:'Red soil central/east, tropical palms south, savanna north.',
    tells:'Roof rack + BLACK TAPE (front-right) = instant Ghana!' },

  { code:'KE', flag:'🇰🇪', name:'Kenya', continent:'Africa', capital:'Nairobi', drive:'left', hemi:'north', domain:'.ke', phone:'+254', currency:'Shilling (KES)', coverage:'Official Road',
    gens:['3','4'], cars:['snorkel'], carNote:'SNORKEL mounted on front-right side of car (bulky or sleek)!',
    bollards:['none'], bollardNote:'Minimal roadside posts.',
    poles:['wood-cross'], poleNote:'Wood/concrete w/ L-shaped crossbar sticking to one side + skull danger plate.',
    plates:['wf-yr'], plateNote:'WHITE front / YELLOW rear, ALWAYS starts w/ "K" (KAA 123A)!',
    roadLines:['yellow-center'], roadNote:'Yellow center + white outer lines.',
    chevrons:['black-yellow'], stop:'STOP', street:'Road / Ave', signNote:'Ubiquitous green Safaricom / M-PESA ads (vs Uganda yellow MTN!).',
    scripts:['latin'], scriptInfo:{ label:'English / Swahili', chars:'Latin · Barabara · M-PESA', sample:'Nairobi · Mombasa · Safaricom', note:'Green Safaricom ads separate Kenya from Uganda!' },
    landscape:'Red clay soil, acacia savanna, Rift Valley escarpments, matatu minibuses.',
    tells:'LHT + SNORKEL + W/Y "K" plates + green Safaricom/M-PESA ads.' },

  { code:'LS', flag:'🇱🇸', name:'Lesotho', continent:'Africa', capital:'Maseru', drive:'left', hemi:'south', domain:'.ls', phone:'+266', currency:'Loti', coverage:'Official Road',
    gens:['3'], cars:['white-car'], carNote:'Standard Gen 3 car.',
    bollards:['none'], bollardNote:'Rare delineators.',
    poles:['wood-cross'], poleNote:'Simple slightly crooked bare wooden poles.',
    plates:['us-short'], plateNote:'White w/ BLUE text & mokorotlo hat emblem left (letter + 4 digits).',
    roadLines:['yellow-edge'], roadNote:'White center + YELLOW outer lines.',
    chevrons:['white-red','black-yellow'], stop:'STOP', street:'A-road / St.', signNote:'English + Sesotho village signs ("Ha ...").',
    scripts:['latin'], scriptInfo:{ label:'English / Sesotho', chars:'Latin · "Ha " villages', sample:'Maseru · Thaba · Ha Abia', note:'Villages almost universally start with "Ha ".' },
    landscape:'Highland rocky green mountains, virtually ZERO trees, round stone huts (rondavels).',
    tells:'LHT + treeless green highlands + yellow edges + rondavels + "Ha " towns.' },

  { code:'MG', flag:'🇲🇬', name:'Madagascar', continent:'Africa', capital:'Antananarivo', drive:'right', hemi:'south', domain:'.mg', phone:'+261', currency:'Ariary', coverage:'Trekker / Rural',
    gens:['3','trekker'], cars:['trekker'], carNote:'Limited boat, trekker & dirt road coverage.',
    bollards:['none'], bollardNote:'No standardized bollards.',
    poles:['wood-cross'], poleNote:'Square poles w/ V-shaped metal top/lamp.',
    plates:['black-2grp'], plateNote:'BLACK plate w/ white text (4 digits + province letter T, A, F…).',
    roadLines:['all-white','unmarked-concrete'], roadNote:'Mostly dirt or faded white lines.',
    chevrons:['none'], stop:'STOP', street:'Rue', signNote:'French + Malagasy.',
    scripts:['latin'], scriptInfo:{ label:'French / Malagasy', chars:'É È Ç · oa / ia endings', sample:'Antananarivo · Rue · RN', note:'Very long Malagasy words rich in vowels & ts/tr/dr.' },
    landscape:'Giant iconic baobab trees, bright red laterite soil, tropical coastal lagoons.',
    tells:'Giant baobabs + RHT + BLACK plates + French/Malagasy.' },

  { code:'NA', flag:'🇳🇦', name:'Namibia', continent:'Africa', capital:'Windhoek', drive:'left', hemi:'south', domain:'.na', phone:'+264', currency:'NAD / ZAR', coverage:'NEW · Road (Jun 2025)',
    gens:['4'], cars:['pickup','white-car'], carNote:'Added Jun 2025 — Gen 4 white pickup truck!',
    bollards:['none'], bollardNote:'Minimal roadside markers.',
    poles:['wood-cross'], poleNote:'Sparse rural poles across vast desert.',
    plates:['yellow-plain'], plateNote:'ALL YELLOW front & rear! Starts w/ "N", ends w/ town code (W=Windhoek)!',
    roadLines:['yellow-edge'], roadNote:'White center + YELLOW outer lines (southern Africa style).',
    chevrons:['white-red','black-yellow'], stop:'STOP', street:'Str / Rd', signNote:'English (+ German/Afrikaans street history: "Straße" in Swakopmund!).',
    scripts:['latin'], scriptInfo:{ label:'English / Afrikaans / DE', chars:'Latin · "N ... W" plates', sample:'Windhoek · Swakopmund · B1', note:'Unique German heritage town names in Southern Africa!' },
    landscape:'Vast red/orange Namib dunes, gravel desert plains, dry mountains, sparse camel thorn.',
    tells:'LHT + ALL YELLOW "N" plates + white pickup + Jun 2025 Gen 4 + desert.' },

  { code:'NG', flag:'🇳🇬', name:'Nigeria', continent:'Africa', capital:'Abuja', drive:'right', hemi:'north', domain:'.ng', phone:'+234', currency:'Naira (₦)', coverage:'Official Road',
    gens:['3'], cars:['follow-car','roof-rack'], carNote:'FOLLOW CAR behind (police/SUV)! Occasional roof rack.',
    bollards:['none'], bollardNote:'Green/white painted concrete dividers in Abuja.',
    poles:['cl-groove'], poleNote:'Grooved concrete poles w/ few cross steps (often weathered/broken).',
    plates:['ng-green'], plateNote:'White w/ light-GREEN map watermark & green bottom bar (bleeds green blur!).',
    roadLines:['yellow-edge','all-white'], roadNote:'White/yellow markings.',
    chevrons:['black-yellow'], stop:'STOP', street:'Road / St.', signNote:'English signage; state & L.G.A. labels; city-specific taxi colors (Abuja green, Lagos yellow).',
    scripts:['latin'], scriptInfo:{ label:'English', chars:'Latin · L.G.A.', sample:'Abuja · Lagos · Junction', note:'English + state/LGA boards separate NG from Tunisia!' },
    landscape:'Lush tropical green, orange laterite dirt, dense street markets, yellow tuk-tuks/taxis.',
    tells:'RHT + FOLLOW CAR + GREEN plate blur + English + tropical lush.' },

  { code:'RW', flag:'🇷🇼', name:'Rwanda', continent:'Africa', capital:'Kigali', drive:'right', hemi:'south', domain:'.rw', phone:'+250', currency:'RWF', coverage:'Official Road (2022+)',
    gens:['4'], cars:['pickup','blue-gen4'], carNote:'Gen 4 pickup truck / crisp blue car.',
    bollards:['none'], bollardNote:'Clean urban curbs.',
    poles:['wood-cross'], poleNote:'Thin grey metal or wood poles w/ wires fanning out.',
    plates:['wf-yr'], plateNote:'WHITE front / YELLOW rear, ALWAYS starts w/ "R" (RAx 123 A)!',
    roadLines:['yellow-center'], roadNote:'Yellow center + white outer lines (RHT!).',
    chevrons:['black-yellow'], stop:'STOP', street:'KG / KN St.', signNote:'Modern blue street signs coded KG / KN / KK + Avenue number!',
    scripts:['latin'], scriptInfo:{ label:'Kinyarwanda / EN / FR', chars:'Latin · KG / KN / KK', sample:'Kigali · KG 7 Ave · Umuhanda', note:'Crisp Kigali grid codes (KG/KN/KK).' },
    landscape:'Lush steep terraced green hills ("Land of a Thousand Hills"), spotless red-earth roads.',
    tells:'RHT + Gen 4 pickup + W/Y "R" plates + KG/KN signs + lush terraced hills.' },

  { code:'ST', flag:'🇸🇹', name:'São Tomé & Príncipe', continent:'Africa', capital:'São Tomé', drive:'right', hemi:'north', domain:'.st', phone:'+239', currency:'Dobra', coverage:'NEW · Road (Mar 2024)',
    gens:['4'], cars:['pickup','white-car'], carNote:'Added Mar 2024 — Gen 4 official coverage!',
    bollards:['none'], bollardNote:'Sparse island markers.',
    poles:['br-ladder'], poleNote:'Portuguese concrete ladder poles OR wooden w/ BLUE bottom + "CST" letters!',
    plates:['us-short'], plateNote:'Black/white/blue plates w/ STP format.',
    roadLines:['all-white','unmarked-concrete'], roadNote:'Narrow coastal tarmac.',
    chevrons:['white-blue'], stop:'STOP', street:'Rua / Av.', signNote:'Portuguese signage.',
    scripts:['latin-diacritics'], scriptInfo:{ label:'Portuguese', chars:'Ã ã · Õ õ · Ç ç', sample:'São Tomé · Príncipe · Rua', note:'ONLY Portuguese-speaking island nation in Africa on Street View!' },
    landscape:'Lush volcanic equatorial peaks, coconut palms, pastel Portuguese colonial towns.',
    tells:'Portuguese in Africa + blue-bottom CST poles + Mar 2024 Gen 4 + palms.' },

  { code:'SN', flag:'🇸🇳', name:'Senegal', continent:'Africa', capital:'Dakar', drive:'right', hemi:'north', domain:'.sn', phone:'+221', currency:'CFA Franc', coverage:'Official Road',
    gens:['3'], cars:['roof-rack','sky-rifts'], carNote:'Bare ROOF RACK (no tape!) + dramatic SKY RIFTS across sky!',
    bollards:['none'], bollardNote:'Concrete roadside waystones w/ route # & distances.',
    poles:['fr-ladder-blue'], poleNote:'French-style concrete ladder poles & curved 3-insulator tops (in dry Sahel!).',
    plates:['blue-no-stars'], plateNote:'2019+: white w/ blue band (flag + SN). Older: white on solid blue!',
    roadLines:['all-white'], roadNote:'All white lines.',
    chevrons:['black-yellow'], stop:'STOP', street:'Rue / Avenue', signNote:'French signage ("Boutique", "Pharmacie", "RN").',
    scripts:['latin-diacritics'], scriptInfo:{ label:'French / Wolof', chars:'É È Ê Ç · Ñ', sample:'Dakar · Rue · Avenue · Boutique', note:'French + Sahel savanna + sky rifts = instant Senegal.' },
    landscape:'Sandy dry Sahel scrub, baobabs, dusty beige towns, unfinished concrete buildings.',
    tells:'Bare ROOF RACK + SKY RIFTS + French + French poles in dry Sahel.' },

  { code:'ZA', flag:'🇿🇦', name:'South Africa', continent:'Africa', capital:'Pretoria', drive:'left', hemi:'south', domain:'.za', phone:'+27 · 082 mob', currency:'Rand (R)', coverage:'Official Road',
    gens:['2','3','4'], cars:['blue-gen4','white-car'], carNote:'First African country w/ Gen 4 sky-blue car! Also Gen 2/3 white.',
    bollards:['none'], bollardNote:'Narrow red-and-white vertical chevrons on curves (NO AU flat red bollard!).',
    poles:['za-bird'], poleNote:'Wooden "BIRD POLES" (row of thin white insulators); A-top = W. Cape; trident = KZN!',
    plates:['us-short'], plateNote:'Long white plates varying by province: GP = blue text + Gauteng crest; W. Cape = CA 123-456.',
    roadLines:['yellow-edge','red-edge'], roadNote:'White center + YELLOW outer lines (rare RED outer lines!).',
    chevrons:['white-red','white-black'], stop:'STOP', street:'Road / Straat', signNote:'Green/brown directional signs; R and M route numbers.',
    scripts:['latin'], scriptInfo:{ label:'English / Afrikaans', chars:'Latin · Straat / Weg / Pad', sample:'Johannesburg · Dorp · Berg · Stop', note:'Dutch-like Afrikaans ("Rivier", "Berg", "Straat").' },
    landscape:'Diverse: lush Garden Route, dry Karoo scrub, flat Highveld, walled suburban estates.',
    tells:'LHT + BIRD POLES + yellow edges + R/M signs + Afrikaans + Gen 4 blue car.' },

  { code:'TN', flag:'🇹🇳', name:'Tunisia', continent:'Africa', capital:'Tunis', drive:'right', hemi:'north', domain:'.tn', phone:'+216', currency:'Dinar', coverage:'Official Road',
    gens:['3'], cars:['follow-car'], carNote:'FOLLOW CAR behind (olive/silver/police)!',
    bollards:['none'], bollardNote:'Sparse painted curbs.',
    poles:['wood-cross'], poleNote:'Metal lattice poles most common; plain concrete w/ bundled wires.',
    plates:['black-2grp'], plateNote:'BLACK plate w/ white chars & Arabic "تونس" between digits!',
    roadLines:['all-white'], roadNote:'All white lines.',
    chevrons:['black-yellow'], stop:'STOP', street:'Rue / شارع', signNote:'Arabic + French paired on almost every sign & storefront.',
    scripts:['arabic','latin'], scriptInfo:{ label:'Arabic / French', chars:'ا ب ت · Rue / Avenue', sample:'تونس · شارع · Pharmacie', note:'Arabic + French + follow car + black plates!' },
    landscape:'White Mediterranean flat-roofed buildings, olive groves, sandy Saharan interior.',
    tells:'FOLLOW CAR + BLACK plates + Arabic/French + dry Mediterranean.' },

  { code:'UG', flag:'🇺🇬', name:'Uganda', continent:'Africa', capital:'Kampala', drive:'left', hemi:'north', domain:'.ug', phone:'+256', currency:'Shilling', coverage:'Official Road',
    gens:['3'], cars:['white-car'], carNote:'Visible WHITE front truck hood & side mirrors!',
    bollards:['none'], bollardNote:'Minimal roadside posts.',
    poles:['wood-cross'], poleNote:'Wood w/ double crossbars; double poles on main Kampala roads.',
    plates:['wf-yr'], plateNote:'Classic WHITE front / YELLOW rear starting w/ "U" (2025+ digital UA 001AA).',
    roadLines:['yellow-center','all-white'], roadNote:'Mixed white/yellow lines.',
    chevrons:['black-yellow'], stop:'STOP', street:'Road / Ave', signNote:'Ubiquitous YELLOW MTN Mobile Money ads (vs Kenya green Safaricom!).',
    scripts:['latin'], scriptInfo:{ label:'English / Luganda', chars:'Latin · MTN · Plot / Rd', sample:'Kampala · MTN Mobile Money', note:'Yellow MTN ads separate Uganda from Kenya!' },
    landscape:'Lush red clay dirt, Kampala hills, national park safari tracks.',
    tells:'LHT + visible WHITE hood/mirrors + yellow MTN ads + W/Y "U" plates.' },

  // NORTH AMERICA (10)
  { code:'BM', flag:'🇧🇲', name:'Bermuda', continent:'North America', capital:'Hamilton', drive:'left', hemi:'north', domain:'.bm', phone:'+1-441', currency:'BMD ($)', coverage:'Official Road',
    gens:['3'], cars:['white-car'], carNote:'Gen 3 island coverage.',
    bollards:['none'], bollardNote:'Stone walls hug narrow roads.',
    poles:['wood-cross'], poleNote:'Plain wooden poles.',
    plates:['us-short'], plateNote:'Short oblong plain white w/ 5 black digits (T=taxi, L=truck).',
    roadLines:['all-white'], roadNote:'Narrow white markings (LHT!).',
    chevrons:['black-yellow'], stop:'STOP', street:'Road / Lane', signNote:'English signage, speed limit 35 km/h (very slow!).',
    scripts:['latin'], scriptInfo:{ label:'English', chars:'Latin · 35 km/h', sample:'Hamilton · St. George’s', note:'Pastel houses w/ white stepped limestone roofs!' },
    landscape:'Unmistakable pastel-painted cottages w/ white ridged limestone rainwater roofs, turquoise water.',
    tells:'LHT + white stepped limestone roofs + pastel walls + 5-digit white plates.' },

  { code:'CA', flag:'🇨🇦', name:'Canada', continent:'North America', capital:'Ottawa', drive:'right', hemi:'north', domain:'.ca', phone:'+1', currency:'CAD ($)', coverage:'Official Road',
    gens:['2','3','4'], cars:['white-car','blue-gen4'], carNote:'Gen 2/3/4.',
    bollards:['none'], bollardNote:'Orange/yellow reflectors on wooden posts in snowy zones.',
    poles:['wood-cross'], poleNote:'Wood w/ 1 raised insulator top (Ontario: 2 sides + 1 top!).',
    plates:['us-short'], plateNote:'US-size varies by province (Ontario white/blue; rear-only in most provinces!).',
    roadLines:['yellow-center','double-yellow'], roadNote:'Often SINGLE yellow dashed/solid center (vs US double yellow!).',
    chevrons:['black-yellow'], stop:'ARRÊT', street:'Street / Rue', signNote:'"MAXIMUM" speed signs (vs US "SPEED LIMIT")! "ARRÊT" in Quebec; bilingual EN/FR in QC/NB.',
    scripts:['latin','latin-diacritics'], scriptInfo:{ label:'English / French', chars:'É È Ê Ç · ARRÊT', sample:'MAXIMUM · Street / Rue · Autoroute', note:'"MAXIMUM" (km/h) instantly separates CA from US (mph)!' },
    landscape:'Boreal evergreens, vast prairies, Rocky Mountains west, Maritime bays east.',
    tells:'"MAXIMUM" speed signs + single yellow center + Quebec ARRÊT + provinces.' },

  { code:'CR', flag:'🇨🇷', name:'Costa Rica', continent:'North America', capital:'San José', drive:'right', hemi:'north', domain:'.cr', phone:'+506', currency:'Colón (₡)', coverage:'NEW · Road (Aug 2025)',
    gens:['4'], cars:['pickup','white-car'], carNote:'Added Aug 2025 — Gen 4 official road coverage!',
    bollards:['none'], bollardNote:'Occasional yellow/black markers.',
    poles:['wood-cross'], poleNote:'Round concrete poles w/ long silver insulators: 1 LEFT, 2 RIGHT on lower crossbar!',
    plates:['us-short'], plateNote:'US-size white w/ blue text, "COSTA RICA" + flag top (ABC-123).',
    roadLines:['yellow-center'], roadNote:'Yellow center + white edges.',
    chevrons:['black-yellow'], stop:'ALTO', street:'Calle / Av.', signNote:'Spanish w/ "ALTO" stop sign; "CEDA" yield.',
    scripts:['latin-diacritics'], scriptInfo:{ label:'Spanish', chars:'Ñ ñ · Á É Í Ó Ú', sample:'ALTO · San José · Provincia', note:'Check 1-left/2-right round concrete poles vs MX/PA/GT!' },
    landscape:'Lush tropical cloud forests, volcanic peaks, coffee plantations, corrugated metal roofs.',
    tells:'Aug 2025 Gen 4 + ALTO + 1-left/2-right round concrete poles + blue-text CR plates.' },

  { code:'CW', flag:'🇨🇼', name:'Curaçao', continent:'North America', capital:'Willemstad', drive:'right', hemi:'north', domain:'.cw', phone:'+599', currency:'ANG', coverage:'Official Road',
    gens:['3'], cars:['roof-rack','black-car'], carNote:'Visible ROOF RACK w/ black bar.',
    bollards:['none'], bollardNote:'Minimal roadside markers.',
    poles:['wood-cross'], poleNote:'Wood painted WHITE for bottom 2m w/ 3 alternating insulators.',
    plates:['us-short'], plateNote:'White w/ black text, flag + CURAÇAO top, colorful Punda houses graphic.',
    roadLines:['all-white'], roadNote:'All white lines (European-influenced).',
    chevrons:['black-yellow'], stop:'STOP', street:'-straat / Weg', signNote:'Dutch + Papiamentu signs!',
    scripts:['latin-diacritics'], scriptInfo:{ label:'Dutch / Papiamentu', chars:'Ç · -straat / Weg', sample:'Willemstad · Kaya · Bida', note:'Dutch "-straat" + colorful Caribbean architecture!' },
    landscape:'Dry cactus desert scrub, turquoise Caribbean coves, bright pastel Dutch gables.',
    tells:'Roof rack + Dutch "-straat" in Caribbean + pastel Punda + white-bottom poles.' },

  { code:'DO', flag:'🇩🇴', name:'Dominican Republic', continent:'North America', capital:'Santo Domingo', drive:'right', hemi:'north', domain:'.do', phone:'+1-809', currency:'DOP', coverage:'Official Road (2 cities)',
    gens:['3'], cars:['roof-rack','black-car'], carNote:'Black roof rack w/ thick BLACK RUBBER strips on bars!',
    bollards:['none'], bollardNote:'Minimal markers.',
    poles:['wood-cross'], poleNote:'Square concrete w/ upside-down L top (black/purple mark = Santo Domingo).',
    plates:['us-short'], plateNote:'REAR PLATE ONLY; yellow fading to white at bottom ("REP. DOMINICANA").',
    roadLines:['yellow-center'], roadNote:'Yellow center + white edges.',
    chevrons:['black-yellow'], stop:'PARE', street:'Calle / Av.', signNote:'Uses South American "PARE" (NOT "ALTO")! Only Santo Domingo & Santiago covered.',
    scripts:['latin'], scriptInfo:{ label:'Spanish', chars:'Ñ ñ · PARE', sample:'PARE · Santo Domingo · Santiago', note:'ONLY Caribbean country using PARE + black rubber roof rack!' },
    landscape:'Dense palm-lined Caribbean avenues, colorful storefronts.',
    tells:'Black-rubber ROOF RACK + "PARE" + rear-only yellow-fade plate + Santo Domingo/Santiago.' },

  { code:'GL', flag:'🇬🇱', name:'Greenland', continent:'North America', capital:'Nuuk', drive:'right', hemi:'north', domain:'.gl', phone:'+299', currency:'DKK', coverage:'Official Road / Trek',
    gens:['3','trekker'], cars:['pickup','trekker'], carNote:'Snowmobile, boat, quad, pickup & trekker coverage.',
    bollards:['none'], bollardNote:'Orange snow sticks.',
    poles:['none'], poleNote:'Rare steel lattice lamp posts bolted to bare rock.',
    plates:['dk-red-rim'], plateNote:'Danish-style white w/ red border, starts w/ "GL" (no EU band).',
    roadLines:['unmarked-concrete'], roadNote:'Sparse gravel/snow roads in isolated towns.',
    chevrons:['black-yellow'], stop:'STOP', street:'-q / -g', signNote:'Danish + Greenlandic.',
    scripts:['latin-diacritics'], scriptInfo:{ label:'Greenlandic / Danish', chars:'Æ Ø Å · qq / kk clusters', sample:'Nuuk · Ilulissat · Aqqut', note:'Long Inuit words packed w/ double vowels & qq/kk.' },
    landscape:'Icebergs, fjords, bare granite rock, bright red/blue/yellow wooden houses, zero trees.',
    tells:'Colorful wooden town on icy rock + Inuit words + GL red-rim plates.' },

  { code:'GT', flag:'🇬🇹', name:'Guatemala', continent:'North America', capital:'Guatemala City', drive:'right', hemi:'north', domain:'.gt', phone:'+502 · 2=City', currency:'Quetzal', coverage:'Official Road',
    gens:['3'], cars:['roof-rack'], carNote:'Visible ROOF RACK across entire country!',
    bollards:['none'], bollardNote:'Rare roadside posts.',
    poles:['gt-paint'], poleNote:'Unmistakable poles painted PINK, GREEN, or BOTH (fully green = SE)!',
    plates:['us-short'], plateNote:'Blue top strip (2021+), "CENTRO AMÉRICA" below, no space (P123ABC).',
    roadLines:['yellow-center'], roadNote:'Yellow center + white edges.',
    chevrons:['black-yellow'], stop:'ALTO', street:'Calle / Av.', signNote:'"ALTO" stop sign; numbered city "Zona" addresses. 8-digit phone: 2=City, 3/4/5=Mobile, 7=Rural.',
    scripts:['latin'], scriptInfo:{ label:'Spanish', chars:'Ñ ñ · ALTO · Zona', sample:'ALTO · Ciudad de Guatemala · Zona', note:'Spanish + ALTO + pink/green poles + roof rack!' },
    landscape:'Volcanic mountains, colorful chicken buses, lush highlands, Maya towns.',
    tells:'ROOF RACK + PINK/GREEN painted poles + ALTO + blue-top plate.' },

  { code:'MX', flag:'🇲🇽', name:'Mexico', continent:'North America', capital:'Mexico City', drive:'right', hemi:'north', domain:'.mx', phone:'+52', currency:'Peso (MX$)', coverage:'Official Road',
    gens:['3','4'], cars:['white-car','blue-gen4','antenna-long'], carNote:'Gen 3 white/antenna, Gen 4 blue car.',
    bollards:['mx-cigarette'], bollardNote:'Slim white cigarette-shaped post w/ black base & yellow back.',
    poles:['cl-groove','wood-cross'], poleNote:'8-sided concrete poles (stamped letters/numbers)! Insulators hang below bar in Yucatán.',
    plates:['us-short'], plateNote:'US-size state designs, "México" bottom (ABC-12-34).',
    roadLines:['yellow-center','yellow-edge'], roadNote:'Yellow center + white edges (occasional yellow outer).',
    chevrons:['black-yellow'], stop:'ALTO', street:'Calle / Av.', signNote:'"ALTO" stop sign + "TOPES" (speed bumps)!',
    scripts:['latin-diacritics'], scriptInfo:{ label:'Spanish', chars:'Ñ ñ · ALTO · TOPES', sample:'ALTO · Calle · Colonia · México', note:'"ALTO" + "TOPES" + 8-sided concrete poles.' },
    landscape:'Cacti & arid desert north, lush Yucatán jungle, colorful stucco walls, OXXO convenience stores.',
    tells:'"ALTO" + 8-sided concrete poles + OXXO + cigarette bollard + "TOPES".' },

  { code:'PA', flag:'🇵🇦', name:'Panama', continent:'North America', capital:'Panama City', drive:'right', hemi:'north', domain:'.pa', phone:'+507', currency:'USD / Balboa', coverage:'Official Road (2023+)',
    gens:['4'], cars:['pickup','white-car'], carNote:'Gen 4 official coverage!',
    bollards:['none'], bollardNote:'Minimal roadside markers.',
    poles:['wood-cross'], poleNote:'Round concrete w/ painted blue/white/red numbers.',
    plates:['us-short'], plateNote:'REAR PLATE ONLY (no front plate!), white w/ light-blue top "PANAMA".',
    roadLines:['yellow-center'], roadNote:'Yellow center + white edges.',
    chevrons:['black-yellow'], stop:'ALTO', street:'Calle / Av.', signNote:'"ALTO" stop sign; "Corregimiento" admin districts.',
    scripts:['latin'], scriptInfo:{ label:'Spanish', chars:'Ñ ñ · ALTO', sample:'ALTO · Ciudad de Panamá · Avenida', note:'Check rear-only plate & lush equatorial jungle.' },
    landscape:'Lush humid tropics, Panama City skyline, rolling green hills.',
    tells:'Gen 4 + REAR-ONLY plate + ALTO + lush equatorial tropics.' },

  { code:'PR', flag:'🇵🇷', name:'Puerto Rico', continent:'North America', capital:'San Juan', drive:'right', hemi:'north', domain:'.pr', phone:'+1-787', currency:'USD ($)', coverage:'Official Road',
    gens:['3'], cars:['antenna-long','white-car'], carNote:'Gen 3 antenna/car.',
    bollards:['none'], bollardNote:'Minimal markers.',
    poles:['gt-paint'], poleNote:'Square/round concrete town poles often painted bright orange/white/blue!',
    plates:['us-short'], plateNote:'US-size white "Isla del Encanto" (REAR ONLY on most cars!).',
    roadLines:['yellow-center'], roadNote:'Yellow center + white edges.',
    chevrons:['black-yellow'], stop:'PARE', street:'Calle / Carr.', signNote:'US-style signs IN SPANISH! Uses "PARE" (NOT ALTO) + "PARE / CEDO".',
    scripts:['latin-diacritics'], scriptInfo:{ label:'Spanish / English', chars:'Ñ ñ · PARE · Carr.', sample:'PARE · San Juan · Isla del Encanto', note:'US signs + PARE + Spanish speed limits (km/h or mph mix)!' },
    landscape:'Lush Caribbean hills, colorful colonial Old San Juan, palm highways.',
    tells:'US-style signs w/ "PARE" + rear-only PR plates + painted concrete poles.' },

  { code:'US', flag:'🇺🇸', name:'United States', continent:'North America', capital:'Washington, D.C.', drive:'right', hemi:'north', domain:'.us', phone:'+1', currency:'USD ($)', coverage:'Official Road',
    gens:['2','3','4'], cars:['white-car','blue-gen4'], carNote:'Gen 2/3/4.',
    bollards:['none'], bollardNote:'Reflector stakes in snowy states.',
    poles:['wood-cross'], poleNote:'Wooden poles w/ transformers & 1 raised insulator (3 yellow stripes = California!).',
    plates:['us-short'], plateNote:'50 state designs; ~17–20 states require NO front plate!',
    roadLines:['double-yellow','yellow-center'], roadNote:'Signature DOUBLE yellow center + solid white edge lines!',
    chevrons:['black-yellow'], stop:'STOP', street:'St / Ave / Rd', signNote:'"SPEED LIMIT" (imperial MPH!), red/blue Interstate shields, green street signs.',
    scripts:['latin'], scriptInfo:{ label:'English', chars:'Latin · MPH · Center / Xing', sample:'SPEED LIMIT · Interstate · Exit', note:'American spelling + MPH + "SPEED LIMIT".' },
    landscape:'Yellow school buses, wide suburban lawns, strip malls, huge pickup trucks.',
    tells:'DOUBLE yellow center + "SPEED LIMIT" (MPH) + Interstate shields + yellow school buses.' },

  // SOUTH AMERICA (9)
  { code:'AR', flag:'🇦🇷', name:'Argentina', continent:'South America', capital:'Buenos Aires', drive:'right', hemi:'south', domain:'.ar', phone:'+54 · 15 mob', currency:'Peso ($)', coverage:'Official Road',
    gens:['3','4'], cars:['black-car'], carNote:'Smooth BLACK Google car (shared w/ Uruguay)!',
    bollards:['none'], bollardNote:'National route (RN) concrete KM markers.',
    poles:['ar-arms'], poleNote:'Round concrete w/ 3 arms on ALTERNATING sides; wooden A-frames (only AR in S. Am.!).',
    plates:['mercosur','black-2grp'], plateNote:'Mercosur blue-top OR older WHITE-on-BLACK (leaves distinct black blur dot!).',
    roadLines:['yellow-center','all-white'], roadNote:'Yellow or white center lines.',
    chevrons:['red-white','white-red'], stop:'PARE', street:'Av. / Calle', signNote:'ONLY South American country w/ RED-ON-WHITE chevrons! Distinctive urban street signs.',
    scripts:['latin-diacritics'], scriptInfo:{ label:'Spanish (Rioplatense)', chars:'Ñ ñ · PARE · "Vos" slang', sample:'PARE · Avenida · Ruta Nacional', note:'Red-on-white chevrons + black plate dot + "Vos" (Venite, Elegí).' },
    landscape:'Flat pampas east, dry Andes west, Parana pines NE, windswept Patagonia south.',
    tells:'BLACK car + black-dot old plates + RED/WHITE chevrons + alternating-arm poles.' },

  { code:'BO', flag:'🇧🇴', name:'Bolivia', continent:'South America', capital:'La Paz / Sucre', drive:'right', hemi:'south', domain:'.bo', phone:'+591', currency:'Boliviano', coverage:'Official Road',
    gens:['3'], cars:['white-car'], carNote:'Gen 3 WHITE Google car.',
    bollards:['none'], bollardNote:'Rare roadside markers.',
    poles:['wood-cross'], poleNote:'Very crooked raw-trunk wooden poles (esp. east) or round concrete.',
    plates:['us-short'], plateNote:'US-size white w/ blue text, flag top-left, 1234ABC.',
    roadLines:['yellow-center','all-white'], roadNote:'Yellow or white center lines.',
    chevrons:['black-yellow'], stop:'PARE', street:'Av. / Calle', signNote:'Spanish w/ "PARE" & indigenous Quechua/Aymara names.',
    scripts:['latin'], scriptInfo:{ label:'Spanish / Quechua / Aymara', chars:'Ñ ñ · PARE', sample:'PARE · La Paz · Cochabamba', note:'Unpainted terracotta brick walls + white car.' },
    landscape:'High flat dry Altiplano plateaus, unpainted red brick buildings, crisp deep blue sky.',
    tells:'WHITE car + unpainted red brick + flat Altiplano + crooked tree-trunk poles.' },

  { code:'BR', flag:'🇧🇷', name:'Brazil', continent:'South America', capital:'Brasília', drive:'right', hemi:'south', domain:'.br', phone:'+55 · 2-digit DDD', currency:'Real (R$)', coverage:'Official Road',
    gens:['3','4'], cars:['white-car','blue-gen4'], carNote:'Gen 3 white, Gen 4 blue car.',
    bollards:['none'], bollardNote:'Rare white/red markers.',
    poles:['br-ladder'], poleNote:'Flat-sided concrete LADDER poles (long deep steps below, small holes above!).',
    plates:['mercosur'], plateNote:'Mercosur blue-top BRASIL (ABC1D23) or older grey plates w/ city name.',
    roadLines:['yellow-center','all-white'], roadNote:'Yellow center (double yellow on highways).',
    chevrons:['yellow-black','black-yellow'], stop:'PARE', street:'Rua / Avenida', signNote:'BLACK backs on ALL official road signs! 2-digit phone DDD (11 SP, 21 Rio, 31 MG, 41 PR, 51 RS, 61 DF, 71 BA, 81 PE, 85 CE, 91 PA).',
    scripts:['latin-diacritics'], scriptInfo:{ label:'Portuguese', chars:'Ã ã · Õ õ · Ç ç · Ê Ô', sample:'PARE · Rua · São Paulo · Atenção', note:'ONLY Portuguese-speaking country in South America!' },
    landscape:'Red clay earth everywhere, tropical palms, eastern half heavily covered.',
    tells:'PORTUGUESE + BLACK sign backs + BR ladder poles + red soil + DDD codes.' },

  { code:'CL', flag:'🇨🇱', name:'Chile', continent:'South America', capital:'Santiago', drive:'right', hemi:'south', domain:'.cl', phone:'+56', currency:'Peso ($)', coverage:'Official Road',
    gens:['3','4'], cars:['white-car'], carNote:'Gen 3 white car; Gen 4 updating.',
    bollards:['none'], bollardNote:'Rare markers.',
    poles:['cl-groove'], poleNote:'Square concrete w/ LONG vertical groove & few holes top (Atacama = yellow paint).',
    plates:['us-short'], plateNote:'White w/ black (SF·LG 43 dot-separated pairs); orange = taxis.',
    roadLines:['all-white','yellow-center','yellow-edge','all-yellow'], roadNote:'ALL WHITE lines on most roads (rare in South America!).',
    chevrons:['black-yellow'], stop:'PARE', street:'Av. / Calle', signNote:'Horizontal wooden directional signs; "Región / Comuna" markers.',
    scripts:['latin'], scriptInfo:{ label:'Spanish', chars:'Ñ ñ · PARE · Comuna', sample:'PARE · Avenida · Región · Santiago', note:'All-white lines + dot-separated plates.' },
    landscape:'Driest Atacama desert north, vineyards central, wet green fjords south.',
    tells:'ALL WHITE lines in S. Am. + GROOVED concrete poles + white car + Atacama.' },

  { code:'CO', flag:'🇨🇴', name:'Colombia', continent:'South America', capital:'Bogotá', drive:'right', hemi:'north', domain:'.co', phone:'+57', currency:'Peso ($)', coverage:'Official Road',
    gens:['3','4'], cars:['white-car','antenna-long'], carNote:'Gen 3 white/antenna (rare compass glitch!).',
    bollards:['none'], bollardNote:'Rare markers.',
    poles:['wood-cross'], poleNote:'Yellow/black or orange/black painted bands + 8-sided concrete (rare in S. Am.!).',
    plates:['yellow-plain'], plateNote:'ALL YELLOW front & rear on every private car! Taxis paint plates unblurred on sides!',
    roadLines:['yellow-center','yellow-edge'], roadNote:'Yellow center + white edges (yellow edges rare).',
    chevrons:['black-yellow'], stop:'PARE', street:'Calle / Carrera', signNote:'Signature CROSS-shaped metal brackets on the BACK of road signs! "Calle" (Cl) crosses "Carrera" (Cra).',
    scripts:['latin'], scriptInfo:{ label:'Spanish', chars:'Ñ ñ · Calle / Carrera', sample:'PARE · Cl. · Cra. · Bogotá', note:'Yellow plates + cross sign backs = instant Colombia!' },
    landscape:'Lush emerald tropical Andes, red brick cities, yellow taxis.',
    tells:'ALL YELLOW plates + CROSS sign backs + yellow/black poles + Cl/Cra.' },

  { code:'EC', flag:'🇪🇨', name:'Ecuador', continent:'South America', capital:'Quito', drive:'right', hemi:'south', domain:'.ec', phone:'+593', currency:'USD ($)', coverage:'Official Road',
    gens:['3'], cars:['white-car','antenna-long'], carNote:'Gen 3 white car w/ antenna.',
    bollards:['ec-two-rings'], bollardNote:'White post w/ TWO bright red bands/reflectors (round or flat).',
    poles:['ec-steps'], poleNote:'Concrete ladder pole packed w/ MANY small steps!',
    plates:['us-short'], plateNote:'Silver-white (orange = commercial/taxi, gold = gov). First letter = province (P=Pichincha, G=Guayas).',
    roadLines:['yellow-center'], roadNote:'Yellow center + white edges.',
    chevrons:['black-yellow'], stop:'PARE', street:'Av. / Calle', signNote:'Spanish w/ "PARE" & "Cantón / Parroquia".',
    scripts:['latin'], scriptInfo:{ label:'Spanish', chars:'Ñ ñ · PARE · Parroquia', sample:'PARE · Quito · Guayaquil · Cantón', note:'Check white plates (vs CO yellow) & many-step ladder poles!' },
    landscape:'Lush Andean valleys, banana/palm coastal lowlands, terracotta walls.',
    tells:'MANY-STEP ladder poles + 2-red-ring bollards + orange taxi plates.' },

  { code:'PY', flag:'🇵🇾', name:'Paraguay', continent:'South America', capital:'Asunción', drive:'right', hemi:'south', domain:'.py', phone:'+595', currency:'Guaraní (₲)', coverage:'NEW · Road (Nov 2025)',
    gens:['4'], cars:['blue-gen4','white-car'], carNote:'Added Nov 2025 — crisp Gen 4 official road coverage!',
    bollards:['none'], bollardNote:'Minimal markers.',
    poles:['br-ladder'], poleNote:'Brazilian-style ladder pole w/ WHITE PAINT at bottom (sometimes flag!).',
    plates:['mercosur'], plateNote:'Mercosur blue-top plate (2019+); older white plates w/ RED characters still common!',
    roadLines:['yellow-center'], roadNote:'Yellow center + white edges.',
    chevrons:['black-yellow'], stop:'PARE', street:'Av. / Calle', signNote:'Spanish + Guaraní place names!',
    scripts:['latin-diacritics'], scriptInfo:{ label:'Spanish / Guaraní', chars:'Ñ ñ · Ỹ ỹ · Ẽ ẽ · PARE', sample:'PARE · Asunción · Departamento', note:'Older RED-text plates & Guaraní names separate PY from AR/BR!' },
    landscape:'Red dirt roads, flat Gran Chaco scrub west, green rolling east.',
    tells:'Nov 2025 Gen 4 + ladder poles w/ WHITE base + red-text / Mercosur PY plates.' },

  { code:'PE', flag:'🇵🇪', name:'Peru', continent:'South America', capital:'Lima', drive:'right', hemi:'south', domain:'.pe', phone:'+51', currency:'Sol (S/)', coverage:'Official Road',
    gens:['3'], cars:['white-car','black-car'], carNote:'White OR black car w/ NO antenna.',
    bollards:['mx-cigarette'], bollardNote:'Slim white cigarette-shaped bollards (sometimes black stripes).',
    poles:['bw-signpole'], poleNote:'B&W striped signposts; black/yellow painted pole bases; protruding electric meters on walls!',
    plates:['us-short'], plateNote:'White w/ flag top-left (3 chars - 3 digits).',
    roadLines:['yellow-center','all-white'], roadNote:'Yellow or white center lines.',
    chevrons:['black-yellow'], stop:'PARE', street:'Av. / Jirón (Jr.)', signNote:'"Jirón" (Jr.) street name = classic Peru! Yellow diamond warnings.',
    scripts:['latin'], scriptInfo:{ label:'Spanish', chars:'Ñ ñ · Jirón (Jr.)', sample:'PARE · Jirón · Lima · Perú', note:'"Jr." / "Jirón" + black/white signposts!' },
    landscape:'Dry terraced Andes, dusty coastal desert, unpainted brick, mototaxis.',
    tells:'B&W striped signposts + "Jirón (Jr.)" + dry Andes + protruding meters.' },

  { code:'UY', flag:'🇺🇾', name:'Uruguay', continent:'South America', capital:'Montevideo', drive:'right', hemi:'south', domain:'.uy', phone:'+598', currency:'Peso ($U)', coverage:'Official Road',
    gens:['3'], cars:['black-car'], carNote:'Smooth BLACK Google car (shared w/ Argentina!).',
    bollards:['none'], bollardNote:'White flat top reflector posts.',
    poles:['ar-arms'], poleNote:'TRIDENT poles w/ 3 upright insulators + WHITE-painted wooden poles (vs AR)!',
    plates:['mercosur'], plateNote:'Mercosur blue-top URUGUAY or older plain white "URUGUAY".',
    roadLines:['yellow-center','all-white'], roadNote:'Mix of yellow & white center lines (dual white+yellow common!).',
    chevrons:['black-yellow'], stop:'PARE', street:'Calle / Bv.', signNote:'Yellow chevrons (Argentina uses RED/WHITE!). RN shields.',
    scripts:['latin'], scriptInfo:{ label:'Spanish', chars:'Ñ ñ · PARE · Bulevar', sample:'PARE · Montevideo · Ruta · Depto.', note:'Separate from AR via yellow chevrons, trident poles & white wood.' },
    landscape:'Lush wet green rolling grasslands, coastal resort towns, tidy small farms.',
    tells:'BLACK car + wet green grasslands + TRIDENT upright poles + white wood poles.' },
];

const COUNTRIES = [...COUNTRIES_EU, ...COUNTRIES_ASIA_OC, ...COUNTRIES_AM_AF];
const COUNTRY_SCRIPTS = Object.fromEntries(COUNTRIES.map(c => [c.code, c.scriptInfo]));

// === FLAG IDENTIFIERS (vector SVGs from flag-icons, MIT License) ===
function flagImg(code, size = "sm", alt = "") {
  const cc = String(code || "").toLowerCase();
  const dims = {
    xs: [18, 14, "rounded-[2px]"],
    sm: [24, 18, "rounded-[3px]"],
    md: [34, 26, "rounded-[4px]"],
    lg: [64, 48, "rounded-md"],
    xl: [96, 72, "rounded-lg"],
  };
  const [w, h, r] = dims[size] || dims.sm;
  const label = String(alt || code || "").replace(/"/g, "&quot;");
  const src = (typeof window !== "undefined" && window.__GEOCLUE_FLAGS && window.__GEOCLUE_FLAGS[cc])
    ? window.__GEOCLUE_FLAGS[cc]
    : `./flags/${cc}.svg`;
  return `<img src="${src}" width="${w}" height="${h}" alt="${label}" loading="lazy" class="inline-block shrink-0 object-cover ${r} border border-black/20 align-middle" />`;
}

const FLAG_NOTES = {
  AD: "Vertical blue–yellow–red with central golden coat of arms (vs RO plain).",
  AE: "Vertical red hoist band + green/white/black horizontal stripes (no triangle).",
  AL: "Crimson red field with double-headed black eagle.",
  AR: "Sky blue–white–sky blue with golden Sun of May center (vs UY canton sun).",
  AT: "Equal red–white–red horizontal bands (vs LV darker maroon & thin white).",
  AU: "Blue ensign, Union Jack canton, 6 WHITE stars + 7-point Federation Star (vs NZ 4 red stars).",
  BA: "Dark blue, yellow right triangle + diagonal row of white stars.",
  BD: "Dark bottle-green field with slightly off-center red disc.",
  BE: "Vertical black–yellow–red (nearly square 13:15 ratio, black at hoist).",
  BG: "Horizontal white–green–red (green middle vs RU blue).",
  BM: "Red ensign with Union Jack canton & shield showing ship hitting reef.",
  BO: "Horizontal red–yellow–green (often with central coat of arms).",
  BR: "Green field, yellow diamond, blue globe with white banner & stars.",
  BT: "Diagonal yellow/orange split with white Druk thunder dragon.",
  BW: "Light sky blue with thin white-edged black horizontal center band.",
  CA: "Red–white–red vertical (1:2:1) with red 11-point maple leaf.",
  CH: "SQUARE red flag with centered bold white cross.",
  CL: "White over red; blue top-left square with single white 5-point star.",
  CN: "Red field with one large + four small yellow stars in hoist corner.",
  CO: "Yellow–blue–red horizontal with DOUBLE-HEIGHT yellow top (vs EC coat of arms).",
  CR: "Blue–white–red–white–blue (wide center red — inverted vs Thailand!).",
  CW: "Blue field, yellow horizontal stripe near bottom, two white stars top-left.",
  CX: "Diagonal blue/green split, yellow island map, white bird & Southern Cross.",
  CY: "White field with orange-copper island silhouette over two green olive branches.",
  CZ: "White over red with blue hoist triangle (vs PH red/blue + sun/stars).",
  DE: "Horizontal black–red–gold (brighter yellow bottom vs BE vertical).",
  DK: "Red field with off-center white Nordic cross (Dannebrog).",
  DO: "Blue/red quarters divided by white cross with tiny center shield.",
  EC: "2:1:1 yellow–blue–red with detailed condor coat of arms (vs CO plain).",
  EE: "Horizontal blue–black–white (unique sky-blue/black combo!).",
  ES: "Red–yellow–red (double-height yellow) with royal crest off-center left.",
  FI: "White field with bold dark blue Nordic cross.",
  FO: "White field with red Nordic cross outlined in blue (inverted vs IS).",
  FR: "Vertical blue–white–red tricolor (narrower blue/darker shade).",
  GB: "Union Jack — overlapping St George red, St Andrew white & St Patrick red diagonal crosses.",
  GE: "White field with red cross + 4 small red Bolnisi crosses in corners.",
  GH: "Horizontal red–gold–green with single centered black 5-point star.",
  GI: "White over red with red 3-towered castle & hanging gold key.",
  GL: "White over red with large counterchanged red/white circle slightly left.",
  GR: "9 blue/white stripes with white cross in top-left blue square.",
  GT: "Vertical sky blue–white–sky blue with quetzal bird crest (vs AR horizontal).",
  GU: "Dark blue with red border & central almond seal showing palm/boat.",
  HK: "Red field with stylized 5-petal white bauhinia flower.",
  HR: "Red–white–blue horizontal with red/white checkerboard shield + 5-point crown.",
  HU: "Horizontal red–white–green (vs BG white–green–red).",
  ID: "Red over white (2:3 wider than MC 4:5; opposite of PL).",
  IE: "Vertical green–white–orange (green at hoist; reversed vs Côte d'Ivoire!).",
  IL: "White field, two blue horizontal stripes, centered blue Star of David.",
  IM: "Crimson red field with triskelion (three armored bent legs).",
  IN: "Saffron–white–green horizontal with navy 24-spoke Ashoka Chakra.",
  IS: "Blue field with red Nordic cross outlined in white (inverted vs NO).",
  IT: "Vertical green–white–red tricolor (narrower green vs IE orange).",
  JE: "White field with red diagonal saltire + red shield w/ 3 gold lions top.",
  JO: "Black–white–green with red hoist triangle containing a 7-point white star.",
  JP: "White field with centered crimson sun disc.",
  KE: "Black–red–green (white fimbriation) with central Maasai shield & crossed spears.",
  KG: "Red field with yellow sun & 40 rays containing yurt roof lattice (tunduk).",
  KH: "Blue–red–blue (double-height red) with white Angkor Wat temple.",
  KR: "White field, red/blue Taegeuk circle + 4 black trigrams.",
  KZ: "Sky blue with gold sun, soaring steppe eagle & vertical hoist ornament.",
  LA: "Red–blue–red (double-height blue) with centered white moon disc.",
  LB: "Red–white–red (wide white) with solid green cedar tree center.",
  LI: "Horizontal blue over red with tiny gold crown in top-left.",
  LK: "Maroon field w/ gold lion holding sword + green/orange hoist bands.",
  LS: "Blue–white–green horizontal with centered black Basotho hat (mokorotlo).",
  LT: "Horizontal yellow–green–red (muted Baltic tricolor).",
  LU: "Red–white–LIGHT SKY BLUE (paler blue & wider 3:5 than NL!).",
  LV: "Dark maroon–thin white–maroon (2:1:2 vs AT equal 1:1:1 bright red).",
  MC: "Red over white (nearly square 4:5; opposite of PL).",
  ME: "Red field with thin gold border & gold double-headed eagle w/ blue shield.",
  MG: "White vertical hoist band + red over green horizontal stripes.",
  MK: "Red field with bold yellow sun & 8 widening rays to edges.",
  MN: "Vertical red–blue–red with golden Soyombo emblem in left red band.",
  MO: "Teal-green field with white lotus flower over bridge & 5 gold stars.",
  MP: "Deep blue with white star, grey latte stone pillar & floral wreath.",
  MT: "Vertical white–red with silver George Cross (red rim) top-left.",
  MX: "Vertical green–white–red with eagle-on-cactus crest center (vs IT plain).",
  MY: "14 red/white stripes + blue canton w/ yellow crescent & 14-point star.",
  NA: "Diagonal red stripe (white rim) separating blue (yellow sun) & green.",
  NG: "Vertical green–white–green tricolor.",
  NL: "Horizontal red–white–DARK BLUE (brighter navy than LU sky blue).",
  NO: "Red field with dark blue Nordic cross outlined in white.",
  NP: "Unique double-pennant non-rectangular crimson flag (blue rim, white moon/sun).",
  NZ: "Blue ensign, Union Jack canton, 4 RED white-rimmed stars (vs AU 6 white stars).",
  OM: "Vertical red hoist band w/ khanjar dagger crest + white/red/green stripes.",
  PA: "Quartered: white w/ blue star, red, blue, white w/ red star.",
  PE: "Vertical red–white–red tricolor (plain civil; arms on state flag).",
  PH: "Blue over red (flipped in war), white hoist triangle w/ yellow sun & 3 stars.",
  PL: "White over red (opposite of ID & MC!).",
  PR: "5 red/white stripes + blue hoist triangle w/ single white star (vs US/CU).",
  PT: "Green/red vertical (2:3 split) with golden armillary sphere & shield.",
  PY: "Red–white–blue with double-sided emblem (star front / lion back — vs NL plain).",
  QA: "White hoist strip + maroon field joined by 9-point serrated zig-zag.",
  RO: "Vertical blue–yellow–red (darker/plain vs AD crest & MD).",
  RS: "Red–blue–white horizontal with off-center royal coat of arms.",
  RU: "Horizontal white–blue–red (no crest — vs SK & SI).",
  RW: "Wide sky blue top (yellow sun right) over thin yellow & green bands.",
  SE: "Blue field with bright yellow Nordic cross.",
  SG: "Red over white with white crescent & 5 stars in circle top-left.",
  SI: "White–blue–red with small Triglav mountain shield in upper-left.",
  SK: "White–blue–red with large red double-cross shield off-center left.",
  SM: "White over sky blue with ornate crowned coat of arms center.",
  SN: "Vertical green–yellow–red with centered green 5-point star (vs ML/GH).",
  ST: "Green–yellow–green, red hoist triangle, two black 5-point stars.",
  SZ: "Blue/yellow/crimson horizontal with central black-and-white Nguni shield & spears.",
  TH: "Red–white–wide BLUE–white–red (vs Costa Rica inverted!).",
  TN: "Red field with white center disc containing red crescent & star.",
  TR: "Red field with white crescent & 5-point star slightly off-center.",
  TW: "Red field with dark blue top-left canton & 12-ray white sun.",
  UA: "Equal horizontal blue (sky) over yellow (wheat).",
  UG: "6 bands (black–yellow–red ×2) with white circle & grey crowned crane.",
  US: "13 red/white stripes + blue canton w/ 50 white stars.",
  UY: "9 white/blue stripes + white canton w/ golden Sun of May.",
  VN: "Solid red field with large centered yellow 5-point star.",
  XK: "Blue field with gold Kosovo map beneath arc of 6 white stars.",
  ZA: "Green Y-shape dividing black hoist triangle, red top & blue bottom.",
};

COUNTRIES.forEach(c => { c.flagNote = FLAG_NOTES[c.code] || ""; });
