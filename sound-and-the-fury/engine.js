{
const $ = (s) => document.querySelector(s);
const BOOK = window.BOOK || {id: 'ritw'};
const KEY = BOOK.id + '.save.v1', EKEY = BOOK.id + '.endings.v1', MKEY = 'folio.mute', OKEY = BOOK.id + '.order';
const store = {
  get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} },
  del(k) { try { localStorage.removeItem(k); } catch (e) {} }
};
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));

const ART = window.ART, CLUES = window.CLUES || {}, ENDS = window.ENDINGS, CHARS = window.CHARS, STRANDS = window.STRANDS || [];
const SMAP = {};
STRANDS.forEach((x, k) => { SMAP[x[0]] = {k, label: x[1], color: x[2]}; });
let S = window.STORY, labels = {};
// 按时间重排：以 mem 节点切块，按时间线先后稳定排序
function sequence(order) {
  if (order !== 'time' || !STRANDS.length) return window.STORY;
  const blocks = [], tail = [];
  let cur = null;
  window.STORY.forEach((n) => {
    if (n && n.mem) { cur = {k: SMAP[n.mem].k, o: blocks.length, nodes: []}; blocks.push(cur); }
    if (n && (n.end || n.chapter)) { (n.end ? tail : (cur ? cur.nodes : tail)).push(n); return; }
    if (cur) cur.nodes.push(n);
  });
  blocks.sort((a, b) => a.k - b.k || a.o - b.o);
  const ch = window.STORY.find((n) => n && n.chapter);
  return [Object.assign({}, ch, {sub: '按时间重排'}), ...blocks.flatMap((b) => b.nodes), ...tail];
}
function build(order) {
  S = sequence(order); labels = {};
  S.forEach((n, i) => { if (n && n.label) labels[n.label] = i; });
}
build('book');

const fresh = () => ({i: 0, order: 'book', mem: null, mems: [], clock: '', ledger: [], san: 100, clues: [], bg: null, chars: {}, amb: 'none', rats: 0, dream: false, ex: null, seen: [], log: []});
let st = fresh();
let mode = 'title'; // title | line | choice | explore | card | end
let typing = null, full = '', curHtml = '', auto = false, autoT = null;

// ---------- 自定义美术：assets/bg/<id>.jpg、assets/char/<id>.png 存在即替换 ----------
const custom = {};
const probe = (kind, id, ext) => {
  const img = new Image();
  img.onload = () => { custom[kind + ':' + id] = img.src; if (kind === 'bg' && st.bg === id) setBg(id, true); if (kind === 'char') drawChars(); };
  img.src = `assets/${kind}/${id}.${ext}`;
};
Object.keys(ART.bg).forEach((id) => probe('bg', id, 'jpg'));
Object.keys(ART.ch).forEach((id) => probe('char', id, 'png'));

