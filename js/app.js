'use strict';
/* Pickment.io: roll, lock, tweak and share color palettes. */

const colorDatabase = {"#4100F5":"Klein Blue","#CDF564":"Citric","#9BF0E1":"Aquamarine","#F037A5":"Fuchsia","#FF4632":"Tangerine","#191414":"Black","#00D084":"Gradient","#FF0000":"Red","#00FF00":"Lime","#0000FF":"Blue","#FFFF00":"Yellow","#FF00FF":"Magenta","#00FFFF":"Cyan","#FFA500":"Orange","#800080":"Purple","#FFC0CB":"Pink","#A52A2A":"Brown","#808080":"Gray","#000000":"Black","#FFFFFF":"White","#FFD700":"Gold","#C0C0C0":"Silver","#4B0082":"Indigo","#EE82EE":"Violet","#F5DEB3":"Wheat","#8B4513":"Saddle Brown","#2F4F4F":"Dark Slate","#00CED1":"Dark Turquoise","#9400D3":"Dark Violet","#FF1493":"Deep Pink","#00BFFF":"Deep Sky","#696969":"Dim Gray","#1E90FF":"Dodger Blue","#B22222":"Fire Brick","#228B22":"Forest Green","#DCDCDC":"Gainsboro","#DAA520":"Goldenrod","#008000":"Green","#ADFF2F":"Green Yellow","#F0FFF0":"Honeydew","#FF69B4":"Hot Pink","#CD5C5C":"Indian Red","#FFFFF0":"Ivory","#F0E68C":"Khaki","#E6E6FA":"Lavender","#7CFC00":"Lawn Green","#FFFACD":"Lemon Chiffon","#ADD8E6":"Light Blue","#F08080":"Light Coral","#E0FFFF":"Light Cyan","#90EE90":"Light Green","#FFB6C1":"Light Pink","#FFA07A":"Light Salmon","#20B2AA":"Light Sea","#87CEFA":"Light Sky","#778899":"Light Slate","#B0C4DE":"Light Steel","#FFFFE0":"Light Yellow","#32CD32":"Lime Green","#FAF0E6":"Linen","#800000":"Maroon","#66CDAA":"Medium Aqua","#0000CD":"Medium Blue","#BA55D3":"Medium Orchid","#9370DB":"Medium Purple","#3CB371":"Medium Sea","#7B68EE":"Medium Slate","#00FA9A":"Medium Spring","#48D1CC":"Medium Turquoise","#C71585":"Medium Violet","#191970":"Midnight Blue","#F5FFFA":"Mint Cream","#FFE4E1":"Misty Rose","#FFE4B5":"Moccasin","#FFDEAD":"Navajo White","#000080":"Navy","#FDF5E6":"Old Lace","#808000":"Olive","#6B8E23":"Olive Drab","#FF4500":"Orange Red","#DA70D6":"Orchid","#EEE8AA":"Pale Goldenrod","#98FB98":"Pale Green","#AFEEEE":"Pale Turquoise","#DB7093":"Pale Violet","#FFEFD5":"Papaya Whip","#FFDAB9":"Peach Puff","#CD853F":"Peru","#DDA0DD":"Plum","#B0E0E6":"Powder Blue","#BC8F8F":"Rosy Brown","#4169E1":"Royal Blue","#FA8072":"Salmon","#F4A460":"Sandy Brown","#2E8B57":"Sea Green","#FFF5EE":"Seashell","#A0522D":"Sienna","#87CEEB":"Sky Blue","#6A5ACD":"Slate Blue","#708090":"Slate Gray","#FFFAFA":"Snow","#00FF7F":"Spring Green","#4682B4":"Steel Blue","#D2B48C":"Tan","#008080":"Teal","#D8BFD8":"Thistle","#FF6347":"Tomato","#40E0D0":"Turquoise","#F5DEB3":"Wheat","#F5F5F5":"White Smoke","#9ACD32":"Yellow Green","#E0FFFF":"Azure","#F0F8FF":"Alice Blue","#FAEBD7":"Antique White","#F5FFFA":"Mint Cream","#E6F2FF":"Alice Blue","#F0FFFF":"Azure","#FFFAFA":"Snow","#F5F5DC":"Beige","#FFE4C4":"Bisque","#FFEBCD":"Blanched Almond","#8A2BE2":"Blue Violet","#A9A9A9":"Dark Gray","#006666":"Dark Cyan","#8B008B":"Dark Magenta","#556B2F":"Dark Khaki","#DC143C":"Crimson","#00008B":"Dark Blue","#008B8B":"Dark Cyan","#8B0000":"Dark Red","#4169E1":"Royal Blue","#1C1C1C":"Ebon","#2F4F4F":"Dark Slate Gray","#97FFFF":"Dark Turquoise Light","#00CED1":"Dark Turquoise","#9400D3":"Dark Violet","#FF8C00":"Dark Orange","#8FBC8F":"Dark Sea Green","#3CB371":"Medium Sea Green","#20B2AA":"Light Sea Green","#FFB6C1":"Light Pink","#FFC0CB":"Pink","#FFB347":"Pastel Orange","#FFDAB9":"Peach Puff","#B0E0E6":"Powder Blue","#87CEEB":"Sky Blue","#87CEFA":"Light Sky Blue","#00BFFF":"Deep Sky Blue","#ADD8E6":"Light Blue","#B0C4DE":"Light Steel Blue","#BFEFFF":"Light Cyan","#D3D3D3":"Light Gray","#FFE4B5":"Moccasin","#8B7355":"Burlywood","#CD5C5C":"Indian Red","#F08080":"Light Coral","#FA8072":"Salmon","#FF7F50":"Coral","#FFD700":"Gold","#FFA500":"Orange","#FF8C00":"Dark Orange","#FF6347":"Tomato","#FF4500":"Orange Red","#DC143C":"Crimson","#C71585":"Medium Violet Red","#FF1493":"Deep Pink","#FF69B4":"Hot Pink","#FFB6C1":"Light Pink","#FFC0CB":"Pink","#FFDAB9":"Peach Puff","#FFEFD5":"Papaya Whip","#FFEBCD":"Blanched Almond","#FFE4B5":"Moccasin","#FFDEAD":"Navajo White","#FFDBAC":"Peach","#E9967A":"Dark Salmon","#F08080":"Light Salmon","#CD5C5C":"Indian Red","#8B4513":"Saddle Brown","#A0522D":"Sienna","#D2B48C":"Tan","#DEB887":"Burlywood","#D2691E":"Chocolate","#BC8F8F":"Rosy Brown","#CD853F":"Peru","#DAA520":"Goldenrod","#B8860B":"Dark Goldenrod","#FFD700":"Gold","#FFFF00":"Yellow","#FFFFE0":"Light Yellow","#FFFACD":"Lemon Chiffon","#FAFAD2":"Light Goldenrod","#FFEFD5":"Papaya Whip","#FFEBCD":"Blanched Almond","#FFDAB9":"Peach Puff","#FFDEAD":"Navajo White","#FFDBAC":"Peach","#FFE4B5":"Moccasin","#ADFF2F":"Green Yellow","#7FFF00":"Chartreuse","#7CFC00":"Lawn Green","#00FF00":"Lime","#32CD32":"Lime Green","#3CB371":"Medium Sea Green","#2E8B57":"Sea Green","#228B22":"Forest Green","#008000":"Green","#006400":"Dark Green","#556B2F":"Dark Khaki","#6B8E23":"Olive Drab","#808000":"Olive","#9ACD32":"Yellow Green","#FFFACD":"Lemon Chiffon","#F0E68C":"Khaki","#EEE8AA":"Pale Goldenrod","#BDB76B":"Dark Khaki","#F5DEB3":"Wheat","#FFD700":"Gold","#DAA520":"Goldenrod","#B8860B":"Dark Goldenrod","#CD853F":"Peru","#DEB887":"Burlywood","#D2B48C":"Tan","#BC8F8F":"Rosy Brown","#8B4513":"Saddle Brown","#A0522D":"Sienna","#D2691E":"Chocolate","#FF8C00":"Dark Orange","#FFA500":"Orange","#FF6347":"Tomato","#FF4500":"Orange Red","#DC143C":"Crimson","#FF0000":"Red","#8B0000":"Dark Red","#800000":"Maroon","#CD5C5C":"Indian Red","#F08080":"Light Coral","#FA8072":"Salmon","#E9967A":"Dark Salmon","#FF7F50":"Coral","#FF6347":"Tomato","#FF69B4":"Hot Pink","#FF1493":"Deep Pink","#C71585":"Medium Violet Red","#EE82EE":"Violet","#DA70D6":"Orchid","#BA55D3":"Medium Orchid","#9370DB":"Medium Purple","#8B008B":"Dark Magenta","#800080":"Purple","#4B0082":"Indigo","#9932CC":"Dark Orchid","#9400D3":"Dark Violet","#6A0DAD":"Blue Violet","#8A2BE2":"Blue Violet","#0000CD":"Medium Blue","#0000FF":"Blue","#00008B":"Dark Blue","#000080":"Navy","#191970":"Midnight Blue","#00CED1":"Dark Turquoise","#40E0D0":"Turquoise","#20B2AA":"Light Sea Green","#48D1CC":"Medium Turquoise","#7FFFD4":"Aquamarine","#AFEEEE":"Pale Turquoise","#00FFFF":"Cyan","#00FF00":"Lime","#32CD32":"Lime Green","#00FA9A":"Medium Spring Green","#F0FFF0":"Honeydew","#F5FFFA":"Mint Cream","#F0FFFF":"Azure","#E0FFFF":"Light Cyan","#FFFF00":"Yellow","#FFFACD":"Lemon Chiffon","#FFFAF0":"Floral White","#FFFFF0":"Ivory","#FFFBF0":"Old Lace"};

