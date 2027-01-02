{
/* ============ outils ============ */
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const rnd = n => Math.floor(Math.random() * n);
const shuf = a => { a = [...a]; for (let i = a.length; i > 1;) { const j = rnd(i--); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const day = (d = new Date()) => Math.floor((d.getTime() - d.getTimezoneOffset() * 6e4) / 864e5);
const LS = {
  get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } },
  set(k, v) { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)); } catch { } }
};
const ICON = {
  path: '<path d="M6 21c8-1 12-4 6-9S9 4 18 3"/><circle cx="6" cy="21" r="1.5"/><circle cx="18" cy="3" r="1.5"/>',
  themes: '<rect x="3" y="3" width="7.5" height="7.5" rx="2"/><rect x="13.5" y="3" width="7.5" height="7.5" rx="2"/><rect x="3" y="13.5" width="7.5" height="7.5" rx="2"/><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="2"/>',
  rev: '<path d="M4 12a8 8 0 0 1 14-5.3L20 9M20 4v5h-5M20 12a8 8 0 0 1-14 5.3L4 15M4 20v-5h5"/>',
  expr: '<path d="M4 5h16v11H11l-5 4v-4H4z"/><path d="M8 9.5h8M8 12.5h5"/>',
  prog: '<path d="M4 20V11M10 20V4M16 20v-7M21 20H3"/>',
  snd: '<path d="M4 9.5v5h3.5L12 18.500V5.500L7.500 9.500z"/><path d="M15.500 9a4.200 4.200 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>', list: '<path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/>',
  ok: '<path d="M5 12.500l4.500 4.500L19 7.500"/>', gear: '<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2.200"/><circle cx="9" cy="17" r="2.200"/>',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.500 11.500a6.500 6.500 0 0 0 13 0M12 18v3"/>',
  fire: '<path d="M12 3c1 4 5 5.500 5 10.500a5 5 0 0 1-10 0c0-2 1-3 2-4 .300 1.500 1 2 1.500 2C10 8 11 5.500 12 3z"/>',
  bulb: '<path d="M9 18h6M10 21h4M8 14.500a6 6 0 1 1 8 0c-.700.700-1 1.500-1 2.500H9c0-1-.300-1.800-1-2.500z"/>', back: '<path d="M15 5l-7 7 7 7"/>',
  del: '<path d="M9 6h11v12H9l-6-6zM12 10l4 4M16 10l-4 4"/>', dot: '<circle cx="12" cy="12" r="7"/>'
};
const ic = n => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${ICON[n]}</svg>`;
let toastT; const toast = t => { const e = $('#toast'); e.textContent = t; e.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => e.classList.remove('on'), 4200); };

/* ============ animations ============ */
/* L'écran change tout de suite, seul l'affichage glisse : on peut toucher pendant que ça bouge. */
const calm = matchMedia('(prefers-reduced-motion:reduce)');
const anim = (e, from, ms = 240, delay = 0, easing = 'cubic-bezier(.2,.8,.3,1)') => { if (e && e.animate && !calm.matches) e.animate([from, {}], { duration: ms, delay, easing, fill: 'backwards' }); };
const up = (y, o = 0) => ({ opacity: o, transform: `translateY(${y}px)` }), side = x => ({ opacity: 0, transform: `translateX(${x}px)` }), zoom = (k, o = 0) => ({ opacity: o, transform: `scale(${k})` });
const BOUNCE = 'cubic-bezier(.3,1.5,.5,1)';
const cascade = (l, from, step = 35, ms = 260, t0 = 0) => l.slice(0, 20).forEach((e, i) => anim(e, from, ms, t0 + Math.min(i, 9) * step));
/* arrivée sur une page : elle vient du côté de son onglet, puis ses éléments se posent */
function enter(x) {
  const v = $('#view'); [...v.children].slice(0, 6).forEach(e => anim(e, x ? side(x) : up(12), 240));
  cascade($$('.th', v), zoom(.92), 30); cascade($$('.cloth svg', v), zoom(.6), 25, 320, 80); cascade($$('.nums>div', v), up(10), 45, 260, 100);
  $$('.rows i,.goal .track i', v).forEach((e, i) => { e.style.transformOrigin = '0 50%'; anim(e, { transform: 'scaleX(0)' }, 520, 100 + i * 40); });
  anim($('.hero>.in>.mo', v), { opacity: 0, transform: 'rotate(-25deg) scale(.85)' }, 600);
}

/* ============ texte bulgare ============ */
const VOW = 'аеиоуъюя';
const gx = (s, g) => s.replace(/\{([^/}]*)\/([^}]*)\}/g, (_, m, f) => g === 'f' ? f : m);
const acc = s => s.replace(/[а-яѝ']+/gi, w => (w.match(/[аеиоуъюя]/gi) || []).length < 2 ? w.replace(/'/g, '') : w.replace(/([аеиоуъюя])'/gi, '$1\u0301'));
const bare = s => s.replace(/['\u0301]/g, '');
const norm = s => bare(s).toLowerCase().replace(/[^a-zа-яѝà-ÿ0-9]+/gi, ' ').trim();
const cyr = s => /[а-я]/i.test(s);
const B = s => acc(gx(s, S.set.g));                     // affichage
const bgSpan = s => `<span class="bg" lang="bg">${esc(B(s))}</span>`;
const mixed = s => cyr(s) ? bgSpan(s) : esc(gx(s, S.set.g));

/* transcription « à la française », accent tonique en gras */
const EU = new Set('благодаря говоря уча живея мога пия пиша дойда отида взема черпя каня работя мисля обадя оставя сляза седна подпиша спя заредя пратя пуша искат'.split(' '));
const LAT = { а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', е: 'è', ж: 'j', з: 'z', и: 'i', й: 'y', к: 'k', л: 'l', м: 'm', н: 'n', о: 'o', п: 'p', р: 'r', с: 's', т: 't', у: 'ou', ф: 'f', х: 'h', ц: 'ts', ч: 'tch', ш: 'ch', щ: 'cht', ъ: 'eu', ь: '', ю: 'you', я: 'ya', ѝ: 'i', Я: 'yeu' };
const SOFT = { б: 'п', в: 'ф', г: 'к', д: 'т', ж: 'ш', з: 'с' }, HARD = { с: 'з', т: 'д', к: 'г', ш: 'ж', п: 'б' };
function phonWord(w, next) {
  const c = []; let st = -1;
  for (const x of w) if (x === '\u0301') st = c.length - 1; else c.push(x);
  const raw = c.join('');
  if (EU.has(raw)) c[c.length - 1] = raw.endsWith('я') ? 'Я' : 'ъ';
  if (raw === 'са') c[1] = 'ъ';
  for (let i = c.length - 1; i >= 0; i--) {
    const n = i + 1 < c.length ? c[i + 1] : (c.length === 1 && next ? next : undefined);
    if (SOFT[c[i]] && (n === undefined ? c.length > 1 : 'пфктшсхцчщ'.includes(n))) c[i] = SOFT[c[i]];
    else if (HARD[c[i]] && n && i + 1 < c.length && 'бгджз'.includes(n)) c[i] = HARD[c[i]];
  }
  return c.map((x, i) => {
    const p = c[i - 1], n = c[i + 1], v = y => y && (VOW + 'Я').includes(y);
    let o = LAT[x] ?? x;
    if (x === 'г' && (n === 'е' || n === 'и')) o = 'gu';
    if (x === 'с' && v(p) && v(n)) o = 'ss';
    if (x === 'н' && v(p) && !v(n)) o = 'nn';
    if (x === 'й' && v(p)) o = p === 'и' ? '' : 'ï';
    if (x === 'ь' && n === 'о') o = 'y';
    return i === st ? `<b>${o}</b>` : o;
  }).join('');
}
const phon = s => { const t = acc(gx(s, S.set.g)).toLowerCase().replace(/[^а-яѝ\u0301a-z\- ]/g, ' ').split(/([ -]+)/); return t.map((w, i) => cyr(w) ? phonWord(w, t[i + 2]?.[0]) : w).join('').trim(); };
const phLine = s => S.set.tr ? `<span class="ph">${phon(s)}</span>` : '';

/* saisie : cyrillique ou lettres latines */
const latin = s => norm(s).replace(/./g, c => ({ ж: 'zh', ц: 'ts', ч: 'ch', ш: 'sh', щ: 'sht', ъ: 'a', ь: 'y', ю: 'yu', я: 'ya', у: 'u', х: 'h', й: 'y', е: 'e' })[c] ?? LAT[c] ?? c);
const plain = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ /g, '');
function lev(a, b) { let p = [...Array(b.length + 1).keys()]; for (let i = 1; i <= a.length; i++) { const c = [i]; for (let j = 1; j <= b.length; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] !== b[j - 1])); p = c; } return p[b.length]; }
const sim = (a, b) => { a = norm(a).replace(/ /g, ''); b = norm(b).replace(/ /g, ''); return 1 - lev(a, b) / Math.max(a.length, b.length, 1); };

/* ============ contenu ============ */
const I = {}, LES = {}, UN = {};
const add = (line, src) => { const [b, f, n] = line.split('|'), k = norm(gx(b, 'm')); I[k] ??= { k, b, f, n, src }; return k; };
const LK = {}, ALT = 'вгджзийклптцшщю';
LETTERS.split('\n').forEach(l => { const [b, f, n, ex, exf] = l.split('|'), k = 'let ' + b[0]; I[k] = { k, b, f, n, ex, exf, let: 1, src: 'abc' }; LK[b[0]] = k; });
for (const u of UNITS) {
  UN[u.id] = u;
  u.ls = u.L.map(([t, w, ex, let_], i) => ({ id: u.id + '.' + i, u, i, t, ks: w.split('\n').map(l => add(l, u.id)), ex, lk: let_ ? [...let_].map(c => LK[c]) : [] }));
  u.D = [].concat(u.D || []); const all = u.ls.flatMap(l => l.ks);
  u.D.forEach((D, n) => u.ls.push({ id: u.id + '.d' + (n ? n + 1 : ''), u, i: u.L.length + n, t: D.t, D, dlg: n + 1, ks: all, ex: [], lk: [] }));
  u.ls.forEach(l => LES[l.id] = l);
}
const ORDER = UNITS.flatMap(u => u.ls);
for (const t of THEMES) t.ks = [...new Set([...t.u.flatMap(r => r.includes('.') ? LES[r].ks : UN[r].ls.filter(l => !l.dlg).flatMap(l => l.ks)), ...t.x.split('\n').map(l => add(l, 't:' + t.id))])];
const XP = [];
for (const c in EXPR) EXPR[c].split('\n').forEach(l => { const [b, f, lit, when, ex, exf, reg] = l.split('|'), k = 'expr ' + norm(b); I[k] = { k, b, f, src: 'x' }; XP.push({ c, k, b, f, lit, when, ex, exf, reg }); });
const VOC = Object.values(I).filter(i => !i.let && i.src !== 'x');
const fr = it => gx(it.f, S.set.g), nw = it => norm(gx(it.b, 'm')).split(' ').length;

/* ============ progression ============ */
const IV = [0, 1, 3, 7, 16, 35, 90];                    // jours avant la prochaine révision, par niveau
const fresh = () => ({ v: 1, ep: 0, set: { g: null, goal: 40, tr: true, slow: 0.9 }, st: 0, w: {}, l: {}, d: {} });
/* mots remplacés dans le cours : la progression suit */
const MOVED = { 'от франция съм': 'от швейцария съм', 'живея в париж': 'живея в швейцария', 'как е животът във франция': 'как е животът в швейцария' };
const move = s => { for (const k in MOVED) if (s?.w?.[k]) { const n = MOVED[k]; if (!s.w[n] || s.w[k][4] > s.w[n][4]) s.w[n] = s.w[k]; delete s.w[k]; } return s; };
let S = move(LS.get('haide.s')) || fresh();
const DEV = LS.get('haide.dev') || Math.random().toString(36).slice(2, 8); LS.set('haide.dev', DEV);
const sorted = o => Object.fromEntries(Object.keys(o).sort().map(k => [k, o[k]]));
const pack = s => JSON.stringify({ v: 1, ep: s.ep, set: sorted(s.set), st: s.st, w: sorted(s.w), l: sorted(s.l), d: sorted(Object.fromEntries(Object.entries(s.d).map(([k, v]) => [k, sorted(v)]))) });
function merge(a, b) {
  move(b);
  if (a.ep !== b.ep) return a.ep > b.ep ? a : b;
  const m = { ...a, w: { ...a.w }, l: { ...a.l }, d: { ...a.d } };
  if (b.st > a.st) { m.set = { ...a.set, ...b.set }; m.st = b.st; }
  for (const k in b.w) if (!m.w[k] || b.w[k][4] > m.w[k][4]) m.w[k] = b.w[k];
  for (const k in b.l) m.l[k] = m.l[k] ? [0, 1, 2].map(i => Math.max(m.l[k][i], b.l[k][i])) : b.l[k];
  for (const k in b.d) { m.d[k] = { ...m.d[k] }; for (const v in b.d[k]) m.d[k][v] = m.d[k][v] ? m.d[k][v].map((x, i) => Math.max(x, b.d[k][v][i] || 0)) : b.d[k][v]; }
  return m;
}
const save = () => { LS.set('haide.s', S); cloud.push(); clearTimeout(save.t); save.t = setTimeout(() => remState(), 700); };
const cloud = {
  ref: null, ready: false, last: '', busy: false, again: false, t: 0, state: 'local',
  async start() {
    const c = window.claude; if (!c?.use) return;
    const [db, user] = await Promise.all([c.use('db'), c.use('user')]); if (!db || !user) return;
    const id = await user.id(); if (!id) return;
    this.ref = db.doc('data/users/' + id + '/haide');
    this.ref.onSnapshot(s => {
      if (s.metadata?.fromCache) return;
      const d = s.exists ? s.data() : null; let r = null; try { r = d?.json && JSON.parse(d.json); } catch { }
      this.last = r ? pack(r) : ''; this.ready = true; this.state = 'sync';
      if (r) { const b = pack(S); S = merge(S, r); if (pack(S) !== b) { LS.set('haide.s', S); if (S.set.g && ORDER.some(done) && $('[data-first]', dlg)) dlg.close(); if (!ses) route(); } }
      this.push();
    }, () => { this.state = 'local'; });
  },
  push() { if (this.ready) { clearTimeout(this.t); this.t = setTimeout(() => this.flush(), 1500); } },
  async flush() {
    if (!this.ready || S.set.g == null) return; if (this.busy) { this.again = true; return; }
    const j = pack(S); if (j === this.last) return;
    this.busy = true; try { await this.ref.set({ json: j, at: Date.now() }); this.last = j; this.state = 'sync'; } catch { this.state = 'erreur'; }
    this.busy = false; if (this.again) { this.again = false; this.push(); }
  }
};
addEventListener('visibilitychange', () => { if (document.hidden) cloud.flush(); });

const setOpt = o => { Object.assign(S.set, o); S.st = Date.now(); save(); };
const lvl = k => { const w = S.w[k]; return !w ? 0 : w[0] >= 3 ? 2 : 1; };
const dueKs = () => Object.keys(S.w).filter(k => I[k] && S.w[k][1] <= day()).sort((a, b) => S.w[a][0] - S.w[b][0] || S.w[a][1] - S.w[b][1]);
const hardKs = () => Object.keys(S.w).filter(k => I[k] && S.w[k][3] > 0 && S.w[k][0] < 3).sort((a, b) => S.w[b][3] - S.w[a][3]);
const dayTot = d => Object.values(S.d[d] || {}).reduce((a, v) => a.map((x, i) => x + (v[i] || 0)), [0, 0, 0, 0]);
const log = (xp, ok, ko, n) => { const o = S.d[day()] ??= {}, v = o[DEV] ??= [0, 0, 0, 0];[xp, ok, ko, n].forEach((x, i) => v[i] += x); };
const streak = () => { let d = day(), n = 0; if (!dayTot(d)[3]) d--; while (dayTot(d)[3]) { n++; d--; } return n; };
const skipped = u => Array.isArray(S.set.sk) && S.set.sk.includes(u.id);   // unités validées par le niveau choisi ou le test
const real = l => !!S.l[l.id];                                               // étape vraiment faite, et pas seulement validée par le niveau
const done = l => real(l) || skipped(l.u);
const quarts = (u, f) => Math.floor(u.ls.filter(f).length / u.ls.length * 4);
const sewn = new Set();                                                      // étapes qu'on vient de terminer, à fêter dans le parcours
const guess = w => w[0] === 2 && !w[2] && !w[3];                             // mot supposé connu, jamais vérifié
const nextL = () => ORDER.find(l => !done(l)) || null;

function grade(k, ok) {
  if (!I[k]) return; const t = day(), w = S.w[k], T = ses.touch, now = Date.now();
  if (!ok) { S.w[k] = [1, t + 1, w?.[2] || 0, (w?.[3] || 0) + 1, now]; T[k] = 0; if (!ses.miss.includes(k)) ses.miss.push(k); return; }
  if (k in T) { if (w) S.w[k] = [w[0], w[1], w[2] + 1, w[3], now]; return; }
  T[k] = 1;
  if (!w) S.w[k] = [1, t + 1, 1, 0, now];
  else if (w[1] <= t) { const b = Math.min(6, w[0] + 1); S.w[k] = [b, t + IV[b], w[2] + 1, w[3], now]; }
  else S.w[k] = [w[0], w[1], w[2] + 1, w[3], now];
}

/* ============ voix ============ */
/* Les clips sont mis bout à bout dans voix/<paquet>.mp3 ; voix.js donne la taille de chacun. */
const CLIP = new Map(), BANK = {}, WEB = 'site' in document.documentElement.dataset; // vrai sur le site installable, faux dans Claude
for (const p in VOIX.p) { let o = 0; for (const e of VOIX.p[p].split('|')) { const i = e.lastIndexOf('~'), n = parseInt(e.slice(i + 1), 16); CLIP.set(e.slice(0, i), [p, o, n]); o += n; } }
const packUrl = p => `voix/${p}.mp3?v=${VOIX.v}`;
const bank = p => BANK[p] ??= fetch(packUrl(p)).then(r => { if (!r.ok) throw Error(r.status); return r.arrayBuffer(); }).catch(e => { delete BANK[p]; throw e; });
const clipKey = t => t.replace(/['\u0301…]/g, '').replace(/\s+/g, ' ').trim().toLowerCase();
const player = new Audio(); player.preload = 'auto'; let clipUrl = '', turn = 0;
/* un son muet au premier toucher : sans lui, iPhone refuse la lecture automatique des questions suivantes */
function unlock() {
  removeEventListener('touchend', unlock, true); removeEventListener('click', unlock, true); if (player.src) return;
  const n = 800, b = new Uint8Array(44 + n).fill(128), v = new DataView(b.buffer), t = (o, x) => [...x].forEach((c, i) => b[o + i] = c.charCodeAt(0));
  t(0, 'RIFF'); v.setUint32(4, 36 + n, true); t(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, 8000, true); v.setUint32(28, 8000, true); v.setUint16(32, 1, true); v.setUint16(34, 8, true); t(36, 'data'); v.setUint32(40, n, true);
  player.src = clipUrl = URL.createObjectURL(new Blob([b], { type: 'audio/wav' })); player.play().catch(() => { });
}
addEventListener('touchend', unlock, true); addEventListener('click', unlock, true);
const synth = window.speechSynthesis;
const V = { v: null, state: '?', tts: null, u: null };
function pickVoice() {
  if (!synth) { V.state = 'none'; return; }
  const all = synth.getVoices(), b = all.filter(v => /^bg/i.test(v.lang));
  V.v = b.find(v => /natural|online|premium|enhanced/i.test(v.name)) || b[0] || null;
  V.state = b.length ? 'ok' : all.length ? 'none' : '?';
}
pickVoice(); synth?.addEventListener?.('voiceschanged', pickVoice);
const hear = () => CLIP.size > 0 || V.state !== 'none' || !!V.tts;
const hush = () => { turn++; player.pause(); synth?.cancel(); $$('.snd.on').forEach(e => e.classList.remove('on')); };
async function say(text, slow, btn) {
  hush(); const me = turn, t = gx(text, S.set.g), c = CLIP.get(clipKey(t)), rate = slow ? .6 : S.set.slow / .9;
  if (!c) return sayDevice(t, slow, btn);
  btn?.classList.add('on');
  try {
    const b = await bank(c[0]); if (me !== turn) return;
    if (clipUrl) URL.revokeObjectURL(clipUrl);
    player.src = clipUrl = URL.createObjectURL(new Blob([b.slice(c[1], c[1] + c[2])], { type: 'audio/mpeg' }));
    player.defaultPlaybackRate = player.playbackRate = rate; player.preservesPitch = player.webkitPreservesPitch = true;
    player.onended = () => btn?.classList.remove('on');
    await player.play();
  } catch (e) {
    if (me !== turn || e.name === 'AbortError') return;
    btn?.classList.remove('on');
    if (e.name === 'NotAllowedError') return;             // lecture automatique refusée : le bouton reste là
    if (V.state === 'ok' || V.tts) sayDevice(t, slow, btn); else if (btn) toast(navigator.onLine ? 'Le son n’a pas pu se charger. Réessaie.' : 'Pas de réseau, et ce son n’est pas encore sur ton téléphone. Télécharge-les tous dans les réglages.');
  }
}
let warned = false;
function sayDevice(text, slow, btn) {
  const t = bare(text).replace(/…/g, ''), rate = slow ? 0.55 : S.set.slow;
  if (V.state !== 'none') {
    const u = V.u = new SpeechSynthesisUtterance(t); u.lang = 'bg-BG'; if (V.v) u.voice = V.v; u.rate = rate;
    if (btn) { btn.classList.add('on'); u.onend = u.onerror = () => btn.classList.remove('on'); }
    synth.speak(u);
  } else if (V.tts) V.tts.speak(t, { language: 'bg', rate: Math.max(.7, rate) }).catch(() => { });
  else if (btn && !warned) { warned = true; toast('Ce texte n’a pas encore de son.'); }
}
/* charge d'avance le son d'une séance */
const warm = ks => { const P = new Set(); for (const k of ks) { const c = I[k] && CLIP.get(clipKey(gx(I[k].let ? I[k].ex : I[k].b, S.set.g))); if (c) P.add(c[0]); } [...P].slice(0, 5).forEach(p => bank(p).catch(() => { })); };

/* ============ effets sonores ============ */
/* Fabriqués ici, sans fichier. Au toucher, un vrai clic : un choc de quelques millièmes de seconde, trop court pour qu'on entende une note.
   Aux réponses, des petites notes qui s'enchaînent, dans le médium.
   Chaque son : [volume, écho, ...[brique, départ, hauteur, durée, force]] ; c = clic (hauteur relative à la famille choisie), n = note en Hz.
   La fin d'étape suit le rythme bulgare de la ratchenitsa : deux temps courts et un long (2 + 2 + 3). */
const CUES = {
  tap: [.6, 0, ['c', 0, 1, .06, 1]],
  pick: [.66, 0, ['c', 0, 1.1, .06, 1]],
  back: [.52, 0, ['c', 0, .82, .06, 1]],
  key: [.34, 0, ['c', 0, 1.25, .05, 1]],
  next: [.66, 0, ['c', 0, .92, .06, 1], ['c', .065, 1.2, .06, .6]],
  duo: [.2, .15, ['n', 0, 554, .16, .8], ['n', .07, 659, .24, 1]],
  good: [.26, .3, ['n', 0, 440, .2, .8], ['n', .085, 554, .2, .9], ['n', .17, 659, .45, 1]],
  bad: [.34, .1, ['n', 0, 370, .17, .9], ['n', .12, 294, .3, 1]],
  miss: [.32, .1, ['n', 0, 311, .2, 1]],
  done: [.27, .4, ['n', 0, 440, .22, .8], ['n', .13, 494, .22, .85], ['n', .26, 554, .3, .9], ['n', .455, 659, .8, 1], ['n', .455, 440, .7, .45]],
  unit: [.27, .5, ['n', 0, 440, .22, .8], ['n', .13, 494, .22, .8], ['n', .26, 554, .3, .85], ['n', .455, 554, .22, .85], ['n', .585, 659, .22, .9], ['n', .715, 740, .3, .9], ['n', .91, 659, 1.1, 1], ['n', .91, 554, 1, .6], ['n', .91, 440, 1, .6]]
};
/* familles de clics : [hauteur du corps en Hz, durée du corps en s, part de sec, volume] */
const CLICKS = { clavier: [370, .0045, 1.1, 1], souris: [640, .0022, .9, .95], bois: [430, .0075, .3, .75] };
const HZ = 22050;
function cook([vol, room, ...parts], [body, tau, dry, gain]) {
  const R = HZ, end = Math.max(...parts.map(p => p[1] + p[3])) + (room ? .2 : 0), N = Math.ceil(end * R), x = new Float32Array(N), y = new Float32Array(N), P = 2 * Math.PI / R;
  let seed = 7; const noise = () => (seed = seed * 16807 % 2147483647) / 1073741823 - 1;
  for (const [k, at, h, d, v] of parts) {
    let a = 0; const o = Math.round(at * R), M = Math.min(N - o, Math.ceil(d * R));
    for (let i = 0; i < M; i++) {
      const t = i / R; let w;
      if (k === 'c') { const f = 2 * Math.PI * body * h * t; w = (1 - Math.exp(-t / .0003)) * (Math.sin(f) * Math.exp(-t / tau) + .55 * Math.sin(1.83 * f) * Math.exp(-t / tau * 1.7) + .3 * Math.sin(2.9 * f) * Math.exp(-t / tau * 2.6) + dry * (.25 * Math.sin(4.7 * f) * Math.exp(-t / tau * 4) + .5 * noise() * Math.exp(-t / .0009))); }
      else { a += P * h; w = (1 - Math.exp(-t / .003)) * (.8 * Math.exp(-t / (d * .2)) + .2 * Math.exp(-t / (d * .5))) * (Math.sin(a) + .28 * Math.sin(2 * a) * Math.exp(-t / (d * .15)) + .08 * Math.sin(3 * a) * Math.exp(-t / (d * .08))); }
      x[o + i] += w * v * Math.min(1, (M - i) / 110);
    }
  }
  let p = 0, q = 0, top = 0; const c = 1 - Math.exp(-P * (parts[0][0] === 'c' ? 5500 : 2600)), E = [[.031, .3], [.053, .22], [.079, .16], [.113, .1], [.151, .06]].map(([t, g]) => [Math.round(t * R), g * room]);
  for (let i = 0; i < N; i++) {
    let w = x[i]; if (room) for (const [n, g] of E) if (i >= n) w += x[i - n] * g;
    p += c * (w - p); q += c * (p - q); y[i] = Math.tanh(q * .9); top = Math.max(top, Math.abs(y[i]));    // adouci en haut, un peu épaissi
  }
  if (parts[0][0] === 'c') vol *= gain;
  for (let i = 0; i < N; i++) y[i] *= vol / top * Math.min(1, (N - i) / 200);
  return y;
}
let AC = null; const BUF = {}, fxOn = () => S.set.fx !== false, fam = () => CLICKS[S.set.fx] ? S.set.fx : 'clavier', pcm = k => BUF[k + fam()] ??= cook(CUES[k], CLICKS[fam()]);
Object.keys(CUES).forEach((k, i) => setTimeout(() => fxOn() && pcm(k), 900 + i * 70));        // prêts avant le premier toucher, sans gêner l'affichage
const engine = () => AC ??= new (window.AudioContext || window.webkitAudioContext)();
setTimeout(() => { try { if (fxOn()) engine(); } catch { } }, 700);                               // le moteur met du temps à démarrer : on le prépare avant le premier toucher
function fx(name) {
  if (!fxOn()) return;
  try {
    engine(); if (AC.state !== 'running') AC.resume();
    const d = pcm(name), b = AC.createBuffer(1, d.length, HZ), o = AC.createBufferSource();
    b.getChannelData(0).set(d); o.buffer = b; o.connect(AC.destination); o.start();
  } catch { }
}
document.addEventListener('visibilitychange', () => { if (document.hidden && AC?.state === 'running') AC.suspend(); });
/* la voix laisse d'abord passer l'effet, et se tait si on est déjà ailleurs */
function later(text, ms, btn) {
  hush(); const me = turn, c = cur, was = c?.done;
  if (!fxOn()) return say(text, 0, btn);
  setTimeout(() => { if (me === turn && c === cur && c?.done === was) say(text, 0, btn); }, ms);
}
/* le son de chaque bouton ; la voix, le micro et les corrections ont déjà le leur */
function cue(a, d, before) {
  const q = ses?.q?.[ses.i];
  if (['say', 'mic', 'self', 'pair'].includes(a) || ses?.over && ['next', 'check', 'dunno', 'teststop'].includes(a)) return;   // la mélodie de fin joue seule
  if (q && q !== before) return fx('next');                                  // une nouvelle question vient d'arriver
  if (a === 'check') return q?.k === 'say' ? fx('tap') : undefined;
  fx({ pick: 'pick', tile: 'pick', key: 'key', untile: 'back', shut: 'back', quit: 'back', leave: 'back' }[a] || 'tap');
}

/* ============ rappel quotidien (site installable seulement) ============ */
/* Un petit serveur (dossier rappel/) réveille l'appareil à l'heure choisie ; le texte est écrit sur place par sw.js. Réglage propre à l'appareil, hors sauvegarde. */
const REM = { srv: WEB && document.documentElement.dataset.rappel || '', can: 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window, busy: false };
const rem = () => ({ on: false, h: '19:00', ...LS.get('haide.rappel') }), zone = () => Intl.DateTimeFormat().resolvedOptions().timeZone || 'Europe/Paris', hTxt = h => h.replace(':', ' h ');
async function remCall(method, path, body) { const r = await fetch(REM.srv + path, { method, body: body && JSON.stringify(body), signal: AbortSignal.timeout?.(12000) }); if (!r.ok) throw Error(r.status); return r.json(); }
async function remPut(r) {
  const reg = await navigator.serviceWorker.ready; let s = await reg.pushManager.getSubscription();
  if (!s) { const { cle } = await remCall('GET', '/cle'); s = await Promise.race([reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: Uint8Array.from(atob(cle.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0)) }), new Promise((_, no) => setTimeout(() => no(Error('trop long')), 6e4))]); }
  const { endpoint, keys } = s.toJSON(), id = r.id || [...crypto.getRandomValues(new Uint8Array(16))].map(x => x.toString(16).padStart(2, '0')).join('');
  await remCall('PUT', '/rappel/' + id, { endpoint, p256dh: keys.p256dh, auth: keys.auth, h: r.h, tz: zone() });
  LS.set('haide.rappel', { on: true, h: r.h, id, tz: zone(), at: Date.now() }); await remState();
}
async function remState() {
  const r = rem(); if (!REM.srv || !r.on || !window.caches) return; const T = day(), due = {};
  for (let i = 0; i < 8; i++) due[T + i] = Object.keys(S.w).filter(k => I[k] && S.w[k][1] <= T + i).length;
  await (await caches.open('haide-rappel')).put('etat', new Response(JSON.stringify({ ...r, due, fait: dayTot(T)[3] ? T : 0, srv: REM.srv }))).catch(() => { });
}
async function remSet(on) {
  if (REM.busy || on === rem().on) return;
  if (on && await Notification.requestPermission() !== 'granted') return remDraw();
  REM.busy = true; remDraw();
  try {
    if (on) { await remPut(rem()); toast(`C’est réglé : un rappel chaque jour à ${hTxt(rem().h)}.`); }
    else {
      const r = rem(); LS.set('haide.rappel', { on: false, h: r.h }); await (await (await navigator.serviceWorker.ready).pushManager.getSubscription())?.unsubscribe();
      await caches.delete('haide-rappel'); if (r.id) await remCall('DELETE', '/rappel/' + r.id).catch(() => { });      // sans réseau, le serveur l'apprendra au prochain envoi
    }
  } catch { if (on) toast('Le rappel n’a pas pu être réglé. Vérifie ta connexion et réessaie.'); }
  REM.busy = false; remDraw();
}
async function remHour(h) { const r = rem(); if (!r.on || h === r.h) return; try { await remPut({ ...r, h }); toast(`Rappel réglé à ${hTxt(h)}.`); } catch { toast('L’heure n’a pas pu être changée. Vérifie ta connexion et réessaie.'); remDraw(); } }
function remHtml() {
  if (!REM.srv) return ''; const r = rem(), no = REM.can && Notification.permission === 'denied', on = r.on && REM.can && !no;
  return `<div class="set" id="rem"><b>Rappel pour réviser</b>${!REM.can ? `<span class="mut">${!ME.ios ? 'Ce navigateur ne gère pas les rappels. Ouvre l’appli dans Chrome.' : ME.app ? 'Il faut une version plus récente d’iOS (16.4 ou plus) pour recevoir les rappels.' : 'Sur iPhone, installe d’abord l’appli sur ton écran d’accueil (bouton plus bas), puis ouvre-la depuis là.'}</span>`
    : `<div class="seg">${[[1, 'chaque jour'], [0, 'coupé']].map(([v, t]) => `<button class="chip" data-a="rem" data-v="${v}" aria-pressed="${on === !!v}" ${REM.busy ? 'disabled' : ''}>${t}</button>`).join('')}</div>
    ${on ? `<label class="hr">À quelle heure ?<input type="time" id="remh" value="${r.h}" required></label>` : ''}
    <span class="mut">${REM.busy ? 'Un instant… La première fois, ça peut prendre une demi-minute.' : no ? 'Les notifications de Haïdé sont bloquées sur cet appareil. Autorise-les dans ses réglages, puis reviens ici.' : 'Une seule notification par jour, même quand l’appli est fermée.'}</span>`}</div>`;
}
const remDraw = () => { const e = $('#rem'); if (e) e.outerHTML = nb(remHtml()); };

/* ============ site installable : hors connexion, installation, sauvegarde ============ */
const ME = { ios: /iPhone|iPad|iPod/.test(navigator.userAgent) || navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1, app: matchMedia('(display-mode: standalone)').matches || navigator.standalone === true, ask: null };
const packs = () => Object.keys(VOIX.p), offline = { n: 0, busy: false };
async function countOffline() { if (!WEB || !window.caches) return; const c = await caches.open('haide-voix'), k = new Set((await c.keys()).map(r => r.url)); offline.n = packs().filter(p => k.has(new URL(packUrl(p), location).href)).length; }
async function getAll() {
  if (offline.busy) return; offline.busy = true; const lab = () => { const b = $('[data-a=getall]'); if (b) b.textContent = `Téléchargement… ${offline.n} sur ${packs().length}`; };
  try { const c = await caches.open('haide-voix'); offline.n = 0; for (const p of packs()) { lab(); if (!await c.match(packUrl(p))) await c.add(packUrl(p)); offline.n++; } toast('Tout est sur ton téléphone. L’appli parle même sans réseau.'); }
  catch { toast('Téléchargement interrompu. Réessaie avec une bonne connexion.'); }
  offline.busy = false; if ($('[data-a=getall]')) settings();
}
if (WEB) {
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); ME.ask = e; if (!ses && dlg && !dlg.open) route(); });
  addEventListener('appinstalled', () => { ME.app = true; ME.ask = null; if (!ses) route(); });
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => { });
  navigator.storage?.persist?.().catch(() => { });
}
const install = () => ME.ios ? sheet('Mettre l’appli sur ton écran', '<ol class="tip" style="padding-left:20px"><li>Ouvre cette page dans <b>Safari</b>.</li><li>Touche le bouton <b>Partager</b> (le carré avec une flèche vers le haut).</li><li>Choisis <b>Sur l’écran d’accueil</b>, puis <b>Ajouter</b>.</li></ol><p>Fais-le avant de commencer : l’appli de l’écran d’accueil a sa propre progression, à part de celle de Safari.</p>')
  : ME.ask ? ME.ask.prompt() : sheet('Mettre l’appli sur ton écran', '<ol class="tip" style="padding-left:20px"><li>Ouvre cette page dans <b>Chrome</b>.</li><li>Touche le menu <b>⋮</b> en haut à droite.</li><li>Choisis <b>Ajouter à l’écran d’accueil</b>, puis <b>Installer</b>.</li></ol>');
async function backup() {
  const f = new File([pack(S)], `haide-progression-${new Date().toISOString().slice(0, 10)}.txt`, { type: 'text/plain' });
  if (navigator.canShare?.({ files: [f] }) && matchMedia('(pointer:coarse)').matches) { try { await navigator.share({ files: [f] }); return; } catch (e) { if (e.name === 'AbortError') return; } }
  const a = document.createElement('a'); a.href = URL.createObjectURL(f); a.download = f.name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 9e3);
}
const okSave = r => r && r.v === 1 && typeof r.ep === 'number' && r.set && typeof r.w === 'object' && typeof r.l === 'object' && typeof r.d === 'object' && Object.values(r.w).every(w => Array.isArray(w) && w.length === 5 && w.every(Number.isFinite)) && Object.values(r.l).every(l => Array.isArray(l) && l.every(Number.isFinite)) && Object.values(r.d).every(d => d && Object.values(d).every(v => Array.isArray(v) && v.every(Number.isFinite)));
async function restore(file) {
  let r = null; try { r = JSON.parse(await file.text()); } catch { }
  if (!okSave(r)) return toast('Ce fichier n’est pas une sauvegarde de Haïdé.');
  r.ep = S.ep; const g = ['m', 'f'].includes(r.set.g) ? r.set.g : S.set.g; S = merge(S, { ...r, set: S.set, st: 0 }); if (!S.set.sk?.length && Array.isArray(r.set.sk)) { S.set.sk = r.set.sk.filter(id => UN[id]); if (LV[r.set.lv]) S.set.lv = r.set.lv; S.st = Date.now(); } S.set.g ??= g; save(); if (dlg.open) dlg.close(); route(); toast('Progression récupérée.');
}

const sndB = (s, big) => `<button class="snd" data-a="say" data-s="${esc(s)}" aria-label="Écouter">${ic('snd')}</button>` + (big ? `<button class="snd" data-a="say" data-slow="1" data-s="${esc(s)}" aria-label="Écouter lentement">lent</button>` : '');

/* reconnaissance vocale */
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
let micOff = !SR || LS.get('haide.nomic') === day(), rec = null;

/* ============ broderie et cordon ============ */
/* a >= b >= 0 : distances au centre, d = a + b. 1 = fil principal, 2 = second fil */
const MOT = [
  (a, b, d) => d === 7 || d === 5 && b ? 1 : d < 3 ? 1 : d === 4 && !b ? 2 : 0,
  (a, b, d) => a === b && a < 6 || (a === 7 && b < 2) || (d === 7 && b > 1) ? 1 : b === 0 && a < 6 ? 2 : 0,
  (a, b, d) => a < 6 && d > 5 && d < 8 ? 1 : d === 4 ? 2 : d < 2 ? 1 : a === 7 && b === 0 ? 2 : 0,
  (a, b, d) => (a - b < 2 && a < 6 && d > 1) ? 1 : b === 0 && a > 2 && a < 7 ? 2 : a === 7 && b === 3 ? 1 : 0,
  (a, b, d) => d === 8 || d === 9 && b > 2 ? 1 : d === 6 && b ? 2 : d < 4 && d !== 2 ? 1 : 0,
  (a, b, d) => b < 2 && a < 7 && a > 1 ? 1 : a === 4 && b < 5 ? 1 : a === b && a > 4 ? 2 : d < 2 ? 2 : 0,
  (a, b, d) => a === 6 && b < 5 || a === 5 && b === 5 ? 1 : a === 3 && b < 3 ? 2 : d === 0 || d === 2 && b ? 1 : a === 4 && b === 4 ? 1 : 0,
  (a, b, d) => d === 7 || d === 3 ? 1 : a === b && a < 5 && a > 1 ? 2 : a === 7 ? (b === 2 ? 1 : 0) : 0,
  (a, b, d) => a - b === 3 && a < 8 ? 1 : a === b && a < 7 ? 1 : d < 3 ? 2 : b === 0 && a > 5 ? 2 : 0,
  (a, b, d) => a * a + b * b > 30 && a * a + b * b < 46 ? 1 : a * a + b * b < 6 ? 1 : a * a + b * b > 12 && a * a + b * b < 19 ? 2 : 0,
  (a, b, d) => a < 7 && b < 3 && a > 2 && a - b > 1 && !(a === 4 && b === 0) ? 1 : d < 2 || a === 4 && b === 4 ? 2 : a === 5 && b === 5 ? 1 : 0,
  (a, b, d) => d === 9 || d === 10 ? 1 : d === 6 ? 1 : d === 4 && b ? 2 : d < 2 ? 1 : 0,
  (a, b, d) => a === 7 && b % 2 ? 1 : a === 5 && b < 6 && b !== 1 ? 1 : a === 3 && b === 0 || a === b && a < 4 ? 2 : 0,
  (a, b, d) => b === 0 && a < 8 || b === 1 && a > 4 && a < 7 ? 1 : a === b && a > 1 && a < 6 ? 2 : d === 7 && b === 3 ? 1 : a === 5 && b === 4 ? 2 : 0,
  (a, b, d) => d === 7 || a === b && a < 7 ? 1 : d === 5 && b === 1 ? 2 : a === 7 && b < 2 ? 2 : b === 0 && a < 4 ? 1 : 0
];
/* r : quarts brodés par l'élève (0 à 4) ; de r à q : validés par son niveau, en rose ; le reste en points pâles */
function motif(i, q = 4, r = q) {
  const p = ['', '', '', ''];
  for (let y = -7; y <= 7; y++) for (let x = -7; x <= 7; x++) {
    const X = Math.abs(x), Y = Math.abs(y), v = MOT[i % MOT.length](Math.max(X, Y), Math.min(X, Y), X + Y); if (!v) continue;
    const z = y < 0 ? (x < 0 ? 0 : 1) : (x >= 0 ? 2 : 3);
    p[z < r ? v : z < q ? 3 : 0] += `M${x + 7.14} ${y + 7.14}l.72.72m0-.72l-.72.72`;
  }
  return `<svg class="mo" viewBox="0 0 15 15" aria-hidden="true" fill="none" stroke-width=".4" stroke-linecap="round"><path d="${p[0]}" stroke="var(--m0,transparent)"/><path d="${p[1]}" stroke="currentColor"/><path d="${p[2]}" stroke="var(--m2,currentColor)"/>${p[3] ? `<path d="${p[3]}" stroke="var(--m3,currentColor)"/>` : ''}</svg>`;
}
/* cordon de martenitsa : deux fils, rouge et blanc, torsadés le long du chemin */
function cord(box) {
  const svg = $('.cord', box), R = box.getBoundingClientRect(); if (!R.width) return;
  const P = [[R.width / 2, -4], ...$$('.o', box).map(e => { const r = e.getBoundingClientRect(); return [r.left + r.width / 2 - R.left, r.top + r.height / 2 - R.top]; }), [R.width / 2, R.height + 24]];
  const pts = []; for (let i = 0; i < P.length - 1; i++) { const [x0, y0] = P[i], [x1, y1] = P[i + 1], m = (y0 + y1) / 2; for (let k = 0; k < 40; k++) { const t = k / 40, u = 1 - t; pts.push([u * u * u * x0 + 3 * u * u * t * x0 + 3 * u * t * t * x1 + t * t * t * x1, u * u * u * y0 + 3 * u * u * t * m + 3 * u * t * t * m + t * t * t * y1]); } }
  const d = ['', '']; let n = 0, acc = 0;
  for (let i = 1; i < pts.length; i++) {
    const [ax, ay] = pts[i - 1], [bx, by] = pts[i], L = Math.hypot(bx - ax, by - ay) || 1; acc += L; if (acc < 6.5) continue; acc = 0;
    const tx = (bx - ax) / L, ty = (by - ay) / L, w = 5.5, h = 4.5;
    d[n++ % 2] += `M${(bx - ty * w - tx * h).toFixed(1)} ${(by + tx * w - ty * h).toFixed(1)}L${(bx + ty * w + tx * h).toFixed(1)} ${(by - tx * w + ty * h).toFixed(1)}`;
  }
  svg.innerHTML = `<g fill="none" stroke-linecap="round"><path d="${d.join('')}" stroke="var(--line)" stroke-width="9"/><path d="${d[0]}" stroke="#c4152f" stroke-width="6.500"/><path d="${d[1]}" stroke="#fff" stroke-width="6.500"/></g>`;
}
const cordRO = new ResizeObserver(es => es.forEach(e => cord(e.target)));

/* ============ écrans ============ */
const TABS = [['parcours', 'Parcours', 'path'], ['themes', 'Thèmes', 'themes'], ['reviser', 'Réviser', 'rev'], ['expressions', 'Expressions', 'expr'], ['progres', 'Progrès', 'prog']];
const nb = h => h.replace(/ ([?!»])/g, '\u00a0$1').replace(/« /g, '«\u00a0').replace(/([a-zé»]) :/g, '$1\u00a0:');
const plur = (n, s, p) => `${n} ${n > 1 ? (p || s + 's') : s}`;
const inDays = n => n <= 0 ? 'aujourd’hui' : n === 1 ? 'demain' : `dans ${n} jours`;
function wrow(k, o = {}) {
  const it = I[k], w = o.plain ? null : S.w[k], s = o.plain ? 0 : lvl(k);
  if (it.let) return `<div class="wr">${sndB(it.ex)}<div>${bgSpan(it.b)}<span class="fr">${esc(it.f)}, ${esc(it.n)}</span></div><span class="st s${s}">${['', 'en cours', 'acquis'][s]}</span></div>`;
  return `<div class="wr">${sndB(it.b)}<div>${bgSpan(it.b)}${phLine(it.b)}<span class="fr">${esc(fr(it))}</span>${it.n ? `<span class="nt">${esc(it.n)}</span>` : ''}</div><span class="st s${s}">${o.due && w ? inDays(w[1] - day()) : o.err && w ? plur(w[3], 'erreur') : w && guess(w) ? 'à vérifier' : ['', 'en cours', 'acquis'][s]}</span></div>`;
}
const wlist = (ks, o) => `<div class="ws">${ks.map(k => wrow(k, o)).join('')}</div>`;

const PAGES = {
  parcours() {
    const n = nextL(), t = dayTot(day()), g = S.set.goal, due = dueKs().length, sk = streak();
    return `<section class="hero"><div class="in">${motif(4)}
      <div class="bar"><span>${ic('fire')}${sk ? plur(sk, 'jour') + ' de suite' : 'Série : 0 jour'}</span><button class="gear" data-a="settings" aria-label="Réglages">${ic('gear')}</button></div>
      <h1 lang="bg">Хайде!</h1>
      <p>${n ? `« Allez ! » Prochaine étape : ${esc(n.t)}.` : 'Parcours terminé. Place à la vraie vie, et aux révisions.'}</p>
      ${n ? `<button class="btn w" data-a="start" data-l="${n.id}">${Object.keys(S.l).length ? 'Continuer' : 'Commencer'}</button>` : `<button class="btn w" data-a="go" data-t="reviser">Réviser</button>`}
      </div></section>
      <div class="in"><div class="goal"><span>${t[0] >= g ? 'Objectif du jour atteint' : 'Objectif du jour'}</span><span>${t[0]} / ${g} points</span><div class="track"><i style="width:${Math.min(100, t[0] / g * 100)}%"></i></div></div>
      ${due ? `<button class="txt" data-a="go" data-t="reviser">${plur(due, 'mot')} à revoir aujourd’hui</button>` : ''}${S.set.sk ? '' : '<button class="txt" data-a="levels">Tu as déjà des bases ? Trouve ton niveau</button>'}</div>
      ${WEB && !ME.app && !LS.get('haide.noinst') ? `<div class="in"><div class="inst"><span><b>Garde-la sous la main</b>Installe Haïdé sur ton écran d’accueil, elle s’ouvre comme une vraie appli.</span><button class="btn" data-a="install">Installer</button><button class="txt" data-a="noinst">Plus tard</button></div></div>` : ''}
      ${UNITS.map((u, ui) => {
        const cur = n?.u === u;
        return `<section class="unit${cur ? ' cur' : ''}" id="u-${u.id}"><header><div class="in">${motif(ui)}<span lang="bg">${esc(B(u.bg))}</span><h2>${esc(u.t)}</h2>
          <div class="lk"><button data-a="tip" data-u="${u.id}">${ic('bulb')}Le truc à savoir</button><button data-a="words" data-u="${u.id}">${ic('list')}Mots</button></div></div></header>
          <div class="in path"><svg class="cord" aria-hidden="true"></svg>${u.ls.map((l, i) => {
          const d = done(l), p = S.l[l.id], now = n === l, me = real(l);
          return `<button class="node${me ? ' done' : d ? ' lvl' : now ? ' now' : ''}${sewn.has(l.id) ? ' cousu' : ''}" data-a="lesson" data-l="${l.id}"><span class="o">${d ? ic('ok') : l.dlg ? ic('expr') : i + 1}</span><span><b>${esc(l.t)}</b><small>${p?.[0] ? `Fait, ${p[1]} % de justes` : d ? 'Validé par ton niveau' : l.dlg ? 'Mise en situation' : plur(l.ks.length + l.lk.length, l.lk.length ? 'signe' : 'mot')}</small></span></button>`;
        }).join('')}</div></section>`;
      }).join('')}`;
  },
  themes() {
    return `<div class="in pg"><h1>Thèmes</h1><p class="lede">Un voyage, un rendez-vous, une course à faire ? Va droit au vocabulaire utile. Chaque thème s’ouvre sans suivre l’ordre du parcours.</p><div class="ths">${THEMES.map((t, i) => {
      const a = t.ks.filter(k => lvl(k) === 2).length, s = t.ks.filter(k => lvl(k)).length;
      return `<button class="th" data-a="go" data-t="theme-${t.id}">${motif(i + 3)}<b>${esc(t.t)}</b><span lang="bg">${esc(B(t.bg))}</span><small>${s ? `${s} vus sur ${t.ks.length}` : t.ks.length + ' mots'}${a ? `, ${a} acquis` : ''}</small></button>`;
    }).join('')}</div></div>`;
  },
  reviser() {
    const due = dueKs(), hard = hardKs(), all = Object.keys(S.w).filter(k => I[k]), by = [1, 2, 3, 4, 5, 6].map(b => all.filter(k => S.w[k][0] === b).length), mx = Math.max(...by, 1);
    const nx = all.map(k => S.w[k][1]).filter(d => d > day()).sort((a, b) => a - b)[0];
    return `<div class="in pg"><h1>Réviser</h1><p class="lede">C’est la répétition espacée. Tu réussis un mot : il revient de plus en plus tard. Tu te trompes : il repart au début et revient demain.</p>
      <div class="due">${motif(7)}<strong>${due.length}</strong><span>${due.length ? (due.length > 1 ? 'mots à revoir aujourd’hui' : 'mot à revoir aujourd’hui') : all.length ? `mot à revoir. ${nx ? 'Prochain rendez-vous ' + inDays(nx - day()) + '.' : ''}` : 'mot pour l’instant. Fais une première leçon, ils arriveront ici tout seuls.'}</span>
      ${due.length ? `<button class="btn w" data-a="review">Réviser ${due.length > 20 ? 'les 20 premiers' : 'maintenant'}</button>` : ''}</div>
      <h2>Où en sont tes mots</h2><p class="mut" style="margin-bottom:10px">Combien de mots reviennent après chaque délai. Plus ils descendent, mieux tu les sais. À partir d’une semaine, je les compte comme acquis.</p><div class="rows">${by.map((n, i) => `<div><span>${['1 jour', '3 jours', '1 semaine', '2 semaines', '5 semaines', '3 mois'][i]}</span><i class="${n ? '' : 'z'}" style="width:${n / mx * 100}%"></i><b>${n}</b></div>`).join('')}</div>
      <h2>Tes erreurs</h2>${hard.length ? `<button class="btn l" data-a="hard" style="width:100%">Retravailler mes erreurs</button>${wlist(hard.slice(0, 30), { err: 1 })}` : '<p class="mut">Aucune pour l’instant. Chaque mot raté pendant un exercice s’ajoutera ici.</p>'}
      ${all.length ? `<h2>À venir</h2>${wlist(all.filter(k => S.w[k][1] > day()).sort((a, b) => S.w[a][1] - S.w[b][1]).slice(0, 15), { due: 1 })}` : ''}</div>`;
  },
  expressions() {
    const cs = Object.keys(EXPR), c = cs.includes(PAGES.xc) ? PAGES.xc : cs[0];
    return `<div class="in pg"><h1>Expressions</h1><p class="lede">Ce que les gens disent pour de vrai, avec le mot à mot et le bon moment pour le placer.</p>
      <div class="scroll">${cs.map(x => `<button class="chip" data-a="xcat" data-c="${esc(x)}" aria-pressed="${x === c}">${esc(x)}</button>`).join('')}</div>
      <button class="btn l" data-a="xquiz" style="width:100%;margin-top:10px">Me tester sur les expressions</button>
      ${XP.filter(x => x.c === c).map(x => `<article class="xp">${sndB(x.b)}<div><div><h3 lang="bg">${esc(B(x.b))}</h3>${phLine(x.b)}</div><p class="mean">${esc(x.f)}</p><p class="mut">Mot à mot : ${esc(x.lit)}</p><p>${esc(x.when)}</p>
        <button class="ex" data-a="say" data-s="${esc(x.ex)}">${bgSpan(x.ex)}<span class="mut">${esc(x.exf)}</span></button>
        <span class="reg">${{ partout: 'À dire partout', familier: 'Entre amis seulement', sec: 'Sec, à manier avec prudence' }[x.reg]}</span>
        ${S.w[x.k] ? `<span class="st s${lvl(x.k)}">Dans tes révisions</span>` : `<button class="txt" data-a="xadd" data-k="${esc(x.k)}">Ajouter à mes révisions</button>`}</div></article>`).join('')}</div>`;
  },
  progres() {
    const seen = VOC.filter(i => S.w[i.k]).length, ok = VOC.filter(i => lvl(i.k) === 2).length, tot = Object.keys(S.d).reduce((a, d) => { const t = dayTot(d); return [a[0] + t[1], a[1] + t[2]]; }, [0, 0]);
    const T = day(), dow = (new Date().getDay() + 6) % 7, st = T - dow - 28, f = PAGES.wf || 'vus', q = norm(PAGES.wq || '');
    const L = VOC.filter(i => (q ? norm(i.b).includes(q) || norm(i.f).includes(q) || plain(latin(i.b)).includes(plain(q)) : f === 'vus' ? S.w[i.k] : f === 'acquis' ? lvl(i.k) === 2 : f === 'neufs' ? !S.w[i.k] : true));
    return `<div class="in pg"><h1>Ta broderie</h1><p class="lede">Un motif par unité. Chaque étape terminée en brode un morceau.</p>
      <div class="cloth">${UNITS.map((u, i) => motif(i, quarts(u, done), quarts(u, real))).join('')}</div>
      ${UNITS.some(u => u.ls.some(l => done(l) && !real(l))) ? `<p class="leg"><span><i></i>Fait par toi : <b>${plur(ORDER.filter(real).length, 'étape')}</b></span><span class="lvl"><i></i>Validé par ton niveau : <b>${plur(ORDER.filter(l => done(l) && !real(l)).length, 'étape')}</b></span></p>` : ''}
      <div class="nums"><div><b>${streak()}</b>${streak() > 1 ? 'jours de suite' : 'jour de suite'}</div><div><b>${seen}</b>mots vus</div><div><b>${ok}</b>acquis</div><div><b>${tot[0] + tot[1] ? Math.round(tot[0] / (tot[0] + tot[1]) * 100) + '%' : '–'}</b>de justes</div></div>
      <h2>Tes cinq dernières semaines</h2><div class="cal">${['L', 'M', 'M', 'J', 'V', 'S', 'D'].map(x => `<span class="mut" style="text-align:center">${x}</span>`).join('')}${Array.from({ length: 35 }, (_, i) => { const d = st + i, t = dayTot(d); return `<i class="${d > T ? 'f' : t[0] >= S.set.goal ? 'a2' : t[0] ? 'a1' : ''}${d === T ? ' t' : ''}">${d > T ? '' : new Date(d * 864e5).getUTCDate()}</i>`; }).join('')}</div>
      <h2>Ce que tu sais faire</h2><ul class="can">${UNITS.map(u => { const y = u.ls.every(done), me = u.ls.every(real); return `<li class="${me ? 'me' : y ? 'lvl' : 'no'}">${ic(y ? 'ok' : 'dot')}<span>${esc(u.can[0].toUpperCase() + u.can.slice(1))}${y && !me ? '<small>Validé par ton niveau</small>' : ''}</span></li>`; }).join('')}</ul>
      <h2>Tous les mots</h2><input class="field" id="wq" type="search" placeholder="Chercher en français ou en bulgare" value="${esc(PAGES.wq || '')}" aria-label="Chercher un mot">
      <div class="scroll">${[['vus', 'Déjà vus'], ['acquis', 'Acquis'], ['neufs', 'Pas encore vus'], ['tous', 'Tous']].map(([k, t]) => `<button class="chip" data-a="wf" data-f="${k}" aria-pressed="${k === f && !q}">${t}</button>`).join('')}</div>
      <div id="wl">${wl(L)}</div></div>`;
  }
};
const wl = L => (L.length ? wlist(L.slice(0, PAGES.wn || 40).map(i => i.k)) : '<p class="mut" style="padding:14px 0">Aucun mot ici pour l’instant.</p>') + (L.length > (PAGES.wn || 40) ? `<button class="btn l" data-a="more" style="width:100%">Voir plus (${L.length - (PAGES.wn || 40)})</button>` : '');
function themePage(t) {
  const i = THEMES.indexOf(t), dl = t.u.filter(r => UN[r]).flatMap(r => UN[r].ls.filter(l => l.dlg));
  return `<section class="hero th1"><div class="in">${motif(i + 3)}<div class="bar" style="margin-bottom:12px"><button data-a="go" data-t="themes" aria-label="Retour aux thèmes">${ic('back')}Thèmes</button></div><h1 style="font-size:54px;line-height:.95;max-width:6.5em">${esc(t.t)}</h1><p lang="bg">${esc(B(t.bg))}</p></div></section>
    <div class="in"><div class="modes"><button class="btn" data-a="theme" data-t="${t.id}" data-m="mix">S’entraîner</button>${t.drill ? `<button class="btn l full" data-a="drill">Prix à l’oreille, sans fin</button>` : ''}<button class="btn l" data-a="theme" data-t="${t.id}" data-m="ear">Écouter</button><button class="btn l" data-a="theme" data-t="${t.id}" data-m="say">Parler</button><button class="btn l" data-a="theme" data-t="${t.id}" data-m="write">Écrire</button><button class="btn l" data-a="theme" data-t="${t.id}" data-m="new">Mots nouveaux</button></div>
    ${dl.length ? `<h2>${dl.length > 1 ? 'Conversations' : 'Conversation'}</h2><div class="modes">${dl.map(l => `<button class="btn l full" data-a="start" data-l="${l.id}">${ic(real(l) ? 'ok' : 'expr')}${esc(l.t)}</button>`).join('')}</div><h2>Les mots</h2>` : ''}
    ${wlist(t.ks)}</div>`;
}
let tab = '';
function route() {
  const h = location.hash.slice(1), v = $('#view'), th = h.startsWith('theme-') && THEMES.find(t => 'theme-' + t.id === h);
  const id = th ? 'themes' : PAGES[h] && TABS.some(t => t[0] === h) ? h : 'parcours', key = th ? h : id, y = key === tab ? scrollY : 0;
  cordRO.disconnect(); v.innerHTML = nb(th ? themePage(th) : PAGES[id]()); const d = dueKs().length;
  if (key !== tab) { const ix = k => TABS.findIndex(t => t[0] === (k.startsWith('theme-') ? 'themes' : k)) + (k.startsWith('theme-') ? .5 : 0); enter(tab ? Math.sign(ix(key) - ix(tab)) * 26 : 0); }
  $('#nav').innerHTML = TABS.map(([k, t, i]) => `<button data-a="go" data-t="${k}" ${k === id ? 'aria-current="page"' : ''}>${ic(i)}${t}${k === 'reviser' && d ? `<span class="badge">${d > 99 ? '99+' : d}</span>` : ''}</button>`).join('');
  $$('.path').forEach(p => cordRO.observe(p));
  if (id === 'parcours' && sewn.size) { const n = $$('.node.cousu').pop(); sewn.clear(); if (n) { tab = key; n.scrollIntoView({ block: 'center' }); return; } }
  if (key !== tab && id === 'parcours' && ORDER.some(done)) { const n = $('.node.now'); if (n && n.offsetTop) { tab = key; scrollTo(0, 0); return; } }
  tab = key; scrollTo(0, y);
}
const go = t => { if (location.hash.slice(1) === t) { tab = ''; route(); } else location.hash = t; };
addEventListener('hashchange', () => { if (!ses) route(); });

/* feuille du bas */
const dlg = $('#sheet');
function sheet(title, html) { const was = dlg.open && $('.shh h2', dlg)?.textContent, y = was && dlg.scrollTop; dlg.innerHTML = `<div class="shh"><h2>${title}</h2><button data-a="shut" aria-label="Fermer">${ic('x')}</button></div><div class="shb">${nb(html)}</div>`; if (!dlg.open) dlg.showModal(); const same = was === $('.shh h2', dlg).textContent; if (was) dlg.scrollTop = same ? y : 0; if (was && !same) anim($('.shb', dlg), side(26)); }
dlg.addEventListener('click', e => { if (e.target === dlg) { dlg.close(); fx('back'); } });
const tipHtml = u => `<div class="tip">${u.tip}</div>`;

function settings(first) {
  const s = S.set, seg = (k, os) => `<div class="seg">${os.map(([v, t]) => `<button class="chip" data-a="opt" data-k="${k}" data-v='${JSON.stringify(v)}' aria-pressed="${(k === 'fx' ? fxOn() && fam() : s[k]) === v}">${t}</button>`).join('')}</div>`;
  sheet(first ? 'Avant de commencer' : 'Réglages', `
    <div class="set"><b>En parlant de toi, tu accordes au…</b>${seg('g', [['m', 'masculin'], ['f', 'féminin']])}<span class="mut">Le bulgare change beaucoup de mots : ${esc(acc("гла'ден"))} / ${esc(acc("гла'дна"))} (« affamé / affamée »).</span></div>
    <div class="set"><b>Objectif par jour</b>${seg('goal', [[20, '5 min'], [40, '10 min'], [80, '20 min']])}</div>
    ${first ? '' : remHtml()}
    ${first ? `<button class="btn" data-a="levels" data-first="1" ${s.g ? '' : 'disabled'}>Continuer</button>` : `
    <div class="set"><b>Ton niveau${s.lv >= 0 && LV[s.lv] ? ` : ${LV[s.lv].t.toLowerCase()}` : ''}</b><button class="btn l" data-a="levels">Changer de niveau ou passer le test</button></div>
    <div class="set"><b>Prononciation écrite à la française</b>${seg('tr', [[true, 'affichée'], [false, 'masquée']])}<span class="mut">Masque-la dès que tu lis bien le cyrillique, tu progresseras plus vite.</span></div>
    <div class="set"><b>Vitesse de la voix</b>${seg('slow', [[.7, 'lente'], [.9, 'posée'], [1.05, 'réelle']])}<button class="btn l" data-a="say" data-s="До'бър ден! Мо'же ли едно' кафе'?">${ic('snd')}Tester la voix</button></div>
    <div class="set"><b>Clics et effets sonores</b>${seg('fx', [['clavier', 'clavier'], ['souris', 'souris'], ['bois', 'bois'], [false, 'coupés']])}</div>
    ${WEB ? `<div class="set"><b>Sans réseau</b>${offline.n >= packs().length ? '<span class="mut">Tous les sons sont sur cet appareil. L’appli marche en avion, en montagne, partout.</span>' : `<button class="btn l" data-a="getall">Télécharger tous les sons (9 Mo)</button><span class="mut">À faire avant de partir : l’appli parlera même sans connexion.</span>`}</div>
    ${ME.app ? '' : '<div class="set"><b>Sur ton écran d’accueil</b><button class="btn l" data-a="install">Installer l’appli</button></div>'}
    <div class="set"><b>Apprendre à deux</b><button class="btn l" data-a="share">Envoyer l’appli à quelqu’un</button><span class="mut">Chacun garde sa propre progression.</span></div>
    <div class="set"><b>Ta progression</b><span class="mut">Elle reste sur cet appareil, sans compte. Garde une copie si tu changes de téléphone.</span><div class="duo"><button class="btn l" data-a="backup">Sauvegarder</button><button class="btn l" data-a="restore">Récupérer</button></div></div>` : ''}
    ${WEB ? '' : `<p class="mut">${{ sync: 'Ta progression est enregistrée sur ton compte : tu la retrouves sur tous tes appareils.', local: 'Ta progression est enregistrée sur cet appareil.', erreur: 'La dernière sauvegarde sur ton compte a échoué. Rien n’est perdu sur cet appareil.' }[cloud.state]}</p>`}
    <button class="txt" data-a="reset">Remettre ma progression à zéro</button>`}`);
}

/* ============ fabrique de questions ============ */
let ses = null, cur = {};
const core = f => new Set(gx(f, 'm').toLowerCase().replace(/\(.*?\)/g, '').split(/[,/:]/).map(x => norm(x)).filter(Boolean));
const clash = (a, b) => { const A = core(a.f); return [...core(b.f)].some(x => A.has(x)); };
function others(it, n, pool) {
  const src = it.let ? Object.values(I).filter(i => i.let) : it.src === 'x' ? Object.values(I).filter(i => i.src === 'x') : null, P = new Set(pool), L = nw(it), q = /\?/.test(it.b), out = [];
  const c = (src || VOC).filter(o => o.k !== it.k && o.b !== it.b).map(o => [o, (P.has(o.k) ? 0 : 3 + (S.w[o.k] ? 0 : 1)) + Math.abs(nw(o) - L) * .9 + (/\?/.test(o.b) !== q ? 1.5 : 0) + Math.random() * 1.6]).sort((a, b) => a[1] - b[1]);
  for (const [o] of c) { if (out.length === n) break; if (!clash(o, it) && !out.some(x => clash(x, o))) out.push(o); }
  return out.map(o => o.k);
}
const mk = (k, id, pool) => { const it = I[id], o = shuf([id, ...others(it, 3, pool)]); return { k, id, o, a: o.indexOf(id) }; };
const bankFor = (it, pool) => { const w = norm(gx(it.b, S.set.g)).split(' '), ex = shuf(pool.filter(k => k !== it.k && I[k] && !I[k].let).flatMap(k => norm(gx(I[k].b, S.set.g)).split(' '))).filter(x => !w.includes(x)); return shuf([...w, ...new Set(ex)].slice(0, w.length + (w.length < 5 ? 3 : 2))); };
function ask(kind, id, pool) {
  const it = I[id];
  if (it.let) return mk(kind === 'frbg' ? 'letb' : 'leta', id, pool);
  if (it.src === 'x' && !['say', 'ear'].includes(kind)) kind = kind === 'frbg' ? 'frbg' : 'bgfr';
  if (kind === 'ear' && !hear()) kind = 'bgfr';
  if (kind === 'build') kind = nw(it) >= 3 ? 'tiles' : 'type';
  if (kind === 'tiles' && nw(it) < 3) kind = 'frbg';
  if (kind === 'type' && (gx(it.b, 'm').length > 22 || /…/.test(it.b))) kind = nw(it) >= 3 ? 'tiles' : 'frbg';
  if (kind === 'say' && /…/.test(it.b)) kind = 'bgfr';
  if (kind === 'tiles') return { k: 'tiles', id, bank: bankFor(it, pool) };
  if (kind === 'type' || kind === 'say') return { k: kind, id };
  return mk(kind, id, pool);
}
const byBox = (id, pool) => { const b = S.w[id]?.[0] || 1; return ask(b === 1 ? ['bgfr', 'ear'][rnd(2)] : b === 2 ? ['frbg', 'ear', 'frbg'][rnd(3)] : b === 3 ? 'build' : ['say', 'build'][rnd(2)], id, pool); };
const chunk = (a, n) => { const o = []; for (let i = 0; i < a.length; i += n) o.push(a.slice(i, i + n)); if (o.length > 1 && o.at(-1).length === 1) o.at(-2).push(...o.pop()); return o; };
const hand = (id, i) => ({ k: 'hand', r: [id, i], o: shuf(LES[id].ex[i][2].split('|').map((_, j) => j)) });

function lessonQ(l) {
  const q = [], first = !S.l[l.id], ks = l.ks, pool = [...ks, ...l.lk];
  if (l.dlg) return l.D.l.map((x, i) => x[0] === 'y' ? { k: 'turn', u: l.u.id, d: l.dlg - 1, n: i, o: shuf(x[2].split('|').map((_, j) => j)) } : 0).filter(Boolean);
  if (first && l.i === 0) q.push({ k: 'tip', u: l.u.id });
  chunk(l.lk, l.lk.length > 8 ? 5 : 4).forEach(c => { q.push({ k: 'card', ks: c }); shuf(c).forEach((k, i) => q.push(ask(i % 2 ? 'frbg' : 'bgfr', k, l.lk))); });
  chunk(ks, 4).forEach((c, ci) => { if (first) q.push({ k: 'card', ks: c }); shuf(c).forEach((k, i) => q.push(l.lk.length ? mk(i % 2 ? 'bgfr' : 'read', k, ks) : ask(first ? ['bgfr', 'ear', 'frbg'][(i + ci) % 3] : ['frbg', 'ear', 'build'][(i + ci) % 3], k, pool))); });
  if (ks.length >= 5) q.push({ k: 'pairs', ks: shuf(ks.filter(k => nw(I[k]) < 5)).slice(0, 5) });
  l.ex.forEach((_, i) => q.push(hand(l.id, i)));
  if (!l.lk.length) { const ph = shuf(ks.filter(k => nw(I[k]) >= 3 && !/…/.test(I[k].b))), sh = shuf(ks.filter(k => nw(I[k]) < 3 && !/…/.test(I[k].b))); ph.slice(0, 2).forEach(k => q.push(ask('tiles', k, pool))); (sh.length ? sh : ph).slice(0, 1).forEach(k => q.push(ask('type', k, pool))); (ph.length > 2 ? ph.slice(2, 4) : sh.slice(1, 3)).forEach(k => q.push(ask('say', k, pool))); }
  return q;
}
function themeQ(t, m) {
  const T = day(), due = t.ks.filter(k => S.w[k]?.[1] <= T), nw_ = t.ks.filter(k => !S.w[k]), mid = shuf(t.ks.filter(k => S.w[k]?.[1] > T)), N = m === 'new' ? 8 : 4;
  const a = m === 'new' ? nw_.slice(0, N) : [...shuf(due).slice(0, 8), ...nw_.slice(0, N), ...mid].slice(0, 12), q = [], neu = a.filter(k => !S.w[k]), old = a.filter(k => S.w[k]);
  const kind = { ear: 'ear', say: 'say', write: 'build' }[m];
  chunk(neu, 4).forEach(c => { q.push({ k: 'card', ks: c }); shuf(c).forEach((k, i) => q.push(ask(kind || ['bgfr', 'ear', 'frbg'][i % 3], k, t.ks))); });
  shuf(old).forEach(k => q.push(kind ? ask(kind, k, t.ks) : byBox(k, t.ks)));
  if (m === 'mix' || m === 'new') { const p = a.filter(k => nw(I[k]) < 5); if (p.length >= 4) q.push({ k: 'pairs', ks: shuf(p).slice(0, 5) }); shuf(neu).slice(0, 3).forEach(k => q.push(ask('build', k, t.ks))); }
  return q;
}
/* nombres : 0 à 999 */
const N1 = "ну'ла,едно',две,три,че'тири,пет,шест,се'дем,о'сем,де'вет,де'сет,едина'йсет,двана'йсет,трина'йсет,четирина'йсет,петна'йсет,шестна'йсет,седемна'йсет,осемна'йсет,деветна'йсет".split(','), N10 = ",,два'йсет,три'йсет,четири'йсет,петдесе'т,шейсе'т,седемдесе'т,осемдесе'т,деветдесе'т".split(','), N100 = ",сто,две'ста,три'ста,че'тиристотин,пе'тстотин,ше'стстотин,се'демстотин,о'семстотин,де'ветстотин".split(',');
function numBg(n) { if (n < 20) return N1[n]; const p = []; if (n >= 100) p.push(N100[Math.floor(n / 100)]); n %= 100; if (n && n < 20) p.push(N1[n]); else if (n) { p.push(N10[Math.floor(n / 10)]); if (n % 10) p.push(N1[n % 10]); } return p.length > 1 ? p.slice(0, -1).join(' ') + ' и ' + p.at(-1) : p[0]; }
function numQ() { const n = [() => 1 + rnd(20), () => 11 + rnd(89), () => 20 + rnd(80), () => 100 + rnd(300)][rnd(4)](), o = new Set([n]); for (const c of shuf([n + 1, n - 1, n + 10, n - 10, n + 5, (n % 10) * 10 + Math.floor(n / 10) % 10, n > 10 && n < 20 ? (n - 10) * 10 : n % 10 === 0 && n < 100 ? n / 10 + 10 : n + 2])) if (c > 0 && c < 999 && o.size < 4) o.add(c); while (o.size < 4) o.add(n + 3 + rnd(20)); const l = shuf([...o]); return { k: 'num', n, o: l, a: l.indexOf(n) }; }

/* ============ niveau : choisi d'après une description, ou mesuré par un test ============ */
/* n = nombre d'unités déjà sues, dans l'ordre du parcours */
const LV = [
  { n: 0, t: 'Zéro', y: 'Tu pars de zéro', d: 'Je ne connais rien, ni l’alphabet ni les mots.' },
  { n: 1, t: 'Je déchiffre', y: 'Tu déchiffres', d: 'Je lis le cyrillique, même lentement, mais je ne parle pas.' },
  { n: 4, t: 'Premiers mots', y: 'Tu as les premiers mots', d: 'Je salue, je me présente, je commande un café. Après, je suis vite {perdu/perdue}.' },
  { n: 8, t: 'Je me débrouille', y: 'Tu te débrouilles', d: 'Je demande un prix, mon chemin ou un rendez-vous, si on me parle lentement.' },
  { n: 12, t: 'Je discute', y: 'Tu discutes', d: 'Je parle de ma famille, de mon travail et de mes goûts, surtout au présent.' },
  { n: 15, t: 'Je raconte', y: 'Tu racontes', d: 'Je parle au passé et au futur, je règle un problème. Il me manque le naturel.' }
];
function levels(first) {
  sheet('Ton niveau de bulgare', `<button class="btn" data-a="test"${first ? ' data-first="1"' : ''}>Fais-moi passer un test</button>
    <p class="mut">Il commence facile, monte peu à peu et s’arrête quand ça devient trop dur : 4 questions si tu débutes, une cinquantaine si tu parles déjà.</p>
    <h3 style="font-size:24px">Ou choisis toi-même</h3>
    <div class="opts">${LV.map((v, i) => `<button class="op lv${S.set.lv === i ? ' sel' : ''}" data-a="level" data-n="${i}"${first ? ' data-first="1"' : ''}><span><b>${v.t}</b>${esc(gx(v.d, S.set.g))}<small>Tu commences à « ${esc(UNITS[v.n].t)} »</small></span></button>`).join('')}</div>
    <p class="mut">Tu pourras changer quand tu veux dans les réglages. ${first ? '' : 'Ce que tu as déjà fait est gardé. '}Les mots que tu es censé${S.set.g === 'f' ? 'e' : ''} connaître reviendront peu à peu dans Réviser, pour vérifier.</p>`);
}
/* règle le parcours : sk = unités sues, t = séance de test éventuelle */
function place(sk, lv, t) {
  const T = day(), now = Date.now(), W = S.w, has = new Set(sk);
  for (const k in W) if (guess(W[k])) delete W[k];
  for (const id in S.l) if (!S.l[id][0]) delete S.l[id];
  t?.R.forEach((ok, i) => {                                                  // une erreur dans une unité sue part en révision ; ailleurs, la leçon l'enseignera
    const q = t.q[i], k = q.id, w = W[k]; if (!k || I[k].let || !has.has(q.u)) return;
    if (!ok) W[k] = [1, T + 1, w?.[2] || 0, (w?.[3] || 0) + 1, now]; else if (!w) W[k] = [3, T + 7 + rnd(5), 1, 0, now];
  });
  const ks = [...new Set(UNITS.filter(u => has.has(u.id)).reverse().flatMap(u => u.ls.filter(l => !l.dlg).flatMap(l => l.ks)))].filter(k => !W[k]), n = Math.max(6, Math.ceil(ks.length / 40));
  ks.forEach((k, i) => { W[k] = [2, T + 1 + Math.floor(i / n), 0, 0, now]; });
  S.set.sk = [...sk]; S.set.lv = lv; S.st = now; save();
}
/* mots trop proches du français pour prouver quoi que ce soit (« ресторант ») */
const obvious = it => fr(it).split(/[,/(]/).some(f => sim(plain(latin(gx(it.b, 'm'))), plain(norm(f))) >= .6);
/* cinq questions au plus par unité : trois bonnes et elle est validée. Deux erreurs d'entrée, ou trois en tout, et elle ne l'est pas. */
function testQ(id, oral, used) {
  const u = UN[id], L = u.ls.filter(l => !l.dlg), ks = L.flatMap(l => l.ks); let q;
  if (id === 'abc') { const w = shuf(L.slice(1).flatMap(l => l.ks).filter(k => k.length > 4)), rd = k => { const o = shuf([k, ...ks.filter(x => x !== k).sort((x, y) => sim(y, k) - sim(x, k)).slice(0, 3)]); return { k: 'read', id: k, o, a: o.indexOf(k) }; }, c = shuf([...'ЖЩЪЦЧЮЯШРНВСХУ']).map(x => LK[x]); q = [rd(w[0]), mk('leta', c[0], L.flatMap(l => l.lk)), rd(w[1]), mk('leta', c[1], L.flatMap(l => l.lk)), rd(w[2])]; }
  else {
    const free = shuf(ks.filter(k => !used.includes(k) && !/…/.test(I[k].b) && !obvious(I[k])));
    const take = f => { const i = Math.max(0, f ? free.findIndex(f) : 0); return free.splice(i, 1)[0]; }, rec = () => ask('ear', take(), ks);
    const ex = shuf(L.flatMap(l => l.ex.map((e, i) => [l.id, i, e]))).filter(x => x[2][2].split('|').length > 2).sort((a, b) => (a[2][0] === 's') - (b[2][0] === 's')), h = () => { const [l, i] = ex.shift(); return hand(l, i); };
    const prod = () => { const k = take(k => nw(I[k]) > 2 && nw(I[k]) < 7); return ask(nw(I[k]) > 2 ? 'tiles' : 'frbg', k, ks); };
    q = oral ? [rec(), ask('bgfr', take(), ks), rec(), ask('bgfr', take(), ks), rec()] : id === 'prix' ? [numQ(), h(), rec(), numQ(), ask('frbg', take(), ks)] : [rec(), prod(), h(), ask('frbg', take(), ks), rec()];
  }
  return q.map(x => ({ ...x, u: id }));
}
function testAns(ok) {
  const s = ses, u = s.q[s.i].u, k = s.q[s.i].id; s.R[s.i++] = !!ok; if (k) s.used.push(k);
  const r = s.R.filter((_, i) => s.q[i].u === u), good = r.filter(Boolean).length, bad = r.length - good;
  if (good === 3 || bad === 3 || bad === 2 && !good) {
    s.un[u] = good === 3 ? 1 : 0; s.q.length = s.i;
    const i = UNITS.findIndex(x => x.id === u), miss = UNITS.slice(0, i + 1).filter(x => !s.un[x.id]).length, nx = UNITS[i + 1];
    if (nx && (s.un[u] || miss < 4 && !(i && !s.un[UNITS[i - 1].id]))) { s.q.push(...testQ(nx.id, s.un.abc === 0, s.used)); warm(nx.ls.flatMap(l => l.ks)); }
  }
  hush(); draw();
}
/* le plus haut niveau dont presque toutes les unités sont validées ; l'alphabet se rattrape à part */
const levelOf = un => LV.reduce((best, v, i) => i && UNITS.slice(0, v.n).filter(u => !un[u.id] && (i === 1 || u.id !== 'abc')).length <= Math.floor(v.n / 6) ? i : best, 0);
function testRow(q) {
  if (q.k === 'num') { const b = numBg(q.n) + " е'вро"; return `<div class="wr">${sndB(b)}<div>${bgSpan(b)}${phLine(b)}<span class="fr">${q.n} €</span></div></div>`; }
  if (q.k !== 'hand') return wrow(q.id, { plain: 1 });
  const e = exOf(q), o = e[2].split('|')[0], b = e[0] === 'c' ? e[1].replace('_', o) : cyr(o) ? o : '';
  return `<div class="wr">${b ? sndB(b) : '<span></span>'}<div>${b ? bgSpan(b) + phLine(b) : `<b>${esc(o)}</b>`}<span class="fr">${e[0] === 'c' ? esc(e[3]) : mixed2(e[1])}</span></div></div>`;
}
function testEnd() {
  const s = ses, un = s.un, lv = levelOf(un), ok = s.R.filter(Boolean).length, start = UNITS.find(u => !un[u.id]), last = UNITS.findLastIndex(u => un[u.id]), gaps = UNITS.filter((u, i) => un[u.id] === 0 && i < last), wrong = s.q.filter((_, i) => s.R[i] === false);
  LS.set('haide.ses', { ...s, at: Date.now() }); fx('done');
  $('#over').innerHTML = nb(`<div class="end">${motif(lv * 2 + 1, Math.max(1, Math.ceil((last + 1) / UNITS.length * 4)))}<h1>${start ? LV[lv].y : 'Tu sais déjà tout ça'}</h1>
    <p style="text-align:center">${plur(ok, 'bonne réponse', 'bonnes réponses')} sur ${s.R.length}. ${!start ? 'Le parcours n’a plus grand-chose à t’apprendre. Passe aux thèmes, aux expressions et aux révisions.' : gaps.length ? `Il te reste ${gaps.length > 1 ? 'des trous' : 'un trou'} : ${gaps.map(u => `« ${esc(u.t)} »`).join(', ')}. On commence par là.` : `Ton parcours commence à « ${esc(start.t)} ».`}</p>
    ${start ? `<button class="btn" data-a="placed" data-go="1">Commencer « ${esc(start.t)} »</button><button class="btn l" data-a="placed">Garder ce niveau et voir l’appli</button>` : '<button class="btn" data-a="placed">Garder ce niveau</button>'}
    <button class="txt" data-a="levels">Choisir un autre niveau</button>${ORDER.some(done) ? '<button class="txt" data-a="leave">Ne rien changer à ma progression</button>' : ''}
    <h2>Unité par unité</h2><ul class="can">${UNITS.map(u => { const r = un[u.id]; return `<li class="${r ? '' : 'no'}">${ic(r ? 'ok' : 'dot')}<span>${esc(u.t)}<span class="mut"> : ${r ? 'validée' : r === 0 ? 'à travailler' : 'à découvrir'}</span></span></li>`; }).join('')}</ul>
    ${wrong.length ? `<h2>Les réponses qu’il fallait</h2><div class="ws">${wrong.map(testRow).join('')}</div>` : ''}</div>`);
  $('#over').scrollTop = 0; s.over = 1;
}

/* ============ session ============ */
function begin(s) {
  if (!s.q.length) { toast('Rien à travailler ici pour l’instant.'); return; }
  if (dlg.open) dlg.close();
  ses = { i: 0, ok: 0, ko: 0, touch: {}, miss: [], ...s }; ses.n0 = ses.q.length; warm(ses.ks || []); draw();
}
const starters = {
  lesson: id => { const l = LES[id]; begin({ kind: 'lesson', id, title: l.t, ks: [...l.lk, ...l.ks], q: lessonQ(l) }); },
  theme: (id, m) => { const t = THEMES.find(x => x.id === id); begin({ kind: 'theme', id, m, title: t.t, ks: t.ks, q: themeQ(t, m) }); },
  review: ks => begin({ kind: 'review', title: 'Révision', ks, q: shuf(ks).map(k => byBox(k, ks)) }),
  xquiz: () => { const ks = shuf(XP.map(x => x.k)).slice(0, 10); begin({ kind: 'xquiz', title: 'Expressions', ks, q: ks.map((k, i) => ask(i % 3 === 2 ? 'frbg' : 'bgfr', k, XP.map(x => x.k))) }); },
  test: () => begin({ kind: 'test', title: 'Test de niveau', ks: UN.abc.ls.flatMap(l => l.ks), R: [], un: {}, used: [], q: testQ('abc', false, []) }),
  drill: () => begin({ kind: 'drill', title: 'Prix à l’oreille', ks: THEMES.find(t => t.id === 'nombres').ks, q: Array.from({ length: 12 }, numQ) })
};
const optBtn = (h, i, extra = '') => `<button class="op" data-a="pick" data-i="${i}" ${extra}>${h}</button>`;
const exOf = q => LES[q.r[0]].ex[q.r[1]];
function thread(D, n, done) {
  return D.l.slice(0, n).map(x => x[0] === 'n' ? npc(x[1], x[2]) : me(x[2].split('|')[0], x[3])).join('') + (done ? me(D.l[n][2].split('|')[0], D.l[n][3]) + (n === D.l.length - 2 ? npc(D.l[n + 1][1], D.l[n + 1][2]) : '') : '');
}
const npc = (b, f) => `<div class="bub">${sndB(b)}${bgSpan(b)}<button class="tr" data-a="tr" data-f="${esc(gx(f, S.set.g))}"><u>Traduire</u></button></div>`;
const me = (b, f) => `<div class="bub me">${bgSpan(b)}<span class="tr">${esc(gx(f, S.set.g))}</span></div>`;

const Q = { // chaque type : titre, corps, bonne réponse (texte bulgare), traduction
  tip: q => ({ t: 'Le truc à savoir', b: tipHtml(UN[q.u]), info: 'Compris' }),
  card: q => ({ t: I[q.ks[0]].let ? 'Nouvelles lettres' : 'Nouveaux mots', b: `<p class="mut">Écoute et répète chaque ligne à voix haute.</p><div class="new">${q.ks.map(k => { const i = I[k]; return i.let ? `<div class="wr"><span class="lt" lang="bg">${i.b}</span><div class="big">${sndB(i.ex)}<span><b>${esc(i.f)}</b> <span class="mut">${esc(i.n)}</span><br>${bgSpan(i.ex)} <span class="mut">${esc(i.exf)}</span>${ALT.includes(i.b[2]) ? `<br><span class="mut">Sur certaines enseignes : <b class="alt" lang="bg" style="font-size:24px;color:var(--ink)">${i.b[2]}</b></span>` : ''}</span></div></div>` : wrow(k); }).join('')}</div>`, info: 'C’est parti' }),
  leta: q => ({ t: 'Quel son fait cette lettre ?', b: `<div class="lets" lang="bg">${I[q.id].b}</div><div class="opts two">${q.o.map((k, i) => optBtn(esc(I[k].f), i)).join('')}</div>` }),
  letb: q => ({ t: `Quelle lettre se lit « ${I[q.id].f} » ?`, b: `<div class="opts two">${q.o.map((k, i) => optBtn(`<span class="bg" lang="bg" style="font-size:30px">${I[k].b}</span>`, i)).join('')}</div>` }),
  read: q => ({ t: 'Comment ça se lit ?', b: `<div class="big"><span class="bg" lang="bg">${esc(B(I[q.id].b))}</span></div><div class="opts">${q.o.map((k, i) => optBtn(`<span>${phon(I[k].b)}</span>`, i)).join('')}</div>` }),
  bgfr: q => ({ t: 'Qu’est-ce que ça veut dire ?', auto: 1, b: `<div class="big">${sndB(I[q.id].b)}<div>${bgSpan(I[q.id].b)}${phLine(I[q.id].b)}</div></div><div class="opts">${q.o.map((k, i) => optBtn(esc(fr(I[k])), i)).join('')}</div>` }),
  frbg: q => ({ t: 'Comment tu le dis ?', b: `<p class="ctx pr"><b>${esc(fr(I[q.id]))}</b></p><div class="opts">${q.o.map((k, i) => optBtn(bgSpan(I[k].b), i)).join('')}</div>` }),
  ear: q => ({ t: 'Qu’est-ce que tu entends ?', auto: 1, b: `<div class="earb">${sndB(I[q.id].b, 1)}</div><div class="opts">${q.o.map((k, i) => optBtn(esc(fr(I[k])), i)).join('')}</div>` }),
  tiles: q => ({ t: 'Construis la phrase', b: `<p class="ctx pr"><b>${esc(fr(I[q.id]))}</b></p><div class="line" id="line"></div><div class="bank">${q.bank.map((w, i) => `<button class="tl" lang="bg" data-a="tile" data-i="${i}">${esc(w)}</button>`).join('')}</div>` }),
  type: q => ({ t: 'Écris-le en bulgare', b: `<p class="ctx pr"><b>${esc(fr(I[q.id]))}</b></p><input class="typ" id="typ" lang="bg" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" ${matchMedia('(pointer:coarse)').matches ? 'inputmode="none"' : ''} aria-label="Ta réponse en bulgare" placeholder="${esc('Cyrillique ou lettres latines')}"><div class="kb">${['явертъуиопч', 'асдфгхйклшщ', 'зьцжбнмю'].map((r, i) => `<div>${[...r].map(c => `<button data-a="key" data-c="${c}" lang="bg">${c}</button>`).join('')}${i === 2 ? `<button class="wd" data-a="key" data-c="<" aria-label="Effacer">${ic('del')}</button>` : ''}</div>`).join('')}<div><button class="sp" data-a="key" data-c=" " aria-label="Espace">espace</button></div></div>` }),
  say: q => ({ t: 'Dis-le à voix haute', b: `<p class="ctx pr"><b>${esc(fr(I[q.id]))}</b></p><p class="mut">Lance-toi avant de regarder la réponse. C’est l’exercice qui fait parler.</p>${micOff ? '' : `<div class="earb"><button class="snd" data-a="mic" aria-label="Parler dans le micro">${ic('mic')}</button></div><p class="mut" id="heard" style="text-align:center">Touche le micro et parle</p>`}`, cta: 'Voir la réponse' }),
  pairs: q => ({ t: 'Associe les paires', none: 1, b: `<div class="opts two">${(q.L ??= shuf(q.ks)).map((k, i) => [k, (q.R ??= shuf(q.ks))[i]]).map(([a, b]) => `<button class="op" data-a="pair" data-k="${esc(a)}" data-s="b">${bgSpan(I[a].b)}</button><button class="op" data-a="pair" data-k="${esc(b)}" data-s="f">${esc(fr(I[b]).replace(/ \(.*\)$/, ''))}</button>`).join('')}</div>` }),
  hand: q => { const e = exOf(q), o = e[2].split('|'); return { t: e[0] === 'c' ? 'Complète' : 'En situation', b: `${e[0] === 'c' ? `<p class="big"><span class="bg" lang="bg">${esc(B(e[1])).replace(/ ?_/, m => (m[0] === ' ' ? ' ' : '') + '<span class="blank">&nbsp;</span>')}</span></p><p class="mut">${esc(e[3])}</p>` : `<p class="ctx">${mixed2(e[1])}</p>`}<div class="opts">${q.o.map((j, i) => optBtn(mixed(o[j]), i)).join('')}</div>` }; },
  turn: q => { const D = UN[q.u].D[q.d || 0], x = D.l[q.n], o = x[2].split('|'); return { t: D.t, say: D.l[q.n - 1]?.[1], b: `<div class="msg" id="msg">${thread(D, q.n)}</div><p class="ctx"><b>${esc(x[1])}</b></p><div class="opts">${q.o.map((j, i) => optBtn(bgSpan(o[j]), i)).join('')}</div>` }; },
  num: q => ({ t: 'Combien ?', auto: 1, b: `${hear() ? `<div class="earb">${sndB(numBg(q.n) + " е'вро", 1)}</div>` : `<p class="big">${bgSpan(numBg(q.n) + " е'вро")}</p>`}<div class="opts two">${q.o.map((n, i) => optBtn(`<b style="font-size:24px">${n} €</b>`, i)).join('')}</div>` })
};
const mixed2 = s => esc(s).replace(/«\s([^»]*[а-я][^»]*)\s»/gi, (_, x) => `« <span class="bg" lang="bg">${acc(x.replace(/&#39;/g, "'"))}</span> »`);
function draw() {
  const o = $('#over'), q = ses.q[ses.i], T = ses.kind === 'test'; if (!q) return finish();
  LS.set('haide.ses', { ...ses, at: Date.now() }); cur = { sel: null, done: false, line: [], pk: null, bad: 0 };
  const x = Q[q.k](q), pc = T ? UNITS.findIndex(u => u.id === q.u) / UNITS.length * 100 : ses.i / ses.q.length * 100; cur.x = x; o.hidden = false; $('#view').inert = $('#nav').inert = true;
  o.innerHTML = `<div class="ses"><header><button data-a="quit" aria-label="Quitter">${ic('x')}</button><div class="track" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(pc)}"><i style="width:${pc}%"></i></div>${T ? `<span class="qn">Question ${ses.i + 1}</span>` : `<button data-a="swords">${ic('list')}Mots</button>`}</header><section class="qz"><h2>${nb(esc(x.t))}</h2>${nb(x.b)}</section><footer id="ft">${foot()}</footer></div>`;
  const suite = draw.s === ses && draw.i < ses.i, bar = $('.track i', o);
  if (bar.animate && !calm.matches && suite) bar.animate([{ width: draw.pc + '%' }, { width: pc + '%' }], { duration: 420, easing: 'ease-out' });
  if (q.k === 'turn' && q.n > 1 && suite) { anim($$('.bub', o).pop(), { opacity: 0, transform: 'translateY(10px) scale(.9)' }, 300, 0, BOUNCE); anim($('.qz .ctx', o), up(10), 240, 160); }
  else anim($('.qz', o), suite ? side(34) : up(18), 260, suite ? 0 : 90);
  cascade($$('.qz .opts .op,.qz .bank .tl', o), up(12), 40, 240, q.k === 'turn' ? 200 : 70); anim($('.earb', o), zoom(.7), 320, 60, BOUNCE);
  draw.s = ses; draw.i = ses.i; draw.pc = pc;
  o.scrollTop = 0; if (q.k === 'turn') $('.opts', o).scrollIntoView({ block: 'end' });
  const au = $('.big .snd,.earb .snd', o); if (x.auto && au && hear()) later(au.dataset.s, 170, au); else if (x.say && hear()) later(x.say, 170);
  if (q.k === 'type' && !matchMedia('(pointer:coarse)').matches) $('#typ').focus();
}
const foot = () => { const x = cur.x; return ses.kind === 'test' ? '<button class="btn" id="chk" data-a="check" disabled>Valider</button><button class="txt" data-a="dunno">Je ne sais pas</button>' : x.info ? `<button class="btn" data-a="next">${x.info}</button>` : x.none ? '' : `<button class="btn" id="chk" data-a="check" ${x.cta ? '' : 'disabled'}>${x.cta || 'Vérifier'}</button>`; };
const enable = b => { const c = $('#chk'); if (c) c.disabled = !b; };

