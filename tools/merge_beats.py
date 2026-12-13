"""合并 agy 输出的情节卡，校验引文，生成按阅读顺序和按时间线两种视图。
用法: python -I merge_beats.py <章节工作目录>
输出: beats.json（全部片段）、timeline.md（按时间线分组，供写台本用）"""
import sys, json, re, pathlib

d = pathlib.Path(sys.argv[1])
norm = lambda s: re.sub(r'\s+', ' ', re.sub(r'[*“”"‘’\']', '', s)).strip().lower()
segs, problems = [], []
for raw in sorted((d / 'beats').glob('*.raw.json')):
    n = raw.name[:2]
    src = norm((d / 'chunks' / f'{n}.txt').read_text(encoding='utf-8'))
    try:
        r = json.loads(raw.read_text(encoding='utf-8'))
        j = json.loads(re.search(r'\{.*\}', r['response'], re.S).group(0))
    except Exception as e:
        problems.append(f'{n}: 无法解析 ({e})'); continue
    for k, s in enumerate(j['segments']):
        s['chunk'], s['order'] = n, len(segs)
        s['starts_ok'] = norm(s.get('starts', '')) in src
        good = [q for q in s.get('quotes', []) if norm(q) in src]
        if len(good) < len(s.get('quotes', [])):
            problems.append(f'{n}#{k}: 丢弃 {len(s["quotes"]) - len(good)} 条对不上原文的引文')
        s['quotes'] = good
        if not s['starts_ok']:
            problems.append(f'{n}#{k}: 片段起始句对不上原文')
        segs.append(s)

(d / 'beats.json').write_text(json.dumps(segs, ensure_ascii=False, indent=1), encoding='utf-8')
groups = {}
for s in segs:
    groups.setdefault(s['strand'], []).append(s)
out = ['# 时间线视图\n']
for strand in sorted(groups):
    out.append(f'\n## {strand}（{len(groups[strand])} 个片段）\n')
    for s in groups[strand]:
        out.append(f'- [{s["order"]}] {s.get("place", "")} · {"、".join(s.get("who", []))}：{s["event"]}')
        for q in s['quotes']:
            out.append(f'  > {q}')
        if s.get('note'):
            out.append(f'  （注：{s["note"]}）')
(d / 'timeline.md').write_text('\n'.join(out), encoding='utf-8')
print(f'{len(segs)} 个片段，{len(groups)} 条时间线')
print({k: len(v) for k, v in sorted(groups.items())})
print('问题：', *problems, sep='\n  ') if problems else print('无问题')