/* ==========================================================================
   Helpers
   ========================================================================== */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const wait = ms => new Promise(r => setTimeout(r, ms));
const mqCompact = matchMedia('(max-width: 768px)');
const mqReduced = matchMedia('(prefers-reduced-motion: reduce)');
const isCompact = () => mqCompact.matches;
const isTouch = () => matchMedia('(hover: none)').matches;
const store = {
  get(k, f) { try { const v = localStorage.getItem(k); return v === null ? f : JSON.parse(v); } catch (e) { return f; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
};
const track = (name, params) => { try { if (typeof window.gtag === 'function') window.gtag('event', name, params || {}); } catch (e) {} };
const escapeXml = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' }[c]));

const ICONS = {
  lock: '<svg viewBox="0 0 24 24"><rect x="4" y="11" width="16" height="10" rx="2.5"/><path d="M8 11V7.5a4 4 0 0 1 8 0V11"/></svg>',
  unlock: '<svg viewBox="0 0 24 24"><rect x="4" y="11" width="16" height="10" rx="2.5"/><path d="M8 11V7.5a4 4 0 0 1 7.8-1.2"/></svg>',
  reroll: '<svg viewBox="0 0 24 24"><path d="M21 4v6h-6"/><path d="M3 20v-6h6"/><path d="M3.5 9a9 9 0 0 1 14.9-3.4L21 10M3 14l2.6 4.4A9 9 0 0 0 20.5 15"/></svg>',
  edit: '<svg viewBox="0 0 24 24"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>',
  copy: '<svg viewBox="0 0 24 24"><rect x="9" y="9" width="12" height="12" rx="2.5"/><path d="M5 15H4.5A1.5 1.5 0 0 1 3 13.5v-9A1.5 1.5 0 0 1 4.5 3h9A1.5 1.5 0 0 1 15 4.5V5"/></svg>',
  check: '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7"/></svg>',
  image: '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/></svg>',
  file: '<svg viewBox="0 0 24 24"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/></svg>',
  code: '<svg viewBox="0 0 24 24"><path d="M16 18l6-6-6-6M8 6l-6 6 6 6"/></svg>',
  hash: '<svg viewBox="0 0 24 24"><path d="M4 9h16M4 15h16M10 3L8 21M16 3l-2 18"/></svg>',
  link: '<svg viewBox="0 0 24 24"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>',
  alert: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16.5v.01"/></svg>'
};

/* ==========================================================================
   Color math
   ========================================================================== */
const normHex = h => {
  if (typeof h !== 'string') return null;
  let x = h.trim().replace(/^#/, '');
  if (/^[0-9a-f]{3}$/i.test(x)) x = x.split('').map(c => c + c).join('');
  return /^[0-9a-f]{6}$/i.test(x) ? '#' + x.toUpperCase() : null;
};
const hexToRgb = h => { const x = h.replace('#', ''); return { r: parseInt(x.slice(0, 2), 16), g: parseInt(x.slice(2, 4), 16), b: parseInt(x.slice(4, 6), 16) }; };
const rgbToHex = (r, g, b) => '#' + [r, g, b].map(v => Math.round(v).toString(16).padStart(2, '0')).join('').toUpperCase();
const rgbToCmyk = (r, g, b) => {
  let c = 1 - r / 255, m = 1 - g / 255, y = 1 - b / 255; const k = Math.min(c, m, y);
  if (k === 1) return { c: 0, m: 0, y: 0, k: 100 };
  return { c: Math.round((c - k) / (1 - k) * 100), m: Math.round((m - k) / (1 - k) * 100), y: Math.round((y - k) / (1 - k) * 100), k: Math.round(k * 100) };
};
const luminance = h => {
  const { r, g, b } = hexToRgb(h);
  const [R, G, B] = [r, g, b].map(v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); });
  return 0.2126 * R + 0.7152 * G + 0.0722 * B;
};
const contrast = (a, b) => { const l1 = luminance(a), l2 = luminance(b); return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05); };
const rgbToHsv = (r, g, b) => {
  r /= 255; g /= 255; b /= 255; const max = Math.max(r, g, b), min = Math.min(r, g, b); let h = 0;
  if (max !== min) { const d = max - min; if (max === r) h = ((g - b) / d + (g < b ? 6 : 0)) / 6; else if (max === g) h = ((b - r) / d + 2) / 6; else h = ((r - g) / d + 4) / 6; }
  return { h, s: max === 0 ? 0 : (max - min) / max, v: max };
};
const sortByHue = cs => cs.map(c => { const { r, g, b } = hexToRgb(c); return { c, h: rgbToHsv(r, g, b).h }; }).sort((a, b) => a.h - b.h).map(x => x.c);
const average = cs => { let r = 0, g = 0, b = 0; cs.forEach(c => { const x = hexToRgb(c); r += x.r; g += x.g; b += x.b; }); return rgbToHex(r / cs.length, g / cs.length, b / cs.length); };
const opposite = h => { const { r, g, b } = hexToRgb(h); return rgbToHex(255 - r, 255 - g, 255 - b); };
const randomHex = () => '#' + Math.floor(Math.random() * 0x1000000).toString(16).padStart(6, '0').toUpperCase();
const bestInk = h => contrast(h, '#000000') >= contrast(h, '#FFFFFF') ? '#111111' : '#FFFFFF';