/* mots liés à une réponse écrite à la main : les plus longs du cours contenus dedans */
const linked = t => { const n = ' ' + norm(gx(t, 'm')) + ' '; return VOC.filter(i => n.includes(' ' + i.k + ' ') && i.k.length > 2).sort((a, b) => b.k.length - a.k.length).slice(0, 1).map(i => i.k); };

function answer(ok, sol, tr, why, ks, close) {
  if (ses.kind === 'test') return testAns(ok);
  const q = ses.q[ses.i]; cur.done = true; fx(ok ? 'good' : 'bad');
  ks.forEach(k => grade(k, ok));
  if (!q.re) { ok ? ses.ok++ : ses.ko++; log(ok ? 1 : 0, ok ? 1 : 0, ok ? 0 : 1, 0); }
  if (!ok && q.k !== 'turn' && q.k !== 'num') { const r = { ...q, re: 1 }; if (r.o && r.a != null) { r.o = shuf(r.o); r.a = r.o.indexOf(q.o[q.a]); } else if (r.o) r.o = shuf(r.o); if (r.bank) r.bank = shuf(r.bank); ses.q.push(r); }
  save(); LS.set('haide.ses', { ...ses, i: ses.i + 1, at: Date.now() });
  const f = $('#ft'); f.className = ok ? 'ok' : 'ko';
  f.innerHTML = nb(`<div class="fb"><h3>${ok ? (close ? 'Presque parfait' : ['Точно! Exact', 'Браво! Bravo', 'Супер!', 'Да! C’est ça'][rnd(4)]) : 'Pas tout à fait'}</h3>${sol ? `<div class="sol">${sndB(sol)}<div>${bgSpan(sol)}${phLine(sol)}<span class="fr">${esc(gx(tr || '', S.set.g))}</span></div></div>` : ''}${close ? `<p>${esc(close)}</p>` : ''}${why ? `<p>${esc(why)}</p>` : ''}${ok || !ks.length ? '' : '<p>Ajouté à tes révisions pour demain.</p>'}</div><button class="btn ${ok ? 'g' : 'o'}" id="nx" data-a="next">Continuer</button>`);
  anim(f, up(44, 1), 260); anim($('.fb h3', f), zoom(.7), 340, 80, BOUNCE); $('#nx').focus({ preventScroll: true });
  if (sol && hear() && !['bgfr', 'ear', 'num', 'read'].includes(q.k)) later(sol, 480);
}
function check() {
  const q = ses.q[ses.i], it = I[q.id]; if (cur.done) return;
  const mark = a => $$('.opts .op').forEach((b, i) => { b.disabled = true; b.classList.remove('sel'); if (i === a) b.classList.add('ok'); else if (i === cur.sel) b.classList.add('ko'); });
  if (q.k === 'tiles') { const g = cur.line.map(i => q.bank[i]).join(' '), ok = g === norm(gx(it.b, S.set.g)); $$('.tl').forEach(b => b.disabled = true); return answer(ok, it.b, it.f, it.n, [q.id]); }
  if (q.k === 'type') {
    const v = $('#typ').value, alt = [it, ...VOC.filter(o => o !== it && clash(o, it) && nw(o) === nw(it))], T = o => gx(o.b, S.set.g);
    const hit = alt.find(o => norm(v) === norm(T(o)) || !cyr(v) && [latin(T(o)), phon(o.b).replace(/<\/?b>/g, '')].some(l => plain(norm(l)) === plain(norm(v))));
    const near = !hit && norm(v).length > 3 && lev(norm(v), norm(T(it))) === 1; $('#typ').disabled = true;
    return answer(!!hit || near, (hit || it).b, (hit || it).f, it.n, [q.id], near ? 'Une lettre à corriger : regarde bien l’orthographe.' : hit && hit !== it ? `Juste aussi. On attendait : ${B(it.b)}` : '');
  }
  if (q.k === 'say') { cur.done = true; rec?.abort?.(); $$('.qz .earb,#heard').forEach(e => e.hidden = true); const f = $('#ft'); f.innerHTML = `<div class="fb"><div class="sol">${sndB(it.b)}<div>${bgSpan(it.b)}${phLine(it.b)}</div></div><p class="mut">Tu l’avais, à voix haute et sans aide ?</p></div><div class="duo"><button class="btn o" data-a="self" data-v="0">Pas encore</button><button class="btn g" data-a="self" data-v="1">Oui</button></div>`; anim(f, up(44, 1), 260); if (hear()) say(it.b); return; }
  if (cur.sel == null) return;
  if (q.k === 'hand') { const e = exOf(q), o = e[2].split('|'), ok = q.o[cur.sel] === 0, g = gx(o[0], S.set.g); mark(q.o.indexOf(0)); const sol = e[0] === 'c' ? e[1].replace('_', o[0]) : cyr(o[0]) ? o[0] : ''; if (e[0] === 'c') { const b = $('.blank'); b.textContent = acc(g); } return answer(ok, sol, e[0] === 'c' ? e[3] : '', e[e.length - 1], ok ? [] : linked(sol || e[1])); }
  if (q.k === 'turn') { const D = UN[q.u].D[q.d || 0], x = D.l[q.n], g = x[2].split('|')[0], ok = q.o[cur.sel] === 0; mark(q.o.indexOf(0)); $('#msg').innerHTML = thread(D, q.n, 1); anim($$('#msg .bub').pop(), { opacity: 0, transform: 'translateY(10px) scale(.9)' }, 300, 0, BOUNCE); return answer(ok, g, x[3], x[4], ok ? [] : linked(g)); }
  const ok = cur.sel === q.a; mark(q.a);
  if (q.k === 'num') return answer(ok, numBg(q.n) + " е'вро", q.n + ' euros', '', []);
  if (it.let) return answer(ok, it.ex, it.exf, `${it.b[0]} : « ${it.f} », ${it.n}.`, [q.id]);
  const x = it.src === 'x' && XP.find(e => e.k === it.k);
  answer(ok, it.b, it.f, x ? 'Mot à mot : ' + x.lit : it.n, [q.id]);
}
function finish() {
  if (ses.kind === 'test') return testEnd();
  const s = ses, l = s.kind === 'lesson' && LES[s.id], tot = s.ok + s.ko, pc = tot ? Math.round(s.ok / tot * 100) : 100, was = streak();
  log(10, 0, 0, 1); if (l) { const o = S.l[l.id] || [0, 0, 0]; S.l[l.id] = [o[0] + 1, Math.max(o[1], pc), Date.now()]; sewn.add(l.id); }
  save(); LS.set('haide.ses', null); const ui = l ? UNITS.indexOf(l.u) : rnd(UNITS.length), dn = l ? l.u.ls.filter(real).length : 0, all = l && dn === l.u.ls.length, n = nextL(), sk = streak(); fx(all ? 'unit' : 'done');
  $('#over').innerHTML = `<div class="end">${l ? motif(ui, quarts(l.u, done), quarts(l.u, real)) : motif(ui)}<h1>${all ? 'Unité brodée' : pc === 100 ? 'Sans faute' : 'C’est fait'}</h1>
    <p style="text-align:center">${all ? `Tu sais maintenant ${esc(l.u.can)}.` : sk > was ? `${plur(sk, 'jour')} de suite. À demain ?` : 'Chaque passage ancre un peu plus les mots.'}</p>
    <div class="nums"><div><b>+${s.ok + 10}</b>points</div><div><b>${pc}%</b>de justes</div><div><b>${s.miss.length}</b>à revoir demain</div></div>
    ${s.miss.length ? `<h2>Reviennent demain</h2>${wlist(s.miss)}` : ''}
    ${s.kind === 'drill' ? '<button class="btn" data-a="drill">Encore une série</button>' : s.kind === 'theme' ? `<button class="btn" data-a="theme" data-t="${s.id}" data-m="${s.m}">Encore une série</button>` : l && n ? `<button class="btn" data-a="start" data-l="${n.id}">Suite : ${esc(n.t)}</button>` : ''}
    <button class="btn l" data-a="leave">Terminer</button></div>`;
  $('#over').scrollTop = 0; ses = { over: 1 };
}
const leave = () => { ses = null; hush(); rec?.abort?.(); LS.set('haide.ses', null); $('#over').hidden = true; $('#over').innerHTML = ''; $('#view').inert = $('#nav').inert = false; tab = tab || ''; const same = tab; route(); if (same) enter(0); };

