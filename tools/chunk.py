"""按段落把章节文本切成约 N 词的块。用法: python -I chunk.py <txt> <输出目录> [词数=2500]"""
import sys, pathlib
src, out = pathlib.Path(sys.argv[1]), pathlib.Path(sys.argv[2])
n = int(sys.argv[3]) if len(sys.argv) > 3 else 2500
out.mkdir(parents=True, exist_ok=True)
paras = src.read_text(encoding='utf-8').split('\n')
buf, cnt, k = [], 0, 1
def flush():
    global buf, cnt, k
    if buf:
        (out / f'{k:02d}.txt').write_text('\n'.join(buf), encoding='utf-8'); k += 1
    buf, cnt = [], 0
for p in paras:
    buf.append(p); cnt += len(p.split())
    if cnt >= n: flush()
flush()
print(k - 1, 'chunks')
