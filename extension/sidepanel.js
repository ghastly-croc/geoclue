// GeoClue Chrome Side Panel Extension v2 (Manifest V3)
// Zero inline scripts / eval — 100% CSP compliant.

const store = {
  async get(key, fallback) {
    try {
      if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local) {
        const res = await chrome.storage.local.get(key);
        return res[key] !== undefined ? res[key] : fallback;
      }
    } catch (e) {}
    try {
      const raw = localStorage.getItem('geoclue-ext-' + key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) { return fallback; }
  },
  async set(key, value) {
    try {
      if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local) {
        await chrome.storage.local.set({ [key]: value });
        return;
      }
    } catch (e) {}
    try { localStorage.setItem('geoclue-ext-' + key, JSON.stringify(value)); } catch (e) {}
  }
};

const state = {
  tab: 'solve',
  visualTab: 'bollards',
  ranked: false,
  newOnly: false,
  showAllMatches: false,
  theme: 'dark',
  filters: {
    query: '', domain: '', drive: '', hemisphere: '', continent: '',
    script: '', roadLine: '', bollard: '', pole: '', plate: '',
    chevron: '', stop: '', car: '', gen: '',
  },
  customNotes: {},
  scratchpad: '',
  drill: { cat: 'all', streak: 0, correct: 0, total: 0, current: null, answered: false },
};

