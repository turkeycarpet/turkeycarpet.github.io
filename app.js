/* Turkey Carpet – Stock Tracker
   Data is kept on this device for now (localStorage).
   All reads/writes go through `Store`, so it can be switched to Google Sheets later. */

const DEFAULT_SHOPS = [
  { id: 's1', name: 'TURKEY', dot: '#0B0B0C' },
  { id: 's2', name: 'RAFA MART', dot: '#E30613' },
  { id: 's3', name: 'PARAVATHANI', dot: '#9FD3FF' },
  { id: 's4', name: 'VDK GODOWN', dot: '#4A9BE0' }
];
const DEFAULT_ITEMS = [
  { name: 'AQSA', per: 25 }, { name: 'ROYAL', per: 25 }, { name: 'GALAXY', per: 25 }, { name: 'AZADI', per: 25 },
  { name: 'MADHEENA', per: 25 }, { name: 'MECCA', per: 25 }, { name: 'MARWA', per: 20 },
  { name: 'INDIAN 550', per: 30 }, { name: 'INDIAN 850', per: 30 }
];
const SAMPLE_STOCK = [
  [150, 65, 40, 300], [75, 50, 20, 250], [100, 30, 45, 175], [60, 25, 10, 200], [125, 70, 55, 275],
  [150, 85, 35, 325], [80, 35, 15, 160], [90, 45, 0, 240], [60, 30, 20, 180]
];

/* ---------- Store (swap this for Google Sheets later) ---------- */
const ONLY = String(window.ONLY_SHOP || '').toUpperCase();
const PFX = ONLY ? 'turkeyCarpet.' + ONLY.toLowerCase() + '.' : 'turkeyCarpet.';
const KEY = ONLY ? PFX + 'v1' : 'turkeyCarpet.v1';
const Store = {
  load() {
    try {
      const d = JSON.parse(localStorage.getItem(KEY));
      if (d && d.items && d.stock) return d;
    } catch (e) {}
    return {
      sample: true,
      items: DEFAULT_ITEMS.map((x) => ({ ...x })),
      stock: SAMPLE_STOCK.map((r) => ({ s1: r[0], s2: r[1], s3: r[2], s4: r[3] })),
      entries: [],
      updatedAt: Date.now()
    };
  },
  save(d) {
    d.updatedAt = Date.now();
    try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) {}
  }
};

let D = Store.load();
const DOTS = ['#0B0B0C', '#E30613', '#9FD3FF', '#4A9BE0', '#8E1400', '#79BFFF', '#55555A'];
if (!D.shops) D.shops = DEFAULT_SHOPS.map((x) => ({ ...x }));
// Passwords are stored only as SHA-256 hashes (never readable in this code).
const DEFAULT_LOGINS = { turkey: ['s1', '4590938fc0df22a744c6418f39e45878a1c8f164b86461b8f9faa1ee6944d656'], rafamart: ['s2', 'ff675cffd284051969ab547ca6257f84ef97b80fece47f2418436a36cea51f66'], paravathani: ['s3', '962990dc300990a84d5427915af92046e11b3d5bbc6e027ec15b06497e42bf85'], vdk: ['s4', '7f2d69db28a6184bb7377c01c833e458c8a159036eb9ab69d6f8184bd6011024'] };
if (!D.logins || D.loginsVer !== 2) {
  const extra = {};
  if (D.logins) Object.keys(D.logins).forEach((u) => { if (!DEFAULT_LOGINS[u] && D.logins[u][1] && D.logins[u][1].length === 64) extra[u] = D.logins[u]; });
  D.logins = Object.assign({}, DEFAULT_LOGINS, extra); D.loginsVer = 2; Store.save(D);
}
// ---- carpet mat-roll icons ----
function _sh(hex,f){const n=parseInt(hex.slice(1),16);let r=(n>>16)&255,g=(n>>8)&255,b=n&255;return 'rgb('+Math.min(255,Math.round(r*f))+','+Math.min(255,Math.round(g*f))+','+Math.min(255,Math.round(b*f))+')'}
function matRoll(hex,f,sc){sc=sc||1;const W=13,H=Math.max(8,Math.round(24*f)),c=W/2,id='m'+Math.random().toString(36).slice(2,7);
 const E=1.6;let s='<svg width="'+(W*sc)+'" height="'+((H+E*2)*sc)+'" viewBox="0 -'+E+' '+W+' '+(H+E*2)+'" style="flex:none"><defs><linearGradient id="'+id+'" x1="0" x2="1"><stop offset="0" stop-color="'+_sh(hex,.8)+'"/><stop offset=".5" stop-color="'+_sh(hex,1.12)+'"/><stop offset="1" stop-color="'+_sh(hex,.78)+'"/></linearGradient><linearGradient id="'+id+'c" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity=".45"/><stop offset=".18" stop-color="#000" stop-opacity=".12"/><stop offset=".38" stop-color="#fff" stop-opacity=".35"/><stop offset=".55" stop-color="#fff" stop-opacity=".05"/><stop offset=".85" stop-color="#000" stop-opacity=".25"/><stop offset="1" stop-color="#000" stop-opacity=".5"/></linearGradient><clipPath id="'+id+'k"><path d="M0 0 A'+c+' '+E+' 0 0 0 '+W+' 0 V'+H+' A'+c+' '+E+' 0 0 1 0 '+H+'Z"/></clipPath></defs><g clip-path="url(#'+id+'k)"><rect x="0" y="-2" width="'+W+'" height="'+(H+4)+'" fill="'+'#F1E6CF'+'"/>';
 s+='<rect x="0" y="0" width="'+W+'" height="'+H+'" rx="1.2" fill="'+_sh(hex,.75)+'"/><rect x=".9" y=".9" width="'+(W-1.8)+'" height="'+(H-1.8)+'" rx=".6" fill="'+'#F1E6CF'+'"/>';
 if(H>=20){const bt=H-6.2;
  s+='<path d="M3 '+bt+'V9.2C3 7.2 4.6 6.6 5.2 5.2Q'+c+' 2.6 7.8 5.2C8.4 6.6 10 7.2 10 9.2V'+bt+'Z" fill="url(#'+id+')"/>';
  s+='<circle cx="2.2" cy="2.6" r=".55" fill="'+hex+'"/><circle cx="10.8" cy="2.6" r=".55" fill="'+hex+'"/><circle cx="2.2" cy="5" r=".45" fill="'+hex+'" opacity=".7"/><circle cx="10.8" cy="5" r=".45" fill="'+hex+'" opacity=".7"/>';
  s+='<rect x="1.6" y="'+(bt+.6)+'" width="'+(W-3.2)+'" height=".5" fill="'+hex+'" opacity=".6"/>';
  for(let k=0;k<3;k++){const x=3+k*3.5;s+='<path d="M'+x+' '+(H-3.4)+'l1 -1 l1 1 l-1 1z" fill="'+hex+'"/>';}}
 else{s+='<rect x="3" y="2" width="7" height="'+Math.max(2,H-5)+'" rx="2.5" fill="url(#'+id+')"/>';}
 s+='<rect x="0" y="-2" width="'+W+'" height="'+(H+4)+'" fill="url(#'+id+'c)"/></g><ellipse cx="'+c+'" cy="0" rx="'+c+'" ry="'+E+'" fill="'+_sh(hex,.7)+'"/><ellipse cx="'+c+'" cy="0" rx="'+(c-1.2)+'" ry="'+(E*.6)+'" fill="'+_sh(hex,.5)+'"/>';return s+'</svg>'}

function rollRow(cs, per){ // cs: [[hex, metres], ...]
  const MAX=18, full=cs.map(x=>Math.floor(x[1]/per+1e-9)), tot=full.reduce((a,b)=>a+b,0);
  let slots=full.slice(), scaled=false;
  if(tot>MAX){scaled=true;const raw=full.map(n=>n/tot*MAX);slots=raw.map(Math.floor);let left=MAX-slots.reduce((a,b)=>a+b,0);
    raw.map((v,k)=>[v-Math.floor(v),k]).sort((a,b)=>b[0]-a[0]).forEach(([_,k])=>{if(left>0){slots[k]++;left--;}});
    cs.forEach((x,k)=>{if(full[k]>0&&slots[k]===0)slots[k]=1;});}
  let h='';cs.forEach(([hex,m],k)=>{for(let j=0;j<slots[k];j++)h+=matRoll(hex,1);const x=m-full[k]*per;if(!scaled&&x>0.001)h+=matRoll(hex,x/per);});
  if(scaled)h+='<b style="font-size:18px;color:#3B82F6;align-self:center;margin-left:3px">+</b>';
  return '<div class="mrolls">'+h+'</div>';
}
async function sha256(t) {
  const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t));
  return Array.from(new Uint8Array(b)).map((x) => x.toString(16).padStart(2, '0')).join('');
}
if (!D.lang) D.lang = 'en';
if (ONLY) { D.shops = D.shops.filter((x) => x.name === ONLY); if (!D.shops.length) D.shops = [{ id: 's1', name: ONLY, dot: '#0B0B0C' }]; }
let SHOPS = D.shops;
const SHORT = { s1: 'TK', s2: 'RM', s3: 'PV', s4: 'VD' };
const shortOf = (s) => SHORT[s.id] || s.name.split(/\s+/).map((w) => w[0]).join('').slice(0, 2).toUpperCase();
const S = {
  screen: 'home', view: 'all', shopSel: 's1', q: '', sort: 'az', open: {}, copen: {}, colour: '', lines: [],
  headStyle: (location.hash.match(/head-(a|b|c)/) || [])[1] || 'a', headBg: (location.hash.match(/bg-(none|blue|red)/) || [])[1] || 'none', fShop: 'all', chartShop: 'all', fItem: 0, fq: '', shop: localStorage.getItem(PFX + 'user') || '', next: 'sale', lu: '', lp: '', showPw: false, err: '', item: -1, mode: 'out', meters: '', anim: true, spin: 0
};

/* ---------- helpers ---------- */
const $ = (sel) => document.querySelector(sel);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const shopName = (id) => (SHOPS.find((s) => s.id === id) || {}).name || '';
const r2 = (n) => Math.round(n * 100) / 100;
const split = (m, per) => { const r = Math.floor(m / per + 1e-9); return { r, x: r2(m - r * per) }; };
const rolls = (m, per) => {
  if (m <= 0) return 'Out of stock';
  const { r, x } = split(m, per);
  if (r === 0) return x + ' mtr';
  return r + (r === 1 ? ' roll' : ' rolls') + (x ? ' + ' + x + ' mtr' : '');
};
const MONO = { MADHEENA: 'MD', MARWA: 'MW' };
const mono = (n) => MONO[n] || (n.indexOf(' ') > 0 ? n.split(' ')[1] : n.slice(0, 2));
const fmtTime = (t) => new Date(t).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
const isToday = (t) => new Date(t).toDateString() === new Date().toDateString();
const totalOf = (i) => (S.view === 'all' ? SHOPS.reduce((a, s) => a + (D.stock[i][s.id] || 0), 0) : D.stock[i][S.shopSel] || 0);
const isLow = (i) => totalOf(i) < D.items[i].per * 2;

const I = {
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  close: '<path d="M6 6l12 12M18 6L6 18"/>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10 21h4"/>',
  refresh: '<path d="M20 11a8 8 0 1 0-2.3 5.7"/><path d="M20 4v7h-7"/>',
  layers: '<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',
  store: '<path d="M3 9l2-5h14l2 5"/><path d="M4 9v11h16V9"/><path d="M9 20v-6h6v6"/>',
  alert: '<path d="M12 3l10 18H2z"/><path d="M12 10v5M12 18h.01"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
  az: '<path d="M7 4v16M3 16l4 4 4-4M14 6h7M14 12h5M14 18h3"/>',
  bars: '<path d="M4 20V10M10 20V4M16 20v-8M2 20h20"/>',
  ruler: '<path d="M3 17L17 3l4 4L7 21z"/><path d="M7 13l2 2M10 10l2 2M13 7l2 2"/>',
  roll: '<circle cx="7" cy="12" r="4"/><circle cx="7" cy="12" r="1.4"/><path d="M7 8h13v8H7"/>',
  scissors: '<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M8.5 8.5L20 20M8.5 15.5L20 4"/>',
  check: '<circle cx="12" cy="12" r="9"/><path d="M8 12l3 3 5-6"/>',
  chev: '<path d="M6 9l6 6 6-6"/>',
  back: '<path d="M15 18l-6-6 6-6"/>',
  receipt: '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  minus: '<path d="M5 12h14"/>',
  file: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M9 13l6 6M15 13l-6 6"/>',
  home: '<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/>',
  down: '<path d="M12 5v14M6 13l6 6 6-6"/>',
  up: '<path d="M12 19V5M6 11l6-6 6 6"/>',
  dl: '<path d="M12 4v12M6 10l6 6 6-6M4 20h16"/>',
  ul: '<path d="M12 20V8M6 14l6-6 6 6M4 4h16"/>',
  trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
  calc: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 7h6M9 11h.01M12 11h.01M15 11h.01M9 15h.01M12 15h.01M15 15h.01"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7h.01"/>',
  save: '<path d="M5 12l5 5L20 7"/>',
  pie: '<path d="M21 12A9 9 0 1 1 12 3v9z"/><path d="M21 12a9 9 0 0 0-9-9"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 5-6 8-6s6.5 2 8 6"/>',
  chevR: '<path d="M9 6l6 6-6 6"/>',
  box: '<path d="M21 8l-9-5-9 5 9 5 9-5z"/><path d="M3 8v8l9 5 9-5V8"/>'
};
const ic = (name, size = 18, stroke = 'currentColor', w = 2, extra = '') =>
  `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${extra}>${I[name]}</svg>`;

function toast(msg) {
  const old = $('.toast'); if (old) old.remove();
  const t = document.createElement('div');
  t.className = 'toast'; t.setAttribute('role', 'status');
  t.innerHTML = ic('check', 20, '#9FD3FF') + '<span>' + esc(msg) + '</span>';
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 2600);
}

/* ---------- animation after render ---------- */
function animateIn() {
  requestAnimationFrame(() => requestAnimationFrame(() => {
    document.querySelectorAll('[data-w]').forEach((el) => { el.style.width = el.dataset.w; });
    document.querySelectorAll('[data-da]').forEach((el) => { el.style.strokeDasharray = el.dataset.da; });
  }));
  document.querySelectorAll('[data-count]').forEach((el) => {
    const target = parseFloat(el.dataset.count) || 0;
    if (!S.anim) { el.textContent = target; return; }
    const start = performance.now();
    const step = (now) => {
      const t = Math.min(1, (now - start) / 800), e = 1 - Math.pow(1 - t, 3);
      el.textContent = Math.round(target * e);
      if (t < 1) requestAnimationFrame(step); else el.textContent = target;
    };
    requestAnimationFrame(step);
  });
}

function go(screen) { if (screen === 'items') { screen = 'settings'; S.sub = 'items'; } S.screen = screen; S.anim = true; render(); window.scrollTo(0, 0); }


/* ---------- Google Sheet connection (all shops share one stock) ---------- */
const API = 'https://script.google.com/macros/s/AKfycbyenxedzgYQFgm5eVU93UtTQjDSmda_HN1C2V-UO7wMlQpBnTAadze3W9HYHdeigMg/exec';
const Cloud = {
  auth() { try { return JSON.parse(localStorage.getItem(PFX + 'auth')); } catch (e) { return null; } },
  setAuth(a) { try { a ? localStorage.setItem(PFX + 'auth', JSON.stringify(a)) : localStorage.removeItem(PFX + 'auth'); } catch (e) {} },
  async get() { const r = await fetch(API + '?t=' + Date.now(), { cache: 'no-store' }); const j = await r.json(); if (!j.ok) throw new Error(j.error || 'Sheet error'); return j; },
  async send(body) {
    const r = await fetch(API, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(body) });
    const j = await r.json(); if (!j.ok) throw new Error(j.error || 'Could not save'); return j;
  },
  async post(body) { const a = this.auth(); if (!a) throw new Error('Please log in again'); return this.send(Object.assign({ user: a.user, hash: a.hash }, body)); }
};
function shopIdByName(n) {
  n = String(n || '').trim().toUpperCase();
  let s = SHOPS.find((x) => x.name === n);
  if (!s) { let k = SHOPS.length + 1; while (SHOPS.some((x) => x.id === 's' + k)) k++; s = { id: 's' + k, name: n, dot: DOTS[(k - 1) % DOTS.length] }; SHOPS.push(s); }
  return s.id;
}
function itemIdxByName(n, per) {
  n = String(n || '').trim().toUpperCase();
  let i = D.items.findIndex((x) => x.name === n);
  if (i < 0) { D.items.push({ name: n, per: per || 25 }); D.stock.push({}); i = D.items.length - 1; } else if (per) D.items[i].per = per;
  return i;
}
/* Colours without a script update: rows named "ITEM - COLOUR" in the sheet (e.g. "MARWA - RED") */
const SEP = ' - ';
const capW = (c) => String(c).toLowerCase().replace(/(^|\s)\S/g, (x) => x.toUpperCase());
function decodeColours(j) {
  if (j.colours || !(j.items || []).some((x) => x.name.includes(SEP))) return j;
  const items = [], stock = {}, colours = {}, cstock = {};
  j.items.forEach((x) => {
    const k = x.name.indexOf(SEP), base = k < 0 ? x.name : x.name.slice(0, k).trim(), col = k < 0 ? '' : capW(x.name.slice(k + SEP.length).trim());
    if (!items.some((y) => y.name === base)) items.push({ name: base, per: x.per });
    const src = (j.stock || {})[x.name] || {};
    stock[base] = stock[base] || {};
    Object.keys(src).forEach((sn) => { stock[base][sn] = r2((stock[base][sn] || 0) + (Number(src[sn]) || 0)); });
    if (col) { (colours[base] = colours[base] || []).includes(col) || colours[base].push(col); cstock[base] = cstock[base] || {}; cstock[base][col] = Object.assign({}, src); }
  });
  const out = Object.assign({}, j, { items, stock, colours, cstock, enc: true });
  if (j.entries) out.entries = j.entries.map((e) => { const k = String(e.item).indexOf(SEP); return k < 0 ? e : Object.assign({}, e, { item: e.item.slice(0, k).trim(), colour: capW(e.item.slice(k + SEP.length).trim()) }); });
  return out;
}
const itemKey = (name, colour) => (D.enc && colour ? name + SEP + String(colour).toUpperCase() : name);
function applySnap(j) {
  if (!j || !j.ok) return;
  j = decodeColours(j); D.enc = !!j.enc;
  if (ONLY) { j.shops = [ONLY]; const st = {}; Object.keys(j.stock || {}).forEach((k) => { st[k] = {}; st[k][ONLY] = (j.stock[k] || {})[ONLY] || 0; }); j.stock = st; }
  (j.shops || []).forEach(shopIdByName);
  (j.items || []).forEach((x) => itemIdxByName(x.name, x.per));
  D.stock = D.items.map((it) => { const row = {}, src = (j.stock || {})[it.name] || {}; Object.keys(src).forEach((sn) => { row[shopIdByName(sn)] = Number(src[sn]) || 0; }); return row; });
  if (j.colours) {
    D.cols = j.colours; D.cst = {};
    Object.keys(j.cstock || {}).forEach((it) => { D.cst[it] = {}; Object.keys(j.cstock[it]).forEach((c) => { const row = {}; Object.keys(j.cstock[it][c]).forEach((sn) => { if (!ONLY || sn === ONLY) row[shopIdByName(sn)] = Number(j.cstock[it][c][sn]) || 0; }); D.cst[it][c] = row; }); });
  }
  if (j.entries) D.entries = j.entries.map((e) => ({ id: e.id, ts: e.ts, shop: shopIdByName(e.shop), item: itemIdxByName(e.item), colour: e.colour || '', type: e.type, m: e.m }));
  D.sample = false; D.cloud = true;
  Store.save(D);
}
/* colours */
const CHEX = { red: '#C8102E', green: '#1F7A4D', blue: '#2D5FA8', brown: '#7A4B2A', cream: '#E8D9A8', beige: '#D9C3A0', maroon: '#7B1E2B', black: '#1B1B1F', grey: '#8A8F98', gray: '#8A8F98', white: '#F4F4F2', gold: '#C9A227', yellow: '#F2C230', orange: '#E8772E', purple: '#6D3FA8', pink: '#E26D9C', navy: '#1B2A5C', teal: '#0E7C7B', silver: '#B8BEC6', violet: '#7A4FD0', 'light blue': '#7FB8E6', 'dark green': '#145A32', 'dark blue': '#16306B', 'sky blue': '#7FC4F0' };
const chex = (c) => CHEX[String(c).trim().toLowerCase()] || '#9AA3AE';
const colsOf = (i) => ((D.cols || {})[(D.items[i] || {}).name] || []);
function cAmt(i, c, ids) { const m = ((D.cst || {})[D.items[i].name] || {})[c] || {}; return r2((ids || SHOPS.map((s) => s.id)).reduce((a, id) => a + (m[id] || 0), 0)); }
const dot = (c, sz = 12) => `<span style="width:${sz}px;height:${sz}px;flex:none;border-radius:${sz / 2}px;background:${chex(c)};box-shadow:0 0 0 1.5px #fff,0 0 0 2.5px ${chex(c)}55;display:inline-block"></span>`;
let syncing = false;
async function sync(loud) {
  if (syncing) return; syncing = true;
  try {
    let j;
    if (S.shop && Cloud.auth()) { try { j = await Cloud.post({ action: 'entries' }); } catch (e) { if (/password/i.test(e.message)) { logoutNow(); } j = await Cloud.get(); } }
    else j = await Cloud.get();
    applySnap(j);
    if (S.screen !== 'sale' && S.screen !== 'login' && !S.menu) { const y = window.scrollY; render(); window.scrollTo(0, y); }
    if (loud) toast('Stock updated from the sheet');
  } catch (e) { if (loud) toast('Could not reach the sheet. Showing saved stock.'); }
  finally { syncing = false; }
}
function logoutNow() { S.shop = ''; localStorage.removeItem(PFX + 'user'); Cloud.setAuth(null); S.lu = ''; S.lp = ''; }