function mic(btn) {
  if (rec) { rec.stop(); return; }
  hush(); const it = I[ses.q[ses.i].id], h = $('#heard'); rec = new SR(); rec.lang = 'bg-BG'; rec.maxAlternatives = 4; rec.interimResults = false;
  btn.classList.add('on'); h.textContent = 'Je t’écoute…'; let got = false;
  rec.onresult = e => {
    got = true; const T = gx(it.b, S.set.g), a = [...e.results[0]].map(r => r.transcript), best = a.sort((x, y) => sim(y, T) - sim(x, T))[0], s = sim(best, T);
    if (s >= .72) answer(true, it.b, it.f, it.n, [it.k], s < .95 ? `J’ai entendu « ${best} ».` : ''); else if (++cur.bad < 3) h.textContent = `J’ai entendu « ${best} ». Réessaie, ou regarde la réponse.`; else check();
  };
  rec.onerror = e => { if (['not-allowed', 'service-not-allowed', 'audio-capture', 'language-not-supported', 'network'].includes(e.error)) { micOff = true; LS.set('haide.nomic', day()); h.textContent = 'Le micro n’est pas disponible ici. Dis la phrase à voix haute, puis compare avec la réponse.'; btn.parentElement.hidden = true; } else if (e.error !== 'aborted') h.textContent = 'Je n’ai rien entendu. Réessaie.'; got = true; };
  rec.onend = () => { btn.classList.remove('on'); rec = null; if (!got && !cur.done) h.textContent = 'Je n’ai rien entendu. Réessaie.'; };
  try { rec.start(); } catch { rec = null; btn.classList.remove('on'); }
}
function redrawLine() { const q = ses.q[ses.i]; $('#line').innerHTML = cur.line.map((i, p) => `<button class="tl" lang="bg" data-a="untile" data-p="${p}">${esc(q.bank[i])}</button>`).join(''); $$('.bank .tl').forEach((b, i) => b.classList.toggle('u', cur.line.includes(i))); enable(cur.line.length); }

