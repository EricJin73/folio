"""用 Gemini API 的 Lyria 生成背景音乐。用法：python -I tools/lyria.py <名字> "<描述>" [模型]"""
import base64, json, sys, pathlib, urllib.request, urllib.error
root = pathlib.Path(__file__).resolve().parent.parent
key = (root / '.env').read_text(encoding='utf-8-sig').split('=', 1)[1].strip().strip('"\'')
name, prompt = sys.argv[1], sys.argv[2]
model = sys.argv[3] if len(sys.argv) > 3 else 'lyria-3.5'
out = root / 'work' / 'lyria'; out.mkdir(parents=True, exist_ok=True)
body = {'contents': [{'parts': [{'text': prompt}]}]}
req = urllib.request.Request(f'https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent',
                             data=json.dumps(body).encode(), headers={'Content-Type': 'application/json', 'x-goog-api-key': key})
try:
    r = json.load(urllib.request.urlopen(req, timeout=600))
except urllib.error.HTTPError as e:
    sys.exit(f'HTTP {e.code}: ' + e.read()[:600].decode('utf-8', 'replace'))
n = 0
for c in r.get('candidates', []):
    for p in c.get('content', {}).get('parts', []):
        if 'inlineData' in p:
            mt = p['inlineData'].get('mimeType', ''); ext = 'mp3' if 'mpeg' in mt or 'mp3' in mt else 'wav' if 'wav' in mt else mt.split('/')[-1] or 'bin'
            f = out / f'{name}{"-" + str(n) if n else ""}.{ext}'; f.write_bytes(base64.b64decode(p['inlineData']['data'])); n += 1
            print('saved', f.name, mt, f.stat().st_size // 1024, 'KB')
        elif 'text' in p:
            print('text:', p['text'][:200])
print('usage:', r.get('usageMetadata'))
if not n: print('NO AUDIO:', json.dumps({k: v for k, v in r.items() if k != 'usageMetadata'}, ensure_ascii=False)[:800])