/* ---------- TOP BAR + MENU + PAGE HERO ---------- */
function topBar() {
  return `<div class="topwrap" style="padding:12px 14px 0"><div class="row" style="justify-content:space-between;background:var(--head);border-radius:22px;padding:8px 10px 8px 14px;box-shadow:0 6px 18px var(--shadow);border:1px solid var(--headBd)">
      <button data-act="home" aria-label="Home" style="border:0;background:transparent;padding:0;display:flex;max-width:56%"><img src="logo-wide.png" alt="Turkey Carpet Centre" style="height:32px;width:auto;max-width:100%;object-fit:contain;display:block"></button>
      <div class="row" style="gap:8px">
        <button class="icon-btn" data-act="find" aria-label="Find stock" style="width:40px;height:40px;background:var(--searchBtn);border:1px solid var(--pillBd);color:#15161A">${ic('search', 18, 'currentColor', 2.2)}</button>
        <button class="icon-btn" data-act="menu" aria-label="Menu" style="width:40px;height:40px;background:var(--sel);color:#fff;box-shadow:0 6px 14px var(--selShadow)">${ic('menu', 20, 'currentColor', 2.4)}</button>
      </div>
    </div></div>`;
}
const MENU = () => [
  ['Stock', 'See stock everywhere', 'layers', '#1F4FD8', [['home', 'Current stock', 'layers'], ['find', 'Find stock', 'search'], ['shops', 'Shops', 'store'], ['items', 'Items', 'roll']]],
  ['Sales', 'Add and see sales', 'receipt', '#E30613', [['sale', 'Add sale', 'plus'], ['today', 'Today sale', 'receipt'], ['m:sales', 'All sales', 'calc']]],
  ['Manage', 'Add stock, shops, items', 'box', '#0E9F8E', [['m:stock', 'Add stock', 'box'], ['shops', 'Add shop', 'store'], ['items', 'Add item', 'roll']]],
  ['Account', S.shop ? 'Logged in: ' + shopName(S.shop) : 'Login and settings', 'user', '#6D4FE0', [['m:login', 'Shop login', 'user'], ['m:lang', 'Language', 'globe'], ['settings', 'Settings', 'gear']]]
];
function menuHTML() {
  if (!S.menu) return '';
  if (S.menuGrp == null) S.menuGrp = 0;
  return `<div class="menu-bg" data-act="menuClose"></div>
  <aside class="menu" role="dialog" aria-label="Menu">
    <div class="row" style="justify-content:space-between;margin-bottom:14px">
      <img src="logo-wide.png" alt="Turkey Carpet Centre" style="height:30px;width:auto">
      <button class="icon-btn" data-act="menuClose" aria-label="Close menu" style="width:40px;height:40px;background:var(--surface2);color:var(--ink)">${ic('close', 20, 'currentColor', 2.4)}</button>
    </div>
    <div style="display:flex;flex-direction:column;gap:10px">
    ${MENU().map(([g, sub, icon, col, list]) => [g, ONLY ? sub.replace(', shops', '').replace('See stock everywhere', 'See ' + ONLY + ' stock') : sub, icon, col, ONLY ? list.filter((x) => x[0] !== 'shops') : list]).map(([g, sub, icon, col, list], gi) => `<div class="mgrp${gi === S.menuGrp ? ' open' : ''}" style="background:var(--surface);border:1px solid var(--pillBd);border-radius:18px;overflow:hidden">
      <button data-act="menuGrp" data-id="${gi}" aria-expanded="${gi === S.menuGrp}" style="width:100%;border:0;background:transparent;display:flex;align-items:center;gap:12px;padding:12px;text-align:left">
        <span style="width:42px;height:42px;flex:none;border-radius:13px;background:${col};display:flex;align-items:center;justify-content:center;box-shadow:0 6px 14px ${col}44">${ic(icon, 20, '#fff', 2.2)}</span>
        <span style="flex:1;min-width:0"><b style="display:block;font-size:15.5px">${g}</b><span class="muted" style="display:block;font-size:12px;margin-top:1px">${esc(sub)}</span></span>
        <span class="mchev">${ic('chev', 18, '#8A93A8', 2.4)}</span></button>
      <div class="mlist"><div><div style="padding:0 12px 10px 66px;display:flex;flex-direction:column">${list.map(([act, t, ico]) => `
        <button data-act="menuGo" data-id="${act}" style="border:0;background:transparent;display:flex;align-items:center;gap:10px;padding:10px 0;border-top:1px solid #EEF3F8;text-align:left;font-size:14px;font-weight:600;color:var(--ink)">
          ${ic(ico, 16, col, 2.2)}<span style="flex:1">${t}</span>${ic('chevR', 14, '#B0B8C8', 2.2)}</button>`).join('')}</div></div></div>
    </div>`).join('')}
    </div>
  </aside>`;
}
/* ---------- PAGE HERO (ZEST-style illustrated banner) ---------- */
/* Each page gets its own illustration, colours and floating icons */
const roll = (x, cy, len, r, body, end, stripe) => `<g>
  <ellipse cx="${x}" cy="${cy}" rx="${r * .42}" ry="${r}" fill="${body}"/>
  <rect x="${x}" y="${cy - r}" width="${len}" height="${2 * r}" fill="${body}"/>
  <rect x="${x}" y="${cy - r * .45}" width="${len}" height="${r * .22}" fill="${stripe}" opacity=".85"/>
  <rect x="${x}" y="${cy + r * .25}" width="${len}" height="${r * .14}" fill="${stripe}" opacity=".6"/>
  <ellipse cx="${x + len}" cy="${cy}" rx="${r * .42}" ry="${r}" fill="${end}"/>
  <ellipse cx="${x + len}" cy="${cy}" rx="${r * .28}" ry="${r * .66}" fill="none" stroke="${body}" stroke-width="2" opacity=".55"/>
  <ellipse cx="${x + len}" cy="${cy}" rx="${r * .13}" ry="${r * .3}" fill="${body}" opacity=".7"/></g>`;
const ILL = {
  shops: () => `<svg viewBox="0 0 230 160">
    <rect x="14" y="150" width="202" height="7" rx="3" fill="#B9A89C"/>
    <rect x="20" y="10" width="190" height="56" rx="3" fill="#9AA3AE"/>
    <rect x="14" y="6" width="202" height="8" rx="2" fill="#7D8792"/>
    ${[32, 92, 152].map((x) => `<rect x="${x}" y="20" width="46" height="34" rx="2" fill="#2C3440"/><rect x="${x + 3}" y="23" width="19" height="28" fill="#5EB3F2"/><rect x="${x + 24}" y="23" width="19" height="28" fill="#4AA3E8"/>`).join('')}
    <rect x="12" y="64" width="206" height="30" rx="3" fill="#B4BCC5"/>
    <rect x="12" y="91" width="206" height="4" fill="#6E7781"/>
    <image href="logo-wide.png" x="55" y="67.5" width="120" height="22" preserveAspectRatio="xMidYMid meet"/>
    <rect x="16" y="95" width="198" height="55" fill="#6B737D"/>
    <rect x="20" y="99" width="54" height="40" fill="#3A4350"/>${['#E05A47', '#3E7BD1', '#2F9E5C', '#F0C93B'].map((c, k) => `<rect x="${24 + k * 12}" y="${118 - (k % 2) * 4}" width="10" height="${20 + (k % 2) * 4}" rx="2" fill="${c}"/>`).join('')}
    <rect x="20" y="139" width="54" height="6" fill="#F2B705"/>
    <rect x="80" y="99" width="38" height="46" fill="#D9DEE3"/><rect x="84" y="104" width="30" height="10" fill="#AEB6BF"/>
    <rect x="124" y="99" width="86" height="41" fill="#2A323D"/>
    ${['#B3263A', '#2D5FA8', '#1F7A4D', '#E8D9A8', '#C0273B', '#17694A', '#B0263A'].map((c, k) => `<rect x="${128 + k * 11.5}" y="103" width="10" height="37" rx="2" fill="${c}"/>${k % 3 === 0 ? `<path d="M${128 + k * 11.5} ${112 + k} l5 -5 l5 5 l-5 5z" fill="#fff" opacity=".45"/>` : ''}`).join('')}
    <rect x="124" y="99" width="86" height="41" fill="#9FD3FF" opacity=".12"/>
    <rect x="124" y="140" width="86" height="10" fill="#E9E3D8"/>
    <rect x="76" y="140" width="48" height="4" fill="#C2513E"/><rect x="72" y="144" width="56" height="3" fill="#A84432"/><rect x="68" y="147" width="64" height="3" fill="#C2513E"/>
    <rect x="16" y="145" width="58" height="5" fill="#B2493A"/>
    <g><rect x="40" y="118" width="14" height="32" rx="2" fill="#D8A62A"/><ellipse cx="47" cy="118" rx="7" ry="2.5" fill="#F1D27A"/><rect x="40" y="142" width="14" height="6" fill="#7A3B5C" opacity=".7"/></g>
    <g><rect x="56" y="114" width="16" height="36" rx="2" fill="#B3192A"/><ellipse cx="64" cy="114" rx="8" ry="2.8" fill="#F3EEE6"/><path d="M56 140h16v8H56z" fill="#F3EEE6" opacity=".55"/><path d="M56 144l4-3 4 3 4-3 4 3" stroke="#B3192A" stroke-width="1.2" fill="none"/></g>
    <rect x="86" y="147" width="18" height="3" rx="1" fill="#E3262E"/></svg>`,
  shops2: () => { const st = (x, w, roof, aw, body) => `<g>
      <rect x="${x}" y="58" width="${w}" height="80" rx="4" fill="#fff" stroke="${roof}" stroke-width="2"/><rect x="${x}" y="128" width="${w}" height="10" rx="2" fill="${body}"/>
      <rect x="${x - 3}" y="52" width="${w + 6}" height="10" rx="3" fill="${roof}"/>
      ${Array.from({ length: Math.round(w / 9) }, (_, k) => `<path d="M${x + k * (w / Math.round(w / 9))} 62h${w / Math.round(w / 9)}v9a${w / Math.round(w / 9) / 2} ${w / Math.round(w / 9) / 2} 0 0 1 -${w / Math.round(w / 9)} 0z" fill="${k % 2 ? '#fff' : aw}"/>`).join('')}
      <rect x="${x + 6}" y="82" width="${w * 0.42}" height="38" rx="2" fill="#2A323D"/>
      ${['#B3263A', '#2D5FA8', '#1F7A4D'].map((c, k) => `<rect x="${x + 9 + k * (w * 0.42 - 6) / 3}" y="${92 - (k % 2) * 4}" width="${(w * 0.42 - 9) / 3}" height="${28 + (k % 2) * 4}" rx="1.5" fill="${c}"/>`).join('')}
      <rect x="${x + w * 0.58}" y="86" width="${w * 0.32}" height="52" rx="2" fill="${roof}" opacity=".85"/><rect x="${x + w * 0.62}" y="91" width="${w * 0.24}" height="18" rx="1.5" fill="#BFE0FF"/><circle cx="${x + w * 0.65}" cy="116" r="1.8" fill="#fff"/></g>`;
    const pin = (cx, cy, c) => `<g><path d="M${cx} ${cy + 22}c-9-11-13-17-13-23a13 13 0 0 1 26 0c0 6-4 12-13 23z" fill="${c}"/><circle cx="${cx}" cy="${cy - 1}" r="5" fill="#fff"/></g>`;
    return `<svg viewBox="0 0 230 160">
    <ellipse cx="115" cy="146" rx="108" ry="11" fill="#C9D8EE"/>
    <path d="M18 146 Q 70 132 115 142 T 214 140" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="2 7" stroke-linecap="round"/>
    ${st(14, 56, '#1F4FD8', '#3B82F6', '#9DB8E8')}${st(87, 58, '#C8102E', '#E30613', '#F2B8B8')}${st(162, 54, '#0E9F8E', '#2FBF9F', '#A8DCD3')}
    ${pin(42, 26, '#E30613')}${pin(116, 18, '#1F4FD8')}${pin(189, 26, '#F5A623')}</svg>`; },
  items: () => `<svg viewBox="0 0 230 160">
    <ellipse cx="115" cy="150" rx="95" ry="7" fill="#E7C9B5" opacity=".6"/>
    ${roll(28, 128, 70, 16, '#E30613', '#FF9DA1', '#FFD7D9')}${roll(108, 128, 70, 16, '#1F4FD8', '#9FC0FF', '#9FD3FF')}
    ${roll(58, 96, 70, 16, '#0F1E3D', '#5A6B8C', '#F5C04A')}${roll(138, 96, 50, 16, '#00A3C4', '#8EE3F2', '#fff')}
    ${roll(88, 64, 70, 16, '#F29A2E', '#FFD199', '#fff')}
    <g transform="translate(20 40) rotate(-8)"><rect width="56" height="16" rx="4" fill="#F5C04A"/>${[0, 1, 2, 3, 4, 5, 6].map((k) => `<rect x="${5 + k * 7.5}" y="0" width="1.6" height="${k % 2 ? 5 : 8}" fill="#7A4B00"/>`).join('')}</g></svg>`,
  sale: () => `<svg viewBox="0 0 230 160">
    <path d="M70 14h90v128l-9-7-9 7-9-7-9 7-9-7-9 7-9-7-9 7-9-7z" fill="#fff"/>
    <rect x="84" y="28" width="62" height="9" rx="4.5" fill="#E30613"/>
    <rect x="84" y="48" width="44" height="6" rx="3" fill="#C9D7E8"/><rect x="134" y="48" width="12" height="6" rx="3" fill="#C9D7E8"/>
    <rect x="84" y="62" width="36" height="6" rx="3" fill="#C9D7E8"/><rect x="134" y="62" width="12" height="6" rx="3" fill="#C9D7E8"/>
    <rect x="84" y="76" width="40" height="6" rx="3" fill="#C9D7E8"/><rect x="134" y="76" width="12" height="6" rx="3" fill="#C9D7E8"/>
    <path d="M84 96h62" stroke="#0F1E3D" stroke-width="2" stroke-dasharray="4 4"/>
    <rect x="84" y="106" width="30" height="9" rx="4.5" fill="#0F1E3D"/><rect x="124" y="104" width="22" height="13" rx="4" fill="#1F4FD8"/>
    <circle cx="168" cy="118" r="22" fill="#F5C04A"/><circle cx="168" cy="118" r="16" fill="none" stroke="#fff" stroke-width="2.5"/>
    <text x="168" y="125" text-anchor="middle" font-family="Arial" font-weight="700" font-size="20" fill="#7A4B00">₹</text>
    <g transform="translate(26 112) rotate(-18)">${roll(0, 0, 48, 10, '#E30613', '#FF9DA1', '#fff')}</g></svg>`,
  today: () => { const d = new Date(); return `<svg viewBox="0 0 230 160">
    <rect x="50" y="22" width="130" height="122" rx="16" fill="#fff"/>
    <path d="M50 38a16 16 0 0 1 16-16h98a16 16 0 0 1 16 16v14H50z" fill="#0E9F8E"/>
    <rect x="78" y="12" width="8" height="22" rx="4" fill="#0B5E55"/><rect x="144" y="12" width="8" height="22" rx="4" fill="#0B5E55"/>
    <text x="115" y="48" text-anchor="middle" font-family="Arial" font-weight="700" font-size="11" fill="#fff" letter-spacing="2">${d.toLocaleDateString('en', { month: 'short' }).toUpperCase()}</text>
    <text x="92" y="100" text-anchor="middle" font-family="Space Grotesk,Arial" font-weight="700" font-size="42" fill="#0F1E3D">${d.getDate()}</text>
    <rect x="128" y="104" width="10" height="26" rx="3" fill="#E30613"/><rect x="142" y="90" width="10" height="40" rx="3" fill="#0E9F8E"/><rect x="156" y="80" width="10" height="50" rx="3" fill="#1F4FD8"/>
    <path d="M68 118h40M68 130h28" stroke="#C9D7E8" stroke-width="6" stroke-linecap="round"/></svg>`; },
  settings: () => `<svg viewBox="0 0 230 160">
    <g transform="translate(92 82)"><g style="transform-origin:0 0;animation:spin 14s linear infinite">${[0, 45, 90, 135, 180, 225, 270, 315].map((a) => `<rect x="-9" y="-58" width="18" height="22" rx="5" fill="#6D4FE0" transform="rotate(${a})"/>`).join('')}
      <circle r="44" fill="#6D4FE0"/><circle r="20" fill="#EFE9FF"/></g></g>
    <g transform="translate(164 46)"><g style="transform-origin:0 0;animation:spin 9s linear infinite reverse">${[0, 60, 120, 180, 240, 300].map((a) => `<rect x="-5" y="-30" width="10" height="12" rx="3" fill="#F5A623" transform="rotate(${a})"/>`).join('')}
      <circle r="22" fill="#F5A623"/><circle r="9" fill="#FFF4E0"/></g></g>
    <rect x="134" y="96" width="78" height="54" rx="14" fill="#fff"/>
    <rect x="144" y="108" width="34" height="14" rx="7" fill="#2FBF71"/><circle cx="171" cy="115" r="5" fill="#fff"/>
    <rect x="144" y="128" width="34" height="14" rx="7" fill="#C9D7E8"/><circle cx="151" cy="135" r="5" fill="#fff"/>
    <rect x="184" y="111" width="20" height="7" rx="3.5" fill="#C9D7E8"/><rect x="184" y="131" width="16" height="7" rx="3.5" fill="#C9D7E8"/></svg>`,
  login: () => `<svg viewBox="0 0 230 160">
    <rect x="70" y="10" width="90" height="146" rx="18" fill="#0F1E3D"/><rect x="76" y="20" width="78" height="128" rx="12" fill="#EEF5FF"/>
    <rect x="102" y="14" width="26" height="4" rx="2" fill="#5A6B8C"/>
    <path d="M100 66v-12a15 15 0 0 1 30 0v12" fill="none" stroke="#1F4FD8" stroke-width="7" stroke-linecap="round"/>
    <rect x="92" y="62" width="46" height="38" rx="9" fill="#1F4FD8"/><circle cx="115" cy="78" r="5" fill="#fff"/><rect x="113" y="80" width="4" height="10" rx="2" fill="#fff"/>
    <rect x="86" y="112" width="58" height="14" rx="7" fill="#fff"/>${[0, 1, 2, 3, 4].map((k) => `<circle cx="${96 + k * 9.5}" cy="119" r="2.6" fill="#0F1E3D"/>`).join('')}
    <rect x="86" y="132" width="58" height="10" rx="5" fill="#E30613"/></svg>`,
  stock: () => `<svg viewBox="0 0 230 160">
    ${roll(70, 52, 60, 13, '#E30613', '#FF9DA1', '#fff')}${roll(96, 40, 56, 13, '#1F4FD8', '#9FC0FF', '#9FD3FF')}${roll(80, 66, 64, 12, '#0F1E3D', '#5A6B8C', '#F5C04A')}
    <path d="M52 74h126v70a6 6 0 0 1-6 6H58a6 6 0 0 1-6-6z" fill="#D9A066"/>
    <path d="M52 74l-18 22h126l18-22z" fill="#E8B57E"/><path d="M178 74l18 22h-36z" fill="#C98B4E"/>
    <rect x="78" y="108" width="56" height="10" rx="3" fill="#C98B4E" opacity=".6"/>
    <path d="M108 120h-6v-8l-12 12 12 12v-8h6" fill="#fff" opacity=".0"/>
    <circle cx="188" cy="124" r="20" fill="#2FBF71"/><path d="M188 134v-20M180 122l8-8 8 8" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  sales: () => `<svg viewBox="0 0 230 160">
    <rect x="58" y="16" width="114" height="138" rx="14" fill="#fff"/>
    <rect x="92" y="8" width="46" height="18" rx="7" fill="#0E7490"/>
    <rect x="74" y="40" width="50" height="8" rx="4" fill="#0F1E3D"/>
    ${[[78, 30], [96, 48], [114, 36], [132, 62], [150, 50]].map(([x, h]) => `<rect x="${x}" y="${132 - h}" width="12" height="${h}" rx="3" fill="${h > 55 ? '#E30613' : '#00A3C4'}"/>`).join('')}
    <path d="M78 96l20-14 18 8 18-22 20 10" fill="none" stroke="#0F1E3D" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M74 138h84" stroke="#C9D7E8" stroke-width="3"/></svg>`,
  find: () => `<svg viewBox="0 0 230 160">
    ${roll(30, 108, 120, 22, '#1F4FD8', '#9FC0FF', '#9FD3FF')}${roll(54, 68, 90, 16, '#E30613', '#FF9DA1', '#fff')}
    <circle cx="150" cy="62" r="36" fill="rgba(255,255,255,.55)" stroke="#0F1E3D" stroke-width="10"/>
    <circle cx="150" cy="62" r="36" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="20 200" transform="rotate(200 150 62)"/>
    <path d="M176 90l26 28" stroke="#0F1E3D" stroke-width="14" stroke-linecap="round"/><path d="M176 90l10 11" stroke="#5A6B8C" stroke-width="14" stroke-linecap="round"/></svg>`,
  lang: () => `<svg viewBox="0 0 230 160">
    <circle cx="105" cy="86" r="54" fill="#7C5CF0"/>
    <path d="M51 86h108M105 32c-18 16-18 92 0 108M105 32c18 16 18 92 0 108M60 60h90M60 112h90" fill="none" stroke="#D9CCFF" stroke-width="3"/>
    <path d="M140 18h60a10 10 0 0 1 10 10v26a10 10 0 0 1-10 10h-40l-14 12v-12h-6a10 10 0 0 1-10-10V28a10 10 0 0 1 10-10z" fill="#fff"/>
    <text x="170" y="47" text-anchor="middle" font-family="Arial" font-weight="700" font-size="17" fill="#1F4FD8">EN</text>
    <path d="M30 110h44a10 10 0 0 1 10 10v20a10 10 0 0 1-10 10H50l-12 10v-10h-8a10 10 0 0 1-10-10v-20a10 10 0 0 1 10-10z" fill="#F5C04A"/>
    <text x="52" y="138" text-anchor="middle" font-family="Noto Sans Malayalam,Arial" font-weight="700" font-size="17" fill="#0F1E3D">മ</text></svg>`
};
ILL.sub = ILL.sales;
/* key: [illustration, bg, blob colour, accent, float1 icon, float1 colour, float2 icon, float2 colour, subtitle] */
const HERO = {
  shops: ['shops2', '#EAF3FF', '#BFDBF3', '#1F4FD8', 'store', '#1F4FD8', 'roll', '#E30613', 'Stock in each shop'],
  items: ['items', '#FFF3EA', '#FFD9C2', '#F29A2E', 'ruler', '#F29A2E', 'scissors', '#E30613', 'All carpets and metres per roll'],
  sale: ['sale', '#FFEFF0', '#FFC9CC', '#E30613', 'calc', '#E30613', 'receipt', '#1F4FD8', 'Add a sale or stock in'],
  today: ['shops', '#EAF3FF', '#BFDBF3', '#1F4FD8', 'down', '#E30613', 'up', '#0E9F8E', "Your shop's entries today"],
  settings: ['settings', '#F1ECFF', '#D9CCFF', '#6D4FE0', 'globe', '#6D4FE0', 'user', '#F5A623', 'Language, logins, items and shops'],
  lang: ['lang', '#F1ECFF', '#D9CCFF', '#7C5CF0', 'globe', '#7C5CF0', 'check', '#2FBF71', 'Choose app language'],
  login: ['login', '#EAF0FF', '#C7D6FF', '#1F4FD8', 'user', '#1F4FD8', 'store', '#E30613', 'Each shop sees only its own sales'],
  stock: ['stock', '#FFF6E6', '#FFE0A8', '#D9A066', 'box', '#C98B4E', 'up', '#2FBF71', 'Add new rolls to a shop'],
  sales: ['sales', '#E6F6FA', '#B3E3EE', '#0E7490', 'calc', '#0E7490', 'receipt', '#E30613', 'All past sales of your shop'],
  find: ['find', '#EAF6FF', '#BFE3FA', '#00A3C4', 'search', '#00A3C4', 'layers', '#1F4FD8', 'Which shop has which carpet'],
  items2: null
};
HERO.shops2 = HERO.shops;
function heroArtHTML(key) {
  const [ill, , blob, , i1, c1, i2, c2] = HERO[key] || HERO.settings;
  const star = (st) => `<svg class="h-star" style="${st}" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2z" fill="#fff"/></svg>`;
  return `<div class="h-art" aria-hidden="true">
    <span class="h-blob1" style="background:${blob}"></span><span class="h-blob2"></span>
    <svg class="h-dots" viewBox="0 0 400 120" preserveAspectRatio="none"><path d="M-10 110 C 90 40, 200 20, 410 70" fill="none" stroke="${c1}" stroke-width="5" stroke-linecap="round" stroke-dasharray="1 16" opacity=".45"/></svg>
    ${star('left:22%;top:30%;width:16px')}${star('left:12%;top:64%;width:13px;opacity:.7')}${star('right:26%;top:22%;width:12px')}
    <div class="h-ill">${ILL[ill]()}</div>
    <span class="h-float h-f1">${ic(i1, 28, c1, 2.2)}</span>
    <span class="h-float h-f2">${ic(i2, 22, c2, 2.4)}</span>
  </div>`;
}
function buildHero(h, key) {
  const row = h.firstElementChild;
  const back = row && row.querySelector('.back');
  let title = (row && row.querySelector('h1') || {}).textContent || '';
  const subEl = row && row.querySelector('.hero-sub');
  let sub = subEl ? subEl.textContent : (HERO[key] || [])[8] || '';
  const extras = [...h.children].slice(1);
  h.className = 'hero2';
  const hb = (HERO[key] || HERO.settings)[1];
  h.style.background = `radial-gradient(90% 80% at 50% 30%,#fff 0%,${hb} 55%,${hb} 100%)`;
  h.innerHTML = heroArtHTML(key) + `<div class="h-shade"></div>
    ${back ? `<button class="icon-btn h-back" data-act="${back.getAttribute('data-act')}"${back.getAttribute('data-id') ? ` data-id="${back.getAttribute('data-id')}"` : ''} aria-label="Close">${ic('close', 18, '#1F4FD8', 2.8)}</button>` : ''}
    <div class="h-text"><span class="h-bar"></span><h1>${esc(title)}</h1>${sub ? `<p>${esc(sub)}</p>` : ''}</div>`;
  if (extras.length) {
    const x = document.createElement('div'); x.className = 'hero-extra';
    extras.forEach((e) => x.appendChild(e)); h.after(x);
  }
}