// ---------- 音频（WebAudio 程序化） ----------
const audio = (() => {
  let ctx, master, noiseBuf, ambBus = null, ambSrc = [], ratsT = null, ratsLvl = 0, heartT = null;
  let muted = !!store.get(MKEY);
  const init = () => {
    if (ctx) { if (ctx.state === 'suspended') ctx.resume().catch(() => {}); return; }
    try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return; }
    master = ctx.createGain(); master.gain.value = muted ? 0 : .9; master.connect(ctx.destination);
    noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const d = noiseBuf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    amb(st.amb); rats(st.rats); heart(st.san < 40 && mode !== 'title');
  };
  const noise = () => { const s = ctx.createBufferSource(); s.buffer = noiseBuf; s.loop = true; return s; };
  const amb = (type) => {
    if (!ctx) return;
    const t = ctx.currentTime;
    if (ambBus) { const old = ambBus, srcs = ambSrc; old.gain.cancelScheduledValues(t); old.gain.setValueAtTime(old.gain.value, t); old.gain.linearRampToValueAtTime(0, t + 1.5); setTimeout(() => { srcs.forEach((s) => { try { s.stop(); } catch (e) {} }); old.disconnect(); }, 1700); }
    ambBus = null; ambSrc = [];
    if (!type || type === 'none') return;
    const g = ctx.createGain(); g.gain.value = 0; g.connect(master);
    g.gain.linearRampToValueAtTime(type === 'wind' ? .32 : .24, t + 2.5);
    const nz = (ft, fr, q, v) => { const n = noise(), f = ctx.createBiquadFilter(), gg = ctx.createGain(); f.type = ft; f.frequency.value = fr; f.Q.value = q; gg.gain.value = v; n.connect(f); f.connect(gg); gg.connect(g); n.start(); ambSrc.push(n); return gg; };
    const lfo = (target, rate, depth) => { const o = ctx.createOscillator(), og = ctx.createGain(); o.frequency.value = rate; og.gain.value = depth; o.connect(og); og.connect(target); o.start(); ambSrc.push(o); };
    if (type === 'day') { const a = nz('lowpass', 700, 1, .25); lfo(a.gain, .07, .12); }
    else if (type === 'stream') { const a = nz('bandpass', 1300, .7, .55); lfo(a.gain, 2.3, .18); nz('lowpass', 300, 1, .2); }
    else if (type === 'rain') { nz('highpass', 2200, .5, .35); nz('bandpass', 900, .6, .25); nz('lowpass', 140, 1, .3); }
    else if (type === 'kitchen') { nz('lowpass', 260, 1, .35); const a = nz('bandpass', 3000, 4, .0); lfo(a.gain, 7.3, .22); }
    else if (type === 'night') { const o = ctx.createOscillator(), og = ctx.createGain(); o.frequency.value = 4400; og.gain.value = 0; o.connect(og); og.connect(g); o.start(); ambSrc.push(o); lfo(og.gain, 17, .025); nz('lowpass', 400, 1, .12); }
    else if (type === 'party') { const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 700; f.connect(g); [261.6, 329.6, 392, 523.3].forEach((fr) => { const o = ctx.createOscillator(), og = ctx.createGain(); o.type = 'triangle'; o.frequency.value = fr; og.gain.value = .07; o.connect(og); og.connect(f); o.start(); ambSrc.push(o); lfo(og.gain, .2 + Math.random() * .3, .05); }); nz('bandpass', 500, 1.2, .12); }
    else if (type === 'wind') {
      const n = noise(), f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 420; f.Q.value = 3;
      const lfo = ctx.createOscillator(), lg = ctx.createGain(); lfo.frequency.value = .09; lg.gain.value = 260;
      lfo.connect(lg); lg.connect(f.frequency); n.connect(f); f.connect(g); n.start(); lfo.start(); ambSrc.push(n, lfo);
    } else {
      const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 240; f.connect(g);
      [[49, 'sine', .5], [49.7, 'sine', .5], [73.4, 'triangle', .18], [98.6, 'sine', .08]].forEach(([fr, ty, v]) => {
        const o = ctx.createOscillator(), og = ctx.createGain(); o.type = ty; o.frequency.value = fr; og.gain.value = v; o.connect(og); og.connect(f); o.start(); ambSrc.push(o);
      });
      const n = noise(), nf = ctx.createBiquadFilter(), ng = ctx.createGain(); nf.type = 'lowpass'; nf.frequency.value = 160; ng.gain.value = .35;
      n.connect(nf); nf.connect(ng); ng.connect(g); n.start(); ambSrc.push(n);
    }
    ambBus = g;
  };
  const tick = (t, pan, vol, freq, dur) => {
    const s = ctx.createBufferSource(); s.buffer = noiseBuf;
    const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = freq; f.Q.value = 1.6;
    const g = ctx.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .003); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    const p = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
    s.connect(f); f.connect(g);
    if (p) { p.pan.value = pan; g.connect(p); p.connect(master); } else g.connect(master);
    s.start(t, Math.random() * 1.5); s.stop(t + dur + .02);
  };
  const rats = (lvl) => {
    ratsLvl = lvl || 0;
    if (!ctx) return;
    if (!ratsLvl) { clearInterval(ratsT); ratsT = null; return; }
    if (ratsT) return;
    ratsT = setInterval(() => {
      if (!ratsLvl) return;
      const t = ctx.currentTime;
      if (Math.random() < ratsLvl * .85) {
        const pan = Math.random() * 2 - 1, n = 2 + (Math.random() * 5 | 0), base = 1800 + Math.random() * 2600;
        for (let i = 0; i < n; i++) tick(t + i * (.035 + Math.random() * .03), Math.max(-1, Math.min(1, pan + i * .04)), .12 + ratsLvl * .28, base + Math.random() * 600, .02 + Math.random() * .03);
      }
      if (Math.random() < ratsLvl * .12) tick(t + .05, Math.random() * 2 - 1, .08 + ratsLvl * .15, 3400, .16);
    }, 70);
  };
  const sting = () => {
    if (!ctx) return;
    const t = ctx.currentTime, g = ctx.createGain(), f = ctx.createBiquadFilter();
    f.type = 'lowpass'; f.frequency.setValueAtTime(400, t); f.frequency.exponentialRampToValueAtTime(3200, t + .25); f.frequency.exponentialRampToValueAtTime(300, t + 3);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.22, t + .04); g.gain.exponentialRampToValueAtTime(.0001, t + 3.2);
    f.connect(g); g.connect(master);
    [196, 207.6, 293.7, 311.1, 415.3].forEach((fr) => { const o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.value = fr; o.detune.linearRampToValueAtTime(-60, t + 3); o.connect(f); o.start(t); o.stop(t + 3.3); });
  };
  const thud = () => {
    if (!ctx) return;
    const t = ctx.currentTime, o = ctx.createOscillator(), g = ctx.createGain();
    o.frequency.setValueAtTime(90, t); o.frequency.exponentialRampToValueAtTime(30, t + .6);
    g.gain.setValueAtTime(.7, t); g.gain.exponentialRampToValueAtTime(.0001, t + .8);
    o.connect(g); g.connect(master); o.start(t); o.stop(t + .9);
  };
  const beat = () => {
    if (!ctx) return;
    const t = ctx.currentTime;
    [0, .24].forEach((d, k) => { const o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.value = 52; g.gain.setValueAtTime(0, t + d); g.gain.linearRampToValueAtTime(k ? .28 : .4, t + d + .02); g.gain.exponentialRampToValueAtTime(.0001, t + d + .22); o.connect(g); g.connect(master); o.start(t + d); o.stop(t + d + .3); });
  };
  const heart = (on) => {
    if (on && !heartT && ctx) heartT = setInterval(beat, 1150);
    if (!on && heartT) { clearInterval(heartT); heartT = null; }
  };
  const mute = () => { muted = !muted; store.set(MKEY, muted); if (master) master.gain.value = muted ? 0 : .9; return muted; };
  return {init, amb, rats, sting, thud, heart, mute, get muted() { return muted; }};
})();