/* ============ actions ============ */
const A = {
  rem: d => { remSet(d.v === '1').catch(() => { }); },
  install, backup, async share() { const d = { title: 'Haïdé', text: 'Haïdé, pour apprendre à parler bulgare', url: location.origin + location.pathname }; if (navigator.share) { try { await navigator.share(d); } catch { } } else { try { await navigator.clipboard.writeText(d.url); toast('Lien copié.'); } catch { toast(d.url); } } }, getall: () => getAll(), noinst() { LS.set('haide.noinst', 1); route(); },
  restore() { const i = document.createElement('input'); i.type = 'file'; i.accept = '.txt,text/plain,application/json'; i.onchange = () => i.files[0] && restore(i.files[0]); i.click(); },
  go: d => go(d.t), say: (d, b) => say(d.s, !!d.slow, b.classList.contains('snd') ? b : null), settings: () => settings(), shut: () => dlg.close(),
  opt(d) { setOpt({ [d.k]: JSON.parse(d.v) }); const f = !!$('[data-first]', dlg); settings(f); anim($(`.chip[data-k="${d.k}"][aria-pressed=true]`, dlg), zoom(.88, 1), 260, 0, BOUNCE); if (d.k !== 'g' || !f) route(); },
levels: d => levels(!!d.first), test: () => starters.test(), level: d => { const v = LV[+d.n], f = !!d.first; if (ses) leave(); place(UNITS.slice(0, v.n).map(u => u.id), +d.n); dlg.close(); route(); if (f) starters.lesson(nextL().id); else { go('parcours'); toast(`Niveau réglé. Prochaine étape : ${nextL().t}.`); } },
  dunno: () => testAns(false), teststop() { dlg.close(); ses.q.length = ses.i; draw(); },
  placed(d) { const u = ses.un, sk = UNITS.filter(x => u[x.id]).map(x => x.id); place(sk, levelOf(u), ses); log(10, 0, 0, 1); save(); leave(); const n = nextL(); if (d.go && n) starters.lesson(n.id); else go(n ? 'parcours' : 'themes'); },
  reset(d, b) { if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = 'Tout effacer, sûr ? Touche encore pour confirmer'; return; } const e = S.ep + 1, { sk, lv, ...s } = S.set; S = fresh(); S.ep = e; S.set = s; S.st = Date.now(); save(); dlg.close(); go('parcours'); levels(true); toast('C’est reparti de zéro.'); },
  start: d => starters.lesson(d.l),
  lesson(d) { const l = LES[d.l], n = nextL(), sk = n && ORDER.indexOf(l) > ORDER.indexOf(n); sheet(esc(l.t), `<p>${l.dlg ? `Un vrai dialogue avec les phrases de l’unité « ${esc(l.u.t)} ». À toi de répondre.` : `${esc(l.u.t)}, étape ${l.i + 1}.`}${sk ? ' Tu sautes des étapes : c’est permis, les mots nouveaux te seront montrés.' : ''}${done(l) && !real(l) ? ' Ton niveau l’a déjà validée. Fais-la toi-même, et elle sera cousue en rouge.' : ''}</p><button class="btn" data-a="start" data-l="${l.id}">${S.l[l.id] ? 'Refaire, un cran plus dur' : 'Commencer'}</button><h3 style="font-size:24px">Les mots</h3>${wlist([...l.lk, ...l.ks])}`); },
  tip: d => sheet('Le truc à savoir', tipHtml(UN[d.u])),
  words: d => { const u = UN[d.u]; sheet(esc(u.t), u.ls.filter(l => !l.dlg).map(l => `<h3 style="font-size:24px">${esc(l.t)}</h3>${wlist([...l.lk, ...l.ks])}`).join('')); },
  swords() { const l = ses.kind === 'lesson' && LES[ses.id]; sheet('Les mots', l && !l.dlg ? wlist(ses.ks) + (l.u.ls.length > 1 ? `<h3 style="font-size:24px">Le reste de l’unité</h3>${wlist(l.u.ls.filter(x => x !== l && !x.dlg).flatMap(x => x.ks))}` : '') : wlist(ses.ks)); },
  review: () => starters.review(dueKs().slice(0, 20)), hard: () => starters.review(hardKs().slice(0, 15)),
  xcat: d => { PAGES.xc = d.c; route(); cascade($$('.xp'), up(14), 45); }, xquiz: () => starters.xquiz(), xadd: d => { S.w[d.k] = [1, day() + 1, 0, 0, Date.now()]; save(); route(); toast('Ajoutée. Elle reviendra demain dans tes révisions.'); },
  theme: d => { const t = THEMES.find(x => x.id === d.t); if (d.m === 'ear' && !hear()) return settings(); if (d.m === 'new' && !t.ks.some(k => !S.w[k])) return toast('Tu as déjà vu tous les mots de ce thème.'); starters.theme(d.t, d.m); }, drill: () => starters.drill(),
  wf: d => { PAGES.wf = d.f; PAGES.wq = ''; PAGES.wn = 40; route(); }, more: () => { PAGES.wn = (PAGES.wn || 40) + 60; route(); },
  quit() { if (ses.kind === 'test') { if (!ses.i) { leave(); if (!S.set.sk && !ORDER.some(done)) levels(true); return; } return sheet('Tu arrêtes le test ?', `<button class="btn" data-a="shut">Je continue</button>${Object.keys(ses.un).length ? '<button class="btn l" data-a="teststop">Arrêter et voir mon niveau</button>' : ''}<button class="btn l" data-a="leave">Quitter sans rien changer</button>`); }
    if (ses.i === 0 || ses.over) return leave(); sheet('Tu t’arrêtes là ?', '<p>Les mots déjà travaillés sont enregistrés, erreurs comprises. L’étape, elle, sera à refaire.</p><button class="btn" data-a="shut">Je continue</button><button class="btn l" data-a="leave">Quitter</button>'); },
  leave: () => { if (dlg.open) dlg.close(); leave(); },
  next: () => { ses.i++; draw(); }, check,
  pick(d, b) { if (cur.done) return; cur.sel = +d.i; $$('.opts .op').forEach(x => x.classList.toggle('sel', x === b)); const s = $('.bg', b), q = ses.q[ses.i]; if (s && q.k !== 'letb' && q.k !== 'hand' && hear()) later(s.textContent, 70); enable(true); },
  tile(d) { if (!cur.line.includes(+d.i)) { cur.line.push(+d.i); redrawLine(); anim($$('#line .tl').pop(), { opacity: 0, transform: 'translateY(16px) scale(.85)' }, 220, 0, BOUNCE); } }, untile(d) { cur.line.splice(+d.p, 1); redrawLine(); },
  key(d) { const e = $('#typ'), s = e.selectionStart ?? e.value.length, t = e.selectionEnd ?? s; if (d.c === '<') { const f = s === t ? Math.max(0, s - 1) : s; e.value = e.value.slice(0, f) + e.value.slice(t); e.setSelectionRange(f, f); } else { e.value = e.value.slice(0, s) + d.c + e.value.slice(t); e.setSelectionRange(s + 1, s + 1); } enable(e.value.trim()); },
  tr: (d, b) => { b.textContent = d.f; }, mic: (d, b) => mic(b),
  self(d) { const it = I[ses.q[ses.i].id]; answer(d.v === '1', it.b, it.f, it.n, [it.k]); },
  pair(d, b) {
    if (cur.pk?.b === b) { fx('back'); b.classList.remove('sel'); cur.pk = null; return; }
    if (d.s === 'b' && hear()) later(I[d.k].b, 70);
    if (!cur.pk || cur.pk.s === d.s) { fx('pick'); cur.pk?.b.classList.remove('sel'); cur.pk = { ...d, b }; b.classList.add('sel'); return; }
    const p = cur.pk; cur.pk = null; p.b.classList.remove('sel');
    if (p.k === d.k) { [b, p.b].forEach(x => { x.classList.add('ok', 'gone'); x.disabled = true; }); if ($$('.opts .op:not(.gone)').length) fx('duo'); else { const q = ses.q[ses.i]; q.ks.forEach(k => { if (!(cur.w ||= new Set).has(k)) grade(k, true); }); answer(cur.bad < 2, '', '', cur.bad ? 'Les paires ratées repartent dans tes révisions.' : '', []); } }
    else { const k = p.s === 'b' ? p.k : d.k; cur.bad++; fx('miss'); (cur.w ||= new Set).add(k); grade(k, false);[b, p.b].forEach(x => { x.classList.add('shk'); setTimeout(() => x.classList.remove('shk'), 320); }); }
  }
};
document.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (!b || b.disabled) return; const { a } = b.dataset, q = ses?.q?.[ses.i]; A[a]?.(b.dataset, b); cue(a, b.dataset, q); });
document.addEventListener('input', e => {
  if (e.target.id === 'typ') enable(e.target.value.trim());
  if (e.target.id === 'wq') { PAGES.wq = e.target.value; const q = norm(e.target.value), f = PAGES.wf || 'vus'; $('#wl').innerHTML = wl(VOC.filter(i => q ? norm(i.b).includes(q) || norm(i.f).includes(q) || plain(latin(i.b)).includes(plain(q)) : f === 'vus' ? S.w[i.k] : f === 'acquis' ? lvl(i.k) === 2 : f === 'neufs' ? !S.w[i.k] : true)); }
});
document.addEventListener('change', e => { if (e.target.id !== 'remh' || !e.target.value) return; const h = e.target.value; clearTimeout(REM.t); REM.t = setTimeout(() => remHour(h), 900); });   // la molette de l'iPhone passe par toutes les heures
document.addEventListener('keydown', e => {
  if (!ses || ses.over || dlg.open) return;
  if (e.key === 'Enter' && e.target.tagName !== 'BUTTON') { e.preventDefault(); (cur.done ? $('#nx') : $('#chk:not([disabled])') || $('#ft .btn[data-a=next]'))?.click(); }
  if (/^[1-4]$/.test(e.key) && e.target.id !== 'typ' && !cur.done) $$('.opts .op[data-a=pick]')[e.key - 1]?.click();
});

/* ============ démarrage ============ */
route();
const old = LS.get('haide.ses');
if (!S.set.g) settings(true);
else if (old?.q && Date.now() - old.at < 36e5) { ses = old; draw(); }
else if (!S.set.sk && !ORDER.some(done)) levels(true);
dlg.addEventListener('cancel', e => { if ($('[data-first]', dlg)) e.preventDefault(); });
countOffline().catch(() => { });
if (REM.srv && REM.can && rem().on) { const r = rem(); if (Notification.permission === 'granted' && (r.tz !== zone() || Date.now() - r.at > 5 * 864e5)) remPut(r).catch(() => { }); else remState(); }   // en voyage, l'heure suit le pays
cloud.start().catch(() => { });
window.claude?.use?.('tts').then(async t => { if (t && (await t.languages?.().catch(() => []) || []).some(l => /^bg/i.test(l))) V.tts = t; }).catch(() => { });
}