/* ---------- HOME ---------- */
function homeHTML() {
  return `
  <div style="padding:12px 14px 0;display:flex;flex-direction:column;gap:12px">
    <div style="position:relative;height:240px;border-radius:22px;overflow:hidden;box-shadow:0 16px 36px rgba(11,11,12,.18)">
      <img src="hero.jpg" alt="" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:62% 60%;animation:heroZoom 1.4s ease both">
      <div style="position:absolute;inset:0;background:#1F4FD8;mix-blend-mode:multiply;opacity:.55"></div><div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(12,30,80,.15) 0%,rgba(12,30,80,.35) 50%,rgba(8,18,44,.92) 100%)"></div>
      <div style="position:absolute;left:16px;right:16px;bottom:16px;color:#fff;display:flex;justify-content:space-between;align-items:flex-end;gap:10px">
        <div style="min-width:0">
          <div style="display:inline-flex;align-items:center;gap:7px;background:rgba(15,30,61,.55);border-radius:999px;padding:6px 11px;font-size:12px;font-weight:600">
            <span style="width:8px;height:8px;border-radius:4px;background:var(--red);animation:pulse 1.4s infinite"></span>Live · Updated ${fmtTime(D.updatedAt)}
          </div>
          <h1 class="num" style="margin:8px 0 0;font-size:clamp(22px,7vw,26px);line-height:1.05;white-space:nowrap">${ONLY ? 'Turkey Tracker' : 'Stock Tracker'}</h1>
        </div>
        <button class="icon-btn" data-act="refresh" aria-label="Refresh" style="flex:none;width:40px;height:40px;border-radius:20px;background:#fff;color:#0B0B0C">${ic('refresh', 18, 'currentColor', 2.2, `style="transform:rotate(${S.spin}deg);transition:transform .7s ease"`)}</button>
      </div>
    </div>
  </div>

  <main style="padding:12px 14px 22px;display:flex;flex-direction:column;gap:12px">
    <section style="background:var(--section);border:1.5px solid var(--sectionBd);border-radius:24px;padding:4px 12px 14px;display:flex;flex-direction:column;gap:12px;box-shadow:0 8px 20px var(--shadow)">
    ${stockHead()}
    <div id="cards" style="display:flex;flex-direction:column;gap:12px"></div>
    </section>

    <h2 class="num" style="margin:10px 4px 0;font-size:18px">Quick Access</h2>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
      ${tile('today', 'Today Sale', 'Sales & stock in today', 'receipt', 'var(--mono)', '#fff', 'rgba(159,211,255,.16)', '#9FD3FF')}
      ${tile('sale', 'Add Sale', 'Sale or stock in', 'plus', 'var(--red)', '#fff', 'rgba(255,255,255,.18)', '#fff')}
      ${ONLY ? tile('find', 'Find Stock', 'Search a carpet', 'search', 'var(--blue)', '#0B0B0C', 'rgba(255,255,255,.55)', '#0B0B0C') : tile('viewShop', 'Shop-wise Stock', SHOPS.length + ' shops', 'store', 'var(--blue)', '#0B0B0C', 'rgba(255,255,255,.55)', '#0B0B0C')}
      ${tile('items', 'Items', D.items.length + ' carpet items', 'roll', 'var(--surface)', 'var(--ink)', 'var(--surface2)', 'currentColor', 'border:1.5px solid var(--pillBd);')}
    </div>
  </main>`;
}
function tile(act, title, sub, icon, bg, fg, iconBg, iconFg, extra = '') {
  return `<button data-act="${act}" data-scroll="1" style="${extra}border-radius:20px;background:${bg};color:${fg};padding:13px;text-align:left;display:flex;flex-direction:column;gap:10px;min-height:96px;${extra ? '' : 'border:0;'}">
    <span style="width:36px;height:36px;border-radius:11px;background:${iconBg};display:flex;align-items:center;justify-content:center">${ic(icon, 19, iconFg)}</span>
    <span><b style="display:block;font-size:14px">${title}</b><span style="display:block;font-size:12px;margin-top:3px;opacity:.85">${sub}</span></span></button>`;
}
const PIE = ['#E30613', '#0B0B0C', '#79BFFF', '#8E1400', '#4A9BE0', '#F2727A', '#55555A', '#9FD3FF', '#B80D0A', '#2C5E8C', '#C9E6FF', '#2B2B2E'];
function chartHTML() {
  const shop = S.chartShop;
  const vals = D.items.map((it, i) => ({ i, name: it.name, per: it.per, m: shop === 'all' ? SHOPS.reduce((a, s) => a + (D.stock[i][s.id] || 0), 0) : D.stock[i][shop] || 0 }))
    .filter((x) => x.m > 0).sort((a, b) => b.m - a.m);
  const total = r2(vals.reduce((a, x) => a + x.m, 0));
  const shown = $('#shown'); if (shown) shown.textContent = vals.length + ' items';
  const chips = `<div style="display:flex;gap:6px;overflow-x:auto;padding-bottom:2px">${[{ id: 'all', name: 'All shops', dot: '#E30613' }].concat(SHOPS).map((s) => {
        const on = S.chartShop === s.id;
        return `<button class="chip" data-act="chartShop" data-id="${s.id}" style="flex:none;border-color:${on ? 'var(--ink)' : 'var(--line)'};background:${on ? 'var(--ink)' : '#fff'};color:${on ? '#fff' : 'var(--ink)'};border-radius:999px;padding:9px 13px"><span style="width:9px;height:9px;border-radius:5px;background:${s.dot};flex:none;box-shadow:0 0 0 1.5px #fff"></span>${esc(s.name)}</button>`;
      }).join('')}</div>`;
  if (!total) return `<div class="card" style="display:flex;flex-direction:column;gap:16px">${chips}<div class="muted" style="text-align:center;padding:20px">No stock in ${esc(shopName(shop) || 'any shop')}.</div></div>`;
  const R = 82, C = 2 * Math.PI * R;
  let off = 0;
  const arcs = vals.map((x, k) => {
    const len = (x.m / total) * C, gap = vals.length > 1 ? 2 : 0;
    const a = `<circle cx="110" cy="110" r="${R}" fill="none" stroke="${PIE[k % PIE.length]}" stroke-width="30" data-da="${Math.max(0, len - gap).toFixed(2)} ${C.toFixed(2)}" stroke-dashoffset="${(-off).toFixed(2)}" style="stroke-dasharray:0 ${C.toFixed(2)};transition:stroke-dasharray .9s ease ${k * 70}ms"></circle>`;
    off += len; return a;
  }).join('');
  return `<div class="card fade" style="display:flex;flex-direction:column;gap:16px">
    <div class="row" style="justify-content:space-between"><b style="font-size:16px">${shop === 'all' ? 'All ' + SHOPS.length + ' shops' : esc(shopName(shop))}</b><span class="muted" style="font-size:12px">metres by carpet</span></div>
    ${chips}
    <div style="position:relative;width:220px;height:220px;margin:0 auto">
      <svg viewBox="0 0 220 220" width="220" height="220" role="img" aria-label="Stock share by carpet" style="transform:rotate(-90deg)">
        <circle cx="110" cy="110" r="${R}" fill="none" stroke="#F2E4E4" stroke-width="30"></circle>${arcs}</svg>
      <div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center">
        <span class="num" style="font-size:34px;font-weight:700;line-height:1" data-count="${Math.round(total)}">${Math.round(total)}</span>
        <span class="muted" style="font-size:13px;margin-top:4px">metres in stock</span>
      </div>
    </div>
    <div style="display:flex;flex-direction:column">${vals.map((x, k) => { const cs = colsOf(x.i), op = !!(S.chopen || {})[x.i], ids = shop === 'all' ? SHOPS.map((s) => s.id) : [shop];
      return `<div style="border-bottom:1px solid #E3ECF8">
      <button data-act="${cs.length ? 'chToggle' : 'openFind'}" data-id="${x.i}" style="width:100%;border:0;background:transparent;text-align:left;padding:11px 0;display:flex;align-items:center;gap:10px;color:var(--ink)">
        <span style="width:12px;height:12px;border-radius:4px;background:${PIE[k % PIE.length]};flex:none"></span>
        <span style="flex:1;min-width:0"><b style="display:block;font-size:14.5px">${esc(x.name)}</b><span class="muted" style="font-size:11.5px">${rolls(x.m, x.per)}${cs.length ? ' · ' + cs.length + ' colours' : ''}</span></span>
        <span style="text-align:right"><b class="num" style="display:block;font-size:15px">${r2(x.m)} mtr</b><span style="font-size:11.5px;font-weight:700;color:var(--red-text)">${Math.round((x.m / total) * 100)}%</span></span>
        ${cs.length ? ic('chev', 18, '#E30613', 2.4, `style="flex:none;transform:rotate(${op ? 180 : 0}deg);transition:transform .25s"`) : ''}
      </button>
      ${op ? `<div style="display:flex;flex-direction:column;gap:7px;padding:0 0 12px 22px">${cs.map((c) => { const m = cAmt(x.i, c, ids);
        return `<div><div class="row" style="gap:9px">${dot(c, 12)}<b style="flex:1;font-size:13.5px">${esc(c)}</b><span style="font-size:12.5px;font-weight:700">${rolls(m, x.per)}</span><span class="num" style="min-width:58px;text-align:right;font-size:14px;font-weight:700;color:${chex(c)}">${m} mtr</span></div>
          <div style="height:5px;border-radius:3px;background:#E6EEF9;overflow:hidden;margin:4px 0 0 21px"><div style="height:100%;width:${x.m ? Math.round((m / x.m) * 100) : 0}%;background:${chex(c)}"></div></div></div>`; }).join('')}</div>` : ''}
      </div>`; }).join('')}</div>
  </div>`;
}
/* ---------- Current Stock header (variants) ---------- */
function stockHead() {
  const v = S.headStyle;
  if (ONLY) S.view = 'all';
  const sub = ONLY ? esc(ONLY) + ' shop' : S.view === 'all' ? 'All ' + SHOPS.length + ' shops together' : S.view === 'chart' ? 'Stock share by carpet' : esc(shopName(S.shopSel)) + ' only';
  const views = [['viewAll', 'all', 'All Shops', 'grid'], ['viewShop', 'shop', 'Shop-wise', 'store'], ['viewChart', 'chart', 'Chart', 'pie']];
  const sorts = [['az', 'A–Z', 'az'], ['most', 'Most', 'bars'], ['low', 'Low first', 'alert']];
  const shopChips = (onBg, offBg, offBd) => S.view === 'shop' ? `<div id="shopRow" style="display:flex;gap:6px;overflow-x:auto;padding-bottom:2px;scrollbar-width:none">${SHOPS.map((s) => {
    const on = S.shopSel === s.id;
    return `<button class="chip" data-act="pickShopView" data-id="${s.id}" style="flex:none;border-radius:999px;padding:9px 13px;border-color:${on ? onBg : offBd};background:${on ? onBg : offBg};color:${on ? 'var(--chipOnText)' : 'var(--ink)'}"><span style="width:10px;height:10px;border-radius:5px;background:${s.dot};flex:none;box-shadow:0 0 0 1.5px #fff"></span>${s.name}</button>`;
  }).join('')}</div>` : '';
  const search = (bg, radius, extra = '') => `<label class="row" style="gap:8px;background:${bg};color:var(--ink);border-radius:${radius};padding:0 6px 0 14px;${extra}">
      ${ic('search', 18, '#E30613', 2.2)}<span class="sr">Search carpet</span>
      <input id="q" type="search" placeholder="Search carpet…" value="${esc(S.q)}" style="flex:1;min-width:0;border:0;outline:none;background:transparent;padding:10px 0;font-size:16px"></label>`;

  if (v === 'a') {
    const bgMode = S.headBg, pill = bgMode === 'red' ? '#FFF1F1' : 'var(--surface)', pillBd = bgMode === 'red' ? '#FFE1E2' : bgMode === 'blue' ? '#fff' : 'var(--pillBd)';
    const cardBg = bgMode === 'blue' ? 'background:#EAF5FF;box-shadow:none;border:1.5px solid #D6E7F7' : bgMode === 'none' ? 'background:transparent;box-shadow:none;padding:16px 4px 4px' : '';
    return `<div class="card" style="margin-top:4px;border-radius:22px;padding:14px;display:flex;flex-direction:column;gap:11px;box-shadow:0 10px 26px rgba(142,20,0,.10);${cardBg}">
      <div class="row" style="gap:12px">
        <span style="width:38px;height:38px;flex:none;border-radius:13px;background:var(--iconGrad);display:flex;align-items:center;justify-content:center;box-shadow:0 6px 14px var(--selShadow)">${ic('roll', 20, '#fff', 2)}</span>
        <div style="flex:1;min-width:0"><h2 class="num" style="margin:0;font-size:18px;white-space:nowrap">Current Stock</h2><div class="muted" style="font-size:12px">${sub}</div></div>
        <span id="shown" style="font-size:11px;font-weight:700;background:var(--tag);color:var(--tagText);border-radius:999px;padding:5px 9px"></span>
      </div>
      ${ONLY ? '' : `<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px">${views.map(([act, id, label, icon]) => {
        const on = S.view === id;
        return `<button data-act="${act}" style="border:0;border-radius:14px;padding:8px 4px;background:${on ? 'var(--sel)' : pill};color:${on ? '#fff' : 'var(--ink)'};display:flex;flex-direction:column;align-items:center;gap:4px;font-size:11.5px;font-weight:700;border:1px solid ${on ? 'transparent' : 'var(--pillBd)'};box-shadow:${on ? '0 5px 12px var(--selShadow)' : 'none'};transition:background .2s">${ic(icon, 17, 'currentColor', 2.1)}${label}</button>`;
      }).join('')}</div>`}
      ${shopChips('var(--chipOn)', bgMode === 'red' ? '#FFF6F6' : 'var(--surface)', pillBd)}
      ${S.view === 'chart' ? '' : search(bgMode === 'red' ? '#FFF6F6' : 'var(--surface)', '999px', 'border:1.5px solid ' + pillBd) + `
      <div class="row" style="gap:6px">${sorts.map(([id, label, icon]) => {
        const on = S.sort === id;
        return `<button data-act="sort" data-id="${id}" style="flex:1;border:0;border-radius:999px;padding:7px 6px;font-size:11.5px;font-weight:700;background:${on ? 'var(--chipOn)' : pill};color:${on ? 'var(--chipOnText)' : 'var(--ink)'};border:1px solid ${on ? 'transparent' : 'var(--pillBd)'};display:flex;align-items:center;justify-content:center;gap:5px">${ic(icon, 14, 'currentColor', 2.2)}${label}</button>`;
      }).join('')}</div>`}
    </div>`;
  }
  if (v === 'b') {
    const idx = views.findIndex((x) => x[1] === S.view);
    return `<div style="display:flex;flex-direction:column;gap:14px;padding:16px 4px 4px">
      <div class="row" style="justify-content:space-between;align-items:center">
        <h2 class="num" style="margin:0;font-size:24px">Current Stock <span id="shown" style="vertical-align:middle;font-family:Inter,sans-serif;font-size:12px;font-weight:700;background:var(--blue);color:var(--ink);border-radius:999px;padding:4px 10px;margin-left:4px"></span></h2>
      </div>
      <div class="muted" style="font-size:13px;margin-top:-10px">${sub}</div>
      <div style="position:relative;display:grid;grid-template-columns:1fr 1fr 1fr;background:#fff;border-radius:999px;padding:5px;box-shadow:0 6px 18px rgba(142,20,0,.10)">
        <span style="position:absolute;top:5px;bottom:5px;left:5px;width:calc((100% - 10px) / 3);border-radius:999px;background:linear-gradient(145deg,#FF4A52,#E30613);box-shadow:0 6px 14px rgba(227,6,19,.35);transform:translateX(${idx * 100}%);transition:transform .35s cubic-bezier(.3,1.4,.5,1)"></span>
        ${views.map(([act, id, label, icon]) => `<button data-act="${act}" style="position:relative;border:0;background:transparent;border-radius:999px;padding:11px 4px;display:flex;align-items:center;justify-content:center;gap:6px;font-size:13px;font-weight:700;color:${S.view === id ? '#fff' : 'var(--ink)'};transition:color .25s">${ic(icon, 16, 'currentColor', 2.1)}${label}</button>`).join('')}
      </div>
      ${shopChips('var(--red)', '#fff', '#fff')}
      ${S.view === 'chart' ? '' : search('#fff', '999px', 'box-shadow:0 6px 18px rgba(142,20,0,.08)') + `
      <div class="row" style="gap:8px;flex-wrap:wrap">${sorts.map(([id, label, icon]) => {
        const on = S.sort === id;
        return `<button data-act="sort" data-id="${id}" style="border:0;border-radius:999px;padding:8px 14px;font-size:12px;font-weight:700;background:${on ? 'var(--blue)' : 'rgba(255,255,255,.75)'};color:var(--ink);display:flex;align-items:center;gap:6px">${ic(icon, 14, 'currentColor', 2.2)}${label}${on ? ic('check', 14, 'currentColor', 2.4) : ''}</button>`;
      }).join('')}</div>`}
    </div>`;
  }
  if (v === 'c') {
    return `<div style="display:flex;flex-direction:column;gap:14px;padding:14px 4px 4px">
      <div class="row" style="justify-content:space-between;align-items:flex-end">
        <div><div style="font-size:11px;font-weight:700;letter-spacing:.16em;color:var(--red-text)">LIVE · ${SHOPS.length} SHOPS</div>
          <h2 class="num" style="margin:2px 0 0;font-size:26px">Current Stock</h2></div>
        <span id="shown" style="font-size:12px;font-weight:700;background:#fff;border-radius:12px;padding:7px 11px;box-shadow:0 4px 12px rgba(142,20,0,.08)"></span>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px">${views.map(([act, id, label, icon]) => {
        const on = S.view === id;
        return `<button data-act="${act}" style="position:relative;border:2px solid ${on ? 'var(--red)' : '#fff'};border-radius:20px;background:#fff;padding:14px 6px 12px;display:flex;flex-direction:column;align-items:center;gap:8px;font-size:12px;font-weight:700;color:${on ? 'var(--red-text)' : 'var(--ink)'};box-shadow:0 6px 16px rgba(142,20,0,${on ? '.16' : '.07'});transition:border-color .2s">
          <span style="width:40px;height:40px;border-radius:14px;background:${on ? 'var(--red)' : 'var(--tint)'};display:flex;align-items:center;justify-content:center">${ic(icon, 20, on ? '#fff' : '#0B0B0C', 2.1)}</span>${label}
          ${on ? '<span style="position:absolute;top:8px;right:8px;width:8px;height:8px;border-radius:4px;background:var(--red)"></span>' : ''}</button>`;
      }).join('')}</div>
      <div class="muted" style="font-size:13px;margin:-4px 2px 0">${sub}</div>
      ${shopChips('var(--ink)', '#fff', '#fff')}
      ${S.view === 'chart' ? '' : search('#fff', '16px', 'box-shadow:0 4px 12px rgba(142,20,0,.06)') + `
      <div class="row" style="gap:20px;padding:0 4px;border-bottom:1.5px solid rgba(142,20,0,.12)">${sorts.map(([id, label]) => {
        const on = S.sort === id;
        return `<button data-act="sort" data-id="${id}" style="border:0;background:transparent;padding:8px 0 10px;margin-bottom:-1.5px;font-size:13px;font-weight:700;color:${on ? 'var(--red-text)' : 'var(--muted)'};border-bottom:3px solid ${on ? 'var(--red)' : 'transparent'}">${label}</button>`;
      }).join('')}</div>`}
    </div>`;
  }
  return `
    <div style="display:flex;flex-direction:column;gap:12px;margin:0 -16px;padding:22px 20px 24px">
      <div class="row" style="justify-content:space-between;align-items:flex-end">
        <div><h2 class="num" style="margin:0;font-size:22px">Current Stock</h2>
          <div class="muted" style="font-size:13px;margin-top:2px">${S.view === 'all' ? 'All ' + SHOPS.length + ' shops together' : S.view === 'chart' ? 'Stock share by carpet' : esc(shopName(S.shopSel)) + ' only'}</div></div>
        <span id="shown" style="font-size:12px;font-weight:700;background:#fff;color:var(--ink);border-radius:999px;padding:5px 10px"></span>
      </div>
      <div class="seg2 lined" style="background:#fff;grid-template-columns:1fr 1fr 52px;gap:6px;padding:5px">
        <button data-act="viewAll" class="${S.view === 'all' ? 'on' : ''}" style="font-size:14px;gap:6px">${ic('grid', 16)}All Shops</button>
        <button data-act="viewShop" class="${S.view === 'shop' ? 'on' : ''}" style="font-size:14px;gap:6px">${ic('store', 16)}Shop-wise</button>
        <button data-act="viewChart" class="${S.view === 'chart' ? 'on' : ''}" aria-label="Chart" style="padding:11px 0">${ic('pie', 20, 'currentColor', 2.2)}</button>
      </div>
      ${S.view === 'shop' ? `<div style="display:grid;grid-template-columns:1fr 1fr;gap:6px">${SHOPS.map((s) =>
        `<button class="chip" data-act="pickShopView" data-id="${s.id}" style="border-color:${S.shopSel === s.id ? 'var(--ink)' : '#fff'};background:${S.shopSel === s.id ? 'var(--ink)' : '#fff'};color:${S.shopSel === s.id ? '#fff' : 'var(--ink)'}"><span style="width:10px;height:10px;border-radius:5px;background:${s.dot};flex:none;box-shadow:0 0 0 1.5px #fff"></span>${s.name}</button>`).join('')}</div>` : ''}
      ${S.view === 'chart' ? '' : `
      <label class="row" style="gap:8px;background:#fff;color:var(--ink);border:1.5px solid #fff;border-radius:14px;padding:0 12px">
        ${ic('search', 18, '#55555A')}<span class="sr">Search carpet</span>
        <input id="q" type="search" placeholder="Search carpet…" value="${esc(S.q)}" style="flex:1;min-width:0;border:0;outline:none;background:transparent;padding:12px 0;font-size:16px">
      </label>
      <div class="row" style="gap:6px">
        ${[['az', 'A–Z', 'az'], ['most', 'Most', 'bars'], ['low', 'Low first', 'alert']].map(([id, label, icon]) =>
          `<button data-act="sort" data-id="${id}" style="flex:1;border:1.5px solid ${S.sort === id ? 'var(--ink)' : '#fff'};border-radius:999px;padding:9px 6px;font-size:12px;font-weight:700;background:${S.sort === id ? 'var(--ink)' : '#fff'};color:${S.sort === id ? '#fff' : 'var(--ink)'};display:flex;align-items:center;justify-content:center;gap:5px">${ic(icon, 14, 'currentColor', 2.2)}${label}</button>`).join('')}
      </div>`}
    </div>
`;
}
function cardsHTML() {
  if (S.view === 'chart') return chartHTML();
  const q = S.q.trim().toUpperCase();
  let order = D.items.map((_, i) => i).filter((i) => D.items[i].name.includes(q));
  if (S.sort === 'az') order.sort((a, b) => D.items[a].name.localeCompare(D.items[b].name, 'en', { numeric: true }));
  if (S.sort === 'most') order.sort((a, b) => totalOf(b) - totalOf(a));
  if (S.sort === 'low') order.sort((a, b) => totalOf(a) / D.items[a].per - totalOf(b) / D.items[b].per);
  const shown = $('#shown'); if (shown) shown.textContent = order.length + ' shown';
  if (!order.length) return `<div class="card muted" style="text-align:center">No carpet matches "${esc(S.q)}".</div>`;
  return order.map((i, k) => {
    const it = D.items[i], total = totalOf(i), { r, x } = split(total, it.per), low = isLow(i);
    const rIds = S.view === 'shop' ? [S.shopSel] : SHOPS.map((s) => s.id);
    const rollsHTML = colsOf(i).length ? rollRow(colsOf(i).map((c) => [chex(c), cAmt(i, c, rIds)]), it.per) : rollRow([['#3B82F6', total]], it.per);
    const allT = SHOPS.reduce((a, s) => a + (D.stock[i][s.id] || 0), 0) || 1;
    const open = !!S.open[i];
    return `<div class="card fade" style="display:flex;flex-direction:column;gap:10px;animation-delay:${Math.min(k, 8) * 60}ms">
      <div class="row" style="justify-content:space-between;gap:10px">
        <div class="row" style="gap:12px">
          <div class="num" style="width:38px;height:38px;border-radius:12px;background:${low ? 'var(--red)' : 'var(--m' + ((i % 5) + 1) + ',var(--mono))'};color:#fff;display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:700">${esc(mono(it.name))}</div>
          <div><div style="font-size:15.5px;font-weight:700">${esc(it.name)}</div>
            <div class="row muted" style="gap:5px;font-size:12px;margin-top:2px">${ic('ruler', 13)}${it.per} mtr per roll</div></div>
        </div>
        ${low ? `<span class="row" style="gap:5px;font-size:11px;font-weight:700;color:#fff;background:var(--red);border-radius:999px;padding:4px 9px">${ic('alert', 12, 'currentColor', 2.4)}Low</span>`
              : `<span class="row" style="gap:5px;font-size:11px;font-weight:700;background:var(--ok);color:var(--okText);border-radius:999px;padding:4px 9px">${ic('check', 12, 'currentColor', 2.4)}In stock</span>`}
      </div>
      <div class="row" style="justify-content:space-between;align-items:flex-end">
        <div class="num" style="line-height:1"><span data-count="${total}" style="font-size:36px;font-weight:700">${total}</span><span class="muted" style="font-size:15px;font-weight:600"> mtr</span></div>
        <div style="display:flex;flex-direction:column;align-items:flex-end;gap:5px">
          <div class="row num" style="gap:5px;font-size:15.5px;font-weight:700">${ic('roll', 15)}${total <= 0 ? 'Out of stock' : r + (r === 1 ? ' roll' : ' rolls')}</div>
          ${x > 0 ? `<div class="row" style="gap:5px;font-size:12px;font-weight:700;color:var(--ink)">${ic('scissors', 14)}+ ${x} mtr cut roll</div>` : ''}
        </div>
      </div>
      ${rollsHTML}
      ${colsOf(i).length ? (() => { const cs = colsOf(i), ids = S.view === 'shop' ? [S.shopSel] : SHOPS.map((s) => s.id), co = !!S.copen[i], mx = Math.max(1, ...cs.map((c) => cAmt(i, c, ids)));
        return `<button data-act="ctoggle" data-id="${i}" aria-expanded="${co}" style="border:0;border-top:1px solid var(--pillBd);background:transparent;color:var(--ink);padding:10px 0 0;display:flex;align-items:center;gap:8px;font-size:12.5px;font-weight:700">
          <span style="display:flex">${cs.slice(0, 6).map((c, k) => `<span style="width:14px;height:14px;border-radius:7px;background:${chex(c)};border:2px solid #fff;margin-left:${k ? -4 : 0}px"></span>`).join('')}</span>
          <span style="flex:1;text-align:left">${co ? 'Hide colours' : cs.length + (cs.length === 1 ? ' colour' : ' colours') + ' · see stock'}</span>
          ${ic('chev', 18, '#E30613', 2.4, `style="transform:rotate(${co ? 180 : 0}deg);transition:transform .3s"`)}</button>
        ${co ? `<div style="display:flex;flex-direction:column;gap:8px">${cs.map((c) => { const m = cAmt(i, c, ids), rr = Math.floor(m / it.per + 1e-9), xx = r2(m - rr * it.per), lowc = m < it.per;
          let pl = ''; for (let k = 0; k < Math.min(rr, 15); k++) pl += matRoll(chex(c), 1, .72);
          if (xx > 0 && rr < 15) pl += matRoll(chex(c), xx / it.per, .72);
          if (rr > 15 || (rr === 15 && xx > 0)) pl += `<b style="font-size:16px;line-height:1;color:${chex(c)};align-self:center;margin-left:2px">+</b>`;
          return `<div style="border-radius:16px;padding:11px 12px;background:#fff;display:flex;flex-direction:column;gap:8px;box-shadow:0 2px 6px rgba(31,79,216,.06)">
            <div class="row" style="gap:10px"><span style="width:26px;height:26px;flex:none;border-radius:9px;background:${chex(c)};box-shadow:inset 0 -3px 0 rgba(0,0,0,.18)"></span><b style="flex:1;font-size:15px">${esc(c)}</b>
              <span class="num" style="font-size:16px;font-weight:400;color:var(--ink)">${m <= 0 ? 'Out of stock' : rr ? rr + (rr === 1 ? ' roll' : ' rolls') + (xx ? ` <span style="font-size:11.5px;font-weight:400">+ ${xx} mtr</span>` : '') : `<span style="font-size:11.5px">${xx} mtr</span>`}</span></div>
            <div class="row" style="gap:4px;padding-left:36px;justify-content:space-between;align-items:center"><span class="row" style="gap:2px;flex-wrap:nowrap;align-items:flex-end">${pl}</span><span class="num" style="font-size:18px;font-weight:700;white-space:nowrap;color:${chex(c)}">${m}<span style="font-size:12px;font-weight:600"> mtr</span></span></div></div>`; }).join('')}</div>` : ''}`; })() : ''}

    </div>`;
  }).join('');
}