const MIN_CONTRAST = 3;
const pairOf = i => i ^ 1;

function generatePalette(colors, locked) {
  const out = colors.slice();
  for (let p = 0; p < 3; p++) {
    const a = p * 2, b = a + 1;
    if (locked[a] && locked[b]) continue;
    let ok = false;
    for (let t = 0; t < 400 && !ok; t++) {
      const ca = locked[a] ? colors[a] : randomHex();
      const cb = locked[b] ? colors[b] : randomHex();
      if (contrast(ca, cb) >= MIN_CONTRAST) { out[a] = ca; out[b] = cb; ok = true; }
    }
    if (!ok) { if (!locked[a]) out[a] = bestInk(out[b]); else out[b] = bestInk(out[a]); }
  }
  return out;
}
function pickContrasting(i, colors) {
  const partner = colors[pairOf(i)];
  for (let t = 0; t < 200; t++) { const c = randomHex(); if (c !== colors[i] && contrast(c, partner) >= MIN_CONTRAST) return c; }
  return bestInk(partner);
}

/* ==========================================================================
   Color names (local dictionary first, then public APIs, cached)
   ========================================================================== */
const DB_ENTRIES = Object.entries(colorDatabase).map(([h, n]) => [h, n, hexToRgb(h)]);
const nameCache = new Map(Object.entries(store.get('pk_names', {})));
const pendingNames = new Map();
function localName(hex) {
  const t = hexToRgb(hex); let best = 'Custom', min = Infinity;
  for (const [, n, rgb] of DB_ENTRIES) { const d = (t.r - rgb.r) ** 2 + (t.g - rgb.g) ** 2 + (t.b - rgb.b) ** 2; if (d < min) { min = d; best = n; } }
  return best;
}
function knownName(hex) { return colorDatabase[hex] || nameCache.get(hex) || null; }
async function fetchJSON(url, ms = 2500) {
  const ctl = new AbortController(); const t = setTimeout(() => ctl.abort(), ms);
  try { const r = await fetch(url, { signal: ctl.signal }); if (!r.ok) throw new Error(r.status); return await r.json(); } finally { clearTimeout(t); }
}
function persistNames() {
  const obj = {}; const entries = Array.from(nameCache.entries()).slice(-400);
  entries.forEach(([k, v]) => { obj[k] = v; }); store.set('pk_names', obj);
}
function getName(hex) {
  const k = knownName(hex); if (k) return Promise.resolve(k);
  if (pendingNames.has(hex)) return pendingNames.get(hex);
  const h = hex.slice(1);
  const p = (async () => {
    let name = null;
    try { const d = await fetchJSON(`https://api.color.pizza/v1/?values=${h}&list=bestOf`); name = d?.colors?.[0]?.name || null; } catch (e) {}
    if (!name) { try { const d = await fetchJSON(`https://www.thecolorapi.com/id?hex=${h}`); name = d?.name?.value || null; } catch (e) {} }
    if (name) { nameCache.set(hex, name); persistNames(); }
    pendingNames.delete(hex);
    return name || localName(hex);
  })();
  pendingNames.set(hex, p);
  return p;
}
/* Wait a short moment for names so they land with the colors; late names fade in. */
async function warmNames(colors, budget = 700) {
  await Promise.race([Promise.all(colors.map(getName)), wait(budget)]);
}

/* ==========================================================================
   State
   ========================================================================== */
