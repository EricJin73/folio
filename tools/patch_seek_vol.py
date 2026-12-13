import sys, re
sys.stdout.reconfigure(encoding='utf-8')
ADDON = r"""
// ---------- 音量 ----------
const showPanel = (title, html) => { $('#ptitle').textContent = title; $('#pbody').innerHTML = html; $('#panel').hidden = false; };
function openSound() {
  showPanel('声音', `<div class="snd">
    <label>音量 <b id="vv">${Math.round(audio.vol * 100)}</b></label>
    <input type="range" id="vr" min="0" max="100" step="1" value="${Math.round(audio.vol * 100)}" aria-label="音量">
    <button id="vm">${audio.muted ? '打开声音' : '静音'}</button></div>`);
  $('#vr').oninput = (e) => {
    audio.init(); const v = +e.target.value; audio.setVol(v / 100); $('#vv').textContent = v;
    if (audio.muted && v > 0) { audio.mute(); $('#vm').textContent = '静音'; }
    muteLabel();
  };
  $('#vm').onclick = () => { audio.init(); audio.mute(); $('#vm').textContent = audio.muted ? '打开声音' : '静音'; muteLabel(); };
}
$('#bMute').onclick = (e) => { e.stopPropagation(); audio.init(); openSound(); };
// 面板里的输入框、滑块不触发翻页
document.addEventListener('keydown', (e) => { if (e.key !== 'Escape' && e.target.closest && e.target.closest('#panel')) e.stopImmediatePropagation(); }, true);

// ---------- 进度：拖动跳转、进度码（换设备接着读） ----------
const linear = !(window.STORY || []).some((n) => n && (n.choice || n.explore || n.go || n.if));
const page = (() => {
  const p = location.pathname.split('/'); const last = p.pop();
  const pg = !last || last === 'index.html' ? '1' : last.replace(/\.html$/, '');
  return {dir: p.pop(), pg};
})();
const codeOf = () => `${page.dir}/${page.pg}:${st.i}${st.order === 'time' ? 't' : ''}`;
const parseCode = (s) => { const m = /^\s*([\w-]+)\/(\d+)\s*[:：]\s*(\d+)(t?)\s*$/.exec(s || ''); return m && {dir: m[1], pg: m[2], i: +m[3], t: !!m[4]}; };
const isLine = (n) => typeof n === 'string' || (n && n.t !== undefined);
const lineText = (n) => typeof n === 'string' ? n : (n.s ? n.s + '：' : '') + n.t;
function seekTo(target, order) {
  clearInterval(typing); typing = null; clearTimeout(autoT);
  const o = order || st.order || 'book';
  st = fresh(); st.order = o; build(o);
  target = Math.max(0, Math.min(target, S.length - 1));
  for (let j = 0; j < target; j++) {
    const n = S[j];
    if (isLine(n)) { st.log.push([typeof n === 'string' ? '' : (n.s || ''), typeof n === 'string' ? n : n.t]); if (st.log.length > 120) st.log.shift(); continue; }
    if (!n || typeof n !== 'object') continue;
    if (n.mem) { st.mem = n.mem; if (!st.mems.includes(n.mem)) st.mems.push(n.mem); st.chars = {}; }
    if (n.clock !== undefined) st.clock = n.clock;
    if (n.money !== undefined) st.ledger.push([n.money, n.why || '']);
    if (n.bg !== undefined) st.bg = n.bg;
    if (n.dream !== undefined) st.dream = n.dream;
    if (n.amb !== undefined) st.amb = n.amb;
    if (n.show) st.chars[n.show] = {at: n.at || 'c', v: n.v || ''};
    if (n.hide) { if (n.hide === 'all') st.chars = {}; else delete st.chars[n.hide]; }
  }
  st.i = target;
  $('#title').hidden = true; $('#ending').hidden = true; $('#hud').hidden = false; $('#card').hidden = true; $('#panel').hidden = true;
  mode = 'play'; restore(); run(); save();
}
function goCode(s) {
  const c = parseCode(s); if (!c) return false;
  if (c.dir === page.dir && c.pg === page.pg) { audio.init(); seekTo(c.i, c.t ? 'time' : 'book'); return true; }
  location.href = `../${c.dir}/${c.pg === '1' ? 'index' : c.pg}.html#at=${c.i}${c.t ? 't' : ''}`; return true;
}
function openSeek() {
  const L = []; S.forEach((n, i) => { if (isLine(n)) L.push(i); });
  let k = 0; L.forEach((i, x) => { if (i <= st.i) k = x; });
  const pct = (x) => Math.round(x / Math.max(1, L.length - 1) * 100);
  showPanel('进度', `<div class="seek">
    <p class="sq" id="sq"></p>
    <input type="range" id="sr" min="0" max="${L.length - 1}" value="${k}" aria-label="进度">
    <div class="sb"><button data-d="-50">«50</button><button data-d="-10">‹10</button><span id="sn"></span><button data-d="10">10›</button><button data-d="50">50»</button></div>
    <button id="sgo" class="primary">跳到这里</button>
    <hr>
    <p class="sh">进度码：在另一台设备上打开同一本书，点"进度"，输入它就能接着读。</p>
    <div class="row"><code id="scode">${esc(codeOf())}</code><button id="scopy">复制</button></div>
    <div class="row"><input id="sin" placeholder="输入进度码，如 ${esc(codeOf())}" autocomplete="off"><button id="sjump">前往</button></div>
    <p class="sh" id="smsg"></p></div>`);
  const r = $('#sr');
  const show = () => { const x = +r.value; $('#sq').textContent = lineText(S[L[x]]); $('#sn').textContent = `${x + 1} / ${L.length} · ${pct(x)}%`; };
  r.oninput = show; show();
  $('#pbody').querySelectorAll('.sb button').forEach((b) => { b.onclick = () => { r.value = Math.max(0, Math.min(L.length - 1, +r.value + +b.dataset.d)); show(); }; });
  $('#sgo').onclick = () => { audio.init(); seekTo(L[+r.value]); };
  $('#scopy').onclick = () => {
    const t = codeOf();
    (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(() => { $('#smsg').textContent = '已复制'; }, () => {
      const sel = getSelection(), rg = document.createRange(); rg.selectNodeContents($('#scode')); sel.removeAllRanges(); sel.addRange(rg); $('#smsg').textContent = '已选中，长按复制';
    });
  };
  const jump = () => { if (!goCode($('#sin').value)) $('#smsg').textContent = '进度码格式不对，应该像 ' + codeOf(); };
  $('#sjump').onclick = jump; $('#sin').onkeydown = (e) => { if (e.key === 'Enter') jump(); };
}
if ($('#bSeek')) {
  if (linear) $('#bSeek').onclick = (e) => { e.stopPropagation(); openSeek(); };
  else $('#bSeek').remove();
}
// 从进度码链接进来：#at=<位置>
const hashAt = /#at=(\d+)(t?)/.exec(location.hash);
if (hashAt && linear) {
  history.replaceState(null, '', location.pathname);
  const go = () => { seekTo(+hashAt[1], hashAt[2] ? 'time' : 'book'); addEventListener('pointerdown', () => { audio.init(); audio.amb(st.amb); }, {once: true}); };
  setTimeout(go, 0);
}
"""
CSS = """
/* 声音、进度面板 */
.snd,.seek{display:grid;gap:12px}
.snd label{display:flex;justify-content:space-between}
.snd input[type=range],.seek input[type=range]{width:100%;accent-color:#a3322a;height:28px}
.snd button,.seek button{font:inherit;color:inherit;background:#ffffff12;border:1px solid #ffffff30;border-radius:6px;padding:6px 12px;cursor:pointer}
.seek button.primary{background:#a3322a;border-color:#a3322a;color:#fff}
.seek .sq{margin:0;min-height:5.2em;max-height:8em;overflow:auto;opacity:.9;line-height:1.7}
.seek .sb{display:flex;gap:6px;align-items:center;justify-content:space-between}
.seek .sb span{font-size:13px;opacity:.7;text-align:center;flex:1}
.seek hr{width:100%;border:0;border-top:1px solid #ffffff22;margin:4px 0}
.seek .sh{margin:0;font-size:13px;opacity:.7}
.seek .row{display:flex;gap:8px}
.seek .row code,.seek .row input{flex:1;font:15px/1.4 ui-monospace,Consolas,monospace;padding:6px 10px;border-radius:6px;background:#0006;border:1px solid #ffffff30;color:inherit;user-select:all;-webkit-user-select:all}
"""
for b in ('sound-and-the-fury', 'dubliners', 'rats-in-the-walls'):
    p = f'{b}/engine.js'; s = open(p, encoding='utf-8').read()
    if 'openSound' in s: print(b, 'already'); continue
    s = s.replace('  let muted = !!store.get(MKEY);', "  let muted = !!store.get(MKEY), vol = store.get('folio.vol') ?? .8;", 1)
    assert s.count('muted ? 0 : .9') == 2, b
    s = s.replace('muted ? 0 : .9', 'muted ? 0 : vol')
    s = s.replace('mute, get muted() { return muted; }}', "mute, setVol, get vol() { return vol; }, get muted() { return muted; }}", 1)
    s = s.replace('  const mute = () =>', "  const setVol = (v) => { vol = v; store.set('folio.vol', v); if (master && !muted) master.gain.setTargetAtTime(v, ctx.currentTime, .05); };\n  const mute = () =>", 1)
    a = s.index('window.claude?.hot?.snapshot')
    s = s[:a] + ADDON.lstrip('\n') + '\n' + s[a:]
    open(p, 'w', encoding='utf-8').write(s)
    c = f'{b}/style.css'; t = open(c, encoding='utf-8').read()
    if '.seek' not in t: open(c, 'a', encoding='utf-8').write(CSS)
    print(b, 'patched')
import glob
for h in glob.glob('sound-and-the-fury/*.html') + glob.glob('dubliners/*.html'):
    s = open(h, encoding='utf-8').read()
    if 'id="bSeek"' in s: continue
    s = s.replace('<button id="bLog">回顾</button>', '<button id="bSeek">进度</button>\n      <button id="bLog">回顾</button>', 1)
    open(h, 'w', encoding='utf-8').write(s)