/* ---------- FIND (search page) ---------- */
function findHTML() {
  const idx = S.fShop === 'all' ? -1 : SHOPS.findIndex((s) => s.id === S.fShop);
  const tot = (i) => (idx < 0 ? SHOPS.reduce((a, s) => a + (D.stock[i][s.id] || 0), 0) : D.stock[i][S.fShop] || 0);
  const it = D.items[S.fItem] || D.items[0], i = S.fItem, fcs = colsOf(i), fc = fcs.includes(S.fCol) ? S.fCol : '';
  const sv = (sid) => (fc ? cAmt(i, fc, [sid]) : D.stock[i][sid] || 0);
  const m = fc ? (idx < 0 ? cAmt(i, fc) : cAmt(i, fc, [S.fShop])) : tot(i), { r, x } = split(m, it.per);
  const max = Math.max(1, ...SHOPS.map((s) => sv(s.id)));
  const q = S.fq.trim().toUpperCase();
  const shopsBtn = [{ id: 'all', short: 'ALL', name: 'All' }].concat(SHOPS.map((s) => ({ id: s.id, short: shortOf(s), name: s.name.split(' ')[0] })));
  return `
  <header class="dark">
    <div class="row" style="gap:12px">
      <button class="icon-btn back" data-act="home" aria-label="Back">${ic('back', 20, 'currentColor', 2.2)}</button>
      <div style="flex:1"><div class="eyebrow">TURKEY CARPET</div><h1 class="h1">Find Stock</h1><div class="hero-sub">Which shop has which carpet</div></div>
    </div>
  </header>
  <div style="padding:14px 16px 28px;display:flex;flex-direction:column;gap:16px">
    <div class="row" style="gap:10px">
      <label class="row" style="flex:1;gap:8px;background:#fff;border-radius:22px;padding:0 14px;box-shadow:0 4px 12px rgba(142,20,0,.08)">
        ${ic('search', 18, '#55555A')}<span class="sr">Search carpet</span>
        <input id="fq" type="search" placeholder="Search carpet…" value="${esc(S.fq)}" style="flex:1;min-width:0;border:0;outline:none;background:transparent;padding:12px 0;font-size:16px">
      </label>
    </div>
    <div class="card" style="display:flex;flex-direction:column;gap:14px;padding:16px">
      <div style="${ONLY ? 'display:none' : ''}">
        <div class="row" style="gap:6px;font-size:12px;font-weight:700;color:var(--muted);letter-spacing:.08em;margin-bottom:8px">${ic('store', 14, 'currentColor', 2.2)}SHOP</div>
        <div style="display:flex;gap:6px;overflow-x:auto;padding-bottom:2px;scrollbar-width:none">${[{ id: 'all', name: 'All shops', dot: 'linear-gradient(135deg,#E30613,#1F4FD8)' }].concat(SHOPS).map((s) => { const on = S.fShop === s.id;
          return `<button class="chip" data-act="fShop" data-id="${s.id}" style="flex:none;border-radius:999px;padding:9px 13px;border-color:${on ? 'var(--chipOn)' : 'var(--pillBd)'};background:${on ? 'var(--chipOn)' : 'var(--surface)'};color:${on ? 'var(--chipOnText)' : 'var(--ink)'}"><span style="width:10px;height:10px;border-radius:5px;background:${s.dot};flex:none;box-shadow:0 0 0 1.5px #fff"></span>${esc(s.name)}</button>`; }).join('')}</div>
      </div>
      <div class="g2" style="${ONLY ? '' : 'border-top:1px solid #EEF3F8;padding-top:12px'}">
        <div><div class="flbl">CARPET</div><button class="fsel fs2" data-act="sheet" data-id="fcarpet"><div style="flex:1;min-width:0;text-align:left"><b style="display:block;font-size:16px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(it.name)}</b><span class="muted" style="font-size:11px">${it.per} mtr/roll</span></div>${ic('chev', 20, '#1F4FD8', 2.4)}</button></div>
        <div><div class="flbl">COLOUR</div>${fcs.length ? `<button class="fsel fs2" data-act="sheet" data-id="fcolour">${fc ? dot(fc, 22) : `<span style="display:flex">${fcs.slice(0, 3).map((c, k) => `<span style="width:14px;height:14px;border-radius:7px;background:${chex(c)};border:2px solid #fff;margin-left:${k ? -5 : 0}px"></span>`).join('')}</span>`}<div style="flex:1;min-width:0;text-align:left"><b style="display:block;font-size:16px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${fc ? esc(fc) : 'All'}</b><span class="muted" style="font-size:11px">${fc ? '' : fcs.length + ' colours'}</span></div>${ic('chev', 20, '#1F4FD8', 2.4)}</button>` : `<div class="fsel fs2 muted" style="font-size:13px">No colours</div>`}</div>
      </div>
    </div>
    <div class="card fade" style="border-radius:26px;padding:20px;display:flex;flex-direction:column;gap:16px;box-shadow:0 12px 30px rgba(142,20,0,.12)">
      <div class="row" style="justify-content:space-between">
        <div><div style="font-size:11px;font-weight:700;letter-spacing:.16em;color:var(--red-text)">${idx < 0 ? (SHOPS.length === 1 ? esc(SHOPS[0].name) : 'ALL ' + SHOPS.length + ' SHOPS') : esc(SHOPS[idx].name)}</div>
          <div class="row" style="gap:8px;font-size:22px;font-weight:700;margin-top:2px">${esc(it.name)}${fc ? `<span class="row" style="gap:6px;font-size:15px;color:var(--muted)">· ${dot(fc, 14)}${esc(fc)}</span>` : ''}</div></div>
        <span style="font-size:12px;font-weight:700;background:var(--tint);border-radius:999px;padding:6px 10px">${it.per} mtr / roll</span>
      </div>
      <div class="row" style="justify-content:space-between;align-items:flex-end">
        <div class="num" style="line-height:1"><span data-count="${m}" style="font-size:64px;font-weight:700">${m}</span><span class="muted" style="font-size:22px"> mtr</span></div>
        <div style="text-align:right"><div class="num" style="font-size:22px;font-weight:700">${m <= 0 ? 'Out of stock' : r + (r === 1 ? ' roll' : ' rolls')}</div>
          <div style="font-size:12px;font-weight:700;color:var(--red-text)">${x ? '+ ' + x + ' mtr cut roll' : m > 0 ? 'All full rolls' : ''}</div></div>
      </div>
      <div style="display:flex;flex-direction:column;gap:10px;border-top:1px solid #F1E6E6;padding-top:14px">${SHOPS.map((s, k) => {
        const v = sv(s.id), on = k === idx;
        return `<div style="display:grid;grid-template-columns:100px 1fr 64px;align-items:center;gap:10px">
          <span style="font-size:12px;font-weight:700;color:${on ? 'var(--red-text)' : 'var(--ink)'}">${s.name}</span>
          <span style="height:10px;border-radius:5px;background:#F2E4E4;overflow:hidden"><span class="seg" data-w="${Math.round((v / max) * 100)}%" style="display:block;background:${on ? 'var(--red)' : idx < 0 ? 'var(--blue2)' : '#D6E7F7'}"></span></span>
          <span class="num" style="font-size:14px;font-weight:700;text-align:right">${v} mtr</span></div>`;
      }).join('')}</div>
    </div>
  </div>${sheetHTML()}`;
}

/* ---------- SALE ---------- */
function pageHead(kind) {
  const out = kind === 'out', today = D.entries.filter((e) => isToday(e.ts) && e.shop === S.shop && e.type === (out ? 'out' : 'in')).reduce((a, e) => a + e.m, 0);
  return `<header class="dark"><div class="row" style="gap:12px"><div style="flex:1"><h1 class="h1">${out ? 'Add Sale' : 'Stock In'}</h1><div class="hero-sub">${esc(shopName(S.shop))} · Today ${today ? (out ? '−' : '+') : ''}${r2(today)} mtr</div></div></div></header>`;
}
function saleHTML() {
  const out = S.mode === 'out', has = S.item >= 0 && !!D.items[S.item], it = has ? D.items[S.item] : null, cs = has ? colsOf(S.item) : [];
  if (!cs.includes(S.colour)) S.colour = '';
  const cm = has && S.colour ? cAmt(S.item, S.colour, [S.shop]) : 0;
  return `${pageHead(out ? 'out' : 'in')}
  <main style="padding:14px 14px 28px;display:flex;flex-direction:column;gap:10px">
    ${S.lines.length ? `<div class="lines"><div class="row" style="justify-content:space-between;margin-bottom:4px"><b style="font-size:14px">${out ? 'Items in this sale' : 'Items arriving'}</b><span class="muted" style="font-size:12px">${S.lines.length} added · ${r2(S.lines.reduce((a, l) => a + l.m, 0))} mtr</span></div>
      ${S.lines.map((l, k) => { const li = D.items[l.item]; return `<div class="lrow"><span class="lnum">${k + 1}</span>${l.colour ? dot(l.colour, 14) : ''}<div style="flex:1;min-width:0"><b style="font-size:14px">${esc(li.name)}${l.colour ? ' · ' + esc(l.colour) : ''}</b><div class="muted" style="font-size:11.5px">${rolls(l.m, li.per)}</div></div><b class="num" style="font-size:15px">${l.m} mtr</b><button class="icon-btn" data-act="lineDel" data-id="${k}" aria-label="Remove" style="width:32px;height:32px;background:transparent;color:var(--muted)">${ic('close', 16, 'currentColor', 2.4)}</button></div>`; }).join('')}</div>` : ''}
    ${S.lines.length ? `<div class="flbl">ITEM ${S.lines.length + 1}</div>` : ''}
    <div class="g3">
      <div><div class="flbl">CARPET</div><button class="fsel fs2${has ? '' : ' empty'}" data-act="sheet" data-id="carpet"><div style="flex:1;min-width:0;text-align:left">${has ? `<b style="display:block;font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(it.name)}</b><span class="muted" style="font-size:10.5px">${it.per} mtr/roll</span>` : `<b style="font-size:13.5px;color:#1F4FD8">Select</b>`}</div>${ic('chev', 16, '#1F4FD8', 2.4)}</button></div>
      <div><div class="flbl">COLOUR</div>${!has ? `<div class="fsel fs2 muted" style="font-size:13px;opacity:.6">Select</div>` : cs.length ? `<button class="fsel fs2${S.colour ? '' : ' empty'}" data-act="sheet" data-id="colour">${S.colour ? dot(S.colour, 16) + `<div style="flex:1;min-width:0;text-align:left"><b style="display:block;font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(S.colour)}</b><span class="muted" style="font-size:10.5px">${cm} mtr</span></div>` : `<b style="flex:1;text-align:left;font-size:13.5px;color:#1F4FD8">Select</b>`}${ic('chev', 16, '#1F4FD8', 2.4)}</button>` : `<div class="fsel fs2 muted" style="font-size:12px">No colours</div>`}</div>
      <div><label for="meters" class="flbl">METRE</label><div id="mbox" class="mbox"><input id="meters" type="number" inputmode="decimal" min="0" step="0.5" placeholder="0" value="${esc(S.meters)}" autocomplete="off"><span>mtr</span></div></div>
    </div>
    <button class="addline" data-act="lineAdd" style="height:52px;width:100%;font-size:14.5px">${ic('plus', 20, 'currentColor', 2.6)}<span>Add another item</span></button>
    <div id="calc"></div>
    <button id="saveBtn" class="btn" data-act="save" style="background:${out ? 'var(--red)' : '#1F4FD8'};color:#fff;padding:18px;font-size:18px;transition:opacity .25s">${ic('check', 22, 'currentColor', 2.8)}${out ? 'Save Sale' : 'Save Stock In'}</button>
  </main>${sheetHTML()}`;
}
function sheetHTML() {
  if (!S.sheet) return '';
  if (S.sheet === 'fcarpet' || S.sheet === 'fcolour') {
    const fC = S.sheet === 'fcarpet', fi = S.fItem, tt = (k, c) => (c ? cAmt(k, c) : SHOPS.reduce((a, s) => a + (D.stock[k][s.id] || 0), 0));
    const rows = fC ? D.items.map((x, k) => { const m = r2(tt(k)), on = k === fi;
        return `<button data-act="pickFind" data-id="${k}" class="srow${on ? ' on' : ''}"><span class="num fmono">${esc(mono(x.name))}</span><b style="flex:1;font-size:16px;text-align:left">${esc(x.name)}</b><span style="text-align:right"><b style="display:block;font-size:13px">${rolls(m, x.per)}</b><span class="muted" style="font-size:11.5px">${m} mtr</span></span></button>`; })
      : [`<button data-act="pickFind" data-id="" class="srow${!S.fCol ? ' on' : ''}"><span style="display:flex;width:30px">${colsOf(fi).slice(0, 3).map((c, k) => `<span style="width:16px;height:16px;border-radius:8px;background:${chex(c)};border:2px solid #fff;margin-left:${k ? -7 : 0}px"></span>`).join('')}</span><b style="flex:1;font-size:16px;text-align:left">All colours</b><span class="muted" style="font-size:12.5px">${r2(tt(fi))} mtr</span></button>`]
        .concat(colsOf(fi).map((c) => { const m = r2(tt(fi, c)), per = D.items[fi].per, on = c === S.fCol;
        return `<button data-act="pickFind" data-id="${esc(c)}" class="srow${on ? ' on' : ''}">${dot(c, 30)}<b style="flex:1;font-size:16px;text-align:left">${esc(c)}</b><span style="text-align:right"><b style="display:block;font-size:13px">${rolls(m, per)}</b><span class="num" style="font-size:12.5px;font-weight:700;color:${chex(c)}">${m} mtr</span></span></button>`; }));
    return `<div class="menu-bg" data-act="sheetClose"></div><div class="sheet"><div class="sgrab"></div>
    <div class="row" style="justify-content:space-between;margin-bottom:6px"><b style="font-size:17px">${fC ? 'Choose carpet' : 'Choose colour · ' + esc(D.items[fi].name)}</b><button class="icon-btn" data-act="sheetClose" aria-label="Close" style="width:36px;height:36px;background:var(--surface2)">${ic('close', 18, 'currentColor', 2.4)}</button></div>
    <div class="slist">${rows.join('')}</div></div>`;
  }
  const isC = S.sheet === 'carpet';
  const rows = isC ? D.items.map((x, i) => { const m = S.shop ? D.stock[i][S.shop] || 0 : 0, on = i === S.item;
      return `<button data-act="pickSheet" data-id="${i}" class="srow${on ? ' on' : ''}"><span class="num fmono">${esc(mono(x.name))}</span><b style="flex:1;font-size:16px;text-align:left">${esc(x.name)}</b><span style="text-align:right"><b style="display:block;font-size:13px">${rolls(m, x.per)}</b><span class="muted" style="font-size:11.5px">${m} mtr</span></span></button>`; })
    : colsOf(S.item).map((c) => { const m = cAmt(S.item, c, [S.shop]), per = D.items[S.item].per, on = c === S.colour;
      return `<button data-act="pickSheet" data-id="${esc(c)}" class="srow${on ? ' on' : ''}">${dot(c, 30)}<b style="flex:1;font-size:16px;text-align:left">${esc(c)}</b><span style="text-align:right"><b style="display:block;font-size:13px">${rolls(m, per)}</b><span class="num" style="font-size:12.5px;font-weight:700;color:${chex(c)}">${m} mtr</span></span></button>`; });
  return `<div class="menu-bg" data-act="sheetClose"></div><div class="sheet"><div class="sgrab"></div>
    <div class="row" style="justify-content:space-between;margin-bottom:6px"><b style="font-size:17px">${isC ? 'Choose carpet' : 'Choose colour · ' + esc(D.items[S.item].name)}</b><button class="icon-btn" data-act="sheetClose" aria-label="Close" style="width:36px;height:36px;background:var(--surface2)">${ic('close', 18, 'currentColor', 2.4)}</button></div>
    <div class="slist">${rows.join('')}</div></div>`;
}
function calcState() {
  const it = D.items[S.item], out = S.mode === 'out';
  const n = Math.max(0, parseFloat(S.meters) || 0);
  if (!it) return { it: null, out, n, now: 0, after: 0, col: '', over: false, ready: false };
  const cs = colsOf(S.item), col = cs.includes(S.colour) ? S.colour : '';
  if (cs.length && !col) return { it, out, n, now: 0, after: 0, col: '', over: false, ready: false };
  const pend = r2(S.lines.filter((l) => l.item === S.item && (l.colour || '') === col).reduce((a, l) => a + l.m, 0));
  const now = r2((S.shop ? (col ? cAmt(S.item, col, [S.shop]) : D.stock[S.item][S.shop] || 0) : 0) + (out ? -pend : pend));
  const after = out ? r2(now - n) : r2(now + n);
  return { it, out, n, now, after, col, over: out && n > now, ready: true };
}
function updateCalc() {
  const c = calcState(), el = $('#calc'); if (!el) return;
  el.innerHTML = !c.ready ? (c.n > 0 ? `<div class="cline bad">${ic('alert', 16, 'currentColor', 2.4)}Select carpet and colour</div>` : '') : c.over ? `<div class="cline bad">${ic('alert', 16, 'currentColor', 2.4)}More than the stock (${c.now} mtr)</div>`
    : c.n > 0 ? `<div class="cline ok"><b>= ${rolls(c.n, c.it.per)}</b><span>${c.out ? r2(c.after) + ' mtr left' : 'new total ' + r2(c.after) + ' mtr'}</span></div>`
    : '';
  const cnt = S.lines.length + (c.n > 0 && c.ready ? 1 : 0), ok = S.shop && cnt > 0 && !c.over && !(c.n > 0 && !c.ready);
  $('#saveBtn').style.opacity = ok ? 1 : 0.45;
  $('#saveBtn').innerHTML = ic('check', 22, 'currentColor', 2.8) + (c.out ? 'Save Sale' : 'Save Stock In') + (cnt > 1 ? ' · ' + cnt + ' items' : '');
  $('#mbox').classList.toggle('bad', c.over);
}

/* ---------- TODAY ---------- */
function todayHTML() {
  const all = D.entries.filter((e) => isToday(e.ts) && (!S.shop || e.shop === S.shop)).sort((a, b) => b.ts - a.ts);
  const tab = S.tTab === 'in' ? 'in' : 'out', list = all.filter((e) => e.type === tab);
  const sumOf = (t) => r2(all.filter((e) => e.type === t).reduce((a, e) => a + e.m, 0)), cntOf = (t) => all.filter((e) => e.type === t).length;
  const groups = []; list.forEach((e) => { let g = groups.find((x) => x.item === e.item); if (!g) groups.push(g = { item: e.item, es: [] }); g.es.push(e); });
  groups.forEach((g) => { g.m = r2(g.es.reduce((a, e) => a + e.m, 0)); }); groups.sort((a, b) => b.m - a.m);
  const tot = sumOf(tab), out = tab === 'out', segC = out ? ['#FF6B74', '#FFB3B8', '#C8102E', '#FF8A3D', '#FFD1D4'] : ['#79BFFF', '#BFE0FF', '#2F7BFF', '#9FD3FF', '#5B8CFF'];
  const d = new Date().toLocaleDateString([], { weekday: 'long', day: 'numeric', month: 'short' });
  const tcard = (t) => { const on = tab === t, o = t === 'out';
    return `<button data-act="tTab" data-id="${t}" class="ttab ${on ? 'on ' + (o ? 'r' : 'b') : ''}">
      <span class="row" style="gap:6px;font-size:12px;font-weight:700;letter-spacing:.06em">${ic(o ? 'down' : 'up', 14, 'currentColor', 2.8)}${o ? 'SALES' : 'STOCK IN'}</span>
      <span class="num" style="font-size:28px;font-weight:700;line-height:1.1">${sumOf(t) ? (o ? '−' : '+') : ''}${sumOf(t)}<small style="font-size:13px"> mtr</small></span>
      <span style="font-size:11.5px;opacity:.85">${cntOf(t)} ${cntOf(t) === 1 ? 'entry' : 'entries'}</span></button>`; };
  return `<header class="dark"><div class="row" style="gap:12px"><div style="flex:1"><h1 class="h1">Today</h1><div class="hero-sub">${esc(shopName(S.shop))} · ${d}</div></div></div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">${tcard('out')}${tcard('in')}</div>
  </header>
  <main style="padding:14px;display:flex;flex-direction:column;gap:12px">
    <div class="row" style="justify-content:space-between;margin:2px 4px 0"><b style="font-size:16px;color:var(--ink)">${out ? 'Sales' : 'Stock In'} · by carpet</b><span class="muted" style="font-size:12.5px">${groups.length} ${groups.length === 1 ? 'carpet' : 'carpets'} · ${tot} mtr</span></div>
    ${tot ? `<div style="display:flex;height:10px;border-radius:5px;overflow:hidden;gap:2px">${groups.map((g, k) => `<div style="flex:${g.m};background:${segC[k % segC.length]}"></div>`).join('')}</div>` : ''}
    ${groups.length ? groups.map((g) => {
      const it = D.items[g.item] || { name: '?', per: 25 };
      return `<div class="tgrp ${out ? 'tr' : 'tb'}">
        <div class="row" style="justify-content:space-between;gap:10px"><div class="row" style="gap:10px"><span class="num fmono" style="background:var(--m${(g.item % 5) + 1},#2F7BFF)">${esc(mono(it.name))}</span><div><b style="font-size:15.5px">${esc(it.name)}</b><div class="muted" style="font-size:12px">${g.es.length} ${g.es.length === 1 ? 'entry' : 'entries'} · ${rolls(g.m, it.per)}</div></div></div>
          <div class="num" style="font-size:19px;font-weight:700;color:var(--ink)">${out ? '−' : '+'}${g.m}<small style="font-size:12px"> mtr</small></div></div>
        ${(() => { const ok = tab + g.item, op = !!(S.tOpen || {})[ok], cl = [...new Set(g.es.map((e) => e.colour).filter(Boolean))];
          return `<button data-act="tOpen" data-id="${ok}" aria-expanded="${op}" style="width:100%;margin-top:10px;border:0;border-top:1px solid rgba(15,30,61,.08);background:transparent;color:var(--ink);padding:9px 0 0;display:flex;align-items:center;gap:8px;font-size:12.5px;font-weight:700">
            ${cl.length ? `<span style="display:flex">${cl.slice(0, 6).map((c, k) => `<span style="width:14px;height:14px;border-radius:7px;background:${chex(c)};border:2px solid #fff;margin-left:${k ? -4 : 0}px"></span>`).join('')}</span>` : ''}
            <span style="flex:1;text-align:left">${op ? 'Hide' : cl.length ? cl.length + (cl.length === 1 ? ' colour' : ' colours') : 'See entries'}</span>${ic('chev', 18, '#E30613', 2.4, `style="transform:rotate(${op ? 180 : 0}deg);transition:transform .3s"`)}</button>
        ${op ? `<div style="display:flex;flex-direction:column;gap:6px;margin-top:8px">${g.es.map((e) => { const arm = S.armDel === e.id;
          return `<div class="row" style="gap:10px;background:#fff;border-radius:12px;padding:8px 8px 8px 11px">${e.colour ? dot(e.colour, 12) : ''}<b style="font-size:13.5px;flex:1">${esc(e.colour || 'No colour')}</b><span class="muted" style="font-size:11.5px">${fmtTime(e.ts)}</span><b class="num" style="font-size:14px;color:var(--ink);min-width:64px;text-align:right">${out ? '−' : '+'}${e.m} mtr</b>
            <button class="icon-btn" data-act="del" data-id="${e.id}" aria-label="${arm ? 'Tap again to delete' : 'Delete'}" style="width:32px;height:32px;background:${arm ? 'var(--red)' : 'transparent'};color:${arm ? '#fff' : 'var(--muted)'}">${ic('trash', 15)}</button></div>`; }).join('')}</div>` : ''}`; })()}
      </div>`; }).join('') : `<div class="card muted" style="text-align:center;padding:26px;font-size:14px">${out ? 'No sales yet today.' : 'No stock in yet today.'}</div>`}
    <button class="btn" data-act="${out ? 'sale' : 'stockin'}" style="background:${out ? 'var(--red)' : '#1F4FD8'};color:#fff">${ic('plus', 18, 'currentColor', 2.6)}${out ? 'Add sale' : 'Add stock in'}</button>
    <div class="row muted" style="gap:8px;font-size:12.5px;padding:0 4px">${ic('lock', 14)}Only ${esc(shopName(S.shop))} sees this. Tap the bin twice to delete; stock is put back.</div>
  </main>`;
}

/* ---------- LOGIN ---------- */
function logoutBtn() {
  return `<button data-act="logout" style="height:40px;border:1px solid rgba(255,255,255,.3);border-radius:20px;background:transparent;color:#fff;padding:0 14px;display:flex;align-items:center;gap:6px;font-size:13px;font-weight:600"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M15 4h4v16h-4M10 8l-4 4 4 4M6 12h10"/></svg>Log out</button>`;
}
function loginHTML() {
  const field = 'display:flex;align-items:center;gap:10px;border:1.5px solid var(--line);border-radius:14px;padding:0 4px 0 14px;background:var(--bg)';
  const inp = 'flex:1;min-width:0;border:0;outline:none;padding:14px 0;font-size:16px;background:transparent';
  return `
  <header class="dark">
    <div class="row" style="gap:12px">
      <button class="icon-btn back" data-act="home" aria-label="Back">${ic('back', 20, 'currentColor', 2.2)}</button>
      <div style="flex:1"><div class="eyebrow">TURKEY CARPET</div><h1 class="h1">Shop Login</h1><div class="hero-sub">Each shop adds and sees only its own sales</div></div>
    </div>
  </header>
  <main style="padding:14px 16px 28px">
    <form id="loginForm" class="card" style="display:flex;flex-direction:column;gap:14px;box-shadow:0 10px 30px rgba(11,11,12,.10)">
      <label style="display:flex;flex-direction:column;gap:6px;font-size:13px;font-weight:700">Username
        <span style="${field}">${ic('home', 18, '#55555A')}<input id="lu" autocomplete="username" autocapitalize="none" placeholder="e.g. turkey" value="${esc(S.lu)}" style="${inp}"></span></label>
      <label style="display:flex;flex-direction:column;gap:6px;font-size:13px;font-weight:700">Password
        <span style="${field}">${ic('lock', 18, '#55555A')}<input id="lp" type="${S.showPw ? 'text' : 'password'}" autocomplete="current-password" value="${esc(S.lp)}" style="${inp}">
        <button type="button" class="icon-btn" data-act="togglePw" aria-label="${S.showPw ? 'Hide password' : 'Show password'}" style="background:transparent;color:var(--muted)"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>${S.showPw ? '<path d="M3 3l18 18"/>' : ''}</svg></button></span></label>
      ${S.err ? `<div class="row" style="gap:6px;font-size:13px;font-weight:700;color:var(--red-text)">${ic('alert', 16, 'currentColor', 2.4)}${esc(S.err)}</div>` : ''}
      <button type="submit" class="btn" style="background:var(--red);color:#fff">Log in</button>
    </form>
    <div class="muted" style="margin-top:14px;text-align:center;font-size:13px">Ask the owner for your shop's username and password.</div>
  </main>`;
}

/* ---------- SETTINGS ---------- */
const SET_MENU = [
  ['lang', 'Language', 'English', 'globe'],
  ['login', 'Shop login', '', 'user'],
  ['items', 'Add items', '', 'roll'],
  ...(ONLY ? [] : [['shops', 'Add shops', '', 'store']]),
  ['stock', 'Add stock', 'Add rolls to a shop', 'box'],
  ['sales', 'Sales', 'All past sales of your shop', 'receipt']
];
const pencil = (act, id) => `<button type="button" data-act="${act}" data-id="${id}" aria-label="Edit" style="flex:none;width:38px;height:38px;border-radius:19px;border:0;background:#EAF2FF;color:#1F4FD8;display:flex;align-items:center;justify-content:center"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg></button>`;
const field = 'width:100%;border:1.5px solid var(--line);border-radius:14px;padding:13px 14px;font-size:16px;background:var(--bg);outline-color:var(--blue)';
const lbl = 'display:flex;flex-direction:column;gap:6px;font-size:13px;font-weight:700';
function setHeader(title, sub) {
  return `<header class="dark"><div class="row" style="gap:12px">
    <button class="icon-btn back" data-act="${S.sub ? 'setBack' : 'home'}" aria-label="Back">${ic('back', 20, 'currentColor', 2.2)}</button>
    <div style="flex:1"><div class="eyebrow">${sub}</div><h1 class="h1">${title}</h1></div></div></header>`;
}
function settingsHTML() {
  if (S.sub) return setSubHTML();
  const subs = {
    login: S.shop ? 'Logged in: ' + shopName(S.shop) : 'Not logged in',
    items: D.items.length + ' items',
    shops: SHOPS.length + ' shops'
  };
  return setHeader('Settings', 'TURKEY CARPET') + `
  <main style="padding:16px;display:flex;flex-direction:column;gap:12px">
    <div class="card" style="padding:4px 16px">${SET_MENU.map(([id, t, sub, icon]) => `
      <button data-act="sub" data-id="${id}" class="list-item" style="width:100%;border:0;border-bottom:1px solid #EEF3F8;background:transparent;text-align:left;padding:14px 0">
        <span style="width:42px;height:42px;flex:none;border-radius:13px;background:${id === 'sales' ? '#FDE6E7' : 'var(--tint)'};display:flex;align-items:center;justify-content:center">${ic(icon, 20, id === 'sales' ? '#E30613' : '#0B0B0C')}</span>
        <span style="flex:1;min-width:0"><b style="display:block;font-size:15px">${t}</b><span class="muted" style="display:block;font-size:12px;margin-top:2px">${esc(subs[id] || sub)}</span></span>
        ${ic('chevR', 18, '#55555A', 2.2)}</button>`).join('')}
    </div>
  </main>`;
}
function setSubHTML() {
  const sb = S.sub;
  if (sb === 'lang') {
    const opt = (code, name, note, ok) => `<button data-act="${ok ? 'setLang' : 'noop'}" data-id="${code}" class="list-item" style="width:100%;border:0;border-bottom:1px solid #EEF3F8;background:transparent;text-align:left;padding:14px 0;opacity:${ok ? 1 : .55}">
      <span style="flex:1"><b style="display:block;font-size:15px">${name}</b><span class="muted" style="font-size:12px">${note}</span></span>
      ${D.lang === code ? ic('check', 22, '#E30613', 2.4) : ''}</button>`;
    return setHeader('Language', 'SETTINGS') + `<main style="padding:16px"><div class="card" style="padding:4px 16px">
      ${opt('en', 'English', 'Default', true)}${opt('ml', 'മലയാളം', 'Malayalam – coming soon', false)}</div></main>`;
  }
  if (sb === 'login') {
    return setHeader('Shop login', 'SETTINGS') + `<main style="padding:16px;display:flex;flex-direction:column;gap:12px">
      <div class="card" style="display:flex;flex-direction:column;gap:12px">
        <div class="row" style="gap:12px"><span style="width:46px;height:46px;border-radius:15px;background:${S.shop ? 'var(--ink)' : 'var(--tint)'};color:${S.shop ? '#fff' : 'var(--ink)'};display:flex;align-items:center;justify-content:center">${ic('user', 22)}</span>
          <div><b style="font-size:16px">${S.shop ? esc(shopName(S.shop)) : 'Not logged in'}</b><div class="muted" style="font-size:12px">${S.shop ? 'This phone adds sales for this shop' : 'Log in to add or see sales'}</div></div></div>
        ${S.shop ? `<button class="btn" data-act="logout" style="background:var(--ink);color:#fff;font-size:15px;padding:14px">Log out</button>`
                 : `<button class="btn" data-act="setLogin" style="background:var(--red);color:#fff;font-size:15px;padding:14px">Log in</button>`}
      </div>
      <div class="card" style="padding:4px 16px"><div style="padding:12px 0 4px;font-size:13px;font-weight:700" class="muted">Shop usernames</div>
        ${Object.keys(D.logins).map((u) => `<div class="list-item"><span style="width:10px;height:10px;border-radius:5px;background:${(SHOPS.find((x) => x.id === D.logins[u][0]) || {}).dot}"></span><b style="flex:1;font-size:14px">${esc(shopName(D.logins[u][0]))}</b><span class="muted" style="font-size:13px">${esc(u)}</span></div>`).join('')}
      </div></main>`;
  }
  if (sb === 'items') {
    return setHeader('Add items', 'SETTINGS') + `<main style="padding:16px;display:flex;flex-direction:column;gap:12px">
      ${S.editItem != null && D.items[S.editItem] ? (() => { const ei = S.editItem, x = D.items[ei], cs = colsOf(ei); return `<form id="fItemEdit" class="card" style="display:flex;flex-direction:column;gap:12px;border:2px solid #9DB8E8">
        <div class="row" style="justify-content:space-between"><b style="font-size:16px">Edit ${esc(x.name)}</b><button type="button" class="icon-btn" data-act="editCancel" aria-label="Cancel" style="width:34px;height:34px;background:#DCEBFF;color:#1F4FD8">${ic('close', 16, '#1F4FD8', 2.8)}</button></div>
        <label style="${lbl}">Item name<input name="name" required autocapitalize="characters" value="${esc(x.name)}" style="${field}"></label>
        <label style="${lbl}">Metres per roll<input name="per" type="number" inputmode="decimal" min="1" step="0.5" required value="${x.per}" style="${field}"></label>
        <div id="colFields" style="display:flex;flex-direction:column;gap:12px">
          ${(cs.length ? cs : ['']).map((c, k) => `<label class="colrow" style="${lbl}">Colour ${k + 1}<span class="row" style="gap:8px"><input name="col" data-old="${esc(c)}" autocapitalize="words" value="${esc(c)}" placeholder="e.g. Red" style="${field}"><button type="button" data-act="colDel" aria-label="Remove colour" style="flex:none;width:44px;height:48px;border-radius:12px;border:1.5px solid #F3C6C6;background:#FFF4F4;color:#C8102E;display:flex;align-items:center;justify-content:center">${ic('trash', 17, 'currentColor', 2.2)}</button></span></label>`).join('')}
        </div>
        <button type="button" data-act="addColField" style="align-self:flex-start;border:1.5px dashed #9DB8E8;background:#F4F8FF;color:#1F4FD8;border-radius:12px;padding:10px 14px;font-size:14px;font-weight:700;display:flex;align-items:center;gap:6px">${ic('plus', 16, 'currentColor', 2.6)}Add colour</button>
        <span class="muted" style="font-size:12px;line-height:1.4">Saved straight to the Google Sheet. A colour can be removed only when its stock is 0 in every shop.</span>
        <button class="btn" type="submit" style="background:#1F4FD8;color:#fff">${ic('check', 18, 'currentColor', 2.6)}Save changes</button>
      </form>`; })() : `<form id="fItemAdd" class="card" style="display:flex;flex-direction:column;gap:12px">
        <b style="font-size:16px">New carpet item</b>
        <label style="${lbl}">Item name<input name="name" required autocapitalize="characters" placeholder="e.g. TABRIZ" style="${field}"></label>
        <label style="${lbl}">Metres per roll<input name="per" type="number" inputmode="decimal" min="1" step="0.5" required placeholder="25" style="${field}"></label>
        <div id="colFields" style="display:flex;flex-direction:column;gap:12px">
          <label style="${lbl}">Colour 1<input name="col" autocapitalize="words" placeholder="e.g. Red" style="${field}"></label>
        </div>
        <button type="button" data-act="addColField" style="align-self:flex-start;border:1.5px dashed #9DB8E8;background:#F4F8FF;color:#1F4FD8;border-radius:12px;padding:10px 14px;font-size:14px;font-weight:700;display:flex;align-items:center;gap:6px">${ic('plus', 16, 'currentColor', 2.6)}Add colour</button>
        <button class="btn" type="submit" style="background:var(--red);color:#fff">${ic('plus', 18, 'currentColor', 2.6)}Add item</button>
      </form>`}
      <div class="card" style="padding:4px 16px">${D.items.map((x, i) => { const cs = colsOf(i), op = !!(S.iOpen || {})[i];
        return `<div style="border-bottom:1px solid #EEF3F8"><div class="row" style="gap:4px"><button ${cs.length ? `data-act="iOpen" data-id="${i}"` : ''} class="list-item" style="flex:1;min-width:0;border:0;background:transparent;text-align:left;color:var(--ink);border-bottom:0">
        <span class="num" style="width:36px;height:36px;flex:none;border-radius:11px;background:var(--ink);color:#fff;display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700">${esc(mono(x.name))}</span>
        <span style="flex:1;min-width:0"><b style="display:block;font-size:14px">${esc(x.name)}</b>${cs.length ? `<span class="row" style="gap:6px;margin-top:3px;font-size:12px;font-weight:600"><span style="display:flex">${cs.slice(0, 6).map((c, k) => `<span style="width:12px;height:12px;border-radius:6px;background:${chex(c)};border:2px solid #fff;margin-left:${k ? -4 : 0}px"></span>`).join('')}</span><span class="muted">${cs.length} ${cs.length === 1 ? 'colour' : 'colours'}</span></span>` : `<span class="muted" style="font-size:12px">No colours</span>`}</span>
        <span class="muted" style="font-size:13px">${x.per} mtr/roll</span>${cs.length ? ic('chev', 18, '#E30613', 2.4, `style="flex:none;transform:rotate(${op ? 180 : 0}deg);transition:transform .3s"`) : ''}</button>${pencil('itemEdit', i)}</div>
        ${op ? `<div style="display:flex;flex-wrap:wrap;gap:8px;padding:0 0 14px 48px">${cs.map((c) => `<span class="row" style="gap:6px;background:var(--surface2,#F2F6FC);border-radius:999px;padding:6px 11px 6px 7px;font-size:13px;font-weight:700"><span style="width:14px;height:14px;border-radius:7px;background:${chex(c)}"></span>${esc(c)}</span>`).join('')}</div>` : ''}</div>`; }).join('')}</div>
    </main>`;
  }
  if (sb === 'shops') {
    return setHeader('Add shops', 'SETTINGS') + `<main style="padding:16px;display:flex;flex-direction:column;gap:12px">
      ${S.editShop && SHOPS.find((x) => x.id === S.editShop) ? (() => { const x = SHOPS.find((y) => y.id === S.editShop), u = Object.keys(D.logins).find((k) => D.logins[k][0] === x.id) || ''; return `<form id="fShopEdit" class="card" style="display:flex;flex-direction:column;gap:12px;border:2px solid #9DB8E8">
        <div class="row" style="justify-content:space-between"><b style="font-size:16px">Edit ${esc(x.name)}</b><button type="button" class="icon-btn" data-act="editCancel" aria-label="Cancel" style="width:34px;height:34px;background:#DCEBFF;color:#1F4FD8">${ic('close', 16, '#1F4FD8', 2.8)}</button></div>
        <label style="${lbl}">Shop name<input name="name" required autocapitalize="characters" value="${esc(x.name)}" ${ONLY ? 'readonly' : ''} style="${field}${ONLY ? ';opacity:.6' : ''}">${ONLY ? `<span class="muted" style="font-size:11.5px;font-weight:600">The name can be changed in the all-shops app.</span>` : ''}</label>
        <label style="${lbl}">Login username<input name="user" required autocapitalize="none" value="${esc(u)}" style="${field}"></label>
        <label style="${lbl}">New password<input name="pass" minlength="4" placeholder="Leave empty to keep the same" style="${field}"></label>
        <span class="muted" style="font-size:12px;line-height:1.4">Saved straight to the Google Sheet.</span>
        <button class="btn" type="submit" style="background:#1F4FD8;color:#fff">${ic('check', 18, 'currentColor', 2.6)}Save changes</button>
      </form>`; })() : `<form id="fShopAdd" class="card" style="display:flex;flex-direction:column;gap:12px">
        <b style="font-size:16px">New shop</b>
        <label style="${lbl}">Shop name<input name="name" required autocapitalize="characters" placeholder="e.g. KODENCHERI" style="${field}"></label>
        <label style="${lbl}">Login username<input name="user" required autocapitalize="none" placeholder="e.g. kodencheri" style="${field}"></label>
        <label style="${lbl}">Login password<input name="pass" required placeholder="At least 4 characters" minlength="4" style="${field}"></label>
        <button class="btn" type="submit" style="background:var(--red);color:#fff">${ic('plus', 18, 'currentColor', 2.6)}Add shop</button>
      </form>`}
      <div class="card" style="padding:4px 16px">${SHOPS.map((x) => `<div class="list-item">
        <span style="width:12px;height:12px;border-radius:6px;background:${x.dot}"></span><b style="flex:1;font-size:14px">${esc(x.name)}</b>
        <span class="muted" style="font-size:13px">${esc(Object.keys(D.logins).find((u) => D.logins[u][0] === x.id) || '')}</span>${pencil('shopEdit', x.id)}</div>`).join('')}</div>
    </main>`;
  }
  if (sb === 'stock') {
    const shopSel = S.stShop || S.shop || SHOPS[0].id;
    return setHeader('Add stock', 'SETTINGS') + `<main style="padding:16px;display:flex;flex-direction:column;gap:12px">
      <form id="fStockAdd" class="card" style="display:flex;flex-direction:column;gap:12px">
        <b style="font-size:16px">New stock arrived</b>
        <div style="${lbl}">Shop<div style="display:grid;grid-template-columns:1fr 1fr;gap:6px">${SHOPS.map((x) =>
          `<button type="button" class="chip ${shopSel === x.id ? 'on' : ''}" data-act="stShop" data-id="${x.id}"><span style="width:10px;height:10px;border-radius:5px;background:${x.dot};flex:none"></span>${esc(x.name)}</button>`).join('')}</div></div>
        <label style="${lbl}">Carpet<select name="item" id="stItem" style="${field}">${D.items.map((x, i) => `<option value="${i}" ${+S.stItem === i ? 'selected' : ''}>${esc(x.name)} (${x.per} mtr/roll)</option>`).join('')}</select></label>
        ${colsOf(+S.stItem || 0).length ? `<label style="${lbl}">Colour<select name="colour" style="${field}">${colsOf(+S.stItem || 0).map((c) => `<option>${esc(c)}</option>`).join('')}</select></label>` : ''}
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
          <label style="${lbl}">Rolls<input name="rolls" type="number" inputmode="numeric" min="0" step="1" placeholder="0" style="${field}"></label>
          <label style="${lbl}">Extra metres<input name="extra" type="number" inputmode="decimal" min="0" step="0.5" placeholder="0" style="${field}"></label>
        </div>
        <button class="btn" type="submit" style="background:var(--red);color:#fff">${ic('up', 18, 'currentColor', 2.6)}Add to stock</button>
      </form>
      <form id="fStockSetAll" class="card" style="display:flex;flex-direction:column;gap:12px">
        <b style="font-size:16px">Set all ${D.cols ? 'colours' : 'carpets'} to one amount</b>
        <div class="muted" style="font-size:13px">${S.shop ? 'For ' + esc(shopName(S.shop)) + ' (the shop you are logged in as). Every carpet in this shop becomes this many metres.' : 'Log in as a shop first.'}</div>
        <label style="${lbl}">Metres for each ${D.cols ? 'colour of each carpet' : 'carpet'}<input name="m" type="number" inputmode="decimal" min="0" step="0.5" value="${D.cols ? 50 : 200}" style="${field}"></label>
        <button class="btn" type="submit" style="background:var(--ink);color:#fff">${ic('check', 18, 'currentColor', 2.6)}Set all in ${S.shop ? esc(shopName(S.shop)) : 'my shop'}</button>
      </form></main>`;
  }
  if (sb === 'sales') {
    if (!S.shop) return setHeader('Sales', 'SETTINGS') + `<main style="padding:16px"><div class="card" style="text-align:center;display:flex;flex-direction:column;gap:12px"><span class="muted">Log in to see your shop's sales.</span><button class="btn" data-act="setLogin" style="background:var(--red);color:#fff">Log in</button></div></main>`;
    const list = D.entries.filter((e) => e.shop === S.shop).sort((a, b) => b.ts - a.ts);
    const days = {};
    list.forEach((e) => { const k = new Date(e.ts).toDateString(); (days[k] = days[k] || []).push(e); });
    return setHeader('Sales', esc(shopName(S.shop))) + `<main style="padding:16px;display:flex;flex-direction:column;gap:12px">
      ${Object.keys(days).length ? Object.keys(days).map((k) => {
        const es = days[k], sold = es.filter((e) => e.type === 'out').reduce((a, e) => a + e.m, 0);
        return `<div class="card" style="padding:4px 16px">
          <div class="row" style="justify-content:space-between;padding:12px 0 6px"><b style="font-size:14px">${new Date(k).toLocaleDateString([], { weekday: 'short', day: 'numeric', month: 'short' })}</b><span class="num" style="font-size:14px;font-weight:700;color:var(--red-text)">−${r2(sold)} mtr sold</span></div>
          ${es.map((e) => { const it = D.items[e.item] || { name: '?', per: 25 }, out = e.type === 'out';
            return `<div class="list-item"><span style="width:34px;height:34px;border-radius:11px;background:${out ? '#FDE6E7' : 'var(--tint)'};display:flex;align-items:center;justify-content:center">${ic(out ? 'down' : 'up', 16, out ? '#E30613' : '#0B0B0C', 2.4)}</span>
              <div style="flex:1"><b style="font-size:14px">${esc(it.name)}</b><div class="muted" style="font-size:12px">${fmtTime(e.ts)} · ${out ? 'Sale' : 'Stock in'}</div></div>
              <div style="text-align:right"><div class="num" style="font-weight:700;color:${out ? 'var(--red-text)' : 'var(--ink)'}">${out ? '−' : '+'}${e.m} mtr</div><div class="muted" style="font-size:11px">${rolls(e.m, it.per)}</div></div></div>`; }).join('')}
        </div>`;
      }).join('') : '<div class="card muted" style="text-align:center">No sales yet.</div>'}
    </main>`;
  }
  return '';
}

/* ---------- SHOPS ---------- */
function shopsHTML() {
  const sel = S.shopsSel || SHOPS[0].id, shop = SHOPS.find((x) => x.id === sel) || SHOPS[0];
  const tot = (sid) => r2(D.items.reduce((a, _, i) => a + (D.stock[i][sid] || 0), 0));
  return `
  <header class="dark">
    <div class="row" style="gap:12px">
      <button class="icon-btn back" data-act="home" aria-label="Back">${ic('back', 20, 'currentColor', 2.2)}</button>
      <div style="flex:1"><div class="eyebrow">TURKEY CARPET</div><h1 class="h1">Shops</h1><div class="hero-sub">${SHOPS.length} shops · add new below</div></div>
    </div>
  </header>
  <main style="padding:14px;display:flex;flex-direction:column;gap:12px">
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">${SHOPS.map((x) => { const on = x.id === shop.id;
      return `<button data-act="shopsSel" data-id="${x.id}" style="text-align:left;border-radius:18px;padding:12px;border:1.5px solid ${on ? 'transparent' : 'var(--pillBd)'};background:${on ? 'var(--sel)' : 'var(--surface)'};color:${on ? '#fff' : 'var(--ink)'};box-shadow:${on ? '0 8px 18px var(--selShadow)' : 'none'}">
        <span class="row" style="gap:7px;font-size:13px;font-weight:700"><span style="width:10px;height:10px;border-radius:5px;background:${x.dot};box-shadow:0 0 0 2px #fff"></span>${esc(x.name)}</span>
        <span class="num" style="display:block;font-size:20px;font-weight:700;margin-top:6px">${tot(x.id)} mtr</span></button>`; }).join('')}</div>
    <div class="card" style="padding:4px 16px">
      <div class="row" style="justify-content:space-between;padding:12px 0 6px"><b style="font-size:16px">${esc(shop.name)}</b><span class="muted" style="font-size:12px">rolls + metres</span></div>
      ${D.items.map((it, i) => { const m = r2(D.stock[i][shop.id] || 0), low = m < it.per * 2;
        return `<div class="list-item">
        <span class="num" style="width:36px;height:36px;flex:none;border-radius:11px;background:var(--ok);color:var(--okText);display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700">${esc(mono(it.name))}</span>
        <b style="flex:1;font-size:14px">${esc(it.name)}</b>
        <span style="text-align:right"><b style="display:block;font-size:13px;color:${low ? '#E30613' : 'var(--ink)'}">${rolls(m, it.per)}</b><span class="muted" style="font-size:11px">${m} mtr</span></span></div>`; }).join('')}
    </div>
    <form id="fShopAdd" class="card" style="display:flex;flex-direction:column;gap:12px">
      <b style="font-size:16px">${ic('plus', 16, 'currentColor', 2.6)} Add shop</b>
      <label style="${lbl}">Shop name<input name="name" required autocapitalize="characters" placeholder="e.g. KODENCHERI" style="${field}"></label>
      <label style="${lbl}">Login username<input name="user" required autocapitalize="none" placeholder="e.g. kodencheri" style="${field}"></label>
      <label style="${lbl}">Login password<input name="pass" required placeholder="At least 4 characters" minlength="4" style="${field}"></label>
      <button class="btn" type="submit" style="background:var(--red);color:#fff">${ic('plus', 18, 'currentColor', 2.6)}Add shop</button>
    </form>
  </main>`;
}

/* ---------- ITEMS ---------- */
function itemsHTML() {
  const tot = (i) => SHOPS.reduce((a, s) => a + (D.stock[i][s.id] || 0), 0);
  return `
  <header class="dark">
    <div class="row" style="gap:12px">
      <button class="icon-btn back" data-act="home" aria-label="Back">${ic('back', 20, 'currentColor', 2.2)}</button>
      <div style="flex:1"><div class="eyebrow">TURKEY CARPET</div><h1 class="h1">Items</h1><div class="hero-sub">${D.items.length} carpets · add new below</div></div>
    </div>
  </header>
  <main style="padding:16px;display:flex;flex-direction:column;gap:12px">
    <div class="card" style="padding:4px 16px">${D.items.map((x, i) => { const m = r2(tot(i)), low = m < x.per * 2;
      return `<div class="list-item">
        <span class="num" style="width:38px;height:38px;flex:none;border-radius:12px;background:var(--ink);color:#fff;display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700">${esc(mono(x.name))}</span>
        <span style="flex:1;min-width:0"><b style="display:block;font-size:15px">${esc(x.name)}</b><span class="muted" style="font-size:12px">${x.per} mtr per roll</span></span>
        <span style="text-align:right"><b style="display:block;font-size:13px;color:${low ? '#E30613' : 'var(--ink)'}">${rolls(m, x.per)}</b><span class="muted" style="font-size:11px">${m} mtr total</span></span></div>`; }).join('')}</div>
    <form id="fItemAdd" class="card" style="display:flex;flex-direction:column;gap:12px">
      <b style="font-size:16px">${ic('plus', 16, 'currentColor', 2.6)} Add item</b>
      <label style="${lbl}">Item name<input name="name" required autocapitalize="characters" placeholder="e.g. TABRIZ" style="${field}"></label>
      <label style="${lbl}">Metres per roll<input name="per" type="number" inputmode="decimal" min="1" step="0.5" required placeholder="25" style="${field}"></label>
      <button class="btn" type="submit" style="background:var(--red);color:#fff">${ic('plus', 18, 'currentColor', 2.6)}Add item</button>
    </form>
  </main>`;
}

/* ---------- EXCEL ---------- */
function excelHTML() {
  return `
  <header class="dark">
    <div class="row" style="gap:12px">
      <button class="icon-btn back" data-act="home" aria-label="Back">${ic('back', 20, 'currentColor', 2.2)}</button>
      <div><div class="eyebrow">TURKEY CARPET</div><h1 class="h1">Excel</h1></div>
    </div>
  </header>
  <main style="padding:16px;display:flex;flex-direction:column;gap:12px">
    <div class="card" style="display:flex;flex-direction:column;gap:10px">
      <div class="row" style="gap:10px"><span style="width:40px;height:40px;border-radius:12px;background:var(--tint);display:flex;align-items:center;justify-content:center">${ic('dl', 20)}</span><b style="font-size:16px">Download</b></div>
      <div class="muted" style="font-size:13px">Current stock of all shops, plus today's entries. Fill this same sheet to upload.</div>
      <button class="btn" data-act="download" style="background:var(--ink);color:#fff;font-size:15px;padding:14px">${ic('dl')}Download Excel</button>
    </div>
    <div class="card" style="display:flex;flex-direction:column;gap:10px">
      <div class="row" style="gap:10px"><span style="width:40px;height:40px;border-radius:12px;background:#FDE6E7;display:flex;align-items:center;justify-content:center">${ic('ul', 20, '#E30613')}</span><b style="font-size:16px">Upload stock</b></div>
      <div class="muted" style="font-size:13px">First sheet, these 4 columns. Stock in metres; the app works out rolls. Uploading <b>replaces</b> the stock of every row in the file.</div>
      <div style="border-radius:12px;overflow:hidden;border:1px solid #E6EEF6">
        <table class="x"><tr><th>Shop</th><th>Item</th><th>Per Roll</th><th>Stock</th></tr>
        <tr><td>TURKEY</td><td>AQSA</td><td>25</td><td>150</td></tr>
        <tr><td>TURKEY</td><td>MARWA</td><td>20</td><td>80</td></tr>
        <tr><td>VDK GODOWN</td><td>INDIAN 550</td><td>30</td><td>240</td></tr></table>
      </div>
      <label class="btn" style="background:var(--red);color:#fff;font-size:15px;padding:14px;cursor:pointer">${ic('ul')}Choose Excel file
        <input id="xfile" type="file" accept=".xlsx,.xls,.csv" class="sr"></label>
      <div id="xmsg" style="font-size:13px;font-weight:600"></div>
    </div>
  </main>`;
}
function downloadExcel() {
  if (!window.XLSX) { toast('Excel tool still loading. Try again.'); return; }
  const rows = [['Shop', 'Item', 'Per Roll', 'Stock', 'Rolls']];
  SHOPS.forEach((s) => D.items.forEach((it, i) => rows.push([s.name, it.name, it.per, D.stock[i][s.id] || 0, rolls(D.stock[i][s.id] || 0, it.per)])));
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(rows), 'Stock');
  const t = [['Time', 'Shop', 'Item', 'Type', 'Metres', 'Rolls']];
  D.entries.filter((e) => isToday(e.ts)).forEach((e) => { const it = D.items[e.item]; t.push([fmtTime(e.ts), shopName(e.shop), it.name, e.type === 'out' ? 'Sale' : 'Stock in', e.m, rolls(e.m, it.per)]); });
  XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(t), 'Today');
  XLSX.writeFile(wb, 'Turkey Carpet Stock ' + new Date().toISOString().slice(0, 10) + '.xlsx');
}
function importExcel(file) {
  const msg = $('#xmsg');
  if (!window.XLSX) { msg.textContent = 'Excel tool still loading. Try again.'; return; }
  const reader = new FileReader();
  reader.onload = (ev) => {
    try {
      const wb = XLSX.read(new Uint8Array(ev.target.result), { type: 'array' });
      const rows = XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]], { header: 1, defval: '' });
      const head = (rows[0] || []).map((h) => String(h).toLowerCase());
      const col = (words, dflt) => { const k = head.findIndex((h) => words.some((w) => h.includes(w))); return k >= 0 ? k : dflt; };
      const cShop = col(['shop'], 0), cItem = col(['item', 'carpet'], 1), cPer = col(['per', 'roll'], 2), cStock = col(['stock', 'metre', 'meter'], 3);
      let done = 0; const skipped = [];
      rows.slice(1).forEach((row, n) => {
        const sh = String(row[cShop]).trim().toUpperCase(), name = String(row[cItem]).trim().toUpperCase();
        if (!sh && !name) return;
        const shop = SHOPS.find((s) => s.name === sh || s.name.replace(/\s/g, '') === sh.replace(/\s/g, ''));
        const stock = String(row[cStock]).trim() === '' ? 0 : parseFloat(row[cStock]); const per = parseFloat(row[cPer]);
        if (!shop || !name || isNaN(stock)) { skipped.push(n + 2); return; }
        let i = D.items.findIndex((x) => x.name.replace(/\s/g, '') === name.replace(/\s/g, ''));
        if (i < 0) { D.items.push({ name, per: per > 0 ? per : 25 }); D.stock.push({}); i = D.items.length - 1; }
        else if (per > 0) D.items[i].per = per;
        D.stock[i][shop.id] = r2(stock); done++;
      });
      if (!done) { msg.style.color = 'var(--red-text)'; msg.textContent = 'No rows loaded. Check the 4 columns: Shop, Item, Per Roll, Stock.'; return; }
      D.sample = false; Store.save(D);
      msg.style.color = 'var(--ink)';
      msg.textContent = 'Loaded ' + done + ' rows.' + (skipped.length ? ' Skipped rows: ' + skipped.slice(0, 10).join(', ') + '.' : '');
      toast('Stock updated from Excel');
    } catch (err) { msg.style.color = 'var(--red-text)'; msg.textContent = 'Could not read this file.'; }
  };
  reader.readAsArrayBuffer(file);
}