const DEFAULT_COLORS = ['#4100F5', '#CDF564', '#9BF0E1', '#F037A5', '#FF4632', '#191414'];
const FONTS = $$('#fontGrid .font-item').map(b => b.dataset.font);
const fontLabel = f => f.split(',')[0].replace(/'/g, '').trim();

const state = {
  colors: DEFAULT_COLORS.slice(),
  locked: [false, false, false, false, false, false],
  font: FONTS[0],
  dark: false
};
let historyStack = [], historyIndex = -1;
let rolling = false;
const busyCols = new Set();
let ready = false;

/* ==========================================================================
   Palette DOM
   ========================================================================== */
const paletteEl = $('#palette');
const cols = [];
let gradientCol;

function buildPalette() {
  paletteEl.innerHTML = '';
  for (let i = 0; i < 6; i++) {
    const col = document.createElement('div');
    col.className = 'col';
    col.dataset.i = i;
    col.setAttribute('role', 'group');
    col.innerHTML = `
      <button class="col-info" type="button"><span class="hex"></span><span class="meta rgb"></span><span class="meta cmyk"></span><span class="copied-label">Copied!</span></button>
      <div class="col-actions">
        <button type="button" data-act="lock" data-tip="Lock · ${i + 1}"></button>
        <button type="button" data-act="reroll" data-tip="New color" aria-label="New color">${ICONS.reroll}</button>
        <button type="button" data-act="copy" data-tip="Copy HEX" aria-label="Copy HEX">${ICONS.copy}</button>
        <button type="button" data-act="edit" data-tip="Edit" aria-label="Edit color">${ICONS.edit}</button>
      </div>
      <div class="col-name"></div>
      <div class="lock-badge" aria-hidden="true">${ICONS.lock}</div>
      <span class="swipe-cue left" aria-hidden="true">${ICONS.lock}</span>
      <span class="swipe-cue right" aria-hidden="true">${ICONS.reroll}</span>`;
    paletteEl.appendChild(col);
    cols.push(col);
  }
  gradientCol = document.createElement('div');
  gradientCol.className = 'col is-gradient';
  gradientCol.setAttribute('role', 'group');
  gradientCol.setAttribute('aria-label', 'Gradient of the palette. Click to copy its CSS');
  gradientCol.innerHTML = `<button class="col-info" type="button" aria-label="Copy gradient CSS"><span class="hex">GRADIENT</span><span class="meta">${isTouch() ? 'Tap' : 'Click'} to copy CSS</span><span class="copied-label">CSS copied!</span></button><div class="col-name">Gradient</div>`;
  paletteEl.appendChild(gradientCol);
}

function setName(el, hex, animate) {
  const nameEl = el.querySelector('.col-name');
  const immediate = knownName(hex);
  const apply = n => {
    if (nameEl.textContent === n) return;
    if (animate && nameEl.textContent) {
      nameEl.classList.add('swap');
      setTimeout(() => { nameEl.textContent = n; fitName(nameEl); nameEl.classList.remove('swap'); }, 220);
    } else { nameEl.textContent = n; fitName(nameEl); }
  };
  apply(immediate || localName(hex));
  if (!immediate) getName(hex).then(n => { if (state.colors[+el.dataset.i] === hex) apply(n); });
}

/* Shrink long names so they fit instead of being cut off */
function fitName(el) {
  el.style.fontSize = '';
  const vertical = getComputedStyle(el).writingMode.startsWith('vertical');
  const over = () => vertical ? el.scrollHeight > el.clientHeight + 1 : el.scrollWidth > el.clientWidth + 1;
  let size = parseFloat(getComputedStyle(el).fontSize); const min = vertical ? 30 : 22;
  for (let n = 0; n < 14 && over() && size > min; n++) { size *= 0.9; el.style.fontSize = size + 'px'; }
}
function fitAllNames() { $$('.col-name', paletteEl).forEach(fitName); }

function paintColumn(i, opts = {}) {
  const col = cols[i];
  const hex = opts.preview || state.colors[i];
  const ink = state.colors[pairOf(i)];
  col.style.setProperty('--bg', hex);
  col.style.setProperty('--ink', ink);
  if (opts.preview) return;
  const { r, g, b } = hexToRgb(hex); const k = rgbToCmyk(r, g, b);
  col.querySelector('.hex').textContent = hex;
  col.querySelector('.rgb').textContent = `RGB ${r} ${g} ${b}`;
  col.querySelector('.cmyk').textContent = `C${k.c} M${k.m} Y${k.y} K${k.k}`;
  col.querySelector('.col-info').setAttribute('aria-label', `Copy ${hex}`);
  setName(col, hex, opts.animateName);
  paintLock(i);
}
function paintLock(i) {
  const col = cols[i]; const on = state.locked[i];
  col.classList.toggle('locked', on);
  const btn = col.querySelector('[data-act="lock"]');
  btn.innerHTML = on ? ICONS.lock : ICONS.unlock;
  btn.setAttribute('aria-pressed', on);
  btn.setAttribute('aria-label', on ? 'Unlock color' : 'Lock color');
  btn.dataset.tip = (on ? 'Unlock' : 'Lock') + ` · ${i + 1}`;
  col.querySelector('[data-act="reroll"]').disabled = on;
  col.setAttribute('aria-label', `Color ${i + 1}, ${state.colors[i]}${on ? ', locked' : ''}`);
}
function gradientStops() { return sortByHue(state.colors); }
function gradientCss(dir) { return `linear-gradient(${dir}, ${gradientStops().join(', ')})`; }
function paintGradient() {
  gradientCol.style.background = gradientCss(isCompact() ? 'to right' : 'to bottom');
  const ink = opposite(average(gradientStops()));
  gradientCol.style.setProperty('--ink', ink);
  gradientCol.style.setProperty('--bg', average(gradientStops()));
}
function paintAll(animateNames) {
  for (let i = 0; i < 6; i++) paintColumn(i, { animateName: animateNames });
  paintGradient();
  paintChrome();
}
function paintChrome() {
  paletteEl.style.fontFamily = state.font;
  const root = document.documentElement.style;
  state.colors.forEach((c, i) => root.setProperty(`--c${i}`, c));
  const meta = $('meta[name="theme-color"]'); if (meta) meta.content = state.colors[0];
  updateFavicon();
}

/* Live favicon that mirrors the palette */
let favCanvas;
function updateFavicon() {
  try {
    favCanvas = favCanvas || document.createElement('canvas');
    favCanvas.width = favCanvas.height = 64;
    const x = favCanvas.getContext('2d');
    x.clearRect(0, 0, 64, 64);
    x.save(); x.beginPath();
    if (x.roundRect) x.roundRect(0, 0, 64, 64, 16); else x.rect(0, 0, 64, 64);
    x.clip();
    [[0, 0, 0], [1, 32, 0], [3, 0, 32], [4, 32, 32]].forEach(([i, px, py]) => { x.fillStyle = state.colors[i]; x.fillRect(px, py, 32, 32); });
    x.restore();
    let link = $('link[rel="icon"]');
    if (!link) { link = document.createElement('link'); link.rel = 'icon'; document.head.appendChild(link); }
    link.type = 'image/png'; link.href = favCanvas.toDataURL('image/png');
  } catch (e) {}
}

/* ==========================================================================
   Animations
   ========================================================================== */
const animated = () => !mqReduced.matches;
function playOut(els) {
  if (!animated()) return Promise.resolve();
  els.forEach(el => { el.classList.remove('in'); void el.offsetWidth; el.classList.add('out'); });
  return wait(330);
}
function playIn(els, stagger = 0.22) {
  if (!animated()) { els.forEach(el => el.classList.remove('out', 'in', 'pre')); return Promise.resolve(); }
  let last = 0;
  els.forEach(el => {
    const d = els.length > 1 ? Math.random() * stagger : 0; last = Math.max(last, d);
    el.style.setProperty('--d', d.toFixed(3) + 's');
    el.classList.remove('out'); void el.offsetWidth; el.classList.add('in'); el.classList.remove('pre');
  });
  setTimeout(() => { paletteEl.classList.remove('thud'); void paletteEl.offsetWidth; paletteEl.classList.add('thud'); }, (last + 0.42) * 1000);
  return wait((last + 0.62) * 1000).then(() => els.forEach(el => el.classList.remove('in')));
}

/* ==========================================================================
   History + persistence
   ========================================================================== */
function persist() {
  store.set('currentColors', state.colors);
  store.set('lockedColors', state.locked);
  store.set('pk_font', state.font);
  updateURL();
}
function pushHistory() {
  historyStack = historyStack.slice(0, historyIndex + 1);
  historyStack.push(state.colors.slice());
  if (historyStack.length > 100) historyStack.shift();
  historyIndex = historyStack.length - 1;
  updateHistoryButtons();
}
function updateHistoryButtons() {
  $$('[data-action="undo"]').forEach(b => { b.disabled = historyIndex <= 0; });
  $$('[data-action="redo"]').forEach(b => { b.disabled = historyIndex >= historyStack.length - 1; });
}
function commit(colors, animateNames) {
  state.colors = colors.slice();
  pushHistory();
  paintAll(animateNames);
  persist();
}
function travel(step) {
  const target = historyIndex + step;
  if (rolling || busyCols.size || target < 0 || target >= historyStack.length) return;
  historyIndex = target;
  state.colors = historyStack[historyIndex].slice();
  paintAll(true);
  persist();
  updateHistoryButtons();
  track(step < 0 ? 'undo' : 'redo');
}

/* URL sharing */
function shareURL() {
  const p = new URLSearchParams();
  p.set('palette', state.colors.map(c => c.slice(1)).join('-'));
  if (state.font !== FONTS[0]) p.set('font', fontLabel(state.font));
  return `${location.origin}${location.pathname}?${p.toString()}`;
}
function updateURL() {
  try { history.replaceState(null, '', shareURL().replace(location.origin, '')); } catch (e) {}
}
function readURL() {
  const qs = new URLSearchParams(location.search);
  const out = {};
  const pal = qs.get('palette') || qs.get('p');
  if (pal) {
    const parts = pal.split(/[,\-\s]+/).map(normHex).filter(Boolean);
    if (parts.length >= 6) out.colors = parts.slice(0, 6);
  }
  const f = qs.get('font');
  if (f) {
    let v = f; try { v = decodeURIComponent(f); } catch (e) {}
    const match = FONTS.find(x => v.toLowerCase().includes(fontLabel(x).toLowerCase()));
    if (match) out.font = match;
  }
  if (qs.get('dark') === '1') out.dark = true;
  return out;
}

/* ==========================================================================
   Actions
   ========================================================================== */
async function roll() {
  if (!ready || rolling || busyCols.size) return;
  rolling = true; setRollBusy(true); dismissHint();
  const next = generatePalette(state.colors, state.locked);
  const moving = cols.filter((_, i) => !state.locked[i]).concat(gradientCol);
  await Promise.all([playOut(moving), warmNames(next, 650)]);
  commit(next);
  await playIn(moving);
  rolling = false; setRollBusy(false);
  track('roll');
}
function setRollBusy(on) { $$('[data-action="roll"]').forEach(b => b.classList.toggle('busy', on)); }

async function rerollOne(i) {
  if (!ready || rolling || busyCols.has(i)) return;
  if (state.locked[i]) { nope(cols[i]); return; }
  busyCols.add(i); dismissHint();
  const next = state.colors.slice(); next[i] = pickContrasting(i, state.colors);
  await Promise.all([playOut([cols[i]]), warmNames([next[i]], 500)]);
  commit(next);
  await playIn([cols[i]]);
  busyCols.delete(i);
  haptic('reroll');
  track('reroll_color');
}
function nope(el) { el.classList.remove('nope'); void el.offsetWidth; el.classList.add('nope'); setTimeout(() => el.classList.remove('nope'), 320); }

function toggleLock(i) {
  dismissHint();
  state.locked[i] = !state.locked[i];
  paintLock(i);
  store.set('lockedColors', state.locked);
  haptic(state.locked[i] ? 'lock' : 'unlock');
  track(state.locked[i] ? 'lock' : 'unlock');
}

function haptic(type) {
  if (!isTouch() || !('vibrate' in navigator)) return;
  try { navigator.vibrate(type === 'lock' ? [8, 12, 8] : type === 'unlock' ? 16 : 25); } catch (e) {}
}

async function copyText(text) {
  try { await navigator.clipboard.writeText(text); return true; }
  catch (e) {
    const ta = document.createElement('textarea'); ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select(); let ok = false; try { ok = document.execCommand('copy'); } catch (er) {}
    ta.remove(); return ok;
  }
}
async function copyColor(i, infoEl) {
  const hex = state.colors[i];
  if (await copyText(hex)) {
    flashCopied(infoEl || cols[i].querySelector('.col-info'));
    toast(`${hex} copied`, { color: hex });
    track('copy_hex');
  }
}
function flashCopied(el) {
  el.classList.add('copied'); clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.remove('copied'), 1100);
}