// ---------- 画面 ----------
const bgs = $('#bgs');
function setBg(id, force) {
  const cur = bgs.lastElementChild;
  if (!force && cur && cur.dataset.id === id) return;
  const d = document.createElement('div');
  d.className = 'layer'; d.dataset.id = id || '';
  if (id) {
    const c = custom['bg:' + id];
    d.innerHTML = c ? `<img alt="" src="${esc(c)}">` : (ART.bg[id] || '');
  }
  bgs.appendChild(d);
  requestAnimationFrame(() => requestAnimationFrame(() => d.classList.add('on')));
  [...bgs.children].forEach((el) => { if (el !== d) setTimeout(() => el.remove(), 1300); });
}
function drawChars(speaker) {
  const wrap = $('#chars');
  const want = st.chars;
  [...wrap.children].forEach((el) => { if (!want[el.dataset.id]) { el.classList.remove('on'); setTimeout(() => el.remove(), 400); el.dataset.id = '_gone'; } });
  for (const id in want) {
    const c = want[id], art = c.v ? id + '-' + c.v : id;
    let el = wrap.querySelector(`.ch[data-id="${id}"]`);
    if (!el) { el = document.createElement('div'); el.dataset.id = id; wrap.appendChild(el); }
    if (el.dataset.art !== art || el.dataset.cu !== String(!!custom['char:' + art])) {
      const cu = custom['char:' + art] || custom['char:' + id];
      el.innerHTML = cu ? `<img alt="" src="${esc(cu)}">` : (ART.ch[art] || ART.ch[id] || '');
      el.dataset.art = art; el.dataset.cu = String(!!custom['char:' + art]);
    }
    el.className = `ch ${c.at} ${id === 'cat' ? 'cat' : ''} on`;
  }
  if (speaker !== undefined) {
    const has = [...wrap.children].some((el) => CHARS[el.dataset.id] === speaker);
    [...wrap.children].forEach((el) => el.classList.toggle('dim', has && CHARS[el.dataset.id] !== speaker && el.dataset.id !== '_gone'));
  }
}
function applyMem(cue) {
  const m = SMAP[st.mem], lab = $('#mem');
  if (!lab) return;
  document.documentElement.style.setProperty('--tint', m ? m.color : 'transparent');
  $('#stage').dataset.mem = st.mem || '';
  lab.textContent = m ? m.label : '';
  lab.classList.remove('go'); void lab.offsetWidth; lab.classList.add('go');
  const c = $('#cue');
  if (cue) { c.textContent = cue; c.classList.remove('go'); void c.offsetWidth; c.classList.add('go'); }
}
function applyHud(tick) {
  const c = $('#clock');
  if (c) { c.textContent = st.clock || ''; if (tick) { c.classList.remove('go'); void c.offsetWidth; c.classList.add('go'); } }
  const l = $('#ledger');
  if (l) { const t = st.ledger.reduce((a, x) => a + x[0], 0); l.textContent = st.ledger.length ? `账：${t < 0 ? "−" : ""}$${Math.abs(t)}` : ''; }
  const j = $('#bJournal'); if (j) j.hidden = !(BOOK.ledger || Object.keys(CLUES).length);
}
function applyMood() {
  $('#stage').classList.toggle('dream', !!st.dream);
  $('#san').hidden = BOOK.sanity === false;
  document.documentElement.style.setProperty('--mad', ((100 - st.san) / 100).toFixed(2));
  const s = $('#san');
  $('#sanv').textContent = st.san;
  $('#sanbar').style.width = st.san + '%';
  s.classList.toggle('low', st.san < 40);
}
function fx(name) {
  const stg = $('#stage');
  if (name === 'flash') { const f = $('#flash'); f.classList.remove('go'); void f.offsetWidth; f.classList.add('go'); return; }
  const dur = {shake: 520, tremble: 1300, glitch: 2200}[name] || 600;
  stg.classList.remove(name); void stg.offsetWidth; stg.classList.add(name);
  setTimeout(() => stg.classList.remove(name), dur);
}
function toast(msg, bad) {
  const d = document.createElement('div');
  d.textContent = msg; if (bad) d.className = 'bad';
  $('#toast').appendChild(d);
  setTimeout(() => d.remove(), 3300);
}
function addSan(d) {
  const before = st.san;
  st.san = Math.max(0, Math.min(100, st.san + d));
  applyMood();
  if (d < 0 && st.san < before) {
    toast(`理智 −${before - st.san}`, true);
    const s = $('#san'); s.classList.add('hit'); setTimeout(() => s.classList.remove('hit'), 900);
  }
  audio.heart(st.san < 40);
}
function addClue(id) {
  if (st.clues.includes(id)) return;
  st.clues.push(id);
  toast('手记 · ' + CLUES[id][0]);
}