/* ---------- render + events ---------- */
function navHTML() {
  const on = (s) => (S.screen === s ? 'on' : '');
  const item = (scr, act, icon, label) => `<button class="${on(scr)}" data-act="${act}"><span class="nav-ic">${ic(icon, 21, 'currentColor', 2)}</span>${label}</button>`;
  return `<nav class="nav">
    ${item('home', 'home', 'home', 'Home')}
    ${item('today', 'today', 'receipt', 'Today')}
    <button class="nav-mid ${S.screen === 'sale' && S.mode === 'out' ? 'on' : ''}" data-act="sale" aria-label="Add sale"><span class="nav-big">${ic('plus', 24, '#fff', 2.6)}</span>Sale</button>
    <button class="${S.screen === 'sale' && S.mode === 'in' ? 'on' : ''}" data-act="stockin"><span class="nav-ic">${ic('up', 21, 'currentColor', 2)}</span>Stock In</button>
    ${item('settings', 'settings', 'gear', 'Settings')}
  </nav>`;
}
function render() {
  const app = $('#app');
  const body = S.screen === 'settings' ? settingsHTML() : S.screen === 'find' ? findHTML() : S.screen === 'login' ? loginHTML() : S.screen === 'sale' ? saleHTML() : S.screen === 'today' ? todayHTML() : S.screen === 'items' ? itemsHTML() : S.screen === 'shops' ? shopsHTML() : homeHTML();
  document.body.className = 'redpage';
  document.body.dataset.theme = (location.hash.match(/theme-(\d)/) || [])[1] || '5';
  document.querySelector('meta[name=theme-color]').content = S.screen === 'home' || S.screen === 'find' ? '#F1F7FF' : '#F2F7FC';
  const key = S.screen === 'settings' && S.sub ? S.sub : S.screen === 'sale' && S.mode !== 'out' ? 'stock' : S.screen;
  const page = topBar() + body;
  app.innerHTML = page + navHTML() + menuHTML();
  const hh = app.querySelector('header.dark'); if (hh) buildHero(hh, key);
  document.body.style.overflow = S.menu ? 'hidden' : '';
  if (S.screen === 'home') $('#cards').innerHTML = cardsHTML();
  if (S.screen === 'sale') updateCalc();
  animateIn();
  S.anim = false;
}