/* Toasts */
function toast(msg, opts = {}) {
  const wrap = $('#toasts');
  while (wrap.children.length > 2) wrap.firstChild.remove();
  const t = document.createElement('div'); t.className = 'toast';
  const lead = opts.color ? `<span class="chip" style="background:${opts.color}"></span>` : (opts.icon ? ICONS[opts.icon] : ICONS.check);
  t.innerHTML = lead + '<span></span>'; t.lastChild.textContent = msg;
  wrap.appendChild(t);
  requestAnimationFrame(() => t.classList.add('show'));
  setTimeout(() => { t.classList.remove('show'); setTimeout(() => t.remove(), 250); }, opts.duration || 1900);
}

/* ==========================================================================
   Export
   ========================================================================== */
const EXPORTS = [
  { id: 'png', icon: 'swatch', title: 'Image (PNG)', sub: 'Ready to post or drop in a deck' },
  { id: 'svg', icon: 'file', title: 'SVG file', sub: 'Editable, re-importable here' },
  { sep: true },
  { id: 'css', icon: 'code', title: 'Copy CSS variables', sub: '--color-1 … --gradient' },
  { id: 'hex', icon: 'hash', title: 'Copy HEX codes', sub: 'Comma-separated list' }
];
function renderExportLists() {
  $$('[data-export-list]').forEach(list => {
    list.innerHTML = EXPORTS.map(e => e.sep ? '<div class="menu-sep" role="separator"></div>' :
      `<button class="menu-item" role="menuitem" data-export="${e.id}">
         <span class="menu-ic ${e.icon === 'swatch' ? 'swatch' : ''}">${e.icon === 'swatch' ? '' : ICONS[e.icon]}</span>
         <span class="menu-text"><span class="menu-title">${e.title}</span><span class="menu-sub">${e.sub}</span></span>
       </button>`).join('');
  });
}
async function runExport(id) {
  closeMenus();
  if (id === 'png') await exportPNG();
  else if (id === 'svg') await exportSVG();
  else if (id === 'css') {
    const lines = state.colors.map((c, i) => `  --color-${i + 1}: ${c};`);
    lines.push(`  --gradient: ${gradientCss('90deg')};`);
    if (await copyText(`:root {\n${lines.join('\n')}\n}`)) toast('CSS variables copied');
  } else if (id === 'hex') {
    if (await copyText(state.colors.join(', '))) toast('HEX codes copied');
  }
  track('export', { format: id });
}
function download(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a'); a.href = url; a.download = filename;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}
const fileBase = () => 'pickment-' + state.colors.map(c => c.slice(1).toLowerCase()).join('-');

async function paletteNames() { return Promise.all(state.colors.map(c => Promise.race([getName(c), wait(1500).then(() => localName(c))]))); }

async function exportPNG() {
  const W = 1600, H = 1000, S = 2, colW = W / 7;
  const fam = state.font;
  try { await Promise.all([document.fonts.load(`900 80px ${fam}`), document.fonts.load(`700 20px ${fam}`), document.fonts.load(`500 15px ${fam}`)]); } catch (e) {}
  const names = await paletteNames();
  const cv = document.createElement('canvas'); cv.width = W * S; cv.height = H * S;
  const x = cv.getContext('2d'); x.scale(S, S);
  const drawCol = (i, fill, ink, lines, name) => {
    const x0 = i * colW;
    x.fillStyle = fill; x.fillRect(x0, 0, colW + 1, H);
    x.fillStyle = ink; x.textAlign = 'center'; x.textBaseline = 'top';
    lines.forEach((l, j) => { x.globalAlpha = j === 0 ? 1 : 0.8; x.font = `${j === 0 ? 700 : 500} ${j === 0 ? 20 : 15}px ${fam}`; x.fillText(l, x0 + colW / 2, 44 + (j === 0 ? 0 : 6 + j * 21)); });
    x.globalAlpha = 1;
    const label = name.toUpperCase(); const maxLen = H - 230; let size = 104;
    x.font = `900 ${size}px ${fam}`;
    const w = x.measureText(label).width; if (w > maxLen) { size = Math.max(40, size * maxLen / w); x.font = `900 ${size}px ${fam}`; }
    x.save(); x.translate(x0 + colW - 14, H - 64); x.rotate(-Math.PI / 2);
    x.textAlign = 'left'; x.textBaseline = 'alphabetic'; x.fillText(label, 0, 0, maxLen); x.restore();
  };
  state.colors.forEach((c, i) => {
    const { r, g, b } = hexToRgb(c); const k = rgbToCmyk(r, g, b);
    drawCol(i, c, state.colors[pairOf(i)], [c, `RGB ${r} ${g} ${b}`, `C${k.c} M${k.m} Y${k.y} K${k.k}`], names[i]);
  });
  const stops = gradientStops(); const grad = x.createLinearGradient(0, 0, 0, H);
  stops.forEach((c, i) => grad.addColorStop(i / (stops.length - 1), c));
  const gInk = opposite(average(stops));
  drawCol(6, grad, gInk, ['GRADIENT'], 'Gradient');
  x.fillStyle = gInk; x.globalAlpha = 0.85; x.textAlign = 'center'; x.textBaseline = 'alphabetic';
  x.font = `600 15px 'Inter', sans-serif`; x.fillText('pickment.io', 6 * colW + colW / 2, H - 24); x.globalAlpha = 1;
  const blob = await new Promise(r => cv.toBlob(r, 'image/png'));
  if (!blob) { toast('Could not create the image', { icon: 'alert' }); return; }
  const file = new File([blob], fileBase() + '.png', { type: 'image/png' });
  if (isTouch() && navigator.canShare && navigator.canShare({ files: [file] })) {
    try { await navigator.share({ files: [file], title: 'My Pickment palette' }); return; } catch (e) { if (e.name === 'AbortError') return; }
  }
  download(blob, file.name);
  toast('Image downloaded');
}

async function exportSVG() {
  const colors = state.colors; const names = await paletteNames();
  const W = 1400, H = 800, colW = W / 7; const font = escapeXml(state.font.replace(/'/g, ''));
  const stops = gradientStops();
  let svg = `<?xml version="1.0" encoding="UTF-8"?><svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="gradient" x1="0%" y1="0%" x2="0%" y2="100%">`;
  stops.forEach((c, i) => { svg += `<stop offset="${(i / (stops.length - 1)) * 100}%" stop-color="${c}"/>`; });
  svg += `</linearGradient></defs><metadata><palette>`;
  for (let i = 0; i < 7; i++) svg += `<color index="${i}">${i === 6 ? '#GRADIENT' : colors[i]}</color>`;
  svg += `</palette></metadata>`;
  const col = (i, fill, ink, lines, name) => {
    const x0 = i * colW, cx = x0 + colW / 2;
    let s = `<rect x="${x0}" y="0" width="${colW}" height="${H}" fill="${fill}"/>`;
    lines.forEach((l, j) => { s += `<text x="${cx}" y="${44 + j * 17}" text-anchor="middle" font-family="${font}, Inter, Arial, sans-serif" font-size="${j === 0 ? 14 : 11}" font-weight="${j === 0 ? 700 : 500}" fill="${ink}"${j ? ' fill-opacity="0.8"' : ''}>${escapeXml(l)}</text>`; });
    const nx = x0 + colW - 12, ny = H - 48;
    s += `<text x="${nx}" y="${ny}" font-family="${font}, Inter, Arial, sans-serif" font-size="72" font-weight="900" fill="${ink}" textLength="${Math.min(H - 190, name.length * 52)}" lengthAdjust="spacingAndGlyphs" transform="rotate(-90 ${nx} ${ny})">${escapeXml(name.toUpperCase())}</text>`;
    return s;
  };
  colors.forEach((c, i) => { const { r, g, b } = hexToRgb(c); const k = rgbToCmyk(r, g, b); svg += col(i, c, colors[pairOf(i)], [c, `RGB ${r} ${g} ${b}`, `C${k.c} M${k.m} Y${k.y} K${k.k}`], names[i]); });
  svg += col(6, 'url(#gradient)', opposite(average(stops)), ['GRADIENT', 'AUTO-GENERATED'], 'Gradient');
  svg += `</svg>`;
  download(new Blob([svg], { type: 'image/svg+xml' }), fileBase() + '.svg');
  toast('SVG downloaded');
}

function importPalette(file) {
  const reader = new FileReader();
  reader.onload = async e => {
    try {
      const doc = new DOMParser().parseFromString(e.target.result, 'image/svg+xml');
      const vals = $$('metadata palette color', doc).map(n => normHex(n.textContent)).filter(Boolean);
      if (vals.length < 6) throw new Error('bad');
      closeDrawer();
      const moving = cols.concat(gradientCol);
      await Promise.all([playOut(moving), warmNames(vals.slice(0, 6))]);
      commit(vals.slice(0, 6));
      await playIn(moving);
      toast('Palette imported');
      track('import');
    } catch (err) { toast('This file is not a Pickment palette', { icon: 'alert', duration: 2600 }); }
  };
  reader.readAsText(file);
}

async function share() {
  const url = shareURL();
  closeMenus();
  if (isTouch() && navigator.share) {
    try { await navigator.share({ title: 'My Pickment palette', text: state.colors.join(' '), url }); track('share', { method: 'native' }); return; }
    catch (e) { if (e.name === 'AbortError') return; }
  }
  if (await copyText(url)) { toast('Share link copied', { icon: 'link' }); track('share', { method: 'copy' }); }
}

/* ==========================================================================
   Editor
   ========================================================================== */
const editor = $('#editor'), edHex = $('#editorHex'), edNative = $('#editorNative'), edSwatch = $('#editorSwatch'), edContrast = $('#editorContrast');
let editing = null, editValue = null;
function openEditor(i) {
  if (!ready || rolling || busyCols.has(i)) return;
  editing = i; editValue = state.colors[i];
  edHex.value = editValue; edNative.value = editValue.toLowerCase();
  previewEdit(editValue);
  editor.classList.add('open'); editor.setAttribute('aria-hidden', 'false');
  if (!isTouch()) setTimeout(() => { edHex.focus(); edHex.select(); }, 60);
}
function previewEdit(hex) {
  editValue = hex;
  edSwatch.style.setProperty('--swatch', hex);
  edHex.classList.remove('invalid');
  const partner = state.colors[pairOf(editing)];
  const ratio = contrast(hex, partner);
  edContrast.innerHTML = `Contrast with its pair: <b>${ratio.toFixed(1)}:1</b> ${ratio >= 4.5 ? '· great' : ratio >= 3 ? '· good for large text' : '· low'}`;
  paintColumn(editing, { preview: hex });
  cols[pairOf(editing)].style.setProperty('--ink', hex);
}
function closeEditor(apply) {
  if (editing === null) return;
  const i = editing; editing = null;
  editor.classList.remove('open'); editor.setAttribute('aria-hidden', 'true');
  if (apply && editValue && editValue !== state.colors[i]) {
    const next = state.colors.slice(); next[i] = editValue; commit(next, true); track('edit_color');
  } else { paintColumn(i); paintColumn(pairOf(i)); }
}
edNative.addEventListener('input', e => { const h = normHex(e.target.value); if (h) { edHex.value = h; previewEdit(h); } });
edHex.addEventListener('input', e => { const h = normHex(e.target.value); if (h) { edNative.value = h.toLowerCase(); previewEdit(h); } else edHex.classList.toggle('invalid', e.target.value.replace('#', '').length >= 6); });
edHex.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); closeEditor(true); } });
editor.addEventListener('click', e => { if (e.target === editor) closeEditor(false); });

