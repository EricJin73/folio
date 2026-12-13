"""用 Lyria RealTime（实验模型）生成背景音乐。
用法：python tools/lyria_rt.py <名字> <秒数> <bpm> "<描述>" ["<描述2>" ...]
输出 work/lyria/<名字>.mp3（48kHz 立体声 PCM 转 MP3，首尾淡入淡出）"""
import asyncio, sys, pathlib, subprocess
from google import genai
from google.genai import types
root = pathlib.Path(__file__).resolve().parent.parent
key = (root / '.env').read_text(encoding='utf-8-sig').split('=', 1)[1].strip().strip('"\'')
name, secs, bpm, prompts = sys.argv[1], float(sys.argv[2]), int(sys.argv[3]), sys.argv[4:]
out = root / 'work' / 'lyria'; out.mkdir(parents=True, exist_ok=True)
pcm = out / f'{name}.pcm'
need = int(secs * 48000 * 2 * 2)
client = genai.Client(api_key=key, http_options={'api_version': 'v1alpha'})

async def main():
    got = bytearray()
    async with client.aio.live.music.connect(model='models/lyria-realtime-exp') as s:
        await s.set_weighted_prompts(prompts=[types.WeightedPrompt(text=p, weight=1.0) for p in prompts])
        await s.set_music_generation_config(config=types.LiveMusicGenerationConfig(bpm=bpm, temperature=1.0))
        await s.play()
        async for m in s.receive():
            sc = m.server_content
            if sc and sc.audio_chunks:
                for c in sc.audio_chunks: got += c.data
                if len(got) >= need: break
    pcm.write_bytes(bytes(got[:need]))

asyncio.run(main())
mp3 = out / f'{name}.mp3'
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 's16le', '-ar', '48000', '-ac', '2', '-i', str(pcm),
                '-af', f'afade=t=in:d=3,afade=t=out:st={secs - 5}:d=5,loudnorm=I=-21:TP=-2:LRA=11',
                '-ac', '1', '-ar', '44100', '-c:a', 'libmp3lame', '-b:a', '56k', str(mp3)], check=True)
pcm.unlink()
print('saved', mp3.name, mp3.stat().st_size // 1024, 'KB')