document.addEventListener('click', (ev) => {
  const b = ev.target.closest('[data-act]'); if (!b) return;
  const act = b.dataset.act, id = b.dataset.id;
  switch (act) {
    case 'home': go('home'); break;
    case 'today': if (S.shop) go('today'); else { S.next = 'today'; S.err = ''; go('login'); } break;
    case 'items': go('items'); break;
    case 'shops': go('shops'); break;
    case 'shopsSel': S.shopsSel = id; S.anim = true; render(); break;
    case 'menu': S.menu = true; render(); break;
    case 'menuGrp': { const gi = +id, el = b.closest('.mgrp'), was = el.classList.contains('open');
      document.querySelectorAll('.mgrp.open').forEach((x) => { x.classList.remove('open'); x.firstElementChild.setAttribute('aria-expanded', 'false'); });
      if (!was) { el.classList.add('open'); b.setAttribute('aria-expanded', 'true'); S.menuGrp = gi; } else S.menuGrp = -1; break; }
    case 'menuClose': S.menu = false; render(); break;
    case 'menuGo': {
      S.menu = false;
      if (id.startsWith('m:')) { S.sub = id.slice(2); go('settings'); }
      else if (id === 'home') { S.view = 'all'; go('home'); }
      else { const btn = document.createElement('button'); btn.dataset.act = id === 'settings' ? 'settings' : id; document.body.appendChild(btn); btn.click(); btn.remove(); }
      break;
    }
    case 'find': go('find'); break;
    case 'settings': S.sub = null; go('settings'); break;
    case 'sub': S.sub = id; go('settings'); break;
    case 'setBack': S.sub = null; go('settings'); break;
    case 'setLang': D.lang = id; Store.save(D); render(); break;
    case 'setLogin': S.next = 'settings'; S.err = ''; go('login'); break;
    case 'stShop': S.stShop = id; render(); break;
    case 'noop': toast('Malayalam is coming soon'); break;
    case 'fShop': S.fShop = id; S.anim = true; render(); break;
    case 'fItem': S.fItem = +id; S.fCol = ''; S.anim = true; render(); break;
    case 'sale': if (S.mode !== 'out') { S.lines = []; } if (!S.lines.length && (S.screen !== 'sale' || S.mode !== 'out')) { S.item = -1; S.colour = ''; } S.mode = 'out'; S.meters = ''; S.sheet = null; if (S.shop) go('sale'); else { S.next = 'sale'; S.err = ''; go('login'); } break;
    case 'stockin': if (S.mode !== 'in') { S.lines = []; } if (!S.lines.length && (S.screen !== 'sale' || S.mode !== 'in')) { S.item = -1; S.colour = ''; } S.mode = 'in'; S.meters = ''; S.sheet = null; if (S.shop) go('sale'); else { S.next = 'sale'; S.err = ''; go('login'); } break;
    case 'sheet': S.sheet = id; render(); break;
    case 'lineAdd': { const c = calcState(); if (!c.ready) { toast('Select carpet and colour first'); break; } if (c.n <= 0) { toast('Enter the metres first'); $('#meters').focus(); break; } if (c.over) break;
      S.lines.push({ item: S.item, colour: c.col, m: c.n }); S.meters = ''; S.item = -1; S.colour = ''; toast('Item ' + S.lines.length + ' added. Select the next carpet.'); render(); window.scrollTo(0, 0); break; }
    case 'lineDel': S.lines.splice(+id, 1); render(); break;
    case 'pickFind': if (S.sheet === 'fcarpet') { S.fItem = +id; S.fCol = ''; S.sheet = colsOf(S.fItem).length ? 'fcolour' : null; } else { S.fCol = id; S.sheet = null; } S.anim = true; render(); break;
    case 'sheetClose': S.sheet = null; render(); break;
    case 'pickSheet': if (S.sheet === 'carpet') { S.item = +id; S.colour = ''; S.sheet = colsOf(S.item).length ? 'colour' : null; } else { S.colour = id; S.sheet = null; } render(); if (!S.sheet) { const f = $('#meters'); if (f) f.focus(); } break;
    case 'logout': logoutNow(); toast('Logged out'); if (S.screen === 'settings') render(); else go('home'); break;
    case 'togglePw': S.showPw = !S.showPw; render(); break;
    case 'refresh': S.spin += 360; S.anim = true; render(); sync(true); break;
    case 'showLow': S.screen = 'home'; S.sort = 'low'; S.q = ''; S.anim = true; render(); $('#cards').scrollIntoView({ behavior: 'smooth' }); break;
    case 'viewChart': S.view = 'chart'; S.screen = 'home'; S.anim = true; render(); break;
    case 'chartShop': { S.chartShop = id; S.anim = true; const y = window.scrollY; render(); window.scrollTo(0, y); const c = document.querySelector('[data-act=chartShop][data-id="' + id + '"]'); if (c) c.parentElement.scrollLeft = c.offsetLeft - 40; break; }
    case 'openFind': S.fItem = +id; S.fShop = S.chartShop; S.fq = ''; go('find'); break;
    case 'viewAll': S.view = 'all'; S.screen = 'home'; S.anim = true; render(); break;
    case 'viewShop': S.view = 'shop'; S.screen = 'home'; S.anim = true; render(); if (b.dataset.scroll) $('#cards').scrollIntoView({ behavior: 'smooth' }); break;
    case 'pickShopView': { S.shopSel = id; S.anim = true; const y = window.scrollY; render(); window.scrollTo(0, y); const c = document.querySelector('[data-act=pickShopView][data-id="' + id + '"]'); if (c) c.parentElement.scrollLeft = c.offsetLeft - 40; break; }
    case 'sort': S.sort = id; S.anim = true; render(); break;
    case 'toggle': S.open[id] = !S.open[id]; $('#cards').innerHTML = cardsHTML(); animateIn(); break;
    case 'tTab': S.tTab = id; render(); break;
    case 'itemEdit': S.editItem = +id; S.editShop = null; render(); scrollTo({ top: 0, behavior: 'smooth' }); break;
    case 'shopEdit': S.editShop = id; S.editItem = null; render(); scrollTo({ top: 0, behavior: 'smooth' }); break;
    case 'editCancel': S.editItem = null; S.editShop = null; render(); break;
    case 'colDel': { const w = $('#colFields'), row = b.closest('.colrow'); if (!w || !row) break; if (w.children.length > 1) row.remove(); else { const inp = row.querySelector('input'); inp.value = ''; inp.dataset.old = inp.dataset.old || ''; row.dataset.cleared = '1'; } [...w.children].forEach((l, k) => { l.firstChild.textContent = 'Colour ' + (k + 1); }); break; }
    case 'iOpen': S.iOpen = S.iOpen || {}; S.iOpen[id] = !S.iOpen[id]; render(); break;
    case 'addColField': { const w = $('#colFields'); if (!w) break; const n = w.children.length + 1, l = w.firstElementChild.cloneNode(true); l.firstChild.textContent = 'Colour ' + n; const inp = l.querySelector('input'); inp.value = ''; inp.dataset.old = ''; delete l.dataset.cleared; w.appendChild(l); inp.focus(); break; }
    case 'tOpen': S.tOpen = S.tOpen || {}; S.tOpen[id] = !S.tOpen[id]; render(); break;
    case 'chToggle': S.chopen = S.chopen || {}; S.chopen[id] = !S.chopen[id]; $('#cards').innerHTML = cardsHTML(); animateIn(); break;
    case 'ctoggle': S.copen[id] = !S.copen[id]; $('#cards').innerHTML = cardsHTML(); animateIn(); break;
    case 'pickColour': S.colour = id; render(); break;
    case 'mode': S.mode = id; render(); break;
    case 'pickItem': S.item = +id; S.colour = ''; render(); break;
    case 'add': {
      const d = id === 'roll' ? D.items[S.item].per : parseFloat(id);
      S.meters = String(Math.max(0, r2((parseFloat(S.meters) || 0) + d)));
      $('#meters').value = S.meters; updateCalc(); break;
    }
    case 'clear': S.meters = ''; $('#meters').value = ''; updateCalc(); break;
    case 'save': {
      const c = calcState();
      if (!S.shop) { toast('Choose your shop first'); break; }
      if (c.over) break;
      if (c.n > 0 && !c.ready) { toast('Select carpet and colour'); break; }
      const all = S.lines.slice(); if (c.n > 0) all.push({ item: S.item, colour: c.col, m: c.n });
      if (!all.length) { toast('Enter the metres'); break; }
      if (b.disabled) break;
      b.disabled = true; b.style.opacity = '.6';
      (async () => {
        let done = 0;
        try {
          for (const l of all) {
            b.textContent = 'Saving ' + (done + 1) + ' / ' + all.length + '…';
            const j = await Cloud.post({ action: 'entry', item: itemKey(D.items[l.item].name, l.colour), colour: l.colour, m: l.m, type: S.mode });
            applySnap(j); done++;
            S.lines = S.lines.filter((x) => x !== l);
          }
          toast(all.length > 1 ? 'Saved ' + all.length + ' items · ' + r2(all.reduce((a, l) => a + l.m, 0)) + ' mtr' : 'Saved. ' + D.items[all[0].item].name + (all[0].colour ? ' ' + all[0].colour : '') + ' · ' + all[0].m + ' mtr');
          S.lines = []; S.meters = ''; S.item = -1; S.colour = ''; render();
        } catch (e) {
          S.meters = done === all.length - 1 && c.n > 0 ? S.meters : S.meters; render();
          toast((/fetch|network|json/i.test(e.message) ? 'No internet. ' : e.message + '. ') + done + ' of ' + all.length + ' saved. Tap Save again for the rest.');
          if (/log in|password/i.test(e.message)) { logoutNow(); S.next = 'sale'; go('login'); }
        }
      })();
      break;
    }
    case 'del': {
      const e = D.entries.find((x) => x.id === id); if (!e) break;
      const it = D.items[e.item];
      if (S.armDel !== id) { S.armDel = id; render(); toast('Tap the red bin again to delete'); break; }
      S.armDel = null; toast('Deleting…');
      Cloud.post({ action: 'delete', id }).then((j) => { applySnap(j); toast('Entry deleted. Stock put back.'); render(); })
        .catch((er) => toast(/fetch|network|json/i.test(er.message) ? 'No internet. Not deleted.' : er.message));
      break;
    }
    case 'download': downloadExcel(); break;
  }
});
document.addEventListener('input', (ev) => {
  if (ev.target.id === 'q') { S.q = ev.target.value; $('#cards').innerHTML = cardsHTML(); animateIn(); }
  if (ev.target.id === 'meters') { S.meters = ev.target.value; updateCalc(); }
  if (ev.target.id === 'lu') S.lu = ev.target.value;
  if (ev.target.id === 'fq') {
    S.fq = ev.target.value; const q = S.fq.trim().toUpperCase();
    const hit = D.items.findIndex((x) => x.name.includes(q));
    if (q && hit >= 0 && !D.items[S.fItem].name.includes(q)) { S.fItem = hit; S.fCol = ''; }
    const pos = ev.target.selectionStart; render(); const f = $('#fq'); f.focus(); try { f.setSelectionRange(pos, pos); } catch (e) {}
  }
  if (ev.target.id === 'lp') S.lp = ev.target.value;
});
document.addEventListener('change', (ev) => {
  if (ev.target.id === 'xfile' && ev.target.files[0]) importExcel(ev.target.files[0]);
  if (ev.target.id === 'stItem') { S.stItem = ev.target.value; render(); }
});