/* ==========================================================================
   Drawer, menus, theme, fonts
   ========================================================================== */
function openDrawer() { document.body.classList.add('drawer-open'); $('#drawer').setAttribute('aria-hidden', 'false'); closeMenus(); setTimeout(fitAllNames, 470); }
function closeDrawer() { if (!document.body.classList.contains('drawer-open')) return; document.body.classList.remove('drawer-open'); $('#drawer').setAttribute('aria-hidden', 'true'); setTimeout(fitAllNames, 470); }
function toggleExportMenu() {
  const m = $('#exportMenu'); const open = !m.classList.contains('open');
  m.classList.toggle('open', open);
  $('[data-action="toggle-export"]').setAttribute('aria-expanded', open);
}
function closeMenus() { const m = $('#exportMenu'); if (m) m.classList.remove('open'); const b = $('[data-action="toggle-export"]'); if (b) b.setAttribute('aria-expanded', 'false'); }

function setDark(on, save = true) {
  state.dark = on;
  document.documentElement.classList.toggle('dark-mode', on);
  document.body.classList.toggle('dark-mode', on);
  $('#darkSwitch').setAttribute('aria-checked', on);
  if (save) store.set('darkModeEnabled', on);
}
function setFont(f, save = true) {
  state.font = f;
  $$('.font-item').forEach(b => { const on = b.dataset.font === f; b.classList.toggle('active', on); b.setAttribute('aria-pressed', on); });
  paletteEl.style.fontFamily = f;
  requestAnimationFrame(fitAllNames); document.fonts?.load?.(`900 40px ${f}`).then(() => fitAllNames()).catch(() => {});
  if (save) { persist(); track('font', { font: fontLabel(f) }); }
}