// ---------- 剧本执行 ----------
const box = $('#box'), textEl = $('#text');
function test(c) {
  const v = st[Object.keys(c).find((k) => k !== 'v')];
  const op = c[Object.keys(c).find((k) => k !== 'v')];
  return op === '<' ? v < c.v : op === '>=' ? v >= c.v : false;
}
function run() {
  for (let guard = 0; guard < 800; guard++) {
    const n = S[st.i];
    if (n === undefined) return;
    if (typeof n === 'string') return showLine(null, n);
    if (n.t !== undefined) return showLine(n.s || null, n.t, n.mad, n.en);
    if (n.chapter) return showCard(n);
    if (n.choice) return showChoice(n.choice);
    if (n.explore) return showExplore(n.explore);
    if (n.end) return showEnd(n.end);
    if (n.if) { st.i = test(n.if) ? labels[n.go] : st.i + 1; continue; }
    if (n.go) { st.i = labels[n.go]; continue; }
    if (n.ret) { st.i = st.ex; st.ex = null; continue; }
    if (n.mem) {
      st.mem = n.mem; if (!st.mems.includes(n.mem)) st.mems.push(n.mem);
      st.chars = {}; drawChars(); applyMem(n.cue);
    }
    if (n.clock !== undefined) { st.clock = n.clock; applyHud(true); }
    if (n.money !== undefined) {
      st.ledger.push([n.money, n.why || '']); applyHud();
      toast(`杰生的账 ${n.money > 0 ? '+' : '−'}$${Math.abs(n.money)}${n.why ? ' · ' + n.why : ''}`, n.money < 0);
    }
    if (n.bg !== undefined) { st.bg = n.bg; setBg(n.bg); }
    if (n.dream !== undefined) { st.dream = n.dream; applyMood(); }
    if (n.amb !== undefined) { st.amb = n.amb; audio.amb(n.amb); }
    if (n.show) { st.chars[n.show] = {at: n.at || 'c', v: n.v || ''}; drawChars(); }
    if (n.hide) { if (n.hide === 'all') st.chars = {}; else delete st.chars[n.hide]; drawChars(); }
    if (n.san) addSan(n.san);
    if (n.clue) addClue(n.clue);
    if (n.fx) fx(n.fx);
    if (n.sfx) {
      if (n.sfx === 'rats') { st.rats = n.v; audio.rats(n.v); }
      else if (n.sfx === 'sting') audio.sting();
      else if (n.sfx === 'thud') audio.thud();
    }
    st.i++;
    if (n.mem && n.cue) {
      mode = 'wait'; clearTimeout(autoT);
      textEl.textContent = ''; $('#name').textContent = ''; box.classList.remove('ready');
      const e = $('#en'); if (e) e.textContent = '';
      setTimeout(run, 1150); return;
    }
  }
}
function save() {
  if (mode === 'title' || mode === 'end') return;
  store.set(KEY, st);
}
function distort(s) {
  if (st.san >= 30) return esc(s);
  const p = (30 - st.san) / 300;
  return [...s].map((c) => Math.random() < p && c.trim() ? `<span class="z">${esc(c)}</span>` : esc(c)).join('');
}
function showLine(name, t, mad, en) {
  mode = 'line';
  box.hidden = false; box.classList.remove('ready');
  $('#name').textContent = name || '';
  textEl.className = mad ? 'mad' + mad : name ? '' : 'narr';
  const enEl = $('#en'); if (enEl) { enEl.textContent = ''; enEl.dataset.v = en || ''; }
  drawChars(name || null);
  st.log.push([name || '', t]); if (st.log.length > 120) st.log.shift();
  save();
  full = t;
  curHtml = distort(t);
  const chars = [...t];
  let k = 0;
  clearInterval(typing);
  textEl.textContent = '';
  const speed = mad ? 18 : 30;
  typing = setInterval(() => {
    k += 1;
    textEl.textContent = chars.slice(0, k).join('');
    if (k >= chars.length) finishType();
  }, speed);
}
function finishType() {
  clearInterval(typing); typing = null;
  textEl.innerHTML = curHtml;
  const enEl = $('#en'); if (enEl) enEl.textContent = enEl.dataset.v || '';
  box.classList.add('ready');
  if (auto) { clearTimeout(autoT); autoT = setTimeout(() => { if (mode === 'line' && !typing && !panelOpen()) advance(); }, 1400 + full.length * 45); }
}
function advance() {
  audio.init();
  if (mode !== 'line' || panelOpen()) return;
  if (typing) { finishType(); return; }
  clearTimeout(autoT);
  st.i++;
  run();
}
function showCard(n) {
  mode = 'card';
  box.hidden = true;
  $('#cnum').textContent = n.chapter === '序' ? '序章' : '第' + n.chapter + '章';
  $('#ctitle').textContent = n.title;
  $('#csub').textContent = n.sub || '';
  const c = $('#card'); c.hidden = false;
  c.style.animation = 'none'; void c.offsetWidth; c.style.animation = '';
  save();
  if (auto) { clearTimeout(autoT); autoT = setTimeout(() => { if (mode === 'card') closeCard(); }, 2600); }
}
function closeCard() {
  audio.init();
  $('#card').hidden = true;
  st.i++;
  run();
}
function showChoice(list) {
  mode = 'choice';
  save();
  const el = $('#choices');
  el.innerHTML = list.map((c, k) => `<button data-k="${k}">${esc(c.t)}</button>`).join('');
  el.classList.add('on');
  el.querySelector('button').focus({preventScroll: true});
  el.onclick = (e) => {
    const b = e.target.closest('button'); if (!b) return;
    audio.init();
    const c = list[+b.dataset.k];
    el.classList.remove('on'); el.innerHTML = '';
    st.log.push(['▶', c.t]);
    if (c.san) addSan(c.san);
    st.i = labels[c.go];
    run();
  };
}
function showExplore(e) {
  mode = 'explore';
  box.hidden = true;
  drawChars(null);
  save();
  const el = $('#spots');
  const left = Math.max(0, e.min - st.seen.filter((id) => e.spots.some((s) => s.id === id)).length);
  el.innerHTML = e.spots.map((s) => `<button class="spot ${st.seen.includes(s.id) ? 'seen' : ''}" data-id="${s.id}" style="left:${s.x}%;top:${s.y}%"><i></i><span>${esc(s.label)}</span></button>`).join('') +
    `<div id="exbar"><p>${left ? `点击光点调查洞窟。至少再调查 ${left} 处才能继续。每一处都会消耗理智。` : '你可以继续调查，也可以往更深处走。'}</p><button id="exgo" ${left ? 'disabled' : ''}>继续深入</button></div>`;
  el.classList.add('on');
  el.onclick = (ev) => {
    audio.init();
    if (ev.target.closest('#exgo')) { el.classList.remove('on'); el.innerHTML = ''; st.i = labels[e.then]; run(); return; }
    const b = ev.target.closest('.spot'); if (!b) return;
    const s = e.spots.find((x) => x.id === b.dataset.id);
    if (!st.seen.includes(s.id)) st.seen.push(s.id);
    el.classList.remove('on'); el.innerHTML = '';
    st.ex = st.i;
    st.i = labels[s.go];
    run();
  };
}
function showEnd(id) {
  mode = 'end';
  clearTimeout(autoT);
  box.hidden = true;
  const got = store.get(EKEY) || [];
  if (!got.includes(id)) { got.push(id); store.set(EKEY, got); }
  store.del(KEY);
  audio.heart(false);
  $('#eTitle').textContent = ENDS[id][0];
  $('#eDesc').textContent = ENDS[id][1];
  $('#eStat').textContent = STRANDS.length
    ? `记忆 ${st.mems.length} / ${STRANDS.length} 条时间线 · 已读完：${st.order === 'time' ? '按时间重排' : '原书顺序'}`
    : `线索 ${st.clues.length} / ${Object.keys(CLUES).length} · 剩余理智 ${st.san} · 已解锁结局 ${got.length} / ${Object.keys(ENDS).length}`;
  store.set(OKEY, true);
  const rb = $('#eTime'); if (rb) rb.hidden = !STRANDS.length;
  $('#ending').hidden = false;
  $('#hud').hidden = true;
}

