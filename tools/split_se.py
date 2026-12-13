"""把 Standard Ebooks 单页 HTML 拆成按章节的纯文本，斜体保留为 *...*。
用法: python -I split_se.py <single-page.html> <输出目录>"""
import sys, re, html, pathlib
src, out = pathlib.Path(sys.argv[1]), pathlib.Path(sys.argv[2])
out.mkdir(parents=True, exist_ok=True)
s = src.read_text(encoding='utf-8')
secs = re.findall(r'<(section|article)[^>]*id="([^"]+)"[^>]*epub:type="[^"]*(?:chapter|short-story)[^"]*"[^>]*>(.*?)</\1>', s, re.S)
secs = [(i, b) for _, i, b in secs]
for n, (sid, body) in enumerate(secs, 1):
    t = re.sub(r'<(i|em)\b[^>]*>(.*?)</\1>', r'*\2*', body, flags=re.S)
    t = re.sub(r'</p>|<br\s*/?>|</h\d>|<hr[^>]*>', '\n', t)
    t = re.sub(r'<[^>]+>', '', t)
    t = html.unescape(t)
    t = re.sub(r'[ \t]+', ' ', t)
    t = re.sub(r'\n\s*\n+', '\n', t).strip()
    p = out / f'{n:02d}-{sid}.txt'
    p.write_text(t, encoding='utf-8')
    print(p.name, len(t.split()), 'words', t.count('*') // 2, 'italic spans')