/* First-visit hint */
function showHint() { if (!store.get('pk_hint_seen', false)) $('#hint').hidden = false; }
function dismissHint() { const h = $('#hint'); if (!h.hidden) { h.hidden = true; store.set('pk_hint_seen', true); } }

/* ==========================================================================
   Events
   ========================================================================== */
const ACTIONS = {
  roll, undo: () => travel(-1), redo: () => travel(1), share,
  'toggle-export': toggleExportMenu, 'open-drawer': () => (document.body.classList.contains('drawer-open') ? closeDrawer() : openDrawer()),
  'close-drawer': closeDrawer, 'toggle-dark': () => setDark(!state.dark),
  import: () => $('#fileInput').click(), 'dismiss-hint': dismissHint,
  'editor-apply': () => closeEditor(true), 'editor-cancel': () => closeEditor(false)
};
let suppressClickUntil = 0;
document.addEventListener('click', e => {
  const act = e.target.closest('[data-action]');
  if (act) { ACTIONS[act.dataset.action]?.(); return; }
  const exp = e.target.closest('[data-export]');
  if (exp) { runExport(exp.dataset.export); if (isCompact()) closeDrawer(); return; }
  if (!e.target.closest('.tb-group')) closeMenus();

  const col = e.target.closest('.col');
  if (!col) return;
  if (Date.now() < suppressClickUntil) return;
  if (document.body.classList.contains('drawer-open') && !isCompact()) { closeDrawer(); return; }
  if (col === gradientCol) {
    copyText(gradientCss('90deg')).then(ok => { if (ok) { flashCopied(gradientCol.querySelector('.col-info')); toast('Gradient CSS copied'); track('copy_gradient'); } });
    return;
  }
  const i = +col.dataset.i;
  const btn = e.target.closest('[data-act]');
  if (btn) {
    const a = btn.dataset.act;
    if (a === 'lock') toggleLock(i); else if (a === 'reroll') rerollOne(i); else if (a === 'copy') copyColor(i); else if (a === 'edit') openEditor(i);
    return;
  }
  if (e.target.closest('.col-info')) { copyColor(i, e.target.closest('.col-info')); return; }
  openEditor(i);
});

