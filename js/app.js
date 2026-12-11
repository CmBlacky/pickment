'use strict';
/* Pickment.io: roll, lock, tweak and share color palettes. */

const NAME_OVERRIDES = {"#4100F5":"Klein Blue","#CDF564":"Citric","#9BF0E1":"Aquamarine","#F037A5":"Fuchsia","#FF4632":"Tangerine","#191414":"Black"};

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
   Color names: ~5,000 curated names (js/names.js), matched perceptually
   in OKLab, with a slight preference for short names so they stay big.
   ========================================================================== */
const srgbToLinear = v => { v /= 255; return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
function hexToOklab(hex) {
  const { r, g, b } = hexToRgb(hex);
  const R = srgbToLinear(r), G = srgbToLinear(g), B = srgbToLinear(b);
  const l = Math.cbrt(0.4122214708 * R + 0.5363325363 * G + 0.0514459929 * B);
  const m = Math.cbrt(0.2119034982 * R + 0.6806995451 * G + 0.1073969566 * B);
  const s = Math.cbrt(0.0883024619 * R + 0.2817188376 * G + 0.6299787005 * B);
  return [0.2104542553 * l + 0.7936177850 * m - 0.0040720468 * s, 1.9779984951 * l - 2.4285922050 * m + 0.4505937099 * s, 0.0259040371 * l + 0.7827717662 * m - 0.8086757660 * s];
}
const NAMES = (() => {
  const raw = (window.COLOR_NAMES || '').split(';').filter(Boolean);
  const n = raw.length, L = new Float32Array(n), A = new Float32Array(n), B = new Float32Array(n), names = new Array(n), pen = new Float32Array(n);
  raw.forEach((e, i) => {
    const [l, a, b] = hexToOklab('#' + e.slice(0, 6)); L[i] = l; A[i] = a; B[i] = b;
    names[i] = e.slice(6); pen[i] = Math.max(0, names[i].length - 11) * 0.0045;
  });
  return { n, L, A, B, names, pen };
})();
const nameMemo = new Map();
function nameOf(hex) {
  hex = hex.toUpperCase();
  if (NAME_OVERRIDES[hex]) return NAME_OVERRIDES[hex];
  if (nameMemo.has(hex)) return nameMemo.get(hex);
  const [l, a, b] = hexToOklab(hex);
  let best = 'Custom', min = Infinity;
  for (let i = 0; i < NAMES.n; i++) {
    const dl = l - NAMES.L[i], da = a - NAMES.A[i], db = b - NAMES.B[i];
    const d = Math.sqrt(dl * dl + da * da + db * db) + NAMES.pen[i];
    if (d < min) { min = d; best = NAMES.names[i]; }
  }
  nameMemo.set(hex, best);
  return best;
}
const knownName = nameOf, localName = nameOf;
const getName = hex => Promise.resolve(nameOf(hex));
const warmNames = () => Promise.resolve();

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
    col.tabIndex = 0;
    col.innerHTML = `
      <span class="swipe-cue left" aria-hidden="true">${ICONS.lock}</span>
      <span class="swipe-cue right" aria-hidden="true">${ICONS.reroll}</span>
      <div class="face">
        <button class="col-info" type="button"><span class="hex"></span><span class="meta rgb"></span><span class="meta cmyk"></span><span class="copied-label">Copied!</span></button>
        <div class="col-name"></div>
      </div>
      <div class="col-actions">
        <button type="button" data-act="lock" data-tip="Lock · ${i + 1}"></button>
        <button type="button" data-act="reroll" data-tip="New color" aria-label="New color">${ICONS.reroll}</button>
        <button type="button" data-act="copy" data-tip="Copy HEX" aria-label="Copy HEX">${ICONS.copy}</button>
        <button type="button" data-act="edit" data-tip="Edit" aria-label="Edit color">${ICONS.edit}</button>
      </div>
      <div class="lock-badge" aria-hidden="true">${ICONS.lock}</div>`;
    col._face = col.querySelector('.face');
    paletteEl.appendChild(col);
    cols.push(col);
  }
  gradientCol = document.createElement('div');
  gradientCol.className = 'col is-gradient';
  gradientCol.setAttribute('role', 'group');
  gradientCol.tabIndex = 0;
  gradientCol.dataset.i = 6;
  gradientCol.setAttribute('aria-label', 'Gradient of the palette. Click to copy its CSS');
  gradientCol.innerHTML = `<div class="face"><button class="col-info" type="button" aria-label="Copy gradient CSS"><span class="hex">GRADIENT</span><span class="meta">${isTouch() ? 'Tap' : 'Click'} to copy CSS</span><span class="copied-label">CSS copied!</span></button><div class="col-name">Gradient</div></div>`;
  gradientCol._face = gradientCol.querySelector('.face');
  paletteEl.appendChild(gradientCol);
}