// ---------- 面板 ----------
const panelOpen = () => !$('#panel').hidden;
function openPanel(kind) {
  $('#panel').hidden = false;
  if (kind === 'journal' && BOOK.ledger) {
    const t = st.ledger.reduce((a, x) => a + x[0], 0);
    $('#ptitle').textContent = `杰生的账 · 合计 ${t < 0 ? "−" : ""}$${Math.abs(t)}`;
    $('#pbody').innerHTML = st.ledger.length ? st.ledger.map(([m, w]) => `<div class="clue"><b>${m > 0 ? '+' : '−'}$${Math.abs(m)}</b><p>${esc(w)}</p></div>`).join('') : '<p class="log">还没有记账。</p>';
  } else if (kind === 'journal') {
    $('#ptitle').textContent = `手记 · ${st.clues.length} / ${Object.keys(CLUES).length}`;
    $('#pbody').innerHTML = Object.keys(CLUES).map((id) => st.clues.includes(id)
      ? `<div class="clue"><b>${esc(CLUES[id][0])}</b><p>${esc(CLUES[id][1])}</p></div>`
      : `<div class="clue lock"><b>？？？</b></div>`).join('');
  } else if (kind === 'log') {
    $('#ptitle').textContent = '回顾';
    $('#pbody').innerHTML = st.log.map(([n, t]) => `<p class="log ${n === '▶' ? 'pick' : ''}">${n ? `<b>${esc(n)}</b>` : ''}${esc(t)}</p>`).join('');
    const b = $('#pbody'); b.scrollTop = b.scrollHeight;
  } else if (kind === 'ends') {
    const got = store.get(EKEY) || [];
    $('#ptitle').textContent = `结局 · ${got.length} / ${Object.keys(ENDS).length}`;
    $('#pbody').innerHTML = Object.keys(ENDS).map((id) => got.includes(id)
      ? `<div class="clue"><b>${esc(ENDS[id][0])}</b><p>${esc(ENDS[id][1])}</p></div>`
      : `<div class="clue lock"><b>？？？</b><p>尚未解锁</p></div>`).join('');
  }
  $('#pclose').focus({preventScroll: true});
}
const closePanel = () => { $('#panel').hidden = true; };