/* Mouse wheel: up = lock, down = reroll (throttled so trackpads don't spam) */
const wheelAcc = new Map(), wheelLock = new Map();
paletteEl.addEventListener('wheel', e => {
  const col = e.target.closest('.col'); if (!col || col === gradientCol) return;
  e.preventDefault();
  const i = +col.dataset.i; const now = Date.now();
  if ((wheelLock.get(i) || 0) > now) return;
  const acc = (wheelAcc.get(i) || 0) + e.deltaY; wheelAcc.set(i, acc);
  if (Math.abs(acc) < 30) return;
  wheelAcc.set(i, 0); wheelLock.set(i, now + 550);
  if (acc < 0) toggleLock(i); else rerollOne(i);
}, { passive: false });

/* Touch: swipe left = lock, right = reroll, with live drag feedback */
(() => {
  let sx = 0, sy = 0, col = null, dx = 0, horizontal = null;
  const TH = 64;
  paletteEl.addEventListener('touchstart', e => {
    col = e.target.closest('.col'); if (!col || col === gradientCol || !ready) { col = null; return; }
    const t = e.touches[0]; sx = t.clientX; sy = t.clientY; dx = 0; horizontal = null;
  }, { passive: true });
  paletteEl.addEventListener('touchmove', e => {
    if (!col) return;
    const t = e.touches[0]; const mx = t.clientX - sx, my = t.clientY - sy;
    if (horizontal === null && (Math.abs(mx) > 8 || Math.abs(my) > 8)) horizontal = Math.abs(mx) > Math.abs(my);
    if (!horizontal) return;
    e.preventDefault();
    dx = mx;
    const resist = Math.sign(dx) * Math.min(Math.abs(dx), 140 + (Math.abs(dx) - 140) * 0.2);
    col.classList.add('dragging');
    col.style.transform = `translateX(${Math.abs(dx) > 140 ? resist : dx}px)`;
    col.classList.toggle('cue-left', dx < -TH);
    col.classList.toggle('cue-right', dx > TH);
  }, { passive: false });
  const end = () => {
    if (!col) return;
    const c = col, i = +c.dataset.i, d = dx; col = null;
    if (horizontal) suppressClickUntil = Date.now() + 350;
    c.classList.remove('dragging', 'cue-left', 'cue-right');
    c.style.transition = 'transform .35s cubic-bezier(.2,.8,.2,1)'; c.style.transform = '';
    setTimeout(() => { c.style.transition = ''; }, 360);
    if (!horizontal) return;
    if (d < -TH) toggleLock(i);
    else if (d > TH) setTimeout(() => rerollOne(i), 120);
  };
  paletteEl.addEventListener('touchend', end);
  paletteEl.addEventListener('touchcancel', end);
})();

/* Keyboard */
document.addEventListener('keydown', e => {
  const tag = (e.target.tagName || '').toLowerCase();
  const typing = tag === 'input' || tag === 'textarea' || e.target.isContentEditable;
  if (e.key === 'Escape') { if (editing !== null) closeEditor(false); else { closeMenus(); closeDrawer(); } return; }
  if (typing || editing !== null) return;
  const mod = e.metaKey || e.ctrlKey;
  if (e.code === 'Space' && !mod) {
    if (tag === 'button' && e.target.closest('.drawer, .modal')) return;
    e.preventDefault(); roll(); return;
  }
  if (e.key.toLowerCase() === 'z' && !e.altKey) { e.preventDefault(); travel(e.shiftKey ? 1 : -1); return; }
  if (mod && e.key.toLowerCase() === 'y') { e.preventDefault(); travel(1); return; }
  if (!mod && /^[1-6]$/.test(e.key)) { toggleLock(+e.key - 1); return; }
});

/* Fonts: hover to preview, click to apply */
$$('.font-item').forEach(b => {
  b.addEventListener('click', () => setFont(b.dataset.font));
  b.addEventListener('mouseenter', () => { if (!isTouch()) paletteEl.style.fontFamily = b.dataset.font; });
  b.addEventListener('mouseleave', () => { paletteEl.style.fontFamily = state.font; });
});
$('#fileInput').addEventListener('change', e => { const f = e.target.files[0]; if (f) importPalette(f); e.target.value = ''; });
mqCompact.addEventListener?.('change', () => { paintGradient(); fitAllNames(); });
let resizeT; window.addEventListener('resize', () => { clearTimeout(resizeT); resizeT = setTimeout(fitAllNames, 150); });
document.fonts?.ready?.then(() => fitAllNames());

/* ==========================================================================
   Boot
   ========================================================================== */
async function boot() {
  buildPalette();
  renderExportLists();

  const fromURL = readURL();
  const saved = store.get('currentColors', null);
  const savedOk = Array.isArray(saved) && saved.length >= 6 && saved.slice(0, 6).every(normHex);
  state.colors = fromURL.colors || (savedOk ? saved.slice(0, 6).map(normHex) : DEFAULT_COLORS.slice());
  const locks = store.get('lockedColors', null);
  if (Array.isArray(locks) && locks.length >= 6) state.locked = locks.slice(0, 6).map(Boolean);
  const savedFont = store.get('pk_font', null);
  setFont(fromURL.font || (FONTS.includes(savedFont) ? savedFont : FONTS[0]), false);
  const darkPref = store.get('darkModeEnabled', null);
  setDark(darkPref === null ? (fromURL.dark || matchMedia('(prefers-color-scheme: dark)').matches) : !!darkPref, false);

  const all = cols.concat(gradientCol);
  if (animated()) all.forEach(c => c.classList.add('pre'));
  await warmNames(state.colors, 900);
  pushHistory();
  paintAll(false);
  persist();
  await playIn(all, 0.45);
  ready = true;
  document.body.classList.add('ready');
  showHint();
}
boot();
