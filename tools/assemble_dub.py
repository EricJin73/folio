"""把 agy 起草的《都柏林人》各篇片段拼成 dubliners/story-N.js。
用法: python -I tools/assemble_dub.py   （全部十五篇）
- 英文引文逐字核对原文，不符的删掉 en
- 未知角色的 show/hide 行删掉，未知背景换成本篇第一个背景
"""
import json, re, pathlib, subprocess
root = pathlib.Path(__file__).resolve().parent.parent
cfg = json.loads((root / 'work/dub/dub_config.json').read_text(encoding='utf-8'))
art = json.loads(subprocess.run(['node', '-e', "global.window={};require(process.argv[1]);console.log(JSON.stringify({bg:Object.keys(window.ART.bg),ch:Object.keys(window.ART.ch)}))", str(root / 'dubliners/art.js')], capture_output=True, text=True, encoding='utf-8').stdout)
BGS, ARTCH = set(art['bg']), set(art['ch'])
def norm(s):
    s = s.replace('*', '').replace('\u2060', '').replace('\u00a0', ' ')
    s = re.sub(r'[“”"]', '"', s); s = re.sub(r"[‘’']", "'", s)
    return re.sub(r'\s+', ' ', s).strip().lower()
nums = '一二三四五六七八九十'
cn = lambda i: nums[i - 1] if i <= 10 else '十' + nums[i - 11]
secs = sorted((root / 'resources/dubliners/sections').glob('*.txt'))
for c in cfg:
    n = c['num']
    src = norm(secs[n - 1].read_text(encoding='utf-8'))
    chars = c['chars']
    out, stats = [], dict(en=0, drop=0, badch=0, badbg=0)
    for raw in sorted((root / f'work/dub/s{n:02d}/script').glob('*.raw.json')):
        txt = re.sub(r'```[a-z]*', '', json.loads(raw.read_text(encoding='utf-8')).get('response', ''))
        for line in txt.splitlines():
            line = line.strip()
            if not line or line[0] not in "{'": continue
            if not line.endswith(','): line += ','
            if line.startswith("'") and line.endswith('},'): line = '{t: ' + line
            m = re.search(r"(?:show|hide): '([^']+)'", line)
            if m and m.group(1) != 'all' and (m.group(1) not in chars or m.group(1) not in ARTCH): stats['badch'] += 1; continue
            m = re.search(r"bg: '([^']+)'", line)
            if m and m.group(1) not in BGS: line = line.replace(m.group(0), f"bg: '{c['bgs'][0]}'"); stats['badbg'] += 1
            m = re.search(r",\s*en: '((?:[^'\\]|\\.)*)'", line)
            if m:
                stats['en'] += 1
                q = norm(m.group(1).replace("\\'", "'")).strip('" ')
                parts = [p.strip(' ".,') for p in q.split('"') if len(p.strip(' ".,')) > 6]
                if not parts or not all(p in src for p in parts): line = line[:m.start()] + line[m.end():]; stats['drop'] += 1
            out.append(line)
    head = f"""// 《都柏林人》第{cn(n)}篇《{c['zh']}》（{c['en']}）。原作 James Joyce, 1914（公有领域）。中文为重新改写的台本。
window.BOOK = {{id: 'dub{n}', chapter: {n}, unit: '篇', sanity: false, noReorder: true, titleBg: '{c['bgs'][0]}', statText: '都柏林人 · 第{cn(n)}篇 / 共十五篇'}};
window.CHARS = {json.dumps(chars, ensure_ascii=False)};
window.STRANDS = [['past', '回忆', '#c8a070'], ['now', '', '#00000000']];
window.ENDINGS = {{s{n}: ['第{cn(n)}篇 · {c['zh']}', '{c['en']}']}};
window.STORY = [
{{chapter: '{cn(n)}', title: '{c['zh']}', sub: '{c['en']}'}},
"""
    (root / f'dubliners/story-{n}.js').write_text(head + '\n'.join(out) + f"\n{{end: 's{n}'}}\n];\n", encoding='utf-8')
    print(n, c['zh'], 'nodes', len(out), stats)
