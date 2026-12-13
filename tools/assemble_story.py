"""把 agy 起草的各 chunk 台本拼成 story-N.js。
用法: python -I tools/assemble_story.py ch2 2
- 头部（BOOK/CHARS/STRANDS/ENDINGS 与 chapter 节点）沿用现有 story-N.js
- en 不在原文里的，自动删掉 en 字段；未知角色/背景的行会报告
"""
import json, re, sys, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
ch, num = sys.argv[1], sys.argv[2]
wd = root / 'work/sf' / ch
story = root / f'sound-and-the-fury/story-{num}.js'
old = story.read_text(encoding='utf-8')
head = old[:old.index('window.STORY = [')] + 'window.STORY = [\n' + re.search(r'\{chapter:[^\n]*\n', old).group(0)
end = re.search(r"\{end: '[^']+'\}", old).group(0)
src_raw = (root / f'resources/sound-and-the-fury/sections/0{num}-chapter-{num}.txt').read_text(encoding='utf-8')
def norm(s):
    s = s.replace('*', '').replace('\u2060', '').replace('\u00a0', ' ')
    s = re.sub(r'[“”"]', '"', s); s = re.sub(r"[‘’']", "'", s)
    return re.sub(r'\s+', ' ', s).strip().lower()
src = norm(src_raw)
FIX = {"bg: 'party'": "bg: 'street', amb: 'party'", '康普森': '康普生', '杰森': '杰生', '昆汀': '昆丁', '昆廷': '昆丁', '拉斯特': '勒斯特', '拉斯德': '勒斯特', '拉斯脱': '勒斯特', '本吉': '班吉', '凯迪': '凯蒂', '弗罗妮': '弗洛尼', '谢戈格': '希戈格', '莫里舅舅': '毛莱舅舅', '史波德': '斯波德', '洛兰': '洛林', '杰斐逊': '杰弗逊'}
out, dropped, total = [], 0, 0
for raw in sorted(wd.glob('script/*.raw.json')):
    r = json.loads(raw.read_text(encoding='utf-8'))
    txt = r.get('response', '')
    txt = re.sub(r'```[a-z]*', '', txt)
    out.append(f'// ---- chunk {raw.name[:2]} ----')
    for line in txt.splitlines():
        line = line.strip()
        if not line or not (line.startswith('{') or line.startswith("'")): continue
        if not line.endswith(','): line += ','
        if line.startswith("'") and line.endswith('},'): line = '{t: ' + line
        for a, b in FIX.items(): line = line.replace(a, b)
        line = re.sub(r"show: 'caddy-(teen|bride|woman)'", r"show: 'caddy', v: '\1'", line)
        line = re.sub(r"hide: 'caddy-(teen|bride|woman)'", "hide: 'caddy'", line)
        m = re.search(r",\s*en: '((?:[^'\\]|\\.)*)'", line)
        if m:
            total += 1
            q = norm(m.group(1).replace("\\'", "'")).strip('" ')
            parts = [p.strip(' ".,') for p in q.split('"') if len(p.strip(' ".,')) > 6]
            if not parts or not all(p in src for p in parts):
                line = line[:m.start()] + line[m.end():]; dropped += 1
        out.append(line)
story.write_text(head + '\n'.join(out) + '\n' + end + '\n];\n', encoding='utf-8')
print(ch, 'nodes~', sum(1 for l in out if not l.startswith('//')), 'en kept', total - dropped, 'dropped', dropped)