function setName(el, hex, animate) {
  const nameEl = el._face.querySelector('.col-name');
  nameEl.textContent = nameOf(hex);
}

/* Names keep one fixed, big size: long names wrap onto a second line instead of shrinking. */
function fitName(el) { el.style.fontSize = ''; }
function fitAllNames() { $$('.col-name', paletteEl).forEach(fitName); fitGradientName(); }

function paintColumn(i, opts = {}) {
  const col = cols[i];
  const hex = opts.preview || state.colors[i];
  const ink = state.colors[pairOf(i)];
  col.style.setProperty('--bg', hex);
  col.style.setProperty('--ink', ink);
  if (opts.preview) return;
  const { r, g, b } = hexToRgb(hex); const k = rgbToCmyk(r, g, b);
  const f = col._face;
  f.querySelector('.hex').textContent = hex;
  f.querySelector('.rgb').textContent = `RGB ${r} ${g} ${b}`;
  f.querySelector('.cmyk').textContent = `C${k.c} M${k.m} Y${k.y} K${k.k}`;
  f.querySelector('.col-info').setAttribute('aria-label', `Copy ${hex}`);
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
  gradientCol._face.style.background = gradientCss(isCompact() ? 'to right' : 'to bottom');
  const ink = opposite(average(gradientStops()));
  gradientCol.style.setProperty('--ink', ink);
  gradientCol.style.setProperty('--bg', average(gradientStops()));
  fitGradientName();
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
const REEL_MS = 620;
/* Freeze what a column shows right now into a copy that can slide away */
function snapshot(col) {
  const f = col._face, old = f.cloneNode(true);
  old.classList.remove('enter', 'enter-rev'); old.classList.add('old');
  old.style.animationDelay = '';
  const cs = getComputedStyle(col);
  old.style.setProperty('--bg', cs.getPropertyValue('--bg'));
  old.style.setProperty('--ink', cs.getPropertyValue('--ink'));
  if (col === gradientCol) old.style.background = f.style.background;
  old.setAttribute('aria-hidden', 'true');
  col.insertBefore(old, f);
  return old;
}
/* Reel: the new color slides in as one solid block and pushes the old one out.
   dir 1 = from the top (roll), -1 = from the bottom (undo). */
async function reel(moving, change, opts = {}) {
  if (!animated() || !moving.length) { change(); return; }
  const dir = opts.dir || 1, step = opts.step ?? 0.055;
  const order = allCols().filter(c => moving.includes(c));
  const olds = order.map(snapshot);
  change();
  order.forEach((col, k) => {
    const d = (k * step).toFixed(3) + 's';
    const f = col._face, o = olds[k];
    f.style.animationDelay = d; o.style.animationDelay = d;
    f.classList.remove('enter', 'enter-rev'); void f.offsetWidth;
    f.classList.add(dir > 0 ? 'enter' : 'enter-rev'); o.classList.add(dir > 0 ? 'leave' : 'leave-rev');
  });
  await wait(REEL_MS + (order.length - 1) * step * 1000 + 30);
  order.forEach((col, k) => { olds[k].remove(); col._face.classList.remove('enter', 'enter-rev'); col._face.style.animationDelay = ''; });
}
/* First paint: faces slide in from the top one after another */
async function intro() {
  const all = allCols();
  if (!animated()) { all.forEach(c => c.classList.remove('pre')); return; }
  all.forEach((col, k) => { col._face.style.animationDelay = (0.08 + k * 0.07).toFixed(2) + 's'; col.classList.remove('pre'); col._face.classList.add('enter'); });
  await wait(REEL_MS + 80 + 6 * 70 + 30);
  all.forEach(col => { col._face.classList.remove('enter'); col._face.style.animationDelay = ''; });
}

/* ==========================================================================
   Slot-machine spin: each column becomes a reel that whizzes through a few
   colors, then the reels stop one after another, left to right, with a
   little overshoot and a flash. Text never moves on its own: it is part of
   each color block.
   ========================================================================== */
function blankFace() { const f = document.createElement('div'); f.className = 'face old blank'; return f; }
function freezeFace(col) {
  const f = col._face, c = f.cloneNode(true);
  c.classList.remove('enter', 'enter-rev'); c.classList.add('old');
  c.style.animationDelay = ''; c.style.visibility = '';
  const cs = getComputedStyle(col);
  c.style.setProperty('--bg', cs.getPropertyValue('--bg'));
  c.style.setProperty('--ink', cs.getPropertyValue('--ink'));
  if (col === gradientCol) c.style.background = f.style.background;
  c.setAttribute('aria-hidden', 'true');
  return c;
}
async function spin(moving, change, opts = {}) {
  if (!animated() || !moving.length) { change(); allCols().forEach(c => c.classList.remove('pre')); return; }
  const order = allCols().filter(c => moving.includes(c));
  const olds = order.map(col => opts.fromBlank ? blankFace() : freezeFace(col));
  change();
  const horizontal = isCompact();
  const base = opts.base ?? 0.62, stagger = opts.stagger ?? 0.055;
  let longest = 0;
  order.forEach((col, k) => {
    /* One clean push: the new color slides in and shoves the old one out */
    const strip = document.createElement('div');
    strip.className = 'strip' + (horizontal ? ' x' : '');
    strip.append(freezeFace(col), olds[k]);
    strip.style.setProperty(horizontal ? 'width' : 'height', '200%');
    const delay = k * stagger;
    longest = Math.max(longest, delay + base);
    strip.style.animationDuration = base + 's';
    strip.style.animationDelay = delay + 's';
    col.classList.remove('pre');
    col._face.style.visibility = 'hidden';
    col.classList.add('spinning');
    col.appendChild(strip);
    setTimeout(() => land(col, k, order.length), (delay + base * 0.62) * 1000);
    setTimeout(() => { strip.remove(); col._face.style.visibility = ''; col.classList.remove('spinning'); }, (delay + base) * 1000 + 20);
  });
  await wait(longest * 1000 + 40);
}
/* The moment a reel locks in place: a flash, a tiny haptic tap and (if on) a note */
function land(col, k, count) {
  if (isTouch() && 'vibrate' in navigator && navigator.userActivation?.hasBeenActive) { try { navigator.vibrate(8); } catch (e) {} }
  playNote(count > 1 ? k : 3, k === count - 1 && count > 1);
}

/* Optional sound effects (off by default): a rising note per reel, a chord at the end */
let audioCtx = null;
const soundOn = () => store.get('pk_sound', false);
/* Optional paper finish: grain, fibres and embossed type (purely visual) */
function applyPaper(on) {
  document.body.classList.toggle('paper', on);
  fitGradientName();
}
/* Easter egg: the Konami code switches the paper finish on and off */
const KONAMI = ['arrowup','arrowup','arrowdown','arrowdown','arrowleft','arrowright','arrowleft','arrowright','b','a'];
let konamiAt = 0, konamiSnap = null;
/* The arrows of the code also lock, reroll and select: put everything back as it was */
function undoKonamiSideEffects(snap) {
  if (!snap) return;
  snap.locked.forEach((v, i) => { if (state.locked[i] !== v) { state.locked[i] = v; paintLock(i); } });
  store.set('lockedColors', state.locked);
  deselect();
  const back = () => {
    if (historyIndex === snap.at) return;
    if (rolling || busyCols.size) return setTimeout(back, 120);
    travel(snap.at - historyIndex);
  };
  back();
}
document.addEventListener('keydown', e => {
  const k = (e.key || '').toLowerCase();
  konamiAt = k === KONAMI[konamiAt] ? konamiAt + 1 : (k === KONAMI[0] ? 1 : 0);
  if (konamiAt === 1) konamiSnap = { locked: state.locked.slice(), at: historyIndex };
  if (konamiAt === KONAMI.length) {
    konamiAt = 0;
    undoKonamiSideEffects(konamiSnap);
    const on = !document.body.classList.contains('paper');
    store.set('pk_paper', on); applyPaper(on);
    toast(on ? 'Paper mode unlocked' : 'Back to flat');
  }
}, true);
/* In paper mode the gradient's name is cut from the gradient itself */
function fitGradientName() {
  if (!gradientCol) return;
  const name = gradientCol.querySelector('.face > .col-name'), face = gradientCol._face;
  if (!name || !document.body.classList.contains('paper')) return;
  const f = face.getBoundingClientRect(), n = name.getBoundingClientRect();
  const compact = isCompact();
  name.style.setProperty('--gname', gradientCss(compact ? 'to right' : 'to top'));
  name.style.setProperty('--gsize', `${f.width}px ${f.height}px`);
  name.style.setProperty('--gpos', compact ? `${f.left - n.left}px ${f.top - n.top}px` : `${n.right - f.right}px ${n.bottom - f.bottom}px`);
}
function playNote(step, last) {
  if (!soundOn()) return;
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    const scale = [0, 2, 4, 7, 9, 12, 14];
    const now = audioCtx.currentTime;
    const notes = last ? [scale[step % 7], scale[step % 7] + 4, scale[step % 7] + 7] : [scale[step % 7]];
    notes.forEach((semi, j) => {
      const o = audioCtx.createOscillator(), g = audioCtx.createGain();
      o.type = 'triangle';
      o.frequency.value = 523.25 * Math.pow(2, semi / 12);
      g.gain.setValueAtTime(0.0001, now + j * 0.02);
      g.gain.exponentialRampToValueAtTime(last ? 0.09 : 0.12, now + j * 0.02 + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, now + j * 0.02 + (last ? 0.5 : 0.18));
      o.connect(g).connect(audioCtx.destination);
      o.start(now + j * 0.02); o.stop(now + j * 0.02 + 0.55);
    });
  } catch (e) {}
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
async function travel(step) {
  const target = historyIndex + step;
  if (rolling || busyCols.size || target < 0 || target >= historyStack.length) return;
  const nextColors = historyStack[target];
  const moving = cols.filter((_, i) => nextColors[i] !== state.colors[i]).concat(gradientCol);
  rolling = true;
  historyIndex = target;
  updateHistoryButtons();
  await reel(moving, () => { state.colors = nextColors.slice(); paintAll(false); persist(); }, { dir: step < 0 ? -1 : 1, step: 0.04 });
  rolling = false;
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
  await spin(moving, () => commit(next));
  rolling = false; setRollBusy(false);
  track('roll');
}
function setRollBusy(on) { $$('[data-action="roll"]').forEach(b => b.classList.toggle('busy', on)); }

async function rerollOne(i) {
  if (!ready || rolling || busyCols.has(i)) return;
  if (state.locked[i]) { nope(cols[i]); return; }
  busyCols.add(i); dismissHint();
  const next = state.colors.slice(); next[i] = pickContrasting(i, state.colors);
  await spin([cols[i]], () => commit(next), { base: 0.66 });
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
    flashCopied(infoEl || cols[i]._face.querySelector('.col-info'));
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
  { id: 'copy-image', icon: 'image', title: 'Copy image', sub: 'Paste it straight into a chat' },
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
  else if (id === 'copy-image') await copyImage();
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
  const blob = await renderPNG();
  if (!blob) { toast('Could not create the image', { icon: 'alert' }); return; }
  const file = new File([blob], fileBase() + '.png', { type: 'image/png' });
  if (isTouch() && navigator.canShare && navigator.canShare({ files: [file] })) {
    try { await navigator.share({ files: [file], title: 'My Pickment palette' }); return; } catch (e) { if (e.name === 'AbortError') return; }
  }
  download(blob, file.name);
  toast('Image downloaded');
}
async function copyImage() {
  try {
    if (!window.ClipboardItem || !navigator.clipboard?.write) throw new Error('unsupported');
    await navigator.clipboard.write([new ClipboardItem({ 'image/png': renderPNG() })]);
    toast('Image copied, paste it anywhere', { icon: 'image' });
  } catch (e) { await exportPNG(); }
}
async function renderPNG() {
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
  return new Promise(r => cv.toBlob(r, 'image/png'));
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
      await spin(moving, () => commit(vals.slice(0, 6)));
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
const editor = $('#editor'), edHex = $('#editorHex');
const pk = { head: $('#pkHead'), name: $('#pkName'), hexLabel: $('#pkHexLabel'), contrast: $('#pkContrast'), sv: $('#pkSV'), svThumb: $('#pkSVThumb'), hue: $('#pkHue'), hueThumb: $('#pkHueThumb'), r: $('#pkR'), g: $('#pkG'), b: $('#pkB'), shades: $('#pkShades') };
let editing = null, editValue = null, hsv = { h: 0, s: 0, v: 0 };
const hsvToHex = (h, s, v) => {
  const f = n => { const k = (n + h / 60) % 6; return v - v * s * Math.max(0, Math.min(k, 4 - k, 1)); };
  return rgbToHex(f(5) * 255, f(3) * 255, f(1) * 255);
};
const hexToHsv = hex => { const { r, g, b } = hexToRgb(hex); const o = rgbToHsv(r, g, b); return { h: o.h * 360, s: o.s, v: o.v }; };
const hexToHsl = hex => {
  let { r, g, b } = hexToRgb(hex); r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b), l = (max + min) / 2; let h = 0, s = 0;
  if (max !== min) { const d = max - min; s = l > .5 ? d / (2 - max - min) : d / (max + min); h = rgbToHsv(r * 255, g * 255, b * 255).h * 360; }
  return { h, s, l };
};
const hslToHex = (h, s, l) => { const a = s * Math.min(l, 1 - l); const f = n => { const k = (n + h / 30) % 12; return l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)); }; return rgbToHex(f(0) * 255, f(8) * 255, f(4) * 255); };