const esc = (s) => String(s || '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const isNewCoverage = (c) => /NEW|RETURNED/.test(c.coverage || '');
const validDomains = new Set(COUNTRIES.map(c => c.domain.toLowerCase().replace(/^\./, '')));
const STOP_WORDS = ['STOP','PARE','ALTO','DUR','BERHENTI','ARRÊT','止まれ','정지','停','หยุด'];

// =========================================================================
// SMART AUTO-DETECT PARSER
// =========================================================================
function smartParseAndApply(rawText) {
  const text = (rawText || '').trim();
  if (!text) return [];
  const applied = [];

  // 1. Domain (.ro, www.example.ro, https://site.om/path, etc.) — reversed so shop.co.uk picks .uk
  const domainMatches = text.toLowerCase().match(/\.([a-z]{2})(?=$|[\s/:?#.,])/g) || [];
  for (let i = domainMatches.length - 1; i >= 0; i--) {
    const code = domainMatches[i].slice(1);
    if (validDomains.has(code)) {
      state.filters.domain = code;
      applied.push(`.${code}`);
      break;
    }
  }
  const bare = text.toLowerCase().replace(/^\./, '').trim();
  if (!state.filters.domain && validDomains.has(bare) && bare.length === 2) {
    state.filters.domain = bare;
    applied.push(`.${bare}`);
  }

  // 2. Stop words
  const upper = text.toUpperCase();
  for (const sw of STOP_WORDS) {
    if (sw.length >= 2 && (upper === sw || (sw !== 'STOP' && upper.includes(sw)))) {
      state.filters.stop = sw;
      applied.push(`Stop: ${sw}`);
      break;
    }
  }

  // 3. Unicode scripts (incl. Georgian!)
  const scriptChecks = [
    [/[\u10A0-\u10FF]/, 'georgian', 'Georgian'],
    [/[\u0E00-\u0E7F]/, 'thai', 'Thai'],
    [/[\u1780-\u17FF]/, 'khmer', 'Khmer'],
    [/[\u0E80-\u0EFF]/, 'lao', 'Lao'],
    [/[\u0D80-\u0DFF]/, 'sinhala', 'Sinhala'],
    [/[\u0B80-\u0BFF]/, 'tamil', 'Tamil'],
    [/[\u0980-\u09FF]/, 'bengali', 'Bengali'],
    [/[\u0900-\u097F]/, 'devanagari', 'Devanagari'],
    [/[\u0F00-\u0FFF]/, 'tibetan', 'Tibetan'],
    [/[\uAC00-\uD7AF\u1100-\u11FF\u3130-\u318F]/, 'hangul', 'Hangul'],
    [/[\u3040-\u30FF]/, 'japanese', 'Japanese'],
    [/[\u4E00-\u9FFF]/, 'chinese', 'Chinese'],
    [/[\u0590-\u05FF]/, 'hebrew', 'Hebrew'],
    [/[\u0600-\u06FF]/, 'arabic', 'Arabic'],
    [/[\u0370-\u03FF]/, 'greek', 'Greek'],
    [/[\u0400-\u04FF]/, 'cyrillic', 'Cyrillic'],
  ];
  for (const [re, id, label] of scriptChecks) {
    if (re.test(text)) {
      if (id === 'chinese' && state.filters.script === 'japanese') break;
      state.filters.script = id;
      applied.push(label);
      break;
    }
  }

  // 4. Driving side
  if (/\blht\b|drive\s*left|left\s*side/i.test(text)) {
    state.filters.drive = 'left';
    applied.push('LHT');
  } else if (/\brht\b|drive\s*right|right\s*side/i.test(text)) {
    state.filters.drive = 'right';
    applied.push('RHT');
  }

  // 5. Car meta keywords (incl. low-cam!)
  const carKw = [
    [/low[\s-]*cam|shitcam/i, 'low-cam', 'Low cam'],
    [/big\s*blur|huge\s*blur/i, 'big-blur', 'Big blur'],
    [/snorkel/i, 'snorkel', 'Snorkel'],
    [/follow\s*car|police\s*car/i, 'follow-car', 'Follow car'],
    [/sky\s*rift|rift/i, 'sky-rifts', 'Sky rifts'],
    [/black\s*tape|ghana\s*tape/i, 'tape', 'Rack + tape'],
    [/roof\s*rack/i, 'roof-rack', 'Roof rack'],
    [/trekker|tripod/i, 'trekker', 'Trekker'],
    [/pickup/i, 'pickup', 'Pickup'],
  ];
  for (const [re, id, label] of carKw) {
    if (re.test(text)) { state.filters.car = id; applied.push(label); break; }
  }

  if (applied.length === 0) {
    state.filters.query = text;
    applied.push(`"${text}"`);
  }
  return applied;
}

let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById('detectToast');
  el.textContent = msg;
  el.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.add('hidden'), 2600);
}

// =========================================================================
// BUILD COMPACT VISUAL CLUE DOCK
// =========================================================================
function buildDock() {
  document.getElementById('extPlateHeading').textContent = `License Plates (${PLATE_TYPES.length})`;
  document.getElementById('extBollardHeading').textContent = `Bollards (${BOLLARD_TYPES.length})`;
  document.getElementById('extPoleHeading').textContent = `Utility Poles (${POLE_TYPES.length})`;

  document.getElementById('dockRoadLines').innerHTML = ROAD_LINE_TYPES.map(r => `
    <button type="button" data-fg="roadLine" data-val="${r.id}" title="${esc(r.name)}" class="swatch rounded-lg p-1 flex flex-col items-center gap-0.5 cursor-pointer">
      <div class="svg-stage-sm rounded p-0.5 w-full flex justify-center">${roadLineSVG(r.id, 'sm')}</div>
      <span class="text-xs leading-none truncate w-full text-center">${esc(r.short)}</span>
    </button>`).join('');

  document.getElementById('dockStopSigns').innerHTML = STOP_WORDS.map(w => `
    <button type="button" data-fg="stop" data-val="${w}" class="swatch px-1.5 py-0.5 rounded text-xs font-bold font-mono cursor-pointer flex items-center gap-1">
      <span class="w-1.5 h-1.5 rounded-sm shrink-0" style="background:#dc2626"></span>${w}
    </button>`).join('');

  document.getElementById('dockChevrons').innerHTML = CHEVRON_TYPES.map(c => `
    <button type="button" data-fg="chevron" data-val="${c.id}" title="${esc(c.name)}" class="swatch rounded-lg p-1 flex flex-col items-center gap-0.5 cursor-pointer">
      <div class="svg-stage-sm rounded p-0.5 w-full flex justify-center">${chevronSVG(c.bg, c.fg, 'sm')}</div>
      <span class="text-xs leading-none truncate w-full text-center">${esc(c.name)}</span>
    </button>`).join('');

  document.getElementById('dockPlates').innerHTML = PLATE_TYPES.map(p => `
    <button type="button" data-fg="plate" data-val="${p.id}" title="${esc(p.name + ': ' + p.note)}" class="swatch rounded-lg p-1 flex flex-col items-center gap-0.5 cursor-pointer">
      <div class="svg-stage-sm rounded px-0.5 py-0.5 w-full flex justify-center">${plateSVG(p.id, 'sm')}</div>
      <span class="text-xs leading-none truncate w-full text-center">${esc(p.name)}</span>
    </button>`).join('');

  document.getElementById('dockBollards').innerHTML = BOLLARD_TYPES.map(b => `
    <button type="button" data-fg="bollard" data-val="${b.id}" title="${esc(b.name + ' — ' + b.note)}" class="swatch rounded-lg py-1 px-0.5 flex flex-col items-center gap-0.5 cursor-pointer">
      <div class="svg-stage-sm rounded px-1 py-0.5 flex justify-center">${bollardSVG(b.id, 'sm')}</div>
      <span class="text-xs leading-none truncate w-full text-center font-mono">${b.countries[0]}</span>
    </button>`).join('');

  document.getElementById('dockPoles').innerHTML = POLE_TYPES.map(p => `
    <button type="button" data-fg="pole" data-val="${p.id}" title="${esc(p.name + ' — ' + p.note)}" class="swatch rounded-lg p-1 flex flex-col items-center gap-0.5 cursor-pointer">
      <div class="svg-stage-sm rounded px-1 py-0.5 w-full flex justify-center">${poleSVG(p.id, 'sm')}</div>
      <span class="text-xs leading-none truncate w-full text-center">${esc(p.name.split(' ')[0])}</span>
    </button>`).join('');

  document.getElementById('dockScripts').innerHTML = SCRIPT_META.map(s => `
    <button type="button" data-fg="script" data-val="${s.id}" title="${esc(s.name)}" class="swatch px-2 py-0.5 rounded-md text-xs font-bold cursor-pointer">${esc(s.short)}</button>`).join('');

  document.getElementById('dockCars').innerHTML = CAR_OPTIONS.map(c => `
    <button type="button" data-fg="car" data-val="${c.id}" class="swatch px-2 py-0.5 rounded-md text-xs font-semibold cursor-pointer">${esc(c.label)}</button>`).join('');

  document.getElementById('metaCountrySelect').innerHTML = [...COUNTRIES]
    .sort((a,b) => a.name.localeCompare(b.name))
    .map(c => `<option value="${c.code}">${c.flag} ${esc(c.name)} (${c.domain})</option>`).join('');

  document.querySelectorAll('#clueStack [data-fg]').forEach(btn => {
    btn.addEventListener('click', () => {
      const k = btn.dataset.fg, v = btn.dataset.val;
      state.filters[k] = state.filters[k] === v ? '' : v;
      syncUI();
      renderSolver();
    });
  });
  document.querySelectorAll('#clueStack [data-fg-group]').forEach(grp => {
    const k = grp.dataset.fgGroup;
    grp.querySelectorAll('[data-val]').forEach(btn => {
      btn.addEventListener('click', () => {
        const v = btn.dataset.val;
        state.filters[k] = state.filters[k] === v ? '' : v;
        syncUI();
        renderSolver();
      });
    });
  });
}

function syncUI() {
  const f = state.filters;
  document.querySelectorAll('#clueStack [data-fg]').forEach(btn => {
    btn.setAttribute('data-active', f[btn.dataset.fg] === btn.dataset.val ? 'true' : 'false');
  });
  document.querySelectorAll('#clueStack [data-fg-group]').forEach(grp => {
    const k = grp.dataset.fgGroup;
    grp.querySelectorAll('[data-val]').forEach(btn => {
      btn.setAttribute('data-active', f[k] === btn.dataset.val ? 'true' : 'false');
    });
  });
  document.getElementById('f-domain').value = f.domain;
  document.getElementById('newOnlyBtn').setAttribute('data-active', state.newOnly ? 'true' : 'false');
  document.getElementById('dot-core').classList.toggle('hidden', !(f.drive || f.hemisphere || f.continent || f.domain.trim()));
  document.getElementById('dot-road').classList.toggle('hidden', !(f.roadLine || f.stop || f.chevron));
  document.getElementById('dot-plate').classList.toggle('hidden', !f.plate);
  document.getElementById('dot-bollard').classList.toggle('hidden', !f.bollard);
  document.getElementById('dot-pole').classList.toggle('hidden', !f.pole);
  document.getElementById('dot-meta').classList.toggle('hidden', !(f.script || f.car || f.gen));

  document.querySelectorAll('.mode-btn').forEach(btn => {
    const active = (btn.dataset.mode === 'ranked') === state.ranked;
    btn.style.background = active ? 'var(--primary)' : 'transparent';
    btn.style.color = active ? 'var(--primary-foreground)' : 'var(--muted-foreground)';
  });

  document.getElementById('toggleAllMatchesBtn').textContent = state.showAllMatches ? 'Hide' : 'All';
  document.getElementById('fullMatchesView').classList.toggle('hidden', !state.showAllMatches);
  document.getElementById('clueStack').classList.toggle('hidden', state.showAllMatches);

  document.getElementById('themeIcon').textContent = state.theme === 'dark' ? '☀️' : '🌙';
  document.documentElement.setAttribute('data-theme', state.theme);
}

// =========================================================================
// SOLVER ENGINE
// =========================================================================
function evaluateCountry(c) {
  const f = state.filters;
  let active = 0, matched = 0;
  const check = (cond) => { active++; if (cond) matched++; };
  if (state.newOnly) check(isNewCoverage(c));
  if (f.drive) check(c.drive === f.drive);
  if (f.hemisphere) check(c.hemi === f.hemisphere);
  if (f.continent) check(c.continent === f.continent);
  if (f.stop) check(c.stop.toUpperCase() === f.stop.toUpperCase() || (f.stop === 'STOP' && c.code === 'CA'));
  if (f.script) check(c.scripts.includes(f.script));
  if (f.roadLine) check(c.roadLines.includes(f.roadLine));
  if (f.bollard) check(c.bollards.includes(f.bollard));
  if (f.pole) check(c.poles.includes(f.pole));
  if (f.plate) check(c.plates.includes(f.plate));
  if (f.chevron) check(c.chevrons.includes(f.chevron));
  if (f.car) check(c.cars.includes(f.car));
  if (f.gen) check(c.gens.includes(f.gen));
  if (f.domain.trim()) {
    const d = f.domain.trim().toLowerCase().replace(/^\./, '');
    check(c.domain.toLowerCase().replace(/^\./, '').includes(d));
  }
  if (f.query.trim()) {
    const q = f.query.trim().toLowerCase();
    const sc = c.scriptInfo || {};
    const userNotes = (state.customNotes[c.code] || []).join(' ');
    const stripNeg = (s) => String(s || '').replace(/\b(no|not|never)\s+[^,;·+().]+/gi, '');
    const hay = `${c.name} ${c.capital} ${c.continent} ${c.domain} ${c.stop} ${c.street} ${c.phone} ${c.currency} ${c.coverage} ${stripNeg(c.tells)} ${stripNeg(c.carNote)} ${stripNeg(c.bollardNote)} ${stripNeg(c.poleNote)} ${stripNeg(c.plateNote)} ${stripNeg(c.roadNote)} ${stripNeg(c.signNote)} ${stripNeg(c.landscape)} ${stripNeg(c.flagNote)} ${c.scripts.join(' ')} ${stripNeg(sc.label)} ${stripNeg(sc.chars)} ${sc.sample||''} ${userNotes}`.toLowerCase();
    check(hay.includes(q));
  }
  return { country: c, active, matched };
}

function getActiveChips() {
  const f = state.filters, out = [];
  if (state.newOnly) out.push(['__newOnly', 'NEW 24–26']);
  if (f.query.trim()) out.push(['query', `"${f.query.trim()}"`]);
  if (f.domain.trim()) out.push(['domain', `.${f.domain.trim().replace(/^\./,'')}`]);
  if (f.drive) out.push(['drive', f.drive === 'left' ? '◀ LHT' : 'RHT ▶']);
  if (f.hemisphere) out.push(['hemisphere', f.hemisphere === 'north' ? '☀ N.Hem' : '☀ S.Hem']);
  if (f.continent) out.push(['continent', f.continent]);
  if (f.stop) out.push(['stop', f.stop]);
  if (f.script) out.push(['script', (SCRIPT_META.find(x=>x.id===f.script)||{short:f.script}).short]);
  if (f.roadLine) out.push(['roadLine', (ROAD_LINE_TYPES.find(x=>x.id===f.roadLine)||{short:f.roadLine}).short]);
  if (f.bollard) out.push(['bollard', (BOLLARD_TYPES.find(x=>x.id===f.bollard)||{name:f.bollard}).name]);
  if (f.pole) out.push(['pole', (POLE_TYPES.find(x=>x.id===f.pole)||{name:f.pole}).name]);
  if (f.plate) out.push(['plate', (PLATE_TYPES.find(x=>x.id===f.plate)||{name:f.plate}).name]);
  if (f.chevron) out.push(['chevron', (CHEVRON_TYPES.find(x=>x.id===f.chevron)||{name:f.chevron}).name]);
  if (f.car) out.push(['car', (CAR_OPTIONS.find(x=>x.id===f.car)||{label:f.car}).label]);
  if (f.gen) out.push(['gen', `G${f.gen}`]);
  return out;
}

function renderSolver() {
  const evals = COUNTRIES.map(evaluateCountry);
  const activeCount = evals[0].active;
  const exactHits = evals.filter(e => e.matched === e.active);
  let list = state.ranked ? evals.filter(e => activeCount === 0 || e.matched > 0) : exactHits;
  list.sort((a,b) => (b.matched - a.matched) || a.country.name.localeCompare(b.country.name));

  document.getElementById('matchCountText').textContent = `${exactHits.length}`;
  document.getElementById('matchDot').style.background =
    exactHits.length === 1 ? 'var(--success)' : exactHits.length === 0 ? 'var(--error)' : 'var(--primary)';

  const chips = getActiveChips();
  const chipsEl = document.getElementById('activeCluesBar');
  if (chips.length) {
    chipsEl.classList.remove('hidden');
    chipsEl.innerHTML = chips.map(([k, lbl]) => `
      <button type="button" data-clear="${k}" class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold bg-[var(--secondary)] text-[var(--secondary-foreground)] border border-[var(--primary)] cursor-pointer">
        <span>${esc(lbl)}</span><span aria-hidden="true">✕</span>
      </button>`).join('');
    chipsEl.querySelectorAll('[data-clear]').forEach(b => b.addEventListener('click', () => {
      if (b.dataset.clear === '__newOnly') state.newOnly = false;
      else state.filters[b.dataset.clear] = '';
      syncUI();
      renderSolver();
    }));
  } else {
    chipsEl.classList.add('hidden');
    chipsEl.innerHTML = '';
  }

  const sum = document.getElementById('matchesSummary');
  if (activeCount === 0) sum.textContent = `${COUNTRIES.length} regions · tap clues`;
  else if (exactHits.length === 1 && !state.ranked) sum.textContent = `🎯 1 exact match!`;
  else if (state.ranked) sum.textContent = `${exactHits.length} exact · ${list.length} close`;
  else sum.textContent = `${exactHits.length} match${exactHits.length === 1 ? '' : 'es'}`;

  const hero = document.getElementById('heroMatchBox');
  if (!state.ranked && exactHits.length === 1) {
    const c = exactHits[0].country;
    const sc = c.scriptInfo;
    const bol = c.bollards.find(x => x !== 'none');
    hero.classList.remove('hidden');
    hero.innerHTML = `
      <button type="button" data-open="${c.code}" class="w-full text-left bg-[var(--content)] border-2 border-[var(--success)] rounded-xl p-2.5 space-y-1.5 cursor-pointer hover:opacity-95">
        <div class="flex items-center justify-between gap-2">
          <div class="flex items-center gap-2 min-w-0">
            <span class="inline-flex items-center shrink-0">${flagImg(c.code, 'md', c.name)}</span>
            <div class="min-w-0">
              <div class="text-sm font-extrabold truncate">${esc(c.name)} <span class="text-xs font-mono text-[var(--link)]">${esc(c.domain)}</span> ${isNewCoverage(c) ? `<span class="badge-new px-1 rounded text-[10px] font-mono">NEW</span>` : ''}</div>
              <div class="text-xs text-[var(--muted-foreground)] truncate">${esc(c.capital)} · ${c.drive==='left'?'LHT':'RHT'} · ${esc(c.stop)} · ${esc(c.phone)}</div>
            </div>
          </div>
          <span class="text-xs font-bold text-[var(--success)] shrink-0">11-pt →</span>
        </div>
        <div class="flex items-center gap-1.5 svg-stage-sm rounded-lg p-1.5">
          ${c.roadLines[0] ? roadLineSVG(c.roadLines[0], 'xs') : ''}
          ${c.plates[0] ? plateSVG(c.plates[0], 'xs') : ''}
          ${bol ? bollardSVG(bol, 'xs') : ''}
        </div>
        ${sc ? `<div class="text-xs font-bold tracking-wide bg-[var(--card)] rounded-lg px-2 py-1 border border-[var(--card-border)] truncate">${esc(sc.chars)}</div>` : ''}
        <p class="text-xs text-[var(--muted-foreground)] leading-snug">${esc(c.tells)}</p>
      </button>`;
    hero.querySelector('[data-open]').addEventListener('click', () => openSheet(c.code));
  } else {
    hero.classList.add('hidden');
    hero.innerHTML = '';
  }

  const strip = document.getElementById('quickMatchesStrip');
  const noRes = document.getElementById('noResultsBox');
  if (list.length === 0) {
    strip.innerHTML = '';
    noRes.classList.remove('hidden');
    const rec = [];
    for (const [k, lbl] of chips) {
      if (k === '__newOnly') {
        state.newOnly = false;
        const cnt = COUNTRIES.map(evaluateCountry).filter(e => e.matched === e.active).length;
        state.newOnly = true;
        if (cnt > 0) rec.push({ k, lbl, cnt });
      } else {
        const saved = state.filters[k];
        state.filters[k] = '';
        const cnt = COUNTRIES.map(evaluateCountry).filter(e => e.matched === e.active).length;
        state.filters[k] = saved;
        if (cnt > 0) rec.push({ k, lbl, cnt });
      }
    }
    document.getElementById('recoveryHints').innerHTML = rec.slice(0, 3).map(r => `
      <button type="button" data-drop="${r.k}" class="px-2 py-0.5 rounded-full text-xs font-semibold bg-[var(--content)] border border-[var(--border)] hover:border-[var(--primary)] cursor-pointer">
        Drop ${esc(r.lbl)} (${r.cnt})
      </button>`).join('');
    document.querySelectorAll('#recoveryHints [data-drop]').forEach(b => b.addEventListener('click', () => {
      if (b.dataset.drop === '__newOnly') state.newOnly = false;
      else state.filters[b.dataset.drop] = '';
      syncUI();
      renderSolver();
    }));
  } else {
    noRes.classList.add('hidden');
    const showStrip = !state.showAllMatches && !(exactHits.length === 1 && !state.ranked);
    strip.innerHTML = showStrip ? list.slice(0, 10).map(ev => {
      const c = ev.country;
      const ratio = activeCount && state.ranked ? ` <span class="font-mono opacity-70">${ev.matched}/${ev.active}</span>` : '';
      return `<button type="button" data-open="${c.code}" class="px-2 py-0.5 rounded-full text-xs font-semibold bg-[var(--content)] border border-[var(--card-border)] hover:border-[var(--primary)] cursor-pointer inline-flex items-center gap-1">
        ${flagImg(c.code, 'xs', c.name)}<span>${esc(c.name)}</span>${ratio}
      </button>`;
    }).join('') + (list.length > 10 ? `<button type="button" id="moreHitsBtn" class="px-2 py-0.5 rounded-full text-xs font-semibold text-[var(--link)] hover:underline cursor-pointer">+${list.length - 10} more</button>` : '') : '';

    strip.querySelectorAll('[data-open]').forEach(b => b.addEventListener('click', () => openSheet(b.dataset.open)));
    const mb = document.getElementById('moreHitsBtn');
    if (mb) mb.addEventListener('click', () => { state.showAllMatches = true; syncUI(); renderSolver(); });
  }

  const full = document.getElementById('fullMatchesView');
  if (state.showAllMatches) {
    full.innerHTML = list.map(ev => {
      const c = ev.country;
      const bol = c.bollards.find(x => x !== 'none');
      const noteCnt = (state.customNotes[c.code] || []).length;
      return `
        <button type="button" data-open="${c.code}" class="w-full text-left bg-[var(--card)] border border-[var(--card-border)] hover:border-[var(--primary)] rounded-xl p-2.5 space-y-1.5 cursor-pointer">
          <div class="flex items-center justify-between gap-2">
            <div class="flex items-center gap-2 min-w-0">
              <span class="inline-flex items-center shrink-0">${flagImg(c.code, 'sm', c.name)}</span>
              <div class="min-w-0">
                <div class="text-xs font-extrabold truncate">${esc(c.name)} <span class="font-mono text-[var(--link)]">${esc(c.domain)}</span> ${isNewCoverage(c) ? `<span class="badge-new px-1 rounded text-[10px] font-mono">NEW</span>` : ''} ${noteCnt ? `<span class="text-[var(--warning)]">★${noteCnt}</span>` : ''}</div>
                <div class="text-xs text-[var(--muted-foreground)]">${esc(c.capital)} · <strong class="${c.drive==='left'?'text-[var(--error)]':''}">${c.drive==='left'?'LHT':'RHT'}</strong> · ${esc(c.stop)}</div>
              </div>
            </div>
            <div class="flex items-center gap-1 shrink-0">
              ${bol ? `<div class="svg-stage-sm rounded p-0.5">${bollardSVG(bol, 'xs')}</div>` : ''}
              ${activeCount ? `<span class="px-1.5 py-0.5 rounded text-xs font-mono font-bold border border-[var(--border)]">${ev.matched}/${ev.active}</span>` : ''}
            </div>
          </div>
          <p class="text-xs text-[var(--muted-foreground)] leading-snug line-clamp-2">${esc(c.tells)}</p>
        </button>`;
    }).join('');
    full.querySelectorAll('[data-open]').forEach(b => b.addEventListener('click', () => openSheet(b.dataset.open)));
  }
}

// =========================================================================
// 10-IDENTIFIER COUNTRY DETAIL SHEET (+ Inline Personal Note Saver)
// =========================================================================
function openSheet(code) {
  const c = COUNTRIES.find(x => x.code === code);
  if (!c) return;
  const sc = c.scriptInfo;
  const bol = c.bollards.find(x => x !== 'none');
  const po = c.poles.find(x => x !== 'none');
  const ch = CHEVRON_TYPES.find(x => x.id === (c.chevrons || [])[0]);
  const notes = state.customNotes[c.code] || [];

  document.getElementById('sheetFlag').innerHTML = flagImg(c.code, 'md', c.name);
  document.getElementById('sheetTitle').textContent = c.name;
  document.getElementById('sheetMeta').textContent = `${c.continent} · ${c.capital} · ${c.domain} · ${c.drive==='left'?'LHT':'RHT'}`;
  const cov = document.getElementById('sheetCovBadge');
  cov.textContent = c.coverage;
  cov.className = isNewCoverage(c)
    ? 'badge-new px-1.5 py-0.5 rounded text-[10px] font-mono font-bold'
    : 'px-1.5 py-0.5 rounded text-[10px] font-mono bg-[var(--content)] border border-[var(--card-border)] text-[var(--muted-foreground)]';

  document.getElementById('sheetBody').innerHTML = `
    <div class="bg-[var(--secondary)] text-[var(--secondary-foreground)] rounded-xl p-2.5 border border-[var(--primary)] text-xs font-semibold leading-relaxed">
      <div class="text-[10px] uppercase tracking-wider opacity-75 mb-0.5 font-extrabold">1 · Instant Tells</div>
      ${esc(c.tells)}
    </div>

    <div class="bg-[var(--content)] rounded-xl p-2.5 border border-[var(--card-border)] flex items-center gap-2.5 text-xs">
      <div class="svg-stage rounded-lg p-1.5 shrink-0">${flagImg(c.code, 'lg', c.name)}</div>
      <div class="min-w-0 space-y-0.5">
        <div class="font-extrabold uppercase tracking-wider text-[var(--muted-foreground)]">Flag Identifier <span class="font-mono text-[10px]">${esc(c.code)}</span></div>
        <p class="leading-snug">${esc(c.flagNote)}</p>
      </div>
    </div>

    ${sc ? `
      <div class="bg-[var(--content)] rounded-xl p-2.5 border border-[var(--card-border)] space-y-1">
        <div class="flex items-center justify-between gap-2 text-xs">
          <span class="font-bold uppercase tracking-wider text-[var(--muted-foreground)]">2 · Script</span>
          <span class="text-[var(--link)] font-semibold truncate">${esc(sc.label)}</span>
        </div>
        <div class="text-base font-extrabold tracking-wide break-words">${esc(sc.chars)}</div>
        <div class="text-xs font-mono bg-[var(--card)] rounded px-2 py-1 border border-[var(--card-border)]">e.g. ${esc(sc.sample)}</div>
        <p class="text-xs text-[var(--muted-foreground)] leading-snug">${esc(sc.note)}</p>
      </div>` : ''}

    <div class="grid grid-cols-2 gap-1.5 text-xs">
      <div class="bg-[var(--content)] rounded-lg p-2 border border-[var(--card-border)]"><span class="text-[var(--muted-foreground)]">Stop:</span> <strong class="font-mono">${esc(c.stop)}</strong></div>
      <div class="bg-[var(--content)] rounded-lg p-2 border border-[var(--card-border)]"><span class="text-[var(--muted-foreground)]">Street:</span> <strong>${esc(c.street||'—')}</strong></div>
      <div class="bg-[var(--content)] rounded-lg p-2 border border-[var(--card-border)]"><span class="text-[var(--muted-foreground)]">Phone:</span> <strong class="font-mono">${esc(c.phone)}</strong></div>
      <div class="bg-[var(--content)] rounded-lg p-2 border border-[var(--card-border)]"><span class="text-[var(--muted-foreground)]">Currency:</span> <strong>${esc(c.currency)}</strong></div>
    </div>

    <div class="bg-[var(--content)] rounded-xl p-2.5 border border-[var(--card-border)] space-y-1.5 text-xs">
      <div class="font-extrabold uppercase tracking-wider text-[var(--muted-foreground)]">4 · Bollards (Front &amp; Back)</div>
      ${bol ? `<div class="svg-stage rounded-lg p-2 flex justify-center">${bollardSVG(bol, 'md')}</div>` : ''}
      <p class="leading-snug">${esc(c.bollardNote)}</p>
    </div>

    <div class="bg-[var(--content)] rounded-xl p-2.5 border border-[var(--card-border)] space-y-1.5 text-xs">
      <div class="font-extrabold uppercase tracking-wider text-[var(--muted-foreground)]">5 · Utility Poles</div>
      ${po ? `<div class="svg-stage rounded-lg p-2 flex justify-center">${poleSVG(po, 'md')}</div>` : ''}
      <p class="leading-snug">${esc(c.poleNote)}</p>
    </div>

    <div class="bg-[var(--content)] rounded-xl p-2.5 border border-[var(--card-border)] space-y-1.5 text-xs">
      <div class="font-extrabold uppercase tracking-wider text-[var(--muted-foreground)]">6 · License Plates</div>
      <div class="flex flex-wrap gap-1.5">${c.plates.map(p => `<div class="svg-stage rounded-lg px-2 py-1.5">${plateSVG(p, 'sm')}</div>`).join('')}</div>
      <p class="leading-snug">${esc(c.plateNote)}</p>
    </div>

    <div class="bg-[var(--content)] rounded-xl p-2.5 border border-[var(--card-border)] space-y-1.5 text-xs">
      <div class="font-extrabold uppercase tracking-wider text-[var(--muted-foreground)]">7 · Road Markings</div>
      <div class="flex flex-wrap gap-1.5">${c.roadLines.map(r => `<div class="svg-stage rounded-lg p-1">${roadLineSVG(r, 'sm')}</div>`).join('')}</div>
      <p class="leading-snug">${esc(c.roadNote)}</p>
    </div>

    <div class="bg-[var(--content)] rounded-xl p-2.5 border border-[var(--card-border)] space-y-1.5 text-xs">
      <div class="font-extrabold uppercase tracking-wider text-[var(--muted-foreground)]">8 · Signage &amp; Chevrons</div>
      ${ch ? `<div class="svg-stage rounded-lg p-1.5 inline-flex">${chevronSVG(ch.bg, ch.fg, 'sm')}</div>` : ''}
      <p class="leading-snug">${esc(c.signNote)}</p>
    </div>

    <div class="bg-[var(--content)] rounded-xl p-2.5 border border-[var(--card-border)] space-y-1 text-xs">
      <div class="flex items-center justify-between gap-2">
        <span class="font-extrabold uppercase tracking-wider text-[var(--muted-foreground)]">9 · Car &amp; Camera</span>
        <span class="font-mono font-bold px-1.5 py-0.5 rounded bg-[var(--card)] border border-[var(--card-border)]">Gen ${c.gens.join('/')}</span>
      </div>
      <p class="leading-snug">${esc(c.carNote)}</p>
    </div>

    <div class="bg-[var(--content)] rounded-xl p-2.5 border border-[var(--card-border)] text-xs leading-relaxed">
      <div class="font-extrabold uppercase tracking-wider text-[var(--muted-foreground)] mb-0.5">10 · Landscape &amp; Region Guessing</div>
      <p>${esc(c.landscape)}</p>
    </div>

    <!-- Custom Personal Notes -->
    <div class="bg-[var(--content)] rounded-xl p-2.5 border border-[var(--card-border)] space-y-2">
      <div class="text-xs font-extrabold">Your Personal Notes (${notes.length})</div>
      ${notes.length ? `<ul class="space-y-1">${notes.map((n,i) => `
        <li class="flex items-start justify-between gap-2 text-xs bg-[var(--card)] rounded-lg px-2 py-1 border border-[var(--card-border)]">
          <span>${esc(n)}</span>
          <button type="button" data-del-note="${c.code}:${i}" class="text-[var(--error)] font-bold cursor-pointer shrink-0">✕</button>
        </li>`).join('')}</ul>` : `<p class="text-xs text-[var(--muted-foreground)]">No personal notes yet. Add a clue you discovered!</p>`}
      <form id="sheetNoteForm" class="flex gap-1">
        <input id="sheetNoteInput" type="text" placeholder="Add clue for ${esc(c.name)}…" class="flex-1 min-w-0 px-2 py-1 rounded-md text-xs" />
        <button type="submit" class="px-2.5 py-1 rounded-md text-xs font-bold bg-[var(--primary)] text-[var(--primary-foreground)] cursor-pointer shrink-0">Save</button>
      </form>
    </div>
  `;

  document.getElementById('sheetBody').querySelectorAll('[data-del-note]').forEach(btn => {
    btn.addEventListener('click', async () => {
      const [cc, idx] = btn.dataset.delNote.split(':');
      state.customNotes[cc].splice(Number(idx), 1);
      if (!state.customNotes[cc].length) delete state.customNotes[cc];
      await store.set('customNotes', state.customNotes);
      renderNotesTab();
      openSheet(cc);
    });
  });

  document.getElementById('sheetNoteForm').addEventListener('submit', async e => {
    e.preventDefault();
    const val = document.getElementById('sheetNoteInput').value.trim();
    if (!val) return;
    if (!state.customNotes[c.code]) state.customNotes[c.code] = [];
    state.customNotes[c.code].unshift(val);
    await store.set('customNotes', state.customNotes);
    renderNotesTab();
    openSheet(c.code);
  });

  document.getElementById('countrySheet').classList.remove('hidden');
}

// =========================================================================
// VISUALS TAB
// =========================================================================
function renderVisuals() {
  const el = document.getElementById('visualContent');
  const vt = state.visualTab;
  if (vt === 'bollards') {
    el.innerHTML = `<div class="grid grid-cols-2 gap-1.5">${BOLLARD_TYPES.map(b => `
      <button type="button" data-apply="bollard:${b.id}" class="bg-[var(--card)] border border-[var(--card-border)] hover:border-[var(--primary)] rounded-xl p-2 flex flex-col items-center gap-1 cursor-pointer text-center">
        <div class="svg-stage rounded-lg p-1.5 w-full flex justify-center">${bollardSVG(b.id, 'md')}</div>
        <div class="text-xs font-bold leading-tight">${esc(b.name)}</div>
        <div class="flex flex-wrap justify-center gap-1">${b.countries.map(cd => flagImg(cd, 'xs', cd)).join(' ')}</div>
      </button>`).join('')}</div>`;
  } else if (vt === 'poles') {
    el.innerHTML = `<div class="space-y-1.5">${POLE_TYPES.map(p => `
      <button type="button" data-apply="pole:${p.id}" class="w-full text-left bg-[var(--card)] border border-[var(--card-border)] hover:border-[var(--primary)] rounded-xl p-2 flex items-center gap-2.5 cursor-pointer">
        <div class="w-16 h-24 rounded-lg svg-stage flex items-center justify-center shrink-0">${poleSVG(p.id, 'md')}</div>
        <div class="min-w-0">
          <div class="text-xs font-extrabold">${esc(p.name)}</div>
          <div class="text-xs text-[var(--muted-foreground)] leading-snug">${esc(p.note)}</div>
        </div>
      </button>`).join('')}</div>`;
  } else if (vt === 'plates') {
    el.innerHTML = `<div class="grid grid-cols-2 gap-1.5">${PLATE_TYPES.map(p => `
      <button type="button" data-apply="plate:${p.id}" class="bg-[var(--card)] border border-[var(--card-border)] hover:border-[var(--primary)] rounded-xl p-2 flex flex-col items-center gap-1 cursor-pointer text-center">
        <div class="svg-stage rounded-lg px-1 py-1.5 w-full flex justify-center">${plateSVG(p.id, 'sm')}</div>
        <div class="text-xs font-bold leading-tight">${esc(p.name)}</div>
        <div class="text-xs text-[var(--muted-foreground)] leading-snug">${esc(p.note)}</div>
      </button>`).join('')}</div>`;
  } else if (vt === 'flags') {
    el.innerHTML = `<div class="grid grid-cols-2 gap-1.5">${[...COUNTRIES].sort((a,b)=>a.name.localeCompare(b.name)).map(c => `
      <button type="button" data-open="${c.code}" class="bg-[var(--card)] border border-[var(--card-border)] hover:border-[var(--primary)] rounded-xl p-2 flex flex-col items-center gap-1 cursor-pointer text-center">
        <div class="svg-stage rounded-lg p-2 w-full flex justify-center">${flagImg(c.code, 'lg', c.name)}</div>
        <div class="text-xs font-extrabold leading-tight truncate w-full">${esc(c.name)}</div>
        <div class="text-[11px] text-[var(--muted-foreground)] leading-snug line-clamp-2">${esc(c.flagNote)}</div>
      </button>`).join('')}</div>`;
  } else if (vt === 'roads') {
    el.innerHTML = `
      <div class="space-y-1.5">
        <div class="text-xs font-extrabold px-1">Road Markings</div>
        ${ROAD_LINE_TYPES.map(r => `
          <button type="button" data-apply="roadLine:${r.id}" class="w-full text-left bg-[var(--card)] border border-[var(--card-border)] hover:border-[var(--primary)] rounded-xl p-2 flex items-center gap-2.5 cursor-pointer">
            <div class="svg-stage-sm rounded-lg p-1 shrink-0">${roadLineSVG(r.id, 'sm')}</div>
            <div class="min-w-0"><div class="text-xs font-bold">${esc(r.name)}</div><div class="text-xs text-[var(--muted-foreground)]">${esc(r.note)}</div></div>
          </button>`).join('')}
        <div class="text-xs font-extrabold px-1 pt-2">Curve Chevrons</div>
        <div class="grid grid-cols-2 gap-1.5">
          ${CHEVRON_TYPES.map(ch => `
            <button type="button" data-apply="chevron:${ch.id}" class="bg-[var(--card)] border border-[var(--card-border)] hover:border-[var(--primary)] rounded-xl p-2 flex flex-col items-center gap-1 cursor-pointer">
              <div class="svg-stage-sm rounded-lg p-1">${chevronSVG(ch.bg, ch.fg, 'sm')}</div>
              <span class="text-xs font-bold">${esc(ch.name)}</span>
            </button>`).join('')}
        </div>
      </div>`;
  } else if (vt === 'compare') {
    el.innerHTML = `<div class="space-y-2">${CONFUSION_PACKS.map(pk => {
      const items = pk.codes.map(cd => COUNTRIES.find(c=>c.code===cd)).filter(Boolean);
      return `
        <div class="bg-[var(--card)] border border-[var(--border)] rounded-xl p-2.5 space-y-1.5">
          <div class="text-xs font-extrabold">${esc(pk.label)}</div>
          <p class="text-xs text-[var(--muted-foreground)]">${esc(pk.desc)}</p>
          <div class="space-y-1">${items.map(c => `
            <button type="button" data-open="${c.code}" class="w-full text-left flex items-center gap-2 bg-[var(--content)] rounded-lg px-2 py-1 text-xs cursor-pointer hover:opacity-90">
              ${flagImg(c.code, 'xs', c.name)}<strong class="shrink-0">${c.code}</strong>
              <span class="truncate text-[var(--muted-foreground)]">${esc(c.tells)}</span>
            </button>`).join('')}</div>
        </div>`;
    }).join('')}</div>`;
  } else {
    el.innerHTML = `
      <div class="bg-[var(--card)] border border-[var(--border)] rounded-xl p-3 space-y-2 text-xs">
        <div class="font-extrabold text-sm">☀ Sun &amp; Hemisphere Rule</div>
        <div class="bg-[var(--content)] rounded-lg p-2"><strong>Red compass needle = North</strong></div>
        <div class="bg-[var(--content)] rounded-lg p-2"><strong>Sun in South</strong> → Northern Hemisphere</div>
        <div class="bg-[var(--content)] rounded-lg p-2"><strong>Sun in North</strong> → Southern Hemisphere</div>
        <div class="font-extrabold text-sm pt-2">📷 Camera Generations</div>
        ${CAMERA_GENS.map(g => `<div class="bg-[var(--content)] rounded-lg p-2"><strong>${esc(g.gen)}:</strong> ${esc(g.desc)}</div>`).join('')}
      </div>`;
  }

  el.querySelectorAll('[data-apply]').forEach(btn => btn.addEventListener('click', () => {
    const [k, v] = btn.dataset.apply.split(':');
    state.filters[k] = state.filters[k] === v ? '' : v;
    state.showAllMatches = false;
    switchTab('solve');
    syncUI();
    renderSolver();
  }));
  el.querySelectorAll('[data-open]').forEach(btn => btn.addEventListener('click', () => openSheet(btn.dataset.open)));
}

// =========================================================================
// NOTES TAB
// =========================================================================
function renderNotesTab() {
  document.getElementById('scratchpadInput').value = state.scratchpad || '';
  const entries = [];
  for (const [code, list] of Object.entries(state.customNotes)) {
    const c = COUNTRIES.find(x => x.code === code);
    list.forEach((text, idx) => entries.push({ code, name: c ? c.name : code, flag: c ? c.flag : '🌍', text, idx }));
  }
  document.getElementById('savedNotesCount').textContent = entries.length;
  const wrap = document.getElementById('savedNotesList');
  if (!entries.length) {
    wrap.innerHTML = `<p class="text-xs text-[var(--muted-foreground)]">No saved metas yet. Add tips above as you play!</p>`;
    return;
  }
  wrap.innerHTML = entries.map(e => `
    <div class="flex items-start justify-between gap-2 bg-[var(--content)] rounded-lg p-2 border border-[var(--card-border)] text-xs">
      <button type="button" data-open="${e.code}" class="text-left min-w-0 flex-1 cursor-pointer">
        <span class="inline-flex items-center gap-1 font-bold">${flagImg(e.code, 'xs', e.name)}${esc(e.name)}:</span>
        <span class="text-[var(--muted-foreground)]"> ${esc(e.text)}</span>
      </button>
      <button type="button" data-del="${e.code}:${e.idx}" class="text-[var(--error)] font-bold cursor-pointer shrink-0">✕</button>
    </div>`).join('');

  wrap.querySelectorAll('[data-open]').forEach(b => b.addEventListener('click', () => openSheet(b.dataset.open)));
  wrap.querySelectorAll('[data-del]').forEach(b => b.addEventListener('click', async () => {
    const [cc, idx] = b.dataset.del.split(':');
    state.customNotes[cc].splice(Number(idx), 1);
    if (!state.customNotes[cc].length) delete state.customNotes[cc];
    await store.set('customNotes', state.customNotes);
    renderNotesTab();
  }));
}

// =========================================================================
// FLASH DRILL (Domain, Bollard, Plate, Pole, Clue)
// =========================================================================
function nextDrill() {
  const pick = state.drill.cat === 'all' ? ['domain','bollard','plate','pole','flag','clue'][Math.floor(Math.random()*6)] : state.drill.cat;
  let pool = COUNTRIES;
  if (pick === 'bollard') pool = COUNTRIES.filter(c => c.bollards.some(b => b !== 'none'));
  if (pick === 'pole') pool = COUNTRIES.filter(c => c.poles.some(p => p !== 'none'));
  if (pick === 'plate') pool = COUNTRIES.filter(c => c.plates && c.plates.length > 0 && !['eu-blue','us-short','plain-white'].includes(c.plates[0]));
  const answer = pool[Math.floor(Math.random() * pool.length)];
  const opts = [answer, ...COUNTRIES.filter(c => c.code !== answer.code).sort(() => Math.random()-0.5).slice(0,3)].sort(() => Math.random()-0.5);
  let label = '', vis = '';
  if (pick === 'domain') { label = 'Domain (TLD)'; vis = `<div class="text-3xl font-mono font-extrabold text-[var(--link)] py-3">${esc(answer.domain)}</div>`; }
  else if (pick === 'bollard') { const bid = answer.bollards.find(b=>b!=='none'); label = 'Bollard (F/B)'; vis = `<div class="flex justify-center py-2"><div class="svg-stage rounded-lg p-2">${bollardSVG(bid, 'md')}</div></div>`; }
  else if (pick === 'plate') { const pid = answer.plates[0]; label = 'License Plate'; vis = `<div class="flex justify-center py-2"><div class="svg-stage rounded-lg px-3 py-2">${plateSVG(pid, 'md')}</div></div>`; }
  else if (pick === 'pole') { const pid = answer.poles.find(p=>p!=='none'); label = 'Utility Pole'; vis = `<div class="flex justify-center py-2"><div class="svg-stage rounded-lg p-2">${poleSVG(pid, 'md')}</div></div>`; }
  else if (pick === 'flag') { label = 'Flag'; vis = `<div class="flex justify-center py-2"><div class="svg-stage rounded-lg p-3">${flagImg(answer.code, 'xl', 'Flag clue')}</div></div>`; }
  else { label = 'Clue'; vis = `<div class="text-xs leading-relaxed py-2 px-2">${esc(answer.tells)}</div>`; }
  state.drill.current = { answer, opts, label, vis, selected: null };
  state.drill.answered = false;
  renderDrill();
}

function answerDrill(code) {
  const cur = state.drill.current;
  if (!cur || state.drill.answered) return;
  state.drill.answered = true;
  state.drill.total++;
  cur.selected = code;
  if (code === cur.answer.code) { state.drill.correct++; state.drill.streak++; } else state.drill.streak = 0;
  renderDrill();
}

function renderDrill() {
  document.getElementById('drillStreak').textContent = state.drill.streak;
  document.getElementById('drillScore').textContent = `${state.drill.correct}/${state.drill.total}`;
  const cur = state.drill.current;
  if (!cur) return;
  const ok = cur.selected === cur.answer.code;
  document.getElementById('drillStage').innerHTML = `
    <div class="bg-[var(--content)] border border-[var(--card-border)] rounded-xl p-3 text-center">
      <div class="text-xs font-bold uppercase text-[var(--muted-foreground)]">${cur.label}</div>
      ${cur.vis}
    </div>
    <div class="space-y-1.5">
      ${cur.opts.map((o, i) => {
        let extra = '';
        if (state.drill.answered) {
          if (o.code === cur.answer.code) extra = 'border-[var(--success)] bg-[var(--secondary)]';
          else if (o.code === cur.selected) extra = 'border-[var(--error)]';
          else extra = 'opacity-45';
        }
        return `<button type="button" data-opt="${o.code}" ${state.drill.answered?'disabled':''} class="w-full px-2.5 py-2 rounded-lg text-left border border-[var(--border)] bg-[var(--content)] hover:border-[var(--primary)] cursor-pointer flex items-center gap-2 text-xs font-bold ${extra}">
          <span class="font-mono text-[var(--muted-foreground)]">${i+1}</span>
          ${flagImg(o.code, 'xs', o.name)}<span>${esc(o.name)}</span>
        </button>`;
      }).join('')}
    </div>
    ${state.drill.answered ? `
      <div class="rounded-lg p-2 border bg-[var(--content)] ${ok?'border-[var(--success)]':'border-[var(--error)]'} text-xs flex items-center justify-between gap-2">
        <span class="truncate"><strong class="${ok?'text-[var(--success)]':'text-[var(--error)]'}">${ok?'Correct!':esc(cur.answer.name)}</strong></span>
        <button id="nextDrillBtn" type="button" class="px-2.5 py-1 rounded-md text-xs font-bold bg-[var(--primary)] text-[var(--primary-foreground)] cursor-pointer shrink-0">Next →</button>
      </div>` : ''}`;
  document.querySelectorAll('#drillStage [data-opt]').forEach(b => b.addEventListener('click', () => answerDrill(b.dataset.opt)));
  const nb = document.getElementById('nextDrillBtn');
  if (nb) nb.addEventListener('click', nextDrill);
}

// =========================================================================
// TABS & EVENTS
// =========================================================================
function switchTab(tab) {
  state.tab = tab;
  document.querySelectorAll('#tabBar [role="tab"]').forEach(b => b.setAttribute('aria-selected', b.dataset.tab === tab ? 'true' : 'false'));
  document.querySelectorAll('main > section[role="tabpanel"]').forEach(s => s.classList.toggle('hidden', s.id !== `panel-${tab}`));
  if (tab === 'visuals') renderVisuals();
  if (tab === 'notes') renderNotesTab();
  if (tab === 'drill' && !state.drill.current) nextDrill();
}

function resetRound() {
  state.newOnly = false;
  Object.keys(state.filters).forEach(k => state.filters[k] = '');
  document.getElementById('smartInput').value = '';
  state.showAllMatches = false;
  syncUI();
  renderSolver();
  showToast('New round — all clues cleared');
}

function wireEvents() {
  document.querySelectorAll('#tabBar [role="tab"]').forEach(b => b.addEventListener('click', () => switchTab(b.dataset.tab)));

  const smartInput = document.getElementById('smartInput');
  document.getElementById('smartInputForm').addEventListener('submit', e => {
    e.preventDefault();
    const added = smartParseAndApply(smartInput.value);
    if (added.length) {
      smartInput.value = '';
      switchTab('solve');
      syncUI();
      renderSolver();
      showToast(`Added: ${added.join(' · ')}`);
    }
  });
  smartInput.addEventListener('input', e => {
    state.filters.query = e.target.value;
    if (state.tab !== 'solve' && e.target.value.trim()) switchTab('solve');
    syncUI();
    renderSolver();
  });
  smartInput.addEventListener('paste', () => {
    setTimeout(() => {
      if (smartInput.value.trim()) {
        const added = smartParseAndApply(smartInput.value);
        if (added.length && !(added.length === 1 && added[0].startsWith('"'))) {
          state.filters.query = '';
          smartInput.value = '';
          showToast(`Detected: ${added.join(' · ')}`);
        }
        switchTab('solve');
        syncUI();
        renderSolver();
      }
    }, 10);
  });

  document.getElementById('f-domain').addEventListener('input', e => {
    state.filters.domain = e.target.value;
    syncUI();
    renderSolver();
  });

  document.getElementById('newOnlyBtn').addEventListener('click', () => {
    state.newOnly = !state.newOnly;
    syncUI();
    renderSolver();
  });

  document.querySelectorAll('.mode-btn').forEach(b => b.addEventListener('click', () => {
    state.ranked = b.dataset.mode === 'ranked';
    syncUI();
    renderSolver();
  }));
  document.getElementById('toggleAllMatchesBtn').addEventListener('click', () => {
    state.showAllMatches = !state.showAllMatches;
    syncUI();
    renderSolver();
  });
  document.getElementById('newRoundBtn').addEventListener('click', resetRound);
  document.getElementById('themeToggleBtn').addEventListener('click', async () => {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    await store.set('theme', state.theme);
    syncUI();
  });

  document.querySelectorAll('#visualSubNav [data-vis]').forEach(b => b.addEventListener('click', () => {
    state.visualTab = b.dataset.vis;
    document.querySelectorAll('#visualSubNav [data-vis]').forEach(x => x.setAttribute('data-active', x.dataset.vis === state.visualTab ? 'true' : 'false'));
    renderVisuals();
  }));

  document.getElementById('scratchpadInput').addEventListener('input', e => {
    state.scratchpad = e.target.value;
    store.set('scratchpad', state.scratchpad);
  });
  document.getElementById('parseScratchBtn').addEventListener('click', () => {
    const added = smartParseAndApply(document.getElementById('scratchpadInput').value);
    switchTab('solve');
    syncUI();
    renderSolver();
    showToast(added.length ? `Detected: ${added.join(' · ')}` : 'Type clues in scratchpad first');
  });
  document.getElementById('clearScratchBtn').addEventListener('click', () => {
    state.scratchpad = '';
    document.getElementById('scratchpadInput').value = '';
    store.set('scratchpad', '');
  });
  document.getElementById('addMetaForm').addEventListener('submit', async e => {
    e.preventDefault();
    const cc = document.getElementById('metaCountrySelect').value;
    const val = document.getElementById('metaNoteInput').value.trim();
    if (!val) return;
    if (!state.customNotes[cc]) state.customNotes[cc] = [];
    state.customNotes[cc].unshift(val);
    document.getElementById('metaNoteInput').value = '';
    await store.set('customNotes', state.customNotes);
    renderNotesTab();
    showToast(`Saved note for ${cc}`);
  });
  document.getElementById('exportNotesBtn').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(JSON.stringify(state.customNotes, null, 2));
      showToast('Copied notes JSON to clipboard');
    } catch (e) { showToast('Clipboard unavailable'); }
  });

  document.querySelectorAll('#drillCatBar [data-cat]').forEach(b => b.addEventListener('click', () => {
    state.drill.cat = b.dataset.cat;
    document.querySelectorAll('#drillCatBar [data-cat]').forEach(x => x.setAttribute('data-active', x.dataset.cat === state.drill.cat ? 'true' : 'false'));
    nextDrill();
  }));

  const closeSheet = () => document.getElementById('countrySheet').classList.add('hidden');
  document.getElementById('closeSheetBtn').addEventListener('click', closeSheet);
  document.getElementById('countrySheet').addEventListener('click', e => { if (e.target.id === 'countrySheet') closeSheet(); });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { closeSheet(); return; }
    if (e.altKey && e.key.toLowerCase() === 'r') { e.preventDefault(); resetRound(); return; }
    if (e.key === '/' && !['INPUT','TEXTAREA','SELECT'].includes(document.activeElement.tagName)) {
      e.preventDefault(); smartInput.focus(); return;
    }
    if (state.tab === 'drill' && !['INPUT','TEXTAREA'].includes(document.activeElement.tagName)) {
      const cur = state.drill.current;
      if (!cur) return;
      if (!state.drill.answered && ['1','2','3','4'].includes(e.key)) {
        const o = cur.opts[Number(e.key)-1];
        if (o) answerDrill(o.code);
      } else if (state.drill.answered && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault(); nextDrill();
      }
    }
  });
}

(async function init() {
  state.theme = await store.get('theme', 'dark');
  state.customNotes = await store.get('customNotes', {});
  state.scratchpad = await store.get('scratchpad', '');
  buildDock();
  wireEvents();
  syncUI();
  renderSolver();
})();