document.addEventListener('submit', (ev) => {
  const id = ev.target.id;
  if (id === 'fItemEdit' || id === 'fShopEdit') {
    ev.preventDefault();
    const f = new FormData(ev.target);
    if (!S.shop || !Cloud.auth()) { toast('Log in first to save changes'); S.next = 'settings'; go('login'); return; }
    const fail = (e) => toast(/fetch|network|json/i.test(e.message) ? 'No internet. Not saved.' : /unknown action/i.test(e.message) ? 'Update the Google Sheet script first (see the steps).' : e.message);
    if (id === 'fItemEdit') {
      const i = S.editItem, x = D.items[i], name = String(f.get('name')).trim().toUpperCase(), per = parseFloat(f.get('per'));
      if (!name || !(per > 0)) { toast('Enter the name and metres per roll'); return; }
      if (name !== x.name && D.items.some((y) => y.name === name)) { toast(name + ' already exists'); return; }
      const pairs = [...ev.target.querySelectorAll('#colFields input')].map((inp) => [inp.dataset.old || '', capW(inp.value.trim())]).filter((p) => p[1]);
      if (new Set(pairs.map((p) => p[1])).size !== pairs.length) { toast('The same colour is there twice'); return; }
      toast('Saving…');
      Cloud.post({ action: 'saveItem', old: x.name, name, per, colours: pairs }).then((j) => {
        x.name = name; x.per = per; applySnap(j); S.editItem = null; toast(name + ' saved'); render();
      }).catch(fail);
    } else {
      const sh = SHOPS.find((y) => y.id === S.editShop), name = ONLY ? sh.name : String(f.get('name')).trim().toUpperCase(), user = String(f.get('user')).trim().toLowerCase(), pass = String(f.get('pass') || '');
      if (!name || !user) { toast('Enter the shop name and username'); return; }
      if (pass && pass.length < 4) { toast('Password needs at least 4 characters'); return; }
      const oldUser = Object.keys(D.logins).find((k) => D.logins[k][0] === sh.id) || '';
      toast('Saving…');
      (pass ? sha256(pass) : Promise.resolve('')).then((h) => Cloud.post({ action: 'saveShop', old: sh.name, name, newUser: user, newHash: h }).then((j) => {
        sh.name = name;
        const keep = D.logins[oldUser] || [sh.id, '']; if (oldUser) delete D.logins[oldUser]; D.logins[user] = [sh.id, h || keep[1]];
        const a = Cloud.auth(); if (a && a.user === oldUser) { Cloud.setAuth({ user, hash: h || a.hash }); try { localStorage.setItem(PFX + 'user', user); } catch (e) {} }
        applySnap(j); S.editShop = null; toast(name + ' saved'); render();
      })).catch(fail);
    }
    return;
  }
  if (id === 'fItemAdd' || id === 'fShopAdd' || id === 'fStockAdd') {
    ev.preventDefault();
    const f = new FormData(ev.target);
    if (id === 'fItemAdd') {
      const name = String(f.get('name')).trim().toUpperCase(), per = parseFloat(f.get('per'));
      if (!name || !(per > 0)) return;
      if (D.items.some((x) => x.name === name)) { toast(name + ' already exists'); return; }
      const cols = [...new Set(f.getAll('col').map((c) => capW(String(c).trim())).filter(Boolean))];
      if (!S.shop || !Cloud.auth()) { toast('Log in first to add items'); S.next = 'settings'; go('login'); return; }
      toast('Saving…');
      Cloud.post({ action: 'saveItem', old: '', name, per, colours: cols.map((c) => ['', c]) }).then((j) => {
        applySnap(j); toast(name + (cols.length ? ' with ' + cols.length + (cols.length === 1 ? ' colour' : ' colours') : '') + ' added'); render();
      }).catch((e) => toast(/fetch|network|json/i.test(e.message) ? 'No internet. Not saved.' : /unknown action/i.test(e.message) ? 'Update the Google Sheet script first (see the steps).' : e.message));
    }
    if (id === 'fShopAdd') {
      const name = String(f.get('name')).trim().toUpperCase(), user = String(f.get('user')).trim().toLowerCase(), pass = String(f.get('pass'));
      if (!name || !user || pass.length < 4) return;
      if (SHOPS.some((x) => x.name === name)) { toast(name + ' already exists'); return; }
      if (D.logins[user]) { toast('Username ' + user + ' is taken'); return; }
      if (!S.shop || !Cloud.auth()) { toast('Log in first to add shops'); S.next = 'settings'; go('login'); return; }
      toast('Saving…');
      sha256(pass).then((h) => Cloud.post({ action: 'saveShop', old: '', name, newUser: user, newHash: h }).then((j) => {
        const sid = shopIdByName(name); D.logins[user] = [sid, h]; applySnap(j); toast(name + ' added'); render();
      })).catch((e) => toast(/fetch|network|json/i.test(e.message) ? 'No internet. Not saved.' : /unknown action/i.test(e.message) ? 'Update the Google Sheet script first (see the steps).' : e.message));
    }
    if (id === 'fStockAdd') {
      const shop = S.stShop || S.shop || SHOPS[0].id, i = +f.get('item'), it = D.items[i];
      const m = r2((parseFloat(f.get('rolls')) || 0) * it.per + (parseFloat(f.get('extra')) || 0));
      if (m <= 0) { toast('Enter rolls or metres'); return; }
      if (!S.shop || !Cloud.auth()) { toast('Log in first to add stock'); S.next = 'settings'; go('login'); return; }
      if (shop !== S.shop) { toast('You are logged in as ' + shopName(S.shop) + '. Log in as ' + shopName(shop) + ' to add its stock.'); return; }
      toast('Saving…');
      const colour = f.get('colour') || '';
      Cloud.post({ action: 'entry', item: itemKey(it.name, colour), colour, m, type: 'in' }).then((j) => {
        applySnap(j); toast('Added ' + rolls(m, it.per) + ' of ' + it.name + ' to ' + shopName(shop) + '. Now ' + rolls(D.stock[i][shop] || 0, it.per)); render();
      }).catch((e) => toast(/fetch|network|json/i.test(e.message) ? 'No internet. Not saved.' : e.message));
    }
    return;
  }
  if (id === 'fStockSetAll') {
    ev.preventDefault();
    const target = r2(parseFloat(new FormData(ev.target).get('m')));
    if (!(target >= 0)) { toast('Enter the metres'); return; }
    if (!S.shop || !Cloud.auth()) { toast('Log in first'); S.next = 'settings'; go('login'); return; }
    const btn = ev.target.querySelector('[type=submit]'); if (btn.disabled) return; btn.disabled = true;
    (async () => {
      let done = 0;
      try {
        const jobs = [];
        D.items.forEach((it, i) => { const cs = colsOf(i); if (cs.length) cs.forEach((c) => jobs.push([i, c])); else jobs.push([i, '']); });
        for (let k = 0; k < jobs.length; k++) {
          const [i, c] = jobs[k], now = r2(c ? cAmt(i, c, [S.shop]) : D.stock[i][S.shop] || 0), diff = r2(target - now);
          btn.textContent = 'Saving ' + (k + 1) + ' / ' + jobs.length + '…';
          if (!diff) continue;
          const j = await Cloud.post({ action: 'entry', item: itemKey(D.items[i].name, c), colour: c, m: Math.abs(diff), type: diff > 0 ? 'in' : 'out' });
          applySnap(j); done++;
        }
        toast('Done. Every ' + (D.cols ? 'colour of every carpet' : 'carpet') + ' in ' + shopName(S.shop) + ' is now ' + target + ' mtr'); render();
      } catch (e) { toast((/fetch|network|json/i.test(e.message) ? 'No internet. ' : e.message + '. ') + done + ' saved, try again for the rest.'); btn.disabled = false; btn.textContent = 'Try again'; }
    })();
    return;
  }
  if (id !== 'loginForm') return;
  ev.preventDefault();
  const u = S.lu.trim().toLowerCase(), typed = S.lp;
  const btn = ev.target.querySelector('[type=submit]'); if (btn) { btn.disabled = true; btn.textContent = 'Checking…'; }
  sha256(typed).then((h) => Cloud.send({ action: 'login', user: u, hash: h }).then((j) => {
      if (ONLY && String(j.shop).toUpperCase() !== ONLY) throw new Error('This app is only for ' + ONLY + '. Use the ' + ONLY + ' login.');
      Cloud.setAuth({ user: u, hash: h }); applySnap(j);
      const sid = shopIdByName(j.shop);
      S.shop = sid; localStorage.setItem(PFX + 'user', sid); S.lp = ''; S.err = '';
      toast('Logged in as ' + shopName(sid)); go(S.next || 'sale');
    })).catch((e) => {
      S.err = /only for/i.test(e.message) ? e.message : /password/i.test(e.message) ? 'Wrong username or password.' : /secure|subtle/i.test(e.message) ? 'Login needs a secure (https) page.' : 'No internet. Connect and try again.';
      render();
    });
});

render();
sync(false);
setInterval(() => { if (document.visibilityState === 'visible') sync(false); }, 60000);
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') sync(false); });
if ('serviceWorker' in navigator) window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
// Auto-update: if a newer version is live, clear old copies and open the fresh page (works for links opened before and the Android app).
const APP_V = 54;
async function checkUpdate() {
  try {
    const r = await fetch(new URL('/version.json?t=' + Date.now(), location.href), { cache: 'no-store' });
    const v = (await r.json()).v;
    if (!(v > APP_V) || sessionStorage.getItem('upd' + v)) return;
    sessionStorage.setItem('upd' + v, '1');
    if (window.caches) await Promise.all((await caches.keys()).map((k) => caches.delete(k)));
    if (navigator.serviceWorker) await Promise.all((await navigator.serviceWorker.getRegistrations()).map((g) => g.update().catch(() => {})));
    location.replace(location.pathname + '?v=' + v);
  } catch (e) {}
}
window.addEventListener('load', checkUpdate);
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') checkUpdate(); });