function openEditor(i) {
  if (!ready || rolling || busyCols.has(i)) return;
  editing = i; editValue = state.colors[i];
  hsv = hexToHsv(editValue);
  renderPicker({ from: 'open' });
  editor.classList.add('open'); editor.setAttribute('aria-hidden', 'false');
  if (!isTouch()) setTimeout(() => pk.sv.focus(), 60);
}
function setEditColor(hex, from) {
  editValue = hex;
  const n = hexToHsv(hex);
  hsv = { h: n.s === 0 || n.v === 0 ? hsv.h : n.h, s: n.s, v: n.v };
  renderPicker({ from });
}
function renderPicker({ from } = {}) {
  const hex = editValue, ink = state.colors[pairOf(editing)];
  const { r, g, b } = hexToRgb(hex);
  pk.head.style.setProperty('--pk', hex); pk.head.style.setProperty('--pk-ink', ink);
  pk.hexLabel.textContent = hex;
  pk.name.textContent = nameOf(hex);
  const ratio = contrast(hex, ink);
  pk.contrast.textContent = `${ratio.toFixed(1)}:1 ${ratio >= 7 ? 'AAA' : ratio >= 4.5 ? 'AA' : ratio >= 3 ? 'AA large' : 'Low'}`;
  pk.sv.style.setProperty('--h', hsv.h.toFixed(1));
  pk.svThumb.style.left = (hsv.s * 100) + '%'; pk.svThumb.style.top = ((1 - hsv.v) * 100) + '%';
  pk.svThumb.style.setProperty('--c', hex);
  pk.sv.setAttribute('aria-valuetext', `Saturation ${Math.round(hsv.s * 100)}%, brightness ${Math.round(hsv.v * 100)}%`);
  pk.hueThumb.style.left = (hsv.h / 360 * 100) + '%';
  pk.hueThumb.style.setProperty('--c', `hsl(${hsv.h} 100% 50%)`);
  pk.hue.setAttribute('aria-valuenow', Math.round(hsv.h));
  if (from !== 'hex') edHex.value = hex;
  if (from !== 'rgb') { pk.r.value = r; pk.g.value = g; pk.b.value = b; }
  edHex.classList.remove('invalid');
  if (from !== 'shade') renderShades(hex);
  $$('button', pk.shades).forEach(btn => btn.classList.toggle('current', btn.dataset.hex === hex));
  paintColumn(editing, { preview: hex });
  cols[pairOf(editing)].style.setProperty('--ink', hex);
}
function renderShades(hex) {
  const { h, s } = hexToHsl(hex);
  const sat = Math.max(s, 0.08);
  const shades = [0.94, 0.85, 0.74, 0.62, 0.5, 0.39, 0.28, 0.18, 0.1].map(l => hslToHex(h, sat, l));
  pk.shades.innerHTML = shades.map(c => `<button type="button" data-hex="${c}" style="--c:${c}" aria-label="${c}" title="${c}"></button>`).join('');
}
function closeEditor(apply) {
  if (editing === null) return;
  const i = editing; editing = null;
  editor.classList.remove('open'); editor.setAttribute('aria-hidden', 'true');
  if (apply && editValue && editValue !== state.colors[i]) {
    const next = state.colors.slice(); next[i] = editValue; commit(next); track('edit_color');
  } else { paintColumn(i); paintColumn(pairOf(i)); }
  if (selected >= 0) allCols()[selected].focus({ preventScroll: true });
}
/* Drag on the saturation/brightness square and the hue bar */
function dragArea(el, onMove) {
  const handle = e => { const r = el.getBoundingClientRect(); onMove(Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)), Math.max(0, Math.min(1, (e.clientY - r.top) / r.height))); };
  el.addEventListener('pointerdown', e => { e.preventDefault(); el.setPointerCapture(e.pointerId); el.classList.add('dragging'); el.focus({ preventScroll: true }); handle(e); });
  el.addEventListener('pointermove', e => { if (el.hasPointerCapture(e.pointerId)) handle(e); });
  const up = e => { el.classList.remove('dragging'); if (el.hasPointerCapture(e.pointerId)) el.releasePointerCapture(e.pointerId); };
  el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
}
dragArea(pk.sv, (x, y) => { hsv.s = x; hsv.v = 1 - y; editValue = hsvToHex(hsv.h, hsv.s, hsv.v); renderPicker({ from: 'hsv' }); });
dragArea(pk.hue, x => { hsv.h = Math.min(359.9, x * 360); editValue = hsvToHex(hsv.h, hsv.s, hsv.v); renderPicker({ from: 'hsv' }); });
pk.sv.addEventListener('keydown', e => {
  const st = e.shiftKey ? 0.1 : 0.01; let used = true;
  if (e.key === 'ArrowLeft') hsv.s = Math.max(0, hsv.s - st); else if (e.key === 'ArrowRight') hsv.s = Math.min(1, hsv.s + st);
  else if (e.key === 'ArrowUp') hsv.v = Math.min(1, hsv.v + st); else if (e.key === 'ArrowDown') hsv.v = Math.max(0, hsv.v - st);
  else used = false;
  if (used) { e.preventDefault(); editValue = hsvToHex(hsv.h, hsv.s, hsv.v); renderPicker({ from: 'hsv' }); }
  else if (e.key === 'Enter') { e.preventDefault(); closeEditor(true); }
});
pk.hue.addEventListener('keydown', e => {
  const st = e.shiftKey ? 10 : 1; let used = true;
  if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') hsv.h = (hsv.h - st + 360) % 360; else if (e.key === 'ArrowRight' || e.key === 'ArrowUp') hsv.h = (hsv.h + st) % 360; else used = false;
  if (used) { e.preventDefault(); editValue = hsvToHex(hsv.h, hsv.s, hsv.v); renderPicker({ from: 'hsv' }); }
  else if (e.key === 'Enter') { e.preventDefault(); closeEditor(true); }
});
edHex.addEventListener('input', e => { const raw = e.target.value.replace('#', ''); const h = normHex(raw); if (h && raw.length === 6) setEditColor(h, 'hex'); else edHex.classList.toggle('invalid', raw.length >= 6); });
[pk.r, pk.g, pk.b].forEach(inp => inp.addEventListener('input', () => {
  const v = [pk.r, pk.g, pk.b].map(x => Math.max(0, Math.min(255, parseInt(x.value, 10))));
  if (v.every(n => !Number.isNaN(n))) setEditColor(rgbToHex(...v), 'rgb');
}));
editor.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.tagName === 'INPUT') { e.preventDefault(); closeEditor(true); } });
pk.shades.addEventListener('click', e => { const btn = e.target.closest('button'); if (btn) setEditColor(btn.dataset.hex, 'shade'); });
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
  'toggle-sound': () => { const on = !soundOn(); store.set('pk_sound', on); $('#soundSwitch').setAttribute('aria-checked', on); if (on) playNote(4, true); },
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
    copyText(gradientCss('90deg')).then(ok => { if (ok) { flashCopied(gradientCol._face.querySelector('.col-info')); toast('Gradient CSS copied'); track('copy_gradient'); } });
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
    col._face.style.transform = `translateX(${Math.abs(dx) > 140 ? resist : dx}px)`;
    col.classList.toggle('cue-left', dx < -TH);
    col.classList.toggle('cue-right', dx > TH);
  }, { passive: false });
  const end = () => {
    if (!col) return;
    const c = col, i = +c.dataset.i, d = dx; col = null;
    if (horizontal) suppressClickUntil = Date.now() + 350;
    c.classList.remove('dragging', 'cue-left', 'cue-right');
    c._face.style.transition = 'transform .35s cubic-bezier(.2,.8,.2,1)'; c._face.style.transform = '';
    setTimeout(() => { c._face.style.transition = ''; }, 360);
    if (!horizontal) return;
    if (d < -TH) toggleLock(i);
    else if (d > TH) setTimeout(() => rerollOne(i), 120);
  };
  paletteEl.addEventListener('touchend', end);
  paletteEl.addEventListener('touchcancel', end);
})();