// ---------- 启动 / 恢复 ----------
function restore() {
  bgs.innerHTML = ''; $('#chars').innerHTML = '';
  setBg(st.bg, true); drawChars(); applyMood(); applyMem(); applyHud();
  audio.amb(st.amb); audio.rats(st.rats); audio.heart(st.san < 40);
}
function begin(data) {
  st = Object.assign(fresh(), data || {});
  build(st.order);
  $('#title').hidden = true; $('#ending').hidden = true; $('#hud').hidden = false;
  $('#card').hidden = true; $('#choices').classList.remove('on'); $('#spots').classList.remove('on');
  mode = 'play';
  restore();
  run();
}
function toTitle() {
  clearTimeout(autoT); clearInterval(typing); typing = null;
  mode = 'title';
  audio.rats(0); audio.heart(false); audio.amb('wind');
  box.hidden = true; $('#hud').hidden = true; $('#ending').hidden = true; $('#card').hidden = true;
  $('#choices').classList.remove('on'); $('#spots').classList.remove('on');
  st.chars = {}; drawChars();
  setBg(BOOK.titleBg || 'priory');
  const sv = store.get(KEY);
  $('#tCont').hidden = !(sv && sv.i > 0);
  const got = store.get(EKEY) || [];
  $('#tEndN').textContent = `${got.length} / ${Object.keys(ENDS).length}`;
  const tt = $('#tTime'); if (tt) tt.hidden = !store.get(OKEY);
  st.mem = null; applyMem();
  $('#title').hidden = false;
  $('#tStart').focus({preventScroll: true});
}

