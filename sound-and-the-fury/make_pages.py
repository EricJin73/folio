"""由 index.html（第一章）生成 2.html～4.html。用法: python -I make_pages.py"""
import re, pathlib
here = pathlib.Path(__file__).parent
src = (here / 'index.html').read_text(encoding='utf-8')
CH = {
  2: ('昆丁', '1910 年 6 月 2 日', '昆丁在哈佛的最后一天。他扭掉了祖父那块表的指针，可它还在走。右上角是这一天的时间，左上角标出他想起的往事。'),
  3: ('杰生', '1928 年 4 月 6 日', '杰生的一天：五金店、棉花行情、一张又一张支票。右上角是他的账本，点“手记”能看到每一笔钱的去向。'),
  4: ('迪尔西', '1928 年 4 月 8 日 · 复活节', '复活节的早晨，从迪尔西的小屋开始。这一章不再由某个人讲述，而是站在外面看着这一家人。'),
}
for n, (name, date, hint) in CH.items():
    s = src.replace('<script src="story.js"></script>', f'<script src="story-{n}.js"></script>')
    s = s.replace('<title>喧哗与骚动 · Folio</title>', f'<title>喧哗与骚动 · {name} · Folio</title>')
    s = s.replace('The Sound and the Fury · 第一章 班吉', f'The Sound and the Fury · 第{"一二三四"[n-1]}章 {name} · {date}')
    s = re.sub(r'<p class="hint">.*?点击或按空格推进', f'<p class="hint">{hint}<br>点击或按空格推进', s, flags=re.S)
    (here / f'{n}.html').write_text(s, encoding='utf-8')
    print(n, 'ok')