/* Keyboard: everything the wheel and mouse do, without them.
   ← → pick a color · ↑ lock (like scrolling up) · ↓ reroll (like scrolling down)
   Enter edit · C copy · Space new palette · Z undo · ⇧Z redo · 1–6 lock */
let selected = -1;
const allCols = () => cols.concat(gradientCol);
function select(i, focus = true) {
  selected = Math.max(0, Math.min(6, i));
  allCols().forEach((c, k) => c.classList.toggle('selected', k === selected));
  document.body.classList.add('kbd');
  if (focus) allCols()[selected].focus({ preventScroll: true });
}
function deselect() { selected = -1; allCols().forEach(c => c.classList.remove('selected')); document.body.classList.remove('kbd'); }
document.addEventListener('mousemove', () => { if (document.body.classList.contains('kbd')) deselect(); }, { passive: true });
paletteEl.addEventListener('focusin', e => {
  const col = e.target.closest('.col');
  if (col && e.target === col && document.body.classList.contains('kbd')) select(+col.dataset.i, false);
});
document.addEventListener('keydown', e => {
  const tag = (e.target.tagName || '').toLowerCase();
  const typing = tag === 'input' || tag === 'textarea' || e.target.isContentEditable;
  if (e.key === 'Escape') {
    if (editing !== null) closeEditor(false);
    else if ($('#exportMenu').classList.contains('open') || document.body.classList.contains('drawer-open')) { closeMenus(); closeDrawer(); }
    else deselect();
    return;
  }
  if (typing || editing !== null) return;
  if (e.key === 'Tab') { document.body.classList.add('kbd'); return; }
  const inPanel = e.target.closest && e.target.closest('.drawer, .menu, .toolbar');
  const mod = e.metaKey || e.ctrlKey;
  const key = e.key.toLowerCase();
  if (e.code === 'Space' && !mod) {
    if (tag === 'button' && inPanel) return;
    e.preventDefault(); roll(); return;
  }
  if (key === 'z' && !e.altKey) { e.preventDefault(); travel(e.shiftKey ? 1 : -1); return; }
  if (mod && key === 'y') { e.preventDefault(); travel(1); return; }
  if (mod || e.altKey || inPanel) return;
  if (/^[1-6]$/.test(e.key)) { select(+e.key - 1); toggleLock(+e.key - 1); return; }
  const prev = isCompact() ? 'arrowup' : 'arrowleft', next = isCompact() ? 'arrowdown' : 'arrowright';
  const lockKey = isCompact() ? 'arrowleft' : 'arrowup', rerollKey = isCompact() ? 'arrowright' : 'arrowdown';
  if (key === prev || key === next) {
    e.preventDefault();
    select(selected < 0 ? (key === next ? 0 : 6) : selected + (key === next ? 1 : -1));
    return;
  }
  if (selected < 0) {
    if ([lockKey, rerollKey, 'enter', 'c', 'l', 'r'].includes(key)) { e.preventDefault(); select(0); }
    return;
  }
  const i = selected;
  if (i === 6) {
    if (key === 'enter' || key === 'c') { e.preventDefault(); gradientCol.click(); }
    return;
  }
  if (key === lockKey || key === 'l') { e.preventDefault(); toggleLock(i); }
  else if (key === rerollKey || key === 'r') { e.preventDefault(); rerollOne(i); }
  else if (key === 'enter' || key === 'e') { e.preventDefault(); openEditor(i); }
  else if (key === 'c') { e.preventDefault(); copyColor(i); }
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
  $('#soundSwitch').setAttribute('aria-checked', soundOn());
  applyPaper(store.get('pk_paper', false));
  const darkPref = store.get('darkModeEnabled', null);
  setDark(darkPref === null ? (fromURL.dark || matchMedia('(prefers-color-scheme: dark)').matches) : !!darkPref, false);

  const all = cols.concat(gradientCol);
  if (animated()) all.forEach(c => c.classList.add('pre'));
  await warmNames(state.colors, 900);
  pushHistory();
  paintAll(false);
  persist();
  await spin(all, () => {}, { fromBlank: true, base: 0.8, stagger: 0.07 });
  ready = true;
  document.body.classList.add('ready');
  showHint();
}
boot().catch(err => {
  /* Never leave a black screen: show the palette without the intro animation */
  console.error('Pickment boot failed', err);
  try { allCols().forEach(c => { c.classList.remove('pre'); c._face.classList.remove('enter'); }); paintAll(false); } catch (e) {}
  ready = true; document.body.classList.add('ready');
});
