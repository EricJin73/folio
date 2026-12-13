"""把 beats.json 压缩成按阅读顺序的精简视图。用法: python -I order_view.py <章节目录> [每条引文字数=110]"""
import sys, json, pathlib
d = pathlib.Path(sys.argv[1]); n = int(sys.argv[2]) if len(sys.argv) > 2 else 110
segs = json.loads((d / 'beats.json').read_text(encoding='utf-8'))
out = []
for s in segs:
    q = ' / '.join(x[:n] for x in s.get('quotes', [])[:1])
    t = s.get('time', '')
    out.append(f"[{s['order']}] {s['strand']}{(' ' + t) if t else ''} | {s.get('place','')} | {s['event']}" + (f"\n    “{q}”" if q else '') + (f"\n    注：{s['note']}" if s.get('note') else ''))
(d / 'order.md').write_text('\n'.join(out), encoding='utf-8')
print(d, (d / 'order.md').stat().st_size)