// ---------- 事件 ----------
$('#box').addEventListener('click', advance);
$('#bgs').parentElement.addEventListener('click', (e) => {
  if (mode !== 'line') return;
  if (e.target.closest('#hud,#panel,#choices,#spots,#title,#ending,#card,#box')) return;
  advance();
});
$('#card').addEventListener('click', closeCard);
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && panelOpen()) { closePanel(); return; }
  if (e.key === ' ' || e.key === 'Enter') {
    const a = document.activeElement;
    if (a && a.tagName === 'BUTTON') { if (a.closest('#choices,#spots,#title,#ending,#panel')) return; a.blur(); }
    e.preventDefault();
    if (mode === 'card') closeCard(); else advance();
  }
});
$('#tStart').onclick = () => { audio.init(); store.del(KEY); begin(); };
$('#tCont').onclick = () => { audio.init(); begin(store.get(KEY)); };
$('#tEnds').onclick = () => openPanel('ends');
$('#eAgain').onclick = () => { audio.init(); begin(); };
const timeRead = () => { audio.init(); store.del(KEY); begin({order: 'time'}); };
if ($('#eTime')) $('#eTime').onclick = timeRead;
if ($('#tTime')) $('#tTime').onclick = timeRead;
$('#eTitleBtn').onclick = toTitle;
$('#bJournal').onclick = (e) => { e.stopPropagation(); openPanel('journal'); };
$('#bLog').onclick = (e) => { e.stopPropagation(); openPanel('log'); };
$('#bAuto').onclick = (e) => {
  e.stopPropagation(); auto = !auto; e.currentTarget.classList.toggle('on', auto);
  if (auto && mode === 'line' && !typing) advance();
};
const muteLabel = () => { $('#bMute').classList.toggle('on', !audio.muted); $('#bMute').textContent = audio.muted ? '静音' : '声音'; };
$('#bMute').onclick = (e) => { e.stopPropagation(); audio.init(); audio.mute(); muteLabel(); };
$('#bMenu').onclick = (e) => { e.stopPropagation(); save(); toTitle(); };
$('#pclose').onclick = closePanel;
$('#panel').addEventListener('click', (e) => { if (e.target.id === 'panel') closePanel(); });
muteLabel();

window.claude?.hot?.snapshot?.(() => (mode === 'title' || mode === 'end') ? {} : st);
const start = (data) => { if (data && typeof data.i === 'number' && data.i > 0) begin(data); else toTitle(); };
if (window.claude?.hot?.ready) window.claude.hot.ready(start); else start(window.claude?.hot?.data ?? {});
}
